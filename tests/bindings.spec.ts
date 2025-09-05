import { describe, expect, it } from 'vitest'
import { resolveBinding, interpolateTemplate } from '../packages/agent-ui/src/renderer/propResolver'

describe('Data Binding & Templating', () => {
	it('resolves @path from root data', () => {
		const data = { a: { b: 3 } }
		expect(resolveBinding('@a.b', data, {})).toBe(3)
	})

	it('interpolates {{ key }} from scope, then root', () => {
		const data = { title: 'Root' }
		expect(interpolateTemplate('Hello {{ title }}', data, { title: 'Row' })).toBe('Hello Row')
		expect(interpolateTemplate('Hello {{ title }}', data, {})).toBe('Hello Root')
	})

	it('deeply resolves objects and arrays', () => {
		const data = { who: 'World' }
		const value = { msg: 'Hello {{ who }}', list: ['@who', 'x'] }
		const resolved = resolveBinding(value, data, {}) as any
		expect(resolved.msg).toBe('Hello World')
		expect(resolved.list[0]).toBe('World')
	})
}) 