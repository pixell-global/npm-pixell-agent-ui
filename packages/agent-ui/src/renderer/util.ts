export function invariant(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message)
}

export function deepGet(obj: unknown, path: string): unknown {
  if (!path) return obj
  const parts = path.split('.').filter(Boolean)
  let cur: any = obj as any
  for (const p of parts) {
    if (cur == null) return undefined
    cur = cur[p]
  }
  return cur
}

export function deepSet<T extends object>(obj: T, path: string, value: unknown): T {
  const parts = path.split('.').filter(Boolean)
  if (parts.length === 0) return obj
  const clone: any = Array.isArray(obj) ? [...(obj as any)] : { ...(obj as any) }
  let cur = clone
  for (let i = 0; i < parts.length - 1; i++) {
    const key = parts[i]
    const next = cur[key]
    cur[key] = Array.isArray(next) ? [...next] : typeof next === 'object' && next != null ? { ...next } : {}
    cur = cur[key]
  }
  cur[parts[parts.length - 1]] = value
  return clone
}

export function hasComponent(capability: { components: string[] } | undefined, type: string): boolean {
  if (!capability) return true
  return capability.components.includes(type)
}

export function hasFeature(capability: { features?: string[] } | undefined, feature: string): boolean {
  if (!capability?.features) return false
  return capability.features.includes(feature)
}

export function getEventValue(e: any, kind: 'text' | 'number' | 'checkbox' | 'radio' | 'select' | 'generic'): any {
  const t = e?.target
  if (!t) return undefined
  switch (kind) {
    case 'checkbox':
    case 'radio':
      return !!t.checked
    case 'number': {
      const v = t.value
      const n = Number(v)
      return Number.isNaN(n) ? undefined : n
    }
    case 'select':
    case 'text':
    case 'generic':
    default:
      return t.value
  }
} 