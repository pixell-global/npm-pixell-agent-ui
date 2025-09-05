import React from 'react'

type Props = {
  text?: string
  disabled?: boolean
  onClick?: () => void
}

export function Button({ text, disabled, onClick }: Props) {
  return (
    <button disabled={disabled} onClick={onClick}>
      {text ?? 'Button'}
    </button>
  )
} 