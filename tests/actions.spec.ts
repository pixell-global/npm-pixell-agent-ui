import { describe, expect, it, vi } from 'vitest'
import { dispatchAction } from '../packages/agent-ui/src/renderer/actions'
import type { UISpecEnvelope, RenderOptions } from '../packages/agent-ui/src/renderer/types'

describe('Actions', () => {
	it('open_url calls onOpenUrl', () => {
		const onOpenUrl = vi.fn()
		const spec: UISpecEnvelope = {
			manifest: { id: 'x', name: 'x', version: '1' },
			view: { type: 'page' },
			actions: { go: { kind: 'open_url', url: 'https://example.com' } },
		}
		const options: RenderOptions = { onOpenUrl }
		dispatchAction(spec, { action: 'go' }, options)
		expect(onOpenUrl).toHaveBeenCalledWith('https://example.com')
	})

	it('http calls onHttp and respects extended feature gate', async () => {
		const onHttp = vi.fn().mockResolvedValue({ status: 200 })
		const spec: UISpecEnvelope = {
			manifest: { id: 'x', name: 'x', version: '1' },
			view: { type: 'page' },
			actions: { fetch: { kind: 'http', method: 'GET', url: '/api' } },
		}
		await dispatchAction(spec, { action: 'fetch' }, { onHttp })
		expect(onHttp).toHaveBeenCalledWith({ method: 'GET', url: '/api', body: undefined, headers: undefined })

		// Extended methods require feature flag
		const spec2: UISpecEnvelope = { ...spec, actions: { put: { kind: 'http', method: 'PUT', url: '/api' } } }
		expect(() => dispatchAction(spec2, { action: 'put' }, { onHttp })).toThrow()
		await expect(dispatchAction(spec2, { action: 'put' }, { onHttp, capabilitySet: { components: [], features: ['http.extended'] } })).resolves.toBeDefined()
	})

	it('emit delegates to intentClient', async () => {
		const invokeIntent = vi.fn().mockResolvedValue({ ok: true })
		const spec: UISpecEnvelope = {
			manifest: { id: 'x', name: 'x', version: '1' },
			view: { type: 'page' },
			actions: { ping: { kind: 'emit', event: 'ping', payload: { x: 1 } } },
		}
		await dispatchAction(spec, { action: 'ping' }, { intentClient: { invokeIntent } })
		expect(invokeIntent).toHaveBeenCalledWith('ping', { x: 1 })
	})
}) 