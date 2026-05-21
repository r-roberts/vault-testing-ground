# Impact Matrix

Maps monorepo area paths to the docs that typically need reviewing when those areas change.

## Area-to-doc mapping

### `areas/api/`

| Change scope                             | Docs to check                                                              |
| ---------------------------------------- | -------------------------------------------------------------------------- |
| New/changed endpoints                    | `developer/architecture-overview.md`                                       |
| EF Core migrations or data model changes | `developer/technologies/tech-ef-core.md`                                   |
| New package under `areas/api/packages/`  | `developer/architecture-overview.md`, `developer/architecture-diagrams.md` |
| C# patterns or conventions               | `developer/coding-standards/csharp/` (relevant file)                       |
| Aspire configuration                     | `developer/technologies/tech-aspire.md`                                    |
| Test infrastructure changes              | `developer/coding-standards/testing/README.md`                             |

### `areas/clients/`

| Change scope                              | Docs to check                                                                                                                                |
| ----------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| New route or major UI feature             | `developer/architecture-overview.md`                                                                                                         |
| State management or query pattern changes | `developer/coding-standards/client-application-patterns/core.md`, `developer/coding-standards/client-application-patterns/react-tanstack.md` |
| New domain UI package                     | `developer/coding-standards/client-application-patterns.md` (hub), `developer/architecture-overview.md`                                      |
| Shell/chrome changes                      | `developer/coding-standards/client-application-patterns/core-components.md`                                                                  |
| Electron changes                          | `developer/technologies/tech-electron.md`                                                                                                    |
| TanStack Router/Start/Query patterns      | `developer/technologies/tech-tanstack.md`, `developer/coding-standards/client-application-patterns/react-tanstack.md`                        |
| Tailwind config or styling approach       | `developer/technologies/tech-tailwind.md`                                                                                                    |
| Vite config changes                       | `developer/technologies/tech-vite.md`                                                                                                        |
| TypeScript conventions                    | `developer/coding-standards/client-application-patterns/typescript.md`                                                                       |
| Test changes (Vitest or Playwright)       | `developer/coding-standards/testing/README.md`                                                                                               |

### `areas/sdk/`

| Change scope                           | Docs to check                                                                                                   |
| -------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| New SDK domain package                 | `developer/architecture-overview.md`, `developer/coding-standards/client-application-patterns.md` (SDK section) |
| Changed package exports or API surface | `developer/coding-standards/client-application-patterns/infrastructure.md`                                      |
| Schema or validation changes           | `developer/coding-standards/client-application-patterns/core.md`                                                |

### `devops/`

| Change scope                       | Docs to check                                                                                |
| ---------------------------------- | -------------------------------------------------------------------------------------------- |
| Release scripts or components.json | `developer/release-governance.md`                                                            |
| Aspire AppHost changes             | `developer/technologies/tech-aspire.md`                                                      |
| CI workflow changes                | `developer/architecture-tooling.md`, `developer/coding-standards/github-actions-and-yaml.md` |
| Node ESM script conventions        | `developer/coding-standards/node-esm-scripts.md`                                             |

### `docs/`

| Change scope           | Docs to check                                      |
| ---------------------- | -------------------------------------------------- |
| New doc added          | `docs/README.md` (add to index), relevant hub file |
| Doc removed or renamed | `docs/README.md`, all hub files that referenced it |
| `AGENTS.md` changes    | `developer/architecture-tooling.md` (AI section)   |

### Root files

| Change scope                                     | Docs to check                                                            |
| ------------------------------------------------ | ------------------------------------------------------------------------ |
| `.node-version` or `package.json` engine changes | All docs referencing Node/pnpm versions                                  |
| `nx.json` changes                                | `developer/technologies/tech-nx.md`, `developer/architecture-tooling.md` |
| `biome.json` changes                             | `developer/architecture-tooling.md`                                      |
| `CONTRIBUTING.md` changes                        | `docs/README.md` (verify link)                                           |
