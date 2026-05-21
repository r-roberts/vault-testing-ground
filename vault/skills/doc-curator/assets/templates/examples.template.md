# Doc Curation Examples

Use these examples when creating curation reports and update plans.

## Example: stale docs report section

```markdown
### Stale docs (last_reviewed > 90 days)

| Doc                                       | last_reviewed | Days stale |
| ----------------------------------------- | ------------- | ---------- |
| `docs/developer/architecture-overview.md` | `2025-11-01`  | 123        |
```

## Example: broken references section

```markdown
### Broken references

| Doc                                      | Line | Reference       | Issue               |
| ---------------------------------------- | ---- | --------------- | ------------------- |
| `docs/developer/technologies/tech-nx.md` | 42   | `../missing.md` | File does not exist |
```

## Example: suggested fix

```markdown
### Suggested fixes

- File: `docs/developer/technologies/tech-nx.md`
  - Current: `[Old Link](../missing.md)`
  - Proposed: `[Nx Plugin Guide](../technologies/tech-nx.md)`
  - Reason: restore valid relative link target
```
