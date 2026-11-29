(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [7312],
    {
        43054: (e, t, a) => {
            'use strict';
            a.d(t, { s: () => s });
            var n = a(53548),
                l = a(23480);
            let s = () => {
                let e = (0, n.useContext)(l.I);
                return (0, n.useMemo)(() => (e ? { evgenInstance: e } : null), [e]);
            };
        },
        44230: (e, t, a) => {
            'use strict';
            a.d(t, { M: () => l, g: () => s });
            var n = a(53548);
            let l = (0, n.createContext)({
                    contentRef: null,
                    defaultLayoutRef: null,
                    contentRootRef: null,
                    contentScrollRef: null,
                    sideBannerRef: null,
                    playlistStickyFiltersRef: null,
                    playlistStaticFiltersRef: null,
                    compositePlayerBarRef: null,
                    paywallRef: null,
                    setDefaultLayoutRef: () => {},
                    setContentRef: () => {},
                    setContentRootRef: () => {},
                    setSideBannerRef: () => {},
                    setContentScrollRef: () => {},
                    setPlaylistStickyFiltersRef: () => {},
                    setPlaylistStaticFiltersRef: () => {},
                    setCompositePlayerBarRef: () => {},
                    setPaywallRef: () => {},
                }),
                s = () => (0, n.useContext)(l);
        },
        46777: (e, t, a) => {
            'use strict';
            a.d(t, { J: () => r });
            var n = a(55482),
                l = a(53548),
                s = a(46422);
            let r = (e) => {
                let t = (0, s.W)(),
                    a = (0, l.useMemo)(
                        () =>
                            (0, n.A)(() => {
                                if (e && !t.canBack) return void t.replaceState({ href: e });
                                null == t || t.back();
                            }, 200),
                        [t, e],
                    ),
                    r = (0, l.useMemo)(
                        () =>
                            (0, n.A)(() => {
                                null == t || t.forward();
                            }, 200),
                        [t],
                    );
                return { canBack: !!e || t.canBack, canForward: t.canForward, moveBack: a, moveForward: r };
            };
        },
        49116: (e, t, a) => {
            Promise.resolve().then(a.bind(a, 32596));
        },
        50320: (e) => {
            e.exports = { root: 'NavigationControls_root__V2A3_' };
        },
        56248: (e, t, a) => {
            'use strict';
            a.d(t, { L: () => x });
            var n = a(88800),
                l = a(65724),
                s = a(84961),
                r = a(53548),
                i = a(2058),
                o = a(17392),
                u = a(29993),
                c = a(96817),
                f = a(52300),
                d = a(46777),
                R = a(50320),
                v = a.n(R);
            let x = (0, s.PA)((e) => {
                let {
                        withBackwardControl: t = !0,
                        withForwardControl: a = !0,
                        shouldFocusOnMount: s = !0,
                        className: R,
                        withBackwardFallback: x,
                        buttonSize: _ = 'xxs',
                        onBackwardClick: p,
                    } = e,
                    { formatMessage: A } = (0, i.A)(),
                    { canBack: C, canForward: N, moveBack: g, moveForward: k } = (0, d.J)(x),
                    y = (0, r.useRef)(null),
                    w = (0, u.c)((e) => {
                        if ((e.stopPropagation(), p)) return void p();
                        g();
                    }),
                    B = (0, u.c)((e) => {
                        (e.stopPropagation(), k());
                    });
                return (
                    (0, r.useEffect)(() => {
                        s && y.current && C && y.current.focus();
                    }, [C]),
                    (0, n.jsxs)('div', {
                        className: (0, l.$)(v().root, R),
                        'data-test-id': o.Kq.navigation.NAVIGATION_CONTROLS,
                        children: [
                            t &&
                                (0, n.jsx)(c.$, {
                                    ref: y,
                                    'aria-label': A({ id: 'navigation.go-back' }),
                                    radius: 'round',
                                    disabled: !C,
                                    size: _,
                                    icon: (0, n.jsx)(f.I, { size: 'xxs', variant: 'arrowLeft' }),
                                    onClick: w,
                                    'data-test-id': o.Kq.navigation.NAVIGATION_BACKWARD_BUTTON,
                                }),
                            a &&
                                (0, n.jsx)(c.$, {
                                    'aria-label': A({ id: 'navigation.go-forward' }),
                                    radius: 'round',
                                    disabled: !N,
                                    size: _,
                                    icon: (0, n.jsx)(f.I, { size: 'xxs', variant: 'arrowRight' }),
                                    onClick: B,
                                    'data-test-id': o.Kq.navigation.NAVIGATION_FORWARD_BUTTON,
                                }),
                        ],
                    })
                );
            });
        },
    },
    (e) => {
        (e.O(0, [9904, 8649, 6706, 4771, 2662, 6904, 1898, 2058, 3578, 8628, 7894, 4732, 9087, 1598, 1928, 2596, 763, 2670, 7358], () => e((e.s = 49116))),
            (_N_E = e.O()));
    },
]);
