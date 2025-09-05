import React from 'react'

export function Card({ header, footer, elevated, children }: { header?: React.ReactNode; footer?: React.ReactNode; elevated?: boolean; children?: React.ReactNode }) {
	return (
		<div style={{ border: '1px solid #ddd', borderRadius: 8, boxShadow: elevated ? '0 2px 8px rgba(0,0,0,0.1)' : undefined }}>
			{header ? <div style={{ padding: 12 }}>{header}</div> : null}
			<div style={{ padding: 12 }}>{children}</div>
			{footer ? <div style={{ padding: 12 }}>{footer}</div> : null}
		</div>
	)
}

export function Badge({ text, variant = 'neutral' }: { text: string; variant?: 'neutral'|'success'|'warning'|'danger' }) {
	const bg = variant === 'success' ? '#e6ffe6' : variant === 'warning' ? '#fff6e6' : variant === 'danger' ? '#ffe6e6' : '#eee'
	return <span style={{ background: bg, borderRadius: 999, padding: '2px 6px' }}>{text}</span>
}

export function Chip({ text, onRemove }: { text: string; onRemove?: () => void }) {
	return <span style={{ border: '1px solid #ddd', borderRadius: 999, padding: '2px 6px' }}>{text}{onRemove ? <button onClick={onRemove} aria-label="remove">×</button> : null}</span>
}

export function Avatar({ src, name, fallback }: { src?: string; name?: string; fallback?: string }) {
	const initials = fallback ?? (name ? name.split(' ').map(n => n[0]).slice(0,2).join('') : '?')
	return src ? <img src={src} alt={name ?? 'avatar'} style={{ width: 32, height: 32, borderRadius: '50%' }} /> : <div aria-label={name ?? 'avatar'} style={{ width: 32, height: 32, borderRadius: '50%', background: '#ccc', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>{initials}</div>
}

export function Tooltip({ content, children }: { content: React.ReactNode; children: React.ReactNode }) {
	return <span title={typeof content === 'string' ? content : undefined}>{children}</span>
}

export function Image({ src, alt, width, height, fit }: { src: string; alt: string; width?: number|string; height?: number|string; fit?: React.CSSProperties['objectFit'] }) {
	return <img src={src} alt={alt} style={{ width, height, objectFit: fit }} />
}

export function Icon({ name, svg, size = 16, color = 'currentColor' }: { name?: string; svg?: string; size?: number; color?: string }) {
	if (svg) return <span style={{ width: size, height: size, color }} dangerouslySetInnerHTML={{ __html: svg }} />
	return <span aria-hidden style={{ display: 'inline-block', width: size, height: size, color }}>{name ?? '●'}</span>
} 