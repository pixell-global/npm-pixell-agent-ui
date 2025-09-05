import React from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { getDefaultRegistry } from '../registry'
import { applyThemeTokens } from './theme'
import type { RenderOptions, UISpecEnvelope } from './types'
import { RenderEngine } from './RenderEngine'

export function renderUISpec(container: HTMLElement, spec: UISpecEnvelope, options: RenderOptions = {}): { unmount(): void } {
  const registry = getDefaultRegistry()
  applyThemeTokens(spec.theme?.tokens, container.ownerDocument)
  const root: Root = createRoot(container)
  root.render(
    React.createElement(RenderEngine, { spec, options, registry })
  )
  return {
    unmount() {
      root.unmount()
    },
  }
}

export default renderUISpec 