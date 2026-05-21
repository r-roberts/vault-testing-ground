#!/usr/bin/env node

import { execSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { dirname, relative, resolve } from 'node:path'
import { loadDocsRoot, REPO_ROOT } from './_config.mjs'

const docsRoot = loadDocsRoot()
const DOCS_ROOT = resolve(REPO_ROOT, docsRoot)
const HUB_FILES = [
  `${docsRoot}/README.md`,
  `${docsRoot}/developer/coding-standards/README.md`,
  `${docsRoot}/developer/coding-standards/client-application-patterns.md`,
]

const issues = []
const add = (file, check, message) => issues.push({ file: relative(REPO_ROOT, file), check, message })
const docs = process.argv.slice(2).length
  ? process.argv
      .slice(2)
      .map((p) => resolve(REPO_ROOT, p))
      .filter((p) => existsSync(p))
  : execSync(`find ${DOCS_ROOT} -name '*.md' -type f`, { encoding: 'utf8' }).trim().split('\n').filter(Boolean)

for (const filePath of docs) {
  const content = readFileSync(filePath, 'utf8')
  const links = [...content.replace(/^```[\s\S]*?^```/gm, '').matchAll(/\[[^\]]*]\(([^)]+)\)/g)].map((m) => m[1])
  for (const href of links) {
    if (href.startsWith('http') || href.startsWith('#')) continue
    const targetPath = resolve(dirname(filePath), href.split('#')[0])
    if (!existsSync(targetPath)) add(filePath, '3.1', `Broken link: ${href}`)
  }
}

const hubs = HUB_FILES.filter((h) => existsSync(resolve(REPO_ROOT, h))).map((h) =>
  readFileSync(resolve(REPO_ROOT, h), 'utf8'),
)
for (const filePath of docs.filter((f) => relative(REPO_ROOT, f).startsWith(`${docsRoot}/developer/`))) {
  const rel = relative(REPO_ROOT, filePath)
  const linked = hubs.some((h) => h.includes(rel.replace(`${docsRoot}/`, '')) || h.includes(rel.split('/').pop()))
  if (!linked) add(filePath, '4.3', 'Not referenced from hub files')
}

if (issues.length === 0) {
  console.log(`All ${docs.length} docs pass validation (docsRoot=${docsRoot}).`)
  process.exit(0)
}
console.log(`${issues.length} issue(s) found:`)
for (const i of issues) console.log(`- ${i.file} [${i.check}] ${i.message}`)
process.exit(1)
