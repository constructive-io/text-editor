# Drafts app

This repository composes Constructive Workspace. The reusable editor panes,
document store and proposal adapter live in constructive-workspace-plugins;
shared prose review components live in its separate text-review package, which
owns diff and composes Blocks primitives. Do not add domain-specific review
dependencies to the shared Blocks UI library. Fix those at their source, then
update the pinned Git dependency here. Do not copy them into this application.

Keep core and chrome on the same starter revision and preserve the global core
override: duplicate core packages break the Workspace React context.

Use the existing Workspace onboarding and settings; never store inference
credentials in browser storage, Workspace state, or this checkout. Local
inference uses the loopback companion; a static build has no inference backend.

Run `pnpm install --frozen-lockfile` and `pnpm check`. Browser-check desktop and
compact writing flows in light and dark after visual changes. No pre-commit
hooks are currently configured.
