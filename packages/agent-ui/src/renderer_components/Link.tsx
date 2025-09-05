import React from 'react'

type Props = {
  text?: string
  url?: string
  onClick?: () => void
}

export function Link({ text, onClick, url }: Props) {
  return (
    <a href={url ?? '#'} onClick={(e) => { e.preventDefault(); onClick?.() }}>
      {text ?? url ?? 'Link'}
    </a>
  )
} 