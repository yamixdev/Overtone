(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [5012],
    {
        197: (t, e, s) => {
            'use strict';
            var i;
            (s.d(e, { M: () => i }),
                (function (t) {
                    ((t.OPEN = 'session:open'), (t.INIT = 'session:init'));
                })(i || (i = {})));
        },
        895: (t, e, s) => {
            'use strict';
            s.d(e, { gq: () => o, ho: () => a, oq: () => n, q5: () => r, vs: () => l });
            var i = s(54607);
            let r = (0, i.R)()('player:play'),
                o = (0, i.R)()('player:pause'),
                a = (0, i.R)()('player:mute'),
                n = (0, i.R)()('player:unmute'),
                l = [r, o, a, n];
        },
        14567: (t, e) => {
            (t.exports = function (t, e, i, r) {
                return JSON.stringify(t, s(e, r), i);
            }).getSerialize = s;
            function s(t, e) {
                var s = [],
                    i = [];
                return (
                    null == e &&
                        (e = function (t, e) {
                            return s[0] === e ? '[Circular ~]' : '[Circular ~.' + i.slice(0, s.indexOf(e)).join('.') + ']';
                        }),
                    function (r, o) {
                        if (s.length > 0) {
                            var a = s.indexOf(this);
                            (~a ? s.splice(a + 1) : s.push(this), ~a ? i.splice(a, 1 / 0, r) : i.push(r), ~s.indexOf(o) && (o = e.call(this, r, o)));
                        } else s.push(o);
                        return null == t ? o : t.call(this, r, o);
                    }
                );
            }
        },
        16482: (t, e, s) => {
            'use strict';
            var i;
            (s.d(e, { A: () => i }),
                (function (t) {
                    ((t.TRACK = 'TRACK'), (t.ARTIST = 'ARTIST'), (t.ALBUM = 'ALBUM'), (t.CLIP = 'CLIP'), (t.PLAYLIST = 'PLAYLIST'));
                })(i || (i = {})));
        },
        23877: (t, e, s) => {
            'use strict';
            var i;
            (s.d(e, { Q: () => r, c: () => i }),
                (function (t) {
                    ((t[(t.ERROR = 10)] = 'ERROR'),
                        (t[(t.WARNING = 20)] = 'WARNING'),
                        (t[(t.INFO = 30)] = 'INFO'),
                        (t[(t.DEBUG = 40)] = 'DEBUG'),
                        (t[(t.TRACE = 50)] = 'TRACE'));
                })(i || (i = {})));
            let r = { [i.ERROR]: 'error', [i.WARNING]: 'warn', [i.INFO]: 'info', [i.DEBUG]: 'debug', [i.TRACE]: 'trace' };
        },
        26627: (t, e, s) => {
            'use strict';
            s.d(e, { Nf: () => h, OW: () => l, P$: () => n, ZR: () => a });
            var i = s(84447),
                r = s(54607);
            let o = (0, i.N)()('system:haptic'),
                a = (0, r.R)()('system:share'),
                n = (0, r.R)()('system:refreshAuth'),
                l = (0, i.N)()('system:visibilityChange'),
                h = [o, a, n, l, (0, i.N)()('system:safeAreaChange'), (0, i.N)()('system:screenshot')];
        },
        27992: (t, e, s) => {
            'use strict';
            s.d(e, { t: () => i });
            class i extends Error {
                name = 'BaseException';
                message;
                code;
                data;
                stack;
                constructor(t, e = {}) {
                    let { code: s = 'E_INTERNAL', data: r = {}, ...o } = e,
                        a = t || 'Internal error';
                    (super(a, o), (this.message = a), (this.code = s), (this.data = r), (this.stack = Error(a).stack), Object.setPrototypeOf(this, i.prototype));
                }
            }
        },
        35540: (t, e, s) => {
            'use strict';
            s.d(e, { Y: () => r, r: () => i });
            let i = (0, s(84447).N)()('navigation:open'),
                r = [i];
        },
        44084: (t, e, s) => {
            'use strict';
            s.d(e, { r: () => o });
            var i = s(23877),
                r = s(74021);
            class o extends r.q {
                disableLogToConsole;
                constructor(t) {
                    (super(t), (this.disableLogToConsole = t.disableLogToConsole));
                }
                info(t, e) {
                    this.maxLogLevel >= i.c.INFO && this.logToConsole(i.c.INFO, t, e);
                }
                debug(t, e) {
                    this.maxLogLevel >= i.c.DEBUG && this.logToConsole(i.c.DEBUG, t, e);
                }
                trace(t, e) {
                    this.maxLogLevel >= i.c.TRACE && this.logToConsole(i.c.TRACE, t, e);
                }
                warn(t, e) {
                    (this.maxLogLevel >= i.c.WARNING && this.logToConsole(i.c.WARNING, t, e), this.sendToErrorBooster(i.c.WARNING, t, e));
                }
                error(t, e) {
                    (this.maxLogLevel >= i.c.ERROR && this.logToConsole(i.c.ERROR, t, e), this.sendToErrorBooster(i.c.ERROR, t, e));
                }
                log(t, e) {
                    this.logToConsole(i.c.INFO, t, e);
                }
                logToConsole(t, e, s) {
                    if (this.disableLogToConsole) return;
                    let r = i.Q[t];
                    console[r](...this.formatMessage(t, e, s));
                }
                sendToErrorBooster(t, e, s) {
                    window.Ya.Rum.logError({ message: e, level: t, additional: { data: s ? this.obfuscateData({ ...this.additionalData, ...s }) : {} } });
                }
            }
        },
        45232: (t, e, s) => {
            'use strict';
            s.d(e, { D: () => y });
            var i,
                r = s(197),
                o = s(48769),
                a = s(27992),
                n = s(59270),
                l = s(60834);
            let h =
                    (t, e, { session: s, logger: i }) =>
                    async (r) => {
                        try {
                            s.assertReady();
                            let t = await e(r);
                            return void 0 === t ? null : t;
                        } catch (e) {
                            if ((i?.error('WebView SDK request handler failed', { ...s.getLogData(e), action: t }), e instanceof a.t))
                                throw Object.assign(new a.t(e.message, { code: e.code, cause: e }), { details: e.data });
                            throw e;
                        }
                    },
                c = (t, e, { session: s, logger: i }) => {
                    let r = (e) => {
                        i?.error('WebView SDK command handler failed', { ...s.getLogData(e), action: t });
                    };
                    return (t) => {
                        try {
                            (s.assertReady(), Promise.resolve(e(t)).catch(r));
                        } catch (t) {
                            r(t);
                        }
                    };
                },
                d = async () => {
                    if ('undefined' == typeof AbortSignal || 'function' == typeof AbortSignal.any) return;
                    let { abortSignalAny: t } = await s.e(2623).then(s.bind(s, 42623));
                    'function' != typeof AbortSignal.any && Object.defineProperty(AbortSignal, 'any', { value: t, configurable: !0, writable: !0 });
                },
                u = (t, e, s) => {
                    let i,
                        r = new AbortController(),
                        o = r.signal,
                        l = [],
                        h = !1,
                        c = () => {
                            for (let t of (void 0 !== i && clearTimeout(i), (i = void 0), o.removeEventListener('abort', c), l.splice(0))) t();
                        };
                    for (let t of (o.addEventListener('abort', c, { once: !0 }), s ? [e, s] : [e])) {
                        if (t.aborted) {
                            r.abort(t.reason);
                            break;
                        }
                        let e = () => r.abort(t.reason);
                        (t.addEventListener('abort', e, { once: !0 }), l.push(() => t.removeEventListener('abort', e)));
                    }
                    return (
                        o.aborted ||
                            (i = setTimeout(() => {
                                ((h = !0), r.abort(new a.t('Request timed out', { code: n.O.TIMEOUT })));
                            }, t)),
                        {
                            signal: o,
                            cleanup: c,
                            get timedOut() {
                                return h;
                            },
                        }
                    );
                },
                p = async (t, e, s, i) => {
                    try {
                        return await t.sendRequest(e, s, { timeout: 0, signal: i });
                    } catch (t) {
                        if (i?.aborted) throw i.reason;
                        if (t instanceof a.t) throw t;
                        if ((0, o.kY)(t)) throw new a.t(t.message, { code: t.code, cause: t });
                        throw t;
                    }
                },
                g = (t) => ({
                    client: { ...t.client },
                    theme: t.theme,
                    locale: t.locale,
                    safeArea: { ...t.safeArea },
                    capabilities: [...t.capabilities],
                    appSessionId: t.appSessionId,
                });
            !(function (t) {
                ((t.CREATED = 'created'), (t.STARTING = 'starting'), (t.READY = 'ready'), (t.FAILED = 'failed'), (t.DISPOSED = 'disposed'));
            })(i || (i = {}));
            class f {
                constructor(t) {
                    ((this.options = t),
                        (this.lifetime = new AbortController()),
                        (this.state = i.CREATED),
                        (this.peerCapabilities = []),
                        (this.startedAt = 0),
                        (this.resolveStartup = () => {}),
                        (this.rejectStartup = () => {}),
                        (this.removeStartupAbort = () => {}));
                }
                get signal() {
                    return this.lifetime.signal;
                }
                get handshakeSignal() {
                    return this.handshakeScope?.signal;
                }
                start() {
                    if (this.state === i.DISPOSED) return Promise.reject(new a.t('SDK is disposed', { code: n.O.DISPOSED }));
                    if (
                        this.startup ||
                        ((this.state = i.STARTING),
                        (this.startedAt = Date.now()),
                        (this.startup = new Promise((t, e) => {
                            ((this.resolveStartup = t), (this.rejectStartup = e));
                        })),
                        this.options.logger?.info('WebView SDK starting'),
                        this.lifetime.signal.aborted)
                    )
                        return this.startup;
                    try {
                        this.handshakeScope = u(this.options.timeout, this.lifetime.signal);
                        let t = this.handshakeScope.signal,
                            e = () => this.fail(t.reason);
                        (t.addEventListener('abort', e, { once: !0 }),
                            (this.removeStartupAbort = () => t.removeEventListener('abort', e)),
                            this.onStart?.().catch((t) => this.fail(t)));
                    } catch (t) {
                        this.fail(t);
                    }
                    return this.startup;
                }
                ready() {
                    this.state === i.STARTING &&
                        this.context &&
                        ((this.state = i.READY),
                        this.removeStartupAbort(),
                        this.handshakeScope?.cleanup(),
                        this.resolveStartup(this.context),
                        this.options.logger?.info('WebView SDK ready', { ...this.getLogData(), elapsedMs: Date.now() - this.startedAt }));
                }
                fail(t) {
                    this.state === i.STARTING &&
                        ((this.state = i.FAILED),
                        this.lifetime.abort(t),
                        this.rejectStartup(t),
                        this.cleanup(),
                        this.options.logger?.error('WebView SDK startup failed', { ...this.getLogData(t), elapsedMs: Date.now() - this.startedAt }));
                }
                dispose() {
                    if (this.state === i.DISPOSED) return;
                    this.state = i.DISPOSED;
                    let t = new a.t('SDK is disposed', { code: n.O.DISPOSED });
                    (this.lifetime.abort(t), this.rejectStartup(t), this.cleanup(), this.options.logger?.info('WebView SDK disposed', this.getLogData()));
                }
                acceptContext(t, e) {
                    ((this.context = g(t)), (this.peerCapabilities = [...e]));
                }
                assertReady() {
                    if (this.state === i.DISPOSED) throw new a.t('SDK is disposed', { code: n.O.DISPOSED });
                    if (this.state !== i.READY) throw new a.t('SDK is not ready', { code: n.O.NOT_READY });
                }
                supports(t) {
                    return this.state === i.READY && this.peerCapabilities.includes(t);
                }
                getLogData(t) {
                    return { ...(this.context && { appSessionId: this.context.appSessionId }), ...(t instanceof a.t && { code: t.code }) };
                }
                cleanup() {
                    (this.removeStartupAbort(), this.handshakeScope?.cleanup(), this.onStop?.());
                }
            }
            class b {
                constructor(t) {
                    ((this.options = t), (this.pending = new Set()), (this.active = !1));
                }
                start() {
                    if (!this.active) {
                        this.active = !0;
                        try {
                            this.options.transport.start();
                        } catch (t) {
                            throw (this.options.onFailure(t), t);
                        }
                    }
                }
                stop() {
                    if (!this.active) return;
                    for (let t of ((this.active = !1), this.pending)) clearTimeout(t);
                    this.pending.clear();
                    let t = this.unsubscribe;
                    this.unsubscribe = void 0;
                    try {
                        t?.();
                    } catch (t) {
                        this.options.onFailure(t);
                    } finally {
                        try {
                            this.options.transport.stop();
                        } catch (t) {
                            this.options.onFailure(t);
                        }
                    }
                }
                post(t) {
                    if (this.active) {
                        try {
                            this.options.transport.post(t);
                        } catch (t) {
                            throw (this.options.onFailure(t), t);
                        }
                        this.onPosted?.();
                    }
                }
                onMessage(t) {
                    let e = this.options.transport.onMessage((e) => {
                        if (!this.active) return;
                        let s = setTimeout(() => {
                            (this.pending.delete(s),
                                this.active &&
                                    Promise.resolve()
                                        .then(() => t(e))
                                        .catch(this.options.onFailure));
                        }, 0);
                        this.pending.add(s);
                    });
                    return (
                        (this.unsubscribe = () => {
                            ((this.unsubscribe = void 0), e());
                        }),
                        this.unsubscribe
                    );
                }
            }
            class m {
                constructor(t, e) {
                    this.handshakeRegistrations = [];
                    let { handshakeTimeout: s = 1e4, requestTimeout: i = 1e4, logger: d } = t,
                        { actions: g, handlers: m } = ((t) => {
                            let e = new Map();
                            for (let s of t.actions ?? []) {
                                if (e.has(s.name) || s.name === r.M.OPEN || s.name === r.M.INIT)
                                    throw new a.t(`Duplicate or reserved action: ${s.name}`, { code: n.O.INVALID_CONFIGURATION });
                                e.set(s.name, { ...s });
                            }
                            let s = new Map();
                            for (let [i, r] of Object.entries(t.handlers ?? {}))
                                if (void 0 !== r) {
                                    if (!e.has(i)) throw new a.t(`Invalid incoming handler: ${i}`, { code: n.O.INVALID_CONFIGURATION });
                                    s.set(i, r);
                                }
                            return { actions: e, handlers: s };
                        })(t);
                    ((this.command = this.command.bind(this)),
                        (this.supports = this.supports.bind(this)),
                        (this.actions = g),
                        (this.logger = d),
                        (this.session = new f({ timeout: s, logger: d })),
                        (this.transport = new b({ transport: t.transport, onFailure: this.onTransportFailure.bind(this) })),
                        (this.bridge = (0, o.OO)({ transport: this.transport, compatibility: { supports: this.supportsBridgeAction.bind(this) } })),
                        (this.unregisterHandlers = ((t) => {
                            let { bridge: e, actions: s, handlers: i } = t,
                                r = [];
                            for (let [o, a] of i)
                                if (s.get(o)?.type === l.X.REQUEST) {
                                    let s = h(o, a, t);
                                    r.push(e.registerRequest(o, s));
                                } else {
                                    let s = c(o, a, t);
                                    r.push(e.registerCommand(o, s));
                                }
                            return () => {
                                for (let t of r.splice(0)) t();
                            };
                        })({ bridge: this.bridge, actions: g, handlers: m, session: this.session, logger: d })),
                        (this.handshake = e(this.createSessionController([...m.keys()]))),
                        (this.session.onStart = this.onStart.bind(this)),
                        (this.session.onStop = this.onStop.bind(this)),
                        (this.transport.onPosted = this.handshake.posted),
                        (this.start = this.session.start.bind(this.session)),
                        (this.dispose = this.session.dispose.bind(this.session)),
                        (this.request = (
                            ({ bridge: t, session: e, timeout: s, supports: i, logger: r }) =>
                            async (o, h, c = {}) => {
                                let d,
                                    g = Date.now();
                                try {
                                    if ((e.assertReady(), !i(o, l.X.REQUEST))) throw new a.t(`Bridge request is not supported: ${o}`, { code: n.O.NO_HANDLER });
                                    if ((d = u(void 0 === c.timeout ? s : c.timeout, e.signal, c.signal)).signal.aborted) throw d.signal.reason;
                                    let f = await p(t, o, h, d.signal);
                                    return (r?.debug('WebView SDK request completed', { ...e.getLogData(), action: o, elapsedMs: Date.now() - g }), f);
                                } catch (s) {
                                    let t = 'WebView SDK request failed';
                                    throw (
                                        d?.timedOut ? (t = 'WebView SDK request timed out') : d?.signal.aborted && (t = 'WebView SDK request cancelled'),
                                        r?.error(t, { ...e.getLogData(s), action: o, elapsedMs: Date.now() - g }),
                                        s
                                    );
                                } finally {
                                    d?.cleanup();
                                }
                            }
                        )({ bridge: this.bridge, session: this.session, timeout: i, supports: this.supports, logger: d })));
                }
                command(t, e) {
                    (this.session.assertReady(), this.supports(t, l.X.COMMAND) && this.bridge.sendCommand(t, e));
                }
                supports(t, e) {
                    let s = this.actions.get(t);
                    return void 0 !== s && (void 0 === e || s.type === e) && this.session.supports(t);
                }
                supportsBridgeAction(t, e) {
                    return t === r.M.OPEN || t === r.M.INIT || this.supports(t, e);
                }
                async onStart() {
                    (this.bridge.start(), (this.polyfillsReady = d()), await this.polyfillsReady, this.session.signal.aborted || this.handshake.start?.());
                }
                onStop() {
                    for (let t of (this.bridge.stop(), this.transport.stop(), this.unregisterHandlers(), this.handshakeRegistrations.splice(0))) t();
                }
                onTransportFailure(t) {
                    (this.logger?.error('WebView SDK transport failed', this.session.getLogData(t)), this.session.fail(t));
                }
                createSessionController(t) {
                    return {
                        capabilities: t,
                        registerCommand: (t, e) => {
                            this.handshakeRegistrations.push(this.bridge.registerCommand(t, e));
                        },
                        registerRequest: (t, e) => {
                            this.handshakeRegistrations.push(this.bridge.registerRequest(t, async (t) => await e(t)));
                        },
                        sendCommand: (t, e) => this.bridge.sendCommand(t, e),
                        sendRequest: async (t, e) => {
                            await this.polyfillsReady;
                            let s = this.session.handshakeSignal;
                            if (s?.aborted) throw s.reason;
                            return await p(this.bridge, t, e, s);
                        },
                        acceptContext: this.session.acceptContext.bind(this.session),
                        ready: this.session.ready.bind(this.session),
                        fail: this.session.fail.bind(this.session),
                    };
                }
            }
            let y = (t) =>
                new m(t, (e) => {
                    let s = g({ ...t.context, capabilities: e.capabilities }),
                        i = !1;
                    return (
                        e.registerCommand(r.M.OPEN, (t) => {
                            i || ((i = !0), e.acceptContext(s, t.capabilities), e.sendRequest(r.M.INIT, s).then(e.ready, e.fail));
                        }),
                        {}
                    );
                });
        },
        48769: (t, e, s) => {
            'use strict';
            s.d(e, { OO: () => a, kY: () => r });
            let i = { NO_HANDLER: 40401, INTERNAL: 5e4 };
            function r(t) {
                return null != t && 'object' == typeof t && 'code' in t && 'message' in t;
            }
            function o() {
                return 'u' > typeof crypto && 'randomUUID' in crypto
                    ? crypto.randomUUID()
                    : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (t) => {
                          let e = (16 * Math.random()) | 0;
                          return ('x' === t ? e : (3 & e) | 8).toString(16);
                      });
            }
            function a(t) {
                let { timeout: e, transport: s, compatibility: a } = t,
                    n = e ?? 1e4,
                    l = new Map(),
                    h = (function () {
                        let t = new Map();
                        return {
                            enqueue(e, s) {
                                let i,
                                    r,
                                    o = t.get(e);
                                if (o) return o.promise;
                                let a = new Promise((t, e) => {
                                    let o,
                                        a = (t, e) => {
                                            (o && (o(), (o = void 0)), t(e));
                                        };
                                    ((i = (e) => a(t, e)),
                                        (r = (t) => a(e, t)),
                                        s?.signal &&
                                            (o = (function (t, e) {
                                                if (t.aborted) return (e(t.reason ?? new DOMException('Aborted', 'AbortError')), () => {});
                                                let s = () => {
                                                    e(t.reason ?? new DOMException('Aborted', 'AbortError'));
                                                };
                                                return (
                                                    t.addEventListener('abort', s, { once: !0 }),
                                                    () => {
                                                        t.removeEventListener('abort', s);
                                                    }
                                                );
                                            })(s.signal, r)));
                                }).finally(() => {
                                    t.delete(e);
                                });
                                return (t.set(e, { promise: a, resolve: i, reject: r }), a);
                            },
                            resolve(e, s) {
                                let i = t.get(e);
                                return !!i && (i.resolve(s), !0);
                            },
                            reject(e, s) {
                                let i = t.get(e);
                                return !!i && (i.reject(s), !0);
                            },
                            clear() {
                                if (!t.size) return;
                                let e = new DOMException('Aborted', 'AbortError');
                                for (let s of t.values()) s.reject(e);
                            },
                        };
                    })(),
                    c = async (t) => {
                        let e = JSON.parse(t);
                        if (!('object' == typeof e && 'id' in e && 'refId' in e && 'type' in e && 'action' in e && 'payload' in e && 'error' in e)) return;
                        if ('res' === e.type && e.refId) return void (e.error ? h.reject(e.refId, e.error) : h.resolve(e.refId, e.payload));
                        let s = l.get(e.action);
                        if (!s || s.type !== e.type) {
                            if ('req' !== e.type) return;
                            let t = { code: i.NO_HANDLER, message: `No handler for action "${e.action}"` };
                            d({ id: o(), type: 'res', refId: e.id, action: e.action, payload: null, error: t });
                            return;
                        }
                        if ('cmd' === e.type) return void s.callback(e.payload);
                        try {
                            let t = await s.callback(e.payload);
                            d({ id: o(), type: 'res', refId: e.id, action: e.action, payload: t, error: null });
                        } catch (s) {
                            let t;
                            ((t = r(s) ? { code: s.code, message: s.message, details: s.details } : { code: i.INTERNAL, message: 'Internal error' }),
                                d({ id: o(), type: 'res', refId: e.id, action: e.action, payload: null, error: t }));
                        }
                    },
                    d = (t) => {
                        let e = JSON.stringify(t);
                        s.post(e);
                    },
                    u = (t, e) => a?.supports(t, e) ?? !0,
                    p = !1;
                return {
                    registerRequest: (t, e) => (l.set(t, { type: 'req', action: t, callback: e }), () => l.delete(t)),
                    sendRequest(t, e, s) {
                        if (!u(t, 'req')) return Promise.reject(Error(`Bridge request is not supported: ${t}`));
                        let i = o();
                        d({ id: i, refId: null, error: null, type: 'req', action: t, payload: e });
                        let r = [];
                        return (
                            s?.timeout !== 0 && r.push(AbortSignal.timeout(s?.timeout ?? n)), s?.signal && r.push(s.signal), h.enqueue(i, { signal: AbortSignal.any(r) })
                        );
                    },
                    registerCommand: (t, e) => (l.set(t, { type: 'cmd', action: t, callback: e }), () => l.delete(t)),
                    sendCommand(t, e) {
                        u(t, 'cmd') && d({ id: o(), refId: null, error: null, type: 'cmd', action: t, payload: e });
                    },
                    start() {
                        p || (s.onMessage(c), s.start(), (p = !0));
                    },
                    stop() {
                        p && (s.stop(), h.clear(), (p = !1));
                    },
                    supports: u,
                };
            }
        },
        49950: (t, e, s) => {
            'use strict';
            s.d(e, { LZ: () => o, Qc: () => r, X7: () => a, cD: () => n });
            var i = s(54607);
            let r = (0, i.R)()('collection:like'),
                o = (0, i.R)()('collection:unlike'),
                a = (0, i.R)()('collection:getEntityState'),
                n = [r, o, a];
        },
        50267: (t, e, s) => {
            'use strict';
            var i;
            (s.d(e, { Y: () => i }),
                (function (t) {
                    ((t.MAIN = 'MAIN'), (t.TRAILER = 'TRAILER'));
                })(i || (i = {})));
        },
        54607: (t, e, s) => {
            'use strict';
            s.d(e, { R: () => r });
            var i = s(81767);
            let r = () => (t) => ({ name: t, type: i.X.REQUEST });
        },
        59270: (t, e, s) => {
            'use strict';
            var i;
            (s.d(e, { O: () => i }),
                (function (t) {
                    ((t[(t.NOT_READY = 40001)] = 'NOT_READY'),
                        (t[(t.INVALID_CONFIGURATION = 40003)] = 'INVALID_CONFIGURATION'),
                        (t[(t.DISPOSED = 40004)] = 'DISPOSED'),
                        (t[(t.INVALID_HANDSHAKE = 40005)] = 'INVALID_HANDSHAKE'),
                        (t[(t.NO_HANDLER = 40401)] = 'NO_HANDLER'),
                        (t[(t.TIMEOUT = 40801)] = 'TIMEOUT'),
                        (t[(t.INTERNAL = 5e4)] = 'INTERNAL'),
                        (t[(t.TRANSPORT_UNAVAILABLE = 50301)] = 'TRANSPORT_UNAVAILABLE'));
                })(i || (i = {})));
        },
        60834: (t, e, s) => {
            'use strict';
            var i;
            (s.d(e, { X: () => i }),
                (function (t) {
                    ((t.COMMAND = 'cmd'), (t.REQUEST = 'req'));
                })(i || (i = {})));
        },
        71296: (t, e, s) => {
            'use strict';
            s.d(e, { _: () => h });
            var i = s(27992),
                r = s(59270);
            let o = () => !0;
            var a = s(60834),
                n = s(197);
            class l {
                constructor({ targetWindow: t, expectedOrigin: e = o }) {
                    if (
                        ((this.listeners = new Set()),
                        'function' != typeof t?.postMessage ||
                            ('function' != typeof e &&
                                !((t) => {
                                    try {
                                        let e = new URL(t).origin;
                                        return 'null' !== e && e === t;
                                    } catch {
                                        return !1;
                                    }
                                })(e)))
                    )
                        throw new i.t('Invalid iframe transport configuration', { code: r.O.INVALID_CONFIGURATION });
                    ((this.targetWindow = t),
                        (this.targetOrigin = 'string' == typeof e ? e : void 0),
                        (this.expectedOrigin =
                            'string' == typeof e
                                ? ((...t) => {
                                      let e = new Set(t);
                                      return (t) => e.has(t);
                                  })(e)
                                : e),
                        (this.handleMessage = this.handleMessage.bind(this)));
                }
                start() {
                    window.addEventListener('message', this.handleMessage);
                }
                stop() {
                    (window.removeEventListener('message', this.handleMessage), this.listeners.clear(), (this.origin = void 0));
                }
                post(t) {
                    this.targetWindow.postMessage(t, this.origin ?? this.targetOrigin ?? '*');
                }
                onMessage(t) {
                    return (this.listeners.add(t), () => this.listeners.delete(t));
                }
                handleMessage(t) {
                    if (t.source !== this.targetWindow || 'string' != typeof t.data) return;
                    let { origin: e } = t;
                    if (void 0 !== this.origin) {
                        if (e !== this.origin) return;
                    } else {
                        if (
                            (void 0 === this.targetOrigin &&
                                (!e ||
                                    'null' === e ||
                                    !((t) => {
                                        try {
                                            let e = JSON.parse(t);
                                            return 'object' == typeof e && null !== e && 'type' in e && e.type === a.X.REQUEST && 'action' in e && e.action === n.M.INIT;
                                        } catch {
                                            return !1;
                                        }
                                    })(t.data))) ||
                            !(0, this.expectedOrigin)(e)
                        )
                            return;
                        this.origin = e;
                    }
                    for (let e of this.listeners) e(t.data);
                }
            }
            let h = (t) => new l(t);
        },
        74021: (t, e, s) => {
            'use strict';
            s.d(e, { q: () => l });
            var i = s(14567),
                r = s(243),
                o = s(62151),
                a = s(33396);
            let n = () => 'SECRET';
            class l {
                maxLogLevel;
                secureFields;
                additionalData;
                constructor({ additionalData: t, maxLogLevel: e, secureFields: s }) {
                    ((this.maxLogLevel = e), (this.secureFields = s), (this.additionalData = t));
                }
                formatMessage(t, e, s = {}, r) {
                    let o,
                        n = String(e instanceof Error && e.stack ? e.stack : e),
                        l = (0, a.A)({ ...this.additionalData, ...s });
                    return (Object.keys(l).length && (o = this.obfuscateData(l)), r) ? `${n} ${i(o)}` : [n, o];
                }
                obfuscateData(t) {
                    if (this.secureFields?.length) for (let e of this.secureFields) void 0 !== (0, r.A)(t, e) && (0, o.A)(t, e, n());
                    return t;
                }
            }
        },
        78309: (t, e, s) => {
            'use strict';
            var i;
            (s.d(e, { U: () => i }),
                (function (t) {
                    ((t.LIKE = 'like'), (t.DISLIKE = 'dislike'), (t.NEUTRAL = 'neutral'));
                })(i || (i = {})));
        },
        78540: (t, e, s) => {
            'use strict';
            s.d(e, { Z: () => r });
            var i = s(60834);
            let r = { name: 'session:close', type: i.X.COMMAND };
        },
        81767: (t, e, s) => {
            'use strict';
            var i;
            (s.d(e, { X: () => i }),
                (function (t) {
                    ((t.COMMAND = 'cmd'), (t.REQUEST = 'req'));
                })(i || (i = {})));
        },
        84447: (t, e, s) => {
            'use strict';
            s.d(e, { N: () => r });
            var i = s(81767);
            let r = () => (t) => ({ name: t, type: i.X.COMMAND });
        },
    },
]);
