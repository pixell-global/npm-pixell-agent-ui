import React from 'react'

type Props = {
  title?: string
  children?: React.ReactNode
}

export function Page({ title, children }: Props) {
  return (
    <div>
      {title ? <h1>{title}</h1> : null}
      <div>{children}</div>
    </div>
  )
} 