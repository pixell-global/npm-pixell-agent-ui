import React, { useState } from 'react'

type TabsProps = {
	value?: string
	onChange?: (v: string) => void
	items?: { value: string; label: string; content: React.ReactNode }[]
}
export function Tabs({ value, onChange, items = [] }: TabsProps) {
	const [internal, setInternal] = useState(items[0]?.value)
	const active = value ?? internal
	return (
		<div role="tablist">
			<div>
				{items.map(it => (
					<button key={it.value} role="tab" aria-selected={active === it.value} onClick={() => { setInternal(it.value); onChange?.(it.value) }}>{it.label}</button>
				))}
			</div>
			<div role="tabpanel">{items.find(i => i.value === active)?.content}</div>
		</div>
	)
}

type AccordionItem = { id: string; header: React.ReactNode; content: React.ReactNode }

type AccordionProps = { items?: AccordionItem[]; multiple?: boolean; value?: string[]; onChange?: (v: string[]) => void }
export function Accordion({ items = [], multiple, value, onChange }: AccordionProps) {
	const [openIds, setOpenIds] = useState<string[]>(value ?? [])
	const open = value ?? openIds
	function toggle(id: string) {
		let next = open.includes(id) ? open.filter(x => x !== id) : (multiple ? [...open, id] : [id])
		setOpenIds(next); onChange?.(next)
	}
	return (
		<div>
			{items.map(it => (
				<div key={it.id}>
					<button aria-expanded={open.includes(it.id)} onClick={() => toggle(it.id)}>{it.header}</button>
					{open.includes(it.id) ? <div>{it.content}</div> : null}
				</div>
			))}
		</div>
	)
}

type BreadcrumbProps = { items?: { label: string; onClick?: () => void }[] }
export function Breadcrumb({ items = [] }: BreadcrumbProps) {
	return (
		<nav aria-label="breadcrumb">
			<ol>
				{items.map((it, i) => (
					<li key={i}><a href="#" onClick={(e) => { e.preventDefault(); it.onClick?.() }}>{it.label}</a></li>
				))}
			</ol>
		</nav>
	)
}

type PaginationProps = { page?: number; pageSize?: number; total?: number; onChange?: (page: number) => void }
export function Pagination({ page = 1, pageSize = 10, total = 0, onChange }: PaginationProps) {
	const pages = Math.max(1, Math.ceil(total / pageSize))
	return (
		<div role="navigation" aria-label="pagination">
			<button disabled={page <= 1} onClick={() => onChange?.(page - 1)}>Prev</button>
			<span>{page} / {pages}</span>
			<button disabled={page >= pages} onClick={() => onChange?.(page + 1)}>Next</button>
		</div>
	)
} 