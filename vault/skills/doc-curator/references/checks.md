# Curation Checks

Detailed definitions for each check the doc-curator skill runs. Each check includes a description, how to verify, and examples of pass/fail.

## 1. Frontmatter compliance

### 1.1 Required fields present

All five frontmatter fields must exist: `title`, `area`, `category`, `tags`, `last_reviewed`.

**Pass:**

```yaml
---
title: 'Testing Standards'
area: 'developer'
category: 'coding-standards'
tags: ['testing', 'vitest', 'playwright', 'xunit']
last_reviewed: '2026-03-04'
---
```

**Fail:**

```yaml
---
title: 'Testing Standards'
tags: ['testing']
---
```

Missing: `area`, `category`, `last_reviewed`.

### 1.2 Valid `area` value

Must be one of: `developer`, `root`.

### 1.3 Valid `category` value

Must be one of: `architecture`, `governance`, `coding-standards`, `technologies`, `meta`, `index`.

### 1.4 Tags count and format

- 2-4 tags required.
- All lowercase.
- No tag should duplicate the `category` value.

**Fail:** `tags: ["coding-standards", "testing"]` when `category: "coding-standards"` -- tag duplicates category.

### 1.5 Title matches H1

The `title` field value must match the document's first H1 heading.

**Pass:** `title: "Testing Standards"` with `# Testing Standards`.

**Fail:** `title: "Testing"` with `# Testing Standards`.

### 1.6 Date format

`last_reviewed` must be a valid ISO 8601 date: `YYYY-MM-DD`.

**Fail:** `last_reviewed: "March 4, 2026"`.

## 2. Freshness

### 2.1 Review age

Calculate days since `last_reviewed`. Flag if > 90 days.

**Pass:** `last_reviewed: "2026-03-04"` checked on 2026-03-04 (0 days).

**Fail:** `last_reviewed: "2025-11-01"` checked on 2026-03-04 (123 days).

## 3. Accuracy

### 3.1 File path references exist

Extract all relative file paths from links (`[text](path)`) and code blocks. Resolve each relative to the doc's directory. Verify the target exists.

**How to verify:**

```bash
# From the doc's directory
test -e "<resolved_path>" && echo PASS || echo FAIL
```

**Fail:** `[CONTRIBUTING.md](../../CONTRIBUTING.md)` when `CONTRIBUTING.md` does not exist at repo root.

### 3.2 Command examples reference valid scripts

Extract shell commands from fenced code blocks (` ```bash `). For commands referencing repo files (e.g. `node devops/scripts/foo.mjs`), verify the script exists.

**Pass:** `pnpm --dir areas/clients/apps/unity dev` -- `areas/clients/apps/unity/package.json` exists.

**Fail:** `node devops/scripts/old-removed-script.mjs` -- file does not exist.

### 3.3 Version references match source of truth

Scan for version patterns and compare:

| Pattern                  | Source of truth                      | How to extract                     |
| ------------------------ | ------------------------------------ | ---------------------------------- |
| Node `XX.Y.Z`            | `.node-version`                      | `cat .node-version`                |
| `pnpm@XX.Y.Z`            | root `package.json` `packageManager` | `grep packageManager package.json` |
| `.NET XX.X` or `netXX.X` | `global.json` or `.csproj` files     | `cat global.json`                  |

**Fail:** Doc states "Node `22.0.0`" but `.node-version` contains `24.7.0`.

## 4. Style and structure

### 4.1 Relative links only

All links to in-repo files must be relative. Flag any absolute GitHub URLs pointing to files in this repo (e.g. `https://github.com/sigaostudios/web-unity-next/blob/...`).

### 4.2 Heading hierarchy

H1 should appear exactly once (the title). H2 for top-level sections, H3 for subsections. No skipped levels (e.g. H1 directly to H3).

### 4.3 Hub coverage

Every doc under `docs/developer/` must be referenced from at least one hub file. Hub files to check:

- `docs/README.md`
- `docs/developer/coding-standards/README.md`
- `docs/developer/coding-standards/client-application-patterns.md`

### 4.4 Document length

Flag docs exceeding 300 lines as candidates for splitting into hub-and-spoke.

### 4.5 Purpose sentence

The first paragraph after H1 should be a concise purpose statement (1-2 sentences). Flag docs that jump directly into content without stating their purpose.
