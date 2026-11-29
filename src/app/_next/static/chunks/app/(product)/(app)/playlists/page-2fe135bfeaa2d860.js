(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [8134],
    {
        39608: (e) => {
            e.exports = { root: 'PlaylistShimmersPage_root__RsNRj', header: 'PlaylistShimmersPage_header__vm4q3' };
        },
        51329: (e, s, a) => {
            Promise.resolve().then(a.bind(a, 93849));
        },
        93849: (e, s, a) => {
            'use strict';
            (a.r(s), a.d(s, { default: () => m }));
            var t = a(88800),
                r = a(53548),
                i = a(58390),
                l = a(23942),
                n = a(88894),
                f = a(93317),
                u = a(39608),
                h = a.n(u);
            let c = () => (0, t.jsxs)('div', { className: h().root, children: [(0, t.jsx)(f.Y, { className: h().header }), (0, t.jsx)(n.c, { isActive: !0 })] }),
                d = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,
                o = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i,
                _ = /^[a-z]{2}\.$/i,
                m = () => {
                    let e = (0, i.useSearchParams)().get('playlistUuid');
                    return (
                        (e &&
                            (function (e) {
                                if (!e || (36 !== e.length && 39 !== e.length)) return !1;
                                if (39 === e.length) {
                                    let s = e.substring(0, 3),
                                        a = e.substring(3);
                                    return _.test(s) && d.test(a);
                                }
                                return o.test(e);
                            })(e)) ||
                            (0, i.notFound)(),
                        (0, t.jsxs)(r.Suspense, { fallback: (0, t.jsx)(c, {}), children: [(0, t.jsx)(l.S, { playlistUuid: e }), ';'] })
                    );
                };
        },
    },
    (e) => {
        (e.O(
            0,
            [
                9904, 8649, 5887, 918, 1833, 7384, 1191, 323, 8194, 7933, 2803, 8655, 3005, 7333, 2285, 3134, 6582, 4705, 6706, 4771, 1311, 5201, 2662, 6904, 1898, 2058,
                3578, 8628, 4033, 8283, 2363, 5151, 8095, 6379, 9380, 7618, 4732, 9087, 1598, 1928, 943, 9124, 900, 9934, 2470, 7670, 4441, 6374, 2088, 8979, 818, 7053,
                4322, 3300, 5823, 4244, 4683, 2690, 6305, 763, 2670, 7358,
            ],
            () => e((e.s = 51329)),
        ),
            (_N_E = e.O()));
    },
]);
