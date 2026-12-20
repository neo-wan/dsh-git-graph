# Git Graph

A Git Graph panel for the DSH Web GUI. The entry button sits in the top-right
session-header utilities. A blank session's shell hides that utility row, so
the same icon also appears in the composer dock until the first message starts
the session. Either entry opens a full-screen graph with commit lanes,
branches, tags, remotes, commit details, changed files and unified diffs.

## What it does

- Commit graph across local branches, remote-tracking branches, tags and HEAD,
  with colored lanes, merge edges, ref chips and search.
- Branch selection in a top dropdown (all refs, local branches, remote branches
  and tags), a “Show remote branches” checkbox, and search / settings / refresh
  controls on the right of the top bar. Ref actions (checkout, merge, rebase,
  rename, delete) remain available from commit and ref context menus.
- Branch chips carry the supplied `branch.svg` glyph and tag chips carry
  `tag_line.svg`, both tinted with the commit lane color. A remote branch whose
  tip matches its same-named local branch renders as `origin|master`; a
  diverged (or local-less) remote keeps Git’s `origin/master` spelling. A local
  branch checked out in a linked worktree uses the worktree glyph instead,
  even when that worktree is clean.
- The Source Control column beside the graph has collapsible staged / changes
  sections and can itself collapse to a slim vertical rail and expand again.
- **AI analysis** in the Source Control column groups the current checkout's
  uncommitted changes (staged, unstaged and untracked) into the product
  features they appear to affect. It uses the conversation's selected model,
  falls back to the deployment default, and runs only when clicked. The result
  includes evidence files, confidence and explicit limits for large,
  truncated or incomplete diffs. It is read-only, keeps the analysis as a
  snapshot, and sends the changed diffs to that model.
- **Worktrees** lists the repository's checkouts and locates their `HEAD` in
  the graph. A checkout with pending changes has a dashed row above its commit.
  Expand that row to see its staged, unstaged, and untracked files and diffs.
  Checkouts outside registered DSH workspaces show their location and branch.
- Clicking a commit expands its details inline
  beneath that row: hash, parents, author, committer, date, refs, message,
  changed files with per-file added / deleted line counts and unified diff.
  Clicking it again collapses it.
- Diffs render side by side (old on the left, new on the right). When a file
  is opened from a commit, the diff takes over the expanded area with the
  changed-file list kept on the left and a close button at the top right.
- Commit actions live in the row’s right-click menu: checkout (detached),
  create branch, merge, rebase, cherry-pick, revert, reset (soft / mixed /
  hard), tag, copy hash and compare two commits with Ctrl/Cmd-click.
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
