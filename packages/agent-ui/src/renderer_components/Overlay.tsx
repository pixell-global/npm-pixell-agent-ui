import React, { useEffect } from 'react'

type BaseOverlayProps = {
	open?: boolean
	onOpenChange?: (open: boolean) => void
	children?: React.ReactNode
	title?: string
}

export function Modal({ open, onOpenChange, title, children }: BaseOverlayProps) {
	useEffect(() => {
		function onKey(e: KeyboardEvent) {
			if (e.key === 'Escape') onOpenChange?.(false)
		}
		if (open) document.addEventListener('keydown', onKey)
		return () => document.removeEventListener('keydown', onKey)
	}, [open, onOpenChange])
	if (!open) return null
	return (
		<div role="dialog" aria-modal="true">
			{title ? <h2>{title}</h2> : null}
			<div>{children}</div>
			<button onClick={() => onOpenChange?.(false)}>Close</button>
		</div>
	)
}

type DrawerProps = BaseOverlayProps & { side?: 'left'|'right'|'top'|'bottom' }
export function Drawer({ open, onOpenChange, title, children }: DrawerProps) {
	if (!open) return null
	return (
		<div role="dialog" aria-modal="true">
			{title ? <h2>{title}</h2> : null}
			<div>{children}</div>
			<button onClick={() => onOpenChange?.(false)}>Close</button>
		</div>
	)
}

type PopoverProps = BaseOverlayProps & { trigger?: React.ReactNode }
export function Popover({ open, onOpenChange, trigger, children }: PopoverProps) {
	return (
		<div>
			<span onClick={() => onOpenChange?.(!open)}>{trigger}</span>
			{open ? <div role="dialog">{children}</div> : null}
		</div>
	)
} 