# Reacher CM Registry

The recipes, plugins and themes that [Reacher CM](https://github.com/rsipka/ReacherCM)
offers in its Recipes, Plugins > Marketplace and Settings > Appearance panels.
The app reads the three index files below from the `main` branch.

| Index | Used by | Entries |
| ----- | ------- | ------- |
| [`recipes.json`](recipes.json) | Recipes > Registry | scripts in [`recipes/`](recipes) |
| [`plugins.json`](plugins.json) | Plugins > Marketplace, first-run setup | none yet |
| [`themes.json`](themes.json) | Settings > Appearance, first-run setup | none yet (the app bundles its themes) |
| [`news.json`](news.json) | News popup at start, Settings > About > News | none yet |

Every entry carries a SHA-256 of the file it points to, and the app refuses a
download that does not match. That pin only proves the bytes are the ones in
this repository: **merging a pull request here is the review**. A recipe is a
shell script that runs on someone's server, and a plugin can be given
permission to run commands, so read every change before merging.

## News

Add an item to [`news.json`](news.json) and merge it: every Reacher CM that has
*Show news at start* on (the default) shows it once in a popup at its next
start, and never again on that device. The app reads this one public file with
a plain GET and sends nothing back. With nothing new, or offline, nothing
appears.

```json
[
  {
    "id": "2026-12-29-web-app",
    "date": "2026-12-29",
    "title": "Reacher CM in the browser",
    "body": "Short text. Lines starting with \"- \" are a list, \"# \" a heading,\nand https:// links can be clicked.",
    "link": "https://github.com/rsipka/ReacherCM/releases",
    "linkLabel": "Release notes",
    "until": "2027-01-31",
    "minVersion": "26.12.1",
    "maxVersion": "26.12.9",
    "platforms": ["windows", "macos", "linux", "android", "ios"],
    "translations": { "cs": { "title": "Reacher CM v prohlížeči", "body": "Krátký text." } }
  }
]
```

Only `id`, `date` and `title` are required.

- `id` must be unique and never reused: a device that has shown an id never
  shows it again. Editing an item that is already out does not show it again;
  post a new id for that.
- `date` (YYYY-MM-DD) is the first day it is shown, so an item can be posted
  ahead of time. `until` is the last day; without it, 30 days after `date`.
- `minVersion` / `maxVersion` limit it to app versions (a `-dev.N` build counts
  as just before its release). `platforms` limits it to those systems.
- `translations` give the title and body in the app's language (`cs`, `de`,
  ...); missing ones fall back to the text above.
- Newest first is easiest to read; the app reads only the first 50 items, so
  drop expired ones now and then.

`node validate-news.mjs` checks the file the way the app reads it; CI runs it.

## Recipes

See [CONTRIBUTING.md](CONTRIBUTING.md). In short: add `recipes/<id>.sh`, run
`node build-index.mjs --write`, then `node validate.mjs`, and commit both.

## Plugins

An entry in `plugins.json` points at a release zip of the plugin:

```json
{
  "id": "example",
  "name": "Example",
  "version": "1.0.0",
  "description": "One line.",
  "author": "you",
  "repo": "you/reachercm-plugin-example",
  "keywords": ["optional", "search", "terms"],
  "downloadUrl": "https://github.com/you/reachercm-plugin-example/releases/download/v1.0.0/example.zip",
  "sha256": "<sha256 of the zip>",
  "permissions": ["ssh_exec"]
}
```

## Themes

An entry in `themes.json` points at a theme JSON file, best kept in `themes/`
here so the review covers it:

```json
{
  "id": "example",
  "name": "Example",
  "author": "you",
  "version": "1.0.0",
  "appearance": "dark",
  "description": "One line.",
  "url": "https://raw.githubusercontent.com/rsipka/ReacherCM-Registry/main/themes/example.json",
  "sha256": "<sha256 of the file>"
}
```

## Credits

The recipe format, tooling and the first three recipes come from
[Reach](https://github.com/alexandrosnt/Reach) by Alexander Nt., which
Reacher CM is built on. MIT licensed, see [LICENSE](LICENSE).
