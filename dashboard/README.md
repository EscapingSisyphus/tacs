# Optional dashboard

Open [index.html](index.html) directly in a browser to see the fictional demo. The page works offline. The builder reads the weekly focus from Markdown and links to the original files. Calendar and progress data are separate, dated inputs.

With Node.js, run `node dashboard/build.cjs` from the package root to regenerate the demo. To generate your own page, run `node dashboard/build.cjs path/to/week.md`. Place linked focus items at the start of a line as `- [Focus title](relative/path.md)`. Keep the plan and all linked files inside the same workspace as the dashboard. The source link always points to the chosen plan. Review the date and priorities in that plan.

Add a second argument pointing to a local JSON file if you want to show dated calendar or progress data. Copy [context.example.json](context.example.json) for the format. Missing data appears as unavailable. Older or future data shows its date in place of its entries. A failed build leaves the last generated page in place.

## Optional Windows morning opening

Try `dashboard/Open-OnceDaily.ps1` manually first. It opens the local dashboard in your default browser and records the local date under your user profile. If you want it to open automatically, configure your own Windows Task Scheduler task to run the script at your chosen time while you are logged in. Use the script’s full path. The script runs only the browser-opening step. A launch request does not verify that the browser displayed the page or that the underlying plan and data are current.
