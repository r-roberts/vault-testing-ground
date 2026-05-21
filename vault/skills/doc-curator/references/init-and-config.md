# Init and Config

The doc-curator skill stores docs-root configuration in a generated local memory file and ensures required curation docs exist.

## Bootstrap command

```bash
node .cursor/skills/doc-curator/scripts/init-curation.mjs
```

## Behavior

The script will:

1. Read `.cursor/skills/doc-curator/assets/memory.template.json`.
2. Create `.cursor/skills/doc-curator/assets/.memory.local.json` if it does not exist.
3. Resolve `docsRoot` from:
   - `--docs-root <path>` argument
   - existing `.memory.local.json`
   - template default (`docs`)
4. Ensure these files exist under `<docsRoot>/curation/`:
   - `impact-matrix.md`
   - `examples.md`
5. Seed missing files from templates in `.cursor/skills/doc-curator/assets/templates/`.

## Notes

- `.memory.local.json` is local runtime state and should not be committed.
- Re-run bootstrap any time docs are moved or curation files are removed.
