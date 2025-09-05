import { describe, expect, it } from 'vitest'
import { renderUISpec } from '../packages/agent-ui/src/renderer'

describe('Overlay and Tabs', () => {
	it('modal open/close via onOpenChange', async () => {
		const container = document.createElement('div')
		const spec: any = {
			manifest: { id: 'x', name: 'x', version: '1' },
			data: { ui: { show: true } },
			view: { type: 'modal', props: { open: '@ui.show', path: 'ui.show', onOpenChange: {} , title: 'Hello', children: [{ type: 'text', props: { text: 'Body' } }] } }
		}
		renderUISpec(container, spec, {})
		await new Promise(r => setTimeout(r, 0))
		const dialog1 = container.querySelector('[role="dialog"]')
		expect(dialog1).not.toBeNull()
		const closeBtn = container.querySelector('button') as HTMLButtonElement
		closeBtn.click()
		await new Promise(r => setTimeout(r, 0))
		const dialog2 = container.querySelector('[role="dialog"]')
		expect(dialog2).toBeNull()
	})

	it('tabs change updates panel', async () => {
		const container = document.createElement('div')
		const spec: any = {
			manifest: { id: 'x', name: 'x', version: '1' },
			view: { type: 'tabs', props: { items: [
				{ value: 'a', label: 'A', content: { type: 'text', props: { text: 'Panel A' } } },
				{ value: 'b', label: 'B', content: { type: 'text', props: { text: 'Panel B' } } },
			] } }
		}
		renderUISpec(container, spec, {})
		await new Promise(r => setTimeout(r, 0))
		expect(container.textContent).toContain('Panel A')
		const buttons = Array.from(container.querySelectorAll('button')) as HTMLButtonElement[]
		buttons.find(b => b.textContent === 'B')!.click()
		await new Promise(r => setTimeout(r, 0))
		expect(container.textContent).toContain('Panel B')
	})
}) 