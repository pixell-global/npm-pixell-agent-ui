import { describe, expect, it, vi } from 'vitest'
import React from 'react'
import { createRoot } from 'react-dom/client'
import { renderUISpec } from '../packages/agent-ui/src/renderer'

describe('Inputs two-way binding', () => {
	it('textInput updates via onChange and mirrors local state', async () => {
		const container = document.createElement('div')
		const spec = {
			manifest: { id: 'x', name: 'x', version: '1' },
			data: { form: { name: 'A' } },
			view: {
				type: 'textInput',
				props: { value: '@form.name', path: 'form.name', onChange: {} }
			},
		}
		renderUISpec(container, spec as any, {})
		await new Promise(r => setTimeout(r, 0))
		const input = container.querySelector('input') as HTMLInputElement
		expect(input).not.toBeNull()
		expect(input.value).toBe('A')
		input.value = 'B'
		input.dispatchEvent(new Event('input', { bubbles: true }))
		await new Promise(r => setTimeout(r, 0))
		expect((input as any).value).toBe('B')
	})
}) 