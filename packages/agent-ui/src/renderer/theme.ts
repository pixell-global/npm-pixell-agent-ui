export function applyThemeTokens(tokens: Record<string, string> | undefined, doc?: Document): void {
  if (!tokens) return
  const d = doc ?? (typeof document !== 'undefined' ? document : undefined)
  if (!d) return
  const root = d.documentElement
  for (const [k, v] of Object.entries(tokens)) {
    root.style.setProperty(`--${k}`, v)
  }
} 