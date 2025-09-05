export type ComponentTypeName = 'page' | 'text' | 'button' | 'link' | 'list' | 'table' | 'unknown'

export type CapabilitySet = {
  components: string[]
  features?: string[]
}

export type Manifest = {
  id: string
  name: string
  version: string
  capabilities?: string[]
}

export type ActionSpec =
  | { kind: 'open_url'; url: string }
  | { kind: 'http'; method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'; url: string; body?: unknown; headers?: Record<string, string> }
  | { kind: 'state.set'; path: string; value: unknown }
  | { kind: 'emit'; event: string; payload?: unknown }

export type ActionsMap = Record<string, ActionSpec>

export type UISpecNode = {
  type: ComponentTypeName | string
  props?: Record<string, unknown>
  children?: UISpecNode[]
}

export type UISpecEnvelope = {
  manifest: Manifest
  data?: Record<string, unknown>
  actions?: ActionsMap
  view: UISpecNode
  theme?: { tokens?: Record<string, string> }
}

export type JsonPatchOp =
  | { op: 'add'; path: string; value: unknown }
  | { op: 'replace'; path: string; value: unknown }
  | { op: 'remove'; path: string }

export type IntentResult = { ok: boolean; data?: unknown; error?: string }
export type IntentClient = { invokeIntent: (event: string, payload?: unknown) => Promise<IntentResult> }

export type HttpRequest = { method: string; url: string; body?: unknown; headers?: Record<string, string> }
export type HttpResponse = { status: number; body?: unknown; headers?: Record<string, string> }

export type RenderOptions = {
  onOpenUrl?: (url: string) => void
  onHttp?: (req: HttpRequest) => Promise<HttpResponse> | HttpResponse
  intentClient?: IntentClient
  capabilitySet?: CapabilitySet
} 