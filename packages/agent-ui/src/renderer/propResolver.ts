import { deepGet } from './util'

export type BindingScope = Record<string, unknown>

export function resolveBinding(value: unknown, rootData: Record<string, unknown> | undefined, scope: BindingScope): unknown {
  if (typeof value === 'string') {
    if (value.startsWith('@')) {
      const path = value.slice(1)
      return deepGet(rootData, path)
    }
    return interpolateTemplate(value, rootData, scope)
  }
  if (Array.isArray(value)) {
    return value.map(v => resolveBinding(v, rootData, scope))
  }
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {}
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      out[k] = resolveBinding(v, rootData, scope)
    }
    return out
  }
  return value
}

export function interpolateTemplate(template: string, rootData: Record<string, unknown> | undefined, scope: BindingScope): string {
  const re = /\{\{\s*([^}]+)\s*\}\}/g
  return template.replace(re, (_, expr: string) => {
    const key = expr.trim()
    const fromScope = deepGet(scope, key)
    if (fromScope != null) return String(fromScope)
    const fromRoot = deepGet(rootData, key)
    return fromRoot != null ? String(fromRoot) : ''
  })
} 