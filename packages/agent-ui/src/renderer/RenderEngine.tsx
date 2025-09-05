import React, { useMemo, useState } from 'react'
import type { Registry } from '../registry'
import { resolveBinding } from './propResolver'
import { dispatchAction, type ActionRef } from './actions'
import type { RenderOptions, UISpecEnvelope, UISpecNode } from './types'
import { getEventValue, hasComponent, deepSet } from './util'

type Props = {
  spec: UISpecEnvelope
  options: RenderOptions
  registry: Registry
}

export function RenderEngine({ spec, options, registry }: Props) {
  const capability = options.capabilitySet
  const [localData, setLocalData] = useState<Record<string, unknown>>(spec.data ?? {})

  const contextData = useMemo(() => ({ ...(spec.data ?? {}), ...(localData ?? {}) }), [spec.data, localData])

  function renderNode(node: UISpecNode, scope: Record<string, unknown>): React.ReactNode {
    const type = node.type
    if (type === 'table' && !hasComponent(capability as any, 'table')) {
      const listNode: UISpecNode = { type: 'list', props: node.props, children: node.children }
      return renderNode(listNode, scope)
    }
    if (type === 'list') {
      const data = resolveBinding(node.props?.data, contextData, scope)
      const arr = Array.isArray(data) ? data : []
      const item = node.props?.item as UISpecNode | undefined
      return React.createElement(
        registry['list'] ?? registry['unknown'],
        { ...resolveProps(node.type, node.props, scope), children: arr.map((row, i) => React.createElement(React.Fragment, { key: i }, item ? renderNode(item, row as any) : null)) }
      )
    }
    const Comp = registry[type] ?? registry['unknown']
    const resolvedProps = resolveProps(node.type, node.props, scope)
    const explicitChildren = Array.isArray((resolvedProps as any).children)
      ? (resolvedProps as any).children
      : undefined
    const childrenNodes = explicitChildren
      ? explicitChildren.map((ch: any, idx: number) => (ch && typeof ch === 'object' && 'type' in ch ? React.createElement(React.Fragment, { key: idx }, renderNode(ch as UISpecNode, scope)) : ch))
      : renderChildren(node, scope)
    return React.createElement(Comp as any, resolvedProps, childrenNodes)
  }

  function renderChildren(node: UISpecNode, scope: Record<string, unknown>): React.ReactNode {
    if (!node.children || node.children.length === 0) return null
    return node.children.map((child, idx) => React.createElement(React.Fragment, { key: idx }, renderNode(child, scope)))
  }

  function inferInputKind(nodeType: string): 'text' | 'number' | 'checkbox' | 'radio' | 'select' | 'generic' {
    switch (nodeType) {
      case 'textInput':
      case 'textarea':
        return 'text'
      case 'numberInput':
        return 'number'
      case 'select':
        return 'select'
      case 'checkbox':
      case 'switch':
        return 'checkbox'
      case 'radioGroup':
        return 'radio'
      default:
        return 'generic'
    }
  }

  function materializeEmbeddedNodes(nodeType: string, resolved: Record<string, unknown>, scope: Record<string, unknown>): void {
    if (nodeType === 'tabs' && Array.isArray((resolved as any).items)) {
      ;(resolved as any).items = (resolved as any).items.map((it: any) => ({
        ...it,
        content: it?.content && typeof it.content === 'object' && 'type' in it.content ? renderNode(it.content as UISpecNode, scope) : it.content,
      }))
    }
    if (nodeType === 'card') {
      if ((resolved as any).header && typeof (resolved as any).header === 'object' && 'type' in (resolved as any).header) {
        ;(resolved as any).header = renderNode((resolved as any).header as UISpecNode, scope)
      }
      if ((resolved as any).footer && typeof (resolved as any).footer === 'object' && 'type' in (resolved as any).footer) {
        ;(resolved as any).footer = renderNode((resolved as any).footer as UISpecNode, scope)
      }
    }
    if (nodeType === 'popover') {
      if ((resolved as any).trigger && typeof (resolved as any).trigger === 'object' && 'type' in (resolved as any).trigger) {
        ;(resolved as any).trigger = renderNode((resolved as any).trigger as UISpecNode, scope)
      }
      if ((resolved as any).content && typeof (resolved as any).content === 'object' && 'type' in (resolved as any).content) {
        ;(resolved as any).content = renderNode((resolved as any).content as UISpecNode, scope)
      }
    }
  }

  function resolveProps(nodeType: string, props: Record<string, unknown> | undefined, scope: Record<string, unknown>): Record<string, unknown> {
    const resolved = resolveBinding(props ?? {}, contextData, scope) as Record<string, unknown>
    materializeEmbeddedNodes(nodeType, resolved, scope)
    // onPress → dispatch action
    if ('onPress' in (props ?? {})) {
      const onPress = (resolved as any).onPress as ActionRef
      ;(resolved as any).onClick = () => dispatchAction(spec, onPress, options)
    }
    // onSubmit → dispatch action
    if ('onSubmit' in (props ?? {})) {
      const onSubmit = (resolved as any).onSubmit as ActionRef
      ;(resolved as any).onSubmit = (e: any) => {
        if (e?.preventDefault) e.preventDefault()
        dispatchAction(spec, onSubmit, options)
      }
    }
    // url fallback → onOpenUrl
    if ('url' in (props ?? {})) {
      const url = (resolved as any).url as string | undefined
      const onClick = (resolved as any).onClick as (() => void) | undefined
      ;(resolved as any).onClick = () => {
        if (onClick) onClick()
        if (url && options.onOpenUrl) options.onOpenUrl(url)
      }
    }
    // Two-way inputs: value / checked + onChange
    if ('onChange' in (props ?? {})) {
      const kind = inferInputKind(nodeType)
      ;(resolved as any).onChange = (e: any) => {
        const value = getEventValue(e, kind)
        try {
          dispatchAction(
            { ...spec, actions: { ...(spec.actions ?? {}), __change: { kind: 'state.set', path: (resolved as any).path ?? '', value } as any } },
            { action: '__change' },
            options
          )
        } finally {
          const path = (props as any).path as string | undefined
          if (path) setLocalData(prev => deepSet(prev, path, value) as any)
        }
      }
    }
    // Overlay open change
    if ('onOpenChange' in (props ?? {})) {
      ;(resolved as any).onOpenChange = (open: boolean) => {
        try {
          dispatchAction(
            { ...spec, actions: { ...(spec.actions ?? {}), __open: { kind: 'state.set', path: (resolved as any).path ?? '', value: open } as any } },
            { action: '__open' },
            options
          )
        } finally {
          const path = (props as any).path as string | undefined
          if (path) setLocalData(prev => deepSet(prev, path, open) as any)
        }
      }
    }
    return resolved
  }

  return React.createElement(React.Fragment, null, renderNode(spec.view, contextData ?? {}))
} 