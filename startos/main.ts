import { T } from '@start9labs/start-sdk'
import { createAdmin } from './actions/createAdmin'
import { storeJson } from './fileModels/store.json'
import { i18n } from './i18n'
import { primaryUrl } from './primaryUrl'
import { sdk } from './sdk'
import { mainHostId, mount, sshInterfaceId, uiPort } from './utils'

export const main = sdk.setupMain(async ({ effects }) => {
  /**
   * ======================== Setup (optional) ========================
   *
   * In this section, we fetch any resources or run any desired preliminary commands.
   */
  console.info(i18n('Starting Forgejo!'))

  const store = await storeJson.read().const(effects)

  if (!store) {
    throw new Error(i18n('Store not found'))
  }

  const {
    FORGEJO__security__SECRET_KEY,
    FORGEJO__service__DISABLE_REGISTRATION,
    smtp,
    config,
    signing,
    signingKey,
  } = store

  let smtpCredentials: T.SmtpValue | null = null

  if (smtp.selection === 'system') {
    smtpCredentials = await sdk.getSystemSmtp(effects).const()
    const customFrom = smtp.value.customFrom as string | undefined
    if (smtpCredentials && customFrom) smtpCredentials.from = customFrom
  } else if (smtp.selection === 'custom') {
    const p = smtp.value.provider.value
    smtpCredentials = {
      host: p.host,
      port: Number(p.security.value.port),
      from: p.from,
      username: p.username,
      password: p.password,
      security: p.security.selection,
    }
  }

  let mailer: ForgejoMailer = {
    FORGEJO__mailer__ENABLED: 'false',
  }
  if (smtpCredentials) {
    mailer = {
      FORGEJO__mailer__ENABLED: 'true',
      FORGEJO__mailer__PROTOCOL:
        smtpCredentials.security === 'tls' ? 'smtps' : 'smtp+starttls',
      FORGEJO__mailer__SMTP_ADDR: smtpCredentials.host,
      FORGEJO__mailer__SMTP_PORT: String(smtpCredentials.port),
      FORGEJO__mailer__FROM: smtpCredentials.from,
      FORGEJO__mailer__USER: smtpCredentials.username,
      FORGEJO__mailer__PASSWD: smtpCredentials.password ?? '',
    }
  }

  const FORGEJO__server__ROOT_URL = await primaryUrl.bestUsable(effects).const()
  if (!FORGEJO__server__ROOT_URL) {
    throw new Error(i18n('Forgejo has no address to use as its primary URL'))
  }
  const sshDomain = new URL(FORGEJO__server__ROOT_URL).hostname

  const sshPort = await sdk.host
    .getOwn(effects, mainHostId, (host) => {
      const ssh = Object.values(host?.bindings ?? {})
        .flatMap((b) => Object.values(b.interfaces))
        .find((i) => i.id === sshInterfaceId)
      const addresses = ssh?.addressInfo.filter({ exclude: { kind: 'plugin' } })
      return addresses?.hostnames[0]?.port ?? null
    })
    .const()

  const healthAddress = await sdk.host
    .getBridgeAddress(effects, {
      hostId: mainHostId,
      internalPort: uiPort,
      ssl: false,
    })
    .const()

  const env: ForgejoEnv = {
    FORGEJO__lfs__PATH: '/data/git/lfs',
    FORGEJO__server__LFS_START_SERVER: 'true',
    FORGEJO__server__ROOT_URL,
    FORGEJO__server__SSH_DOMAIN: sshDomain,
    ...(sshPort ? { FORGEJO__server__SSH_PORT: String(sshPort) } : {}),
    FORGEJO__service__DISABLE_REGISTRATION: String(
      FORGEJO__service__DISABLE_REGISTRATION,
    ),
    FORGEJO__security__INSTALL_LOCK: 'true',
    FORGEJO__security__SECRET_KEY,
    // Forgejo's default session cookie is the generic `session`, which collides
    // with other services on the same StartOS LAN host (cookies are host-scoped,
    // port-agnostic). Pin a unique name so a stale cookie can't 500 the login.
    FORGEJO__session__COOKIE_NAME: 'i_like_forgejo',
    FORGEJO__repository_0X2E_signing__SIGNING_KEY:
      signing.enabled && signingKey ? signingKey.fingerprint : 'none',
    FORGEJO__repository_0X2E_signing__SIGNING_NAME: signing.name,
    FORGEJO__repository_0X2E_signing__SIGNING_EMAIL: signing.email,
    FORGEJO__repository_0X2E_signing__MERGES: signing.merges,
    FORGEJO__repository_0X2E_signing__CRUD_ACTIONS: signing.crudActions
      ? 'always'
      : 'never',
    ...Object.fromEntries(
      Object.entries(config).map(([k, v]) => [k, String(v)]),
    ),
    ...(mailer || {}),
  }

  const subcontainer = sdk.SubContainer.of(
    effects,
    { imageId: 'forgejo' },
    mount,
    'forgejo-sub',
  )

  /**
   * ======================== Daemons ========================
   *
   * In this section, we create one or more daemons that define the service runtime.
   *
   * Each daemon defines its own health check, which can optionally be exposed to the user.
   */
  return sdk.Daemons.of(effects)
    .addDaemon('primary', {
      subcontainer,
      exec: {
        command: sdk.useEntrypoint(),
        env,
      },
      ready: {
        display: i18n('Web Interface'),
        gracePeriod: 120000,
        fn: async () => {
          const starting = i18n(
            'Forgejo is still starting. If this persists, please check the logs.',
          )
          if (!healthAddress)
            return { result: 'starting' as const, message: starting }
          const { exitCode } = await subcontainer.exec([
            'curl',
            '--fail',
            '--silent',
            '--max-time',
            '5',
            `http://${healthAddress}/api/healthz`,
          ])
          return exitCode === 0
            ? { result: 'success' as const, message: i18n('Forgejo is ready') }
            : { result: 'failure' as const, message: starting }
        },
      },
      requires: [],
    })
    .addOneshot('admin-user', {
      subcontainer,
      exec: {
        fn: async () => {
          const res = await subcontainer.execFail(
            [
              'forgejo',
              'admin',
              'user',
              'list',
              '--admin',
              '--work-path',
              '/data',
            ],
            {
              user: 'git',
            },
          )
          const lines = (res.stdout as string).trim().split('\n')
          if (lines.length <= 1) {
            await sdk.action.createOwnTask(effects, createAdmin, 'important', {
              reason: i18n('Create your first admin user and password'),
            })
          }
          return null
        },
      },
      requires: ['primary'],
    })
})

type ForgejoEnv = ForgejoMailer & {
  FORGEJO__lfs__PATH: '/data/git/lfs'
  FORGEJO__server__LFS_START_SERVER: 'true'
  FORGEJO__server__ROOT_URL: string
  FORGEJO__server__SSH_DOMAIN: string
  FORGEJO__server__SSH_PORT?: string
  FORGEJO__security__INSTALL_LOCK: 'true'
  FORGEJO__security__SECRET_KEY: string
  FORGEJO__session__COOKIE_NAME: 'i_like_forgejo'
  FORGEJO__service__DISABLE_REGISTRATION: string
  FORGEJO__repository_0X2E_signing__SIGNING_KEY: string
  FORGEJO__repository_0X2E_signing__SIGNING_NAME: string
  FORGEJO__repository_0X2E_signing__SIGNING_EMAIL: string
  FORGEJO__repository_0X2E_signing__MERGES: string
  FORGEJO__repository_0X2E_signing__CRUD_ACTIONS: 'always' | 'never'
}

type ForgejoMailer =
  | {
      FORGEJO__mailer__ENABLED: 'false'
    }
  | {
      FORGEJO__mailer__ENABLED: 'true'
      FORGEJO__mailer__PROTOCOL: 'smtps' | 'smtp+starttls'
      FORGEJO__mailer__SMTP_ADDR: string
      FORGEJO__mailer__SMTP_PORT: string
      FORGEJO__mailer__FROM: string
      FORGEJO__mailer__USER: string
      FORGEJO__mailer__PASSWD: string
    }
