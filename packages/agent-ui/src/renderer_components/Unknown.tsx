import React from 'react'

type Props = { type?: string }

export function Unknown({ type }: Props) {
  return <div>Unknown component{type ? `: ${type}` : ''}</div>
} 