# TACS — Text-based AI Coordination System

*Keep the work in files. Pick it up in a fresh chat.*

**TACS** is an open-source project by Henrik Ekstam, author of the forthcoming book *Escaping Sisyphus*. [Read more at Sisyphus to Success](https://sisyphus2success.com/).

TACS is a starter kit for coordinating AI-assisted work in plain files. Start with one task and one workspace. Keep decisions, progress and the next step in a short `CURRENT.md`, then give your next chat that file and the relevant working documents.

Try the [offline walkthrough](walkthrough.html) and its fictional project. The optional [dashboard demo](dashboard/index.html) shows how a weekly plan can link to the files where work happens.

## Start here

1. Unzip this package to a location you control. Copy the `work/` folder to a location for your Work instance. The optional [fictional examples](examples/README.md) are outside it. Open [the offline walkthrough](walkthrough.html) for a tour.
2. **If your assistant can access a local folder:** use your app's controls to grant access to the Work folder and its subfolders only, not the package root, examples or Personal. Start a chat and paste: **“Read `START.md` in the Work folder and follow it. I am new; help me get started.”** The assistant should tell you what it can actually read. App setup differs by product.
3. **Without file access:** open `work/START.md`, `work/AGENTS.md`, `work/CURRENT.md` and `work/ARCHITECTURE.md` and paste their contents into the chat with the sentence above. When setting up a project, also paste `work/templates/project/AGENTS.md`, `CURRENT.md` and `START.md` from that template folder. Paste the structure map if the assistant needs it. Save proposed changes yourself.
4. Choose one real task. The assistant can help locate its home or use the local project template. You can explore the examples yourself; they are not live work.
5. To test a handover, start a fresh chat with access to Work only and paste: **“Read `AGENTS.md` and `CURRENT.md` in Work, then the relevant project’s `CURRENT.md`, and help me continue. Tell me what you can access.”** Without file access, paste those files too.

`personal-template/` is optional: ignore it until needed. If used, copy and adapt it into a separate controlled location and grant its assistant access only to that location. Cross-instance sharing is outside this starter. Separate folders and instructions alone do not guarantee privacy: apply actual access controls. Some apps may inject account-level memory into fresh chats; check your settings before sensitive work.

## A few terms

- **Instance:** a separately managed workspace with its own files, assistant instructions and access settings.
- **0000:** instance coordinator. **000:** supports a Work area. **00:** owns substantive work in a local project. These are roles, not automatic processes or approval gates.
- **Run / Deliver / Know:** ongoing responsibilities / useful outputs / reusable knowledge and dialogues.
- **Current state:** a short note about what applies now and what comes next. A **handover** tells a fresh chat where to continue.
- **Canonical original:** the primary home of information; other files link to it.

## Optional services

[Naming](work/services/naming/AGENTS.md), [010 task intake](work/services/task-intake/AGENTS.md) and [011 weekly focus](work/services/weekly-focus/AGENTS.md) can be used in one chat or separate chats. Their example files are templates, not live state. Plain files are enough; Obsidian, sync and integrations are optional.

[Work architecture](work/ARCHITECTURE.md) · [Personal template](personal-template/START.md)

Renaming or moving an existing workspace? Read the short
[relocation and access checklist](RELOCATING.md) before changing paths or app projects.

See [release notes](RELEASE_NOTES.md) for what this candidate covers.

## License

TACS is released under the [MIT License](LICENSE).
