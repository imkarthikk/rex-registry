# Rex extensions: the community registry

A list of **extensions, plugins and tools for [Rex](https://www.superlogical.com/rex)**, the terminal multiplexer by Superlogical. Browse them here, or inside Rex with the [extension store](https://github.com/imkarthikk/rex-extensions/tree/main/store).

![Rex extension store: a two-pane list of Rex extensions with shortcuts](og.png)

## Install a Rex extension

1. Install the store: `git clone https://github.com/imkarthikk/rex-extensions ~/.config/rex/extensions/imkarthikk-rex-extensions && node ~/.config/rex/extensions/imkarthikk-rex-extensions/store/store.js --setup`
2. Press `cmd+shift+e` in Rex. The store lists every extension below, with its shortcut.
3. Move to one and press Enter.

## Rex extensions

<!-- list -->
| Extension | What it does | Shortcut | Author |
| --- | --- | --- | --- |
| [Extension Store](https://github.com/imkarthikk/rex-extensions) | This store. Browse, install and remove Rex extensions from the community registry. | `cmd+shift+e` | imkarthikk |
| [mcc usage panel](https://github.com/imkarthikk/rex-extensions) | Claude Code 5-hour and weekly usage per account, in a strip under your tab. | `cmd+shift+u` | imkarthikk |
| [GitHub panel](https://github.com/luongnv89/rex-extensions) | Open pull requests and issues of the repo you're in, GitHub or GitLab, in a side pane. Resolve with an agent, merge, close. | `cmd+shift+g` | luongnv89 |
| [Sidebar labels](https://github.com/luongnv89/rex-extensions) | Each tab's machine and folder before its title in the sidebar, so tabs stay distinct. Works over ssh. | `cmd+shift+l` | luongnv89 |
| [Color themes](https://github.com/luongnv89/rex-extensions) | Eight color themes such as aura, synthwave-84 and zed-light. Install one, several or all. |  | luongnv89 |
| [Undo close](https://github.com/lakshaybhushan/rex-undo-extension) | Reopen the pane, tab or session you just closed, with whatever was running in it. | `cmd+shift+t` | lakshaybhushan |
| [Agents HUD](https://github.com/justinyanme/rex-agents-hud) | Menu bar HUD and Rex extension that monitors running coding agents and jumps to them. |  | justinyanme |
| [Resource monitor](https://github.com/crizant/rex-resources) | Keyboard-driven TUI resource monitor plugin. Needs a prebuilt binary or cargo. |  | crizant |
| [Tab alternate](https://github.com/jspiro/rex-plugins) | Jump back to the previously used tab. Lua module, set up by hand. | `ctrl+tab` | jspiro |
| [rexworks](https://github.com/good-banana/rexworks) | A set of Rex utilities: md-viewer, nubs and sideclick. |  | good-banana |
| [Session tree](https://github.com/za-arthur/rex-session-tree) | Claude Code conversations of the current repo as a tree, with forks, in a floating dashboard. | `cmd+shift+j` | za-arthur |
| [Unread tabs](https://github.com/kksat/rex-extensions) | Lists tabs whose programs need attention (blocked, error, done) and jumps to the one you pick. | `alt+cmd+j` | kksat |
| [Repositories and Add to Chat](https://github.com/madeleineostoja/rex-extensions) | One session per Git repo and one tab per worktree, plus quoting agent output into your next message. |  | madeleineostoja |
<!-- /list -->

## Add your Rex extension

Press `s` in the store to open the submission form, or open a PR that adds one object to `registry.json`:

| Field | Meaning |
| --- | --- |
| `name`, `title`, `description`, `author`, `tags` | Shown in the store. Keep the description to one sentence. |
| `repo` | `owner/repo` on GitHub. |
| `sha` | The full 40-character commit the store checks out. The store refuses to install an entry without it. A new `sha` shows as an update. |
| `dir` | Folder in the repo to run commands in. Optional. |
| `install`, `remove` | Command arrays, run in `dir`, such as `["node","install.js"]`. The first item is `node` or `sh`, the second a file in the repo. |
| `reinstall` | `true` to run `install` again after an update. |
| `lua` | Instead of `install`: a Lua file the store loads with `dofile` from `init.lua`. Add `action` and `key` for a keybinding. |
| `shortcut`, `howto` | The key and a one-line tip, shown under the description. |
| `detect` | Text that shows in `init.lua`, outside comments, once installed. Defaults to `lua`. |
| `manual` | `true` when the extension needs hand setup. The store shows the repo and opens it with `o`. |

Run `node check.js` before you open the PR. It validates the file and refreshes the table above. CI also runs `node check.js --online`, which checks that each repo and `sha` exists.

The store runs `install` code from the listed repo, at the pinned `sha`, on the user's machine, after a confirm prompt. List only code you have read.

## FAQ

**What is a Rex extension?** A Lua file that Rex loads from `init.lua`, often with a program that runs in a pane. Examples: a GitHub pull request panel, a Claude Code usage strip, color themes.

**Is there an official Rex plugin store?** No. This community registry and its store fill that gap.

**Does this work with Rex for Mac, Linux and Windows?** The store runs wherever `rex` and Node 20 or later run. Each extension lists its own limits.

MIT.
