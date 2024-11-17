(() => {
  "use strict";
  var e,
    r,
    n,
    t = {},
    o = {};
  function i(e) {
    var r = o[e];
    if (void 0 !== r) {
      if (void 0 !== r.error) throw r.error;
      return r.exports;
    }
    var n = (o[e] = { id: e, exports: {} });
    try {
      var a = { id: e, module: n, factory: t[e], require: i };
      i.i.forEach(function (e) {
        e(a);
      }),
        (n = a.module),
        a.factory.call(n.exports, n, n.exports, a.require);
    } catch (e) {
      throw ((n.error = e), e);
    }
    return n.exports;
  }
  (i.m = t),
    (i.c = o),
    (i.i = []),
    (e = []),
    (i.O = (r, n, t, o) => {
      if (!n) {
        var a = 1 / 0;
        for (u = 0; u < e.length; u++) {
          for (var [n, t, o] = e[u], d = !0, c = 0; c < n.length; c++)
            (!1 & o || a >= o) && Object.keys(i.O).every((e) => i.O[e](n[c]))
              ? n.splice(c--, 1)
              : ((d = !1), o < a && (a = o));
          if (d) {
            e.splice(u--, 1);
            var l = t();
            void 0 !== l && (r = l);
          }
        }
        return r;
      }
      o = o || 0;
      for (var u = e.length; u > 0 && e[u - 1][2] > o; u--) e[u] = e[u - 1];
      e[u] = [n, t, o];
    }),
    (i.n = (e) => {
      var r = e && e.__esModule ? () => e.default : () => e;
      return i.d(r, { a: r }), r;
    }),
    (i.d = (e, r) => {
      for (var n in r)
        i.o(r, n) &&
          !i.o(e, n) &&
          Object.defineProperty(e, n, { enumerable: !0, get: r[n] });
    }),
    (i.hu = (e) => e + "." + i.h() + ".hot-update.js"),
    (i.miniCssF = (e) => {}),
    (i.hmrF = () => "runtime." + i.h() + ".hot-update.json"),
    (i.h = () => "50ab5dba2a7555c52c53"),
    (i.g = (function () {
      if ("object" == typeof globalThis) return globalThis;
      try {
        return this || new Function("return this")();
      } catch (e) {
        if ("object" == typeof window) return window;
      }
    })()),
    (i.o = (e, r) => Object.prototype.hasOwnProperty.call(e, r)),
    (r = {}),
    (n = "MyLibrary:"),
    (i.l = (e, t, o, a) => {
      if (r[e]) r[e].push(t);
      else {
        var d, c;
        if (void 0 !== o)
          for (
            var l = document.getElementsByTagName("script"), u = 0;
            u < l.length;
            u++
          ) {
            var s = l[u];
            if (
              s.getAttribute("src") == e ||
              s.getAttribute("data-webpack") == n + o
            ) {
              d = s;
              break;
            }
          }
        d ||
          ((c = !0),
          ((d = document.createElement("script")).charset = "utf-8"),
          (d.timeout = 120),
          i.nc && d.setAttribute("nonce", i.nc),
          d.setAttribute("data-webpack", n + o),
          (d.src = e)),
          (r[e] = [t]);
        var f = (n, t) => {
            (d.onerror = d.onload = null), clearTimeout(p);
            var o = r[e];
            if (
              (delete r[e],
              d.parentNode && d.parentNode.removeChild(d),
              o && o.forEach((e) => e(t)),
              n)
            )
              return n(t);
          },
          p = setTimeout(
            f.bind(null, void 0, { type: "timeout", target: d }),
            12e4
          );
        (d.onerror = f.bind(null, d.onerror)),
          (d.onload = f.bind(null, d.onload)),
          c && document.head.appendChild(d);
      }
    }),
    (i.r = (e) => {
      "undefined" != typeof Symbol &&
        Symbol.toStringTag &&
        Object.defineProperty(e, Symbol.toStringTag, { value: "Module" }),
        Object.defineProperty(e, "__esModule", { value: !0 });
    }),
    (() => {
      var e,
        r,
        n,
        t = {},
        o = i.c,
        a = [],
        d = [],
        c = "idle",
        l = 0,
        u = [];
      function s(e) {
        c = e;
        for (var r = [], n = 0; n < d.length; n++) r[n] = d[n].call(null, e);
        return Promise.all(r);
      }
      function f() {
        0 == --l &&
          s("ready").then(function () {
            if (0 === l) {
              var e = u;
              u = [];
              for (var r = 0; r < e.length; r++) e[r]();
            }
          });
      }
      function p(e) {
        if ("idle" !== c)
          throw new Error("check() is only allowed in idle status");
        return s("check")
          .then(i.hmrM)
          .then(function (n) {
            return n
              ? s("prepare").then(function () {
                  var t = [];
                  return (
                    (r = []),
                    Promise.all(
                      Object.keys(i.hmrC).reduce(function (e, o) {
                        return i.hmrC[o](n.c, n.r, n.m, e, r, t), e;
                      }, [])
                    ).then(function () {
                      return (
                        (r = function () {
                          return e
                            ? v(e)
                            : s("ready").then(function () {
                                return t;
                              });
                        }),
                        0 === l
                          ? r()
                          : new Promise(function (e) {
                              u.push(function () {
                                e(r());
                              });
                            })
                      );
                      var r;
                    })
                  );
                })
              : s(m() ? "ready" : "idle").then(function () {
                  return null;
                });
          });
      }
      function h(e) {
        return "ready" !== c
          ? Promise.resolve().then(function () {
              throw new Error(
                "apply() is only allowed in ready status (state: " + c + ")"
              );
            })
          : v(e);
      }
      function v(e) {
        (e = e || {}), m();
        var t = r.map(function (r) {
          return r(e);
        });
        r = void 0;
        var o = t
          .map(function (e) {
            return e.error;
          })
          .filter(Boolean);
        if (o.length > 0)
          return s("abort").then(function () {
            throw o[0];
          });
        var i = s("dispose");
        t.forEach(function (e) {
          e.dispose && e.dispose();
        });
        var a,
          d = s("apply"),
          c = function (e) {
            a || (a = e);
          },
          l = [];
        return (
          t.forEach(function (e) {
            if (e.apply) {
              var r = e.apply(c);
              if (r) for (var n = 0; n < r.length; n++) l.push(r[n]);
            }
          }),
          Promise.all([i, d]).then(function () {
            return a
              ? s("fail").then(function () {
                  throw a;
                })
              : n
                ? v(e).then(function (e) {
                    return (
                      l.forEach(function (r) {
                        e.indexOf(r) < 0 && e.push(r);
                      }),
                      e
                    );
                  })
                : s("idle").then(function () {
                    return l;
                  });
          })
        );
      }
      function m() {
        if (n)
          return (
            r || (r = []),
            Object.keys(i.hmrI).forEach(function (e) {
              n.forEach(function (n) {
                i.hmrI[e](n, r);
              });
            }),
            (n = void 0),
            !0
          );
      }
      (i.hmrD = t),
        i.i.push(function (u) {
          var v,
            m,
            y,
            g,
            b = u.module,
            E = (function (r, n) {
              var t = o[n];
              if (!t) return r;
              var i = function (i) {
                  if (t.hot.active) {
                    if (o[i]) {
                      var d = o[i].parents;
                      -1 === d.indexOf(n) && d.push(n);
                    } else (a = [n]), (e = i);
                    -1 === t.children.indexOf(i) && t.children.push(i);
                  } else
                    console.warn(
                      "[HMR] unexpected require(" +
                        i +
                        ") from disposed module " +
                        n
                    ),
                      (a = []);
                  return r(i);
                },
                d = function (e) {
                  return {
                    configurable: !0,
                    enumerable: !0,
                    get: function () {
                      return r[e];
                    },
                    set: function (n) {
                      r[e] = n;
                    },
                  };
                };
              for (var u in r)
                Object.prototype.hasOwnProperty.call(r, u) &&
                  "e" !== u &&
                  Object.defineProperty(i, u, d(u));
              return (
                (i.e = function (e) {
                  return (function (e) {
                    switch (c) {
                      case "ready":
                        s("prepare");
                      case "prepare":
                        return l++, e.then(f, f), e;
                      default:
                        return e;
                    }
                  })(r.e(e));
                }),
                i
              );
            })(u.require, u.id);
          (b.hot =
            ((v = u.id),
            (m = b),
            (g = {
              _acceptedDependencies: {},
              _acceptedErrorHandlers: {},
              _declinedDependencies: {},
              _selfAccepted: !1,
              _selfDeclined: !1,
              _selfInvalidated: !1,
              _disposeHandlers: [],
              _main: (y = e !== v),
              _requireSelf: function () {
                (a = m.parents.slice()), (e = y ? void 0 : v), i(v);
              },
              active: !0,
              accept: function (e, r, n) {
                if (void 0 === e) g._selfAccepted = !0;
                else if ("function" == typeof e) g._selfAccepted = e;
                else if ("object" == typeof e && null !== e)
                  for (var t = 0; t < e.length; t++)
                    (g._acceptedDependencies[e[t]] = r || function () {}),
                      (g._acceptedErrorHandlers[e[t]] = n);
                else
                  (g._acceptedDependencies[e] = r || function () {}),
                    (g._acceptedErrorHandlers[e] = n);
              },
              decline: function (e) {
                if (void 0 === e) g._selfDeclined = !0;
                else if ("object" == typeof e && null !== e)
                  for (var r = 0; r < e.length; r++)
                    g._declinedDependencies[e[r]] = !0;
                else g._declinedDependencies[e] = !0;
              },
              dispose: function (e) {
                g._disposeHandlers.push(e);
              },
              addDisposeHandler: function (e) {
                g._disposeHandlers.push(e);
              },
              removeDisposeHandler: function (e) {
                var r = g._disposeHandlers.indexOf(e);
                r >= 0 && g._disposeHandlers.splice(r, 1);
              },
              invalidate: function () {
                switch (((this._selfInvalidated = !0), c)) {
                  case "idle":
                    (r = []),
                      Object.keys(i.hmrI).forEach(function (e) {
                        i.hmrI[e](v, r);
                      }),
                      s("ready");
                    break;
                  case "ready":
                    Object.keys(i.hmrI).forEach(function (e) {
                      i.hmrI[e](v, r);
                    });
                    break;
                  case "prepare":
                  case "check":
                  case "dispose":
                  case "apply":
                    (n = n || []).push(v);
                }
              },
              check: p,
              apply: h,
              status: function (e) {
                if (!e) return c;
                d.push(e);
              },
              addStatusHandler: function (e) {
                d.push(e);
              },
              removeStatusHandler: function (e) {
                var r = d.indexOf(e);
                r >= 0 && d.splice(r, 1);
              },
              data: t[v],
            }),
            (e = void 0),
            g)),
            (b.parents = a),
            (b.children = []),
            (a = []),
            (u.require = E);
        }),
        (i.hmrC = {}),
        (i.hmrI = {});
    })(),
    (() => {
      var e;
      i.g.importScripts && (e = i.g.location + "");
      var r = i.g.document;
      if (!e && r && (r.currentScript && (e = r.currentScript.src), !e)) {
        var n = r.getElementsByTagName("script");
        if (n.length) for (var t = n.length - 1; t > -1 && !e; ) e = n[t--].src;
      }
      if (!e)
        throw new Error(
          "Automatic publicPath is not supported in this browser"
        );
      (e = e
        .replace(/#.*$/, "")
        .replace(/\?.*$/, "")
        .replace(/\/[^\/]+$/, "/")),
        (i.p = e);
    })(),
    (() => {
      if ("undefined" != typeof document) {
        var e = [],
          r = [],
          n = (n) => ({
            dispose: () => {
              for (var r = 0; r < e.length; r++) {
                var n = e[r];
                n.parentNode && n.parentNode.removeChild(n);
              }
              e.length = 0;
            },
            apply: () => {
              for (var e = 0; e < r.length; e++) r[e].rel = "stylesheet";
              r.length = 0;
            },
          });
        i.hmrC.miniCss = (t, o, a, d, c, l) => {
          c.push(n),
            t.forEach((n) => {
              var t = i.miniCssF(n),
                o = i.p + t,
                a = ((e, r) => {
                  for (
                    var n = document.getElementsByTagName("link"), t = 0;
                    t < n.length;
                    t++
                  ) {
                    var o =
                      (a = n[t]).getAttribute("data-href") ||
                      a.getAttribute("href");
                    if ("stylesheet" === a.rel && (o === e || o === r))
                      return a;
                  }
                  var i = document.getElementsByTagName("style");
                  for (t = 0; t < i.length; t++) {
                    var a;
                    if (
                      (o = (a = i[t]).getAttribute("data-href")) === e ||
                      o === r
                    )
                      return a;
                  }
                })(t, o);
              a &&
                d.push(
                  new Promise((t, i) => {
                    var d = ((e, r, n, t, o) => {
                      var i = document.createElement("link");
                      return (
                        (i.rel = "stylesheet"),
                        (i.type = "text/css"),
                        (i.onerror = i.onload =
                          (n) => {
                            if (
                              ((i.onerror = i.onload = null), "load" === n.type)
                            )
                              t();
                            else {
                              var a =
                                  n && ("load" === n.type ? "missing" : n.type),
                                d = (n && n.target && n.target.href) || r,
                                c = new Error(
                                  "Loading CSS chunk " +
                                    e +
                                    " failed.\n(" +
                                    d +
                                    ")"
                                );
                              (c.code = "CSS_CHUNK_LOAD_FAILED"),
                                (c.type = a),
                                (c.request = d),
                                i.parentNode && i.parentNode.removeChild(i),
                                o(c);
                            }
                          }),
                        (i.href = r),
                        n
                          ? n.parentNode.insertBefore(i, n.nextSibling)
                          : document.head.appendChild(i),
                        i
                      );
                    })(
                      n,
                      o,
                      a,
                      () => {
                        (d.as = "style"), (d.rel = "preload"), t();
                      },
                      i
                    );
                    e.push(a), r.push(d);
                  })
                );
            });
        };
      }
    })(),
    (() => {
      var e,
        r,
        n,
        t,
        o,
        a = (i.hmrS_jsonp = i.hmrS_jsonp || { 666: 0 }),
        d = {};
      function c(r, n) {
        return (
          (e = n),
          new Promise((e, n) => {
            d[r] = e;
            var t = i.p + i.hu(r),
              o = new Error();
            i.l(t, (e) => {
              if (d[r]) {
                d[r] = void 0;
                var t = e && ("load" === e.type ? "missing" : e.type),
                  i = e && e.target && e.target.src;
                (o.message =
                  "Loading hot update chunk " +
                  r +
                  " failed.\n(" +
                  t +
                  ": " +
                  i +
                  ")"),
                  (o.name = "ChunkLoadError"),
                  (o.type = t),
                  (o.request = i),
                  n(o);
              }
            });
          })
        );
      }
      function l(e) {
        function d(e) {
          for (
            var r = [e],
              n = {},
              t = r.map(function (e) {
                return { chain: [e], id: e };
              });
            t.length > 0;

          ) {
            var o = t.pop(),
              a = o.id,
              d = o.chain,
              l = i.c[a];
            if (l && (!l.hot._selfAccepted || l.hot._selfInvalidated)) {
              if (l.hot._selfDeclined)
                return { type: "self-declined", chain: d, moduleId: a };
              if (l.hot._main)
                return { type: "unaccepted", chain: d, moduleId: a };
              for (var u = 0; u < l.parents.length; u++) {
                var s = l.parents[u],
                  f = i.c[s];
                if (f) {
                  if (f.hot._declinedDependencies[a])
                    return {
                      type: "declined",
                      chain: d.concat([s]),
                      moduleId: a,
                      parentId: s,
                    };
                  -1 === r.indexOf(s) &&
                    (f.hot._acceptedDependencies[a]
                      ? (n[s] || (n[s] = []), c(n[s], [a]))
                      : (delete n[s],
                        r.push(s),
                        t.push({ chain: d.concat([s]), id: s })));
                }
              }
            }
          }
          return {
            type: "accepted",
            moduleId: e,
            outdatedModules: r,
            outdatedDependencies: n,
          };
        }
        function c(e, r) {
          for (var n = 0; n < r.length; n++) {
            var t = r[n];
            -1 === e.indexOf(t) && e.push(t);
          }
        }
        i.f && delete i.f.jsonpHmr, (r = void 0);
        var l = {},
          u = [],
          s = {},
          f = function (e) {
            console.warn(
              "[HMR] unexpected require(" + e.id + ") to disposed module"
            );
          };
        for (var p in n)
          if (i.o(n, p)) {
            var h,
              v = n[p],
              m = !1,
              y = !1,
              g = !1,
              b = "";
            switch (
              ((h = v ? d(p) : { type: "disposed", moduleId: p }).chain &&
                (b = "\nUpdate propagation: " + h.chain.join(" -> ")),
              h.type)
            ) {
              case "self-declined":
                e.onDeclined && e.onDeclined(h),
                  e.ignoreDeclined ||
                    (m = new Error(
                      "Aborted because of self decline: " + h.moduleId + b
                    ));
                break;
              case "declined":
                e.onDeclined && e.onDeclined(h),
                  e.ignoreDeclined ||
                    (m = new Error(
                      "Aborted because of declined dependency: " +
                        h.moduleId +
                        " in " +
                        h.parentId +
                        b
                    ));
                break;
              case "unaccepted":
                e.onUnaccepted && e.onUnaccepted(h),
                  e.ignoreUnaccepted ||
                    (m = new Error(
                      "Aborted because " + p + " is not accepted" + b
                    ));
                break;
              case "accepted":
                e.onAccepted && e.onAccepted(h), (y = !0);
                break;
              case "disposed":
                e.onDisposed && e.onDisposed(h), (g = !0);
                break;
              default:
                throw new Error("Unexception type " + h.type);
            }
            if (m) return { error: m };
            if (y)
              for (p in ((s[p] = v),
              c(u, h.outdatedModules),
              h.outdatedDependencies))
                i.o(h.outdatedDependencies, p) &&
                  (l[p] || (l[p] = []), c(l[p], h.outdatedDependencies[p]));
            g && (c(u, [h.moduleId]), (s[p] = f));
          }
        n = void 0;
        for (var E, _ = [], w = 0; w < u.length; w++) {
          var I = u[w],
            k = i.c[I];
          k &&
            (k.hot._selfAccepted || k.hot._main) &&
            s[I] !== f &&
            !k.hot._selfInvalidated &&
            _.push({
              module: I,
              require: k.hot._requireSelf,
              errorHandler: k.hot._selfAccepted,
            });
        }
        return {
          dispose: function () {
            var e;
            t.forEach(function (e) {
              delete a[e];
            }),
              (t = void 0);
            for (var r, n = u.slice(); n.length > 0; ) {
              var o = n.pop(),
                d = i.c[o];
              if (d) {
                var c = {},
                  s = d.hot._disposeHandlers;
                for (w = 0; w < s.length; w++) s[w].call(null, c);
                for (
                  i.hmrD[o] = c,
                    d.hot.active = !1,
                    delete i.c[o],
                    delete l[o],
                    w = 0;
                  w < d.children.length;
                  w++
                ) {
                  var f = i.c[d.children[w]];
                  f &&
                    (e = f.parents.indexOf(o)) >= 0 &&
                    f.parents.splice(e, 1);
                }
              }
            }
            for (var p in l)
              if (i.o(l, p) && (d = i.c[p]))
                for (E = l[p], w = 0; w < E.length; w++)
                  (r = E[w]),
                    (e = d.children.indexOf(r)) >= 0 && d.children.splice(e, 1);
          },
          apply: function (r) {
            for (var n in s) i.o(s, n) && (i.m[n] = s[n]);
            for (var t = 0; t < o.length; t++) o[t](i);
            for (var a in l)
              if (i.o(l, a)) {
                var d = i.c[a];
                if (d) {
                  E = l[a];
                  for (var c = [], f = [], p = [], h = 0; h < E.length; h++) {
                    var v = E[h],
                      m = d.hot._acceptedDependencies[v],
                      y = d.hot._acceptedErrorHandlers[v];
                    if (m) {
                      if (-1 !== c.indexOf(m)) continue;
                      c.push(m), f.push(y), p.push(v);
                    }
                  }
                  for (var g = 0; g < c.length; g++)
                    try {
                      c[g].call(null, E);
                    } catch (n) {
                      if ("function" == typeof f[g])
                        try {
                          f[g](n, { moduleId: a, dependencyId: p[g] });
                        } catch (t) {
                          e.onErrored &&
                            e.onErrored({
                              type: "accept-error-handler-errored",
                              moduleId: a,
                              dependencyId: p[g],
                              error: t,
                              originalError: n,
                            }),
                            e.ignoreErrored || (r(t), r(n));
                        }
                      else
                        e.onErrored &&
                          e.onErrored({
                            type: "accept-errored",
                            moduleId: a,
                            dependencyId: p[g],
                            error: n,
                          }),
                          e.ignoreErrored || r(n);
                    }
                }
              }
            for (var b = 0; b < _.length; b++) {
              var w = _[b],
                I = w.module;
              try {
                w.require(I);
              } catch (n) {
                if ("function" == typeof w.errorHandler)
                  try {
                    w.errorHandler(n, { moduleId: I, module: i.c[I] });
                  } catch (t) {
                    e.onErrored &&
                      e.onErrored({
                        type: "self-accept-error-handler-errored",
                        moduleId: I,
                        error: t,
                        originalError: n,
                      }),
                      e.ignoreErrored || (r(t), r(n));
                  }
                else
                  e.onErrored &&
                    e.onErrored({
                      type: "self-accept-errored",
                      moduleId: I,
                      error: n,
                    }),
                    e.ignoreErrored || r(n);
              }
            }
            return u;
          },
        };
      }
      (self.webpackHotUpdateMyLibrary = (r, t, a) => {
        for (var c in t) i.o(t, c) && ((n[c] = t[c]), e && e.push(c));
        a && o.push(a), d[r] && (d[r](), (d[r] = void 0));
      }),
        (i.hmrI.jsonp = function (e, r) {
          n || ((n = {}), (o = []), (t = []), r.push(l)),
            i.o(n, e) || (n[e] = i.m[e]);
        }),
        (i.hmrC.jsonp = function (e, d, u, s, f, p) {
          f.push(l),
            (r = {}),
            (t = d),
            (n = u.reduce(function (e, r) {
              return (e[r] = !1), e;
            }, {})),
            (o = []),
            e.forEach(function (e) {
              i.o(a, e) && void 0 !== a[e]
                ? (s.push(c(e, p)), (r[e] = !0))
                : (r[e] = !1);
            }),
            i.f &&
              (i.f.jsonpHmr = function (e, n) {
                r && i.o(r, e) && !r[e] && (n.push(c(e)), (r[e] = !0));
              });
        }),
        (i.hmrM = () => {
          if ("undefined" == typeof fetch)
            throw new Error("No browser support: need fetch API");
          return fetch(i.p + i.hmrF()).then((e) => {
            if (404 !== e.status) {
              if (!e.ok)
                throw new Error(
                  "Failed to fetch update manifest " + e.statusText
                );
              return e.json();
            }
          });
        }),
        (i.O.j = (e) => 0 === a[e]);
      var u = (e, r) => {
          var n,
            t,
            [o, d, c] = r,
            l = 0;
          if (o.some((e) => 0 !== a[e])) {
            for (n in d) i.o(d, n) && (i.m[n] = d[n]);
            if (c) var u = c(i);
          }
          for (e && e(r); l < o.length; l++)
            (t = o[l]), i.o(a, t) && a[t] && a[t][0](), (a[t] = 0);
          return i.O(u);
        },
        s = (self.webpackChunkMyLibrary = self.webpackChunkMyLibrary || []);
      s.forEach(u.bind(null, 0)), (s.push = u.bind(null, s.push.bind(s)));
    })();
})();
//# sourceMappingURL=runtime.js.map
