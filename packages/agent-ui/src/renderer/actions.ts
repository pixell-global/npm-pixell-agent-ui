import { hasFeature } from './util'
import type { ActionsMap, RenderOptions, UISpecEnvelope } from './types'

export type ActionRef = { action?: string } | undefined

export function dispatchAction(spec: UISpecEnvelope, actionRef: ActionRef, options: RenderOptions, ctx?: { openUrl?: (url: string) => void }): void | Promise<unknown> {
	if (!actionRef?.action) return
	const name = actionRef.action
	const actions: ActionsMap | undefined = spec.actions
	const a = actions?.[name]
	if (!a) return
	switch (a.kind) {
		case 'open_url': {
			const open = options.onOpenUrl ?? ctx?.openUrl
			if (open) open(a.url)
			return
		}
		case 'http': {
			if ((a.method === 'PUT' || a.method === 'PATCH' || a.method === 'DELETE') && !hasFeature(options.capabilitySet, 'http.extended')) {
				throw new Error('HTTP extended methods are not enabled by capabilitySet.features')
			}
			if (!options.onHttp) throw new Error('onHttp is not provided in RenderOptions')
			return Promise.resolve(options.onHttp({ method: a.method ?? 'GET', url: a.url, body: a.body, headers: a.headers }))
		}
		case 'state.set': {
			// Local UI state would be managed inside the engine; here we no-op and assume engine mirrors when appropriate.
			return
		}
		case 'emit': {
			if (!options.intentClient) return
			return options.intentClient.invokeIntent(a.event, a.payload)
		}
	}
} 