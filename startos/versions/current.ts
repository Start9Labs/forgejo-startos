import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '17.0.4:0',
  releaseNotes: {
    en_US:
      'Updated Forgejo to 17.0.4, a security release. It fixes a flaw that let a user who can create repositories write files on the server, stops access tokens from adding SSH keys, closes a branch-protection bypass and a commit-status XSS, and fixes a clean-shutdown hang. Full notes: https://codeberg.org/forgejo/forgejo/src/branch/forgejo/release-notes-published/17.0.4.md',
    es_ES:
      'Forgejo actualizado a 17.0.4, una versión de seguridad. Corrige un fallo que permitía a un usuario capaz de crear repositorios escribir archivos en el servidor, impide que los tokens de acceso añadan claves SSH, cierra una forma de eludir la protección de ramas y un XSS en el estado de los commits, y corrige un bloqueo al apagar el servidor. Notas completas: https://codeberg.org/forgejo/forgejo/src/branch/forgejo/release-notes-published/17.0.4.md',
    de_DE:
      'Forgejo auf 17.0.4 aktualisiert, eine Sicherheitsversion. Sie behebt eine Lücke, durch die ein Benutzer, der Repositories anlegen darf, Dateien auf dem Server schreiben konnte, verhindert, dass Zugriffstoken SSH-Schlüssel hinzufügen, schließt eine Umgehung des Branch-Schutzes und eine XSS-Lücke im Commit-Status und behebt ein Hängen beim Herunterfahren. Vollständige Hinweise: https://codeberg.org/forgejo/forgejo/src/branch/forgejo/release-notes-published/17.0.4.md',
    pl_PL:
      'Zaktualizowano Forgejo do 17.0.4, wydania bezpieczeństwa. Naprawia lukę, przez którą użytkownik mogący tworzyć repozytoria mógł zapisywać pliki na serwerze, uniemożliwia tokenom dostępu dodawanie kluczy SSH, usuwa obejście ochrony gałęzi i podatność XSS w statusie commitów oraz naprawia zawieszanie się przy zamykaniu. Pełne informacje: https://codeberg.org/forgejo/forgejo/src/branch/forgejo/release-notes-published/17.0.4.md',
    fr_FR:
      'Mise à jour de Forgejo vers 17.0.4, une version de sécurité. Elle corrige une faille permettant à un utilisateur pouvant créer des dépôts d’écrire des fichiers sur le serveur, empêche les jetons d’accès d’ajouter des clés SSH, ferme un contournement de la protection de branche et une faille XSS dans le statut des commits, et corrige un blocage à l’arrêt. Notes complètes : https://codeberg.org/forgejo/forgejo/src/branch/forgejo/release-notes-published/17.0.4.md',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
