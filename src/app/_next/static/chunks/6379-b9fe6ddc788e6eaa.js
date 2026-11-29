'use strict';
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [2837, 6379, 7894],
    {
        8198: (e, t) => {
            var a;
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                (t.MiniappConfig = void 0),
                (t.makeMetaParams = function (e) {
                    return { event: { version: e } };
                }),
                (t.createEvgenAnalytics = function (e, t, a) {
                    return {
                        trackEvent: (n, s) => {
                            let i = { ...s, ...t.getGlobalParams(), ...a.getPlatformParams() };
                            e.trackEvent(n, i);
                        },
                    };
                }),
                !(function (e) {
                    ((e.Music = 'music'), (e.NotApplicable = 'not_applicable'));
                })(a || (t.MiniappConfig = a = {})));
        },
        8383: (e, t, a) => {
            a.d(t, { k: () => n });
            let n = (0, a(53548).createContext)(null);
        },
        14965: (e, t, a) => {
            a.d(t, { t: () => n });
            class n extends Error {
                name = 'BaseException';
                message;
                code;
                data;
                stack;
                constructor(e, t = {}) {
                    let { code: a = 'E_INTERNAL', data: s = {}, ...i } = t,
                        r = e || 'Internal error';
                    (super(r, i), (this.message = r), (this.code = a), (this.data = s), (this.stack = Error(r).stack), Object.setPrototypeOf(this, n.prototype));
                }
            }
        },
        18117: (e, t, a) => {
            a.d(t, { g: () => i });
            var n = a(53548),
                s = a(48211);
            let i = () => ({ hash: (0, n.useContext)(s.m) });
        },
        23480: (e, t, a) => {
            a.d(t, { I: () => n });
            let n = (0, a(53548).createContext)(null);
        },
        24709: (e, t, a) => {
            a.d(t, { B: () => s, n: () => n });
            let n = (e, t) => Object.assign(t, { analyticsCoverageMetadata: e }),
                s = (e, t) => Object.assign(t, { analyticsCoverageMetadata: e });
        },
        30958: (e, t, a) => {
            a.d(t, { F: () => n });
            let n = (0, a(53548).createContext)(null);
        },
        37556: (e, t, a) => {
            a.d(t, { l: () => n });
            let n = (0, a(53548).createContext)(null);
        },
        48211: (e, t, a) => {
            a.d(t, { m: () => n });
            let n = (0, a(53548).createContext)(void 0);
        },
        59714: (e, t, a) => {
            ((t.w5 = function (e, t) {
                let {
                        skeletonId: a = '',
                        mainObjectType: i = s.DomainObjectType.NonApplicable,
                        mainObjectId: r = '',
                        tabId: l = '',
                        tabPos: o = 0,
                        isTabSelectedByDefault: c = !1,
                        viewUuid: u = '',
                    } = t,
                    d = (0, n.makeMetaParams)(1),
                    p = { ...t, skeletonId: a, mainObjectType: i, mainObjectId: r, tabId: l, tabPos: o, isTabSelectedByDefault: c, viewUuid: u, _meta: d };
                e.trackEvent('Screen.Opened', p);
            }),
                (t.Fn = function (e, t) {
                    let {
                            pageStyle: a = s.PageStyles.Fullscreen,
                            pagePlacement: i = s.PagePlacements.Fullscreen,
                            skeletonId: r = '',
                            mainObjectType: l = s.DomainObjectType.NonApplicable,
                            mainObjectId: o = '',
                            tabId: c = '',
                            tabPos: u = 0,
                            isTabSelectedByDefault: d = !1,
                            viewUuid: p = '',
                        } = t,
                        m = (0, n.makeMetaParams)(3),
                        h = {
                            ...t,
                            pageStyle: a,
                            pagePlacement: i,
                            skeletonId: r,
                            mainObjectType: l,
                            mainObjectId: o,
                            tabId: c,
                            tabPos: u,
                            isTabSelectedByDefault: d,
                            viewUuid: p,
                            _meta: m,
                        };
                    e.trackEvent('Screen.Opened', h);
                }),
                (t.XB = function (e, t) {
                    let {
                            skeletonId: a = '',
                            mainObjectType: i = s.DomainObjectType.NonApplicable,
                            mainObjectId: r = '',
                            tabId: l = '',
                            tabPos: o = 0,
                            isTabSelectedByDefault: c = !1,
                        } = t,
                        u = (0, n.makeMetaParams)(1),
                        d = { ...t, skeletonId: a, mainObjectType: i, mainObjectId: r, tabId: l, tabPos: o, isTabSelectedByDefault: c, _meta: u };
                    e.trackEvent('Screen.Closed', d);
                }),
                (t.PO = function (e, t) {
                    let {
                            pageStyle: a = s.PageStyles.Fullscreen,
                            pagePlacement: i = s.PagePlacements.Fullscreen,
                            skeletonId: r = '',
                            mainObjectType: l = s.DomainObjectType.NonApplicable,
                            mainObjectId: o = '',
                            tabId: c = '',
                            tabPos: u = 0,
                            isTabSelectedByDefault: d = !1,
                            viewUuid: p = '',
                        } = t,
                        m = (0, n.makeMetaParams)(4),
                        h = {
                            ...t,
                            pageStyle: a,
                            pagePlacement: i,
                            skeletonId: r,
                            mainObjectType: l,
                            mainObjectId: o,
                            tabId: c,
                            tabPos: u,
                            isTabSelectedByDefault: d,
                            viewUuid: p,
                            _meta: m,
                        };
                    e.trackEvent('Screen.Closed', h);
                }),
                (t.e7 = function (e, t) {
                    let {
                            skeletonId: a = '',
                            mainObjectType: i = s.DomainObjectType.NonApplicable,
                            mainObjectId: r = '',
                            tabId: l = '',
                            tabPos: o = 0,
                            isTabSelectedByDefault: c = !1,
                        } = t,
                        u = (0, n.makeMetaParams)(1),
                        d = { ...t, skeletonId: a, mainObjectType: i, mainObjectId: r, tabId: l, tabPos: o, isTabSelectedByDefault: c, _meta: u };
                    e.trackEvent('Screen.Started', d);
                }),
                (t.BP = function (e, t) {
                    let {
                            entityPosX: a = 1,
                            entityPosY: i = 1,
                            objectPosX: r = 0,
                            objectPosY: l = 0,
                            streamStartTrigger: o = s.StreamStartTriggers.UserAction,
                            pageStyle: c = s.PageStyles.Fullscreen,
                            pagePlacement: u = s.PagePlacements.Fullscreen,
                            skeletonId: d = '',
                            mainObjectType: p = s.DomainObjectType.NonApplicable,
                            mainObjectId: m = '',
                            tabId: h = '',
                            tabPos: b = 0,
                            isTabSelectedByDefault: v = !1,
                        } = t,
                        g = (0, n.makeMetaParams)(5),
                        y = {
                            ...t,
                            entityPosX: a,
                            entityPosY: i,
                            objectPosX: r,
                            objectPosY: l,
                            streamStartTrigger: o,
                            pageStyle: c,
                            pagePlacement: u,
                            skeletonId: d,
                            mainObjectType: p,
                            mainObjectId: m,
                            tabId: h,
                            tabPos: b,
                            isTabSelectedByDefault: v,
                            _meta: g,
                        };
                    e.trackEvent('Screen.Started', y);
                }),
                (t.Mu = function (e, t) {
                    let {
                            skeletonId: a = '',
                            mainObjectType: i = s.DomainObjectType.NonApplicable,
                            mainObjectId: r = '',
                            tabId: l = '',
                            tabPos: o = 0,
                            isTabSelectedByDefault: c = !1,
                        } = t,
                        u = (0, n.makeMetaParams)(1),
                        d = { ...t, skeletonId: a, mainObjectType: i, mainObjectId: r, tabId: l, tabPos: o, isTabSelectedByDefault: c, _meta: u };
                    e.trackEvent('Screen.Navigated', d);
                }),
                (t.ID = function (e, t) {
                    let {
                            pageStyle: a = s.PageStyles.Fullscreen,
                            pagePlacement: i = s.PagePlacements.Fullscreen,
                            skeletonId: r = '',
                            mainObjectType: l = s.DomainObjectType.NonApplicable,
                            mainObjectId: o = '',
                            tabId: c = '',
                            tabPos: u = 0,
                            isTabSelectedByDefault: d = !1,
                            deepLink: p = '',
                        } = t,
                        m = (0, n.makeMetaParams)(4),
                        h = {
                            ...t,
                            pageStyle: a,
                            pagePlacement: i,
                            skeletonId: r,
                            mainObjectType: l,
                            mainObjectId: o,
                            tabId: c,
                            tabPos: u,
                            isTabSelectedByDefault: d,
                            deepLink: p,
                            _meta: m,
                        };
                    e.trackEvent('Screen.Navigated', h);
                }),
                (t.bv = function (e, t) {
                    let {
                            skeletonId: a = '',
                            mainObjectType: i = s.DomainObjectType.NonApplicable,
                            mainObjectId: r = '',
                            tabId: l = '',
                            tabPos: o = 0,
                            isTabSelectedByDefault: c = !1,
                        } = t,
                        u = (0, n.makeMetaParams)(1),
                        d = { ...t, skeletonId: a, mainObjectType: i, mainObjectId: r, tabId: l, tabPos: o, isTabSelectedByDefault: c, _meta: u };
                    e.trackEvent('Screen.ActionPerformed', d);
                }),
                (t.rw = function (e, t) {
                    let {
                            pageStyle: a = s.PageStyles.Fullscreen,
                            pagePlacement: i = s.PagePlacements.Fullscreen,
                            skeletonId: r = '',
                            mainObjectType: l = s.DomainObjectType.NonApplicable,
                            mainObjectId: o = '',
                            tabId: c = '',
                            tabPos: u = 0,
                            isTabSelectedByDefault: d = !1,
                        } = t,
                        p = (0, n.makeMetaParams)(4),
                        m = {
                            ...t,
                            pageStyle: a,
                            pagePlacement: i,
                            skeletonId: r,
                            mainObjectType: l,
                            mainObjectId: o,
                            tabId: c,
                            tabPos: u,
                            isTabSelectedByDefault: d,
                            _meta: p,
                        };
                    e.trackEvent('Screen.ActionPerformed', m);
                }),
                (t.z5 = function (e, t) {
                    let {
                            pageStyle: a = s.PageStyles.Fullscreen,
                            pagePlacement: i = s.PagePlacements.Fullscreen,
                            skeletonId: r = '',
                            mainObjectType: l = s.DomainObjectType.NonApplicable,
                            mainObjectId: o = '',
                        } = t,
                        c = (0, n.makeMetaParams)(1),
                        u = { ...t, pageStyle: a, pagePlacement: i, skeletonId: r, mainObjectType: l, mainObjectId: o, _meta: c };
                    e.trackEvent('Screen.ErrorRaised', u);
                }));
            let n = a(8198),
                s = a(97234);
        },
        59724: (e, t, a) => {
            a.d(t, { a: () => d });
            var n = a(88800),
                s = a(53548),
                i = a(8383),
                r = a(24709),
                l = a(88966);
            let o = new WeakMap();
            class c {
                screenViewUuid;
                queue;
                consumers = new Set();
                loadedTabs = new Set();
                opened = !1;
                pendingOpen = !1;
                closed = !1;
                pendingClose = null;
                constructor(e, t) {
                    this.screenViewUuid = e;
                    let a =
                        o.get(t) ??
                        (() => {
                            let e = [],
                                t = !1,
                                a = () => {
                                    for (; e.length > 0;) e.shift()?.();
                                },
                                n = () => {
                                    t ||
                                        ((t = !0),
                                        queueMicrotask(() => {
                                            try {
                                                a();
                                            } finally {
                                                ((t = !1), e.length > 0 && n());
                                            }
                                        }));
                                };
                            return {
                                open: (e) => {
                                    (a(), e());
                                },
                                defer: (t) => {
                                    (e.push(t), n());
                                },
                            };
                        })();
                    (o.set(t, a), (this.queue = a));
                }
                open(e, t) {
                    ((this.pendingClose = null),
                        this.opened ||
                            this.pendingOpen ||
                            ((this.pendingOpen = !0),
                            this.queue.open(() => {
                                try {
                                    (t(), (this.opened = !0));
                                } finally {
                                    this.pendingOpen = !1;
                                }
                            })),
                        this.consumers.add(e));
                }
                close(e, t) {
                    (this.consumers.delete(e), this.closed || this.pendingClose?.scheduled || ((this.pendingClose = { send: t, scheduled: !1 }), this.scheduleClose()));
                }
                release(e) {
                    (this.consumers.delete(e), this.scheduleClose());
                }
                loadTab(e, t) {
                    this.loadedTabs.has(e) || (t(), this.loadedTabs.add(e));
                }
                scheduleClose() {
                    let e = this.pendingClose;
                    !e ||
                        e.scheduled ||
                        this.consumers.size > 0 ||
                        ((e.scheduled = !0),
                        this.queue.defer(() => {
                            this.pendingClose !== e || this.consumers.size > 0 || ((this.pendingClose = null), e.send(), (this.closed = !0));
                        }));
                }
            }
            var u = a(97234);
            let d = (0, r.B)(
                { kind: 'provider', requiredProps: ['pageId'], pendingProps: ['mainObjectType', 'mainObjectId'], scope: 'screen' },
                ({ children: e, ...t }) => {
                    let a = (0, l.N)(),
                        r = ((e) =>
                            (!Object.hasOwn(e, 'mainObjectType') || void 0 !== e.mainObjectType) &&
                            ('string' == typeof e.mainObjectId ||
                                (!Object.hasOwn(e, 'mainObjectId') && (!Object.hasOwn(e, 'mainObjectType') || e.mainObjectType === u.DomainObjectType.NonApplicable))))(
                            t,
                        ),
                        [o, d] = (0, s.useState)(() => {
                            let e = new c(a.createScreenSession().screenViewUuid, a);
                            return { client: a, input: t, isReady: r, scope: r ? a.createScreenScope(t, e) : null, session: e };
                        });
                    if (o.client !== a || o.input.pageId !== t.pageId || o.input.skeletonId !== t.skeletonId) {
                        let s = new c(a.createScreenSession().screenViewUuid, a),
                            l = { client: a, input: t, isReady: r, scope: r ? a.createScreenScope(t, s) : null, session: s };
                        return (d(l), (0, n.jsx)(i.k, { value: l, children: e }));
                    }
                    if (
                        o.isReady !== r ||
                        o.input.mainObjectType !== t.mainObjectType ||
                        o.input.mainObjectId !== t.mainObjectId ||
                        o.input.displayReasonId !== t.displayReasonId ||
                        o.input.pageIdForFrom !== t.pageIdForFrom ||
                        o.input.pagePlacement !== t.pagePlacement ||
                        o.input.pageStyle !== t.pageStyle
                    ) {
                        let s = { ...o, input: t, isReady: r, scope: r ? a.createScreenScope(t, o.session) : null };
                        return (d(s), (0, n.jsx)(i.k, { value: s, children: e }));
                    }
                    return (0, n.jsx)(i.k, { value: o, children: e });
                },
            );
        },
        62837: (e, t, a) => {
            a.d(t, { AS: () => p, Yw: () => n, JU: () => s, DQ: () => b, Ve: () => v });
            var n,
                s,
                i = a(43297),
                r = (function () {
                    function e(e) {
                        ((this.observableValue = (0, i.vP)(e)), (this.prevValueByListener = new Map()));
                    }
                    return (
                        Object.defineProperty(e.prototype, 'value', {
                            get: function () {
                                return this.observableValue.value;
                            },
                            set: function (e) {
                                this.observableValue.value = e;
                            },
                            enumerable: !1,
                            configurable: !0,
                        }),
                        (e.prototype.onChange = function (e, t) {
                            var a = this;
                            void 0 === t && (t = { skipFirstChange: !1 });
                            var n = !0;
                            return (
                                this.prevValueByListener.has(e) || this.prevValueByListener.set(e, void 0),
                                this.observableValue.subscribe(function (s) {
                                    if (s !== a.prevValueByListener.get(e)) {
                                        if (t.skipFirstChange && n) {
                                            n = !1;
                                            return;
                                        }
                                        (a.prevValueByListener.set(e, s), e(s));
                                    }
                                })
                            );
                        }),
                        e
                    );
                })();
            !(function () {
                function e(e) {
                    ((this.observableValue = (0, i.EW)(e)), (this.prevValueByListener = new Map()));
                }
                (Object.defineProperty(e.prototype, 'value', {
                    get: function () {
                        return this.observableValue.value;
                    },
                    enumerable: !1,
                    configurable: !0,
                }),
                    (e.prototype.onChange = function (e, t) {
                        var a = this;
                        void 0 === t && (t = { skipFirstChange: !1 });
                        var n = !0;
                        return (
                            this.prevValueByListener.has(e) || this.prevValueByListener.set(e, void 0),
                            this.observableValue.subscribe(function (s) {
                                if (s !== a.prevValueByListener.get(e)) {
                                    if (t.skipFirstChange && n) {
                                        n = !1;
                                        return;
                                    }
                                    (a.prevValueByListener.set(e, s), e(s));
                                }
                            })
                        );
                    }));
            })();
            var l = a(14965);
            class o extends l.t {
                name = 'DisclaimerDictionaryLoadError';
                constructor(e) {
                    (super('Failed to load disclaimer dictionary', { code: 'E_DISCLAIMER_DICTIONARY_LOAD', cause: e, data: { valueType: typeof e } }),
                        Object.setPrototypeOf(this, o.prototype));
                }
            }
            class c extends l.t {
                name = 'DisclaimerNotFoundError';
                disclaimerId;
                retryAttempted;
                constructor(e, t) {
                    (super(`Disclaimer with id "${e}" not found${t ? ' after retry' : ''}`, {
                        code: 'E_DISCLAIMER_NOT_FOUND',
                        data: { disclaimerId: e, retryAttempted: t },
                    }),
                        (this.disclaimerId = e),
                        (this.retryAttempted = t),
                        Object.setPrototypeOf(this, c.prototype));
                }
            }
            !(function (t) {
                // for PulseSync: BEGIN substituted-track enum extension
                ((t.MODAL = 'modal'),
                    (t.FOREIGN_AGENT = 'foreignAgent'),
                    (t.INFORMATIONAL = 'informational'),
                    (t.AGE_18 = 'age18'),
                    (t.EXPLICIT = 'explicit'),
                    (t.DESCRIPTION_TEXT = 'descriptionText'),
                    (t.AGE_12_ICON = 'age12Icon'),
                    (t.AGE_16_ICON = 'age16Icon'),
                    (t.AGE_18_ICON = 'age18Icon'),
                    (t.EXPLICIT_ICON = 'explicitIcon'),
                    ((t.EXCLAMATION_ICON = 'exclamationIcon'), (t.SUBSTITUTED_ICON = 'substitutedIcon')));
                // for PulseSync: END substituted-track enum extension
            })(n || (n = {}));
            let u = (e) => {
                    let t = [];
                    for (let a of e) {
                        let [e, n] = a.split(':');
                        e && n && t.push({ type: e, id: n });
                    }
                    return t;
                },
                d = (e, t) => u(e).filter((e) => e.type === t);
            class p {
                items;
                isLoading;
                error;
                dataSource;
                itemsObservable;
                isLoadingObservable;
                errorObservable;
                loadingPromise;
                isDestroyed;
                constructor(e) {
                    ((this.dataSource = e.dataSource),
                        (this.itemsObservable = new r(null)),
                        (this.isLoadingObservable = new r(!1)),
                        (this.errorObservable = new r(null)),
                        (this.loadingPromise = null),
                        (this.isDestroyed = !1),
                        (this.items = this.itemsObservable),
                        (this.isLoading = this.isLoadingObservable),
                        (this.error = this.errorObservable));
                }
                async load() {
                    if (this.isDestroyed) return;
                    if (this.loadingPromise) return void (await this.loadingPromise);
                    ((this.isLoadingObservable.value = !0), (this.errorObservable.value = null));
                    let e = this.dataSource
                        .loadAll()
                        .then((e) => {
                            this.isDestroyed || ((this.itemsObservable.value = e), (this.isLoadingObservable.value = !1));
                        })
                        .catch((e) => {
                            let t = e instanceof Error ? e : new o(e);
                            throw (!1 === this.isDestroyed && ((this.errorObservable.value = t), (this.isLoadingObservable.value = !1)), t);
                        })
                        .finally(() => {
                            this.loadingPromise = null;
                        });
                    ((this.loadingPromise = e), await e);
                }
                async getById(e) {
                    let t = this.findItemById(e);
                    return t || (await this.load(), this.findItemById(e));
                }
                async getByIdOrThrow(e) {
                    let t = await this.getById(e);
                    if (void 0 !== t) return t;
                    throw new c(e, !0);
                }
                async resolveByType(e, t) {
                    let a = d(e, t);
                    return (await Promise.all(a.map(async (e) => await this.getById(e.id)))).filter((e) => void 0 !== e);
                }
                async resolveAll(e) {
                    let t = u(e),
                        a = await Promise.all(
                            t.map(async (e) => {
                                let t = await this.getById(e.id);
                                return void 0 === t ? null : { disclaimerItem: t, disclaimerType: e.type };
                            }),
                        ),
                        n = {};
                    for (let e of a)
                        if (e) {
                            let t = n[e.disclaimerType] ?? [];
                            (t.push(e.disclaimerItem), (n[e.disclaimerType] = t));
                        }
                    return n;
                }
                destroy() {
                    ((this.isDestroyed = !0),
                        (this.loadingPromise = null),
                        (this.itemsObservable.value = null),
                        (this.isLoadingObservable.value = !1),
                        (this.errorObservable.value = null));
                }
                findItemById(e) {
                    let t = this.itemsObservable.value;
                    if (null !== t) return t.find((t) => t.id === e);
                }
            }
            !(function (t) {
                // for PulseSync: BEGIN substituted-track enum extension
                ((t.E = 'e'), (t.AGE_12 = '12+'), (t.AGE_16 = '16+'), (t.AGE_18 = '18+'), ((t.EXCLAMATION = '!'), (t.SUBSTITUTED = 'substituted')));
                // for PulseSync: END substituted-track enum extension
            })(s || (s = {}));
            let m = new Map([
                    [n.EXPLICIT_ICON, s.E],
                    [n.AGE_18_ICON, s.AGE_18],
                    [n.AGE_16_ICON, s.AGE_16],
                    [n.AGE_12_ICON, s.AGE_12],
                    [n.EXCLAMATION_ICON, s.EXCLAMATION],
                    // for PulseSync: BEGIN map the substituted-track icon to its label
                    [n.SUBSTITUTED_ICON, s.SUBSTITUTED],
                    // for PulseSync: END map the substituted-track icon to its label
                ]),
                h = [n.EXPLICIT_ICON, n.AGE_18_ICON, n.AGE_16_ICON, n.AGE_12_ICON, n.SUBSTITUTED_ICON, n.EXCLAMATION_ICON],
                b = (e) => {
                    let t = ((e, t) => {
                        for (let a of t) {
                            let t = d(e, a)[0];
                            if (t) return t;
                        }
                        return null;
                    })(e, h);
                    if (null === t) return null;
                    let a = m.get(t.type);
                    return void 0 !== a ? a : null;
                },
                v = (e, t) => d(e, t).length > 0;
        },
        66368: (e, t, a) => {
            a.d(t, { p: () => n });
            let n = (0, a(53548).createContext)(null);
        },
        84837: (e, t, a) => {
            a.d(t, { S: () => n });
            let n = (0, a(53548).createContext)(null);
        },
        88969: (e, t, a) => {
            a.d(t, { A: () => c });
            var n = a(88092),
                s = a(53548),
                i = a(84014),
                r = a(2058);
            function l(e) {
                var t = (0, r.A)(),
                    a = t.formatMessage,
                    n = t.textComponent,
                    i = void 0 === n ? s.Fragment : n,
                    l = e.id,
                    o = e.description,
                    c = e.defaultMessage,
                    u = e.values,
                    d = e.children,
                    p = e.tagName,
                    m = void 0 === p ? i : p,
                    h = a({ id: l, description: o, defaultMessage: c }, u, { ignoreTag: e.ignoreTag });
                return 'function' == typeof d ? d(Array.isArray(h) ? h : [h]) : m ? s.createElement(m, null, h) : s.createElement(s.Fragment, null, h);
            }
            l.displayName = 'FormattedMessage';
            var o = s.memo(l, function (e, t) {
                var a = e.values,
                    s = (0, n.__rest)(e, ['values']),
                    r = t.values,
                    l = (0, n.__rest)(t, ['values']);
                return (0, i.bN)(r, a) && (0, i.bN)(s, l);
            });
            o.displayName = 'MemoizedFormattedMessage';
            let c = o;
        },
        93940: (e, t, a) => {
            a.d(t, { j: () => c });
            var n = a(53548),
                s = a(66368),
                i = a(84837),
                r = a(37556),
                l = a(8383),
                o = a(30958);
            let c = () => {
                let e = (0, n.useContext)(s.p),
                    t = (0, n.useContext)(i.S),
                    a = (0, n.useContext)(r.l),
                    c = (0, n.useContext)(l.k),
                    u = c?.isReady ? c.scope : null,
                    d = (0, n.useContext)(o.F),
                    p = e?.scope ?? null,
                    m = a?.scope ?? null;
                return (0, n.useMemo)(() => ({ block: p, filter: t, object: m, screen: u, tab: d }), [p, t, m, u, d]);
            };
        },
    },
]);
