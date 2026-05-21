---
name: doc-curator
description: Reviews existing documentation for freshness, accuracy, and style compliance. Use when asked to audit docs, check for stale documentation, verify doc quality, or run a periodic documentation review.
---

# Documentation Curator

Run freshness, accuracy, and style audits for workspace docs. Keep this file short and use the supporting files for details.

## Prerequisites

Read before auditing:

- `docs/developer/documentation-standards.md`
- `docs/AGENTS.md`
- [references/checks.md](references/checks.md)
- [references/init-and-config.md](references/init-and-config.md)

## Bootstrap

Run bootstrap first to ensure curation resources and config are present:

```bash
node .cursor/skills/doc-curator/scripts/init-curation.mjs
```

If `docs/curation/impact-matrix.md` or `docs/curation/examples.md` are missing, bootstrap restores them from templates.

## Workflow

1. Enumerate docs under `docs/`.
2. Run all checks from [references/checks.md](references/checks.md).
3. Verify hub coverage and cross-reference versions.
4. Run `pnpm --dir docs/developer lint` and `node .cursor/skills/doc-curator/scripts/validate-docs.mjs`.
5. Produce the curation report in the format defined in `references/checks.md`.

## Modes

- **Full audit:** all docs under `docs/`
- **Targeted audit:** selected files or category

## Supporting Files

- [references/checks.md](references/checks.md)
- [references/init-and-config.md](references/init-and-config.md)
- [../../../docs/curation/impact-matrix.md](../../../docs/curation/impact-matrix.md)
- [../../../docs/curation/examples.md](../../../docs/curation/examples.md)

## Guidelines

- Report facts with evidence and check IDs.
- Sort findings by severity.
- Do not auto-apply fixes unless explicitly asked.
