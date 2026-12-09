# 🎄 guildmas-automation

'Twas the night before shipping, and all through the repo,
Not a workflow was idle—not even the TODO.
The stockings were hung by the issue queue with care,
In hopes that Saint CI soon would be there.

Welcome to **Guildmas Automation**, a festive chained GitHub Actions demo built for the **'Twas the Night** hackathon stop. It is merry, but it is also useful: every night, one workflow inspects repositories for leftover work markers, publishes a rolling naughty-or-nice report, and then a second workflow wakes up to deliver a morning digest comment.

## 🔁 The automation chain

### 1. Nightly naughty-or-nice sweep

Defined in [`.github/workflows/nightly-sweep.yml`](.github/workflows/nightly-sweep.yml).

- Runs on a nightly schedule (`0 6 * * *`), on pushes to `main`, and manually with `workflow_dispatch`.
- Clones both scan targets:
  - [`Aws8/guildmas-automation`](https://github.com/Aws8/guildmas-automation)
  - [`Aws8/gingerbread-village`](https://github.com/Aws8/gingerbread-village)
- Searches code-like files for lingering `TODO`, `FIXME`, and `HACK` markers.
- Classifies `TODO` as nice-ish workshop chores and `FIXME`/`HACK` as naughty bits of coal.
- Creates or updates the open issue titled `🎄 Naughty-or-Nice List — <date>` with a formatted report.
- Writes the same report to the GitHub Actions step summary.

### 2. Morning digest chain

Defined in [`.github/workflows/morning-digest.yml`](.github/workflows/morning-digest.yml).

- Listens for the `workflow_run` completion event from **Nightly naughty-or-nice sweep**.
- When the sweep succeeds, finds the latest open naughty-or-nice issue.
- Posts a cheerful morning digest comment containing the counts, links to both runs, and a seasonal joke.
- Supports manual `workflow_dispatch` as a fallback for testing.

That means automation **#1 kicks off automation #2**: the sweep finishes, the digest wakes, and the issue gets a fresh cup of cocoa-shaped commentary. ☕

## 🧹 Why scan ourselves?

This repository intentionally contains a small [`src/`](src/) workshop with real demonstration markers. They make the sweep observable end to end without pretending that perfectly clean demo code has chores hiding under the tree. The scan is still genuine: the workflow clones the repos fresh on the runner and counts the markers it finds there.

## 🔐 Permissions

Both workflows use the least permissions they need:

```yaml
permissions:
  contents: read
  issues: write
```

No personal access token is required; each job uses GitHub Actions' built-in `GITHUB_TOKEN` through the `GH_TOKEN` environment variable.

## 🎁 Manual operation

Run the first workflow manually:

```bash
gh workflow run nightly-sweep.yml --repo Aws8/guildmas-automation
```

Then watch the chain:

```bash
gh run list --repo Aws8/guildmas-automation --limit 10
gh issue list --repo Aws8/guildmas-automation --state open
```

If you need to test only the digest leg, use:

```bash
gh workflow run morning-digest.yml --repo Aws8/guildmas-automation
```

May your queues be merry, your cron jobs punctual, and your issue tracker bright! ✨
