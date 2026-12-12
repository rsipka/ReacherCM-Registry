# Reacher CM Registry

The recipes, plugins and themes that [Reacher CM](https://github.com/rsipka/ReacherCM)
offers in its Recipes, Plugins > Marketplace and Settings > Appearance panels.
The app reads the three index files below from the `main` branch.

| Index | Used by | Entries |
| ----- | ------- | ------- |
| [`recipes.json`](recipes.json) | Recipes > Registry | scripts in [`recipes/`](recipes) |
| [`plugins.json`](plugins.json) | Plugins > Marketplace, first-run setup | none yet |
| [`themes.json`](themes.json) | Settings > Appearance, first-run setup | none yet (the app bundles its themes) |

Every entry carries a SHA-256 of the file it points to, and the app refuses a
download that does not match. That pin only proves the bytes are the ones in
this repository: **merging a pull request here is the review**. A recipe is a
shell script that runs on someone's server, and a plugin can be given
permission to run commands, so read every change before merging.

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
