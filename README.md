# AI projects

Five small web apps and one scheduled automation that I use myself. They run as artifacts on claude.ai, where the page can call a language model, a small database and Gmail.

I decided what each app should do, tested it in daily use and asked for changes. Claude wrote most of the code.

| App | What it does | What the language model does | What limits it |
|---|---|---|---|
| [Sprechbahn](apps/sprechbahn) | Practice spoken German in everyday scenes | Plays a character, gives feedback, writes new scenes | Replies must be JSON; new scenes are checked before they are shown. Pronunciation practice is scored by plain code |
| [Job Radar](apps/job-radar) | Tracks job openings and applications | Writes a CV and cover letter for one job, sorts company replies | May only use facts from the saved profile; text from postings and emails is treated as data, not instructions |
| [PhD finder](apps/phd-finder) | Tracks PhD openings and deadlines | Searches the web, drafts letters | Finds are labelled "Web find, check it"; missing facts stay in [brackets] |
| [Mail triage](apps/mail-triage) | Shows only the emails that matter | Nothing: fixed rules decide | Rules can be read in the code |
| [Projects board](apps/projects-board) | Shows the state of all projects | Claude writes the status from the projects | The page only displays it and saves ticks |

[automation/daily-job-run.md](automation/daily-job-run.md) shows how the daily job run is instructed and when it has to stop and ask.

## Try it

Open `apps/<name>/index.html` in a browser. Outside claude.ai, `demo/claude-mock.js` stands in for the platform and `demo-data.js` supplies invented data, so no model is called and the answers are fixed.

All names, jobs and emails in the demo are invented. My own data and documents are not in this repository.

![Sprechbahn](docs/sprechbahn-talk.png)
