import React, { useEffect, useState } from 'react'

export function Spinner({ size = 'md' as 'sm'|'md'|'lg' }) {
	const px = size === 'sm' ? 16 : size === 'lg' ? 32 : 24
	return <div role="status" aria-live="polite" style={{ width: px, height: px, border: '2px solid #ccc', borderTopColor: '#333', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
}

export function Skeleton({ width = 100, height = 16, circle = false }: { width?: number|string; height?: number|string; circle?: boolean }) {
	return <div style={{ width, height, borderRadius: circle ? '50%' : 4, background: '#eee' }} />
}

export function Progress({ value = 0, max = 100 }: { value?: number; max?: number }) {
	return <div role="progressbar" aria-valuenow={value} aria-valuemax={max} style={{ width: 200, background: '#eee' }}><div style={{ width: `${Math.min(100, Math.max(0, (value / max) * 100))}%`, height: 8, background: '#09f' }} /></div>
}

export function Alert({ severity = 'info', title, description }: { severity?: 'info'|'success'|'warning'|'error'; title?: string; description?: string }) {
	const color = severity === 'success' ? '#0a0' : severity === 'warning' ? '#a60' : severity === 'error' ? '#a00' : '#09f'
	return <div role="alert" style={{ borderLeft: `4px solid ${color}`, padding: 8 }}><strong>{title}</strong>{description ? <div>{description}</div> : null}</div>
}

export function Toast({ message, variant = 'neutral', duration = 2500, onClose }: { message: string; variant?: string; duration?: number; onClose?: () => void }) {
	useEffect(() => { const t = setTimeout(() => onClose?.(), duration); return () => clearTimeout(t) }, [duration, onClose])
	return <div role="status" aria-live="polite" style={{ position: 'fixed', bottom: 16, right: 16, background: '#333', color: '#fff', padding: 8 }}>{message}</div>
}

export function EmptyState({ icon, title, description, action }: { icon?: React.ReactNode; title: string; description?: string; action?: React.ReactNode }) {
	return <div style={{ textAlign: 'center', padding: 24 }}>{icon}<h3>{title}</h3>{description ? <p>{description}</p> : null}{action}</div>
} 