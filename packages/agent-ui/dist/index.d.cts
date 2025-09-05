type ComponentTypeName = 'page' | 'text' | 'button' | 'link' | 'list' | 'table' | 'unknown';
type CapabilitySet = {
    components: string[];
    features?: string[];
};
type Manifest = {
    id: string;
    name: string;
    version: string;
    capabilities?: string[];
};
type ActionSpec = {
    kind: 'open_url';
    url: string;
} | {
    kind: 'http';
    method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
    url: string;
    body?: unknown;
    headers?: Record<string, string>;
} | {
    kind: 'state.set';
    path: string;
    value: unknown;
} | {
    kind: 'emit';
    event: string;
    payload?: unknown;
};
type ActionsMap = Record<string, ActionSpec>;
type UISpecNode = {
    type: ComponentTypeName | string;
    props?: Record<string, unknown>;
    children?: UISpecNode[];
};
type UISpecEnvelope = {
    manifest: Manifest;
    data?: Record<string, unknown>;
    actions?: ActionsMap;
    view: UISpecNode;
    theme?: {
        tokens?: Record<string, string>;
    };
};
type JsonPatchOp = {
    op: 'add';
    path: string;
    value: unknown;
} | {
    op: 'replace';
    path: string;
    value: unknown;
} | {
    op: 'remove';
    path: string;
};
type IntentResult = {
    ok: boolean;
    data?: unknown;
    error?: string;
};
type IntentClient = {
    invokeIntent: (event: string, payload?: unknown) => Promise<IntentResult>;
};
type HttpRequest = {
    method: string;
    url: string;
    body?: unknown;
    headers?: Record<string, string>;
};
type HttpResponse = {
    status: number;
    body?: unknown;
    headers?: Record<string, string>;
};
type RenderOptions = {
    onOpenUrl?: (url: string) => void;
    onHttp?: (req: HttpRequest) => Promise<HttpResponse> | HttpResponse;
    intentClient?: IntentClient;
    capabilitySet?: CapabilitySet;
};

declare function renderUISpec(container: HTMLElement, spec: UISpecEnvelope, options?: RenderOptions): {
    unmount(): void;
};

declare function applyPatch(spec: UISpecEnvelope, ops: JsonPatchOp[]): UISpecEnvelope;

export { type CapabilitySet, type IntentClient, type IntentResult, type JsonPatchOp, type RenderOptions, type UISpecEnvelope, type UISpecNode, applyPatch, renderUISpec };
