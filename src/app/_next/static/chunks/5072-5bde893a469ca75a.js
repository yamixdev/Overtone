(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [5072, 7600, 8095],
    {
        6087: (e, t, n) => {
            'use strict';
            n.d(t, { default: () => i.a });
            var s = n(76124),
                i = n.n(s);
        },
        14567: (e, t) => {
            (e.exports = function (e, t, s, i) {
                return JSON.stringify(e, n(t, i), s);
            }).getSerialize = n;
            function n(e, t) {
                var n = [],
                    s = [];
                return (
                    null == t &&
                        (t = function (e, t) {
                            return n[0] === t ? '[Circular ~]' : '[Circular ~.' + s.slice(0, n.indexOf(t)).join('.') + ']';
                        }),
                    function (i, o) {
                        if (n.length > 0) {
                            var l = n.indexOf(this);
                            (~l ? n.splice(l + 1) : n.push(this), ~l ? s.splice(l, 1 / 0, i) : s.push(i), ~n.indexOf(o) && (o = t.call(this, i, o)));
                        } else n.push(o);
                        return null == e ? o : e.call(this, i, o);
                    }
                );
            }
        },
        17017: (e, t, n) => {
            'use strict';
            var s;
            (n.d(t, { Z: () => s }),
                (function (e) {
                    ((e.METHOD_NOT_SUPPORTED = 'E_BEACON_METHOD_NOT_SUPPORTED'),
                        (e.NOT_AVAILABLE = 'E_BEACON_NOT_AVAILABLE'),
                        (e.QUEUE_FAILED = 'E_BEACON_QUEUE_FAILED'),
                        (e.NO_RESPONSE_DATA = 'E_BEACON_NO_RESPONSE_DATA'),
                        (e.RETRY_EXHAUSTED = 'E_BEACON_RETRY_EXHAUSTED'));
                })(s || (s = {})));
        },
        19840: (e, t, n) => {
            'use strict';
            (n.d(t, { G: () => i }), n(46606));
            var s = n(91136);
            class i extends s.m {
                name = 'HttpErrorException';
                statusCode;
                constructor(e, t) {
                    (super(e, { code: 'E_HTTP_CLIENT_NON_2XX_3XX_RESPONSE', cause: t.cause }),
                        (this.statusCode = t.statusCode),
                        Object.setPrototypeOf(this, i.prototype));
                }
            }
        },
        20603: (e, t, n) => {
            'use strict';
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                Object.defineProperty(t, 'workAsyncStorageInstance', {
                    enumerable: !0,
                    get: function () {
                        return s;
                    },
                }));
            let s = (0, n(94177).createAsyncLocalStorage)();
        },
        23570: (e, t, n) => {
            'use strict';
            ((t.U0 = function (e, t) {
                let { skeletonId: n = '', mainObjectType: o = i.DomainObjectType.NonApplicable, mainObjectId: l = '' } = t,
                    r = (0, s.makeMetaParams)(2),
                    a = { ...t, skeletonId: n, mainObjectType: o, mainObjectId: l, _meta: r };
                e.trackEvent('Sidebar.Opened', a);
            }),
                (t.dL = function (e, t) {
                    let { skeletonId: n = '', mainObjectType: o = i.DomainObjectType.NonApplicable, mainObjectId: l = '' } = t,
                        r = (0, s.makeMetaParams)(1),
                        a = { ...t, skeletonId: n, mainObjectType: o, mainObjectId: l, _meta: r };
                    e.trackEvent('Sidebar.ActionPerformed', a);
                }),
                (t.qi = function (e, t) {
                    let { skeletonId: n = '', mainObjectType: o = i.DomainObjectType.NonApplicable, mainObjectId: l = '' } = t,
                        r = (0, s.makeMetaParams)(1),
                        a = { ...t, skeletonId: n, mainObjectType: o, mainObjectId: l, _meta: r };
                    e.trackEvent('Sidebar.Navigated', a);
                }),
                (t.cV = function (e, t) {
                    let { skeletonId: n = '', mainObjectType: o = i.DomainObjectType.NonApplicable, mainObjectId: l = '' } = t,
                        r = (0, s.makeMetaParams)(1),
                        a = { ...t, skeletonId: n, mainObjectType: o, mainObjectId: l, _meta: r };
                    e.trackEvent('Sidebar.Started', a);
                }));
            let s = n(8198),
                i = n(97234);
        },
        23877: (e, t, n) => {
            'use strict';
            var s;
            (n.d(t, { Q: () => i, c: () => s }),
                (function (e) {
                    ((e[(e.ERROR = 10)] = 'ERROR'),
                        (e[(e.WARNING = 20)] = 'WARNING'),
                        (e[(e.INFO = 30)] = 'INFO'),
                        (e[(e.DEBUG = 40)] = 'DEBUG'),
                        (e[(e.TRACE = 50)] = 'TRACE'));
                })(s || (s = {})));
            let i = { [s.ERROR]: 'error', [s.WARNING]: 'warn', [s.INFO]: 'info', [s.DEBUG]: 'debug', [s.TRACE]: 'trace' };
        },
        37531: (e, t, n) => {
            'use strict';
            function s(e) {
                let { reason: t, children: n } = e;
                return n;
            }
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                Object.defineProperty(t, 'BailoutToCSR', {
                    enumerable: !0,
                    get: function () {
                        return s;
                    },
                }),
                n(36271));
        },
        44084: (e, t, n) => {
            'use strict';
            n.d(t, { r: () => o });
            var s = n(23877),
                i = n(74021);
            class o extends i.q {
                disableLogToConsole;
                constructor(e) {
                    (super(e), (this.disableLogToConsole = e.disableLogToConsole));
                }
                info(e, t) {
                    this.maxLogLevel >= s.c.INFO && this.logToConsole(s.c.INFO, e, t);
                }
                debug(e, t) {
                    this.maxLogLevel >= s.c.DEBUG && this.logToConsole(s.c.DEBUG, e, t);
                }
                trace(e, t) {
                    this.maxLogLevel >= s.c.TRACE && this.logToConsole(s.c.TRACE, e, t);
                }
                warn(e, t) {
                    (this.maxLogLevel >= s.c.WARNING && this.logToConsole(s.c.WARNING, e, t), this.sendToErrorBooster(s.c.WARNING, e, t));
                }
                error(e, t) {
                    (this.maxLogLevel >= s.c.ERROR && this.logToConsole(s.c.ERROR, e, t), this.sendToErrorBooster(s.c.ERROR, e, t));
                }
                log(e, t) {
                    this.logToConsole(s.c.INFO, e, t);
                }
                logToConsole(e, t, n) {
                    if (this.disableLogToConsole) return;
                    let i = s.Q[e];
                    console[i](...this.formatMessage(e, t, n));
                }
                sendToErrorBooster(e, t, n) {
                    window.Ya.Rum.logError({ message: t, level: e, additional: { data: n ? this.obfuscateData({ ...this.additionalData, ...n }) : {} } });
                }
            }
        },
        46384: (e, t, n) => {
            'use strict';
            n.d(t, { F: () => u });
            var s = n(88800),
                i = n(53548),
                o = n(24709),
                l = n(8383),
                r = n(66368),
                a = n(88966);
            let c = (e, t, n) => {
                    let s = e.createBlockViewSession(),
                        i = !1;
                    return { claimLoadedSession: () => (i ? null : ((i = !0), s)), client: e, identity: t, loadedSession: s, screenSession: n };
                },
                u = (0, o.B)(
                    { kind: 'provider', requiredProps: ['blockId', 'blockType', 'blockPosX', 'blockPosY', 'objectsCount'], scope: 'block' },
                    ({ blockId: e, blockIdForFrom: t, blockPosX: n, blockPosY: o, blockType: u, children: d, objectsCount: h }) => {
                        let f = (0, a.N)(),
                            m = (0, i.useContext)(l.k)?.session,
                            p = [e, u, n, o].join(':'),
                            [g, E] = (0, i.useState)(() => c(f, p, m));
                        (g.client !== f || g.identity !== p || g.screenSession !== m) && E(c(f, p, m));
                        let b = (0, i.useMemo)(
                            () => ({
                                claimLoadedSession: g.claimLoadedSession,
                                loadedSession: g.loadedSession,
                                scope: { blockId: e, blockIdForFrom: t, blockPosX: n, blockPosY: o, blockType: u, objectsCount: h },
                            }),
                            [e, t, n, o, u, h, g.claimLoadedSession, g.loadedSession],
                        );
                        return (0, s.jsx)(r.p, { value: b, children: d });
                    },
                );
        },
        46606: (e, t, n) => {
            'use strict';
            var s;
            (n.d(t, { X: () => s }),
                (function (e) {
                    ((e[(e.NOT_MODIFIED = 304)] = 'NOT_MODIFIED'),
                        (e[(e.NOT_FOUND = 404)] = 'NOT_FOUND'),
                        (e[(e.BAD_REQUEST = 400)] = 'BAD_REQUEST'),
                        (e[(e.REQUEST_TIMEOUT = 408)] = 'REQUEST_TIMEOUT'),
                        (e[(e.PRECONDITION_FAILED = 412)] = 'PRECONDITION_FAILED'),
                        (e[(e.TEAPOT = 418)] = 'TEAPOT'));
                })(s || (s = {})));
        },
        56949: (e, t, n) => {
            'use strict';
            n.d(t, { Te: () => x, XW: () => T });
            var s = n(53548),
                i = n(53405);
            function o(e, t, n) {
                let s,
                    i = n.initialDeps ?? [];
                function o() {
                    var o, l, r, a;
                    let c, u;
                    n.key && (null == (o = n.debug) ? void 0 : o.call(n)) && (c = Date.now());
                    let d = e();
                    if (!(d.length !== i.length || d.some((e, t) => i[t] !== e))) return s;
                    if (
                        ((i = d),
                        n.key && (null == (l = n.debug) ? void 0 : l.call(n)) && (u = Date.now()),
                        (s = t(...d)),
                        n.key && (null == (r = n.debug) ? void 0 : r.call(n)))
                    ) {
                        let e = Math.round((Date.now() - c) * 100) / 100,
                            t = Math.round((Date.now() - u) * 100) / 100,
                            s = t / 16,
                            i = (e, t) => {
                                for (e = String(e); e.length < t;) e = ' ' + e;
                                return e;
                            };
                        console.info(
                            `%c⏱ ${i(t, 5)} /${i(e, 5)} ms`,
                            `
            font-size: .6rem;
            font-weight: bold;
            color: hsl(${Math.max(0, Math.min(120 - 120 * s, 120))}deg 100% 31%);`,
                            null == n ? void 0 : n.key,
                        );
                    }
                    return (null == (a = null == n ? void 0 : n.onChange) || a.call(n, s), s);
                }
                return (
                    (o.updateDeps = (e) => {
                        i = e;
                    }),
                    o
                );
            }
            function l(e, t) {
                if (void 0 !== e) return e;
                throw Error(`Unexpected undefined${t ? `: ${t}` : ''}`);
            }
            let r = (e, t, n) => {
                    let s;
                    return function (...i) {
                        (e.clearTimeout(s), (s = e.setTimeout(() => t.apply(this, i), n)));
                    };
                },
                a = (e) => e,
                c = (e) => {
                    let t = Math.max(e.startIndex - e.overscan, 0),
                        n = Math.min(e.endIndex + e.overscan, e.count - 1),
                        s = [];
                    for (let e = t; e <= n; e++) s.push(e);
                    return s;
                },
                u = (e, t) => {
                    let n = e.scrollElement;
                    if (!n) return;
                    let s = e.targetWindow;
                    if (!s) return;
                    let i = (e) => {
                        let { width: n, height: s } = e;
                        t({ width: Math.round(n), height: Math.round(s) });
                    };
                    if ((i(n.getBoundingClientRect()), !s.ResizeObserver)) return () => {};
                    let o = new s.ResizeObserver((t) => {
                        let s = () => {
                            let e = t[0];
                            if (null == e ? void 0 : e.borderBoxSize) {
                                let t = e.borderBoxSize[0];
                                if (t) return void i({ width: t.inlineSize, height: t.blockSize });
                            }
                            i(n.getBoundingClientRect());
                        };
                        e.options.useAnimationFrameWithResizeObserver ? requestAnimationFrame(s) : s();
                    });
                    return (
                        o.observe(n, { box: 'border-box' }),
                        () => {
                            o.unobserve(n);
                        }
                    );
                },
                d = { passive: !0 },
                h = (e, t) => {
                    let n = e.scrollElement;
                    if (!n) return;
                    let s = () => {
                        t({ width: n.innerWidth, height: n.innerHeight });
                    };
                    return (
                        s(),
                        n.addEventListener('resize', s, d),
                        () => {
                            n.removeEventListener('resize', s);
                        }
                    );
                },
                f = 'undefined' == typeof window || 'onscrollend' in window,
                m = (e, t) => {
                    let n = e.scrollElement;
                    if (!n) return;
                    let s = e.targetWindow;
                    if (!s) return;
                    let i = 0,
                        o =
                            e.options.useScrollendEvent && f
                                ? () => void 0
                                : r(
                                      s,
                                      () => {
                                          t(i, !1);
                                      },
                                      e.options.isScrollingResetDelay,
                                  ),
                        l = (s) => () => {
                            let { horizontal: l, isRtl: r } = e.options;
                            ((i = l ? n.scrollLeft * ((r && -1) || 1) : n.scrollTop), o(), t(i, s));
                        },
                        a = l(!0),
                        c = l(!1);
                    (c(), n.addEventListener('scroll', a, d));
                    let u = e.options.useScrollendEvent && f;
                    return (
                        u && n.addEventListener('scrollend', c, d),
                        () => {
                            (n.removeEventListener('scroll', a), u && n.removeEventListener('scrollend', c));
                        }
                    );
                },
                p = (e, t) => {
                    let n = e.scrollElement;
                    if (!n) return;
                    let s = e.targetWindow;
                    if (!s) return;
                    let i = 0,
                        o =
                            e.options.useScrollendEvent && f
                                ? () => void 0
                                : r(
                                      s,
                                      () => {
                                          t(i, !1);
                                      },
                                      e.options.isScrollingResetDelay,
                                  ),
                        l = (s) => () => {
                            ((i = n[e.options.horizontal ? 'scrollX' : 'scrollY']), o(), t(i, s));
                        },
                        a = l(!0),
                        c = l(!1);
                    (c(), n.addEventListener('scroll', a, d));
                    let u = e.options.useScrollendEvent && f;
                    return (
                        u && n.addEventListener('scrollend', c, d),
                        () => {
                            (n.removeEventListener('scroll', a), u && n.removeEventListener('scrollend', c));
                        }
                    );
                },
                g = (e, t, n) => {
                    if (null == t ? void 0 : t.borderBoxSize) {
                        let e = t.borderBoxSize[0];
                        if (e) return Math.round(e[n.options.horizontal ? 'inlineSize' : 'blockSize']);
                    }
                    return Math.round(e.getBoundingClientRect()[n.options.horizontal ? 'width' : 'height']);
                },
                E = (e, { adjustments: t = 0, behavior: n }, s) => {
                    var i, o;
                    null == (o = null == (i = s.scrollElement) ? void 0 : i.scrollTo) || o.call(i, { [s.options.horizontal ? 'left' : 'top']: e + t, behavior: n });
                },
                b = (e, { adjustments: t = 0, behavior: n }, s) => {
                    var i, o;
                    null == (o = null == (i = s.scrollElement) ? void 0 : i.scrollTo) || o.call(i, { [s.options.horizontal ? 'left' : 'top']: e + t, behavior: n });
                };
            class v {
                constructor(e) {
                    ((this.unsubs = []),
                        (this.scrollElement = null),
                        (this.targetWindow = null),
                        (this.isScrolling = !1),
                        (this.scrollToIndexTimeoutId = null),
                        (this.measurementsCache = []),
                        (this.itemSizeCache = new Map()),
                        (this.pendingMeasuredCacheIndexes = []),
                        (this.scrollRect = null),
                        (this.scrollOffset = null),
                        (this.scrollDirection = null),
                        (this.scrollAdjustments = 0),
                        (this.elementsCache = new Map()),
                        (this.observer = (() => {
                            let e = null,
                                t = () =>
                                    e ||
                                    (this.targetWindow && this.targetWindow.ResizeObserver
                                        ? (e = new this.targetWindow.ResizeObserver((e) => {
                                              e.forEach((e) => {
                                                  let t = () => {
                                                      this._measureElement(e.target, e);
                                                  };
                                                  this.options.useAnimationFrameWithResizeObserver ? requestAnimationFrame(t) : t();
                                              });
                                          }))
                                        : null);
                            return {
                                disconnect: () => {
                                    var n;
                                    (null == (n = t()) || n.disconnect(), (e = null));
                                },
                                observe: (e) => {
                                    var n;
                                    return null == (n = t()) ? void 0 : n.observe(e, { box: 'border-box' });
                                },
                                unobserve: (e) => {
                                    var n;
                                    return null == (n = t()) ? void 0 : n.unobserve(e);
                                },
                            };
                        })()),
                        (this.range = null),
                        (this.setOptions = (e) => {
                            (Object.entries(e).forEach(([t, n]) => {
                                void 0 === n && delete e[t];
                            }),
                                (this.options = {
                                    debug: !1,
                                    initialOffset: 0,
                                    overscan: 1,
                                    paddingStart: 0,
                                    paddingEnd: 0,
                                    scrollPaddingStart: 0,
                                    scrollPaddingEnd: 0,
                                    horizontal: !1,
                                    getItemKey: a,
                                    rangeExtractor: c,
                                    onChange: () => {},
                                    measureElement: g,
                                    initialRect: { width: 0, height: 0 },
                                    scrollMargin: 0,
                                    gap: 0,
                                    indexAttribute: 'data-index',
                                    initialMeasurementsCache: [],
                                    lanes: 1,
                                    isScrollingResetDelay: 150,
                                    enabled: !0,
                                    isRtl: !1,
                                    useScrollendEvent: !1,
                                    useAnimationFrameWithResizeObserver: !1,
                                    ...e,
                                }));
                        }),
                        (this.notify = (e) => {
                            var t, n;
                            null == (n = (t = this.options).onChange) || n.call(t, this, e);
                        }),
                        (this.maybeNotify = o(
                            () => (this.calculateRange(), [this.isScrolling, this.range ? this.range.startIndex : null, this.range ? this.range.endIndex : null]),
                            (e) => {
                                this.notify(e);
                            },
                            {
                                key: !1,
                                debug: () => this.options.debug,
                                initialDeps: [this.isScrolling, this.range ? this.range.startIndex : null, this.range ? this.range.endIndex : null],
                            },
                        )),
                        (this.cleanup = () => {
                            (this.unsubs.filter(Boolean).forEach((e) => e()),
                                (this.unsubs = []),
                                this.observer.disconnect(),
                                (this.scrollElement = null),
                                (this.targetWindow = null));
                        }),
                        (this._didMount = () => () => {
                            this.cleanup();
                        }),
                        (this._willUpdate = () => {
                            var e;
                            let t = this.options.enabled ? this.options.getScrollElement() : null;
                            if (this.scrollElement !== t) {
                                if ((this.cleanup(), !t)) return void this.maybeNotify();
                                ((this.scrollElement = t),
                                    this.scrollElement && 'ownerDocument' in this.scrollElement
                                        ? (this.targetWindow = this.scrollElement.ownerDocument.defaultView)
                                        : (this.targetWindow = (null == (e = this.scrollElement) ? void 0 : e.window) ?? null),
                                    this.elementsCache.forEach((e) => {
                                        this.observer.observe(e);
                                    }),
                                    this._scrollToOffset(this.getScrollOffset(), { adjustments: void 0, behavior: void 0 }),
                                    this.unsubs.push(
                                        this.options.observeElementRect(this, (e) => {
                                            ((this.scrollRect = e), this.maybeNotify());
                                        }),
                                    ),
                                    this.unsubs.push(
                                        this.options.observeElementOffset(this, (e, t) => {
                                            ((this.scrollAdjustments = 0),
                                                (this.scrollDirection = t ? (this.getScrollOffset() < e ? 'forward' : 'backward') : null),
                                                (this.scrollOffset = e),
                                                (this.isScrolling = t),
                                                this.maybeNotify());
                                        }),
                                    ));
                            }
                        }),
                        (this.getSize = () =>
                            this.options.enabled
                                ? ((this.scrollRect = this.scrollRect ?? this.options.initialRect), this.scrollRect[this.options.horizontal ? 'width' : 'height'])
                                : ((this.scrollRect = null), 0)),
                        (this.getScrollOffset = () =>
                            this.options.enabled
                                ? ((this.scrollOffset =
                                      this.scrollOffset ?? ('function' == typeof this.options.initialOffset ? this.options.initialOffset() : this.options.initialOffset)),
                                  this.scrollOffset)
                                : ((this.scrollOffset = null), 0)),
                        (this.getFurthestMeasurement = (e, t) => {
                            let n = new Map(),
                                s = new Map();
                            for (let i = t - 1; i >= 0; i--) {
                                let t = e[i];
                                if (n.has(t.lane)) continue;
                                let o = s.get(t.lane);
                                if ((null == o || t.end > o.end ? s.set(t.lane, t) : t.end < o.end && n.set(t.lane, !0), n.size === this.options.lanes)) break;
                            }
                            return s.size === this.options.lanes
                                ? Array.from(s.values()).sort((e, t) => (e.end === t.end ? e.index - t.index : e.end - t.end))[0]
                                : void 0;
                        }),
                        (this.getMeasurementOptions = o(
                            () => [this.options.count, this.options.paddingStart, this.options.scrollMargin, this.options.getItemKey, this.options.enabled],
                            (e, t, n, s, i) => ((this.pendingMeasuredCacheIndexes = []), { count: e, paddingStart: t, scrollMargin: n, getItemKey: s, enabled: i }),
                            { key: !1 },
                        )),
                        (this.getMeasurements = o(
                            () => [this.getMeasurementOptions(), this.itemSizeCache],
                            ({ count: e, paddingStart: t, scrollMargin: n, getItemKey: s, enabled: i }, o) => {
                                if (!i) return ((this.measurementsCache = []), this.itemSizeCache.clear(), []);
                                0 === this.measurementsCache.length &&
                                    ((this.measurementsCache = this.options.initialMeasurementsCache),
                                    this.measurementsCache.forEach((e) => {
                                        this.itemSizeCache.set(e.key, e.size);
                                    }));
                                let l = this.pendingMeasuredCacheIndexes.length > 0 ? Math.min(...this.pendingMeasuredCacheIndexes) : 0;
                                this.pendingMeasuredCacheIndexes = [];
                                let r = this.measurementsCache.slice(0, l);
                                for (let i = l; i < e; i++) {
                                    let e = s(i),
                                        l = 1 === this.options.lanes ? r[i - 1] : this.getFurthestMeasurement(r, i),
                                        a = l ? l.end + this.options.gap : t + n,
                                        c = o.get(e),
                                        u = 'number' == typeof c ? c : this.options.estimateSize(i),
                                        d = a + u,
                                        h = l ? l.lane : i % this.options.lanes;
                                    r[i] = { index: i, start: a, size: u, end: d, key: e, lane: h };
                                }
                                return ((this.measurementsCache = r), r);
                            },
                            { key: !1, debug: () => this.options.debug },
                        )),
                        (this.calculateRange = o(
                            () => [this.getMeasurements(), this.getSize(), this.getScrollOffset(), this.options.lanes],
                            (e, t, n, s) =>
                                (this.range =
                                    e.length > 0 && t > 0
                                        ? (function ({ measurements: e, outerSize: t, scrollOffset: n, lanes: s }) {
                                              let i = e.length - 1,
                                                  o = O(0, i, (t) => e[t].start, n),
                                                  l = o;
                                              if (1 === s) for (; l < i && e[l].end < n + t;) l++;
                                              else if (s > 1) {
                                                  let r = Array(s).fill(0);
                                                  for (; l < i && r.some((e) => e < n + t);) {
                                                      let t = e[l];
                                                      ((r[t.lane] = t.end), l++);
                                                  }
                                                  let a = Array(s).fill(n + t);
                                                  for (; o > 0 && a.some((e) => e >= n);) {
                                                      let t = e[o];
                                                      ((a[t.lane] = t.start), o--);
                                                  }
                                                  ((o = Math.max(0, o - (o % s))), (l = Math.min(i, l + (s - 1 - (l % s)))));
                                              }
                                              return { startIndex: o, endIndex: l };
                                          })({ measurements: e, outerSize: t, scrollOffset: n, lanes: s })
                                        : null),
                            { key: !1, debug: () => this.options.debug },
                        )),
                        (this.getVirtualIndexes = o(
                            () => {
                                let e = null,
                                    t = null,
                                    n = this.calculateRange();
                                return (
                                    n && ((e = n.startIndex), (t = n.endIndex)),
                                    this.maybeNotify.updateDeps([this.isScrolling, e, t]),
                                    [this.options.rangeExtractor, this.options.overscan, this.options.count, e, t]
                                );
                            },
                            (e, t, n, s, i) => (null === s || null === i ? [] : e({ startIndex: s, endIndex: i, overscan: t, count: n })),
                            { key: !1, debug: () => this.options.debug },
                        )),
                        (this.indexFromElement = (e) => {
                            let t = this.options.indexAttribute,
                                n = e.getAttribute(t);
                            return n ? parseInt(n, 10) : (console.warn(`Missing attribute name '${t}={index}' on measured element.`), -1);
                        }),
                        (this._measureElement = (e, t) => {
                            let n = this.indexFromElement(e),
                                s = this.measurementsCache[n];
                            if (!s) return;
                            let i = s.key,
                                o = this.elementsCache.get(i);
                            (o !== e && (o && this.observer.unobserve(o), this.observer.observe(e), this.elementsCache.set(i, e)),
                                e.isConnected && this.resizeItem(n, this.options.measureElement(e, t, this)));
                        }),
                        (this.resizeItem = (e, t) => {
                            let n = this.measurementsCache[e];
                            if (!n) return;
                            let s = t - (this.itemSizeCache.get(n.key) ?? n.size);
                            0 !== s &&
                                ((void 0 !== this.shouldAdjustScrollPositionOnItemSizeChange
                                    ? this.shouldAdjustScrollPositionOnItemSizeChange(n, s, this)
                                    : n.start < this.getScrollOffset() + this.scrollAdjustments) &&
                                    this._scrollToOffset(this.getScrollOffset(), { adjustments: (this.scrollAdjustments += s), behavior: void 0 }),
                                this.pendingMeasuredCacheIndexes.push(n.index),
                                (this.itemSizeCache = new Map(this.itemSizeCache.set(n.key, t))),
                                this.notify(!1));
                        }),
                        (this.measureElement = (e) => {
                            if (!e)
                                return void this.elementsCache.forEach((e, t) => {
                                    e.isConnected || (this.observer.unobserve(e), this.elementsCache.delete(t));
                                });
                            this._measureElement(e, void 0);
                        }),
                        (this.getVirtualItems = o(
                            () => [this.getVirtualIndexes(), this.getMeasurements()],
                            (e, t) => {
                                let n = [];
                                for (let s = 0, i = e.length; s < i; s++) {
                                    let i = t[e[s]];
                                    n.push(i);
                                }
                                return n;
                            },
                            { key: !1, debug: () => this.options.debug },
                        )),
                        (this.getVirtualItemForOffset = (e) => {
                            let t = this.getMeasurements();
                            if (0 !== t.length) return l(t[O(0, t.length - 1, (e) => l(t[e]).start, e)]);
                        }),
                        (this.getOffsetForAlignment = (e, t, n = 0) => {
                            let s = this.getSize(),
                                i = this.getScrollOffset();
                            ('auto' === t && (t = e >= i + s ? 'end' : 'start'), 'center' === t ? (e += (n - s) / 2) : 'end' === t && (e -= s));
                            let o = this.options.horizontal ? 'scrollWidth' : 'scrollHeight';
                            return Math.max(
                                Math.min(
                                    (this.scrollElement
                                        ? 'document' in this.scrollElement
                                            ? this.scrollElement.document.documentElement[o]
                                            : this.scrollElement[o]
                                        : 0) - s,
                                    e,
                                ),
                                0,
                            );
                        }),
                        (this.getOffsetForIndex = (e, t = 'auto') => {
                            e = Math.max(0, Math.min(e, this.options.count - 1));
                            let n = this.measurementsCache[e];
                            if (!n) return;
                            let s = this.getSize(),
                                i = this.getScrollOffset();
                            if ('auto' === t)
                                if (n.end >= i + s - this.options.scrollPaddingEnd) t = 'end';
                                else {
                                    if (!(n.start <= i + this.options.scrollPaddingStart)) return [i, t];
                                    t = 'start';
                                }
                            let o = 'end' === t ? n.end + this.options.scrollPaddingEnd : n.start - this.options.scrollPaddingStart;
                            return [this.getOffsetForAlignment(o, t, n.size), t];
                        }),
                        (this.isDynamicMode = () => this.elementsCache.size > 0),
                        (this.cancelScrollToIndex = () => {
                            null !== this.scrollToIndexTimeoutId &&
                                this.targetWindow &&
                                (this.targetWindow.clearTimeout(this.scrollToIndexTimeoutId), (this.scrollToIndexTimeoutId = null));
                        }),
                        (this.scrollToOffset = (e, { align: t = 'start', behavior: n } = {}) => {
                            (this.cancelScrollToIndex(),
                                'smooth' === n && this.isDynamicMode() && console.warn('The `smooth` scroll behavior is not fully supported with dynamic size.'),
                                this._scrollToOffset(this.getOffsetForAlignment(e, t), { adjustments: void 0, behavior: n }));
                        }),
                        (this.scrollToIndex = (e, { align: t = 'auto', behavior: n } = {}) => {
                            ((e = Math.max(0, Math.min(e, this.options.count - 1))),
                                this.cancelScrollToIndex(),
                                'smooth' === n && this.isDynamicMode() && console.warn('The `smooth` scroll behavior is not fully supported with dynamic size.'));
                            let s = this.getOffsetForIndex(e, t);
                            if (!s) return;
                            let [i, o] = s;
                            (this._scrollToOffset(i, { adjustments: void 0, behavior: n }),
                                'smooth' !== n &&
                                    this.isDynamicMode() &&
                                    this.targetWindow &&
                                    (this.scrollToIndexTimeoutId = this.targetWindow.setTimeout(() => {
                                        if (((this.scrollToIndexTimeoutId = null), this.elementsCache.has(this.options.getItemKey(e)))) {
                                            let [t] = l(this.getOffsetForIndex(e, o));
                                            1 > Math.abs(t - this.getScrollOffset()) || this.scrollToIndex(e, { align: o, behavior: n });
                                        } else this.scrollToIndex(e, { align: o, behavior: n });
                                    })));
                        }),
                        (this.scrollBy = (e, { behavior: t } = {}) => {
                            (this.cancelScrollToIndex(),
                                'smooth' === t && this.isDynamicMode() && console.warn('The `smooth` scroll behavior is not fully supported with dynamic size.'),
                                this._scrollToOffset(this.getScrollOffset() + e, { adjustments: void 0, behavior: t }));
                        }),
                        (this.getTotalSize = () => {
                            var e;
                            let t,
                                n = this.getMeasurements();
                            if (0 === n.length) t = this.options.paddingStart;
                            else if (1 === this.options.lanes) t = (null == (e = n[n.length - 1]) ? void 0 : e.end) ?? 0;
                            else {
                                let e = Array(this.options.lanes).fill(null),
                                    s = n.length - 1;
                                for (; s > 0 && e.some((e) => null === e);) {
                                    let t = n[s];
                                    (null === e[t.lane] && (e[t.lane] = t.end), s--);
                                }
                                t = Math.max(...e.filter((e) => null !== e));
                            }
                            return Math.max(t - this.options.scrollMargin + this.options.paddingEnd, 0);
                        }),
                        (this._scrollToOffset = (e, { adjustments: t, behavior: n }) => {
                            this.options.scrollToFn(e, { behavior: n, adjustments: t }, this);
                        }),
                        (this.measure = () => {
                            ((this.itemSizeCache = new Map()), this.notify(!1));
                        }),
                        this.setOptions(e));
                }
            }
            let O = (e, t, n, s) => {
                    for (; e <= t;) {
                        let i = ((e + t) / 2) | 0,
                            o = n(i);
                        if (o < s) e = i + 1;
                        else {
                            if (!(o > s)) return i;
                            t = i - 1;
                        }
                    }
                    return e > 0 ? e - 1 : 0;
                },
                S = 'undefined' != typeof document ? s.useLayoutEffect : s.useEffect;
            function y(e) {
                let t = s.useReducer(() => ({}), {})[1],
                    n = {
                        ...e,
                        onChange: (n, s) => {
                            var o;
                            (s ? (0, i.flushSync)(t) : t(), null == (o = e.onChange) || o.call(e, n, s));
                        },
                    },
                    [o] = s.useState(() => new v(n));
                return (o.setOptions(n), S(() => o._didMount(), []), S(() => o._willUpdate()), o);
            }
            function x(e) {
                return y({ observeElementRect: u, observeElementOffset: m, scrollToFn: b, ...e });
            }
            function T(e) {
                return y({
                    getScrollElement: () => ('undefined' != typeof document ? window : null),
                    observeElementRect: h,
                    observeElementOffset: p,
                    scrollToFn: E,
                    initialOffset: () => ('undefined' != typeof document ? window.scrollY : 0),
                    ...e,
                });
            }
        },
        57249: (e, t, n) => {
            'use strict';
            e.exports = n.p + 'static/media/dotlottie-player.98f80c6ff3eca5ba.wasm';
        },
        60527: (e, t, n) => {
            'use strict';
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                Object.defineProperty(t, 'default', {
                    enumerable: !0,
                    get: function () {
                        return a;
                    },
                }));
            let s = n(88800),
                i = n(53548),
                o = n(37531);
            function l(e) {
                return { default: e && 'default' in e ? e.default : e };
            }
            n(68326);
            let r = { loader: () => Promise.resolve(l(() => null)), loading: null, ssr: !0 },
                a = function (e) {
                    let t = { ...r, ...e },
                        n = (0, i.lazy)(() => t.loader().then(l)),
                        a = t.loading;
                    function c(e) {
                        let l = a ? (0, s.jsx)(a, { isLoading: !0, pastDelay: !0, error: null }) : null,
                            r = !t.ssr || !!t.loading,
                            c = r ? i.Suspense : i.Fragment,
                            u = t.ssr
                                ? (0, s.jsxs)(s.Fragment, { children: [null, (0, s.jsx)(n, { ...e })] })
                                : (0, s.jsx)(o.BailoutToCSR, { reason: 'next/dynamic', children: (0, s.jsx)(n, { ...e }) });
                        return (0, s.jsx)(c, { ...(r ? { fallback: l } : {}), children: u });
                    }
                    return ((c.displayName = 'LoadableComponent'), c);
                };
        },
        68326: (e, t, n) => {
            'use strict';
            function s(e) {
                let { moduleIds: t } = e;
                return null;
            }
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                Object.defineProperty(t, 'PreloadChunks', {
                    enumerable: !0,
                    get: function () {
                        return s;
                    },
                }),
                n(88800),
                n(53405),
                n(96669),
                n(86900));
        },
        74021: (e, t, n) => {
            'use strict';
            n.d(t, { q: () => a });
            var s = n(14567),
                i = n(243),
                o = n(62151),
                l = n(33396);
            let r = () => 'SECRET';
            class a {
                maxLogLevel;
                secureFields;
                additionalData;
                constructor({ additionalData: e, maxLogLevel: t, secureFields: n }) {
                    ((this.maxLogLevel = t), (this.secureFields = n), (this.additionalData = e));
                }
                formatMessage(e, t, n = {}, i) {
                    let o,
                        r = String(t instanceof Error && t.stack ? t.stack : t),
                        a = (0, l.A)({ ...this.additionalData, ...n });
                    return (Object.keys(a).length && (o = this.obfuscateData(a)), i) ? `${r} ${s(o)}` : [r, o];
                }
                obfuscateData(e) {
                    if (this.secureFields?.length) for (let t of this.secureFields) void 0 !== (0, i.A)(e, t) && (0, o.A)(e, t, r());
                    return e;
                }
            }
        },
        76124: (e, t, n) => {
            'use strict';
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                Object.defineProperty(t, 'default', {
                    enumerable: !0,
                    get: function () {
                        return i;
                    },
                }));
            let s = n(70405)._(n(60527));
            function i(e, t) {
                var n;
                let i = {};
                'function' == typeof e && (i.loader = e);
                let o = { ...i, ...t };
                return (0, s.default)({ ...o, modules: null == (n = o.loadableGenerated) ? void 0 : n.modules });
            }
            ('function' == typeof t.default || ('object' == typeof t.default && null !== t.default)) &&
                void 0 === t.default.__esModule &&
                (Object.defineProperty(t.default, '__esModule', { value: !0 }), Object.assign(t.default, t), (e.exports = t.default));
        },
        89916: (e, t, n) => {
            'use strict';
            n.d(t, { GX: () => o.G, X1: () => s.X, m5: () => i.m });
            var s = n(46606),
                i = n(91136),
                o = n(19840);
            n(17017);
        },
        90852: (e, t, n) => {
            'use strict';
            n.d(t, { B: () => c });
            var s = n(88800),
                i = n(53548),
                o = n(24709),
                l = n(66368),
                r = n(37556),
                a = n(88966);
            let c = (0, o.B)(
                { kind: 'provider', requiredProps: ['objectType', 'objectId', 'objectPosX', 'objectPosY'], pendingProps: ['objectId'], scope: 'object' },
                ({ children: e, objectId: t, objectPosX: n, objectPosY: o, objectType: c }) => {
                    let u = (0, a.N)(),
                        d = (0, i.useContext)(l.p)?.loadedSession,
                        h = [c, t, n, o].join(':'),
                        [f, m] = (0, i.useState)(() => ({ client: u, identity: h, blockSession: d, viewSession: u.createBlockViewSession() }));
                    (f.client !== u || f.identity !== h || f.blockSession !== d) &&
                        m({ client: u, identity: h, blockSession: d, viewSession: u.createBlockViewSession() });
                    let p = (0, i.useMemo)(
                        () => ({ activeViewSession: null, scope: { objectId: t, objectPosX: n, objectPosY: o, objectType: c }, viewSession: f.viewSession }),
                        [t, n, o, c, f.viewSession],
                    );
                    return (0, s.jsx)(r.l, { value: p, children: e });
                },
            );
        },
        91136: (e, t, n) => {
            'use strict';
            n.d(t, { m: () => i });
            class s extends Error {
                name = 'BaseException';
                message;
                code;
                data;
                stack;
                constructor(e, t = {}) {
                    let { code: n = 'E_INTERNAL', data: i = {}, ...o } = t,
                        l = e || 'Internal error';
                    (super(l, o), (this.message = l), (this.code = n), (this.data = i), (this.stack = Error(l).stack), Object.setPrototypeOf(this, s.prototype));
                }
            }
            class i extends s {
                name = 'HttpException';
                constructor(e = 'Http Client error', { code: t = 'E_HTTP_CLIENT', ...n } = {}) {
                    (super(e, { code: t, ...n }), Object.setPrototypeOf(this, i.prototype));
                }
            }
        },
        92893: (e, t, n) => {
            'use strict';
            n.d(t, { A: () => h });
            var s = n(62571),
                i = n(21970),
                o = n(45628),
                l = n(53548),
                r = n(15028);
            function a(e, t) {
                var n = Object.create(null);
                return (
                    e &&
                        l.Children.map(e, function (e) {
                            return e;
                        }).forEach(function (e) {
                            n[e.key] = t && (0, l.isValidElement)(e) ? t(e) : e;
                        }),
                    n
                );
            }
            function c(e, t, n) {
                return null != n[t] ? n[t] : e.props[t];
            }
            var u =
                    Object.values ||
                    function (e) {
                        return Object.keys(e).map(function (t) {
                            return e[t];
                        });
                    },
                d = (function (e) {
                    function t(t, n) {
                        var s = e.call(this, t, n) || this,
                            i = s.handleExited.bind(
                                (function (e) {
                                    if (void 0 === e) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
                                    return e;
                                })(s),
                            );
                        return ((s.state = { contextValue: { isMounting: !0 }, handleExited: i, firstRender: !0 }), s);
                    }
                    (0, o.A)(t, e);
                    var n = t.prototype;
                    return (
                        (n.componentDidMount = function () {
                            ((this.mounted = !0), this.setState({ contextValue: { isMounting: !1 } }));
                        }),
                        (n.componentWillUnmount = function () {
                            this.mounted = !1;
                        }),
                        (t.getDerivedStateFromProps = function (e, t) {
                            var n,
                                s,
                                i = t.children,
                                o = t.handleExited;
                            return {
                                children: t.firstRender
                                    ? a(e.children, function (t) {
                                          return (0, l.cloneElement)(t, {
                                              onExited: o.bind(null, t),
                                              in: !0,
                                              appear: c(t, 'appear', e),
                                              enter: c(t, 'enter', e),
                                              exit: c(t, 'exit', e),
                                          });
                                      })
                                    : (Object.keys(
                                          (s = (function (e, t) {
                                              function n(n) {
                                                  return n in t ? t[n] : e[n];
                                              }
                                              ((e = e || {}), (t = t || {}));
                                              var s,
                                                  i = Object.create(null),
                                                  o = [];
                                              for (var l in e) l in t ? o.length && ((i[l] = o), (o = [])) : o.push(l);
                                              var r = {};
                                              for (var a in t) {
                                                  if (i[a])
                                                      for (s = 0; s < i[a].length; s++) {
                                                          var c = i[a][s];
                                                          r[i[a][s]] = n(c);
                                                      }
                                                  r[a] = n(a);
                                              }
                                              for (s = 0; s < o.length; s++) r[o[s]] = n(o[s]);
                                              return r;
                                          })(i, (n = a(e.children)))),
                                      ).forEach(function (t) {
                                          var r = s[t];
                                          if ((0, l.isValidElement)(r)) {
                                              var a = t in i,
                                                  u = t in n,
                                                  d = i[t],
                                                  h = (0, l.isValidElement)(d) && !d.props.in;
                                              u && (!a || h)
                                                  ? (s[t] = (0, l.cloneElement)(r, { onExited: o.bind(null, r), in: !0, exit: c(r, 'exit', e), enter: c(r, 'enter', e) }))
                                                  : u || !a || h
                                                    ? u &&
                                                      a &&
                                                      (0, l.isValidElement)(d) &&
                                                      (s[t] = (0, l.cloneElement)(r, {
                                                          onExited: o.bind(null, r),
                                                          in: d.props.in,
                                                          exit: c(r, 'exit', e),
                                                          enter: c(r, 'enter', e),
                                                      }))
                                                    : (s[t] = (0, l.cloneElement)(r, { in: !1 }));
                                          }
                                      }),
                                      s),
                                firstRender: !1,
                            };
                        }),
                        (n.handleExited = function (e, t) {
                            var n = a(this.props.children);
                            e.key in n ||
                                (e.props.onExited && e.props.onExited(t),
                                this.mounted &&
                                    this.setState(function (t) {
                                        var n = (0, i.A)({}, t.children);
                                        return (delete n[e.key], { children: n });
                                    }));
                        }),
                        (n.render = function () {
                            var e = this.props,
                                t = e.component,
                                n = e.childFactory,
                                i = (0, s.A)(e, ['component', 'childFactory']),
                                o = this.state.contextValue,
                                a = u(this.state.children).map(n);
                            return (delete i.appear, delete i.enter, delete i.exit, null === t)
                                ? l.createElement(r.A.Provider, { value: o }, a)
                                : l.createElement(r.A.Provider, { value: o }, l.createElement(t, i, a));
                        }),
                        t
                    );
                })(l.Component);
            ((d.propTypes = {}),
                (d.defaultProps = {
                    component: 'div',
                    childFactory: function (e) {
                        return e;
                    },
                }));
            let h = d;
        },
        94177: (e, t) => {
            'use strict';
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                !(function (e, t) {
                    for (var n in t) Object.defineProperty(e, n, { enumerable: !0, get: t[n] });
                })(t, {
                    bindSnapshot: function () {
                        return l;
                    },
                    createAsyncLocalStorage: function () {
                        return o;
                    },
                    createSnapshot: function () {
                        return r;
                    },
                }));
            let n = Object.defineProperty(Error('Invariant: AsyncLocalStorage accessed in runtime where it is not available'), '__NEXT_ERROR_CODE', {
                value: 'E504',
                enumerable: !1,
                configurable: !0,
            });
            class s {
                disable() {
                    throw n;
                }
                getStore() {}
                run() {
                    throw n;
                }
                exit() {
                    throw n;
                }
                enterWith() {
                    throw n;
                }
                static bind(e) {
                    return e;
                }
            }
            let i = 'undefined' != typeof globalThis && globalThis.AsyncLocalStorage;
            function o() {
                return i ? new i() : new s();
            }
            function l(e) {
                return i ? i.bind(e) : s.bind(e);
            }
            function r() {
                return i
                    ? i.snapshot()
                    : function (e, ...t) {
                          return e(...t);
                      };
            }
        },
        96669: (e, t, n) => {
            'use strict';
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                Object.defineProperty(t, 'workAsyncStorage', {
                    enumerable: !0,
                    get: function () {
                        return s.workAsyncStorageInstance;
                    },
                }));
            let s = n(20603);
        },
    },
]);
