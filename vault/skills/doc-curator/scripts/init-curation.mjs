#!/usr/bin/env node

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'

const SKILL_ROOT = resolve(dirname(new URL(import.meta.url).pathname), '..')
const REPO_ROOT = resolve(SKILL_ROOT, '../../../..')
const ASSETS_ROOT = resolve(SKILL_ROOT, 'assets')
const TEMPLATE_ROOT = resolve(ASSETS_ROOT, 'templates')
const MEMORY_TEMPLATE = resolve(ASSETS_ROOT, 'memory.template.json')
const MEMORY_LOCAL = resolve(ASSETS_ROOT, '.memory.local.json')

function parseArgs(argv) {
  const opts = {}
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--docs-root' && argv[i + 1]) opts.docsRoot = argv[++i]
  }
  return opts
}

function readJson(path, fallback) {
  if (!existsSync(path)) return fallback
  return JSON.parse(readFileSync(path, 'utf8'))
}

function ensureMemory(opts) {
  const template = readJson(MEMORY_TEMPLATE, { docsRoot: 'docs', initializedAt: null })
  const local = readJson(MEMORY_LOCAL, {})
  const next = {
    ...template,
    ...local,
    ...(opts.docsRoot ? { docsRoot: opts.docsRoot } : {}),
    initializedAt: new Date().toISOString(),
  }
  writeFileSync(MEMORY_LOCAL, `${JSON.stringify(next, null, 2)}\n`, 'utf8')
  return next
}

function ensureCurationDocs(config) {
  const docsRoot = config.docsRoot || 'docs'
  const curationDir = resolve(REPO_ROOT, docsRoot, 'curation')
  mkdirSync(curationDir, { recursive: true })

  const targets = [
    { name: 'impact-matrix.md', source: resolve(TEMPLATE_ROOT, 'impact-matrix.template.md') },
    { name: 'examples.md', source: resolve(TEMPLATE_ROOT, 'examples.template.md') },
  ]

  for (const target of targets) {
    const destination = resolve(curationDir, target.name)
    if (!existsSync(destination)) {
      const content = readFileSync(target.source, 'utf8')
      writeFileSync(destination, content, 'utf8')
      console.log(`Created ${docsRoot}/curation/${target.name}`)
    } else {
      console.log(`Exists ${docsRoot}/curation/${target.name}`)
    }
  }
}

const options = parseArgs(process.argv.slice(2))
const config = ensureMemory(options)
ensureCurationDocs(config)
console.log(`Using docs root: ${config.docsRoot}`)
