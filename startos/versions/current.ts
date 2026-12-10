import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '17.0.3:0',
  releaseNotes: {
    en_US: `Updated Forgejo to 17.0.3, a security release.

- Security: anonymous issue search no longer shows issues from public repositories owned by private users
- Security: repository-scoped access tokens can no longer read metadata of other private repositories
- Security: only admins can rename a branch to or from a protected branch
- Security: release attachments can only be deleted from their own repository
- DSA (\`ssh-dss\`) SSH keys are no longer accepted. Replace one with an Ed25519 or RSA key before updating if you still use it.
- Backups leave out Forgejo’s search indexes and log files, and remove the copies earlier backups left on the backup target. The service’s files are unchanged.

[Full release notes](https://codeberg.org/forgejo/forgejo/releases/tag/v17.0.3)`,
    es_ES: `Forgejo actualizado a 17.0.3, una versión de seguridad.

- Seguridad: la búsqueda anónima de incidencias ya no muestra incidencias de repositorios públicos cuyo propietario es un usuario privado
- Seguridad: los tokens de acceso limitados a un repositorio ya no pueden leer metadatos de otros repositorios privados
- Seguridad: solo los administradores pueden renombrar una rama a o desde una rama protegida
- Seguridad: los adjuntos de una versión solo pueden eliminarse desde su propio repositorio
- Las claves SSH DSA (\`ssh-dss\`) ya no se aceptan. Si aún usa una, sustitúyala por una clave Ed25519 o RSA antes de actualizar.
- Las copias de seguridad no incluyen los índices de búsqueda ni los archivos de registro de Forgejo, y eliminan del destino las copias que dejaron las copias de seguridad anteriores. Los archivos del servicio no se modifican.

[Notas completas de la versión](https://codeberg.org/forgejo/forgejo/releases/tag/v17.0.3)`,
    de_DE: `Forgejo auf 17.0.3 aktualisiert, ein Sicherheitsrelease.

- Sicherheit: Die anonyme Issue-Suche zeigt keine Issues aus öffentlichen Repositorys privater Benutzer mehr an
- Sicherheit: Auf ein Repository beschränkte Zugriffstoken können keine Metadaten anderer privater Repositorys mehr lesen
- Sicherheit: Nur Administratoren können einen Branch in einen geschützten Branch umbenennen oder einen geschützten Branch umbenennen
- Sicherheit: Release-Anhänge lassen sich nur noch aus ihrem eigenen Repository löschen
- DSA-SSH-Schlüssel (\`ssh-dss\`) werden nicht mehr akzeptiert. Ersetzen Sie einen solchen Schlüssel vor dem Update durch einen Ed25519- oder RSA-Schlüssel, falls Sie ihn noch verwenden.
- Sicherungen enthalten die Suchindizes und Protokolldateien von Forgejo nicht und entfernen die von früheren Sicherungen angelegten Kopien vom Sicherungsziel. Die Dateien des Dienstes bleiben unverändert.

[Vollständige Versionshinweise](https://codeberg.org/forgejo/forgejo/releases/tag/v17.0.3)`,
    pl_PL: `Zaktualizowano Forgejo do wersji 17.0.3, wydania bezpieczeństwa.

- Bezpieczeństwo: anonimowe wyszukiwanie zgłoszeń nie pokazuje już zgłoszeń z publicznych repozytoriów należących do prywatnych użytkowników
- Bezpieczeństwo: tokeny dostępu ograniczone do repozytorium nie mogą już odczytywać metadanych innych prywatnych repozytoriów
- Bezpieczeństwo: tylko administratorzy mogą zmienić nazwę gałęzi na chronioną lub zmienić nazwę gałęzi chronionej
- Bezpieczeństwo: załączniki wydania można usuwać tylko z ich własnego repozytorium
- Klucze SSH DSA (\`ssh-dss\`) nie są już akceptowane. Jeśli nadal z takiego korzystasz, zastąp go kluczem Ed25519 lub RSA przed aktualizacją.
- Kopie zapasowe nie obejmują indeksów wyszukiwania ani plików dziennika Forgejo i usuwają z miejsca docelowego kopie pozostawione przez wcześniejsze kopie zapasowe. Pliki usługi pozostają bez zmian.

[Pełne informacje o wydaniu](https://codeberg.org/forgejo/forgejo/releases/tag/v17.0.3)`,
    fr_FR: `Forgejo mis à jour vers 17.0.3, une version de sécurité.

- Sécurité : la recherche anonyme de tickets n’affiche plus les tickets des dépôts publics appartenant à des utilisateurs privés
- Sécurité : les jetons d’accès limités à un dépôt ne peuvent plus lire les métadonnées d’autres dépôts privés
- Sécurité : seuls les administrateurs peuvent renommer une branche vers ou depuis une branche protégée
- Sécurité : les pièces jointes d’une version ne peuvent être supprimées que depuis leur propre dépôt
- Les clés SSH DSA (\`ssh-dss\`) ne sont plus acceptées. Si vous en utilisez encore une, remplacez-la par une clé Ed25519 ou RSA avant la mise à jour.
- Les sauvegardes n’incluent pas les index de recherche ni les fichiers journaux de Forgejo, et suppriment de la destination les copies laissées par les sauvegardes précédentes. Les fichiers du service restent inchangés.

[Notes de version complètes](https://codeberg.org/forgejo/forgejo/releases/tag/v17.0.3)`,
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
