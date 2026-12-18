# Drafts

A selection-first Markdown editor built on Constructive Workspace.

## Run

Use Node 22.18+ and pnpm 10.18.3:

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open the local URL printed by Vite (normally http://localhost:5173). No key is
needed to write, select, save clips, compare, branch, restore or export versions.
Choose the writing partner when you want suggestions, then connect a provider
through the existing Workspace settings. Suggestions never change a draft until
accepted. A stale suggestion cannot overwrite newer typing.

## Verify and preview

```sh
pnpm check
pnpm preview
```

The production build is static. It intentionally has no shared inference
backend: local editing/review works, and the writing partner explains how to run
the local companion. Provider API keys and subscription credentials are handled
by the existing inference plugin and stored outside the checkout at
`~/.config/constructive-workspace/drafts/auth.json` (override with
`DRAFTS_AUTH_PATH`). Never put credentials in `.env` files, browser storage or
Workspace state. The local companion requires loopback, same-origin requests;
do not expose it as a public shared server.

## Composition, not a fork

This small app is derived from the MIT-licensed
[Workspace starter](https://github.com/constructive-io/constructive-workspace-starter).
It composes the Drafts panes, document store, inference adapter and tool-free Pi
harness from
[Workspace Plugins](https://github.com/constructive-io/constructive-workspace-plugins),
with prose review in its separate `@constructive-workspace/text-review` package.
That package owns `diff` and imports Blocks primitives; domain-specific review
dependencies are not added to the shared UI library.
No editor logic is copied here. Git dependencies pin exact revisions; global
overrides keep every plugin on a single Workspace core and chrome instance.
Vite's runner config loader is intentional: it transforms the source-distributed
TypeScript Node adapter instead of externalizing it to Node's unsupported
`node_modules` type stripping.

Texts and history stay in this browser behind the plugin's typed store contract.
Saves queue under Web Locks; simultaneous tabs cannot silently overwrite each
other. Temporary sessions, conflicts and storage failures are visible, and
export provides a recovery path. Browser storage is not cloud sync: keep backups.

The host owns Constructive brand tokens and the quiet, borderless app surface.
Shared settings, menus, onboarding and reusable panes stay upstream. The design
direction and product plan are tracked in
[Constructive Planning](https://github.com/constructive-io/constructive-planning/issues/2692).

Inter and Geist Mono fonts retain their licenses in `src/fonts`.
