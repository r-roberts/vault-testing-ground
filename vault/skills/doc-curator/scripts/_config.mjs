import { existsSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'

export const SKILL_ROOT = resolve(dirname(new URL(import.meta.url).pathname), '..')
export const REPO_ROOT = resolve(SKILL_ROOT, '../../../..')
const ASSETS_ROOT = resolve(SKILL_ROOT, 'assets')
const MEMORY_TEMPLATE = resolve(ASSETS_ROOT, 'memory.template.json')
const MEMORY_LOCAL = resolve(ASSETS_ROOT, '.memory.local.json')

function readJson(file, fallback) {
  if (!existsSync(file)) return fallback
  try {
    return JSON.parse(readFileSync(file, 'utf8'))
  } catch {
    return fallback
  }
}

export function loadDocsRoot() {
  const template = readJson(MEMORY_TEMPLATE, { docsRoot: 'docs' })
  const local = readJson(MEMORY_LOCAL, {})
  return local.docsRoot || template.docsRoot || 'docs'
}
