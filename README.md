# Git Graph

A Git Graph panel for the DeepSeek Harness (DSH) Web GUI. Open it from the Git
icon in the top-right session header (or the composer dock of a new session) to
browse commit lanes, branches, tags and remote refs, inspect commits with diffs,
manage worktree changes and run common Git actions without leaving the
conversation.

![Git Graph panel showing commit lanes, branches, tags, source control and worktree changes](docs/screenshots/overview.png)

## Highlights

- **Commit graph** — colored lanes for local and remote branches, tags and HEAD,
  with search, branch filtering and ref chips.
- **Commit details and diffs** — expand a commit for hash, parents, author,
  committer, date, refs, message, changed files and a side-by-side diff.
- **Worktree row mark** — a Session that started in a newly created worktree
  shows the branch-outline glyph at the right edge of its session-list row,
  restoring the mark DSH 0.4 removed from the row.
- **Source Control and worktrees** — list repositories and worktrees, inspect
  each checkout's staged, unstaged and untracked changes, and stage, unstage,
  commit or discard per worktree.
- **Git actions** — checkout, branch, merge, rebase, cherry-pick, revert, reset,
  tag, compare, fetch, fast-forward pull and push.
- **On-demand AI analysis** — after expanding a worktree with uncommitted
  changes, send its diff to the conversation's selected model to group changes
  by product feature. Nothing is sent until you click.
- **Workspace-scoped** — the Host runs Git only inside registered DSH
  workspaces and passes arguments without a shell.

## Screenshots

![Commit details with a side-by-side diff](docs/screenshots/commit-diff.png)

![Linked worktree changes with the AI analysis action](docs/screenshots/worktrees.png)

## Install

Requires DSH 0.3.0-rc.2+ (0.3.x) or 0.4.0-rc.1+ (0.4.x), and Git on `PATH` (`git.exe` on Windows). The
plugin is a Web UI bundle, so it runs in both the browser Web GUI and the DSH
Desktop app on macOS and Windows.

```sh
dsh plugin --profile web add @neo_wan/dsh-git-graph
```

Replace `web` with the profile you run (for example `desktop`). You can also
install `@neo_wan/dsh-git-graph` from the Plugin Manager. If the Git Graph
entry or its API does not appear after installing, quit and restart DSH
completely.

The entry button sits in the top-right session-header utilities. A blank
session's shell hides that utility row, so the same icon also appears in the
composer dock until the first message starts the session.

## What it does

- Commit graph across local branches, remote-tracking branches, tags and HEAD,
  with colored lanes, merge edges, ref chips and search.
- Branch selection in a dropdown at the top of the graph pane (to the right of
  the Source Control column, with its own filter row instead of spanning both
  columns) that accepts typed fuzzy filtering with keyboard navigation and
  multi-select. Clicking an option toggles it without closing the menu; the
  graph then shows the union of the selected refs' histories, and the field
  and filter banner summarize every active ref (“All branches” clears the
  selection). Its dropdown is a compact two-column menu: the left categories
  (“All branches”, “Local branches”, “Remote branches”, “Tags”) carry distinct
  icons, accent colors and counts, and only scroll the right list to that
  group, while the right list still contains every option (including “All
  branches”). Local, remote and tag rows have their own kind icon, type badge
  and checkbox; group headings repeat the kind icon and color so the three
  groups are easy to tell apart even when searching,
  “Show remote branches” and “Show tags” checkboxes, and an icon-only fetch
  button plus search / settings / refresh controls. Branch actions (pull and
  push on the current branch, checkout, merge, rebase, rename, delete) live in
  branch chip context menus; node actions (create branch, create tag, checkout,
  merge, rebase, cherry-pick, revert, reset) live in commit context menus
  rather than the title bar.
- Branch chips carry the supplied `branch.svg` glyph and tag chips carry
  `tag_line.svg`, both tinted with the commit lane color. A local branch and
  its same-named remote-tracking branch at the same commit share one chip,
  shown as `master | origin`; a diverged (or local-less) remote keeps Git’s
  `origin/master` spelling. A local branch checked out in a linked worktree
  uses the worktree glyph instead, even when that worktree is clean. Right-click
  a branch chip in the graph (including the worktree row chip) for its menu.
  The panel header shows the repository path with a copy icon that appears on
  hover; branch/dirty badges and the commit count are not shown there.
- The left Source Control column is split into two rounded, shadowed cards:
  the repository card lists the repository and its worktrees (linked worktrees
  nested under the main checkout), and the card below holds the commit box and
  the staged / changes sections. Selecting a row shows that checkout's
  uncommitted changes and targets its commit, stage, unstage and discard
  actions; the worktree this conversation runs in is marked “This chat”. The
  column has no Source Control title bar of its own; its collapse button sits
  at the top-left of the graph pane toolbar next to the branch selector, using
  the supplied sidebar icons to collapse the column and expand it again with a
  smooth width, opacity and slide transition. The divider between the column
  and the graph is a drag handle for resizing the column (200–480px, clamped to
  keep the graph usable); the chosen width is persisted, and the handle also
  responds to Left/Right, Home and End when focused.
- **AI analysis** appears in the changed-files section header of any worktree
  with uncommitted changes (the current checkout or a linked worktree) after
  its dashed row in the graph is expanded. The analysis groups that worktree's
  uncommitted changes (staged, unstaged and untracked) into the product
  features they appear to affect. It uses the conversation's selected model,
  falls back to the deployment default, and runs only when clicked. The result
  includes evidence files, confidence and explicit limits for large,
  truncated or incomplete diffs. It is read-only, keeps the analysis as a
  snapshot, and sends the changed diffs to that model.
- **Worktrees** are selected from that Source Control column and located in
  the graph. A checkout with pending changes has a dashed row above its commit
  (or at the top of the graph when its commit is not shown); expand that row
  to see its staged, unstaged, and untracked files and diffs, or use the
  analysis icon beside the changed-files heading to analyze that worktree's
  uncommitted changes.
  When a DSH session log records creating the worktree, its row tooltip and
  expanded detail header also show the creating DSH branch (session title)
  resolved from that log. The right side of a row normally shows that
  checkout's uncommitted-file count; hovering (or focusing) the row reveals a
  conversation button in its place. The button targets the unarchived DSH
  conversations bound to that checkout through a creation record or its
  working directory, attributed to the most specific worktree that contains it
  (a session in a nested linked worktree is not also listed under the main
  checkout). Even with one bound conversation it opens a centered dialog, and
  clicking a conversation in that dialog navigates to it; the dialog shows each
  conversation's title, session id, creation time, working directory and how
  it is linked to the checkout. Archived conversations are excluded from the
  count and dialog. The repository card expands and collapses with a smooth
  height/opacity transition. Right-clicking a worktree row offers New conversation,
  which creates and opens a DSH conversation whose working directory is that
  checkout. The Session is created in the repository's corresponding DSH
  workspace (using the worktree's own registered workspace when it has one) and
  then moved into the worktree, so it stays grouped under that project; a
  prunable worktree disables this action.
  The same menu offers Delete worktree. It first refuses the main worktree,
  the checkout this conversation is using, a locked or detached worktree,
  a worktree with staged, unstaged or untracked changes, and a worktree whose
  branch is not fully merged into another local branch or its upstream
  tracking branch, then shows a danger confirmation with a check box and
  removes the directory without `--force`; if the checkout is also a registered
  DSH workspace, that registration is removed after the directory is gone.
  The branch and its commits stay; unarchived conversations bound to the
  checkout do not block deletion.
  Checkouts outside registered DSH workspaces show their location and branch.
- Clicking a commit expands its details inline
  beneath that row: hash, parents, author, committer, date, refs, message,
  changed files with per-file added / deleted line counts and unified diff.
  Clicking it again collapses it.
- Diffs render side by side (old on the left, new on the right). When a file
  is opened from a commit, the diff takes over the expanded area with the
  changed-file list kept on the left and a close button at the top right.
- Commit actions live in the row’s right-click menu: checkout (detached),
  create branch or create and checkout a branch, merge, rebase, cherry-pick,
  revert, reset (soft / mixed / hard), tag, copy hash and compare two commits
  with Ctrl/Cmd-click.
- Repository actions: icon-only fetch in the search / settings / refresh
  toolbar row, refresh and auto-refresh on focus. The current branch's
  right-click menu offers fast-forward pull and push (with upstream setup on
  the first push).

The Host half runs Git only inside registered workspaces. Paths are
canonicalized and checked against the workspace registry; action arguments are
passed to Git as an argument vector, never through a shell.

## Icons

The interface icons and the plugin card mark use geometry from
[Lucide](https://lucide.dev) (`lucide-static` v1.93.0), not hand-drawn paths.
Lucide is distributed under the ISC license; the required notice and the
Feather-derived MIT notice are in [NOTICE.md](NOTICE.md). The Session-row
worktree mark uses the `branch-outline` geometry from the DSH product icons
(MIT); its notice is in [NOTICE.md](NOTICE.md).

## License

Apache-2.0. See [LICENSE](LICENSE) for the full text. Third-party icon notices
are in [NOTICE.md](NOTICE.md).
