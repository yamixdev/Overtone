(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [6335],
    {
        3099: (e) => {
            e.exports = {
                card_root: 'HorizontalCardContainer_root__YoAAP',
                root: 'Chart_root__ODed_',
                position: 'Chart_position__7UNY9',
                position_disliked: 'Chart_position_disliked__HzjC7',
                position_disabled: 'Chart_position_disabled__poZzD',
                progress: 'Chart_progress__sGj4s',
                progress_up: 'Chart_progress_up__y083c',
                progress_same: 'Chart_progress_same__Cnbdb',
                progress_down: 'Chart_progress_down__lv_ae',
                progress_crown: 'Chart_progress_crown__o__Zm',
                progress_new: 'Chart_progress_new__7DobI',
                progress_disliked: 'Chart_progress_disliked__maVAk',
                progress_disabled: 'Chart_progress_disabled__JoFqG',
                positionShimmer: 'Chart_positionShimmer__6Abak',
            };
        },
        10079: (e, t, i) => {
            'use strict';
            i.d(t, { a: () => Q });
            var a = i(88800),
                s = i(65724),
                r = i(84961),
                n = i(53548),
                l = i(2058),
                o = i(97234),
                d = i(91177),
                u = i(70598),
                c = i(46482),
                m = i(17392),
                p = i(18593),
                h = i(61691),
                _ = i(29993),
                g = i(79070),
                b = i(29832),
                A = i(52300),
                C = i(7555),
                v = i(29504),
                x = i(60757),
                N = i(29008),
                y = i(92966),
                k = i(56651),
                f = i(13946),
                S = i(43443),
                T = i(5407),
                L = i(57934),
                I = i(84384),
                O = i(4795),
                R = i(87762),
                j = i(32414),
                M = i(78940),
                w = i(55693),
                P = i(39079),
                E = i(72288),
                B = i(52726),
                D = i(86298),
                U = i(81877),
                z = i(90224),
                G = i(49738),
                F = i(91292),
                W = i(56862),
                K = i(16704),
                H = i(56446),
                V = i(36207),
                Y = i(41918);
            let q = { mainAxis: -26, alignmentAxis: -16 },
                $ = { isEnabled: !0, width: 20, height: 8, tipRadius: 2, fill: 'var(--ym-background-color-primary-enabled-tooltip)' };
            var X = i(95756),
                Z = i(28304),
                J = i.n(Z);
            let Q = (0, r.PA)((e) => {
                let {
                        className: t,
                        children: i,
                        album: r,
                        contentLinesCount: Z,
                        withLikesCount: Q,
                        withChart: ee,
                        withAddition: et = !0,
                        withArtistName: ei = !0,
                        releaseDateFormatter: ea = j.s,
                    } = e,
                    es = (0, d.D)(),
                    {
                        user: er,
                        trailer: en,
                        settings: { isMobile: el },
                        albumCPA: { isPlusCPAEnabled: eo },
                        paywall: { modal: ed },
                    } = (0, E.g)(),
                    { from: eu, utmLink: ec } = (0, I.f)({ contextId: r.id, contextType: p.K.Album, utmForPageIds: r.artistIds }),
                    { formatMessage: em, formatDate: ep } = (0, l.A)(),
                    { sendLikeSearchFeedback: eh, sendNavigateSearchFeedback: e_, sendPlaySearchFeedback: eg } = (0, w.z)(),
                    [eb, eA] = (0, n.useState)(!1),
                    [eC, ev] = (0, n.useState)(!1),
                    [ex, eN] = (0, n.useState)(!1),
                    ey = (0, u.S)(),
                    ek = (0, c.g)(),
                    ef = (0, y.K)(r),
                    eS = (0, k.A)(r),
                    eT = (0, M.Z)(r.url),
                    [eL, eI] = (0, n.useState)(!1),
                    eO = (0, L.F)(),
                    [eR, ej] = (0, n.useState)(!1),
                    eM = (0, T.P)(),
                    { pageAlbumId: ew } = (0, R.T)(),
                    eP = eo({ pageAlbumId: ew, albumId: r.id, isNonMusic: r.isNonMusic }),
                    eE = (0, O.N)(),
                    eB = r.isAvailableOnlyForPlus && !r.isUnsafeLegal && !r.isLegalRejected,
                    eD = eB && !el,
                    eU = r.isAvailable || eD || r.isAudiobook,
                    ez = (0, _.c)((e) => {
                        if ((e.stopPropagation(), eM())) return void e.preventDefault();
                        (en.openAlbumTrailer(r.id), eO(o.DomainObjectType.Album, String(r.id)));
                    }),
                    eG = r.type === h._.SINGLE ? em({ id: 'entity-names.single' }) : void 0,
                    eF = r.releaseDate ? ep(r.releaseDate, ea()) : void 0,
                    eW = ((e) => {
                        let t = e.filter((e) => !!e).join(' \xb7 ');
                        return 0 === t.length ? null : t;
                    })([null != eF ? eF : r.year, eG]),
                    eK = (0, N.r)(r.type),
                    eH = (0, n.useMemo)(() => {
                        var e;
                        let t = r.isLiked ? em({ id: 'entity-names.has-your-like' }) : '';
                        return ''
                            .concat(eK, ' ')
                            .concat(r.title, ' ')
                            .concat(null != (e = r.version) ? e : '', ' ')
                            .concat(t);
                    }, [eK, em, r.title, r.isLiked, r.version]),
                    { isPlaying: eV, togglePlay: eY } = (0, P.D)({
                        playContextParams: { contextData: { type: p.K.Album, meta: { id: r.id }, from: eu, utmLink: ec }, loadContextMeta: !0 },
                    }),
                    eq = (0, x.c)({ album: r, callback: eT }),
                    e$ = (0, x.c)({ album: r, callback: eY }),
                    eX = (0, _.c)((e) => {
                        (ey({ to: o.AppScreen.AlbumScreen }), null == e_ || e_(), eq(e));
                    }),
                    eZ = (0, _.c)(() => {
                        if (!eM()) {
                            if (eE) return void ed.open();
                            (eC || eV || (ev(!0), null == eg || eg()), e$(), eV || ek());
                        }
                    }),
                    eJ = (0, _.c)(() => {
                        (eb || r.isLiked || (eA(!0), null == eh || eh()), ef());
                    }),
                    eQ = (0, _.c)((e) => {
                        (eN(e), eI(e));
                    }),
                    e0 = (0, n.useMemo)(() => {
                        var e;
                        return (0, a.jsxs)(v.HL, {
                            className: (0, s.$)(J().title, { [J().title_withVersion]: r.version, [J().title_withChart]: ee }),
                            variant: 'div',
                            type: 'entity',
                            size: 's',
                            weight: 'medium',
                            lineClamp: 2,
                            'aria-hidden': !0,
                            'data-test-id': m.Kq.album.ALBUM_TITLE,
                            children: [
                                (0, a.jsx)(F.N, {
                                    'aria-label': ''.concat(r.title, ' ').concat(null != (e = r.version) ? e : ''),
                                    className: J().titleLink,
                                    href: r.url,
                                    tabIndex: -1,
                                    onClick: eX,
                                    'data-test-id': m.Kq.album.ALBUM_TITLE_LINK,
                                    children: r.title,
                                }),
                                r.version &&
                                    (0, a.jsx)(v.HL, {
                                        className: J().version,
                                        variant: 'span',
                                        'data-test-id': m.Kq.album.ALBUM_VERSION,
                                        children: ' '.concat(r.version),
                                    }),
                            ],
                        });
                    }, [r.title, r.url, r.version, eX, ee]),
                    e8 = (0, n.useMemo)(() => {
                        var e;
                        return (0, a.jsx)(F.N, {
                            className: J().srTitleLink,
                            href: r.url,
                            onClick: eX,
                            children: ''.concat(r.title, ' ').concat(null != (e = r.version) ? e : ''),
                        });
                    }, [r.title, r.url, r.version, eX]),
                    e9 = (0, n.useMemo)(() => {
                        var e;
                        if (null == r || null == (e = r.trailer) ? void 0 : e.isAvailable)
                            return (0, a.jsx)(
                                V.n,
                                {
                                    children: (0, a.jsx)(
                                        H.k,
                                        { className: (0, s.$)(J().trailerButton, J().control), radius: 'round', size: 's', iconSize: 'xxs', onClick: ez },
                                        r.getKey('TrailerButton'),
                                    ),
                                },
                                r.getKey('AlbumCardTrailerTooltip'),
                            );
                    }, [r, ez]),
                    e2 = (0, n.useMemo)(
                        () =>
                            (0, a.jsx)(
                                X.x,
                                {
                                    album: r,
                                    onOpenChange: eQ,
                                    open: ex,
                                    className: (0, s.$)(J().menuButton, J().control),
                                    icon: (0, a.jsx)(A.I, { size: 'xxs', variant: 'more' }),
                                    size: 's',
                                    variant: Y.z.CARD,
                                    'data-test-id': m.Kq.album.ALBUM_CONTEXT_MENU_BUTTON,
                                },
                                r.getKey('AlbumContextMenu'),
                            ),
                        [r, eQ, ex],
                    ),
                    e4 = (0, n.useCallback)(
                        () =>
                            (0, a.jsx)(
                                K.D,
                                {
                                    className: (0, s.$)(J().playButton, J().control),
                                    buttonVariant: 'default',
                                    withHover: !1,
                                    iconSize: 'xl',
                                    variant: 'filled',
                                    onClick: eZ,
                                    isPlaying: eV,
                                    disabled: eD,
                                },
                                r.getKey('PlayButton'),
                            ),
                        [eD, r, eV, eZ],
                    ),
                    e5 = (0, n.useMemo)(
                        () =>
                            eD
                                ? (0, a.jsx)(B.S, {
                                      className: J().buyPlusPopover,
                                      buttonText: em({ id: 'interface-actions.more-details' }),
                                      isNested: !0,
                                      placement: 'top-start',
                                      isOpened: eR,
                                      onOpenChange: ej,
                                      textVariant: 'album',
                                      albumTextVariant: r.type,
                                      arrowProps: $,
                                      offsetOptions: q,
                                      renderChildren: e4,
                                  })
                                : e4(),
                        [eD, eR, ej, em, e4, r.type],
                    ),
                    e1 = (0, g.L)(() => {
                        if (eD) return;
                        let e = !eP && !er.isAuthorized;
                        return (0, a.jsx)(
                            G.c,
                            {
                                className: (0, s.$)(J().likeButton, J().control),
                                isLiked: r.isLiked,
                                onClick: eJ,
                                variant: 'default',
                                size: 's',
                                iconSize: 'xxs',
                                disabled: e,
                            },
                            r.getKey('LikeButton'),
                        );
                    }),
                    e7 = (0, n.useMemo)(() => {
                        if (!eD)
                            return (0, a.jsx)(
                                W.O,
                                { onClick: eS, isPinned: r.isPinned, className: (0, s.$)(J().pinButton, J().control), withRipple: !1, isDisabled: eD },
                                r.getKey('PinButton'),
                            );
                    }, [r, eD, eS]),
                    e3 = (0, n.useMemo)(() => {
                        if (r.isAvailable || eD)
                            return (0, a.jsx)(b.hg, {
                                isVisible: ex || eL || eR,
                                className: J().controls,
                                playControl: e5,
                                likeControl: e1,
                                menuControl: e2,
                                pinControl: e7,
                                trailerControl: e9,
                            });
                    }, [r, ex, eL, e2, e9, eR, e5, e1, e7, eD]),
                    e6 = (0, n.useMemo)(
                        () =>
                            (0, a.jsx)(C.t, {
                                className: J().cover,
                                radius: 's',
                                withShadow: !0,
                                'data-test-id': m.Kq.album.ALBUM_CARD,
                                children: (0, a.jsxs)('div', {
                                    className: J().coverBlock,
                                    onClick: eX,
                                    children: [
                                        (0, a.jsx)(U.B, {
                                            className: J().image,
                                            src: r.coverUri,
                                            size: 200,
                                            fit: 'cover',
                                            alt: eH,
                                            withAvatarReplace: !0,
                                            isAvailable: eU,
                                            'aria-hidden': !0,
                                        }),
                                        eB && (0, a.jsx)(A.I, { variant: 'plusBadge', className: J().plusBadge }),
                                        e3,
                                    ],
                                }),
                            }),
                        [eX, r.coverUri, eU, eH, e3, eB],
                    );
                return (0, a.jsxs)(b.MN, {
                    ref: es,
                    className: (0, s.$)(J().root, { [J().root_withChart]: ee }, t),
                    'aria-label': eH,
                    explicitMarkComponent:
                        r.explicitDisclaimer &&
                        (0, a.jsx)(
                            z.N,
                            { className: J().explicitMark, getDescriptionTexts: r.getDescriptionTexts, variant: r.explicitDisclaimer },
                            r.getKey('AlbumCardExplicitMarkIcon'),
                        ),
                    title: e0,
                    srTitle: e8,
                    contentLinesCount: Z,
                    view: e6,
                    description:
                        ei &&
                        (0, a.jsx)(
                            f.i,
                            { className: J().artists, artists: r.artists, lineClamp: 1, linkClassName: J().artistLink, captionSize: 's' },
                            r.getKey('description'),
                        ),
                    chart:
                        ee &&
                        r.chart &&
                        (0, a.jsx)(S.t, { withIcon: !0, className: J().chart, position: r.chart.position, progress: r.chart.progress }, r.getKey('chart')),
                    'data-test-id': m.Kq.album.ALBUM_ITEM,
                    children: [
                        et &&
                            eW &&
                            (0, a.jsx)(v.HL, { className: J().addition, variant: 'div', type: 'entity', size: 's', weight: 'medium', lineClamp: 1, children: eW }),
                        Q &&
                            !!r.actualLikesCount &&
                            (0, a.jsx)(D.x, {
                                className: J().likeTextButton,
                                ariaLabel: em({ id: 'entity-names.likes-counter' }, { counter: r.actualLikesCount }),
                                likesCount: r.actualLikesCount,
                                isLiked: r.isLiked,
                                handleLikeClick: ef,
                            }),
                        i,
                    ],
                });
            });
        },
        13607: (e, t, i) => {
            'use strict';
            var a;
            (i.d(t, { _: () => a }),
                (function (e) {
                    ((e.UP = 'up'), (e.DOWN = 'down'), (e.SAME = 'same'), (e.NEW = 'new'));
                })(a || (a = {})));
        },
        14567: (e, t) => {
            (e.exports = function (e, t, a, s) {
                return JSON.stringify(e, i(t, s), a);
            }).getSerialize = i;
            function i(e, t) {
                var i = [],
                    a = [];
                return (
                    null == t &&
                        (t = function (e, t) {
                            return i[0] === t ? '[Circular ~]' : '[Circular ~.' + a.slice(0, i.indexOf(t)).join('.') + ']';
                        }),
                    function (s, r) {
                        if (i.length > 0) {
                            var n = i.indexOf(this);
                            (~n ? i.splice(n + 1) : i.push(this), ~n ? a.splice(n, 1 / 0, s) : a.push(s), ~i.indexOf(r) && (r = t.call(this, s, r)));
                        } else i.push(r);
                        return null == e ? r : e.call(this, s, r);
                    }
                );
            }
        },
        23877: (e, t, i) => {
            'use strict';
            var a;
            (i.d(t, { Q: () => s, c: () => a }),
                (function (e) {
                    ((e[(e.ERROR = 10)] = 'ERROR'),
                        (e[(e.WARNING = 20)] = 'WARNING'),
                        (e[(e.INFO = 30)] = 'INFO'),
                        (e[(e.DEBUG = 40)] = 'DEBUG'),
                        (e[(e.TRACE = 50)] = 'TRACE'));
                })(a || (a = {})));
            let s = { [a.ERROR]: 'error', [a.WARNING]: 'warn', [a.INFO]: 'info', [a.DEBUG]: 'debug', [a.TRACE]: 'trace' };
        },
        25883: (e, t, i) => {
            'use strict';
            i.d(t, { l: () => l });
            var a = i(88800),
                s = i(84961),
                r = i(33719),
                n = i(5048);
            let l = (0, s.PA)((e) => {
                let { album: t, closeToast: i } = e,
                    s = (0, n.b)(t.type);
                return (0, a.jsx)(r.k, {
                    closeToast: i,
                    entityVariant: s,
                    coverUri: t.coverUri,
                    entityUrl: t.url,
                    entityTitle: t.title,
                    isPinned: t.isPinned,
                    radius: 's',
                });
            });
        },
        28304: (e) => {
            e.exports = {
                controls: 'AlbumCard_controls__yuO40',
                cover: 'AlbumCard_cover__zXmdl',
                root: 'AlbumCard_root__vP6k4',
                srTitleLink: 'AlbumCard_srTitleLink__TxBNz',
                root_withChart: 'AlbumCard_root_withChart__J2SZv',
                artists: 'AlbumCard_artists__phKco',
                likeTextButton: 'AlbumCard_likeTextButton__2AQd9',
                coverBlock: 'AlbumCard_coverBlock__94ZzY',
                image: 'AlbumCard_image__Mm55s',
                titleLink: 'AlbumCard_titleLink__u_WLG',
                title: 'AlbumCard_title__8YvhT',
                title_withVersion: 'AlbumCard_title_withVersion__NClAp',
                title_withChart: 'AlbumCard_title_withChart__PVOiJ',
                chart: 'AlbumCard_chart__gASdj',
                version: 'AlbumCard_version__h2aJz',
                artistLink: 'AlbumCard_artistLink__uPR_2',
                playButton: 'AlbumCard_playButton__mYK9R',
                likeButton: 'AlbumCard_likeButton__9B9C0',
                menuButton: 'AlbumCard_menuButton__pxkA6',
                pinButton: 'AlbumCard_pinButton__Mdi_E',
                trailerButton: 'AlbumCard_trailerButton__typHh',
                control: 'AlbumCard_control__qx7Xh',
                plusBadge: 'AlbumCard_plusBadge__i0FkP',
                buyPlusPopover: 'AlbumCard_buyPlusPopover__Kb79C',
            };
        },
        29008: (e, t, i) => {
            'use strict';
            i.d(t, { c: () => n, r: () => l });
            var a = i(53548),
                s = i(2058),
                r = i(61691),
                n = (function (e) {
                    return ((e.PIN = 'pin'), e);
                })({});
            let l = (e, t) => {
                let { formatMessage: i } = (0, s.A)();
                return (0, a.useMemo)(() => {
                    switch (e) {
                        case r._.SINGLE:
                            return i({ id: 'entity-names.single' });
                        case r._.PODCAST:
                            return i({ id: 'entity-names.podcast' });
                        case r._.AUDIOBOOK:
                            if ('pin' === t) return i({ id: 'entity-names.book' });
                            return i({ id: 'entity-names.audio' });
                        case r._.FAIRY_TALE:
                            return i({ id: 'entity-names.fairy-tale' });
                        default:
                            return i({ id: 'entity-names.album' });
                    }
                }, [e, i, t]);
            };
        },
        32414: (e, t, i) => {
            'use strict';
            i.d(t, { s: () => a });
            let a = () => ({ year: 'numeric', month: 'long', day: 'numeric' });
        },
        41918: (e, t, i) => {
            'use strict';
            i.d(t, { z: () => a });
            var a = (function (e) {
                return ((e.PAGE = 'PAGE'), (e.CARD = 'CARD'), e);
            })({});
        },
        43443: (e, t, i) => {
            'use strict';
            i.d(t, { t: () => h });
            var a = i(88800),
                s = i(65724),
                r = i(84961),
                n = i(53548),
                l = i(2058),
                o = i(17392),
                d = i(13607),
                u = i(52300),
                c = i(29504),
                m = i(3099),
                p = i.n(m);
            let h = (0, r.PA)((e) => {
                let {
                        progress: t,
                        withIcon: i,
                        withCrownIcon: r,
                        position: m,
                        weight: h = 'normal',
                        isDisliked: _,
                        isDisabled: g,
                        className: b,
                        positionClassName: A,
                    } = e,
                    { formatMessage: C } = (0, l.A)(),
                    v = t || i,
                    x = (0, n.useMemo)(() => {
                        if (r) return 'crown';
                        switch (t) {
                            case d._.UP:
                                return 'chartUp';
                            case d._.DOWN:
                                return 'chartDown';
                            case d._.NEW:
                                return 'chartNew';
                            default:
                                return 'chartSame';
                        }
                    }, [t, r]),
                    N = (0, n.useMemo)(() => {
                        switch (t) {
                            case d._.UP:
                                return C({ id: 'entity-names.chart-up' });
                            case d._.DOWN:
                                return C({ id: 'entity-names.chart-down' });
                            case d._.NEW:
                                return C({ id: 'entity-names.chart-new' });
                            default:
                                return C({ id: 'entity-names.chart-same' });
                        }
                    }, [C, t]),
                    y = r ? 'crown' : t;
                return (0, a.jsxs)('div', {
                    className: (0, s.$)(p().root, b),
                    'data-test-id': o.OA.chart.CHART_PROGRESS,
                    children: [
                        (0, a.jsx)(c.HL, {
                            variant: 'div',
                            weight: h,
                            type: 'entity',
                            size: 'm',
                            className: (0, s.$)(p().position, A, { [p().position_disliked]: _, [p().position_disabled]: g }),
                            'data-test-id': o.OA.chart.CHART_PROGRESS_POSITION,
                            children: m,
                        }),
                        v &&
                            (0, a.jsx)(u.I, {
                                variant: x,
                                size: 'xxs',
                                'aria-label': N,
                                className: (0, s.$)(p().progress, p()['progress_'.concat(y)], { [p().progress_disliked]: _, [p().progress_disabled]: g }),
                                'data-test-id': o.OA.chart.CHART_PROGRESS_ICON,
                            }),
                    ],
                });
            });
        },
        44084: (e, t, i) => {
            'use strict';
            i.d(t, { r: () => r });
            var a = i(23877),
                s = i(74021);
            class r extends s.q {
                disableLogToConsole;
                constructor(e) {
                    (super(e), (this.disableLogToConsole = e.disableLogToConsole));
                }
                info(e, t) {
                    this.maxLogLevel >= a.c.INFO && this.logToConsole(a.c.INFO, e, t);
                }
                debug(e, t) {
                    this.maxLogLevel >= a.c.DEBUG && this.logToConsole(a.c.DEBUG, e, t);
                }
                trace(e, t) {
                    this.maxLogLevel >= a.c.TRACE && this.logToConsole(a.c.TRACE, e, t);
                }
                warn(e, t) {
                    (this.maxLogLevel >= a.c.WARNING && this.logToConsole(a.c.WARNING, e, t), this.sendToErrorBooster(a.c.WARNING, e, t));
                }
                error(e, t) {
                    (this.maxLogLevel >= a.c.ERROR && this.logToConsole(a.c.ERROR, e, t), this.sendToErrorBooster(a.c.ERROR, e, t));
                }
                log(e, t) {
                    this.logToConsole(a.c.INFO, e, t);
                }
                logToConsole(e, t, i) {
                    if (this.disableLogToConsole) return;
                    let s = a.Q[e];
                    console[s](...this.formatMessage(e, t, i));
                }
                sendToErrorBooster(e, t, i) {
                    window.Ya.Rum.logError({ message: t, level: e, additional: { data: i ? this.obfuscateData({ ...this.additionalData, ...i }) : {} } });
                }
            }
        },
        46591: (e) => {
            e.exports = {
                root: 'ArtistAlbumsPage_root__UVZDz',
                scrollContainer: 'ArtistAlbumsPage_scrollContainer__2FrjI',
                important: 'ArtistAlbumsPage_important__Id_vh',
                footer: 'ArtistAlbumsPage_footer__6Nrct',
                item: 'ArtistAlbumsPage_item__kiegh',
                content: 'ArtistAlbumsPage_content__65D6P',
            };
        },
        47450: (e, t, i) => {
            'use strict';
            i.d(t, { r: () => Z });
            var a = i(88800),
                s = i(65724),
                r = i(84961),
                n = i(53548),
                l = i(2058),
                o = i(58390),
                d = i(97234),
                u = i(59724),
                c = i(17392),
                m = i(63565),
                p = i(29993),
                h = i(29504),
                _ = i(32596),
                g = i(10079),
                b = i(96237),
                A = i(69630),
                C = i(91959),
                v = i(98427),
                x = i(46422),
                N = i(44230),
                y = i(37670),
                k = i(72288),
                f = i(87128),
                S = i(54320),
                T = i(19998),
                L = i(86790),
                I = i(60266),
                O = i(93317),
                R = i(37770),
                j = i(79418),
                M = i(81685),
                w = i(30144),
                P = i(324),
                E = i(53073),
                B = i(83418),
                D = i(46511),
                U = i(57297),
                z = i(2218),
                G = i(77863),
                F = i(45383),
                W = i(98774);
            async function K(e, t) {
                var i, a, s;
                if (!e) return { title: '', description: '', openGraph: {}, twitter: {}, appLinks: {}, other: {} };
                let r = await (0, D.W)(t.locale),
                    n = r({ id: 'metadata.artist-albums-title' }, { artistName: e.artist.name }),
                    l = r({ id: 'metadata.artist-albums-description' }, { artistName: e.artist.name });
                return {
                    robots: (0, W.G)(e.artist),
                    title: n,
                    description: l,
                    openGraph: (0, U.i)({
                        ogTitle: n,
                        ogDescription: l,
                        ogType: 'website',
                        fullUrl: null != (i = t.fullUrl) ? i : '',
                        locale: t.locale,
                        customImage: (0, B.v)({ host: t.host }),
                        siteName: r({ id: 'metadata.yandex-music' }),
                    }),
                    twitter: (0, z.H)({ cardType: G.W.SUMMARY_LARGE_IMAGE, title: n, description: l }),
                    facebook: (0, E.k)(),
                    appLinks: (0, P.X)({
                        additional: { ...t, url: null != (a = t.url) ? a : '', fullUrl: null != (s = t.fullUrl) ? s : '', host: t.host },
                        appName: r({ id: 'metadata.yandex-music' }),
                    }),
                    alternates: (0, F.S)('/artist/:artistId/albums', t.tld, { params: { artistId: e.artist.id } }),
                };
            }
            async function H(e, t) {
                var i, a, s;
                if (!e) return { title: '', description: '', openGraph: {}, twitter: {}, appLinks: {}, other: {} };
                let r = await (0, D.W)(t.locale),
                    n = r({ id: 'metadata.artist-compilations-title' }, { artistName: e.artist.name }),
                    l = r({ id: 'metadata.artist-compilations-description' }, { artistName: e.artist.name });
                return {
                    robots: (0, W.G)(e.artist),
                    title: n,
                    description: l,
                    openGraph: (0, U.i)({
                        ogTitle: n,
                        ogDescription: l,
                        ogType: 'website',
                        fullUrl: null != (i = t.fullUrl) ? i : '',
                        locale: t.locale,
                        customImage: (0, B.v)({ host: t.host }),
                        siteName: r({ id: 'metadata.yandex-music' }),
                    }),
                    twitter: (0, z.H)({ cardType: G.W.SUMMARY_LARGE_IMAGE, title: n, description: l }),
                    facebook: (0, E.k)(),
                    appLinks: (0, P.X)({
                        additional: { ...t, url: null != (a = t.url) ? a : '', fullUrl: null != (s = t.fullUrl) ? s : '', host: t.host },
                        appName: r({ id: 'metadata.yandex-music' }),
                    }),
                    alternates: (0, F.S)('/artist/:artistId/compilations', t.tld, { params: { artistId: e.artist.id } }),
                };
            }
            async function V(e, t) {
                var i, a, s;
                if (!e) return { title: '', description: '', openGraph: {}, twitter: {}, appLinks: {}, other: {} };
                let r = await (0, D.W)(t.locale),
                    n = r({ id: 'metadata.artist-discography-title' }, { artistName: e.artist.name }),
                    l = r({ id: 'metadata.artist-discography-description' }, { artistName: e.artist.name });
                return {
                    robots: (0, W.G)(e.artist),
                    title: n,
                    description: l,
                    openGraph: (0, U.i)({
                        ogTitle: n,
                        ogDescription: l,
                        ogType: 'website',
                        fullUrl: null != (i = t.fullUrl) ? i : '',
                        locale: t.locale,
                        customImage: (0, B.v)({ host: t.host }),
                        siteName: r({ id: 'metadata.yandex-music' }),
                    }),
                    twitter: (0, z.H)({ cardType: G.W.SUMMARY_LARGE_IMAGE, title: n, description: l }),
                    facebook: (0, E.k)(),
                    appLinks: (0, P.X)({
                        additional: { ...t, url: null != (a = t.url) ? a : '', fullUrl: null != (s = t.fullUrl) ? s : '', host: t.host },
                        appName: r({ id: 'metadata.yandex-music' }),
                    }),
                    alternates: (0, F.S)('/artist/:artistId/discography', t.tld, { params: { artistId: e.artist.id } }),
                };
            }
            var Y = i(27342),
                q = i(63512),
                $ = i(46591),
                X = i.n($);
            let Z = (0, r.PA)((e) => {
                var t, i, r;
                let { artistId: P, variant: E, preloadedArtist: B, preloadedAlbums: D } = e,
                    {
                        artist: U,
                        disclaimerModalState: z,
                        settings: { isMobile: G },
                    } = (0, k.g)(),
                    { formatMessage: F } = (0, l.A)(),
                    { contentScrollRef: W, setContentScrollRef: $ } = (0, N.g)(),
                    Z = (0, x.W)(),
                    J = U.albumsSubpage.isShimmerVisible ? b.r3 : U.albumsSubpage.items.length,
                    Q = (0, p.c)((e) => {
                        U.albumsSubpage.getData({ artistId: P, page: e, pageSize: b.r3, sort: { sortBy: m.g.YEAR } });
                    });
                (0, S.X)(U.albumsSubpage.pagesLoader, Q);
                let ee = (0, C.S)({ artist: null == (t = U.meta) ? void 0 : t.artist, shouldHistoryBack: !0 });
                ((0, q.G)(P),
                    (0, n.useEffect)(() => {
                        var e;
                        (null == (e = U.meta) ? void 0 : e.artist.isUnsafeLegal) && ee();
                    }, [null == (i = U.meta) ? void 0 : i.artist.isUnsafeLegal, ee]),
                    (0, Y._)(U, P),
                    (0, n.useEffect)(
                        () => () => {
                            U.albumsSubpage.reset();
                        },
                        [U, U.albumsSubpage],
                    ),
                    U.albumsSubpage.isNotFound && (0, o.notFound)(),
                    (0, y.J)(U.albumsSubpage.isResolved),
                    ((e, t) => {
                        var i;
                        let { fullscreenVideoPlayer: a } = (0, k.g)(),
                            s = null == e || null == (i = e.meta) ? void 0 : i.artist,
                            r = null == e ? void 0 : e.infoLoadingState.isLoading,
                            l = null == e ? void 0 : e.infoLoadingState.isRejected,
                            o = (0, n.useCallback)(
                                (e) => {
                                    if (l) return {};
                                    if (!s || r) return;
                                    let i = (0, M.E)(s);
                                    switch (t) {
                                        case f.h.ALBUMS:
                                            return K({ artist: i }, e);
                                        case f.h.COMPILATIONS:
                                            return H({ artist: i }, e);
                                        case f.h.DISCOGRAPHY:
                                            return V({ artist: i }, e);
                                    }
                                },
                                [s, r, l, t],
                            );
                        (0, w.C)(a.modal.isOpened ? null : o);
                    })(U, E));
                let et = (0, n.useMemo)(() => ({ Footer: () => (0, a.jsx)(I.A, { children: (0, a.jsx)(L.w, { className: X().footer }) }) }), []),
                    ei = (0, n.useMemo)(() => {
                        switch (E) {
                            case f.h.DISCOGRAPHY:
                                return F({ id: 'page.artist-discography-header' }, { artistName: U.commonSubPage.artistName });
                            case f.h.COMPILATIONS:
                                return F({ id: 'page.artist-compilations-header' }, { artistName: U.commonSubPage.artistName });
                            default:
                                return F({ id: 'page.artist-albums-header' }, { artistName: U.commonSubPage.artistName });
                        }
                    }, [U.commonSubPage.artistName, F, E]),
                    ea = (0, n.useMemo)(() => {
                        switch (E) {
                            case f.h.DISCOGRAPHY:
                                return F({ id: 'entity-names.artist-studio-albums-list' });
                            case f.h.COMPILATIONS:
                                return F({ id: 'entity-names.artist-compilations-list' });
                            default:
                                return F({ id: 'entity-names.artist-albums-list' });
                        }
                    }, [F, E]),
                    es = (0, n.useMemo)(() => {
                        switch (E) {
                            case f.h.DISCOGRAPHY:
                                return v.b.ARTIST_DISCOGRAPHY;
                            case f.h.COMPILATIONS:
                                return v.b.ARTIST_COMPILATIONS;
                            default:
                                return v.b.ARTIST_ALBUMS;
                        }
                    }, [E]),
                    er = [];
                return (P &&
                    U.albumsSubpage.isNeededToLoad &&
                    (U.albumsSubpage.setVariant(E),
                    er.push(U.albumsSubpage.getData({ artistId: P, page: 0, pageSize: b.r3, sort: { sortBy: m.g.YEAR }, preloadedAlbums: D }))),
                P && U.infoLoadingState.isNeededToLoad && er.push(U.getInfo({ artistId: P, preloadedArtist: B })),
                er.length && (0, n.use)(Promise.allSettled(er)),
                null == (r = U.meta) ? void 0 : r.artist.isLegalRejected)
                    ? (0, a.jsx)(T.M, { modalState: z })
                    : U.albumsSubpage.isRejected && !U.albumsSubpage.isNotFound
                      ? (0, a.jsx)(_.SomethingWentWrong, {})
                      : (0, a.jsx)(u.a, {
                            pageId: d.AppScreen.ArtistScreen,
                            pageIdForFrom: es,
                            mainObjectId: P,
                            mainObjectType: d.DomainObjectType.Artist,
                            children: (0, a.jsx)(A.h, {
                                scrollElement: W,
                                outerTitle: ei,
                                children: (0, a.jsxs)('div', {
                                    className: X().root,
                                    'data-test-id': c.Xk.artist.ARTIST_ALBUMS_PAGE,
                                    children: [
                                        (0, a.jsx)(O.Y, {
                                            variant: O.V.TEXT,
                                            withForwardControl: !1,
                                            withBackwardControl: Z.canBack,
                                            children: (0, a.jsx)(h.DZ, { variant: 'h1', weight: 'bold', size: 'xl', lineClamp: 1, children: ei }),
                                        }),
                                        (0, a.jsx)(j.$, {
                                            className: (0, s.$)(X().scrollContainer, X().important),
                                            listClassName: X().content,
                                            itemClassName: X().item,
                                            customComponents: et,
                                            itemContentCallback: (e) => {
                                                let t = U.albumsSubpage.items[e],
                                                    i = F({ id: 'loading-messages.entity-is-loading' }, { entityName: F({ id: 'entity-names.playlist' }) });
                                                return t
                                                    ? (0, a.jsx)(g.a, { album: t, contentLinesCount: 4 }, t.id)
                                                    : (0, a.jsx)(R.V, { 'aria-label': i, linesCount: 4 });
                                            },
                                            totalCount: J,
                                            onGetDataByPage: Q,
                                            pageSize: b.r3,
                                            totalRequests: U.albumsSubpage.requestsCount,
                                            handleRef: $,
                                            context: { listAriaLabel: ea },
                                            isMobileLayout: G,
                                            useWindowScroll: G,
                                        }),
                                    ],
                                }),
                            }),
                        });
            });
        },
        56651: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => m });
            var a = i(88800),
                s = i(96706),
                r = i(53548),
                n = i(2058),
                l = i(29595),
                o = i(74965),
                d = i(72288),
                u = i(66943),
                c = i(25883);
            let m = (e) => {
                let { user: t } = (0, d.g)(),
                    { notify: i } = (0, o.l)(),
                    { formatMessage: m } = (0, n.A)(),
                    [p, h] = (0, r.useState)(!1);
                return (0, r.useCallback)(async () => {
                    if (!t.isAuthorized) return void i((0, a.jsx)(u.h, { error: m({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: l.u.ERROR });
                    if (p) return;
                    let r = { ...(0, s.HO)(e), url: e.url, isPinned: !e.isPinned };
                    h(!0);
                    let n = await e.togglePin();
                    (h(!1),
                        n
                            ? i((0, a.jsx)(c.l, { album: r }), { containerId: l.u.INFO })
                            : i((0, a.jsx)(u.h, { error: m({ id: 'error-messages.error-during-action' }) }), { containerId: l.u.ERROR }));
                }, [e, m, i, p, t.isAuthorized]);
            };
        },
        59724: (e, t, i) => {
            'use strict';
            i.d(t, { a: () => c });
            var a = i(88800),
                s = i(53548),
                r = i(8383),
                n = i(24709),
                l = i(88966);
            let o = new WeakMap();
            class d {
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
                    let i =
                        o.get(t) ??
                        (() => {
                            let e = [],
                                t = !1,
                                i = () => {
                                    for (; e.length > 0;) e.shift()?.();
                                },
                                a = () => {
                                    t ||
                                        ((t = !0),
                                        queueMicrotask(() => {
                                            try {
                                                i();
                                            } finally {
                                                ((t = !1), e.length > 0 && a());
                                            }
                                        }));
                                };
                            return {
                                open: (e) => {
                                    (i(), e());
                                },
                                defer: (t) => {
                                    (e.push(t), a());
                                },
                            };
                        })();
                    (o.set(t, i), (this.queue = i));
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
            var u = i(97234);
            let c = (0, n.B)(
                { kind: 'provider', requiredProps: ['pageId'], pendingProps: ['mainObjectType', 'mainObjectId'], scope: 'screen' },
                ({ children: e, ...t }) => {
                    let i = (0, l.N)(),
                        n = ((e) =>
                            (!Object.hasOwn(e, 'mainObjectType') || void 0 !== e.mainObjectType) &&
                            ('string' == typeof e.mainObjectId ||
                                (!Object.hasOwn(e, 'mainObjectId') && (!Object.hasOwn(e, 'mainObjectType') || e.mainObjectType === u.DomainObjectType.NonApplicable))))(
                            t,
                        ),
                        [o, c] = (0, s.useState)(() => {
                            let e = new d(i.createScreenSession().screenViewUuid, i);
                            return { client: i, input: t, isReady: n, scope: n ? i.createScreenScope(t, e) : null, session: e };
                        });
                    if (o.client !== i || o.input.pageId !== t.pageId || o.input.skeletonId !== t.skeletonId) {
                        let s = new d(i.createScreenSession().screenViewUuid, i),
                            l = { client: i, input: t, isReady: n, scope: n ? i.createScreenScope(t, s) : null, session: s };
                        return (c(l), (0, a.jsx)(r.k, { value: l, children: e }));
                    }
                    if (
                        o.isReady !== n ||
                        o.input.mainObjectType !== t.mainObjectType ||
                        o.input.mainObjectId !== t.mainObjectId ||
                        o.input.displayReasonId !== t.displayReasonId ||
                        o.input.pageIdForFrom !== t.pageIdForFrom ||
                        o.input.pagePlacement !== t.pagePlacement ||
                        o.input.pageStyle !== t.pageStyle
                    ) {
                        let s = { ...o, input: t, isReady: n, scope: n ? i.createScreenScope(t, o.session) : null };
                        return (c(s), (0, a.jsx)(r.k, { value: s, children: e }));
                    }
                    return (0, a.jsx)(r.k, { value: o, children: e });
                },
            );
        },
        60757: (e, t, i) => {
            'use strict';
            i.d(t, { c: () => s });
            var a = i(58217);
            let s = (e) => {
                let { album: t, callback: i, shouldHistoryBack: s } = e;
                return (0, a.l)({ entity: t, callback: i, modalBehavior: void 0 === s ? void 0 : { shouldHistoryBack: s }, preventDefaultWhenSafe: !0 });
            };
        },
        63565: (e, t, i) => {
            'use strict';
            var a;
            (i.d(t, { g: () => a }),
                (function (e) {
                    ((e.RATING = 'rating'), (e.YEAR = 'year'));
                })(a || (a = {})));
        },
        74021: (e, t, i) => {
            'use strict';
            i.d(t, { q: () => o });
            var a = i(14567),
                s = i(243),
                r = i(62151),
                n = i(33396);
            let l = () => 'SECRET';
            class o {
                maxLogLevel;
                secureFields;
                additionalData;
                constructor({ additionalData: e, maxLogLevel: t, secureFields: i }) {
                    ((this.maxLogLevel = t), (this.secureFields = i), (this.additionalData = e));
                }
                formatMessage(e, t, i = {}, s) {
                    let r,
                        l = String(t instanceof Error && t.stack ? t.stack : t),
                        o = (0, n.A)({ ...this.additionalData, ...i });
                    return (Object.keys(o).length && (r = this.obfuscateData(o)), s) ? `${l} ${a(r)}` : [l, r];
                }
                obfuscateData(e) {
                    if (this.secureFields?.length) for (let t of this.secureFields) void 0 !== (0, s.A)(e, t) && (0, r.A)(e, t, l());
                    return e;
                }
            }
        },
        84218: (e) => {
            e.exports = { icon: 'CardLikes_icon__l95lW', root: 'CardLikes_root__g8ala' };
        },
        86298: (e, t, i) => {
            'use strict';
            i.d(t, { x: () => m });
            var a = i(88800),
                s = i(65724),
                r = i(2058),
                n = i(17392),
                l = i(96817),
                o = i(52300),
                d = i(29504),
                u = i(84218),
                c = i.n(u);
            let m = (e) => {
                let { className: t, isLiked: i, likesCount: u, handleLikeClick: m, ariaLabel: p } = e,
                    { formatNumber: h } = (0, r.A)();
                return (0, a.jsx)(l.$, {
                    className: (0, s.$)(c().root, t),
                    onClick: m,
                    variant: 'text',
                    withRipple: !1,
                    icon: (0, a.jsx)(o.I, { variant: i ? 'likedVariant' : 'likeVariant', size: 'xxs', className: c().icon }),
                    'aria-label': p,
                    'data-test-id': n.S7.CARD_LIKES,
                    children: (0, a.jsx)(d.HL, { variant: 'div', size: 's', type: 'entity', weight: 'medium', children: h(u) }),
                });
            };
        },
        87128: (e, t, i) => {
            'use strict';
            i.d(t, { h: () => a });
            var a = (function (e) {
                return ((e.DISCOGRAPHY = 'discography'), (e.ALBUMS = 'albums'), (e.COMPILATIONS = 'compilations'), e);
            })({});
        },
        95756: (e, t, i) => {
            'use strict';

            i.d(t, { x: () => V });
            // for PulseSync WebHost: BEGIN imports for native addon context menu items
            var pulseSyncMenuJsx = i(88800),
                pulseSyncMenuItems = i(19934),
                pulseSyncMenuIcons = i(52300);
            // for PulseSync WebHost: END imports for native addon context menu items
            var a = i(88800),
                s = i(84961),
                r = i(53548),
                n = i(2058),
                l = i(97234),
                o = i(17392),
                d = i(18593),
                u = i(29993),
                c = i(19934),
                m = i(18143),
                p = i(29595),
                h = i(74965),
                _ = i(72288),
                g = i(66943),
                b = i(92966),
                A = i(56651),
                C = i(48749),
                v = i(22505),
                x = i(5407),
                N = i(64284),
                y = i(98427),
                k = i(57934),
                f = i(84384),
                S = i(9618),
                T = i(87762),
                L = i(95210),
                I = i(47964),
                O = i(46936),
                R = i(97956),
                j = i(98953),
                M = i(32721),
                w = i(18130),
                P = i(88969),
                E = i(52300);
            let B = (0, s.PA)((e) => {
                let { isFinished: t, onClick: i, className: s } = e,
                    { user: n } = (0, _.g)(),
                    l = (0, r.useMemo)(
                        () => (t ? (0, a.jsx)(P.A, { id: 'interface-actions.mark-all-non-listened' }) : (0, a.jsx)(P.A, { id: 'interface-actions.mark-all-listened' })),
                        [t],
                    );
                return (0, a.jsx)(c.Dr, {
                    className: s,
                    onClick: i,
                    icon: (0, a.jsx)(E.I, { variant: 'check', size: 'xxs' }),
                    disabled: !n.isAuthorized,
                    'data-test-id': o.S7.CONTEXT_MENU_MARK_ALL_LISTENED_BUTTON,
                    children: l,
                });
            });
            var D = i(93091),
                U = i(27817),
                z = i(74064),
                G = i(44988),
                F = i(15425),
                W = i(81066),
                K = i(18278),
                H = i(41918);
            // for PulseSync: BEGIN download-to-file action in the album context menu
            var pulseSyncMst = i(5120);
            let pulseSyncDownloadAlbumToFile = (0, s.PA)((e) => {
                let { album: t } = e,
                    i = (0, r.useCallback)(async () => {
                        try {
                            let { albumResource: e, modelActionsLogger: i } = (0, pulseSyncMst._$)(t),
                                r = await e.getAlbumWithTracksIds({
                                    albumId: t.id,
                                    resumeStream: !1,
                                }),
                                s = (r?.volumes || [])
                                    .flat()
                                    .map((e) => (e?.id ? ''.concat(e.id, ':').concat(t.id) : null))
                                    .filter(Boolean),
                                a = Array.isArray(t.artists)
                                    ? t.artists
                                          .map((e) => e.name)
                                          .filter(Boolean)
                                          .join(', ')
                                    : t.artistName,
                                n = [t.title];
                            (['album', 'single'].includes(t.type ?? 'album') && a && n.unshift(a),
                                s.length && window.musicDesktop?.pulsesync.downloads.tracks?.(s, t.type ?? 'album', n.join(' — ')));
                        } catch (e) {
                            try {
                                (0, pulseSyncMst._$)(t).modelActionsLogger.error(e);
                            } catch {}
                        }
                    }, [t]);
                return (0, a.jsx)(c.Dr, {
                    onClick: i,
                    disabled: !t?.id,
                    icon: (0, a.jsx)(E.I, {
                        variant: 'download',
                        size: 'xxs',
                    }),
                    children: 'Скачать в файл',
                });
            });
            // for PulseSync: END download-to-file action in the album context menu
            let V = (0, s.PA)((e) => {
                // for PulseSync WebHost: BEGIN refresh the album menu when native addon slots change
                let [, pulseSyncSetAlbumMenuRevision] = (0, r.useState)(0);
                (0, r.useEffect)(() => {
                    const onNativeSlotChange = (event) => {
                        if (event.detail === 'albumContextMenu') pulseSyncSetAlbumMenuRevision((revision) => revision + 1);
                    };
                    document.addEventListener('pulsesync:native-slot-change', onNativeSlotChange);
                    pulseSyncSetAlbumMenuRevision((revision) => revision + 1);
                    return () => document.removeEventListener('pulsesync:native-slot-change', onNativeSlotChange);
                }, []);
                // for PulseSync WebHost: END refresh the album menu when native addon slots change
                var t, i;
                let { album: s, children: P, onOpenChange: E, open: V, wrapperClassName: Y, variant: q, ...$ } = e,
                    { shouldShowBuySubscriptionModal: X, showBuySubscriptionModal: Z } = (0, S.q)(),
                    {
                        settings: { isMobile: J },
                        trailer: Q,
                        user: ee,
                        experiments: et,
                        albumCPA: { isPlusCPAEnabled: ei, isPlusCPAPlayerBarEnabled: ea },
                    } = (0, _.g)(),
                    es = (0, b.K)(s),
                    er = (0, A.A)(s),
                    en = (0, k.F)(),
                    el = ''.concat(N.U.ALBUM, '-').concat(s.id),
                    eo = s.isNonMusic && q === H.z.PAGE,
                    ed = et.checkExperiment(R.z.WebEditorsFeatures, 'on'),
                    eu = !s.isNonMusic && !et.checkExperiment(R.z.WebNextProductWithoutRecommendation, 'on'),
                    { formatMessage: ec } = (0, n.A)(),
                    em = (0, x.P)(),
                    { pageAlbumId: ep } = (0, T.T)(),
                    eh = ei({ pageAlbumId: ep, albumId: s.id, isNonMusic: s.isNonMusic }),
                    e_ = ea(s.id, s.isNonMusic),
                    eg = (() => {
                        let { user: e, album: t, fullscreenPlayer: i } = (0, _.g)(),
                            { notify: s } = (0, h.l)(),
                            { formatMessage: l } = (0, n.A)();
                        return (0, r.useCallback)(async () => {
                            var r, n;
                            if (!t) return;
                            let o = i.isOpened ? p.u.FULLSCREEN_ERROR : p.u.ERROR;
                            return e.isAuthorized
                                ? (await t.setListeningFinishedStatus()) !== m.T.OK
                                    ? void s((0, a.jsx)(g.h, { error: l({ id: 'error-messages.error-during-action' }) }), { containerId: o })
                                    : void (null == (n = t.meta) || n.updateFinished(!(null == (r = t.meta) ? void 0 : r.listeningFinished)))
                                : void s((0, a.jsx)(g.h, { error: l({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: o });
                        }, [l, s, t, e.isAuthorized, i.isOpened]);
                    })(),
                    { shareLink: eb, pathname: eA } = (0, w.b)('/album/:albumId', { params: { albumId: s.id } }),
                    eC = (0, C.A)({ entityVariant: O.D.ALBUM, urlParams: { id: s.id } }),
                    { isPlaying: ev, togglePlay: ex } = (0, I.B)({
                        seeds: null != (i = null == s ? void 0 : s.seeds) ? i : [],
                        pageIdForFrom: y.b.RADIO,
                        blockIdForFrom: el,
                        parentContextId: s.id,
                    }),
                    { utmLink: eN } = (0, f.f)({ blockId: N.U.ALBUM, contextType: d.K.Album, contextId: null == s ? void 0 : s.id }),
                    ey = (0, u.c)(() => {
                        if (X && ee.isAuthorized) return void Z();
                        !em() && (ev || ex());
                    }),
                    ek = (0, u.c)(() => {
                        if (X && !e_) return void Z();
                        em() || (Q.setUtmLink(eN), Q.openAlbumTrailer(s.id), en(l.DomainObjectType.Album, String(s.id)));
                    });
                (0, L.N)(V);
                let ef = (0, r.useMemo)(() => {
                        if (!J) return (0, a.jsx)(U.L, { onClick: er, isPinned: s.isPinned });
                    }, [s.isPinned, er, J]),
                    eS = (0, r.useMemo)(() => {
                        let e = !eh && !ee.isAuthorized;
                        return s.isNonMusic
                            ? (0, a.jsx)(G.U, { onClick: es, isLiked: s.isLiked, albumType: s.type })
                            : (0, a.jsx)(D.T, { onClick: es, isLiked: s.isLiked, disabled: e });
                    }, [s.isLiked, s.type, es, s.isNonMusic, ee.isAuthorized, eh]),
                    eT = (0, r.useMemo)(() => {
                        var e;
                        if (!s.isNonMusic && (null == (e = s.trailer) ? void 0 : e.isAvailable)) return (0, a.jsx)(F.N, { onClick: ek, disabled: !s.isAvailable });
                    }, [s.isAvailable, null == (t = s.trailer) ? void 0 : t.isAvailable, s.isNonMusic, ek]),
                    eL = (0, r.useMemo)(() => {
                        if (eu) return (0, a.jsx)(W.C, { onClick: ey, disabled: !s.isAvailable || (e_ && J), variant: M.I.ALBUM, onOpenMenuChange: E });
                    }, [s.isAvailable, ey, eu, E, e_, J]),
                    eI = { variant: j.Y.ALBUM, id: s.id, title: s.title, path: eA, albumArtistName: s.artistName, albumArtistId: s.artistId };
                // for PulseSync WebHost: BEGIN album context and native addon menu item rendering
                let pulseSyncInjectAlbumMenuItems = (items) =>
                    window.pulsesyncApi?.injectNativeSlotItems?.('albumContextMenu', items, {
                        eventDetail: {
                            id: String(s.id),
                            url: eA,
                            ...(s.title
                                ? {
                                      title: String(s.title),
                                  }
                                : {}),
                        },
                        renderItem: ({ key, payload, activate }) => {
                            const label = String(payload?.label ?? '').trim(),
                                icon = String(payload?.icon ?? '').trim();
                            if (!label || !icon) return null;
                            return (0, pulseSyncMenuJsx.jsx)(
                                pulseSyncMenuItems.Dr,
                                {
                                    icon: (0, pulseSyncMenuJsx.jsx)(pulseSyncMenuIcons.I, {
                                        variant: icon,
                                        size: 'xxs',
                                    }),
                                    onClick: () => {
                                        (activate(), E(!1));
                                    },
                                    children: label,
                                    'data-pulsesync-addon-menu-item': '',
                                },
                                key,
                            );
                        },
                    }) ?? items;
                // for PulseSync WebHost: END album context and native addon menu item rendering
                return (0, a.jsxs)(c.W1, {
                    isMobile: J,
                    offsetOptions: 10,
                    open: V,
                    onOpenChange: E,
                    ariaLabel: ec({ id: 'interface-actions.context-menu' }),
                    wrapperClassName: Y,
                    containerDataTestId: o.Kq.album.ALBUM_CONTEXT_MENU,
                    ...$,
                    // for PulseSync WebHost: BEGIN inject native addon items into the album context menu
                    children: pulseSyncInjectAlbumMenuItems([
                        J && (0, a.jsx)(K.C, { getDescriptionTexts: s.getDescriptionTexts, entityId: s.id }),
                        ed && (0, a.jsx)(v.d, { entityVariant: O.D.ARTIST, adminUrl: eC }),
                        ef,
                        eS,
                        eT,
                        eL,
                        // for PulseSync: BEGIN insert the album download-to-file menu action
                        (0, a.jsx)(pulseSyncDownloadAlbumToFile, { album: s }),
                        // for PulseSync: END insert the album download-to-file menu action
                        P,
                        eo && (0, a.jsx)(B, { onClick: eg, isFinished: s.listeningFinished }),
                        (0, a.jsx)(z.H, { shareLink: eb, entityMeta: eI }),
                    ]),
                    // for PulseSync WebHost: END inject native addon items into the album context menu
                });
            });
        },
    },
]);
