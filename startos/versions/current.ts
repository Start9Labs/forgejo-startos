import { rm } from 'node:fs/promises'
import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'
import { sdk } from '../sdk'

export const current = VersionInfo.of({
  version: '17.0.5:0',
  releaseNotes: {
    en_US:
      'Updated Forgejo to 17.0.5, a security release. It fixes a flaw that let an outsider run a workflow with access to repository secrets through a crafted pull request, closes a remaining way to run code on the server while creating a repository, and stops anonymous issue search from showing issues whose repository owner is not public. The issue search index is rebuilt after the update, so issue searches may be incomplete until it finishes. Full notes: https://codeberg.org/forgejo/forgejo/src/branch/forgejo/release-notes-published/17.0.5.md',
    es_ES:
      'Forgejo actualizado a 17.0.5, una versión de seguridad. Corrige un fallo que permitía a un tercero ejecutar un flujo de trabajo con acceso a los secretos del repositorio mediante un pull request manipulado, cierra otra vía para ejecutar código en el servidor al crear un repositorio e impide que la búsqueda anónima muestre incidencias cuyo propietario del repositorio no es público. El índice de búsqueda de incidencias se reconstruye tras la actualización, por lo que las búsquedas pueden estar incompletas hasta que termine. Notas completas: https://codeberg.org/forgejo/forgejo/src/branch/forgejo/release-notes-published/17.0.5.md',
    de_DE:
      'Forgejo auf 17.0.5 aktualisiert, eine Sicherheitsversion. Sie behebt eine Lücke, durch die Außenstehende über einen manipulierten Pull-Request einen Workflow mit Zugriff auf Repository-Geheimnisse ausführen konnten, schließt einen weiteren Weg, beim Erstellen eines Repositorys Code auf dem Server auszuführen, und verhindert, dass die anonyme Issue-Suche Issues anzeigt, deren Repository-Besitzer nicht öffentlich ist. Der Suchindex für Issues wird nach dem Update neu aufgebaut; bis dahin können Suchergebnisse unvollständig sein. Vollständige Hinweise: https://codeberg.org/forgejo/forgejo/src/branch/forgejo/release-notes-published/17.0.5.md',
    pl_PL:
      'Zaktualizowano Forgejo do 17.0.5, wydania bezpieczeństwa. Naprawia lukę, przez którą osoba z zewnątrz mogła za pomocą spreparowanego pull requesta uruchomić workflow z dostępem do sekretów repozytorium, zamyka kolejny sposób uruchomienia kodu na serwerze podczas tworzenia repozytorium i sprawia, że anonimowe wyszukiwanie nie pokazuje zgłoszeń, których właściciel repozytorium nie jest publiczny. Indeks wyszukiwania zgłoszeń jest odbudowywany po aktualizacji, więc do tego czasu wyniki mogą być niepełne. Pełne informacje: https://codeberg.org/forgejo/forgejo/src/branch/forgejo/release-notes-published/17.0.5.md',
    fr_FR:
      'Mise à jour de Forgejo vers 17.0.5, une version de sécurité. Elle corrige une faille permettant à un tiers d’exécuter un workflow ayant accès aux secrets du dépôt au moyen d’une pull request falsifiée, ferme une autre voie d’exécution de code sur le serveur lors de la création d’un dépôt et empêche la recherche anonyme d’afficher les tickets dont le propriétaire du dépôt n’est pas public. L’index de recherche des tickets est reconstruit après la mise à jour ; les recherches peuvent être incomplètes jusqu’à la fin. Notes complètes : https://codeberg.org/forgejo/forgejo/src/branch/forgejo/release-notes-published/17.0.5.md',
  },
  migrations: {
    up: async () => {
      // Entries indexed before 17.0.5 expose issues of non-public owners.
      await rm(sdk.volumes.main.subpath('gitea/indexers/issues.bleve'), {
        recursive: true,
        force: true,
      })
    },
    down: IMPOSSIBLE,
  },
})
