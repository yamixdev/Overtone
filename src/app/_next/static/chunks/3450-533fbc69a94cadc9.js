'use strict';
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [3450],
    {
        7865: (t, e, r) => {
            r.d(e, { A: () => a });
            var n = r(3176),
                o = r(30918);
            let a = function (t) {
                if (!(0, o.A)(t)) return !1;
                var e = (0, n.A)(t);
                return '[object Function]' == e || '[object GeneratorFunction]' == e || '[object AsyncFunction]' == e || '[object Proxy]' == e;
            };
        },
        12284: (t, e, r) => {
            r.d(e, { A: () => n });
            let n = function (t, e) {
                return function (r) {
                    return t(e(r));
                };
            };
        },
        12734: (t, e, r) => {
            r.d(e, { A: () => a });
            var n = r(18354),
                o = r(2374);
            let a = (0, n.A)(o.A, 'Set');
        },
        14351: (t, e, r) => {
            r.d(e, { A: () => s });
            var n = r(87070),
                o = r(66888),
                a = (0, r(12284).A)(Object.keys, Object),
                i = Object.prototype.hasOwnProperty;
            let u = function (t) {
                if (!(0, o.A)(t)) return a(t);
                var e = [];
                for (var r in Object(t)) i.call(t, r) && 'constructor' != r && e.push(r);
                return e;
            };
            var c = r(83169);
            let s = function (t) {
                return (0, c.A)(t) ? (0, n.A)(t) : u(t);
            };
        },
        15966: (t, e, r) => {
            r.d(e, { A: () => u });
            var n = r(11475),
                o = 'object' == typeof exports && exports && !exports.nodeType && exports,
                a = o && 'object' == typeof module && module && !module.nodeType && module,
                i = a && a.exports === o && n.A.process;
            let u = (function () {
                try {
                    var t = a && a.require && a.require('util').types;
                    if (t) return t;
                    return i && i.binding && i.binding('util');
                } catch (t) {}
            })();
        },
        18354: (t, e, r) => {
            r.d(e, { A: () => d });
            var n = r(7865),
                o = r(2374).A['__core-js_shared__'],
                a = (function () {
                    var t = /[^.]+$/.exec((o && o.keys && o.keys.IE_PROTO) || '');
                    return t ? 'Symbol(src)_1.' + t : '';
                })(),
                i = r(30918),
                u = r(26218),
                c = /^\[object .+?Constructor\]$/,
                s = Object.prototype,
                l = Function.prototype.toString,
                p = s.hasOwnProperty,
                f = RegExp(
                    '^' +
                        l
                            .call(p)
                            .replace(/[\\^$.*+?()[\]{}|]/g, '\\$&')
                            .replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, '$1.*?') +
                        '$',
                );
            let A = function (t) {
                    return !!(0, i.A)(t) && (!a || !(a in t)) && ((0, n.A)(t) ? f : c).test((0, u.A)(t));
                },
                d = function (t, e) {
                    var r = null == t ? void 0 : t[e];
                    return A(r) ? r : void 0;
                };
        },
        19642: (t, e, r) => {
            r.d(e, { A: () => o });
            var n = /^(?:0|[1-9]\d*)$/;
            let o = function (t, e) {
                var r = typeof t;
                return !!(e = null == e ? 0x1fffffffffffff : e) && ('number' == r || ('symbol' != r && n.test(t))) && t > -1 && t % 1 == 0 && t < e;
            };
        },
        21022: (t, e, r) => {
            r.d(e, { A: () => n });
            let n = function (t) {
                return function (e) {
                    return t(e);
                };
            };
        },
        21991: (t, e, r) => {
            r.d(e, { A: () => n });
            let n = r(2374).A.Uint8Array;
        },
        22055: (t, e, r) => {
            r.d(e, { A: () => O });
            var n = r(18354),
                o = r(2374),
                a = (0, n.A)(o.A, 'DataView'),
                i = r(79712),
                u = (0, n.A)(o.A, 'Promise'),
                c = r(12734),
                s = (0, n.A)(o.A, 'WeakMap'),
                l = r(3176),
                p = r(26218),
                f = '[object Map]',
                A = '[object Promise]',
                d = '[object Set]',
                h = '[object WeakMap]',
                _ = '[object DataView]',
                y = (0, p.A)(a),
                b = (0, p.A)(i.A),
                v = (0, p.A)(u),
                j = (0, p.A)(c.A),
                g = (0, p.A)(s),
                m = l.A;
            ((a && m(new a(new ArrayBuffer(1))) != _) ||
                (i.A && m(new i.A()) != f) ||
                (u && m(u.resolve()) != A) ||
                (c.A && m(new c.A()) != d) ||
                (s && m(new s()) != h)) &&
                (m = function (t) {
                    var e = (0, l.A)(t),
                        r = '[object Object]' == e ? t.constructor : void 0,
                        n = r ? (0, p.A)(r) : '';
                    if (n)
                        switch (n) {
                            case y:
                                return _;
                            case b:
                                return f;
                            case v:
                                return A;
                            case j:
                                return d;
                            case g:
                                return h;
                        }
                    return e;
                });
            let O = m;
        },
        24954: (t, e, r) => {
            r.d(e, { A: () => n });
            let n = function () {
                return [];
            };
        },
        26218: (t, e, r) => {
            r.d(e, { A: () => o });
            var n = Function.prototype.toString;
            let o = function (t) {
                if (null != t) {
                    try {
                        return n.call(t);
                    } catch (t) {}
                    try {
                        return t + '';
                    } catch (t) {}
                }
                return '';
            };
        },
        28379: (t, e, r) => {
            r.d(e, { A: () => u });
            var n = r(91609),
                o = r(79712),
                a = r(69579);
            function i(t) {
                var e = (this.__data__ = new n.A(t));
                this.size = e.size;
            }
            ((i.prototype.clear = function () {
                ((this.__data__ = new n.A()), (this.size = 0));
            }),
                (i.prototype.delete = function (t) {
                    var e = this.__data__,
                        r = e.delete(t);
                    return ((this.size = e.size), r);
                }),
                (i.prototype.get = function (t) {
                    return this.__data__.get(t);
                }),
                (i.prototype.has = function (t) {
                    return this.__data__.has(t);
                }),
                (i.prototype.set = function (t, e) {
                    var r = this.__data__;
                    if (r instanceof n.A) {
                        var i = r.__data__;
                        if (!o.A || i.length < 199) return (i.push([t, e]), (this.size = ++r.size), this);
                        r = this.__data__ = new a.A(i);
                    }
                    return (r.set(t, e), (this.size = r.size), this);
                }));
            let u = i;
        },
        33781: (t, e, r) => {
            r.d(e, { A: () => i });
            var n = r(34440),
                o = r(88141),
                a = r(14351);
            let i = function (t) {
                return (0, n.A)(t, a.A, o.A);
            };
        },
        34440: (t, e, r) => {
            r.d(e, { A: () => a });
            var n = r(86407),
                o = r(88710);
            let a = function (t, e, r) {
                var a = e(t);
                return (0, o.A)(t) ? a : (0, n.A)(a, r(t));
            };
        },
        44815: (t, e, r) => {
            r.d(e, { A: () => n });
            let n = function (t, e) {
                return t === e || (t != t && e != e);
            };
        },
        54020: (t, e, r) => {
            let n;
            r.d(e, { A: () => u });
            let o = { randomUUID: 'undefined' != typeof crypto && crypto.randomUUID && crypto.randomUUID.bind(crypto) },
                a = new Uint8Array(16),
                i = [];
            for (let t = 0; t < 256; ++t) i.push((t + 256).toString(16).slice(1));
            let u = function (t, e, r) {
                if (o.randomUUID && !e && !t) return o.randomUUID();
                let u =
                    (t = t || {}).random ||
                    (
                        t.rng ||
                        function () {
                            if (!n && !(n = 'undefined' != typeof crypto && crypto.getRandomValues && crypto.getRandomValues.bind(crypto)))
                                throw Error('crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported');
                            return n(a);
                        }
                    )();
                if (((u[6] = (15 & u[6]) | 64), (u[8] = (63 & u[8]) | 128), e)) {
                    r = r || 0;
                    for (let t = 0; t < 16; ++t) e[r + t] = u[t];
                    return e;
                }
                return (function (t, e = 0) {
                    return (
                        i[t[e + 0]] +
                        i[t[e + 1]] +
                        i[t[e + 2]] +
                        i[t[e + 3]] +
                        '-' +
                        i[t[e + 4]] +
                        i[t[e + 5]] +
                        '-' +
                        i[t[e + 6]] +
                        i[t[e + 7]] +
                        '-' +
                        i[t[e + 8]] +
                        i[t[e + 9]] +
                        '-' +
                        i[t[e + 10]] +
                        i[t[e + 11]] +
                        i[t[e + 12]] +
                        i[t[e + 13]] +
                        i[t[e + 14]] +
                        i[t[e + 15]]
                    );
                })(u);
            };
        },
        61759: (t, e, r) => {
            r.d(e, { A: () => u });
            var n = r(2374),
                o = 'object' == typeof exports && exports && !exports.nodeType && exports,
                a = o && 'object' == typeof module && module && !module.nodeType && module,
                i = a && a.exports === o ? n.A.Buffer : void 0;
            let u =
                (i ? i.isBuffer : void 0) ||
                function () {
                    return !1;
                };
        },
        64664: (t, e, r) => {
            r.d(e, { A: () => l });
            var n = r(3176),
                o = r(82305),
                a = r(50273),
                i = {};
            ((i['[object Float32Array]'] =
                i['[object Float64Array]'] =
                i['[object Int8Array]'] =
                i['[object Int16Array]'] =
                i['[object Int32Array]'] =
                i['[object Uint8Array]'] =
                i['[object Uint8ClampedArray]'] =
                i['[object Uint16Array]'] =
                i['[object Uint32Array]'] =
                    !0),
                (i['[object Arguments]'] =
                    i['[object Array]'] =
                    i['[object ArrayBuffer]'] =
                    i['[object Boolean]'] =
                    i['[object DataView]'] =
                    i['[object Date]'] =
                    i['[object Error]'] =
                    i['[object Function]'] =
                    i['[object Map]'] =
                    i['[object Number]'] =
                    i['[object Object]'] =
                    i['[object RegExp]'] =
                    i['[object Set]'] =
                    i['[object String]'] =
                    i['[object WeakMap]'] =
                        !1));
            var u = r(21022),
                c = r(15966),
                s = c.A && c.A.isTypedArray;
            let l = s
                ? (0, u.A)(s)
                : function (t) {
                      return (0, a.A)(t) && (0, o.A)(t.length) && !!i[(0, n.A)(t)];
                  };
        },
        65840: (t, e, r) => {
            r.d(e, { L: () => n });
            var n = (t) => t();
        },
        66888: (t, e, r) => {
            r.d(e, { A: () => o });
            var n = Object.prototype;
            let o = function (t) {
                var e = t && t.constructor;
                return t === (('function' == typeof e && e.prototype) || n);
            };
        },
        69579: (t, e, r) => {
            r.d(e, { A: () => f });
            var n = (0, r(18354).A)(Object, 'create'),
                o = Object.prototype.hasOwnProperty,
                a = Object.prototype.hasOwnProperty;
            function i(t) {
                var e = -1,
                    r = null == t ? 0 : t.length;
                for (this.clear(); ++e < r;) {
                    var n = t[e];
                    this.set(n[0], n[1]);
                }
            }
            ((i.prototype.clear = function () {
                ((this.__data__ = n ? n(null) : {}), (this.size = 0));
            }),
                (i.prototype.delete = function (t) {
                    var e = this.has(t) && delete this.__data__[t];
                    return ((this.size -= !!e), e);
                }),
                (i.prototype.get = function (t) {
                    var e = this.__data__;
                    if (n) {
                        var r = e[t];
                        return '__lodash_hash_undefined__' === r ? void 0 : r;
                    }
                    return o.call(e, t) ? e[t] : void 0;
                }),
                (i.prototype.has = function (t) {
                    var e = this.__data__;
                    return n ? void 0 !== e[t] : a.call(e, t);
                }),
                (i.prototype.set = function (t, e) {
                    var r = this.__data__;
                    return ((this.size += +!this.has(t)), (r[t] = n && void 0 === e ? '__lodash_hash_undefined__' : e), this);
                }));
            var u = r(91609),
                c = r(79712);
            let s = function (t) {
                    var e = typeof t;
                    return 'string' == e || 'number' == e || 'symbol' == e || 'boolean' == e ? '__proto__' !== t : null === t;
                },
                l = function (t, e) {
                    var r = t.__data__;
                    return s(e) ? r['string' == typeof e ? 'string' : 'hash'] : r.map;
                };
            function p(t) {
                var e = -1,
                    r = null == t ? 0 : t.length;
                for (this.clear(); ++e < r;) {
                    var n = t[e];
                    this.set(n[0], n[1]);
                }
            }
            ((p.prototype.clear = function () {
                ((this.size = 0), (this.__data__ = { hash: new i(), map: new (c.A || u.A)(), string: new i() }));
            }),
                (p.prototype.delete = function (t) {
                    var e = l(this, t).delete(t);
                    return ((this.size -= !!e), e);
                }),
                (p.prototype.get = function (t) {
                    return l(this, t).get(t);
                }),
                (p.prototype.has = function (t) {
                    return l(this, t).has(t);
                }),
                (p.prototype.set = function (t, e) {
                    var r = l(this, t),
                        n = r.size;
                    return (r.set(t, e), (this.size += +(r.size != n)), this);
                }));
            let f = p;
        },
        79712: (t, e, r) => {
            r.d(e, { A: () => a });
            var n = r(18354),
                o = r(2374);
            let a = (0, n.A)(o.A, 'Map');
        },
        82305: (t, e, r) => {
            r.d(e, { A: () => n });
            let n = function (t) {
                return 'number' == typeof t && t > -1 && t % 1 == 0 && t <= 0x1fffffffffffff;
            };
        },
        83169: (t, e, r) => {
            r.d(e, { A: () => a });
            var n = r(7865),
                o = r(82305);
            let a = function (t) {
                return null != t && (0, o.A)(t.length) && !(0, n.A)(t);
            };
        },
        84434: (t, e, r) => {
            r.d(e, { A: () => s });
            var n = r(3176),
                o = r(50273);
            let a = function (t) {
                return (0, o.A)(t) && '[object Arguments]' == (0, n.A)(t);
            };
            var i = Object.prototype,
                u = i.hasOwnProperty,
                c = i.propertyIsEnumerable;
            let s = a(
                (function () {
                    return arguments;
                })(),
            )
                ? a
                : function (t) {
                      return (0, o.A)(t) && u.call(t, 'callee') && !c.call(t, 'callee');
                  };
        },
        86407: (t, e, r) => {
            r.d(e, { A: () => n });
            let n = function (t, e) {
                for (var r = -1, n = e.length, o = t.length; ++r < n;) t[o + r] = e[r];
                return t;
            };
        },
        87070: (t, e, r) => {
            r.d(e, { A: () => l });
            let n = function (t, e) {
                for (var r = -1, n = Array(t); ++r < t;) n[r] = e(r);
                return n;
            };
            var o = r(84434),
                a = r(88710),
                i = r(61759),
                u = r(19642),
                c = r(64664),
                s = Object.prototype.hasOwnProperty;
            let l = function (t, e) {
                var r = (0, a.A)(t),
                    l = !r && (0, o.A)(t),
                    p = !r && !l && (0, i.A)(t),
                    f = !r && !l && !p && (0, c.A)(t),
                    A = r || l || p || f,
                    d = A ? n(t.length, String) : [],
                    h = d.length;
                for (var _ in t)
                    (e || s.call(t, _)) &&
                        !(
                            A &&
                            ('length' == _ ||
                                (p && ('offset' == _ || 'parent' == _)) ||
                                (f && ('buffer' == _ || 'byteLength' == _ || 'byteOffset' == _)) ||
                                (0, u.A)(_, h))
                        ) &&
                        d.push(_);
                return d;
            };
        },
        88141: (t, e, r) => {
            r.d(e, { A: () => u });
            let n = function (t, e) {
                for (var r = -1, n = null == t ? 0 : t.length, o = 0, a = []; ++r < n;) {
                    var i = t[r];
                    e(i, r, t) && (a[o++] = i);
                }
                return a;
            };
            var o = r(24954),
                a = Object.prototype.propertyIsEnumerable,
                i = Object.getOwnPropertySymbols;
            let u = i
                ? function (t) {
                      return null == t
                          ? []
                          : n(i((t = Object(t))), function (e) {
                                return a.call(t, e);
                            });
                  }
                : o.A;
        },
        91609: (t, e, r) => {
            r.d(e, { A: () => u });
            var n = r(44815);
            let o = function (t, e) {
                for (var r = t.length; r--;) if ((0, n.A)(t[r][0], e)) return r;
                return -1;
            };
            var a = Array.prototype.splice;
            function i(t) {
                var e = -1,
                    r = null == t ? 0 : t.length;
                for (this.clear(); ++e < r;) {
                    var n = t[e];
                    this.set(n[0], n[1]);
                }
            }
            ((i.prototype.clear = function () {
                ((this.__data__ = []), (this.size = 0));
            }),
                (i.prototype.delete = function (t) {
                    var e = this.__data__,
                        r = o(e, t);
                    return !(r < 0) && (r == e.length - 1 ? e.pop() : a.call(e, r, 1), --this.size, !0);
                }),
                (i.prototype.get = function (t) {
                    var e = this.__data__,
                        r = o(e, t);
                    return r < 0 ? void 0 : e[r][1];
                }),
                (i.prototype.has = function (t) {
                    return o(this.__data__, t) > -1;
                }),
                (i.prototype.set = function (t, e) {
                    var r = this.__data__,
                        n = o(r, t);
                    return (n < 0 ? (++this.size, r.push([t, e])) : (r[n][1] = e), this);
                }));
            let u = i;
        },
        // Overtone Wave palettes are needed by Flight routes before the product layout can arrive.
        913004: (_module, exports, require) => {
            require.d(exports, {
                useWaveCoverPalette: () => useWaveCoverPalette,
                useWaveCoverColorEnabled: () => useWaveCoverColorEnabled,
                getWaveCoverUri: () => getWaveCoverUri,
                getWaveCoverGradient: () => getWaveCoverGradient,
                getWaveCoverShade: () => getWaveCoverShade,
                getWaveCoverGlow: () => getWaveCoverGlow,
                waveCoverHsl: () => waveCoverHsl,
            });
            const react = require(53548);
            const coverImages = require(98742);
            const settingKey = 'modSettings.vibeAnimationEnhancement.useTrackCoverColors';
            const coverCache = new Map();
            const sampleSize = 32;
            const hueStep = 15;
            const hueBucketCount = 360 / hueStep;
            // These stops follow the layout gradient from the Wave panel toward the navigation.
            const darkGradientTints = [100, 91, 78, 67, 56, 48, 42, 36, 32, 28, 23, 18, 12, 6, 0, 0];
            const neutral = { h: 0, s: 0, l: 24 };
            const neutralPalette = { primary: neutral, accent: neutral, secondary: neutral, backgroundLightness: 24, pending: true };
            const getEnabled = () => window.nativeSettings?.get?.(settingKey) === true;
            const subscribe = (changed) =>
                window.musicDesktop?.pulsesync?.settings?.onChange?.(changed, settingKey) ?? (() => {});
            const getServerEnabled = () => false;
            const useWaveCoverColorEnabled = () => react.useSyncExternalStore(subscribe, getEnabled, getServerEnabled);
            const getWaveCoverUri = (track, isGenerative) => (isGenerative ? track?.coverUri : track?.mainAlbum?.coverUri || track?.coverUri);

            function sampleCover(pixels) {
                const buckets = Array.from({ length: hueBucketCount }, () => ({ count: 0, weight: 0, r: 0, g: 0, b: 0, y: 0 }));
                let opaquePixels = 0;
                let lumaSum = 0;
                let lightPixels = 0;
                let lightLumaSum = 0;
                for (let index = 0; index < pixels.length; index += 4) {
                    if (pixels[index + 3] < 128) continue;
                    const r = pixels[index],
                        g = pixels[index + 1],
                        b = pixels[index + 2];
                    opaquePixels++;
                    const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b;
                    lumaSum += luma;
                    if (luma >= 96) {
                        lightPixels++;
                        lightLumaSum += luma;
                    }
                    const max = Math.max(r, g, b);
                    const chroma = max - Math.min(r, g, b);
                    if (chroma < 18 || max < 34) continue;

                    const hue = (60 * (max === r ? (g - b) / chroma : max === g ? (b - r) / chroma + 2 : (r - g) / chroma + 4) + 360) % 360;
                    const center = Math.floor(hue / hueStep);
                    const x = ((index / 4) % sampleSize + 0.5) / sampleSize;
                    const y = (Math.floor(index / 4 / sampleSize) + 0.5) / sampleSize;
                    const prominence = 1 - (Math.abs(x - 0.5) + Math.abs(y - 0.5)) * 0.45;
                    const colorStrength = (chroma / 255) ** 1.35 * (chroma / max) ** 0.8;
                    const weight = colorStrength * prominence * (0.48 + 0.52 * Math.min(1, luma / 128));
                    for (let index = center - 1; index <= center + 2; index++) {
                        const spread = 1 - Math.abs(hue - index * hueStep) / 26;
                        if (spread <= 0) continue;
                        const bucket = buckets[(index + hueBucketCount) % hueBucketCount];
                        const contribution = weight * spread;
                        if (chroma >= 24) bucket.count++;
                        bucket.weight += contribution;
                        bucket.r += r * contribution;
                        bucket.g += g * contribution;
                        bucket.b += b * contribution;
                        bucket.y += y * contribution;
                    }
                }
                if (!opaquePixels) return null;
                const backgroundLightness = (100 * lumaSum) / (255 * opaquePixels);
                const gray = { h: 0, s: 0, l: backgroundLightness };
                const minColorPixels = Math.max(6, Math.ceil(opaquePixels * 0.012));
                const minColorWeight = opaquePixels * 0.00052;
                const colors = buckets
                    .filter(({ count, weight }) => count >= minColorPixels && weight >= minColorWeight)
                    .sort((left, right) => right.weight - left.weight);
                if (!colors.length) {
                    const highlight = lightPixels ? { h: 0, s: 0, l: (100 * lightLumaSum) / (255 * lightPixels) } : gray;
                    return { primary: gray, secondary: highlight, accent: gray, backgroundLightness };
                }

                const selected = [];
                for (const { weight, r, g, b, y } of colors) {
                    if (weight < colors[0].weight * 0.18) break;
                    const hex = '#' + [r, g, b].map((channel) => Math.round(channel / weight).toString(16).padStart(2, '0')).join('');
                    const color = coverImages.g8(hex);
                    if (selected.some(({ h }) => Math.abs(((color.h - h + 540) % 360) - 180) < 40)) continue;
                    selected.push({ ...color, y: y / weight });
                    if (selected.length === 3) break;
                }
                const [primary, secondary = primary, accent = primary] = selected;
                return { primary, accent, secondary, backgroundLightness };
            }

            function loadPalette(url) {
                const cached = coverCache.get(url);
                if (cached) {
                    coverCache.delete(url);
                    coverCache.set(url, cached);
                    return cached.pending;
                }
                const pending = new Promise((resolve) => {
                    const image = new Image();
                    const finish = (palette) => {
                        clearTimeout(timeout);
                        image.onload = image.onerror = null;
                        resolve(palette);
                    };
                    const timeout = setTimeout(() => finish(null), 5000);
                    image.crossOrigin = 'anonymous';
                    image.onload = () => {
                        try {
                            const canvas = document.createElement('canvas');
                            canvas.width = canvas.height = sampleSize;
                            const context = canvas.getContext('2d');
                            context.drawImage(image, 0, 0, sampleSize, sampleSize);
                            finish(sampleCover(context.getImageData(0, 0, sampleSize, sampleSize).data));
                        } catch {
                            finish(null);
                        }
                    };
                    image.onerror = () => finish(null);
                    image.src = url;
                });
                const entry = { pending, palette: null };
                coverCache.set(url, entry);
                if (coverCache.size > 32) coverCache.delete(coverCache.keys().next().value);
                void pending.then((palette) => {
                    entry.palette = palette;
                    if (!palette && coverCache.get(url) === entry) coverCache.delete(url);
                });
                return pending;
            }

            function useWaveCoverPalette(track, isGenerative, enabled) {
                const uri = getWaveCoverUri(track, isGenerative);
                const url = enabled && typeof uri === 'string' && uri ? coverImages.lU(uri, 100) : null;
                const [sample, setSample] = react.useState(null);
                react.useEffect(() => {
                    if (!url) return;
                    let active = true;
                    loadPalette(url).then((palette) => {
                        if (active && palette) setSample({ url, palette });
                    });
                    return () => {
                        active = false;
                    };
                }, [url]);
                if (!enabled) return null;
                return (url && (coverCache.get(url)?.palette ?? (sample?.url === url ? sample.palette : null))) || neutralPalette;
            }

            const waveCoverHsl = ({ h, s, l }) => `hsl(${h} ${s}% ${l}%)`;
            const getCoverSaturation = (s) => Math.min(90, s * 1.32);
            const getWaveCoverShade = ({ h, s, l }) => waveCoverHsl({ h, s: getCoverSaturation(s), l: 8 + l * 0.18 });

            function getWaveCoverGlow(palette, isLight = false) {
                const glow = ({ h, s, l }, offset) => ({
                    h,
                    s: getCoverSaturation(s),
                    l: isLight ? Math.min(56, 32 + l * 0.24 + offset) : Math.min(s ? 57 : 64, (s ? 25 : 21) + l * 0.36 + offset),
                });
                const { primary, secondary, accent } = palette;
                const first = accent === primary ? primary : secondary;
                const second = accent === primary ? secondary : accent;
                const [top, bottom] = (first.y ?? 0) <= (second.y ?? 1) ? [first, second] : [second, first];
                return {
                    top: glow(top, 8),
                    middle: glow(primary, 4),
                    bottom: glow(bottom, 0),
                };
            }

            function getWaveCoverGradient(palette, isPlaying, fallbackStops, isLight) {
                if (!palette) {
                    if (!isLight) return fallbackStops;
                    return fallbackStops.map((color, index) => {
                        const position = index / Math.max(1, fallbackStops.length - 1);
                        const tint = isPlaying ? Math.round(20 * (1 - position) ** 1.35) : 0;
                        return `color-mix(in srgb, #f5f4f1, ${color} ${tint}%)`;
                    });
                }
                const { h, s, l } = palette.primary;
                if (!isLight) {
                    const brightness = s ? Math.min(32, 18 + l * 0.19 + s * 0.12) : 4 + palette.backgroundLightness * 0.14;
                    const shade = waveCoverHsl({ h, s: getCoverSaturation(s), l: brightness });
                    const secondaryShade = waveCoverHsl({ ...palette.secondary, s: getCoverSaturation(palette.secondary.s), l: brightness });
                    return darkGradientTints.map((strength, index) => {
                        const tint = Math.round(strength * (isPlaying ? 1 : 0.7));
                        const secondaryTint = Math.max(0, 40 - index * 6);
                        const ambient = secondaryTint ? `color-mix(in oklab, ${shade}, ${secondaryShade} ${secondaryTint}%)` : shade;
                        return tint ? `color-mix(in srgb, #000, ${ambient} ${tint}%)` : '#000';
                    });
                }
                const shades = [palette.primary, palette.secondary, palette.accent].map(({ h, s, l }) =>
                    waveCoverHsl({ h, s: Math.min(72, s * 0.76), l: Math.min(68, l) }),
                );
                return Array.from({ length: 16 }, (_, index) => {
                    const position = index / 15;
                    const zone = Math.min(1, Math.floor(position * 2));
                    const blend = Math.round((position * 2 - zone) * 100);
                    const shade = `color-mix(in oklab, ${shades[zone]}, ${shades[zone + 1]} ${blend}%)`;
                    const tint = Math.round((isPlaying ? 26 : 17) * (1 - position ** 1.55));
                    return `color-mix(in srgb, #f5f4f1, ${shade} ${tint}%)`;
                });
            }

        },
        98742: (t, e, r) => {
            var n, o;
            (r.d(e, { i7: () => a, lU: () => u, OZ: () => s, g8: () => l }), r(61610), r(80565));
            let a = 100,
                i = [30, 50, 80, 100, 200, 300, 400, 600, 800, 1e3],
                u = (t, e, r) => {
                    let n, o;
                    if ('orig' === e) n = 'orig';
                    else {
                        let t = e ? ((t) => [...i].sort((e, r) => Math.abs(t - e) - Math.abs(t - r))[0] || a)(e) : a;
                        n = r ? `m${t}x${t}` : `${t}x${t}`;
                    }
                    return ((o = t.replace('%%', n)), `https://${o.replace(/^(https*:\/\/)/, '')}`);
                },
                c = /^data-[a-zA-Z0-9-_]+$/,
                s = (t) => Object.entries(t).reduce((t, [e, r]) => (c.test(e) && 'string' == typeof r && (t[e] = r), t), {}),
                l = (t) => {
                    let { r: e, g: r, b: n } = ((t) => ({ r: parseInt(t.slice(1, 3), 16), g: parseInt(t.slice(3, 5), 16), b: parseInt(t.slice(5, 7), 16) }))(t),
                        o = Math.min((e /= 255), (r /= 255), (n /= 255)),
                        a = Math.max(e, r, n),
                        i = a - o,
                        u = 0,
                        c = 0,
                        s = (o + a) / 2;
                    return (
                        (u = Math.round(60 * (u = 0 === i ? 0 : a === e ? ((r - n) / i) % 6 : a === r ? (n - e) / i + 2 : (e - r) / i + 4))) < 0 && (u += 360),
                        0 !== i && (c = i / (1 - Math.abs(2 * s - 1))),
                        { h: u, s: Number((100 * c).toFixed(1)), l: Number((100 * s).toFixed(1)) }
                    );
                };
            (!(function (t) {
                ((t.INVALID_URL = 'invalid-url'), (t.DISALLOWED_PROTOCOL = 'disallowed-protocol'), (t.CREDENTIALS_NOT_ALLOWED = 'credentials-not-allowed'));
            })(n || (n = {})),
                (function (t) {
                    ((t.HTTP = 'http:'), (t.HTTPS = 'https:'), (t.MAILTO = 'mailto:'), (t.TEL = 'tel:'));
                })(o || (o = {})));
        },
    },
]);
