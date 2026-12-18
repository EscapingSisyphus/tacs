# Renaming or relocating a workspace

Renaming a folder, renaming an app project, moving a chat to another app project,
and changing that chat's filesystem access are separate operations. Do not assume
that changing one updates the others. Exact behavior depends on the assistant app.

## Observed migration pitfall

In one local deployment, a regional steward's chat could read material in a new
location but could not create a project there: the destination was outside that
session's writable roots. The app project's visible name did not establish its
actual write access. The user reported that creating a new app project bound to
the intended folder and moving the existing steward chat into it resolved access;
the steward then resumed the requested copy and path checks.

The underlying cause was not established. This is an operational observation,
not a verified product bug or a promise that every app supports this remedy.
Read access alone does not prove write access. Instructions in AGENTS.md do not
grant filesystem permissions.

## Safe relocation checklist

1. Agree the exact destination and whether this step is a copy or a move. Keep
   the old material unchanged until the new copy has been checked when practical.
2. Check the saved app project's actual folder binding and the chat's current
   working directory and permitted write roots, not just its sidebar name.
3. Before a large copy, verify narrow write access at the intended destination.
   Use an authorized disposable test file only if needed; do not overwrite a real
   file as a test. Stop on denial rather than making a wrongly placed substitute.
4. If necessary, use the app's supported controls to rebind the project, move the
   chat into a correctly bound project, or start a fresh chat with a short file
   handover. Re-check actual access. Do not bypass sandbox restrictions or edit
   internal app databases to force a migration.
5. Preserve the stable identity. Update its canonical path only as part of the
   agreed switch, together with current-state notes and active references.
6. Check path-sensitive content: linked notes, attachments, scripts, Canvas file
   nodes and database-view filters. A copied view may still target the old home
   or combine both copies. File checks do not replace visual checks where needed.
7. Confirm one editable canonical home. Only then retire the old working copy or
   archive the old chat as agreed. Do not delete source material automatically.

A familiar chat with its history intact can still have the wrong file access.
A new chat with the right access still needs a useful handover. Verify both.

This checklist is for workspace setup and relocation, not mandatory reading at
every ordinary chat start. No personal paths, live identities or customer material
are required to apply it.
