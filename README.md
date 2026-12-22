# rex-registry

A community list of extensions for [Rex](https://www.superlogical.com/rex), the terminal multiplexer. The [extension store](https://github.com/imkarthikk/rex-extensions/tree/main/store) (`cmd+shift+e` in Rex) reads `registry.json` from this repo.

## Add an extension

Open a PR that adds one object to `registry.json`:

| Field | Meaning |
| --- | --- |
| `name`, `title`, `description`, `author`, `tags` | Shown in the store. Keep the description to one sentence. |
| `repo` | `owner/repo` on GitHub. |
| `dir` | Folder in the repo to run commands in. Optional. |
| `install`, `remove` | Command arrays, run in `dir`, such as `["node","install.js"]`. |
| `lua` | Instead of `install`: a Lua file the store loads with `dofile` from `init.lua`. Add `action` and `key` for a keybinding. |
| `shortcut`, `howto` | The key and a one-line tip, shown under the description. |
| `detect` | Text that shows in `init.lua` once installed. Defaults to `lua`. |
| `manual` | `true` when the extension needs hand setup. The store shows the repo and opens it with `o`. |

The store runs `install` code from the listed repo on the user's machine, after a confirm prompt. List only code you have read. A PR must keep `registry.json` valid: `node check.js`.

MIT.
