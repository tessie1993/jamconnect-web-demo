/* tslint:disable */
/* eslint-disable */

/**
 * High-level WebAssembly facade matching the JamConnect Section 7.1 API.
 */
export class JamConnector {
    private constructor();
    free(): void;
    [Symbol.dispose](): void;
    /**
     * Guest: accept a `JC1:...` invite, create a WebRTC Answer, and return `{ payload, qrSvg }` (`JA1:...`).
     */
    acceptInvite(invite_payload: string): Promise<any>;
    /**
     * Host: apply a Guest's `JA1:...` Answer payload to complete the WebRTC handshake for `peerId`.
     */
    completeHandshake(peer_id: number, answer_payload: string): Promise<void>;
    /**
     * Create a Guest session connector backed by `GuestCore` + `WasmWebRtcTransport`.
     */
    static createGuest(config: any): JamConnector;
    /**
     * Create a Host session connector backed by `HostCore` + `WasmWebRtcTransport`.
     */
    static createHost(config: any): JamConnector;
    /**
     * Host: create a WebRTC Offer, compress it to `JC1:...`, and return `{ peerId, payload, qrSvg }`.
     */
    createInvite(): Promise<any>;
    disconnect(): void;
    /**
     * Evaluate the exact beat & bar phase at `localTimeUs` (defaults to `performance.now()`).
     */
    getClockReading(local_time_us?: number | null): any;
    /**
     * Lock-free read of the current [`ClockSnapshot`].
     */
    getClockState(): any;
    kickPeer(peer_id: number, reason: string): void;
    pause(quantize?: string | null): void;
    play(quantize?: string | null): void;
    sendMidiCC(target: any, channel: number, cc: number, value: number, is_14bit: boolean): void;
    sendMidiNote(target: any, channel: number, note: number, velocity: number, is_on: boolean, scheduled_beat?: number | null): void;
    sendPattern(target: any, app_type: string, schema_version: string, payload: Uint8Array | number[], apply_at_beat?: number | null): void;
    setAudioLatencyCompMs(comp_ms: number): void;
    setBpm(bpm: number, quantize?: string | null): void;
    setDefaultGuestPermissions(permissions_bits: number): void;
    /**
     * Register a callback invoked with every [`JsAppEvent`] emitted by the core.
     */
    setEventCallback(callback: Function): void;
    setPeerPermissions(peer_id: number, permissions_bits: number): void;
    stop(quantize?: string | null): void;
    tick(): void;
}

/**
 * Exported JS helper to render a compact QR SVG for an invite or answer string.
 */
export function renderQrSvg(payload: string): string;

export type InitInput = RequestInfo | URL | Response | BufferSource | WebAssembly.Module;

export interface InitOutput {
    readonly memory: WebAssembly.Memory;
    readonly __wbg_jamconnector_free: (a: number, b: number) => void;
    readonly jamconnector_acceptInvite: (a: number, b: number, c: number) => any;
    readonly jamconnector_completeHandshake: (a: number, b: number, c: number, d: number) => any;
    readonly jamconnector_createGuest: (a: any) => [number, number, number];
    readonly jamconnector_createHost: (a: any) => [number, number, number];
    readonly jamconnector_createInvite: (a: number) => any;
    readonly jamconnector_disconnect: (a: number) => void;
    readonly jamconnector_getClockReading: (a: number, b: number, c: number) => [number, number, number];
    readonly jamconnector_getClockState: (a: number) => [number, number, number];
    readonly jamconnector_kickPeer: (a: number, b: number, c: number, d: number) => void;
    readonly jamconnector_pause: (a: number, b: number, c: number) => [number, number];
    readonly jamconnector_play: (a: number, b: number, c: number) => [number, number];
    readonly jamconnector_sendMidiCC: (a: number, b: any, c: number, d: number, e: number, f: number) => [number, number];
    readonly jamconnector_sendMidiNote: (a: number, b: any, c: number, d: number, e: number, f: number, g: number, h: number) => [number, number];
    readonly jamconnector_sendPattern: (a: number, b: any, c: number, d: number, e: number, f: number, g: number, h: number, i: number, j: number) => [number, number];
    readonly jamconnector_setAudioLatencyCompMs: (a: number, b: number) => void;
    readonly jamconnector_setBpm: (a: number, b: number, c: number, d: number) => [number, number];
    readonly jamconnector_setDefaultGuestPermissions: (a: number, b: number) => void;
    readonly jamconnector_setEventCallback: (a: number, b: any) => void;
    readonly jamconnector_setPeerPermissions: (a: number, b: number, c: number) => void;
    readonly jamconnector_stop: (a: number, b: number, c: number) => [number, number];
    readonly jamconnector_tick: (a: number) => void;
    readonly renderQrSvg: (a: number, b: number) => [number, number, number, number];
    readonly wasm_bindgen_a8e1139daaf392c4___convert__closures_____invoke___js_sys_81272d6e00e3d0cb___Function_fn_wasm_bindgen_a8e1139daaf392c4___JsValue_____wasm_bindgen_a8e1139daaf392c4___sys__Undefined___js_sys_81272d6e00e3d0cb___Function_fn_wasm_bindgen_a8e1139daaf392c4___JsValue_____wasm_bindgen_a8e1139daaf392c4___sys__Undefined_______true_: (a: number, b: number, c: any, d: any) => void;
    readonly wasm_bindgen_a8e1139daaf392c4___convert__closures_____invoke___wasm_bindgen_a8e1139daaf392c4___JsValue__core_6a51abefd5362b2___result__Result_____wasm_bindgen_a8e1139daaf392c4___JsError___true_: (a: number, b: number, c: any) => [number, number];
    readonly wasm_bindgen_a8e1139daaf392c4___convert__closures_____invoke___web_sys_d8a180e015ef6a5d___features__gen_MessageEvent__MessageEvent______true_: (a: number, b: number, c: any) => void;
    readonly wasm_bindgen_a8e1139daaf392c4___convert__closures_____invoke___web_sys_d8a180e015ef6a5d___features__gen_RtcDataChannelEvent__RtcDataChannelEvent______true_: (a: number, b: number, c: any) => void;
    readonly wasm_bindgen_a8e1139daaf392c4___convert__closures_____invoke___web_sys_d8a180e015ef6a5d___features__gen_RtcDataChannelEvent__RtcDataChannelEvent______true__26: (a: number, b: number, c: any) => void;
    readonly wasm_bindgen_a8e1139daaf392c4___convert__closures_____invoke_______true_: (a: number, b: number) => void;
    readonly __wbindgen_malloc: (a: number, b: number) => number;
    readonly __wbindgen_realloc: (a: number, b: number, c: number, d: number) => number;
    readonly __wbindgen_free: (a: number, b: number, c: number) => void;
    readonly __wbindgen_exn_store: (a: number) => void;
    readonly __externref_table_alloc: () => number;
    readonly __wbindgen_externrefs: WebAssembly.Table;
    readonly __wbindgen_destroy_closure: (a: number, b: number) => void;
    readonly __externref_table_dealloc: (a: number) => void;
    readonly __wbindgen_start: () => void;
}

export type SyncInitInput = BufferSource | WebAssembly.Module;

/**
 * Instantiates the given `module`, which can either be bytes or
 * a precompiled `WebAssembly.Module`.
 *
 * @param {{ module: SyncInitInput }} module - Passing `SyncInitInput` directly is deprecated.
 *
 * @returns {InitOutput}
 */
export function initSync(module: { module: SyncInitInput } | SyncInitInput): InitOutput;

/**
 * If `module_or_path` is {RequestInfo} or {URL}, makes a request and
 * for everything else, calls `WebAssembly.instantiate` directly.
 *
 * @param {{ module_or_path: InitInput | Promise<InitInput> }} module_or_path - Passing `InitInput` directly is deprecated.
 *
 * @returns {Promise<InitOutput>}
 */
export default function __wbg_init (module_or_path?: { module_or_path: InitInput | Promise<InitInput> } | InitInput | Promise<InitInput>): Promise<InitOutput>;
