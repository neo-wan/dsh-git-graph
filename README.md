# Git Graph

A Git Graph panel for the DSH Web GUI. The entry button sits in the top-right
session-header utilities. A blank session's shell hides that utility row, so
the same icon also appears in the composer dock until the first message starts
the session. Either entry opens a full-screen graph with commit lanes,
branches, tags, remotes, commit details, changed files and unified diffs.

## What it does

- Commit graph across local branches, remote-tracking branches, tags and HEAD,
  with colored lanes, merge edges, ref chips and search.
- Branch / tag / remote sidebar with filtering, and per-ref actions: checkout,
  merge into the current branch, rebase the current branch, rename and delete.
- Commit details: author, committer, dates, parents, refs, message body,
  changed files and unified diff; working-tree changes appear as a dedicated
  first row.
- Commit actions: checkout (detached), create branch, merge, rebase,
  cherry-pick, revert, reset (soft / mixed / hard), tag, copy hash and compare
  two commits with Ctrl/Cmd-click.
- Repository actions: fetch, fast-forward pull, push (with upstream setup on
  the first push), refresh and auto-refresh on focus.

The Host half runs Git only inside registered workspaces. Paths are
canonicalized and checked against the workspace registry; action arguments are
passed to Git as an argument vector, never through a shell.

## Icons

The interface icons and the plugin card mark use geometry from
[Lucide](https://lucide.dev) (`lucide-static` v1.93.0), not hand-drawn paths.
Lucide is distributed under the ISC license; the required notice and the
Feather-derived MIT notice are in [NOTICE.md](NOTICE.md).
