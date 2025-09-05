import { deepGet, deepSet } from './util'
import type { JsonPatchOp, UISpecEnvelope } from './types'

function isAllowed(path: string): boolean {
  return path.startsWith('/data') || path.startsWith('/view')
}

function stripLeadingSlash(path: string): string {
  return path.replace(/^\//, '')
}

export function applyPatch(spec: UISpecEnvelope, ops: JsonPatchOp[]): UISpecEnvelope {
  let next: UISpecEnvelope = { ...spec }
  for (const op of ops) {
    if (!isAllowed(op.path)) continue
    const targetPath = stripLeadingSlash(op.path).replaceAll('/', '.')
    switch (op.op) {
      case 'add':
      case 'replace': {
        next = deepSet(next as any, targetPath, (op as any).value) as UISpecEnvelope
        break
      }
      case 'remove': {
        const parts = targetPath.split('.')
        const parentPath = parts.slice(0, -1).join('.')
        const key = parts[parts.length - 1]
        const parent = deepGet(next as any, parentPath) as any
        if (Array.isArray(parent)) {
          const idx = Number(key)
          if (!Number.isNaN(idx)) {
            const clone = [...parent]
            clone.splice(idx, 1)
            next = deepSet(next as any, parentPath, clone) as UISpecEnvelope
          }
        } else if (parent && typeof parent === 'object') {
          const clone = { ...parent }
          delete clone[key]
          next = deepSet(next as any, parentPath, clone) as UISpecEnvelope
        }
        break
      }
    }
  }
  return next
}

export { applyPatch as default } 