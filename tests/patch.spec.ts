import { describe, expect, it } from 'vitest'
import { applyPatch } from '../packages/agent-ui/src/renderer/patch'
import type { UISpecEnvelope } from '../packages/agent-ui/src/renderer/types'

describe('JSON Patch', () => {
	it('add/replace/remove on /data', () => {
		const spec: UISpecEnvelope = { manifest: { id: 'x', name: 'x', version: '1' }, data: { a: 1 }, view: { type: 'page' } }
		const next1 = applyPatch(spec, [{ op: 'add', path: '/data/b', value: 2 }])
		expect(next1.data?.b).toBe(2)
		const next2 = applyPatch(next1, [{ op: 'replace', path: '/data/a', value: 3 }])
		expect(next2.data?.a).toBe(3)
		const next3 = applyPatch(next2, [{ op: 'remove', path: '/data/b' }])
		expect((next3.data as any).b).toBeUndefined()
	})

	it('replace on /view', () => {
		const spec: UISpecEnvelope = { manifest: { id: 'x', name: 'x', version: '1' }, view: { type: 'text', props: { text: 'Hello' } } }
		const next = applyPatch(spec, [{ op: 'replace', path: '/view/props/text', value: 'World' }])
		expect((next.view.props as any).text).toBe('World')
	})
}) 