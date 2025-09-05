import React from 'react'

type Props = {
	as?: keyof JSX.IntrinsicElements
	padding?: number | string
	margin?: number | string
	gap?: number | string
	align?: 'start' | 'center' | 'end' | 'stretch'
	justify?: 'start' | 'center' | 'end' | 'between'
	children?: React.ReactNode
}

export function Container({ as = 'div', padding, margin, gap, align, justify, children }: Props) {
	const Comp: any = as
	const style: React.CSSProperties = {
		padding: padding as any,
		margin: margin as any,
		gap: gap as any,
		alignItems: align as any,
		justifyContent: justify === 'between' ? 'space-between' : (justify as any),
	}
	return <Comp style={style}>{children}</Comp>
} 