# Changesets

Every PR that changes a package needs a changeset:

```bash
pnpm changeset
```

Pick the packages, the bump (patch = token value tweak, minor = new tokens/classes,
major = renamed/removed tokens), and write a one-line summary. Commit the generated file.
