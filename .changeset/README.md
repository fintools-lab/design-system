# Changesets

Every PR that changes a published package adds a changeset: `pnpm changeset`.

Semver for tokens: a new token or a changed value is **minor**, a renamed or
removed token is **major**, a doc/build-only change is **patch**.
