import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '17.0.2:1',
  releaseNotes: {
    en_US:
      'Backups leave out Forgejo’s search indexes and log files. Copies made by earlier backups stay on the backup target.',
    es_ES:
      'Las copias de seguridad no incluyen los índices de búsqueda ni los archivos de registro de Forgejo. Las copias hechas por copias de seguridad anteriores permanecen en el destino.',
    de_DE:
      'Sicherungen enthalten die Suchindizes und Protokolldateien von Forgejo nicht. Von früheren Sicherungen angelegte Kopien bleiben auf dem Sicherungsziel.',
    pl_PL:
      'Kopie zapasowe nie obejmują indeksów wyszukiwania ani plików logów Forgejo. Kopie utworzone przez wcześniejsze kopie zapasowe pozostają w miejscu docelowym.',
    fr_FR:
      'Les sauvegardes n’incluent pas les index de recherche ni les fichiers journaux de Forgejo. Les copies faites par les sauvegardes précédentes restent sur la destination.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
