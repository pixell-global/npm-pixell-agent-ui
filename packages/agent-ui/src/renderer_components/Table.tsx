import React from 'react'

type Props = {
  children?: React.ReactNode
}

export function Table({ children }: Props) {
  return <div role="table">{children}</div>
} 