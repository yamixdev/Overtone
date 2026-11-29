(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [2536],
    {
        1571: () => {},
        2151: (e, t) => {
            'use strict';
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                Object.defineProperty(t, 'setAttributesFromProps', {
                    enumerable: !0,
                    get: function () {
                        return a;
                    },
                }));
            let r = { acceptCharset: 'accept-charset', className: 'class', htmlFor: 'for', httpEquiv: 'http-equiv', noModule: 'noModule' },
                n = ['onLoad', 'onReady', 'dangerouslySetInnerHTML', 'children', 'onError', 'strategy', 'stylesheets'];
            function i(e) {
                return ['async', 'defer', 'noModule'].includes(e);
            }
            function a(e, t) {
                for (let [a, s] of Object.entries(t)) {
                    if (!t.hasOwnProperty(a) || n.includes(a) || void 0 === s) continue;
                    let o = r[a] || a.toLowerCase();
                    ('SCRIPT' === e.tagName && i(o) ? (e[o] = !!s) : e.setAttribute(o, String(s)),
                        (!1 === s || ('SCRIPT' === e.tagName && i(o) && (!s || 'false' === s))) && (e.setAttribute(o, ''), e.removeAttribute(o)));
                }
            }
            ('function' == typeof t.default || ('object' == typeof t.default && null !== t.default)) &&
                void 0 === t.default.__esModule &&
                (Object.defineProperty(t.default, '__esModule', { value: !0 }), Object.assign(t.default, t), (e.exports = t.default));
        },
        4847: () => {},
        6260: (e, t, r) => {
            'use strict';
            r.d(t, { E: () => i });
            var n = r(53548),
                i = r(41158).O ? n.useLayoutEffect : n.useEffect;
        },
        6782: (e, t, r) => {
            'use strict';
            (r.r(t), r.d(t, { useUserID: () => n.w }));
            var n = r(45390);
        },
        11008: (e, t, r) => {
            'use strict';
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                !(function (e, t) {
                    for (var r in t) Object.defineProperty(e, r, { enumerable: !0, get: t[r] });
                })(t, {
                    default: function () {
                        return v;
                    },
                    handleClientScriptLoad: function () {
                        return p;
                    },
                    initScriptLoader: function () {
                        return m;
                    },
                }));
            let n = r(70405),
                i = r(28854),
                a = r(88800),
                s = n._(r(53405)),
                o = i._(r(53548)),
                l = r(20995),
                c = r(2151),
                u = r(23107),
                d = new Map(),
                h = new Set(),
                f = (e) => {
                    let {
                            src: t,
                            id: r,
                            onLoad: n = () => {},
                            onReady: i = null,
                            dangerouslySetInnerHTML: a,
                            children: o = '',
                            strategy: l = 'afterInteractive',
                            onError: u,
                            stylesheets: f,
                        } = e,
                        p = r || t;
                    if (p && h.has(p)) return;
                    if (d.has(t)) {
                        (h.add(p), d.get(t).then(n, u));
                        return;
                    }
                    let m = () => {
                            (i && i(), h.add(p));
                        },
                        g = document.createElement('script'),
                        v = new Promise((e, t) => {
                            (g.addEventListener('load', function (t) {
                                (e(), n && n.call(this, t), m());
                            }),
                                g.addEventListener('error', function (e) {
                                    t(e);
                                }));
                        }).catch(function (e) {
                            u && u(e);
                        });
                    (a
                        ? ((g.innerHTML = a.__html || ''), m())
                        : o
                          ? ((g.textContent = 'string' == typeof o ? o : Array.isArray(o) ? o.join('') : ''), m())
                          : t && ((g.src = t), d.set(t, v)),
                        (0, c.setAttributesFromProps)(g, e),
                        'worker' === l && g.setAttribute('type', 'text/partytown'),
                        g.setAttribute('data-nscript', l),
                        f &&
                            ((e) => {
                                if (s.default.preinit)
                                    return e.forEach((e) => {
                                        s.default.preinit(e, { as: 'style' });
                                    });
                                {
                                    let t = document.head;
                                    e.forEach((e) => {
                                        let r = document.createElement('link');
                                        ((r.type = 'text/css'), (r.rel = 'stylesheet'), (r.href = e), t.appendChild(r));
                                    });
                                }
                            })(f),
                        document.body.appendChild(g));
                };
            function p(e) {
                let { strategy: t = 'afterInteractive' } = e;
                'lazyOnload' === t
                    ? window.addEventListener('load', () => {
                          (0, u.requestIdleCallback)(() => f(e));
                      })
                    : f(e);
            }
            function m(e) {
                (e.forEach(p),
                    [...document.querySelectorAll('[data-nscript="beforeInteractive"]'), ...document.querySelectorAll('[data-nscript="beforePageRender"]')].forEach(
                        (e) => {
                            let t = e.id || e.getAttribute('src');
                            h.add(t);
                        },
                    ));
            }
            function g(e) {
                let { id: t, src: r = '', onLoad: n = () => {}, onReady: i = null, strategy: c = 'afterInteractive', onError: d, stylesheets: p, ...m } = e,
                    { updateScripts: g, scripts: v, getIsSsr: y, appDir: b, nonce: S } = (0, o.useContext)(l.HeadManagerContext);
                S = m.nonce || S;
                let w = (0, o.useRef)(!1);
                (0, o.useEffect)(() => {
                    let e = t || r;
                    w.current || (i && e && h.has(e) && i(), (w.current = !0));
                }, [i, t, r]);
                let E = (0, o.useRef)(!1);
                if (
                    ((0, o.useEffect)(() => {
                        if (!E.current) {
                            if ('afterInteractive' === c) f(e);
                            else
                                'lazyOnload' === c &&
                                    ('complete' === document.readyState
                                        ? (0, u.requestIdleCallback)(() => f(e))
                                        : window.addEventListener('load', () => {
                                              (0, u.requestIdleCallback)(() => f(e));
                                          }));
                            E.current = !0;
                        }
                    }, [e, c]),
                    ('beforeInteractive' === c || 'worker' === c) &&
                        (g
                            ? ((v[c] = (v[c] || []).concat([{ id: t, src: r, onLoad: n, onReady: i, onError: d, ...m, nonce: S }])), g(v))
                            : y && y()
                              ? h.add(t || r)
                              : y && !y() && f({ ...e, nonce: S })),
                    b)
                ) {
                    if (
                        (p &&
                            p.forEach((e) => {
                                s.default.preinit(e, { as: 'style' });
                            }),
                        'beforeInteractive' === c)
                    )
                        if (!r)
                            return (
                                m.dangerouslySetInnerHTML && ((m.children = m.dangerouslySetInnerHTML.__html), delete m.dangerouslySetInnerHTML),
                                (0, a.jsx)('script', {
                                    nonce: S,
                                    dangerouslySetInnerHTML: { __html: '(self.__next_s=self.__next_s||[]).push(' + JSON.stringify([0, { ...m, id: t }]) + ')' },
                                })
                            );
                        else
                            return (
                                s.default.preload(
                                    r,
                                    m.integrity
                                        ? { as: 'script', integrity: m.integrity, nonce: S, crossOrigin: m.crossOrigin }
                                        : { as: 'script', nonce: S, crossOrigin: m.crossOrigin },
                                ),
                                (0, a.jsx)('script', {
                                    nonce: S,
                                    dangerouslySetInnerHTML: { __html: '(self.__next_s=self.__next_s||[]).push(' + JSON.stringify([r, { ...m, id: t }]) + ')' },
                                })
                            );
                    'afterInteractive' === c &&
                        r &&
                        s.default.preload(
                            r,
                            m.integrity
                                ? { as: 'script', integrity: m.integrity, nonce: S, crossOrigin: m.crossOrigin }
                                : { as: 'script', nonce: S, crossOrigin: m.crossOrigin },
                        );
                }
                return null;
            }
            Object.defineProperty(g, '__nextScript', { value: !0 });
            let v = g;
            ('function' == typeof t.default || ('object' == typeof t.default && null !== t.default)) &&
                void 0 === t.default.__esModule &&
                (Object.defineProperty(t.default, '__esModule', { value: !0 }), Object.assign(t.default, t), (e.exports = t.default));
        },
        16133: (e, t, r) => {
            'use strict';
            r.d(t, { V: () => d });
            var n = r(44114);
            let i = ['', '-webkit-', '-ms-', '-moz-', '-o-'],
                a = {}.toString,
                s = /\[object (\w+)\]/;
            function o(e, t) {
                var r;
                if (
                    'function' != typeof (r = e.matchMedia) &&
                    'Function' !==
                        ((e) => {
                            let t = a.call(e);
                            if (!t) return null;
                            let r = t.match(s);
                            if (!r) return null;
                            let n = r[1];
                            return n || null;
                        })(r)
                )
                    return !1;
                let n = e.matchMedia(t);
                return (
                    (function (e) {
                        let t = typeof e;
                        return !!e && ('object' === t || 'function' === t);
                    })(n) && !!n.matches
                );
            }
            let l = i.map((e) => `(${e}any-pointer:coarse)`).join(','),
                c = i.map((e) => `(${e}touch-enabled)`).join(',');
            var u = r(88485);
            function d(e) {
                let t = '',
                    r = '';
                return (
                    e &&
                        (function (e) {
                            let t = (function (e, t = !0) {
                                if (
                                    (function (e = window) {
                                        return (
                                            ((e = window) => {
                                                let t = (function (e = window) {
                                                    try {
                                                        return (e.navigator || {}).userAgent || '';
                                                    } catch (e) {
                                                        return '';
                                                    }
                                                })(e).toLowerCase();
                                                if (t.indexOf('android') > -1) return !1;
                                                let r = t
                                                    .replace(/\(.+?\)/gi, '')
                                                    .split(' ')
                                                    .map((e) => e.trim().split('/')[0])
                                                    .filter((e) => e && 'mobile' !== e);
                                                return 4 === r.length && 'mozilla' === r[0] && 'applewebkit' === r[1] && 'version' === r[2] && 'safari' === r[3];
                                            })(e) ||
                                            (function (e = window) {
                                                let t = e.navigator.userAgent.toLowerCase();
                                                return /ipad|iphone|ipod/.test(t) && !e.MSStream && !((e = window) => e.navigator.userAgent.indexOf('UCBrowser') > -1)(e);
                                            })(e) ||
                                            (function (e = window) {
                                                return (
                                                    /Apple/.test(e.navigator.vendor) &&
                                                    (function (e = window) {
                                                        var t;
                                                        return (
                                                            (!!(t = e).PointerEvent &&
                                                                (function (e) {
                                                                    let { msMaxTouchPoints: t, maxTouchPoints: r } = e.navigator || {};
                                                                    return t || r || 0;
                                                                })(t) > 0 &&
                                                                !((e = window) =>
                                                                    ((e = window) => {
                                                                        let t = n(e);
                                                                        return 'boolean' == typeof t ? -1 : t;
                                                                    })(e) > 11)(t)) ||
                                                            o(e, l) ||
                                                            o(e, c) ||
                                                            (function (e) {
                                                                let { DocumentTouch: t } = e;
                                                                return !!t && e.document instanceof t;
                                                            })(e) ||
                                                            'ontouchstart' in e
                                                        );
                                                    })(e)
                                                );
                                            })(e)
                                        );
                                    })() &&
                                    t
                                )
                                    return [];
                                let r = [],
                                    i = e;
                                for (;;)
                                    try {
                                        if (!(i = i.ownerDocument.defaultView.frameElement)) return r;
                                        r.push(i);
                                    } catch (e) {
                                        return r;
                                    }
                            })(e.documentElement).map((e) => e.ownerDocument);
                            return (t.unshift(e), t.map((e) => ({ location: (0, u.K)(e.defaultView), referrer: e.referrer })));
                        })(e)
                            .reverse()
                            .forEach(({ location: e, referrer: n }) => {
                                ((t = t || e), (r = r || n));
                            }),
                    { location: t, referrer: r }
                );
            }
        },
        20603: (e, t, r) => {
            'use strict';
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                Object.defineProperty(t, 'workAsyncStorageInstance', {
                    enumerable: !0,
                    get: function () {
                        return n;
                    },
                }));
            let n = (0, r(94177).createAsyncLocalStorage)();
        },
        23107: (e, t) => {
            'use strict';
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                !(function (e, t) {
                    for (var r in t) Object.defineProperty(e, r, { enumerable: !0, get: t[r] });
                })(t, {
                    cancelIdleCallback: function () {
                        return n;
                    },
                    requestIdleCallback: function () {
                        return r;
                    },
                }));
            let r =
                    ('undefined' != typeof self && self.requestIdleCallback && self.requestIdleCallback.bind(window)) ||
                    function (e) {
                        let t = Date.now();
                        return self.setTimeout(function () {
                            e({
                                didTimeout: !1,
                                timeRemaining: function () {
                                    return Math.max(0, 50 - (Date.now() - t));
                                },
                            });
                        }, 1);
                    },
                n =
                    ('undefined' != typeof self && self.cancelIdleCallback && self.cancelIdleCallback.bind(window)) ||
                    function (e) {
                        return clearTimeout(e);
                    };
            ('function' == typeof t.default || ('object' == typeof t.default && null !== t.default)) &&
                void 0 === t.default.__esModule &&
                (Object.defineProperty(t.default, '__esModule', { value: !0 }), Object.assign(t.default, t), (e.exports = t.default));
        },
        24031: () => {},
        25136: (e, t, r) => {
            'use strict';
            (r.r(t), r.d(t, { lock: () => v, unlock: () => y }));
            var n,
                i = r(41158);
            function a(e) {
                return 'undefined' != typeof window && null != window.navigator && e.test(window.navigator.userAgent);
            }
            function s() {
                return a(/iphone|ipod|ipad/i) || (a(/macintosh/i) && navigator.maxTouchPoints > 1);
            }
            function o(e, t) {
                var r = {};
                for (var n in t) t.hasOwnProperty(n) && (r[n] = e.style[n]);
                for (var n in t) t.hasOwnProperty(n) && (e.style[n] = t[n]);
                return r;
            }
            function l(e) {
                return e === document.body || e === document.documentElement;
            }
            var c = Math.random().toString(36).slice(2),
                u = '__scrollLockState$'.concat(c),
                d = !(function () {
                    var e = !1;
                    if (!i.O) return !1;
                    try {
                        var t = function () {
                            return null;
                        };
                        (window.addEventListener('testPassive', t, {
                            get passive() {
                                e = !0;
                                return;
                            },
                        }),
                            window.removeEventListener('testPassive', t));
                    } catch (e) {}
                    return e;
                })()
                    ? void 0
                    : { passive: !1 },
                h = { count: 0, lastX: 0, lastY: 0, scrollable: null, scrollX: 0, scrollY: 0 };
            function f(e) {
                1 === e.changedTouches.length &&
                    ((h.scrollable = (function (e) {
                        for (var t; e && ((t = getComputedStyle(e)), !/(auto|scroll)/.test(t.overflow + t.overflowX + t.overflowY));) e = e.parentElement;
                        return e || document.documentElement;
                    })(e.target)),
                    l(h.scrollable) || ((h.lastX = e.changedTouches[0].pageX), (h.lastY = e.changedTouches[0].pageY)));
            }
            function p(e) {
                var t = h.scrollable,
                    r = h.lastX,
                    n = h.lastY;
                if (!(e.changedTouches.length > 1)) {
                    if (!t || l(t)) return void e.preventDefault();
                    var i = e.changedTouches[0].pageX,
                        a = e.changedTouches[0].pageY,
                        s = Math.abs(n - a) > Math.abs(r - i),
                        o = t.scrollTop,
                        c = t.scrollHeight - t.clientHeight,
                        u = t.scrollLeft,
                        d = t.scrollWidth - t.clientWidth,
                        f = !s && ((u <= 0 && i > r) || (u >= d && i < r));
                    (((s && ((o <= 0 && a > n) || (o >= c && a < n))) || f) && e.preventDefault(), (h.lastX = i), (h.lastY = a));
                }
            }
            function m() {
                h.scrollable && (h.scrollable = null);
            }
            function g(e) {
                return e || document.body;
            }
            function v(e) {
                if (i.O) {
                    var t = g(e);
                    (!(function (e) {
                        var t = e[u];
                        if (t) return t.count++;
                        var r = (function (e) {
                                var t,
                                    r = l(e) && window.innerWidth - document.documentElement.clientWidth > 0,
                                    i = e.scrollHeight > e.clientHeight;
                                if (r || i || ((t = getComputedStyle(e).overflowY), /scroll/.test(t))) {
                                    if ('undefined' == typeof document) return 0;
                                    if (void 0 === n) {
                                        var a = document.createElement('div');
                                        ((a.style.width = '100%'), (a.style.height = '200px'));
                                        var s = document.createElement('div');
                                        ((s.style.position = 'absolute'),
                                            (s.style.top = '0'),
                                            (s.style.left = '0'),
                                            (s.style.pointerEvents = 'none'),
                                            (s.style.visibility = 'hidden'),
                                            (s.style.width = '200px'),
                                            (s.style.height = '150px'),
                                            (s.style.overflow = 'hidden'),
                                            s.appendChild(a),
                                            document.body.appendChild(s));
                                        var o = a.offsetWidth;
                                        s.style.overflow = 'scroll';
                                        var c = a.offsetWidth;
                                        (o === c && (c = s.clientWidth), document.body.removeChild(s), (n = o - c));
                                    }
                                    return n;
                                }
                                return 0;
                            })(e),
                            i = parseInt(getComputedStyle(e).getPropertyValue('padding-right'), 10),
                            a = o(e, { paddingRight: ''.concat(i + r, 'px'), overflow: 'hidden', overflowX: 'hidden', overflowY: 'hidden' });
                        e[u] = { initialStyle: a, count: 1 };
                    })(t),
                        s() &&
                            l(t) &&
                            (h.count++,
                            1 === h.count &&
                                ((h.scrollX = window.pageXOffset),
                                (h.scrollY = window.pageYOffset),
                                document.addEventListener('touchstart', f, d),
                                document.addEventListener('touchmove', p, d),
                                document.addEventListener('touchend', m, d))));
                }
            }
            function y(e) {
                if (i.O) {
                    var t = g(e),
                        r = t[u];
                    (r && (r.count--, 0 === r.count) && (o(t, r.initialStyle), delete t[u]),
                        s() &&
                            l(t) &&
                            0 !== h.count &&
                            (h.count--,
                            0 === h.count &&
                                (document.removeEventListener('touchstart', f),
                                document.removeEventListener('touchmove', p),
                                document.removeEventListener('touchend', m),
                                window.scrollTo(h.scrollX, h.scrollY))));
                }
            }
        },
        28396: (e, t, r) => {
            'use strict';
            t.H = void 0;
            var n = r(88092),
                i = r(53548),
                a = r(72917),
                s = n.__importStar(r(25136));
            t.H = function (e) {
                var t = e.enabled,
                    r = e.containerRef,
                    n = (0, i.useRef)(null),
                    o = (0, i.useRef)(!1);
                ((0, a.useIsomorphicLayoutEffect)(function () {
                    var e = r ? r.current : null;
                    n.current !== e && (t && o.current && (s.unlock(n.current), s.lock(e)), (n.current = e));
                }),
                    (0, a.useIsomorphicLayoutEffect)(
                        function () {
                            if (t)
                                return (
                                    (o.current = !0),
                                    s.lock(n.current),
                                    function () {
                                        ((o.current = !1), s.unlock(n.current));
                                    }
                                );
                        },
                        [t],
                    ));
            };
        },
        28617: (e, t, r) => {
            'use strict';
            r.d(t, { l: () => c });
            var n = r(53548),
                i = r(45002),
                a = r(28396);
            r(24031);
            var s = (0, i.cn)('UserID', 'CloseButton'),
                o = function (e) {
                    var t = e.onClick,
                        r = e.colorScheme;
                    return n.createElement(
                        'button',
                        { className: s({ colorScheme: r }), onClick: t, 'aria-label': 'Закрыть', tabIndex: 1 },
                        n.createElement(
                            'svg',
                            { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', focusable: 'false', 'aria-hidden': 'true' },
                            n.createElement('path', {
                                fillRule: 'evenodd',
                                clipRule: 'evenodd',
                                d: 'M19.207 6.207a1 1 0 0 0-1.414-1.414L12 10.586 6.207 4.793a1 1 0 0 0-1.414 1.414L10.586 12l-5.793 5.793a1 1 0 1 0 1.414 1.414L12 13.414l5.793 5.793a1 1 0 0 0 1.414-1.414L13.414 12l5.793-5.793z',
                                fill: 'currentColor',
                            }),
                        ),
                    );
                };
            r(70009);
            var l = (0, i.cn)('UserWidget', 'Dialog'),
                c = (0, n.forwardRef)(function (e, t) {
                    var r,
                        i,
                        s = e.visible,
                        c = e.loading,
                        u = e.colorScheme,
                        d = e.platform,
                        h = e.onClose,
                        f = e.className;
                    return (
                        (0, a.H)({ enabled: s && 'touch' === d }),
                        (r = { onScroll: h }),
                        ((i = (0, n.useRef)(r)).current = r),
                        (0, n.useEffect)(function () {
                            var e = function () {
                                var e, t;
                                null == (t = (e = i.current).onScroll) || t.call(e);
                            };
                            if (i.current.onScroll)
                                return (
                                    document.addEventListener('scroll', e),
                                    function () {
                                        document.removeEventListener('scroll', e);
                                    }
                                );
                        }, []),
                        n.createElement(
                            'div',
                            {
                                role: 'dialog',
                                'aria-busy': c,
                                'aria-modal': 'true',
                                className: l('Dialog', { visible: s, loading: c, colorScheme: u, platform: d }, [f]),
                                ref: t,
                            },
                            c && n.createElement(o, { colorScheme: u, onClick: h }),
                            e.children,
                        )
                    );
                });
        },
        35355: () => {},
        36740: (e, t, r) => {
            'use strict';
            r.d(t, { u: () => h });
            var n = r(53548),
                i = r(59714),
                a = r(24709),
                s = r(23480),
                o = r(94126),
                l = r(8383),
                c = r(18117),
                u = r(93940),
                d = r(46457);
            let h = (0, a.n)({ event: 'Screen.Opened/Closed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, n.useContext)(s.I),
                    { hash: t } = (0, c.g)(),
                    { screen: r, tab: a } = (0, u.j)(),
                    h = (0, n.useContext)(l.k)?.session,
                    { current: f } = (0, n.useRef)(Symbol()),
                    p = !!r,
                    m = (n) => {
                        if (!e || !h || !r?.pageId || void 0 === t || !p) return !1;
                        let s = {
                            hash: t,
                            pageId: r.pageId,
                            pageStyle: r.pageStyle,
                            pagePlacement: r.pagePlacement,
                            mainObjectType: r.mainObjectType,
                            mainObjectId: r.mainObjectId,
                            skeletonId: r.skeletonId,
                            viewUuid: r.screenViewUuid,
                            ...(a ?? o.Ve),
                        };
                        return (n ? h.open(f, () => (0, i.Fn)(e, s)) : h.close(f, () => (0, i.PO)(e, s)), !0);
                    },
                    [g, v] = (0, n.useState)(() => ({ session: h, send: m, opened: !1 })),
                    y = g;
                (g.session !== h && v((y = { session: h, send: m, opened: !1 })),
                    (0, n.useInsertionEffect)(() => {
                        p && void 0 !== t && (y.send = m);
                    }, [y, t, p, m]));
                let b = (0, d.c)((e, t) => {
                    e.send(t) && (e.opened = t);
                });
                ((0, n.useEffect)(
                    () => (
                        b(y, !0),
                        () => {
                            (y.opened && b(y, !1), y.session?.release(f));
                        }
                    ),
                    [f, y, b],
                ),
                    (0, n.useEffect)(() => {
                        b(y, !0);
                    }, [y, t, p, b]));
            });
        },
        37531: (e, t, r) => {
            'use strict';
            function n(e) {
                let { reason: t, children: r } = e;
                return r;
            }
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                Object.defineProperty(t, 'BailoutToCSR', {
                    enumerable: !0,
                    get: function () {
                        return n;
                    },
                }),
                r(36271));
        },
        41158: (e, t, r) => {
            'use strict';
            r.d(t, { O: () => n });
            var n = 'undefined' != typeof window && void 0 !== window.document && void 0 !== window.document.createElement;
        },
        43738: (e, t, r) => {
            'use strict';
            (r.r(t), r.d(t, { Content: () => n.U, cnUserID: () => n.K }));
            var n = r(46671);
        },
        44114: (e) => {
            e.exports = function () {
                var e = window.navigator.userAgent,
                    t = e.indexOf('MSIE ');
                if (t > 0) return parseInt(e.substring(t + 5, e.indexOf('.', t)), 10);
                if (e.indexOf('Trident/') > 0) {
                    var r = e.indexOf('rv:');
                    return parseInt(e.substring(r + 3, e.indexOf('.', r)), 10);
                }
                var n = e.indexOf('Edge/');
                return n > 0 && parseInt(e.substring(n + 5, e.indexOf('.', n)), 10);
            };
        },
        45002: (e, t, r) => {
            'use strict';
            e.exports = r(73841);
        },
        45028: (e, t, r) => {
            'use strict';
            function n(e) {
                return e;
            }
            function i(e) {
                return Math.max(e, 0);
            }
            function a(e) {
                return i(e);
            }
            function s(e) {
                return i(Math.floor(e));
            }
            r.d(t, { WQ: () => d, Qr: () => p, lw: () => f, gL: () => h, bY: () => c, Wj: () => u, Lp: () => l, fP: () => o, PY: () => a, Pn: () => s });
            let o = n,
                l = n,
                c = n,
                u = n,
                d = (e, ...t) => {
                    let r = e;
                    for (let e = 0; e < t.length; e++) r += t[e];
                    return r;
                };
            d.operator = '+';
            let h = (e, ...t) => {
                let r = e;
                for (let e = 0; e < t.length; e++) r -= t[e];
                return r;
            };
            h.operator = '-';
            let f = (e, ...t) => {
                let r = e;
                for (let e = 0; e < t.length; e++) r *= t[e];
                return r;
            };
            f.operator = '*';
            let p = (e, ...t) => {
                let r = e;
                for (let e = 0; e < t.length; e++) r /= t[e];
                return r;
            };
            p.operator = '/';
        },
        45390: (e, t, r) => {
            'use strict';
            r.d(t, { w: () => C });
            var n,
                i,
                a = r(88092),
                s = r(53548),
                o = r(45954),
                l = r(6260),
                c = [],
                u = null,
                d = null;
            function h() {
                return c[c.length - 1];
            }
            function f(e, t, r) {
                var n,
                    i,
                    a = h();
                a &&
                    a.onClose &&
                    (!r || r === a.closeStrategy) &&
                    (('click' === t &&
                        ((n = a.refs),
                        (i = e.target),
                        n.some(function (e) {
                            return e.current instanceof HTMLElement && e.current.contains(i);
                        }))) ||
                        a.onClose({ nativeEvent: e, source: t }));
            }
            function p(e) {
                var t = e.key;
                ('Escape' === t || 'Esc' === t) && f(e, 'esc');
            }
            function m(e) {
                ((u = e.target), (d = h()), f(e, 'click', 'pressdown'));
            }
            function g(e) {
                var t = u;
                u = null;
                var r = d;
                ((d = null), e.button > 0 || r !== h() || (t === e.target && f(e, 'click', 'pressup')));
            }
            var v = Object.freeze({
                    count: function () {
                        return c.length;
                    },
                    addOverlay: function (e) {
                        (0 === c.length &&
                            (document.addEventListener('keyup', p), document.addEventListener('pointerdown', m, !0), document.addEventListener('click', g, !0)),
                            c.push(e));
                    },
                    removeOverlay: function (e) {
                        (c.splice(c.indexOf(e), 1),
                            0 === c.length &&
                                (document.removeEventListener('keyup', p),
                                document.removeEventListener('pointerdown', m, !0),
                                document.removeEventListener('click', g, !0)));
                    },
                    getTopOverlayOptions: h,
                }),
                y = Date.now(),
                b = 'undefined' != typeof performance ? performance : null;
            (null == (n = null == b ? void 0 : b.timing) ? void 0 : n.navigationStart) &&
                (y = null == (i = null == performance ? void 0 : performance.timing) ? void 0 : i.navigationStart);
            var S =
                    b && 'function' == typeof b.now
                        ? function () {
                              return b.now();
                          }
                        : 'function' == typeof Date.now
                          ? function () {
                                return Date.now() - y;
                            }
                          : function () {
                                return new Date().getTime() - y;
                            },
                w = 'undefined' != typeof window,
                E = function () {
                    return window.innerHeight || document.documentElement.clientHeight || document.body.clientHeight;
                },
                k = function (e) {
                    var t = e.enabled,
                        r = e.onHeightChange,
                        n = (0, a.__read)((0, s.useState)(w ? E() : void 0), 2),
                        i = n[0],
                        o = n[1],
                        c = (0, s.useCallback)(
                            function () {
                                var e = E();
                                i !== e && (o(E()), r(e));
                            },
                            [i, r],
                        );
                    (0, l.E)(
                        function () {
                            if (t)
                                return (
                                    window.addEventListener('resize', c),
                                    function () {
                                        window.removeEventListener('resize', c);
                                    }
                                );
                        },
                        [c, t],
                    );
                },
                P = function (e) {
                    var t = e.touchBreakpointWidth,
                        r = void 0 === t ? 520 : t,
                        n = e.platform,
                        i = void 0 === n ? 'auto' : n,
                        o = (0, a.__read)((0, s.useState)(), 2),
                        c = o[0],
                        u = o[1];
                    return (
                        (0, s.useEffect)(
                            function () {
                                if ('auto' !== i) return void u(i);
                                w && u(window.matchMedia('(max-width: ' + r + 'px)').matches ? 'touch' : 'desktop');
                            },
                            [r, i],
                        ),
                        (0, l.E)(
                            function () {
                                if (w && 'auto' === i) {
                                    var e = window.matchMedia('(max-width: ' + r + 'px)');
                                    return (
                                        t(e),
                                        e.addEventListener ? e.addEventListener('change', t) : e.addListener(t),
                                        function () {
                                            e.removeEventListener ? e.removeEventListener('change', t) : e.removeListener(t);
                                        }
                                    );
                                }
                                function t(e) {
                                    e.matches ? u('touch') : u('desktop');
                                }
                            },
                            [c, u, r],
                        ),
                        c
                    );
                },
                T = ['tr', 'am', 'ge'],
                I = ['il'];
            function C(e) {
                var t,
                    r,
                    n,
                    i,
                    c,
                    u,
                    d,
                    h,
                    f,
                    p,
                    m,
                    g,
                    y,
                    b,
                    C,
                    x = e.avatarRef,
                    O = e.avatarSize,
                    j = void 0 === O ? [42, 22] : O,
                    L = e.colorScheme,
                    M = void 0 === L ? 'light' : L,
                    _ = e.dialogClassName,
                    D = e.dialogRef,
                    B = e.dir,
                    N = void 0 === B ? 'ltr' : B,
                    A = e.env,
                    U = void 0 === A ? 'prod' : A,
                    R = e.essentialRef,
                    W = e.features,
                    F = e.fetchUserData,
                    H = e.host,
                    V = e.iframeRef,
                    Y = e.lang,
                    q = e.onClose,
                    G = e.onLoad,
                    X = e.onMenuItemClick,
                    z = e.onOpen,
                    J = e.onThemeChange,
                    $ = e.onLocaleChange,
                    Q = e.platform,
                    K = e.preload,
                    Z = void 0 !== K && K,
                    ee = e.project,
                    et = e.queryParams,
                    er = e.dynamicParams,
                    en = e.retpath,
                    ei = e.rpcHandlers,
                    ea = e.theme,
                    es = e.tld,
                    eo = e.touchBreakpointWidth,
                    el = e.userData,
                    ec = e.visible,
                    eu = void 0 !== ec && ec,
                    ed = (0, s.useRef)({}),
                    eh = (0, s.useRef)(null),
                    ef = (0, s.useRef)(null),
                    ep = (0, s.useRef)(null),
                    em =
                        ((t = void 0 === es ? 'ru' : es),
                        (0, s.useMemo)(
                            function () {
                                return T.includes(t) ? 'com.' + t : I.includes(t) ? 'co.' + t : t;
                            },
                            [t],
                        ));
                ((0, o.N)(eh, x || (0, s.createRef)()), (ef = null != D ? D : ef), (ep = null != V ? V : ep));
                var eg = (0, a.__read)((0, s.useState)(!0), 2),
                    ev = eg[0],
                    ey = eg[1],
                    eb = (0, s.useMemo)(
                        function () {
                            return w ? en || location.href : en;
                        },
                        [en],
                    ),
                    eS = (0, a.__read)((0, s.useState)(Z), 2),
                    ew = eS[0],
                    eE = eS[1],
                    ek = (0, s.useRef)({ colorScheme: M, theme: ea, retpath: eb }),
                    eP = (0, s.useMemo)(
                        function () {
                            if (H) return 'https://' + H;
                            if ('prod_yateam' === U) return 'https://user-id.yandex-team.ru';
                            if (w) {
                                var e = new URL(location.href).searchParams.get('user_id_host');
                                if (e) return 'https://' + e;
                            }
                            return 'https://yandex.' + em;
                        },
                        [H, em, U],
                    ),
                    eT = (0, s.useMemo)(
                        function () {
                            ew ||
                                (ek.current.colorScheme === M && ek.current.theme === ea && ek.current.retpath === eb) ||
                                (ek.current = { colorScheme: M, theme: ea, retpath: eb });
                            var e = new URL('user-id', eP);
                            if (
                                (ek.current.retpath && e.searchParams.set('encodedRetpath', encodeURIComponent(ek.current.retpath)),
                                ek.current.colorScheme && e.searchParams.set('colorScheme', ek.current.colorScheme),
                                ek.current.theme && e.searchParams.set('theme', ek.current.theme),
                                Y && e.searchParams.set('l10n', Y),
                                Array.isArray(W))
                            ) {
                                var t = W.join(',');
                                e.searchParams.set('exp_flags', t);
                            }
                            for (var r in (ee && e.searchParams.set('project', ee), U && e.searchParams.set('env', U), e.searchParams.set('dir', N), et))
                                e.searchParams.set(r, et[r]);
                            for (var r in er) e.searchParams.set(r, er[r]);
                            return e.toString();
                        },
                        [eP, W, ee, et, er, M, ea, eb, ew, U, N, Y],
                    );
                (0, s.useEffect)(
                    function () {
                        !ew && (Z || F) && eE(!0);
                    },
                    [ew, Z, F],
                );
                var eI = P({ platform: Q, touchBreakpointWidth: eo }),
                    eC = (0, s.useCallback)(
                        function () {
                            ew || eE(!0);
                        },
                        [ew],
                    ),
                    ex = (0, s.useMemo)(
                        function () {
                            return null === j ? null : 'number' == typeof j ? j : 'touch' === eI ? j[1] : j[0];
                        },
                        [eI, j],
                    ),
                    eO = (0, s.useCallback)(
                        function () {
                            var e;
                            (null == (e = eh.current) || e.focus(), null == q || q());
                        },
                        [q],
                    ),
                    ej = (0, a.__read)((0, s.useState)(), 2),
                    eL = ej[0],
                    eM = ej[1],
                    e_ = (0, a.__read)((0, s.useState)(el), 2),
                    eD = e_[0],
                    eB = e_[1];
                (0, s.useEffect)(
                    function () {
                        eB(el);
                    },
                    [el],
                );
                var eN = (0, s.useCallback)(
                    function (e) {
                        if (w) {
                            if ('desktop' === eI) return void eM(e);
                            eM(E());
                        }
                    },
                    [eI],
                );
                k({ enabled: 'touch' === eI, onHeightChange: eN });
                var eA = (0, s.useRef)(),
                    eU = ((n = (r = {
                        loading: ev,
                        iframeRef: ep,
                        origin: eP,
                        rpcHandler: (0, s.useCallback)(
                            function (e, t) {
                                var r;
                                switch (e.methodCall) {
                                    case 'onInit':
                                        (F && eB(e.params[0]), null == G || G());
                                        break;
                                    case 'onDataLoad':
                                        var n = ed.current;
                                        if ('number' == typeof n.start && 'number' != typeof n.end && eA.current) {
                                            n.end = S();
                                            var i = n.end - n.start;
                                            eA.current({ methodCall: 'onSendTimeToInteractive', params: [{ delta: i }] });
                                        }
                                    case 'updateUserHeight':
                                        (eN(e.params[0].height), ey(!1));
                                        break;
                                    case 'ITEM_CLICK':
                                        var s = e.params[0];
                                        null == X || X(s.item, s, { onClose: eO });
                                        break;
                                    case 'closeUserID':
                                        null == eO || eO();
                                        break;
                                    case 'updateTheme':
                                        var o = e.params[0].theme;
                                        null == J || J(o);
                                        break;
                                    case 'updateLocale':
                                        var l = e.params[0].locale;
                                        null == $ || $(l);
                                        break;
                                    default:
                                        if (!(null == ei ? void 0 : ei[e.methodCall])) return;
                                        Promise.resolve(
                                            null == (r = null == ei ? void 0 : ei[e.methodCall]) ? void 0 : r.call.apply(r, (0, a.__spread)([ei], e.params)),
                                        ).then(t);
                                }
                            },
                            [ei, X, eO, J, $, eN, eB, F, G],
                        ),
                    }).loading),
                    (i = r.iframeRef),
                    (c = r.origin),
                    (u = r.rpcHandler),
                    (d = (0, s.useRef)([])),
                    (h = (0, s.useCallback)(
                        function (e) {
                            var t,
                                r,
                                a = JSON.stringify(e);
                            n ? d.current.push(a) : null == (r = null == (t = i.current) ? void 0 : t.contentWindow) || r.postMessage(a, '*');
                        },
                        [n, i],
                    )),
                    (f = (0, s.useCallback)(
                        function (e) {
                            var t;
                            if (e.origin === c) {
                                try {
                                    t = JSON.parse(e.data);
                                } catch (e) {
                                    return;
                                }
                                t.methodCall &&
                                    (null == u ||
                                        u((0, a.__assign)({}, t), function (e) {
                                            var r;
                                            h({
                                                returnCall: !0,
                                                params: [e],
                                                resultCallbackIndex: (null == (r = t.resultCallbackIndex) ? void 0 : r.__callbackId) || -1,
                                            });
                                        }));
                            }
                        },
                        [c, u, h],
                    )),
                    (0, s.useEffect)(
                        function () {
                            return (
                                window.addEventListener('message', f),
                                function () {
                                    window.removeEventListener('message', f);
                                }
                            );
                        },
                        [f],
                    ),
                    (0, s.useEffect)(
                        function () {
                            i &&
                                !n &&
                                0 !== d.current.length &&
                                (d.current.forEach(function (e) {
                                    var t, r;
                                    null == (r = null == (t = i.current) ? void 0 : t.contentWindow) || r.postMessage(e, '*');
                                }),
                                (d.current = []));
                        },
                        [n, i],
                    ),
                    { sendMessage: h }).sendMessage;
                ((eA.current = eU),
                    (0, s.useEffect)(
                        function () {
                            eU({ methodCall: 'updateRetpath', params: [{ retpath: eb }] });
                        },
                        [eb, eU],
                    ),
                    (0, s.useEffect)(
                        function () {
                            eU({ methodCall: 'onParamsChange', params: [(0, a.__assign)({}, er)] });
                        },
                        [er, eU],
                    ),
                    (0, s.useEffect)(
                        function () {
                            eU({ methodCall: 'updateTheme', params: [{ colorScheme: M, theme: ea }] });
                        },
                        [M, eU, ea],
                    ));
                var eR = (0, s.useCallback)(
                        function (e) {
                            eU({ methodCall: 'focusFirst', params: [{ fromKeyboard: e }] });
                        },
                        [eU],
                    ),
                    eW = (0, s.useCallback)(
                        function () {
                            eu ? (eR(!0), eO()) : (ew || eE(!0), eR(!1), null == z || z());
                        },
                        [eR, z, ew, eu, eO],
                    );
                ((m = (p = {
                    visible: eu,
                    onClose: eO,
                    essentialRefs: (0, s.useMemo)(
                        function () {
                            var e = [ef, eh];
                            return (R && e.push(R), e);
                        },
                        [ef, eh, R],
                    ),
                }).visible),
                    (g = p.onClose),
                    (y = p.essentialRefs),
                    (b = p.unsafe_strategy),
                    ((C = (0, s.useRef)({ onClose: g, refs: y, closeStrategy: void 0 === b ? 'pressdown' : b })).current.onClose = g),
                    (C.current.refs = y),
                    (0, s.useEffect)(
                        function () {
                            if (m) {
                                var e = C.current;
                                return (
                                    v.addOverlay(e),
                                    function () {
                                        v.removeOverlay(e);
                                    }
                                );
                            }
                        },
                        [m],
                    ),
                    (0, l.E)(
                        function () {
                            var e;
                            eu && (null != (e = ed.current).start || (e.start = S()));
                        },
                        [eu],
                    ));
                var eF = { colorScheme: M, height: eL, loading: ev, preload: ew, ref: ep, src: eT, width: 'desktop' === eI ? 320 : '100%' },
                    eH = { className: _, colorScheme: M, platform: eI, ref: ef, visible: eu, onClose: eO, loading: ev };
                return {
                    avatarProps: { avatarSize: ex, env: U, onClick: eW, onPointerEnter: eC, platform: eI, ref: eh, retpath: eb, userData: eD, visible: eu, tld: em },
                    contentProps: eF,
                    dialogProps: eH,
                };
            }
        },
        45954: (e, t, r) => {
            'use strict';
            r.d(t, { N: () => i });
            var n = r(53548);
            function i(e, t) {
                (0, n.useImperativeHandle)(t, function () {
                    return e.current;
                });
            }
        },
        46671: (e, t, r) => {
            'use strict';
            r.d(t, { K: () => a, U: () => s });
            var n = r(53548),
                i = r(45002);
            r(35355);
            var a = (0, i.cn)('UserWidget', 'Content'),
                s = n.forwardRef(function (e, t) {
                    var r = e.loading,
                        i = e.preload,
                        s = e.height,
                        o = e.colorScheme,
                        l = e.className,
                        c = e.src,
                        u = e.width;
                    return n.createElement(
                        'div',
                        { className: a({ loading: r, colorScheme: o }, [l]) },
                        i && n.createElement('iframe', { className: 'UserWidget-Iframe', ref: t, width: u, src: c, height: r ? 300 : s }),
                        r && n.createElement('div', { className: 'UserWidget-Spin' }),
                    );
                });
        },
        51840: (e, t, r) => {
            'use strict';
            r.d(t, { d: () => f });
            let n = {}.toString,
                i = /\[object (\w+)\]/,
                a = (e) => {
                    let t = n.call(e);
                    if (!t) return null;
                    let r = t.match(i);
                    if (!r) return null;
                    let a = r[1];
                    return a || null;
                };
            function s(e) {
                return 'string' == typeof e;
            }
            function o(e) {
                let t = typeof e;
                return !!e && ('object' === t || 'function' === t);
            }
            let l = [].find,
                c = !(function (e) {
                    if (!(null == e ? void 0 : e.toString)) return !1;
                    try {
                        let t = e.toString();
                        return /\[native code\]/.test(t) || /\/\* source code not available \*\//.test(t);
                    } catch (e) {
                        return !1;
                    }
                })(l)
                    ? (e, t) => {
                          for (let r = 0; r < e.length; r++) {
                              let n = e[r];
                              if (t(n, r, e)) return n;
                          }
                      }
                    : (e, t) => l.call(e, t);
            var u = r(72347),
                d = r.n(u);
            let h = { message: 'DEFAULT_ERROR_MESSAGE', code: '0', details: '', stack: '?:?:?' };
            class f extends Error {
                constructor(...e) {
                    let t = 2 === e.length ? e[0] : void 0,
                        r = 2 === e.length ? e[1] : e[0],
                        n =
                            ((e) => !!o(e) && !!s(e.name) && !!s(e.message))(t) || ('object' == typeof t && t && 'code' in t && 'details' in t)
                                ? t
                                : { message: String(t || h.message) };
                    (super(),
                        Object.defineProperty(this, 'originalError', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        Object.defineProperty(this, 'message', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        Object.defineProperty(this, 'code', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        Object.defineProperty(this, 'details', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        Object.defineProperty(this, 'stack', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        Object.defineProperty(this, 'toString', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        Object.defineProperty(this, 'toJSON', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        (this.originalError = 'object' == typeof t && t ? t : { unknown: t, unknownStr: String(t) }),
                        d()(this, f.prototype));
                    let i = r.code || n.code || n.id || h.code,
                        l = r.message || n.message || h.message;
                    ((this.message = `VAS Error [${i}]` + (l ? `[${l}]` : '')), (this.code = i), (this.details = r.details || n.details || h.details));
                    let u =
                            n.stack ||
                            (function (e) {
                                let { url: t, line: r, col: n, fileName: i, columnNumber: a, lineNumber: s } = e;
                                return `${t || i || '?'}:${r || s || '?'}:${n || a || '?'}`;
                            })(n),
                        p = u === h.stack ? this.stack : u;
                    if (p && p !== h.stack) this.stack = p;
                    else if (!this.stack)
                        try {
                            throw Error(this.message);
                        } catch (e) {
                            this.stack = p = e.stack || h.stack;
                        }
                    ((this.toString = () =>
                        JSON.stringify(
                            this.toJSON(),
                            (function () {
                                let e = [],
                                    t = (function () {
                                        let e = 'undefined' == typeof WeakMap ? void 0 : new WeakMap(),
                                            t = [];
                                        return {
                                            set: (r, n) => {
                                                if (void 0 === e) return void t.push({ path: n, value: r });
                                                try {
                                                    e.set(r, n);
                                                } catch (e) {
                                                    t.push({ path: n, value: r });
                                                }
                                            },
                                            get: (r) => {
                                                let n = c(t, (e) => e.value === r);
                                                return void 0 !== e && void 0 === n ? e.get(r) : n ? n.path : void 0;
                                            },
                                        };
                                    })();
                                return (r, n) => {
                                    if ('function' == typeof n || 'Function' === a(n)) return s(n.name) ? n.name : '[Function]';
                                    if (n instanceof Error || 'Error' === a(n)) return { name: n.name, message: n.message, stack: n.stack };
                                    if (!o(n)) return n;
                                    if (
                                        ((e) => {
                                            try {
                                                let t = (function (e, t = window) {
                                                    return ('function' == typeof t.getComputedStyle ? t.getComputedStyle(e, null) : e.currentStyle) || {};
                                                })(e);
                                                return 'display' in t;
                                            } catch (e) {
                                                return !1;
                                            }
                                        })(n)
                                    ) {
                                        var i;
                                        return (i = n).id ? i.id : i.className ? i.className : 'HTML Element';
                                    }
                                    let l = t.get(n);
                                    if (s(l) && l.length > 0) return `[Circular ${l}]`;
                                    for (; e.length > 0 && e[e.length - 1].value[r] !== n;) e.pop();
                                    let c = (e.length > 0 ? e[e.length - 1].path : '') + (r ? `/${r}` : '~');
                                    return (e.push({ path: c, value: n }), t.set(n, c), n);
                                };
                            })(),
                        )),
                        (this.toJSON = () => ({ originalError: this.originalError, message: this.message, code: this.code, details: this.details, stack: p })));
                }
            }
        },
        55555: (e, t, r) => {
            'use strict';
            r.d(t, { default: () => i.a });
            var n = r(11008),
                i = r.n(n);
        },
        58255: (e, t, r) => {
            'use strict';
            ((t.ZP = function (e, t) {
                let {
                        pageStyle: r = i.PageStyles.Fullscreen,
                        pagePlacement: a = i.PagePlacements.Fullscreen,
                        skeletonId: s = '',
                        mainObjectType: o = i.DomainObjectType.NonApplicable,
                        mainObjectId: l = '',
                        tabId: c = '',
                        tabPos: u = 0,
                        isTabSelectedByDefault: d = !1,
                        entityPosX: h = 1,
                        entityPosY: f = 1,
                        objectsCount: p = 0,
                        displayReasonId: m = '',
                        filterKey: g = '',
                        filterValue: v = '',
                        filterPos: y = 0,
                        loadedViewUuid: b = '',
                    } = t,
                    S = (0, n.makeMetaParams)(3),
                    w = {
                        ...t,
                        pageStyle: r,
                        pagePlacement: a,
                        skeletonId: s,
                        mainObjectType: o,
                        mainObjectId: l,
                        tabId: c,
                        tabPos: u,
                        isTabSelectedByDefault: d,
                        entityPosX: h,
                        entityPosY: f,
                        objectsCount: p,
                        displayReasonId: m,
                        filterKey: g,
                        filterValue: v,
                        filterPos: y,
                        loadedViewUuid: b,
                        _meta: S,
                    };
                e.trackEvent('LandingBlock.Loaded', w);
            }),
                (t.sy = function (e, t) {
                    let {
                            pageStyle: r = i.PageStyles.Fullscreen,
                            pagePlacement: a = i.PagePlacements.Fullscreen,
                            skeletonId: s = '',
                            mainObjectType: o = i.DomainObjectType.NonApplicable,
                            mainObjectId: l = '',
                            objectPosX: c = 0,
                            objectPosY: u = 0,
                            tabId: d = '',
                            tabPos: h = 0,
                            isTabSelectedByDefault: f = !1,
                            entityPosX: p = 1,
                            entityPosY: m = 1,
                            objectsCount: g = 0,
                            displayReasonId: v = '',
                            filterKey: y = '',
                            filterValue: b = '',
                            filterPos: S = 0,
                            loadedViewUuid: w = '',
                        } = t,
                        E = (0, n.makeMetaParams)(3),
                        k = {
                            ...t,
                            pageStyle: r,
                            pagePlacement: a,
                            skeletonId: s,
                            mainObjectType: o,
                            mainObjectId: l,
                            objectPosX: c,
                            objectPosY: u,
                            tabId: d,
                            tabPos: h,
                            isTabSelectedByDefault: f,
                            entityPosX: p,
                            entityPosY: m,
                            objectsCount: g,
                            displayReasonId: v,
                            filterKey: y,
                            filterValue: b,
                            filterPos: S,
                            loadedViewUuid: w,
                            _meta: E,
                        };
                    e.trackEvent('LandingBlock.Showed', k);
                }),
                (t.SB = function (e, t) {
                    let {
                            pageStyle: r = i.PageStyles.Fullscreen,
                            pagePlacement: a = i.PagePlacements.Fullscreen,
                            skeletonId: s = '',
                            mainObjectType: o = i.DomainObjectType.NonApplicable,
                            mainObjectId: l = '',
                            objectPosX: c = 0,
                            objectPosY: u = 0,
                            tabId: d = '',
                            tabPos: h = 0,
                            isTabSelectedByDefault: f = !1,
                            entityPosX: p = 1,
                            entityPosY: m = 1,
                            objectsCount: g = 0,
                            displayReasonId: v = '',
                            filterKey: y = '',
                            filterValue: b = '',
                            filterPos: S = 0,
                            loadedViewUuid: w = '',
                        } = t,
                        E = (0, n.makeMetaParams)(3),
                        k = {
                            ...t,
                            pageStyle: r,
                            pagePlacement: a,
                            skeletonId: s,
                            mainObjectType: o,
                            mainObjectId: l,
                            objectPosX: c,
                            objectPosY: u,
                            tabId: d,
                            tabPos: h,
                            isTabSelectedByDefault: f,
                            entityPosX: p,
                            entityPosY: m,
                            objectsCount: g,
                            displayReasonId: v,
                            filterKey: y,
                            filterValue: b,
                            filterPos: S,
                            loadedViewUuid: w,
                            _meta: E,
                        };
                    e.trackEvent('LandingBlock.Hidden', k);
                }),
                (t.QS = function (e, t) {
                    let {
                            objectPosX: r = 0,
                            objectPosY: a = 0,
                            skeletonId: s = '',
                            mainObjectType: o = i.DomainObjectType.NonApplicable,
                            mainObjectId: l = '',
                            tabId: c = '',
                            tabPos: u = 0,
                            isTabSelectedByDefault: d = !1,
                            entityPosX: h = 1,
                            entityPosY: f = 1,
                            objectsCount: p = 0,
                            displayReasonId: m = '',
                            filterKey: g = '',
                            filterValue: v = '',
                            filterPos: y = 0,
                            deepLink: b = '',
                        } = t,
                        S = (0, n.makeMetaParams)(1),
                        w = {
                            ...t,
                            objectPosX: r,
                            objectPosY: a,
                            skeletonId: s,
                            mainObjectType: o,
                            mainObjectId: l,
                            tabId: c,
                            tabPos: u,
                            isTabSelectedByDefault: d,
                            entityPosX: h,
                            entityPosY: f,
                            objectsCount: p,
                            displayReasonId: m,
                            filterKey: g,
                            filterValue: v,
                            filterPos: y,
                            deepLink: b,
                            _meta: S,
                        };
                    e.trackEvent('LandingBlock.Navigated', w);
                }),
                (t.b3 = function (e, t) {
                    let {
                            pageStyle: r = i.PageStyles.Fullscreen,
                            pagePlacement: a = i.PagePlacements.Fullscreen,
                            skeletonId: s = '',
                            mainObjectType: o = i.DomainObjectType.NonApplicable,
                            mainObjectId: l = '',
                            objectPosX: c = 0,
                            objectPosY: u = 0,
                            tabId: d = '',
                            tabPos: h = 0,
                            isTabSelectedByDefault: f = !1,
                            entityPosX: p = 1,
                            entityPosY: m = 1,
                            objectsCount: g = 0,
                            displayReasonId: v = '',
                            filterKey: y = '',
                            filterValue: b = '',
                            filterPos: S = 0,
                            loadedViewUuid: w = '',
                            deepLink: E = '',
                        } = t,
                        k = (0, n.makeMetaParams)(3),
                        P = {
                            ...t,
                            pageStyle: r,
                            pagePlacement: a,
                            skeletonId: s,
                            mainObjectType: o,
                            mainObjectId: l,
                            objectPosX: c,
                            objectPosY: u,
                            tabId: d,
                            tabPos: h,
                            isTabSelectedByDefault: f,
                            entityPosX: p,
                            entityPosY: m,
                            objectsCount: g,
                            displayReasonId: v,
                            filterKey: y,
                            filterValue: b,
                            filterPos: S,
                            loadedViewUuid: w,
                            deepLink: E,
                            _meta: k,
                        };
                    e.trackEvent('LandingBlock.Navigated', P);
                }),
                (t.er = function (e, t) {
                    let {
                            objectPosX: r = 0,
                            objectPosY: a = 0,
                            skeletonId: s = '',
                            mainObjectType: o = i.DomainObjectType.NonApplicable,
                            mainObjectId: l = '',
                            tabId: c = '',
                            tabPos: u = 0,
                            isTabSelectedByDefault: d = !1,
                            entityPosX: h = 1,
                            entityPosY: f = 1,
                            objectsCount: p = 0,
                            displayReasonId: m = '',
                            filterKey: g = '',
                            filterValue: v = '',
                            filterPos: y = 0,
                        } = t,
                        b = (0, n.makeMetaParams)(1),
                        S = {
                            ...t,
                            objectPosX: r,
                            objectPosY: a,
                            skeletonId: s,
                            mainObjectType: o,
                            mainObjectId: l,
                            tabId: c,
                            tabPos: u,
                            isTabSelectedByDefault: d,
                            entityPosX: h,
                            entityPosY: f,
                            objectsCount: p,
                            displayReasonId: m,
                            filterKey: g,
                            filterValue: v,
                            filterPos: y,
                            _meta: b,
                        };
                    e.trackEvent('LandingBlock.Started', S);
                }),
                (t.h_ = function (e, t) {
                    let {
                            objectPosX: r = 0,
                            objectPosY: a = 0,
                            skeletonId: s = '',
                            mainObjectType: o = i.DomainObjectType.NonApplicable,
                            mainObjectId: l = '',
                            tabId: c = '',
                            tabPos: u = 0,
                            isTabSelectedByDefault: d = !1,
                            entityPosX: h = 1,
                            entityPosY: f = 1,
                            objectsCount: p = 0,
                            displayReasonId: m = '',
                            filterKey: g = '',
                            filterValue: v = '',
                            filterPos: y = 0,
                        } = t,
                        b = (0, n.makeMetaParams)(1),
                        S = {
                            ...t,
                            objectPosX: r,
                            objectPosY: a,
                            skeletonId: s,
                            mainObjectType: o,
                            mainObjectId: l,
                            tabId: c,
                            tabPos: u,
                            isTabSelectedByDefault: d,
                            entityPosX: h,
                            entityPosY: f,
                            objectsCount: p,
                            displayReasonId: m,
                            filterKey: g,
                            filterValue: v,
                            filterPos: y,
                            _meta: b,
                        };
                    e.trackEvent('LandingBlock.ActionPerformed', S);
                }),
                (t.eN = function (e, t) {
                    let {
                            pageStyle: r = i.PageStyles.Fullscreen,
                            pagePlacement: a = i.PagePlacements.Fullscreen,
                            skeletonId: s = '',
                            mainObjectType: o = i.DomainObjectType.NonApplicable,
                            mainObjectId: l = '',
                            objectPosX: c = 0,
                            objectPosY: u = 0,
                            tabId: d = '',
                            tabPos: h = 0,
                            isTabSelectedByDefault: f = !1,
                            entityPosX: p = 1,
                            entityPosY: m = 1,
                            objectsCount: g = 0,
                            displayReasonId: v = '',
                            filterKey: y = '',
                            filterValue: b = '',
                            filterPos: S = 0,
                            loadedViewUuid: w = '',
                        } = t,
                        E = (0, n.makeMetaParams)(3),
                        k = {
                            ...t,
                            pageStyle: r,
                            pagePlacement: a,
                            skeletonId: s,
                            mainObjectType: o,
                            mainObjectId: l,
                            objectPosX: c,
                            objectPosY: u,
                            tabId: d,
                            tabPos: h,
                            isTabSelectedByDefault: f,
                            entityPosX: p,
                            entityPosY: m,
                            objectsCount: g,
                            displayReasonId: v,
                            filterKey: y,
                            filterValue: b,
                            filterPos: S,
                            loadedViewUuid: w,
                            _meta: E,
                        };
                    e.trackEvent('LandingBlock.ActionPerformed', k);
                }));
            let n = r(8198),
                i = r(97234);
        },
        59724: (e, t, r) => {
            'use strict';
            r.d(t, { a: () => d });
            var n = r(88800),
                i = r(53548),
                a = r(8383),
                s = r(24709),
                o = r(88966);
            let l = new WeakMap();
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
                    let r =
                        l.get(t) ??
                        (() => {
                            let e = [],
                                t = !1,
                                r = () => {
                                    for (; e.length > 0;) e.shift()?.();
                                },
                                n = () => {
                                    t ||
                                        ((t = !0),
                                        queueMicrotask(() => {
                                            try {
                                                r();
                                            } finally {
                                                ((t = !1), e.length > 0 && n());
                                            }
                                        }));
                                };
                            return {
                                open: (e) => {
                                    (r(), e());
                                },
                                defer: (t) => {
                                    (e.push(t), n());
                                },
                            };
                        })();
                    (l.set(t, r), (this.queue = r));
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
            var u = r(97234);
            let d = (0, s.B)(
                { kind: 'provider', requiredProps: ['pageId'], pendingProps: ['mainObjectType', 'mainObjectId'], scope: 'screen' },
                ({ children: e, ...t }) => {
                    let r = (0, o.N)(),
                        s = ((e) =>
                            (!Object.hasOwn(e, 'mainObjectType') || void 0 !== e.mainObjectType) &&
                            ('string' == typeof e.mainObjectId ||
                                (!Object.hasOwn(e, 'mainObjectId') && (!Object.hasOwn(e, 'mainObjectType') || e.mainObjectType === u.DomainObjectType.NonApplicable))))(
                            t,
                        ),
                        [l, d] = (0, i.useState)(() => {
                            let e = new c(r.createScreenSession().screenViewUuid, r);
                            return { client: r, input: t, isReady: s, scope: s ? r.createScreenScope(t, e) : null, session: e };
                        });
                    if (l.client !== r || l.input.pageId !== t.pageId || l.input.skeletonId !== t.skeletonId) {
                        let i = new c(r.createScreenSession().screenViewUuid, r),
                            o = { client: r, input: t, isReady: s, scope: s ? r.createScreenScope(t, i) : null, session: i };
                        return (d(o), (0, n.jsx)(a.k, { value: o, children: e }));
                    }
                    if (
                        l.isReady !== s ||
                        l.input.mainObjectType !== t.mainObjectType ||
                        l.input.mainObjectId !== t.mainObjectId ||
                        l.input.displayReasonId !== t.displayReasonId ||
                        l.input.pageIdForFrom !== t.pageIdForFrom ||
                        l.input.pagePlacement !== t.pagePlacement ||
                        l.input.pageStyle !== t.pageStyle
                    ) {
                        let i = { ...l, input: t, isReady: s, scope: s ? r.createScreenScope(t, l.session) : null };
                        return (d(i), (0, n.jsx)(a.k, { value: i, children: e }));
                    }
                    return (0, n.jsx)(a.k, { value: l, children: e });
                },
            );
        },
        66219: (e) => {
            'use strict';
            e.exports = function e(t, r) {
                if (t === r) return !0;
                if (t && r && 'object' == typeof t && 'object' == typeof r) {
                    if (t.constructor !== r.constructor) return !1;
                    if (Array.isArray(t)) {
                        if ((n = t.length) != r.length) return !1;
                        for (i = n; 0 != i--;) if (!e(t[i], r[i])) return !1;
                        return !0;
                    }
                    if (t.constructor === RegExp) return t.source === r.source && t.flags === r.flags;
                    if (t.valueOf !== Object.prototype.valueOf) return t.valueOf() === r.valueOf();
                    if (t.toString !== Object.prototype.toString) return t.toString() === r.toString();
                    if ((n = (a = Object.keys(t)).length) !== Object.keys(r).length) return !1;
                    for (i = n; 0 != i--;) if (!Object.prototype.hasOwnProperty.call(r, a[i])) return !1;
                    for (i = n; 0 != i--;) {
                        var n,
                            i,
                            a,
                            s = a[i];
                        if (!e(t[s], r[s])) return !1;
                    }
                    return !0;
                }
                return t != t && r != r;
            };
        },
        67531: (e, t, r) => {
            'use strict';
            (r.r(t), r.d(t, { Dialog: () => n.l }));
            var n = r(28617);
        },
        68326: (e, t, r) => {
            'use strict';
            function n(e) {
                let { moduleIds: t } = e;
                return null;
            }
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                Object.defineProperty(t, 'PreloadChunks', {
                    enumerable: !0,
                    get: function () {
                        return n;
                    },
                }),
                r(88800),
                r(53405),
                r(96669),
                r(86900));
        },
        69658: (e, t, r) => {
            'use strict';
            (r.r(t), r.d(t, { User: () => p, UserBase: () => h }));
            var n = r(53548),
                i = r(45002),
                a = r(45954),
                s = r(88092),
                o = function (e, t, r) {
                    return (void 0 === t && (t = '0/0-0'), 'prod_yateam' === e)
                        ? 'https://center.yandex-team.ru/api/v1/user/' + ('0/0-0' === t ? '404' : t) + '/avatar/' + (r ? '85' : '42') + '.jpg'
                        : ('test' !== e ? 'https://avatars.mds.yandex.net' : 'https://avatars.mdst.yandex.net') +
                              '/get-yapic/' +
                              t +
                              '/' +
                              (r ? 'islands-retina-middle' : 'islands-middle');
                };
            r(4847);
            var l = (0, i.cn)('UserID', 'Avatar'),
                c = function (e) {
                    var t,
                        r,
                        i,
                        a,
                        c = e.env,
                        u = e.avatarId,
                        d = e.plus,
                        h = e.child,
                        f = e.colorScheme,
                        p = e.className,
                        m = (0, s.__read)((0, n.useState)(!1), 2),
                        g = m[0],
                        v = m[1],
                        y =
                            ((r = (t = { avatarId: u, env: c }).env),
                            (i = t.avatarId),
                            {
                                src: (a = (0, n.useMemo)(
                                    function () {
                                        return o(r, i, !1);
                                    },
                                    [r, i],
                                )),
                                srcSet:
                                    a +
                                    ' 1x, ' +
                                    (0, n.useMemo)(
                                        function () {
                                            return o(r, i, !0);
                                        },
                                        [r, i],
                                    ) +
                                    ' 2x',
                            }),
                        b = y.src,
                        S = y.srcSet,
                        w = (0, n.useRef)(null);
                    return (
                        (0, n.useEffect)(
                            function () {
                                var e = w.current;
                                window && h && e && v(e.getBoundingClientRect().width <= 36);
                            },
                            [h, w],
                        ),
                        n.createElement(
                            'div',
                            { className: l({ child: h, plus: d, small: g, dark: 'dark' === f }, [p]), ref: w },
                            n.createElement('img', { src: b, className: 'UserID-Avatar-Image', srcSet: S }),
                            h &&
                                n.createElement(
                                    'svg',
                                    { className: 'UserID-Avatar-ChildStroke', xmlns: 'http://www.w3.org/2000/svg', viewBox: '0 0 300 300' },
                                    n.createElement('path', {
                                        fillRule: 'evenodd',
                                        clipRule: 'evenodd',
                                        d: 'M165.9 37.9822L166.068 38.0049C166.221 38.0257 166.442 38.0562 166.726 38.0968C167.295 38.1778 168.118 38.2987 169.162 38.4618C171.249 38.7878 174.224 39.283 177.813 39.9651C184.975 41.3261 194.666 43.4461 204.678 46.4778C214.632 49.492 225.211 53.4982 233.986 58.7338C242.568 63.8543 250.611 70.8545 253.512 80.3646C262.231 108.946 272.638 153.705 267.746 188.864C263.821 217.084 243.295 239.946 214.374 255.633C185.337 271.383 152.717 277.077 132.993 274.341C113.268 271.605 83.4377 257.247 59.8001 234.191C36.2561 211.225 22.7482 183.642 26.674 155.422C33.0239 109.778 55.8032 71.8059 70.7041 51.2431C76.2121 43.6422 85.9125 39.8089 95.3615 37.7283C105.121 35.5793 116.278 34.95 126.593 35.003C136.965 35.0564 146.789 35.8036 153.998 36.5322C157.61 36.8972 160.584 37.2595 162.664 37.5319C163.704 37.6681 164.522 37.782 165.085 37.8627C165.367 37.903 165.585 37.9351 165.736 37.9575L165.9 37.9822ZM210.975 249.385C238.745 234.322 257.19 213.071 260.694 187.886C265.355 154.381 255.388 110.913 246.701 82.4364C238.203 54.5778 164.895 45.0216 164.895 45.0216C164.895 45.0216 92.1316 33.8026 76.4727 55.4113C61.8934 75.5303 39.8488 112.394 33.7267 156.401C30.2229 181.586 42.1687 207.053 64.7756 229.104C87.5594 251.328 116.05 264.812 133.973 267.298C151.895 269.784 182.987 264.566 210.975 249.385Z',
                                    }),
                                ),
                        )
                    );
                };
            ((c.displayName = 'UserIDAvatar'), r(73616));
            var u = function (e) {
                var t = e.children,
                    r = e.fetchMail,
                    i = e.tld,
                    a = e.showCounter,
                    o = e.counterVariant,
                    l = void 0 === o ? 'number' : o,
                    c = e.colorScheme,
                    u = (0, s.__read)((0, n.useState)(0), 2),
                    d = u[0],
                    h = u[1];
                (0, n.useEffect)(
                    function () {
                        r &&
                            a &&
                            fetch('https://mail.yandex.' + i + '/api/v2/userid/counters?silent', { credentials: 'include' })
                                .then(function (e) {
                                    return e.json();
                                })
                                .then(function (e) {
                                    return h(e.counters.unread);
                                })
                                .catch(function (e) {});
                    },
                    [i, r, a],
                );
                var f = r && d > 0 ? Math.min(d, 99) : void 0,
                    p = !!(r && f && d > f),
                    m = f && a ? '' + f + (p ? '+' : '') : null,
                    g = r || a,
                    v = ['UserID-Badge-Dot', 'UserID-Badge-Dot_colorScheme_' + c, 'UserID-Badge-Dot_variant_' + l].join(' ');
                return n.createElement('div', { className: 'UserID-Badge' }, t, g && n.createElement('div', { className: v }, 'number' === l && m));
            };
            ((u.displayName = 'UserIDBadge'), r(1571));
            var d = (0, i.cn)('UserID', 'Wrapper'),
                h = (0, n.forwardRef)(function (e, t) {
                    var r = e.tld,
                        i = e.tabIndex,
                        s = e.children,
                        o = e.env,
                        l = e.colorScheme,
                        h = e.userData,
                        f = e.onClick,
                        p = e.onPointerEnter,
                        m = e.className,
                        g = e.fetchMail,
                        v = e.showCounter,
                        y = e.counterVariant,
                        b = e.visible,
                        S = e.ariaLabel,
                        w = e.avatarSize,
                        E = e.platform,
                        k = e.beforeAvatar,
                        P = e.afterAvatar,
                        T = h || {},
                        I = T.child,
                        C = T.plus,
                        x = T.avatarId,
                        O = (0, n.useRef)(null);
                    return (
                        (0, a.N)(O, t),
                        n.createElement(
                            'div',
                            { className: d({ child: I, plus: C, default: !C }, [m]), style: null !== w ? { '--user-id-size': (w || 42) + 'px' } : void 0 },
                            n.createElement(
                                'button',
                                {
                                    'aria-expanded': b,
                                    'aria-haspopup': !0,
                                    'aria-label': S || 'Ваш профиль',
                                    className: 'UserID-Account',
                                    ref: O,
                                    role: 'button',
                                    tabIndex: void 0 === i ? 0 : i,
                                    onClick: f,
                                    onPointerEnter: p,
                                },
                                k,
                                n.createElement(
                                    u,
                                    {
                                        fetchMail: g && 'test' !== o,
                                        counterVariant: y,
                                        tld: void 0 === r ? 'ru' : r,
                                        colorScheme: l,
                                        showCounter: 'touch' !== E && (g || !0 === v),
                                    },
                                    n.createElement(c, { env: o, avatarId: x, plus: C, child: I, colorScheme: l }),
                                ),
                                P,
                            ),
                            s,
                        )
                    );
                });
            h.displayName = 'UserBase';
            var f = r(28617),
                p = (0, r(85720).B)(h, f.l);
        },
        70009: () => {},
        70936: (e, t, r) => {
            'use strict';
            r.d(t, { d: () => o });
            class n {
                kind;
                name;
                value;
                labels;
                buckets;
                constructor(e, { name: t, value: r, labels: n, buckets: i }) {
                    ((this.kind = e), (this.name = t), (this.value = r), (this.labels = n), (this.buckets = i));
                }
            }
            class i extends n {
                constructor(e) {
                    super('bytes', e);
                }
            }
            class a extends n {
                constructor(e) {
                    super('millis', e);
                }
            }
            class s extends n {
                constructor(e) {
                    super('quantity', e);
                }
            }
            let o = { Millis: a, Bytes: i, Quantity: s };
        },
        72347: (e) => {
            'use strict';
            e.exports =
                Object.setPrototypeOf ||
                ({ __proto__: [] } instanceof Array
                    ? function (e, t) {
                          return ((e.__proto__ = t), e);
                      }
                    : function (e, t) {
                          for (var r in t) Object.prototype.hasOwnProperty.call(e, r) || (e[r] = t[r]);
                          return e;
                      });
        },
        72917: (e, t, r) => {
            'use strict';
            (r.r(t), r.d(t, { useIsomorphicLayoutEffect: () => n.E }));
            var n = r(6260);
        },
        73616: () => {},
        73841: (e, t) => {
            'use strict';
            t.cn = (function (e) {
                function t(t, i, a, s) {
                    var o = i ? r + t + e.e + i : r + t,
                        l = o;
                    if (a) {
                        var c = ' ' + l + e.m;
                        for (var u in a)
                            if (a.hasOwnProperty(u)) {
                                var d = a[u];
                                !0 === d ? (l += c + u) : d && (l += c + u + n + d);
                            }
                    }
                    if (void 0 !== s)
                        for (var h = 0, f = s.length; h < f; h++) {
                            var p = s[h];
                            if (p && 'string' == typeof p.valueOf())
                                for (var m = p.valueOf().split(' '), g = 0; g < m.length; g++) {
                                    var v = m[g];
                                    v !== o && (l += ' ' + v);
                                }
                        }
                    return l;
                }
                var r = e.n || '',
                    n = e.v || e.m;
                return function (e, r) {
                    return function (n, i, a) {
                        return 'string' == typeof n ? (Array.isArray(i) ? t(e, n, void 0, i) : t(e, n, i, a)) : t(e, r, n, i);
                    };
                };
            })({ e: '-', m: '_' });
        },
        78025: (e, t) => {
            'use strict';
            Object.defineProperty(t, '__esModule', { value: !0 });
        },
        82028: (e, t, r) => {
            'use strict';
            r.d(t, { v: () => T });
            var n = r(88800),
                i = r(53548),
                a = r(54020),
                s = r(58255),
                o = r(97234);
            let l = (e) => 'string' == typeof e && !!e.trim(),
                c = (e) => (l(e.viewUuid) ? [] : ['event.viewUuid']);
            class u {
                client;
                snapshot;
                constructor(e, t) {
                    ((this.client = e), (this.snapshot = t));
                }
                loaded(e) {
                    let t = [...(Number.isInteger(e.objectsCount) && e.objectsCount >= 0 ? [] : ['event.objectsCount']), ...(l(e.viewUuid) ? [] : ['event.viewUuid'])];
                    if (!this.client.validateScopes('LandingBlock.Loaded', this.snapshot, ['screen', 'block'], t)) return !1;
                    let r = {
                            ...this.screenParams,
                            ...this.tabParams,
                            ...this.filterParams,
                            ...this.blockParams,
                            hash: '',
                            objectsCount: e.objectsCount,
                            viewUuid: e.viewUuid,
                        },
                        n = !1;
                    return (
                        (0, s.ZP)(
                            {
                                trackEvent: (e, t) => {
                                    n = this.client.trackEvent(e, t);
                                },
                            },
                            r,
                        ),
                        n
                    );
                }
                showed(e) {
                    if (!this.client.validateScopes('LandingBlock.Showed', this.snapshot, ['screen', 'block', 'object'], c(e))) return;
                    let t = this.objectParams;
                    if (!t) return;
                    let r = { ...this.screenParams, ...this.tabParams, ...this.filterParams, ...this.blockParams, ...t, hash: '', viewUuid: e.viewUuid };
                    (0, s.sy)(this.client, r);
                }
                hidden(e) {
                    if (!this.client.validateScopes('LandingBlock.Hidden', this.snapshot, ['screen', 'block', 'object'], c(e))) return;
                    let t = this.objectParams;
                    if (!t) return;
                    let r = { ...this.screenParams, ...this.tabParams, ...this.filterParams, ...this.blockParams, ...t, hash: '', viewUuid: e.viewUuid };
                    (0, s.SB)(this.client, r);
                }
                navigated(e) {
                    if (!this.client.validateScopes('LandingBlock.Navigated', this.snapshot, ['screen', 'block', 'object'], c(e))) return;
                    let t = this.objectParams;
                    if (!t) return;
                    let r = {
                        ...this.screenParams,
                        ...this.tabParams,
                        ...this.filterParams,
                        ...this.blockParams,
                        ...t,
                        objectType: e.objectType ?? t.objectType,
                        deepLink: e.deepLink,
                        from: e.from,
                        hash: '',
                        to: e.to,
                        viewUuid: e.viewUuid,
                    };
                    (0, s.b3)(this.client, r);
                }
                actionPerformed(e) {
                    if (!this.client.validateScopes('LandingBlock.ActionPerformed', this.snapshot, ['screen', 'block', 'object'], c(e))) return;
                    let t = this.objectParams;
                    if (!t) return;
                    let r = {
                        ...this.screenParams,
                        ...this.tabParams,
                        ...this.filterParams,
                        ...this.blockParams,
                        ...t,
                        actionType: e.actionType,
                        hash: '',
                        userInteractionType: e.userInteractionType,
                        viewUuid: e.viewUuid,
                    };
                    (0, s.eN)(this.client, r);
                }
                started() {
                    let e = this.landingBlockPageId;
                    if (!this.client.validateScopes('LandingBlock.Started', this.snapshot, ['screen', 'block', 'object'], e ? [] : ['screen.pageId'])) return;
                    let t = this.objectParams;
                    if (!t || !e) return;
                    let r = {
                        ...this.tabParams,
                        ...this.filterParams,
                        ...this.blockParams,
                        ...t,
                        hash: '',
                        mainObjectId: this.snapshot.screen.mainObjectId,
                        mainObjectType: this.snapshot.screen.mainObjectType,
                        pageId: e,
                        skeletonId: this.snapshot.screen.skeletonId,
                    };
                    (0, s.er)(this.client, r);
                }
                get screenParams() {
                    let { screen: e } = this.snapshot;
                    return {
                        displayReasonId: e.displayReasonId,
                        mainObjectId: e.mainObjectId,
                        mainObjectType: e.mainObjectType,
                        pageId: e.pageId,
                        pagePlacement: e.pagePlacement,
                        pageStyle: e.pageStyle,
                        screenViewUuid: e.screenViewUuid,
                        skeletonId: e.skeletonId,
                    };
                }
                get tabParams() {
                    return this.snapshot.tab ? { ...this.snapshot.tab } : { tabId: '', tabPos: 0, isTabSelectedByDefault: !1 };
                }
                get filterParams() {
                    return this.snapshot.filter ? { ...this.snapshot.filter } : {};
                }
                get blockParams() {
                    let { block: e } = this.snapshot;
                    return { entityId: e.blockId, entityPosX: e.blockPosX, entityPosY: e.blockPosY, entityType: e.blockType, objectsCount: e.objectsCount };
                }
                get objectParams() {
                    let e = this.snapshot.object;
                    return e && 'string' == typeof e.objectId ? { ...e, objectId: e.objectId } : null;
                }
                get landingBlockPageId() {
                    let { pageId: e } = this.snapshot.screen;
                    return l(e) ? (Object.values(o.LandingBlockPageID).find((t) => t.toString() === e) ?? null) : null;
                }
            }
            class d {
                createUuid;
                visible = !1;
                viewUuid = null;
                constructor(e) {
                    this.createUuid = e;
                }
                get activeViewUuid() {
                    return this.viewUuid;
                }
                get isVisible() {
                    return this.visible;
                }
                start() {
                    return ((this.viewUuid ??= this.createUuid()), this.viewUuid);
                }
                close() {
                    let e = this.viewUuid;
                    return ((this.visible = !1), (this.viewUuid = null), e);
                }
                show() {
                    return this.visible ? null : ((this.visible = !0), this.start());
                }
                hide() {
                    return this.visible ? this.close() : null;
                }
            }
            class h {
                screenViewUuid;
                constructor(e) {
                    this.screenViewUuid = e();
                }
            }
            class f {
                transport;
                batching;
                onDiagnostic;
                abortController = new AbortController();
                events = [];
                disposed = !1;
                flushPromise = null;
                timer = null;
                constructor(e, t, r) {
                    if (((this.transport = e), (this.batching = t), (this.onDiagnostic = r), !Number.isInteger(t.maxBatchSize) || t.maxBatchSize <= 0))
                        throw RangeError('EvGen maxBatchSize must be a positive integer');
                    if (!Number.isFinite(t.delayMs) || t.delayMs < 0) throw RangeError('EvGen delayMs must be a non-negative finite number');
                }
                enqueue(e) {
                    return this.disposed
                        ? (this.onDiagnostic({ eventId: e.event, kind: 'disposed', message: 'EvGen client is disposed', missingFields: [], scopePath: ['client'] }), !1)
                        : ((this.events.push(e), this.events.length >= this.batching.maxBatchSize) ? this.startFlush() : this.schedule(), !0);
                }
                async flush() {
                    if (this.flushPromise) return void (await this.flushPromise);
                    (this.clearTimer(),
                        (this.flushPromise = this.drain().finally(() => {
                            ((this.flushPromise = null), !this.disposed && this.events.length > 0 && this.schedule());
                        })),
                        await this.flushPromise);
                }
                async dispose() {
                    if (this.disposed) return void (await this.flushPromise);
                    ((this.disposed = !0), this.clearTimer(), await this.flush(), this.abortController.abort());
                }
                drain = async () => {
                    if (0 === this.events.length) return;
                    let e = this.events.splice(0, this.batching.maxBatchSize);
                    try {
                        await this.transport.send(e, this.abortController.signal);
                    } catch {
                        (this.events.unshift(...e),
                            this.onDiagnostic({
                                eventId: 'evgen.transport',
                                kind: 'transport',
                                message: 'EvGen transport failed to send a batch',
                                missingFields: [],
                                scopePath: ['transport'],
                            }));
                        return;
                    }
                    await this.drain();
                };
                schedule() {
                    this.timer ||
                        this.disposed ||
                        (this.timer = setTimeout(() => {
                            ((this.timer = null), this.startFlush());
                        }, this.batching.delayMs));
                }
                startFlush() {
                    this.flush().catch(() => {
                        this.onDiagnostic({
                            eventId: 'evgen.queue',
                            kind: 'transport',
                            message: 'EvGen queue failed to flush',
                            missingFields: [],
                            scopePath: ['transport'],
                        });
                    });
                }
                clearTimer() {
                    this.timer && (clearTimeout(this.timer), (this.timer = null));
                }
            }
            class p extends Error {
                diagnostic;
                constructor(e) {
                    (super(e.message), (this.name = 'EvgenValidationError'), (this.diagnostic = e));
                }
            }
            let m = (e) => 'string' == typeof e && !!e.trim(),
                g = (e, t) => Number.isInteger(e) && e >= t,
                v = new Set([
                    'LandingBlock.ActionPerformed',
                    'LandingBlock.Hidden',
                    'LandingBlock.Loaded',
                    'LandingBlock.Navigated',
                    'LandingBlock.Showed',
                    'LandingBlock.Started',
                ]);
            class y {
                createUuid;
                enrichers;
                onDiagnostic;
                queue;
                validationMode;
                constructor(e) {
                    ((this.createUuid = e.createUuid),
                        (this.enrichers = e.enrichers ?? []),
                        (this.onDiagnostic = e.validation.onDiagnostic ?? (() => void 0)),
                        (this.validationMode = e.validation.mode),
                        (this.queue = new f(e.transport, e.batching, this.onDiagnostic)));
                }
                trackEvent = (e, t) => {
                    let r = { event: e, parameters: t };
                    return (
                        this.enrichers.forEach((e) => {
                            r = { ...r, parameters: { ...r.parameters, ...e(r) } };
                        }),
                        !!this.validateTransportEvent(r) && this.queue.enqueue(r)
                    );
                };
                createScreenSession() {
                    return new h(this.createUuid);
                }
                createScreenScope(e, t) {
                    return { ...e, screenViewUuid: t.screenViewUuid };
                }
                createBlockViewSession() {
                    return new d(this.createUuid);
                }
                createBlockReporter(e) {
                    return new u(this, e);
                }
                validateScopes(e, t, r, n = []) {
                    if (r.includes('object') && t.object && void 0 === t.object.objectId) return !1;
                    if ('off' === this.validationMode) return !0;
                    let i = [
                        ...((e, t) => {
                            let r = [],
                                { screen: n } = e;
                            return (
                                m(n.pageId) || r.push('screen.pageId'),
                                m(n.screenViewUuid) || r.push('screen.screenViewUuid'),
                                n.pageId !== o.AppScreen.DynamicScreen || m(n.skeletonId) || r.push('screen.skeletonId'),
                                ((void 0 !== n.mainObjectId && 'string' != typeof n.mainObjectId) ||
                                    (void 0 !== n.mainObjectType && n.mainObjectType !== o.DomainObjectType.NonApplicable && 'string' != typeof n.mainObjectId) ||
                                    (void 0 === n.mainObjectType && void 0 !== n.mainObjectId)) &&
                                    r.push('screen.mainObjectType', 'screen.mainObjectId'),
                                t.includes('tab') && !e.tab && r.push('tab'),
                                e.tab && ('string' != typeof e.tab.tabId && r.push('tab.tabId'), g(e.tab.tabPos, -1) || r.push('tab.tabPos')),
                                t.includes('filter') && !e.filter && r.push('filter'),
                                e.filter &&
                                    (m(e.filter.filterKey) || r.push('filter.filterKey'),
                                    m(e.filter.filterValue) || r.push('filter.filterValue'),
                                    g(e.filter.filterPos, 1) || r.push('filter.filterPos')),
                                'string' != typeof e.block.blockId && r.push('block.blockId'),
                                'string' != typeof e.block.blockType && r.push('block.blockType'),
                                g(e.block.blockPosX, 0) || r.push('block.blockPosX'),
                                g(e.block.blockPosY, 0) || r.push('block.blockPosY'),
                                g(e.block.objectsCount, 0) || r.push('block.objectsCount'),
                                t.includes('object') && !e.object && r.push('object'),
                                t.includes('object') &&
                                    e.object &&
                                    (m(e.object.objectType) || r.push('object.objectType'),
                                    'string' != typeof e.object.objectId && r.push('object.objectId'),
                                    g(e.object.objectPosX, 0) || r.push('object.objectPosX'),
                                    g(e.object.objectPosY, 0) || r.push('object.objectPosY')),
                                r
                            );
                        })(t, r),
                        ...n,
                    ];
                    return (
                        0 === i.length ||
                        this.handleValidationDiagnostic({
                            eventId: e,
                            kind: 'validation',
                            message: `EvGen event ${e} has invalid or missing scope fields`,
                            missingFields: [...new Set(i)],
                            scopePath: r,
                        })
                    );
                }
                async flush() {
                    await this.queue.flush();
                }
                async dispose() {
                    await this.queue.dispose();
                }
                validateTransportEvent(e) {
                    if ('off' === this.validationMode || !v.has(e.event)) return !0;
                    let t = e.parameters.hash;
                    return (
                        !!('string' == typeof t && t.trim()) ||
                        this.handleValidationDiagnostic({
                            eventId: e.event,
                            kind: 'validation',
                            message: `EvGen event ${e.event} has no navigation hash after enrichment`,
                            missingFields: ['client.hash'],
                            scopePath: ['client'],
                        })
                    );
                }
                handleValidationDiagnostic(e) {
                    if ((this.onDiagnostic(e), 'throw' === this.validationMode)) throw new p(e);
                    return !1;
                }
            }
            var b = r(18117),
                S = r(48211);
            let w = ({ children: e, hash: t }) => {
                let r = (0, i.useRef)(void 0);
                return (void 0 === t && (r.current ??= (0, a.A)()), (0, n.jsx)(S.m, { value: t ?? r.current, children: e }));
            };
            var E = r(23480);
            let k = ({ children: e, client: t }) => (0, n.jsx)(E.I, { value: t, children: e }),
                P = ({ allowAnalyticsLogs: e, children: t, evgenUserParam: r, logger: s, metrika: o }) => {
                    let { hash: l } = (0, b.g)(),
                        c = (0, i.useRef)(e),
                        u = (0, i.useRef)(l),
                        d = (0, i.useRef)(r),
                        h = (0, i.useRef)(s),
                        f = (0, i.useRef)(o);
                    ((c.current = e), (u.current = l), (d.current = r), (h.current = s), (f.current = o));
                    let p = (0, i.useRef)(null),
                        m = (0, i.useRef)(null);
                    return (
                        (p.current ??= new y({
                            batching: { delayMs: 1e3, maxBatchSize: 21 },
                            createUuid: a.A,
                            enrichers: [() => ({ hash: u.current })],
                            transport: {
                                send: async (e) => {
                                    let t = e.map(({ event: e, parameters: t }) => (c.current && h.current.log(e, t), { [e]: t }));
                                    await f.current.count(t, d.current);
                                },
                            },
                            validation: {
                                mode: 'warn',
                                onDiagnostic: ({ eventId: e, kind: t, message: r, missingFields: n, scopePath: i }) => {
                                    c.current && h.current.log('EvGen SDK diagnostic', { eventId: e, kind: t, message: r, missingFields: n, scopePath: i });
                                },
                            },
                        })),
                        (0, i.useEffect)(() => {
                            m.current && (clearTimeout(m.current), (m.current = null));
                            let e = p.current;
                            return () => {
                                m.current = setTimeout(() => {
                                    ((m.current = null), e?.dispose().catch(() => void 0));
                                });
                            };
                        }, []),
                        (0, n.jsx)(k, { client: p.current, children: t })
                    );
                },
                T = ({ hash: e, ...t }) => (0, n.jsx)(w, { hash: e, children: (0, n.jsx)(P, { ...t }) });
        },
        83579: (e) => {
            function t() {}
            ((t.prototype = {
                on: function (e, t, r) {
                    var n = this.e || (this.e = {});
                    return ((n[e] || (n[e] = [])).push({ fn: t, ctx: r }), this);
                },
                once: function (e, t, r) {
                    var n = this;
                    function i() {
                        (n.off(e, i), t.apply(r, arguments));
                    }
                    return ((i._ = t), this.on(e, i, r));
                },
                emit: function (e) {
                    for (var t = [].slice.call(arguments, 1), r = ((this.e || (this.e = {}))[e] || []).slice(), n = 0, i = r.length; n < i; n++)
                        r[n].fn.apply(r[n].ctx, t);
                    return this;
                },
                off: function (e, t) {
                    var r = this.e || (this.e = {}),
                        n = r[e],
                        i = [];
                    if (n && t) for (var a = 0, s = n.length; a < s; a++) n[a].fn !== t && n[a].fn._ !== t && i.push(n[a]);
                    return (i.length ? (r[e] = i) : delete r[e], this);
                },
            }),
                (e.exports = t),
                (e.exports.TinyEmitter = t));
        },
        84256: (e, t, r) => {
            'use strict';
            Object.defineProperty(t, '__esModule', { value: !0 });
            var n = r(88092);
            (n.__exportStar(r(43738), t),
                n.__exportStar(r(67531), t),
                n.__exportStar(r(78025), t),
                n.__exportStar(r(69658), t),
                n.__exportStar(r(6782), t),
                n.__exportStar(r(97993), t));
        },
        85720: (e, t, r) => {
            'use strict';
            r.d(t, { B: () => o });
            var n = r(88092),
                i = r(53548),
                a = r(46671),
                s = r(45390);
            function o(e, t) {
                var r,
                    o = function (r) {
                        var o = r.onOpen,
                            l = r.onClose,
                            c = (0, n.__read)((0, i.useState)(!1), 2),
                            u = c[0],
                            d = c[1],
                            h = (0, i.useCallback)(
                                function () {
                                    (d(!0), null == o || o());
                                },
                                [d, o],
                            ),
                            f = (0, i.useCallback)(
                                function () {
                                    (d(!1), null == l || l());
                                },
                                [d, l],
                            ),
                            p = (0, s.w)((0, n.__assign)((0, n.__assign)({}, r), { visible: u, onOpen: h, onClose: f })),
                            m = p.avatarProps,
                            g = p.contentProps,
                            v = p.dialogProps;
                        return i.createElement(
                            e,
                            (0, n.__assign)({}, r, m),
                            r.children,
                            i.createElement(t, (0, n.__assign)({}, v, { onClose: f }), i.createElement(a.U, (0, n.__assign)({}, g))),
                        );
                    };
                return ((o.displayName = "'withUserID(" + (null != (r = e.displayName) ? r : e) + ")'"), o);
            }
        },
        88349: (e, t, r) => {
            'use strict';
            r.d(t, { f: () => n });
            let n = (e) => {
                let t = e?.split(':')[0];
                return (t?.includes('.') && t?.split('.').pop()) || '';
            };
        },
        88485: (e, t, r) => {
            'use strict';
            function n(e) {
                if (e && e.location) {
                    let { location: t } = e;
                    return 'function' == typeof t.toString ? t.toString() : t.href || '';
                }
                return '';
            }
            r.d(t, { K: () => n });
        },
        91954: (e, t, r) => {
            'use strict';
            let n;
            r.d(t, { yv: () => et, YT: () => eR, FM: () => c });
            var i,
                a,
                s,
                o,
                l,
                c = {};
            (r.r(c),
                r.d(c, { g: () => i, r: () => a }),
                (function (e) {
                    ((e.Start = 'Start'),
                        (e.Watched4Sec = '4SecWatched'),
                        (e.Watched10Sec = '10SecWatched'),
                        (e.Watched20Sec = '20SecWatched'),
                        (e.Heartbeat30Sec = '30SecHeartbeat'),
                        (e.End = 'End'));
                })(i || (i = {})),
                (function (e) {
                    ((e.PLAY = 'play'), (e.PAUSE = 'pause'), (e.BUFFERING = 'buffering'), (e.END = 'end'));
                })(a || (a = {})));
            var u = r(45028);
            function d(e) {
                return Math.floor(e / 30);
            }
            class h {
                params;
                previousWatchedTime = (0, u.fP)(0);
                constructor(e) {
                    this.params = e;
                }
                onWatchedTimeChange(e) {
                    let { previousWatchedTime: t } = this;
                    t !== e &&
                        (0 === t && e > 0
                            ? this.params.onEvent(i.Start)
                            : t < 4 && e >= 4
                              ? this.params.onEvent(i.Watched4Sec)
                              : t < 10 && e >= 10
                                ? this.params.onEvent(i.Watched10Sec)
                                : t < 20 && e >= 20
                                  ? this.params.onEvent(i.Watched20Sec)
                                  : d(t) < d(e) && this.params.onEvent(i.Heartbeat30Sec),
                        (this.previousWatchedTime = e));
                }
                onPlayingStateChange(e) {
                    e === a.END && this.params.onEvent(i.End);
                }
            }
            class f {
                lastSourceIndexWithFatal = null;
                extractSourceIndex(e) {
                    let t = e.split('?')[1];
                    if (t)
                        for (let e of t.split('&')) {
                            let [t, r] = e.split('=');
                            if ('source_index' === t) return r ? Number(r) : null;
                        }
                    return null;
                }
                checkIsFatal(e, t) {
                    if (!e || !t) return e;
                    let r = this.extractSourceIndex(t);
                    return null === r ? e : (null === this.lastSourceIndexWithFatal || r > this.lastSourceIndexWithFatal) && ((this.lastSourceIndexWithFatal = r), !0);
                }
            }
            var p = r(66219);
            let m = (0, u.Wj)(1e4),
                g = (0, u.Wj)(1e3),
                v = (0, u.Wj)(5e3),
                y = (0, u.Wj)(3e4),
                b = {}.toString,
                S = /\[object (\w+)\]/,
                w = (e) => {
                    let t = b.call(e);
                    if (!t) return null;
                    let r = t.match(S);
                    if (!r) return null;
                    let n = r[1];
                    return n || null;
                };
            function E(e) {
                return 'function' == typeof e || 'Function' === w(e);
            }
            let k = Date && E(Date.now) ? () => Date.now() : () => new Date().getTime(),
                P = 'undefined' == typeof window ? void 0 : window.performance,
                T = P && E(P.now),
                I = P && P.timing && P.timing.navigationStart,
                C = P && P.timeOrigin ? P.timeOrigin : I ? P.timing.navigationStart : k(),
                x = 0,
                O = () => (0, u.Wj)(T ? P.now() : (x = Math.max(k() - C, x)));
            class j {
                onTick;
                onFlush;
                wasFirstFlush = !1;
                isDestroyed = !1;
                lastFlushTime;
                startTime;
                timer;
                constructor(e, t) {
                    ((this.onTick = e),
                        (this.onFlush = t),
                        (this.startTime = this.lastFlushTime = O()),
                        (this.timer = window.setTimeout(() => {
                            (this.onTick(), this.nextTick());
                        }, 0)));
                }
                next() {
                    this.isDestroyed || (window.clearTimeout(this.timer), this.handleFlush(), this.nextTick());
                }
                destroy() {
                    (window.clearTimeout(this.timer), (this.isDestroyed = !0));
                }
                nextTick() {
                    this.isDestroyed || (window.clearTimeout(this.timer), (this.timer = window.setTimeout(this.handleTimeout, this.getTimeout())));
                }
                handleTimeout = () => {
                    (this.onTick(), this.handleFlush(), this.nextTick());
                };
                handleFlush() {
                    this.needFlush() && (this.onFlush(), (this.lastFlushTime = this.wasFirstFlush ? O() : this.startTime), (this.wasFirstFlush = !0));
                }
                needFlush() {
                    let e = O();
                    return this.wasFirstFlush ? e - this.lastFlushTime >= y : e - this.startTime >= m;
                }
                getTimeout() {
                    return O() - this.startTime < m ? g : v;
                }
            }
            let L = (0, u.PY)((0, u.fP)(Math.abs(0))),
                M = {
                    remainingBufferedTime: (0, u.PY)((0, u.fP)(Math.abs(0))),
                    state: a.BUFFERING,
                    currentTime: L,
                    watchedTime: (0, u.PY)((0, u.fP)(Math.abs(0))),
                    duration: (0, u.PY)((0, u.fP)(0)),
                },
                _ = NaN;
            function D() {}
            (!(function (e) {
                ((e[(e.PLAYING = 1)] = 'PLAYING'), (e[(e.NOT_PLAYING = 2)] = 'NOT_PLAYING'));
            })(s || (s = {})),
                (function (e) {
                    ((e.preroll = 'preroll'), (e.midroll = 'midroll'), (e.postPauseroll = 'postPauseroll'), (e.postroll = 'postroll'), (e.inroll = 'inroll'));
                })(o || (o = {})));
            class B {
                props;
                prevState = void 0;
                states = [];
                timer;
                destroyHandlers = [];
                constructor(e) {
                    ((this.props = e),
                        (this.timer = new j(
                            () => this.writeState(),
                            () => this.flushStates(),
                        )));
                }
                addDestroyHandler(e) {
                    this.destroyHandlers.push(e);
                }
                destroy() {
                    (this.timer.destroy(),
                        this.flushStates(),
                        this.destroyHandlers.forEach((e) => {
                            e();
                        }),
                        (this.destroyHandlers = []));
                }
                getStates() {
                    return [...this.states];
                }
                flushStates() {
                    this.writeStateManually.now();
                    let e = this.getStates();
                    (e.length > 0 && this.props.onFlushStates(e), (this.states.length = 0));
                }
                writeStateManually = (function (e, t, r, n) {
                    3 == arguments.length && 'boolean' != typeof r && ((n = r), (r = !1));
                    let i = null,
                        a = D;
                    function s() {
                        (null !== i && clearTimeout(i), (i = null));
                    }
                    let o = function () {
                        let o = arguments;
                        ((n = n || this),
                            (a = () => {
                                (s(), (a = D), e.apply(n, o));
                            }),
                            r && null === i && e.apply(n, o),
                            s(),
                            (i = window.setTimeout(function () {
                                (r || e.apply(n, o), (i = null));
                            }, t)));
                    };
                    return (
                        (o.cancel = s),
                        (o.now = () => {
                            a();
                        }),
                        o
                    );
                })(() => {
                    (this.writeState(), this.timer.next());
                }, 0);
                writeState() {
                    let e = this.getPlayerAliveState();
                    p(this.prevState, e) || ((this.prevState = e), this.states.push({ ...e, timestamp: (0, u.Wj)(this.props.getTimestamp()) }));
                }
                getPlayerAliveState() {
                    let e = {
                            ...M,
                            saveData: (function (e = window) {
                                let { navigator: t } = e,
                                    { connection: r = {} } = t;
                                return !!r.saveData;
                            })(),
                            rtt: (function (e = window) {
                                var t;
                                if (!e.navigator) return _;
                                let { connection: r = {} } = e.navigator;
                                return 'number' == typeof (t = r.rtt) && isFinite(t) ? r.rtt : _;
                            })(),
                            ...this.props.stalledController.getStalledHistory(),
                        },
                        t = this.props.getState();
                    if (!t) return { ...e };
                    let {
                            currentTime: r,
                            duration: n,
                            muted: i,
                            playingState: a,
                            remainingBufferedTime: o,
                            adState: l,
                            liveLatency: c,
                            videoTracks: d,
                            audioTrack: h,
                            videoSize: f,
                            isVisible: p,
                            capHeight: m,
                            capWidth: g,
                            containerHeight: v,
                            containerWidth: y,
                            bandwidthEstimate: b,
                            bandwidthSource: S,
                            targetBuffer: w,
                            droppedFrames: E,
                            shownFrames: k,
                            isFullscreen: P,
                            isPictureInPicture: T,
                            volume: I,
                            playbackRate: C,
                            loop: x,
                        } = t,
                        O = d.find((e) => e.selected),
                        j = [...d].sort((e, t) => t.bitrate - e.bitrate),
                        L = l?.state === s.PLAYING,
                        D = !L,
                        B = this.props.getWatchedTime();
                    return {
                        ...e,
                        watchedTime: (0, u.fP)(Math.max(0, B)),
                        currentTime: (0, u.fP)(isNaN(r) ? (0, u.fP)(0) : Math.max(0, r)),
                        duration: (0, u.fP)(isNaN(n) ? (0, u.fP)(0) : Math.max(0, n)),
                        isMuted: i,
                        state: a,
                        remainingBufferedTime: o?.total || (0, u.fP)(0),
                        remainingAudioBufferedTime: o?.audio === void 0 ? void 0 : (0, u.fP)(Math.max(0, o.audio)),
                        remainingVideoBufferedTime: o?.video === void 0 ? void 0 : (0, u.fP)(Math.max(0, o.video)),
                        ad: L ? l?.type : void 0,
                        liveLatency: void 0 === c ? void 0 : (0, u.fP)(Math.max(0, c)),
                        stalledReason: this.props.stalledController.getCurrentStalledReason(),
                        auto: O?.auto === void 0 ? void 0 : O.auto,
                        isVisible: p,
                        bitrate: O?.bitrate ? (0, u.bY)(Math.max(0, Math.floor((0, u.lw)(O.bitrate, 1e3)))) : void 0,
                        width: f?.videoWidth === void 0 || isNaN(f?.videoWidth) ? void 0 : Math.max(0, Math.floor((0, u.Lp)(f?.videoWidth))),
                        height: f?.videoHeight === void 0 || isNaN(f?.videoHeight) ? void 0 : Math.max(0, Math.floor((0, u.Lp)(f?.videoHeight))),
                        maxWidth: D && j[0]?.width ? Math.max(0, Math.floor((0, u.Lp)(j[0].width))) : void 0,
                        maxHeight: D && j[0]?.height ? Math.max(0, Math.floor((0, u.Lp)(j[0].height))) : void 0,
                        audioTrack: h?.value || void 0,
                        audioLang: h?.lang || void 0,
                        audioBitrate: h?.bitrate ? (0, u.bY)(Math.max(0, Math.floor((0, u.lw)(h.bitrate, 1e3)))) : void 0,
                        capHeight: D && m ? Math.max(0, Math.floor((0, u.Lp)(m))) : void 0,
                        capWidth: D && g ? Math.max(0, Math.floor((0, u.Lp)(g))) : void 0,
                        containerHeight: void 0 !== v ? (0, u.Lp)(Math.max(0, Math.floor(v))) : void 0,
                        containerWidth: void 0 !== y ? Math.max(0, Math.floor(y)) : void 0,
                        bandwidthEstimate: void 0 === b || isNaN(b) ? void 0 : (0, u.bY)(Math.max(0, Math.round(b))),
                        bandwidthSource: S || void 0,
                        targetBuffer: void 0 === w ? void 0 : (0, u.fP)(Math.max(0, w)),
                        droppedFrames: void 0 === E ? void 0 : Math.max(0, Math.floor(E)),
                        shownFrames: void 0 === k ? void 0 : Math.max(0, Math.floor(k)),
                        viewport: P ? 'fullscreen' : T ? 'pip' : 'default',
                        volume: I,
                        playbackRate: C,
                        loop: x,
                    };
                }
            }
            !(function (e) {
                ((e.Init = 'Init'),
                    (e.SetSource = 'SetSource'),
                    (e.Seek = 'Seek'),
                    (e.VideoTrackChange = 'VideoTrackChange'),
                    (e.AudioTrackChange = 'AudioTrackChange'),
                    (e.Recover = 'Recover'),
                    (e.MediaError = 'MediaError'),
                    (e.Offline = 'Offline'),
                    (e.Other = 'Other'),
                    (e.LowBuffer = 'LowBuffer'),
                    (e.Render = 'Render'),
                    (e.RepresentationsChange = 'RepresentationsChange'),
                    (e.LiveEdge = 'LiveEdge'),
                    (e.AdStart = 'AdStart'),
                    (e.AdOther = 'AdOther'),
                    (e.AdBetween = 'AdBetween'),
                    (e.AdEnd = 'AdEnd'));
            })(l || (l = {}));
            let N = [0, 1, 4, 5],
                A = (0, u.fP)(0),
                U = N.map((e) => (A = (0, u.WQ)((0, u.fP)(e), A))),
                R = (0, u.lw)(U[U.length - 1], 1e3),
                W = [l.Init];
            function F(e) {
                setTimeout(() => {
                    throw e;
                }, 0);
            }
            function H(e, t) {
                try {
                    return e();
                } catch (e) {
                    'function' == typeof t && t(e);
                }
            }
            class V {
                setTimeout(e, t) {
                    if (t <= 0) return void H(e, F);
                    let r = window.setTimeout(e, t);
                    return () => window.clearTimeout(r);
                }
                now() {
                    return k();
                }
            }
            class Y {
                distributionFunction;
                clock;
                stopped = !0;
                cancel;
                lastNow = 0;
                lastKnockTime;
                lastTimeout = 0;
                restTime = 0;
                destroyed = !1;
                isFirstKnock = !0;
                count = 0;
                constructor(e, t = new V()) {
                    ((this.distributionFunction = e), (this.clock = t));
                }
                setEnabled(e) {
                    return (e ? this.start() : this.stop(), this);
                }
                stop() {
                    return (
                        this.stopped ||
                            ((this.stopped = !0), this.cancelTimeout(), (this.restTime = Math.max(this.restTime - (this.clock.now() - this.lastKnockTime), 0))),
                        this
                    );
                }
                start() {
                    return (
                        this.stopped &&
                            !this.destroyed &&
                            ((this.stopped = !1),
                            (this.lastKnockTime = this.clock.now()),
                            this.setTimeout(() => this.knock(this.lastNow + this.lastTimeout), this.restTime)),
                        this
                    );
                }
                destroy() {
                    (this.cancelTimeout(), (this.stopped = !0), (this.destroyed = !0));
                }
                knock(e) {
                    ((this.lastNow = e), (this.lastKnockTime = this.clock.now()), this.isFirstKnock ? (this.isFirstKnock = !1) : this.count++);
                    let t = (this.restTime = this.lastTimeout = this.distributionFunction({ time: e, count: this.count }));
                    this.stopped || this.destroyed || this.setTimeout(() => this.knock(e + t), t);
                }
                cancelTimeout() {
                    (void 0 !== this.cancel && this.cancel(), (this.cancel = void 0));
                }
                setTimeout(e, t) {
                    this.cancelTimeout();
                    let r = this.clock.setTimeout(e, t);
                    void 0 !== r && (this.cancelTimeout(), (this.cancel = r));
                }
            }
            function q(e = O) {
                let t = e();
                return () => (0, u.Wj)(Math.max(0, e() - t));
            }
            function G(e, t) {
                return { reason: e, details: t, getElapsedTime: q() };
            }
            class X {
                isBuffering = !1;
                timer = void 0;
                stalledId = 1;
                stalledDurationRemainder = (0, u.fP)(0);
                getState;
                logEvent;
                expectedStalled = G(l.Init, {});
                currentStalled = void 0;
                stalledTime = (0, u.fP)(0);
                stalledCount = 0;
                constructor({ getState: e, logEvent: t }) {
                    ((this.getState = e), (this.logEvent = t));
                }
                setBuffering(e, t = (0, u.Wj)(0)) {
                    if (e !== this.isBuffering)
                        if (((this.isBuffering = e), this.isBuffering)) {
                            let e = [],
                                r = N.filter((r, n) => {
                                    let i = this.currentStalled ? this.currentStalled.expectedStalled : this.getExpectedStalled(),
                                        a = U[n];
                                    if ((0, u.Qr)(t, 1e3) > a) {
                                        let e = this.currentStalled ? this.currentStalled.id : this.stalledId++;
                                        return (
                                            !this.currentStalled && this.stalledCount++,
                                            (this.currentStalled = { id: e, expectedStalled: i, duration: a, getElapsedTime: q() }),
                                            this.send(!1, i, a, e),
                                            !1
                                        );
                                    }
                                    return (e.push(a), !0);
                                });
                            (this.currentStalled && (this.stalledDurationRemainder = (0, u.gL)((0, u.Qr)(t, 1e3), this.currentStalled.duration)),
                                r.length && (r[0] = r[0] - this.stalledDurationRemainder),
                                (this.timer = new Y(({ count: t }) => {
                                    let n = this.currentStalled ? this.currentStalled.expectedStalled : this.getExpectedStalled();
                                    if (t > 0) {
                                        let r = (0, u.fP)(e[t - 1]),
                                            i = this.currentStalled ? this.currentStalled.id : this.stalledId++;
                                        (!this.currentStalled && this.stalledCount++,
                                            (this.currentStalled = { id: i, expectedStalled: n, duration: r, getElapsedTime: q() }),
                                            this.send(!1, n, r, i));
                                    }
                                    return t >= r.length ? (this.destroyTimer(), 1 / 0) : 1e3 * r[t];
                                })),
                                this.timer.start());
                        } else {
                            if (this.currentStalled) {
                                var r;
                                let { expectedStalled: e, id: t } = this.currentStalled,
                                    n = (0, u.WQ)(
                                        void 0 === (r = this.currentStalled) ? (0, u.fP)(0) : (0, u.WQ)(r.duration, (0, u.Qr)(r.getElapsedTime(), 1e3)),
                                        this.stalledDurationRemainder,
                                    );
                                (this.send(!0, e, (0, u.WQ)(n), t),
                                    (this.currentStalled = void 0),
                                    (this.stalledDurationRemainder = (0, u.fP)(0)),
                                    (this.stalledTime = (0, u.WQ)(n, this.stalledTime)));
                                let i = this.getState()?.adState?.state === s.PLAYING ? l.AdOther : l.Other;
                                this.setExpectedStalled(G(i, void 0));
                            }
                            this.destroyTimer();
                        }
                }
                getStalledHistory() {
                    let { stalledCount: e, stalledTime: t } = this;
                    return { stalledCount: (0, u.Pn)(e), stalledTime: (0, u.PY)(t) };
                }
                clearStalledHistory() {
                    ((this.stalledCount = 0), (this.stalledTime = (0, u.fP)(0)));
                }
                destroy() {
                    this.setBuffering(!1);
                }
                getCurrentStalledReason() {
                    return this.currentStalled?.expectedStalled.reason;
                }
                setExpectedStalled(e) {
                    this.expectedStalled = e;
                }
                isExpiredStalled(e) {
                    let { getElapsedTime: t, reason: r } = e;
                    return !(W.indexOf(r) > -1) && (!this.currentStalled || this.currentStalled.expectedStalled !== e) && t() >= R;
                }
                getExpectedStalled() {
                    let e = this.expectedStalled;
                    return this.isExpiredStalled(e) ? G(l.Other, void 0) : e;
                }
                destroyTimer() {
                    this.timer && (this.timer.destroy(), (this.timer = void 0));
                }
                send(e, t, r, n) {
                    let { reason: i, details: a } = t,
                        s = { ...a, stalledDuration: r, stalledId: n },
                        o = this.getState();
                    if (o) {
                        let { muted: e, remainingBufferedTime: t, videoTracks: r } = o,
                            n = r.find((e) => e.selected);
                        s = { ...s, remainingBufferedTime: t, videoTrack: n, isMuted: e };
                    }
                    this.logEvent({ name: e ? 'StalledEnd' : 'Stalled', data: s, labels: { reason: i } });
                }
            }
            let z = (e) => ('hidden' in e ? 'hidden' : 'webkitHidden' in e ? 'webkitHidden' : void 0);
            function J(e, t = !0) {
                let r = z(e);
                return r ? !e[r] : t;
            }
            let $ = ['Start', '4SecWatched', '10SecWatched', '20SecWatched', '30SecHeartbeat', 'End'];
            function Q(e, t, r) {
                return e && 'number' == typeof e ? e + t - r : e;
            }
            function K(e) {
                return 'function' == typeof e || 'Function' === w(e);
            }
            function Z(e) {
                let t = e.match(/^(https?:\/\/[^\/\?#]+)/);
                return t ? t[1] : null;
            }
            let ee = (0, u.Wj)(3e4);
            class et {
                config;
                intervalId = void 0;
                contexts = [];
                allowedUrls = new Map();
                static SERVICE_ENDPOINTS_REGEX = /\/(log|perf|jstracer)/;
                static MEDIA_EXTENSION_REGEX = /\.(m4s|ts|mp4|webm|m3u8|mpd)(\?|$)/;
                constructor(e) {
                    this.config = e;
                }
                addAllowedUrl(e) {
                    let t = Z(e);
                    return !!t && (this.allowedUrls.set(e, t), !0);
                }
                addAllowedUrls(e) {
                    for (let t of e) this.addAllowedUrl(t);
                }
                removeAllowedUrl(e) {
                    this.allowedUrls.delete(e);
                }
                getAllowedUrls() {
                    return Array.from(this.allowedUrls.keys());
                }
                clearAllowedUrls() {
                    this.allowedUrls.clear();
                }
                attach(e) {
                    e.performance &&
                        (K(e.performance.getEntriesByType) || K(e.performance.webkitGetEntriesByType)) &&
                        (K(e.performance.clearResourceTimings) || K(e.performance.webkitClearResourceTimings)) &&
                        -1 === this.contexts.indexOf(e) &&
                        (0 === this.contexts.length && (this.intervalId = setInterval(() => this.flush(), ee)), this.contexts.push(e));
                }
                detach(e) {
                    let t = this.contexts.indexOf(e);
                    (-1 !== t && this.contexts.splice(t, 1), 0 === this.contexts.length && clearInterval(this.intervalId));
                }
                destroy() {
                    (this.flush(), (this.contexts.length = 0), clearInterval(this.intervalId), this.clearAllowedUrls());
                }
                flush() {
                    let e = [],
                        t = this.contexts.map(er),
                        r = Math.min(...t),
                        n = this.config.shouldClearTimings?.() ?? !0;
                    if (
                        (this.contexts.forEach((i, a) => {
                            (function (e, t) {
                                try {
                                    let r = (e.performance.getEntriesByType ?? e.performance.webkitGetEntriesByType).call(e.performance, 'resource');
                                    return (t && (e.performance.clearResourceTimings ?? e.performance.webkitClearResourceTimings).call(e.performance), r);
                                } catch {
                                    return [];
                                }
                            })(i, n).forEach((n) => {
                                this.shouldLogResource(n.name) &&
                                    e.push(
                                        (function (e, t, r) {
                                            let {
                                                duration: n,
                                                entryType: i,
                                                name: a,
                                                startTime: s,
                                                connectEnd: o,
                                                connectStart: l,
                                                decodedBodySize: c,
                                                domainLookupEnd: u,
                                                domainLookupStart: d,
                                                encodedBodySize: h,
                                                fetchStart: f,
                                                initiatorType: p,
                                                nextHopProtocol: m,
                                                redirectEnd: g,
                                                redirectStart: v,
                                                requestStart: y,
                                                responseEnd: b,
                                                responseStart: S,
                                                secureConnectionStart: w,
                                                transferSize: E,
                                                workerStart: k,
                                                serverTiming: P,
                                                responseStatus: T,
                                                deliveryType: I,
                                                renderBlockingStatus: C,
                                                firstInterimResponseStart: x,
                                            } = e;
                                            return {
                                                duration: n,
                                                entryType: i,
                                                name: a,
                                                encodedBodySize: h,
                                                decodedBodySize: c,
                                                initiatorType: p,
                                                transferSize: E,
                                                nextHopProtocol: m,
                                                serverTiming: P,
                                                responseStatus: T,
                                                deliveryType: I,
                                                renderBlockingStatus: C,
                                                startTime: Q(s, t, r),
                                                connectEnd: Q(o, t, r),
                                                connectStart: Q(l, t, r),
                                                domainLookupEnd: Q(u, t, r),
                                                domainLookupStart: Q(d, t, r),
                                                fetchStart: Q(f, t, r),
                                                redirectEnd: Q(g, t, r),
                                                redirectStart: Q(v, t, r),
                                                requestStart: Q(y, t, r),
                                                responseEnd: Q(b, t, r),
                                                responseStart: Q(S, t, r),
                                                secureConnectionStart: Q(w, t, r),
                                                workerStart: Q(k, t, r),
                                                firstInterimResponseStart: Q(x, t, r),
                                            };
                                        })(n, t[a], r),
                                    );
                            });
                        }),
                        0 === e.length)
                    )
                        return;
                    let i = k();
                    (function (e, t = 65536) {
                        let r = new TextEncoder(),
                            n = [],
                            i = [],
                            a = 0;
                        for (let s of e) {
                            let e = JSON.stringify(s),
                                o = r.encode(e).length;
                            a + o > t ? (n.push(i), (i = [s]), (a = o)) : (i.push(s), (a += o));
                        }
                        return (i.length > 0 && n.push(i), n);
                    })(e).forEach((e, t) => {
                        setTimeout(() => {
                            this.config.sendLog(e, { perfnow: String(i), navstart: String(r) });
                        }, 500 * t);
                    });
                }
                shouldLogResource(e) {
                    return (
                        !et.SERVICE_ENDPOINTS_REGEX.test(e) &&
                        (!!(this.config.ignoreWhiteList || et.MEDIA_EXTENSION_REGEX.test(e)) || (!!this.allowedUrls.size && this.hasSameBaseUrl(e)))
                    );
                }
                hasSameBaseUrl(e) {
                    let t = Z(e);
                    if (!t) return !1;
                    for (let e of Array.from(this.allowedUrls.values())) if (e && e === t) return !0;
                    return !1;
                }
            }
            function er(e) {
                return e.performance?.timeOrigin ?? e.performance?.timing?.navigationStart;
            }
            class en {
                lastUpdate = void 0;
                committed = (0, u.fP)(0);
                pending = [];
                videoCredit = (0, u.fP)(0);
                pendingClock = (0, u.fP)(0);
                watchedTime = (0, u.fP)(0);
                CONFIRM_WINDOW = (0, u.fP)(1.2);
                JUMP_MIN = (0, u.fP)(2);
                SMALL_NEG = (0, u.fP)(0.02);
                calc(e, t, r) {
                    if (void 0 !== this.lastUpdate) {
                        let n = (0, u.Wj)(this.lastUpdate.getElapsedTime()),
                            i = (0, u.Qr)(n, 1e3),
                            a = (0, u.gL)(e, this.lastUpdate.videoTime),
                            s = (0, u.Qr)(a, t),
                            o = i >= (0, u.fP)(0) ? i : (0, u.fP)(0),
                            l = (0, u.gL)((0, u.fP)(0), s) > this.JUMP_MIN,
                            c = s > this.SMALL_NEG ? s : (0, u.fP)(0),
                            d = s > this.JUMP_MIN;
                        r
                            ? ((this.pendingClock = (0, u.WQ)(this.pendingClock, o)),
                              this.dropExpired(),
                              d || l
                                  ? this.resetPending()
                                  : (o > (0, u.fP)(0) && this.pending.push({ amount: o, bornAt: this.pendingClock }),
                                    c > (0, u.fP)(0) && (this.videoCredit = (0, u.WQ)(this.videoCredit, c)),
                                    this.consumeCredit()))
                            : (!(c > (0, u.fP)(0)) || d || l || ((this.videoCredit = (0, u.WQ)(this.videoCredit, c)), this.consumeCredit()), this.resetPending());
                    }
                    this.lastUpdate = r ? { getElapsedTime: q(), videoTime: e } : void 0;
                }
                get() {
                    return this.watchedTime;
                }
                reset() {
                    ((this.committed = (0, u.fP)(0)), this.resetPending(), (this.watchedTime = (0, u.fP)(0)), (this.lastUpdate = void 0));
                }
                restoreLastUpdate() {
                    this.lastUpdate = void 0;
                }
                consumeCredit() {
                    for (; this.videoCredit > (0, u.fP)(0) && this.pending.length > 0;) {
                        let e = this.pending[0],
                            t = this.videoCredit <= e.amount ? this.videoCredit : e.amount;
                        if (
                            ((e.amount = (0, u.gL)(e.amount, t)),
                            (this.videoCredit = (0, u.gL)(this.videoCredit, t)),
                            (this.committed = (0, u.WQ)(this.committed, t)),
                            e.amount <= (0, u.fP)(0))
                        )
                            this.pending.shift();
                        else break;
                    }
                    this.watchedTime = this.committed;
                }
                dropExpired() {
                    for (; this.pending.length > 0;) {
                        let e = this.pending[0];
                        if ((0, u.gL)(this.pendingClock, e.bornAt) > this.CONFIRM_WINDOW) this.pending.shift();
                        else break;
                    }
                }
                resetPending() {
                    ((this.pending = []), (this.videoCredit = (0, u.fP)(0)), (this.pendingClock = (0, u.fP)(0)), (this.watchedTime = this.committed));
                }
            }
            class ei {
                getState;
                onChange;
                onLoop;
                intervalId = void 0;
                watchedTimeCounter;
                previousCurrentTime = (0, u.fP)(0);
                previousDuration = (0, u.fP)(0);
                constructor(e, t, r) {
                    ((this.getState = e),
                        (this.onChange = t),
                        (this.onLoop = r),
                        (this.intervalId = setInterval(this.update, 100)),
                        (this.watchedTimeCounter = this.createWatchedTimeCounter()));
                }
                update = (e) => {
                    let t = this.getState();
                    if (!t) return;
                    let { currentTime: r, playbackRate: n = 1, playingState: i, adState: o, duration: l, loop: c, videoType: d } = t,
                        h = e ?? i,
                        f = o?.state === s.PLAYING,
                        p = this.previousDuration > 0,
                        m = Math.min(1, 0.2 * this.previousDuration),
                        g = Math.min(2, 0.2 * (l || this.previousDuration)),
                        v = p && this.previousCurrentTime >= this.previousDuration - m,
                        y = r <= g,
                        b = r < this.previousCurrentTime;
                    (c && 'VOD' === d && v && y && b && h === a.PLAY && !f && this.onLoop?.(),
                        (this.previousCurrentTime = r),
                        (this.previousDuration = l || (0, u.fP)(0)),
                        this.watchedTimeCounter.calc(r, n, h === a.PLAY && !f),
                        this.onChange?.(this.watchedTimeCounter.get()));
                };
                createWatchedTimeCounter() {
                    return new en();
                }
                reset() {
                    ((this.watchedTimeCounter = this.createWatchedTimeCounter()),
                        (this.previousCurrentTime = (0, u.fP)(0)),
                        (this.previousDuration = (0, u.fP)(0)),
                        this.onChange?.(this.watchedTimeCounter.get()));
                }
                getWatchedTime() {
                    return this.watchedTimeCounter.get();
                }
                destroy() {
                    (clearInterval(this.intervalId), (this.intervalId = void 0));
                }
            }
            let ea = 'vpuid';
            class es {
                data = {};
                getItem(e) {
                    return this.data[e] || null;
                }
                setItem(e, t) {
                    this.data[e] = t;
                }
                removeItem(e) {
                    delete this.data[e];
                }
                clear() {
                    this.data = {};
                }
                get length() {
                    return Object.keys(this.data).length;
                }
                key(e) {
                    let t = Object.keys(this.data);
                    return e >= 0 && e < t.length ? t[e] : null;
                }
            }
            function eo(e) {
                let t = '__test_storage__';
                try {
                    return (e.setItem(t, 'test'), e.removeItem(t), !0);
                } catch {
                    return !1;
                }
            }
            class el {
                fallbackOrder;
                constructor(e = ['local', 'session', 'memory']) {
                    this.fallbackOrder = e;
                }
                getStorage() {
                    for (let e of this.fallbackOrder)
                        if (
                            (function (e) {
                                try {
                                    switch (e) {
                                        case 'local':
                                            return eo(window.localStorage);
                                        case 'session':
                                            return eo(window.sessionStorage);
                                        case 'memory':
                                            return !0;
                                        default:
                                            throw Error(`Unsupported storage type: ${e}`);
                                    }
                                } catch {
                                    return !1;
                                }
                            })(e)
                        )
                            return this.createStorage(e);
                    return new es();
                }
                createStorage(e) {
                    switch (e) {
                        case 'local':
                        default:
                            return window.localStorage;
                        case 'session':
                            return window.sessionStorage;
                        case 'memory':
                            return new es();
                    }
                }
            }
            let ec = new el().getStorage(),
                eu = new el(['local', 'memory']).getStorage(),
                ed = new el(['session', 'memory']).getStorage();
            function eh(e) {
                return {
                    getItem(t) {
                        try {
                            return e.getItem(t);
                        } catch {
                            return null;
                        }
                    },
                    setItem(t, r) {
                        try {
                            e.setItem(t, r);
                        } catch {}
                    },
                    removeItem(t) {
                        try {
                            e.removeItem(t);
                        } catch {}
                    },
                    clear() {
                        try {
                            e.clear();
                        } catch {}
                    },
                    hasItem(t) {
                        try {
                            return null !== e.getItem(t);
                        } catch {
                            return !1;
                        }
                    },
                    get length() {
                        try {
                            return e.length;
                        } catch {
                            return 0;
                        }
                    },
                    key(t) {
                        try {
                            return e.key(t);
                        } catch {
                            return null;
                        }
                    },
                };
            }
            let ef = eh(ec),
                ep = eh(eu);
            function em(e, t = !1) {
                if (!e) return !1;
                let r = t ? Function.prototype.toString.call(e) : e.toString ? e.toString() : '';
                return /\[native code\]/.test(r) || /\/\* source code not available \*\//.test(r);
            }
            eh(ed);
            let eg = !em(Math.random) || Math.random() === Math.random(),
                ev = (k() * O()) % 0x7fffffff,
                ey = eg
                    ? function () {
                          return ((ev = (16807 * ev) % 0x7fffffff) - 1) / 0x7ffffffe;
                      }
                    : function () {
                          return Math.random();
                      },
                eb = 'qwertyuiopasdfghjklzxcvbnm0123456789',
                eS =
                    ef.getItem(ea) ??
                    (function () {
                        let e = [];
                        for (let t = 0; t < 10; t++) e.push(eb[Math.floor(ey() * eb.length)]);
                        return e.join('');
                    })();
            function ew() {
                return (0, u.Wj)(k());
            }
            ef.setItem(ea, eS);
            class eE {
                lastDateNow;
                lastPerformanceNow;
                total = (0, u.Wj)(0);
                interval;
                getTime;
                constructor(e = O) {
                    ((this.getTime = e), (this.lastDateNow = ew()), (this.lastPerformanceNow = e()), (this.interval = setInterval(this.now, 1e3)));
                }
                now = () => {
                    let e = ew(),
                        t = this.getTime(),
                        r = (0, u.gL)(t, this.lastPerformanceNow),
                        n = (0, u.gL)(e, this.lastDateNow),
                        i = (r) => ((this.lastDateNow = e), (this.lastPerformanceNow = t), (this.total = (0, u.WQ)(this.total, r)), this.total);
                    return i(n <= 0 ? r : n);
                };
                stop() {
                    clearInterval(this.interval);
                }
            }
            async function ek(e, t) {
                try {
                    if (
                        (void 0 === n &&
                            (n =
                                'function' == typeof TextEncoder && 'function' == typeof CompressionStream
                                    ? { encoder: new TextEncoder(), streamConstructor: CompressionStream }
                                    : null),
                        null === n)
                    )
                        return null;
                    let r = new Uint8Array(n.encoder.encode(e)),
                        i = new n.streamConstructor(t),
                        a = i.writable.getWriter(),
                        s = Promise.resolve(a.write(r)).then(() => a.close()),
                        o = eP(i.readable),
                        [, l] = await Promise.all([s, o]),
                        c = l.reduce((e, t) => e + t.byteLength, 0),
                        u = new Uint8Array(c),
                        d = 0;
                    for (let e of l) (u.set(e, d), (d += e.byteLength));
                    return { buffer: u, type: t };
                } catch {
                    return ((n = null), null);
                }
            }
            async function eP(e) {
                let t = e.getReader(),
                    r = [],
                    n = await t.read();
                for (; !n.done;) (r.push(n.value), (n = await t.read()));
                return r;
            }
            let eT = [].find,
                eI = em(eT)
                    ? (e, t) => eT.call(e, t)
                    : (e, t) => {
                          for (let r = 0; r < e.length; r++) {
                              let n = e[r];
                              if (t(n, r, e)) return n;
                          }
                      },
                eC = (function (e, t) {
                    let r = e[t];
                    if (!em(r)) {
                        let n = r;
                        try {
                            delete e[t];
                            let i = e[t];
                            ('function' == typeof i && (r = i), (e[t] = n));
                        } catch (e) {}
                    }
                    return r;
                })(Array, 'isArray'),
                ex = eC ? (e) => eC.call(Array, e) : (e) => 'Array' === w(e),
                eO = '[object Window]';
            function ej(e) {
                if (('string' == typeof e && (e = { message: e }), ('object' != typeof e || null === e) && (e = {}), 'function' == typeof e.toJSON))
                    try {
                        return { __stringifyError: e.toJSON() };
                    } catch {}
                let { name: t, message: r, stack: n } = e;
                return { __stringifyError: { name: t, message: r, stack: n } };
            }
            function eL(e, t, r, n) {
                let i = e_(e[t], r + '/' + t, n);
                return void 0 === i ? 'null' : i;
            }
            function eM(e) {
                return JSON.stringify(e);
            }
            function e_(e, t, r) {
                switch (typeof e) {
                    case 'boolean':
                        return e ? 'true' : 'false';
                    case 'string':
                        return eM(e);
                    case 'undefined':
                        break;
                    case 'bigint':
                        return eM(e.toString());
                    case 'function':
                        let n = 'string' == typeof e.name && e.name.length > 0 ? ' ' + e.name : '';
                        return eM(`[Function${n}]`);
                    case 'symbol':
                        return eM('[Symbol]');
                    case 'number':
                        return isNaN(e) || !isFinite(e) ? 'null' : String(e);
                    case 'object':
                        if (null === e) return 'null';
                        if (Object.prototype.toString.call(e) === eO) return eM(eO);
                        if ('string' == typeof e.tagName) return eM(`[DOMNode ${e.tagName}]`);
                        if ('undefined' != typeof ArrayBuffer && 'function' == typeof ArrayBuffer.isView && ArrayBuffer.isView(e)) {
                            let { name: t } = e.constructor;
                            return eM(`[${t || 'TypedArray'}(${e.byteLength || 0})]`);
                        }
                        let i = r.get(e);
                        if (void 0 !== i) return eM(`[Circular ${i}]`);
                        return (
                            r.set(e, t),
                            ex(e)
                                ? (function (e, t, r) {
                                      if (0 === e.length) return '[]';
                                      let n = '[' + eL(e, 0, t, r);
                                      for (let i = 1; i < e.length; i++) n += ',' + eL(e, i, t, r);
                                      return n + ']';
                                  })(e, t, r)
                                : (function (e, t, r) {
                                      if ('function' == typeof e.toJSON) {
                                          let n;
                                          try {
                                              n = e.toJSON();
                                          } catch (e) {
                                              n = ej(e);
                                          }
                                          return e_(n, t + '/toJSON', r);
                                      }
                                      if (e instanceof Error) {
                                          let { name: n, message: i, stack: a } = e;
                                          return e_({ name: n, message: i, stack: a }, t, r);
                                      }
                                      let n = '{',
                                          i = !0;
                                      for (let a in e) {
                                          let s;
                                          if (!Object.prototype.hasOwnProperty.call(e, a)) continue;
                                          try {
                                              s = e[a];
                                          } catch (e) {
                                              s = ej(e);
                                          }
                                          let o = e_(s, t + '/' + a, r);
                                          void 0 !== o && (i ? (i = !1) : (n += ','), (n += eM(a) + ':' + o));
                                      }
                                      return n + '}';
                                  })(e, t, r)
                        );
                }
            }
            let eD = ['NotAllowedError', 'SecurityError'];
            function eB(e) {
                return 'number' == typeof e && isFinite(e) && e >= 0 ? e : void 0;
            }
            class eN {
                navigatorObject;
                performanceObject;
                batteryManager;
                constructor(e = navigator, t = 'undefined' == typeof performance ? void 0 : performance) {
                    ((this.navigatorObject = e), (this.performanceObject = t), this.initBatteryManager());
                }
                initBatteryManager() {
                    try {
                        let e = this.navigatorObject.getBattery;
                        'function' == typeof e &&
                            e.call(this.navigatorObject).then(
                                (e) => {
                                    this.batteryManager = e;
                                },
                                (e) => this.handleBatteryError(e),
                            );
                    } catch (e) {
                        this.handleBatteryError(e);
                    }
                }
                handleBatteryError(e) {
                    !(function (e) {
                        if ('object' != typeof e || null === e || !('name' in e)) return !1;
                        let { name: t } = e;
                        return 'string' == typeof t && eD.includes(t);
                    })(e) && F(e);
                }
                getState() {
                    let e = {},
                        t = eB(this.performanceObject?.memory?.usedJSHeapSize),
                        r = eB(this.navigatorObject.deviceMemory),
                        n = eB(this.batteryManager?.level);
                    return (
                        void 0 !== t && (e.usedJavaHeap = t),
                        void 0 !== r && r > 0 && (e.totalRAM = Math.round(0x40000000 * r)),
                        void 0 !== n && n <= 1 && (e.batteryLevel = n),
                        'boolean' == typeof this.batteryManager?.charging && (e.isCharging = this.batteryManager.charging),
                        0 === Object.keys(e).length ? void 0 : e
                    );
                }
            }
            let eA = ['CreatePlayer', 'SetSource', 'Start', 'Stalled', 'StalledEnd', 'End'],
                eU = { logVersion: '1.4.1' };
            class eR {
                static getVpuid() {
                    return eS;
                }
                watchedTimeTracker;
                fatalTracker;
                playbackTracker;
                playerAliveController;
                stalledController;
                deviceStateCollector;
                staticParams = {};
                playerInfo;
                useOfDeprecatedMethodIsLogged = !1;
                timer;
                timerStartTime = Date.now();
                sendLog;
                onEventLog;
                compressionEnabled;
                compressionSuspended = !1;
                pendingLogs = new Set();
                getState;
                destroyed = !1;
                wasInitBufferingLogged = !1;
                externalStalledDuration = (0, u.Wj)(0);
                initialStalledDuration = (0, u.Wj)(0);
                wasInitBufferingHandled = !1;
                initBufferingDeferred = !1;
                initialStalledTimestamp;
                initialStalledTimestampStop;
                eventIndex = 0;
                reportNumber = 0;
                sourceIndexes = { current: 0, last: 0 };
                loopEnabled = !1;
                loopIndex = 0;
                constructor({ sendLog: e, playerInfo: t, getState: r, disableCompression: n, onEventLog: i }) {
                    ((this.playerInfo = t),
                        (this.sendLog = e),
                        (this.onEventLog = i),
                        (this.compressionEnabled =
                            !n &&
                            !(function () {
                                let e = ep.getItem('disable-telemetry-compression');
                                return 'true' === e || '1' === e;
                            })()),
                        (this.getState = r),
                        (this.deviceStateCollector = new eN()),
                        (this.loopEnabled = this.getState()?.loop ?? !1),
                        (this.playbackTracker = new h({ onEvent: (e) => this.logEvent({ name: e }) })),
                        (this.stalledController = new X({ getState: this.getState, logEvent: (e) => this.logEvent(e) })),
                        (this.watchedTimeTracker = new ei(
                            r,
                            (e) => this.playbackTracker.onWatchedTimeChange(e),
                            () => this.onLoop(),
                        )),
                        (this.playerAliveController = new B({
                            getState: r,
                            onFlushStates: (e) => this.logEvent({ name: 'PlayerAlive', data: { states: e } }),
                            getTimestamp: () => this.getLogTimestamp(),
                            stalledController: this.stalledController,
                            getWatchedTime: () => this.watchedTimeTracker.getWatchedTime(),
                        })),
                        (this.fatalTracker = new f()),
                        this.initOnVisibilityChangeHandling(),
                        (this.timer = new eE()));
                }
                getLogTimestamp() {
                    return Math.round(this.timerStartTime + this.timer.now());
                }
                initOnVisibilityChangeHandling() {
                    let e = () => {
                            let e = this.compressionSuspended;
                            this.compressionSuspended = !0;
                            try {
                                (this.flushPendingLogs(), this.playerAliveController.flushStates());
                            } finally {
                                this.compressionSuspended = e;
                            }
                        },
                        t = (function (e, t) {
                            let r = (function (e) {
                                let t = z(e);
                                if (t) return t.replace(/hidden/i, 'visibilitychange');
                            })(e);
                            if (!r) return D;
                            let n = () => {
                                t(J(e));
                            };
                            return (e.addEventListener(r, n), () => e.removeEventListener(r, n));
                        })(document, (t) => {
                            t || e();
                        });
                    (window.addEventListener('pagehide', e),
                        this.playerAliveController.addDestroyHandler(() => {
                            (t(), window.removeEventListener('pagehide', e));
                        }));
                }
                setStaticParams(e, t) {
                    t ? (this.staticParams = { ...e }) : (this.staticParams = { ...this.staticParams, ...e });
                }
                updateWatchedTime() {
                    (this.useOfDeprecatedMethodIsLogged ||
                        (this.logEvent({ name: 'DeprecatedTelemetryMethodUsed', data: { method: 'updateWatchedTime' } }), (this.useOfDeprecatedMethodIsLogged = !0)),
                        F(Error('Deprecated method used. Method is Telemetry#updateWatchedTime(). Just remove. Telemetry calculates watchedTime itself now.')));
                }
                setPlayingState(e) {
                    (this.playbackTracker.onPlayingStateChange(e),
                        e !== a.PLAY && this.watchedTimeTracker.update(e),
                        this.handleInitialBuffering(),
                        e === a.BUFFERING ? this.setBuffering(!0) : this.setBuffering(!1));
                }
                logEvent(e, t) {
                    if (this.destroyed) return;
                    let r = this.getFullEventLog(e, t),
                        n = this.getUrlParams(r.eventType, r.eventName, e.labels);
                    (this.onEventLog?.(r), this.sendData(r, n));
                }
                logError({ error: e, labels: t, extraRootFields: r }, n) {
                    if (this.destroyed) return;
                    e.isFatal = this.fatalTracker.checkIsFatal(e.isFatal, this.staticParams.streamUrl);
                    let i = this.getFullErrorLog({ error: e, labels: t, extraRootFields: r, sourceIndex: n }),
                        a = this.getUrlParams(i.eventType, i.eventName, t);
                    this.sendData(i, a);
                }
                getUrlParams(e, t, r) {
                    return { ...r, [this.playerInfo.service]: this.playerInfo.version, [e]: String(t) };
                }
                getFullEventLog(e, t) {
                    let r = this.getState(),
                        n = { ...this.staticParams.labels, ...e.labels, videoType: r?.videoType },
                        i = $.includes(e.name) ? { ...e.data, ...this.getDataToSend(r) } : e.data,
                        a = {
                            ...eU,
                            ...this.staticParams,
                            ...e.extraRootFields,
                            ...this.playerInfo,
                            vpuid: eS,
                            eventType: 'event',
                            eventName: e.name,
                            timestamp: this.getLogTimestamp(),
                            documentIsVisible: J(document),
                            eventIndex: this.eventIndex,
                            data: i,
                            labels: n,
                            sourceIndex: t ?? this.sourceIndexes.current,
                        };
                    return eA.includes(e.name) ? this.addDeviceState(a) : a;
                }
                addDeviceState(e) {
                    let t = this.deviceStateCollector.getState();
                    return t ? { ...e, device: { ...e.device, state: t } } : e;
                }
                getFullErrorLog({ error: e, labels: t, extraRootFields: r, sourceIndex: n }) {
                    let i = { ...this.staticParams.labels, ...t };
                    return (
                        (e.details =
                            H(() =>
                                'string' == typeof e.details
                                    ? e.details
                                    : (function (e) {
                                          try {
                                              return e_(
                                                  e,
                                                  '~',
                                                  (function () {
                                                      let e = 'undefined' != typeof WeakMap ? new WeakMap() : void 0,
                                                          t = [];
                                                      return {
                                                          set: (r, n) => {
                                                              if (void 0 === e) return void t.push({ path: n, value: r });
                                                              try {
                                                                  e.set(r, n);
                                                              } catch (e) {
                                                                  t.push({ path: n, value: r });
                                                              }
                                                          },
                                                          get: (r) => {
                                                              let n = eI(t, (e) => e.value === r);
                                                              return void 0 !== e && void 0 === n ? e.get(r) : n ? n.path : void 0;
                                                          },
                                                      };
                                                  })(),
                                              );
                                          } catch (e) {
                                              return JSON.stringify(ej(e));
                                          }
                                      })(e.details),
                            ) || e.details),
                        this.addDeviceState({
                            ...eU,
                            ...this.playerInfo,
                            ...this.staticParams,
                            ...r,
                            vpuid: eS,
                            eventType: e.isFatal ? 'fatal' : 'error',
                            eventName: String(e.code),
                            timestamp: this.getLogTimestamp(),
                            documentIsVisible: J(document),
                            eventIndex: this.eventIndex,
                            data: e,
                            labels: i,
                            sourceIndex: n ?? this.sourceIndexes.current,
                        })
                    );
                }
                getDataToSend(e) {
                    if (!e) return {};
                    let { duration: t, currentTime: r, utcStartTime: n, isFullscreen: i, volume: a, muted: s } = e;
                    return {
                        watchedSec: this.watchedTimeTracker.getWatchedTime(),
                        duration: isNaN(t) ? void 0 : t,
                        time: r,
                        utcTime: void 0 === n ? void 0 : n + r,
                        isFullscreen: i,
                        isMuted: s || 0 === a,
                    };
                }
                sendData(e, t) {
                    if (void 0 === e) return;
                    let r = JSON.stringify(e);
                    if (this.compressionEnabled && !this.compressionSuspended) {
                        let e = { json: r, urlParams: t };
                        (this.pendingLogs.add(e),
                            ek(r, 'gzip').then((t) => {
                                this.sendPendingLog(e, t);
                            }));
                    } else H(() => this.sendLog(r, t), F);
                    this.eventIndex++;
                }
                sendPendingLog(e, t) {
                    if (!this.pendingLogs.delete(e)) return;
                    let { json: r, urlParams: n } = e;
                    H(() => this.sendLog(t ? t.buffer : r, t ? { ...n, enc: t.type } : n), F);
                }
                flushPendingLogs() {
                    this.pendingLogs.forEach((e) => this.sendPendingLog(e, null));
                }
                checkStalledReason(e) {
                    return this.stalledController.getCurrentStalledReason() === e;
                }
                setBuffering(e, t) {
                    this.stalledController.setBuffering(e, t);
                }
                setExpectedBuffering({ reason: e, details: t }) {
                    switch ((this.checkInitBuffering(e), e)) {
                        case l.SetSource:
                            (this.setBuffering(!1), this.clearBufferingHistory());
                            break;
                        case l.Init:
                            break;
                        default:
                            this.checkStalledReason(e) || this.setBuffering(!1);
                    }
                    return this.stalledController.setExpectedStalled(G(e, t));
                }
                checkInitBuffering(e) {
                    this.wasInitBufferingLogged || e === l.Init || this.onInitBuffering();
                }
                setExternalStalledDuration(e) {
                    let t = this.getExpectedStalled();
                    t.reason === l.Init && e && ((t.details = { externalStalledDuration: (0, u.Qr)(e, 1e3) }), this.setExpectedBuffering(t));
                }
                startInitBufferingTimer() {
                    this.initialStalledTimestamp = (0, u.Wj)(O());
                }
                stopInitBufferingTimer() {
                    this.initialStalledTimestampStop = (0, u.Wj)(O());
                }
                deferInitBuffering() {
                    this.initBufferingDeferred = !0;
                }
                undeferInitBuffering() {
                    this.initBufferingDeferred = !1;
                }
                onInitBuffering(e) {
                    if (this.wasInitBufferingLogged) return;
                    let t = this.initialStalledTimestamp && !this.initialStalledTimestampStop,
                        r = this.initialStalledTimestamp && this.initialStalledTimestampStop;
                    ((this.initialStalledDuration = t
                        ? (0, u.gL)((0, u.Wj)(O()), this.initialStalledTimestamp)
                        : r
                          ? (0, u.gL)(this.initialStalledTimestampStop, this.initialStalledTimestamp)
                          : (0, u.Wj)(0)),
                        (this.externalStalledDuration = e ?? (0, u.Wj)(0)));
                    let { playingState: n } = this.getState() || {};
                    ('pause' !== n && this.handleInitialBuffering(),
                        (this.wasInitBufferingLogged = !0),
                        (this.initialStalledTimestamp = void 0),
                        (this.initialStalledTimestampStop = void 0));
                }
                handleInitialBuffering() {
                    this.wasInitBufferingHandled ||
                        this.initBufferingDeferred ||
                        (this.externalStalledDuration && this.setExternalStalledDuration(this.externalStalledDuration),
                        this.setBuffering(!0, this.initialStalledDuration),
                        (this.wasInitBufferingHandled = !0));
                }
                destroy(e) {
                    ((this.compressionSuspended = !0),
                        this.flushPendingLogs(),
                        this.stalledController.destroy(),
                        this.playerAliveController.destroy(),
                        this.watchedTimeTracker.destroy(),
                        this.logEvent({ name: 'DestroyPlayer', data: { reason: e?.reason } }),
                        this.timer.stop(),
                        (this.destroyed = !0));
                }
                getExpectedStalled() {
                    return this.stalledController.getExpectedStalled();
                }
                getWasInitBufferingHandled() {
                    return this.wasInitBufferingHandled;
                }
                clearBufferingHistory() {
                    return this.stalledController.clearStalledHistory();
                }
                setPreloadDetails() {
                    (this.useOfDeprecatedMethodIsLogged ||
                        (this.logEvent({ name: 'DeprecatedTelemetryMethodUsed', data: { method: 'setPreloadDetails' } }), (this.useOfDeprecatedMethodIsLogged = !0)),
                        F(Error('Deprecated method used. Method is Telemetry#setPreloadDetails(). Just remove it.')));
                }
                writePlayerAliveStateManually() {
                    return this.playerAliveController.writeStateManually();
                }
                flushStates() {
                    return this.playerAliveController.flushStates();
                }
                onCreatePlayer(e, t) {
                    this.logEvent({ name: 'CreatePlayer', data: e, extraRootFields: t });
                }
                onBeforePreload() {
                    return ++this.sourceIndexes.last;
                }
                getSourceIndex() {
                    return this.sourceIndexes.current;
                }
                onBeforeSetSource() {
                    return ++this.sourceIndexes.last;
                }
                onSetSource(e, t, r) {
                    if (
                        (this.flushStates(),
                        e && t && this.setExpectedBuffering({ reason: l.SetSource, details: t }),
                        (this.sourceIndexes.current = this.sourceIndexes.last > this.sourceIndexes.current ? this.sourceIndexes.last : ++this.sourceIndexes.last),
                        (this.loopIndex = 0),
                        this.watchedTimeTracker.reset(),
                        r && this.setStaticParams(r),
                        this.logEvent({ name: 'SetSource', data: e ?? void 0 }),
                        !e || !t)
                    )
                        return;
                    let n = this.getState()?.playingState;
                    n !== a.PAUSE && n !== a.END && this.setBuffering(!0);
                }
                sendReportLog(e, t, r = !0) {
                    let n = t ?? this.generateReportId();
                    return (this.logEvent({ name: 'ReportLog', data: { reportId: n, reported: r, reportData: e } }), n);
                }
                generateReportId() {
                    return `${this.playerInfo.vsid}x${this.reportNumber++}`;
                }
                onExpectedBuffering({ reason: e, details: t }) {
                    return (this.checkInitBuffering(e), this.stalledController.setExpectedStalled(G(e, t)));
                }
                onSeek(e) {
                    this.setExpectedBuffering({ reason: l.Seek, details: e });
                }
                onVideoTrackChange(e) {
                    this.setExpectedBuffering({ reason: l.VideoTrackChange, details: e });
                }
                onAudioTrackChange(e) {
                    this.setExpectedBuffering({ reason: l.AudioTrackChange, details: e });
                }
                onRecover(e) {
                    this.setExpectedBuffering({ reason: l.Recover, details: e });
                }
                onMediaError(e) {
                    this.setExpectedBuffering({ reason: l.MediaError, details: e });
                }
                onNetworkStatusChange(e) {
                    this.setExpectedBuffering({ reason: l.Offline, details: e });
                }
                onRepresentationsChange(e) {
                    this.setExpectedBuffering({ reason: l.RepresentationsChange, details: e });
                }
                onLiveEdge(e) {
                    this.setExpectedBuffering({ reason: l.LiveEdge, details: e });
                }
                onAdStart(e) {
                    this.setExpectedBuffering({ reason: l.AdStart, details: e });
                }
                onAdBetween(e) {
                    this.setExpectedBuffering({ reason: l.AdBetween, details: e });
                }
                onAdEnd(e) {
                    this.setExpectedBuffering({ reason: l.AdEnd, details: e });
                }
                onLoop() {
                    this.loopEnabled && (this.logEvent({ name: 'Loop', data: { loopIndex: this.loopIndex } }), this.loopIndex++);
                }
                setLoop(e) {
                    (this.loopEnabled !== e && this.writePlayerAliveStateManually(), e || (this.loopIndex = 0), (this.loopEnabled = e));
                }
            }
        },
        94177: (e, t) => {
            'use strict';
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                !(function (e, t) {
                    for (var r in t) Object.defineProperty(e, r, { enumerable: !0, get: t[r] });
                })(t, {
                    bindSnapshot: function () {
                        return s;
                    },
                    createAsyncLocalStorage: function () {
                        return a;
                    },
                    createSnapshot: function () {
                        return o;
                    },
                }));
            let r = Object.defineProperty(Error('Invariant: AsyncLocalStorage accessed in runtime where it is not available'), '__NEXT_ERROR_CODE', {
                value: 'E504',
                enumerable: !1,
                configurable: !0,
            });
            class n {
                disable() {
                    throw r;
                }
                getStore() {}
                run() {
                    throw r;
                }
                exit() {
                    throw r;
                }
                enterWith() {
                    throw r;
                }
                static bind(e) {
                    return e;
                }
            }
            let i = 'undefined' != typeof globalThis && globalThis.AsyncLocalStorage;
            function a() {
                return i ? new i() : new n();
            }
            function s(e) {
                return i ? i.bind(e) : n.bind(e);
            }
            function o() {
                return i
                    ? i.snapshot()
                    : function (e, ...t) {
                          return e(...t);
                      };
            }
        },
        96669: (e, t, r) => {
            'use strict';
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                Object.defineProperty(t, 'workAsyncStorage', {
                    enumerable: !0,
                    get: function () {
                        return n.workAsyncStorageInstance;
                    },
                }));
            let n = r(20603);
        },
        97993: (e, t, r) => {
            'use strict';
            (r.r(t), r.d(t, { withUserID: () => n.B }));
            var n = r(85720);
        },
    },
]);
