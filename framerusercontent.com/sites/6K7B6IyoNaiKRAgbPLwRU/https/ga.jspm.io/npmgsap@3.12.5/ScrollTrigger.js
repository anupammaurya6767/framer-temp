import {
  _getProxyProp as e,
  _proxies as t,
  _vertical as r,
  _scrollers as n,
  _horizontal as i,
  _getTarget as o,
  _getScrollFunc as a,
  Observer as s,
  _getVelocityProp as l,
} from "./Observer.js";
/*!
 * ScrollTrigger 3.12.5
 * https://gsap.com
 *
 * @license Copyright 2008-2024, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for
 * Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
 */ var u,
  c,
  f,
  p,
  d,
  h,
  g,
  v,
  m,
  _,
  y,
  b,
  x,
  w,
  S,
  T,
  C,
  k,
  P,
  E,
  A,
  M,
  O,
  R,
  z,
  I,
  B,
  D,
  N,
  F,
  L,
  H,
  W,
  V,
  q,
  U,
  Y,
  X,
  j = 1,
  G = Date.now,
  K = G(),
  Z = 0,
  $ = 0,
  J = function _parseClamp(e, t, r) {
    var n = he(e) && (e.substr(0, 6) === "clamp(" || e.indexOf("max") > -1);
    r["_" + t + "Clamp"] = n;
    return n ? e.substr(6, e.length - 7) : e;
  },
  Q = function _keepClamp(e, t) {
    return !t || (he(e) && e.substr(0, 6) === "clamp(")
      ? e
      : "clamp(" + e + ")";
  },
  ee = function _rafBugFix() {
    return $ && requestAnimationFrame(_rafBugFix);
  },
  te = function _pointerDownHandler() {
    return (w = 1);
  },
  re = function _pointerUpHandler() {
    return (w = 0);
  },
  ne = function _passThrough(e) {
    return e;
  },
  ie = function _round(e) {
    return Math.round(e * 1e5) / 1e5 || 0;
  },
  oe = function _windowExists() {
    return typeof window !== "undefined";
  },
  ae = function _getGSAP() {
    return u || (oe() && (u = window.gsap) && u.registerPlugin && u);
  },
  se = function _isViewport(e) {
    return !!~g.indexOf(e);
  },
  le = function _getViewportDimension(e) {
    return (
      (e === "Height" ? L : f["inner" + e]) ||
      d["client" + e] ||
      h["client" + e]
    );
  },
  ue = function _getBoundsFunc(t) {
    return (
      e(t, "getBoundingClientRect") ||
      (se(t)
        ? function () {
            Ot.width = f.innerWidth;
            Ot.height = L;
            return Ot;
          }
        : function () {
            return Le(t);
          })
    );
  },
  ce = function _getSizeFunc(t, r, n) {
    var i = n.d,
      o = n.d2,
      a = n.a;
    return (a = e(t, "getBoundingClientRect"))
      ? function () {
          return a()[i];
        }
      : function () {
          return (r ? le(o) : t["client" + o]) || 0;
        };
  },
  fe = function _getOffsetsFunc(e, r) {
    return !r || ~t.indexOf(e)
      ? ue(e)
      : function () {
          return Ot;
        };
  },
  pe = function _maxScroll(t, r) {
    var n = r.s,
      i = r.d2,
      o = r.d,
      a = r.a;
    return Math.max(
      0,
      (n = "scroll" + i) && (a = e(t, n))
        ? a() - ue(t)()[o]
        : se(t)
        ? (d[n] || h[n]) - le(i)
        : t[n] - t["offset" + i]
    );
  },
  de = function _iterateAutoRefresh(e, t) {
    for (var r = 0; r < P.length; r += 3)
      (!t || ~t.indexOf(P[r + 1])) && e(P[r], P[r + 1], P[r + 2]);
  },
  he = function _isString(e) {
    return typeof e === "string";
  },
  ge = function _isFunction(e) {
    return typeof e === "function";
  },
  ve = function _isNumber(e) {
    return typeof e === "number";
  },
  me = function _isObject(e) {
    return typeof e === "object";
  },
  _e = function _endAnimation(e, t, r) {
    return e && e.progress(t ? 0 : 1) && r && e.pause();
  },
  ye = function _callback(e, t) {
    if (e.enabled) {
      var r = e._ctx
        ? e._ctx.add(function () {
            return t(e);
          })
        : t(e);
      r && r.totalTime && (e.callbackAnimation = r);
    }
  },
  be = Math.abs,
  xe = "left",
  we = "top",
  Se = "right",
  Te = "bottom",
  Ce = "width",
  ke = "height",
  Pe = "Right",
  Ee = "Left",
  Ae = "Top",
  Me = "Bottom",
  Oe = "padding",
  Re = "margin",
  ze = "Width",
  Ie = "Height",
  Be = "px",
  De = function _getComputedStyle(e) {
    return f.getComputedStyle(e);
  },
  Ne = function _makePositionable(e) {
    var t = De(e).position;
    e.style.position = t === "absolute" || t === "fixed" ? t : "relative";
  },
  Fe = function _setDefaults(e, t) {
    for (var r in t) r in e || (e[r] = t[r]);
    return e;
  },
  Le = function _getBounds(e, t) {
    var r =
        t &&
        De(e)[S] !== "matrix(1, 0, 0, 1, 0, 0)" &&
        u
          .to(e, {
            x: 0,
            y: 0,
            xPercent: 0,
            yPercent: 0,
            rotation: 0,
            rotationX: 0,
            rotationY: 0,
            scale: 1,
            skewX: 0,
            skewY: 0,
          })
          .progress(1),
      n = e.getBoundingClientRect();
    r && r.progress(0).kill();
    return n;
  },
  He = function _getSize(e, t) {
    var r = t.d2;
    return e["offset" + r] || e["client" + r] || 0;
  },
  We = function _getLabelRatioArray(e) {
    var t,
      r = [],
      n = e.labels,
      i = e.duration();
    for (t in n) r.push(n[t] / i);
    return r;
  },
  Ve = function _getClosestLabel(e) {
    return function (t) {
      return u.utils.snap(We(e), t);
    };
  },
  qe = function _snapDirectional(e) {
    var t = u.utils.snap(e),
      r =
        Array.isArray(e) &&
        e.slice(0).sort(function (e, t) {
          return e - t;
        });
    return r
      ? function (e, n, i) {
          i === void 0 && (i = 0.001);
          var o;
          if (!n) return t(e);
          if (n > 0) {
            e -= i;
            for (o = 0; o < r.length; o++) if (r[o] >= e) return r[o];
            return r[o - 1];
          }
          o = r.length;
          e += i;
          while (o--) if (r[o] <= e) return r[o];
          return r[0];
        }
      : function (r, n, i) {
          i === void 0 && (i = 0.001);
          var o = t(r);
          return !n || Math.abs(o - r) < i || o - r < 0 === n < 0
            ? o
            : t(n < 0 ? r - e : r + e);
        };
  },
  Ue = function _getLabelAtDirection(e) {
    return function (t, r) {
      return qe(We(e))(t, r.direction);
    };
  },
  Ye = function _multiListener(e, t, r, n) {
    return r.split(",").forEach(function (r) {
      return e(t, r, n);
    });
  },
  Xe = function _addListener(e, t, r, n, i) {
    return e.addEventListener(t, r, { passive: !n, capture: !!i });
  },
  je = function _removeListener(e, t, r, n) {
    return e.removeEventListener(t, r, !!n);
  },
  Ge = function _wheelListener(e, t, r) {
    r = r && r.wheelHandler;
    if (r) {
      e(t, "wheel", r);
      e(t, "touchmove", r);
    }
  },
  Ke = {
    startColor: "green",
    endColor: "red",
    indent: 0,
    fontSize: "16px",
    fontWeight: "normal",
  },
  Ze = { toggleActions: "play", anticipatePin: 0 },
  $e = { top: 0, left: 0, center: 0.5, bottom: 1, right: 1 },
  Je = function _offsetToPx(e, t) {
    if (he(e)) {
      var r = e.indexOf("="),
        n = ~r ? +(e.charAt(r - 1) + 1) * parseFloat(e.substr(r + 1)) : 0;
      if (~r) {
        e.indexOf("%") > r && (n *= t / 100);
        e = e.substr(0, r - 1);
      }
      e =
        n +
        (e in $e
          ? $e[e] * t
          : ~e.indexOf("%")
          ? (parseFloat(e) * t) / 100
          : parseFloat(e) || 0);
    }
    return e;
  },
  Qe = function _createMarker(t, n, i, o, a, s, l, u) {
    var c = a.startColor,
      f = a.endColor,
      d = a.fontSize,
      g = a.indent,
      v = a.fontWeight;
    var m = p.createElement("div"),
      _ = se(i) || e(i, "pinType") === "fixed",
      y = t.indexOf("scroller") !== -1,
      b = _ ? h : i,
      x = t.indexOf("start") !== -1,
      w = x ? c : f,
      S =
        "border-color:" +
        w +
        ";font-size:" +
        d +
        ";color:" +
        w +
        ";font-weight:" +
        v +
        ";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";
    S += "position:" + ((y || u) && _ ? "fixed;" : "absolute;");
    (y || u || !_) &&
      (S += (o === r ? Se : Te) + ":" + (s + parseFloat(g)) + "px;");
    l &&
      (S +=
        "box-sizing:border-box;text-align:left;width:" + l.offsetWidth + "px;");
    m._isStart = x;
    m.setAttribute("class", "gsap-marker-" + t + (n ? " marker-" + n : ""));
    m.style.cssText = S;
    m.innerText = n || n === 0 ? t + "-" + n : t;
    b.children[0] ? b.insertBefore(m, b.children[0]) : b.appendChild(m);
    m._offset = m["offset" + o.op.d2];
    et(m, 0, o, x);
    return m;
  },
  et = function _positionMarker(e, t, r, n) {
    var i = { display: "block" },
      o = r[n ? "os2" : "p2"],
      a = r[n ? "p2" : "os2"];
    e._isFlipped = n;
    i[r.a + "Percent"] = n ? -100 : 0;
    i[r.a] = n ? "1px" : 0;
    i["border" + o + ze] = 1;
    i["border" + a + ze] = 0;
    i[r.p] = t + "px";
    u.set(e, i);
  },
  tt = [],
  rt = {},
  nt = function _sync() {
    return G() - Z > 34 && (q || (q = requestAnimationFrame(wt)));
  },
  it = function _onScroll() {
    if (!O || !O.isPressed || O.startX > h.clientWidth) {
      n.cache++;
      O ? q || (q = requestAnimationFrame(wt)) : wt();
      Z || ct("scrollStart");
      Z = G();
    }
  },
  ot = function _setBaseDimensions() {
    I = f.innerWidth;
    z = f.innerHeight;
  },
  at = function _onResize() {
    n.cache++;
    !x &&
      !M &&
      !p.fullscreenElement &&
      !p.webkitFullscreenElement &&
      (!R ||
        I !== f.innerWidth ||
        Math.abs(f.innerHeight - z) > f.innerHeight * 0.25) &&
      v.restart(true);
  },
  st = {},
  lt = [],
  ut = function _softRefresh() {
    return je(Ft, "scrollEnd", _softRefresh) || yt(true);
  },
  ct = function _dispatch(e) {
    return (
      (st[e] &&
        st[e].map(function (e) {
          return e();
        })) ||
      lt
    );
  },
  ft = [],
  pt = function _revertRecorded(e) {
    for (var t = 0; t < ft.length; t += 5)
      if (!e || (ft[t + 4] && ft[t + 4].query === e)) {
        ft[t].style.cssText = ft[t + 1];
        ft[t].getBBox && ft[t].setAttribute("transform", ft[t + 2] || "");
        ft[t + 3].uncache = 1;
      }
  },
  dt = function _revertAll(e, t) {
    var r;
    for (T = 0; T < tt.length; T++) {
      r = tt[T];
      !r || (t && r._ctx !== t) || (e ? r.kill(1) : r.revert(true, true));
    }
    H = true;
    t && pt(t);
    t || ct("revert");
  },
  ht = function _clearScrollMemory(e, t) {
    n.cache++;
    (t || !U) &&
      n.forEach(function (e) {
        return ge(e) && e.cacheID++ && (e.rec = 0);
      });
    he(e) && (f.history.scrollRestoration = N = e);
  },
  gt = 0,
  vt = function _queueRefreshAll() {
    if (Y !== gt) {
      var e = (Y = gt);
      requestAnimationFrame(function () {
        return e === gt && yt(true);
      });
    }
  },
  mt = function _refresh100vh() {
    h.appendChild(F);
    L = (!O && F.offsetHeight) || f.innerHeight;
    h.removeChild(F);
  },
  _t = function _hideAllMarkers(e) {
    return m(
      ".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end"
    ).forEach(function (t) {
      return (t.style.display = e ? "none" : "block");
    });
  },
  yt = function _refreshAll(e, t) {
    if (!Z || e || H) {
      mt();
      U = Ft.isRefreshing = true;
      n.forEach(function (e) {
        return ge(e) && ++e.cacheID && (e.rec = e());
      });
      var r = ct("refreshInit");
      E && Ft.sort();
      t || dt();
      n.forEach(function (e) {
        if (ge(e)) {
          e.smooth && (e.target.style.scrollBehavior = "auto");
          e(0);
        }
      });
      tt.slice(0).forEach(function (e) {
        return e.refresh();
      });
      H = false;
      tt.forEach(function (e) {
        if (e._subPinOffset && e.pin) {
          var t = e.vars.horizontal ? "offsetWidth" : "offsetHeight",
            r = e.pin[t];
          e.revert(true, 1);
          e.adjustPinSpacing(e.pin[t] - r);
          e.refresh();
        }
      });
      W = 1;
      _t(true);
      tt.forEach(function (e) {
        var t = pe(e.scroller, e._dir),
          r = e.vars.end === "max" || (e._endClamp && e.end > t),
          n = e._startClamp && e.start >= t;
        (r || n) &&
          e.setPositions(
            n ? t - 1 : e.start,
            r ? Math.max(n ? t : e.start + 1, t) : e.end,
            true
          );
      });
      _t(false);
      W = 0;
      r.forEach(function (e) {
        return e && e.render && e.render(-1);
      });
      n.forEach(function (e) {
        if (ge(e)) {
          e.smooth &&
            requestAnimationFrame(function () {
              return (e.target.style.scrollBehavior = "smooth");
            });
          e.rec && e(e.rec);
        }
      });
      ht(N, 1);
      v.pause();
      gt++;
      U = 2;
      wt(2);
      tt.forEach(function (e) {
        return ge(e.vars.onRefresh) && e.vars.onRefresh(e);
      });
      U = Ft.isRefreshing = false;
      ct("refresh");
    } else Xe(Ft, "scrollEnd", ut);
  },
  bt = 0,
  xt = 1,
  wt = function _updateAll(e) {
    if (e === 2 || (!U && !H)) {
      Ft.isUpdating = true;
      X && X.update(0);
      var t = tt.length,
        r = G(),
        n = r - K >= 50,
        i = t && tt[0].scroll();
      xt = bt > i ? -1 : 1;
      U || (bt = i);
      if (n) {
        if (Z && !w && r - Z > 200) {
          Z = 0;
          ct("scrollEnd");
        }
        y = K;
        K = r;
      }
      if (xt < 0) {
        T = t;
        while (T-- > 0) tt[T] && tt[T].update(0, n);
        xt = 1;
      } else for (T = 0; T < t; T++) tt[T] && tt[T].update(0, n);
      Ft.isUpdating = false;
    }
    q = 0;
  },
  St = [
    xe,
    we,
    Te,
    Se,
    Re + Me,
    Re + Pe,
    Re + Ae,
    Re + Ee,
    "display",
    "flexShrink",
    "float",
    "zIndex",
    "gridColumnStart",
    "gridColumnEnd",
    "gridRowStart",
    "gridRowEnd",
    "gridArea",
    "justifySelf",
    "alignSelf",
    "placeSelf",
    "order",
  ],
  Tt = St.concat([
    Ce,
    ke,
    "boxSizing",
    "max" + ze,
    "max" + Ie,
    "position",
    Re,
    Oe,
    Oe + Ae,
    Oe + Pe,
    Oe + Me,
    Oe + Ee,
  ]),
  Ct = function _swapPinOut(e, t, r) {
    Et(r);
    var n = e._gsap;
    if (n.spacerIsNative) Et(n.spacerState);
    else if (e._gsap.swappedIn) {
      var i = t.parentNode;
      if (i) {
        i.insertBefore(e, t);
        i.removeChild(t);
      }
    }
    e._gsap.swappedIn = false;
  },
  kt = function _swapPinIn(e, t, n, o) {
    if (!e._gsap.swappedIn) {
      var a,
        s = St.length,
        l = t.style,
        u = e.style;
      while (s--) {
        a = St[s];
        l[a] = n[a];
      }
      l.position = n.position === "absolute" ? "absolute" : "relative";
      n.display === "inline" && (l.display = "inline-block");
      u[Te] = u[Se] = "auto";
      l.flexBasis = n.flexBasis || "auto";
      l.overflow = "visible";
      l.boxSizing = "border-box";
      l[Ce] = He(e, i) + Be;
      l[ke] = He(e, r) + Be;
      l[Oe] = u[Re] = u[we] = u[xe] = "0";
      Et(o);
      u[Ce] = u["max" + ze] = n[Ce];
      u[ke] = u["max" + Ie] = n[ke];
      u[Oe] = n[Oe];
      if (e.parentNode !== t) {
        e.parentNode.insertBefore(t, e);
        t.appendChild(e);
      }
      e._gsap.swappedIn = true;
    }
  },
  Pt = /([A-Z])/g,
  Et = function _setState(e) {
    if (e) {
      var t,
        r,
        n = e.t.style,
        i = e.length,
        o = 0;
      (e.t._gsap || u.core.getCache(e.t)).uncache = 1;
      for (; o < i; o += 2) {
        r = e[o + 1];
        t = e[o];
        r
          ? (n[t] = r)
          : n[t] && n.removeProperty(t.replace(Pt, "-$1").toLowerCase());
      }
    }
  },
  At = function _getState(e) {
    var t = Tt.length,
      r = e.style,
      n = [],
      i = 0;
    for (; i < t; i++) n.push(Tt[i], r[Tt[i]]);
    n.t = e;
    return n;
  },
  Mt = function _copyState(e, t, r) {
    var n,
      i = [],
      o = e.length,
      a = r ? 8 : 0;
    for (; a < o; a += 2) {
      n = e[a];
      i.push(n, n in t ? t[n] : e[a + 1]);
    }
    i.t = e.t;
    return i;
  },
  Ot = { left: 0, top: 0 },
  Rt = function _parsePosition(e, t, r, n, i, a, s, l, c, f, p, g, v, m) {
    ge(e) && (e = e(l));
    he(e) &&
      e.substr(0, 3) === "max" &&
      (e = g + (e.charAt(4) === "=" ? Je("0" + e.substr(3), r) : 0));
    var _,
      y,
      b,
      x = v ? v.time() : 0;
    v && v.seek(0);
    isNaN(e) || (e = +e);
    if (ve(e)) {
      v &&
        (e = u.utils.mapRange(
          v.scrollTrigger.start,
          v.scrollTrigger.end,
          0,
          g,
          e
        ));
      s && et(s, r, n, true);
    } else {
      ge(t) && (t = t(l));
      var w,
        S,
        T,
        C,
        k = (e || "0").split(" ");
      b = o(t, l) || h;
      w = Le(b) || {};
      if ((!w || (!w.left && !w.top)) && De(b).display === "none") {
        C = b.style.display;
        b.style.display = "block";
        w = Le(b);
        C ? (b.style.display = C) : b.style.removeProperty("display");
      }
      S = Je(k[0], w[n.d]);
      T = Je(k[1] || "0", r);
      e = w[n.p] - c[n.p] - f + S + i - T;
      s && et(s, T, n, r - T < 20 || (s._isStart && T > 20));
      r -= r - T;
    }
    if (m) {
      l[m] = e || -0.001;
      e < 0 && (e = 0);
    }
    if (a) {
      var P = e + r,
        E = a._isStart;
      _ = "scroll" + n.d2;
      et(
        a,
        P,
        n,
        (E && P > 20) ||
          (!E && (p ? Math.max(h[_], d[_]) : a.parentNode[_]) <= P + 1)
      );
      if (p) {
        c = Le(s);
        p && (a.style[n.op.p] = c[n.op.p] - n.op.m - a._offset + Be);
      }
    }
    if (v && b) {
      _ = Le(b);
      v.seek(g);
      y = Le(b);
      v._caScrollDist = _[n.p] - y[n.p];
      e = (e / v._caScrollDist) * g;
    }
    v && v.seek(x);
    return v ? e : Math.round(e);
  },
  zt = /(webkit|moz|length|cssText|inset)/i,
  It = function _reparent(e, t, r, n) {
    if (e.parentNode !== t) {
      var i,
        o,
        a = e.style;
      if (t === h) {
        e._stOrig = a.cssText;
        o = De(e);
        for (i in o)
          +i ||
            zt.test(i) ||
            !o[i] ||
            typeof a[i] !== "string" ||
            i === "0" ||
            (a[i] = o[i]);
        a.top = r;
        a.left = n;
      } else a.cssText = e._stOrig;
      u.core.getCache(e).uncache = 1;
      t.appendChild(e);
    }
  },
  Bt = function _interruptionTracker(e, t, r) {
    var n = t,
      i = n;
    return function (t) {
      var o = Math.round(e());
      if (o !== n && o !== i && Math.abs(o - n) > 3 && Math.abs(o - i) > 3) {
        t = o;
        r && r();
      }
      i = n;
      n = t;
      return t;
    };
  },
  Dt = function _shiftMarker(e, t, r) {
    var n = {};
    n[t.p] = "+=" + r;
    u.set(e, n);
  },
  Nt = function _getTweenCreator(e, t) {
    var r = a(e, t),
      i = "_scroll" + t.p2,
      o = function getTween(t, o, a, s, l) {
        var c = getTween.tween,
          f = o.onComplete,
          p = {};
        a = a || r();
        var d = Bt(r, a, function () {
          c.kill();
          getTween.tween = 0;
        });
        l = (s && l) || 0;
        s = s || t - a;
        c && c.kill();
        o[i] = t;
        o.inherit = false;
        o.modifiers = p;
        p[i] = function () {
          return d(a + s * c.ratio + l * c.ratio * c.ratio);
        };
        o.onUpdate = function () {
          n.cache++;
          getTween.tween && wt();
        };
        o.onComplete = function () {
          getTween.tween = 0;
          f && f.call(c);
        };
        c = getTween.tween = u.to(e, o);
        return c;
      };
    e[i] = r;
    r.wheelHandler = function () {
      return o.tween && o.tween.kill() && (o.tween = 0);
    };
    Xe(e, "wheel", r.wheelHandler);
    Ft.isTouch && Xe(e, "touchmove", r.wheelHandler);
    return o;
  };
var Ft = (function () {
  function ScrollTrigger(e, t) {
    c ||
      ScrollTrigger.register(u) ||
      console.warn("Please gsap.registerPlugin(ScrollTrigger)");
    D(this);
    this.init(e, t);
  }
  var l = ScrollTrigger.prototype;
  l.init = function init(s, l) {
    this.progress = this.start = 0;
    this.vars && this.kill(true, true);
    if ($) {
      s = Fe(he(s) || ve(s) || s.nodeType ? { trigger: s } : s, Ze);
      var c,
        g,
        v,
        b,
        S,
        C,
        k,
        P,
        M,
        O,
        R,
        z,
        I,
        B,
        D,
        N,
        F,
        L,
        H,
        q,
        Y,
        K,
        ee,
        te,
        re,
        oe,
        ae,
        le,
        ue,
        de,
        xe,
        we,
        Se,
        Te,
        We,
        Ye,
        Ge,
        $e,
        et,
        nt = s,
        ot = nt.onUpdate,
        st = nt.toggleClass,
        lt = nt.id,
        ct = nt.onToggle,
        ft = nt.onRefresh,
        pt = nt.scrub,
        dt = nt.trigger,
        ht = nt.pin,
        gt = nt.pinSpacing,
        mt = nt.invalidateOnRefresh,
        _t = nt.anticipatePin,
        yt = nt.onScrubComplete,
        bt = nt.onSnapComplete,
        wt = nt.once,
        St = nt.snap,
        Tt = nt.pinReparent,
        Pt = nt.pinSpacer,
        Ot = nt.containerAnimation,
        zt = nt.fastScrollEnd,
        Bt = nt.preventOverlaps,
        Ft =
          s.horizontal || (s.containerAnimation && s.horizontal !== false)
            ? i
            : r,
        Lt = !pt && pt !== 0,
        Ht = o(s.scroller || f),
        Wt = u.core.getCache(Ht),
        Vt = se(Ht),
        qt =
          ("pinType" in s ? s.pinType : e(Ht, "pinType") || (Vt && "fixed")) ===
          "fixed",
        Ut = [s.onEnter, s.onLeave, s.onEnterBack, s.onLeaveBack],
        Yt = Lt && s.toggleActions.split(" "),
        Xt = "markers" in s ? s.markers : Ze.markers,
        jt = Vt ? 0 : parseFloat(De(Ht)["border" + Ft.p2 + ze]) || 0,
        Gt = this,
        Kt =
          s.onRefreshInit &&
          function () {
            return s.onRefreshInit(Gt);
          },
        Zt = ce(Ht, Vt, Ft),
        $t = fe(Ht, Vt),
        Jt = 0,
        Qt = 0,
        er = 0,
        tr = a(Ht, Ft);
      Gt._startClamp = Gt._endClamp = false;
      Gt._dir = Ft;
      _t *= 45;
      Gt.scroller = Ht;
      Gt.scroll = Ot ? Ot.time.bind(Ot) : tr;
      b = tr();
      Gt.vars = s;
      l = l || s.animation;
      if ("refreshPriority" in s) {
        E = 1;
        s.refreshPriority === -9999 && (X = Gt);
      }
      Wt.tweenScroll = Wt.tweenScroll || { top: Nt(Ht, r), left: Nt(Ht, i) };
      Gt.tweenTo = c = Wt.tweenScroll[Ft.p];
      Gt.scrubDuration = function (e) {
        Se = ve(e) && e;
        if (Se)
          we
            ? we.duration(e)
            : (we = u.to(l, {
                ease: "expo",
                totalProgress: "+=0",
                inherit: false,
                duration: Se,
                paused: true,
                onComplete: function onComplete() {
                  return yt && yt(Gt);
                },
              }));
        else {
          we && we.progress(1).kill();
          we = 0;
        }
      };
      if (l) {
        l.vars.lazy = false;
        (l._initted && !Gt.isReverted) ||
          (l.vars.immediateRender !== false &&
            s.immediateRender !== false &&
            l.duration() &&
            l.render(0, true, true));
        Gt.animation = l.pause();
        l.scrollTrigger = Gt;
        Gt.scrubDuration(pt);
        de = 0;
        lt || (lt = l.vars.id);
      }
      if (St) {
        (me(St) && !St.push) || (St = { snapTo: St });
        "scrollBehavior" in h.style &&
          u.set(Vt ? [h, d] : Ht, { scrollBehavior: "auto" });
        n.forEach(function (e) {
          return (
            ge(e) &&
            e.target === (Vt ? p.scrollingElement || d : Ht) &&
            (e.smooth = false)
          );
        });
        v = ge(St.snapTo)
          ? St.snapTo
          : St.snapTo === "labels"
          ? Ve(l)
          : St.snapTo === "labelsDirectional"
          ? Ue(l)
          : St.directional !== false
          ? function (e, t) {
              return qe(St.snapTo)(e, G() - Qt < 500 ? 0 : t.direction);
            }
          : u.utils.snap(St.snapTo);
        Te = St.duration || { min: 0.1, max: 2 };
        Te = me(Te) ? _(Te.min, Te.max) : _(Te, Te);
        We = u
          .delayedCall(St.delay || Se / 2 || 0.1, function () {
            var e = tr(),
              t = G() - Qt < 500,
              r = c.tween;
            if (!(t || Math.abs(Gt.getVelocity()) < 10) || r || w || Jt === e)
              Gt.isActive && Jt !== e && We.restart(true);
            else {
              var n,
                i,
                o = (e - C) / B,
                a = l && !Lt ? l.totalProgress() : o,
                s = t ? 0 : ((a - xe) / (G() - y)) * 1e3 || 0,
                f = u.utils.clamp(-o, 1 - o, (be(s / 2) * s) / 0.185),
                p = o + (St.inertia === false ? 0 : f),
                d = St,
                h = d.onStart,
                g = d.onInterrupt,
                m = d.onComplete;
              n = v(p, Gt);
              ve(n) || (n = p);
              i = Math.round(C + n * B);
              if (e <= k && e >= C && i !== e) {
                if (r && !r._initted && r.data <= be(i - e)) return;
                St.inertia === false && (f = n - o);
                c(
                  i,
                  {
                    duration: Te(
                      be(
                        (Math.max(be(p - a), be(n - a)) * 0.185) / s / 0.05 || 0
                      )
                    ),
                    ease: St.ease || "power3",
                    data: be(i - e),
                    onInterrupt: function onInterrupt() {
                      return We.restart(true) && g && g(Gt);
                    },
                    onComplete: function onComplete() {
                      Gt.update();
                      Jt = tr();
                      l &&
                        (we
                          ? we.resetTo("totalProgress", n, l._tTime / l._tDur)
                          : l.progress(n));
                      de = xe = l && !Lt ? l.totalProgress() : Gt.progress;
                      bt && bt(Gt);
                      m && m(Gt);
                    },
                  },
                  e,
                  f * B,
                  i - e - f * B
                );
                h && h(Gt, c.tween);
              }
            }
          })
          .pause();
      }
      lt && (rt[lt] = Gt);
      dt = Gt.trigger = o(dt || (ht !== true && ht));
      et = dt && dt._gsap && dt._gsap.stRevert;
      et && (et = et(Gt));
      ht = ht === true ? dt : o(ht);
      he(st) && (st = { targets: dt, className: st });
      if (ht) {
        gt === false ||
          gt === Re ||
          (gt =
            !(
              !gt &&
              ht.parentNode &&
              ht.parentNode.style &&
              De(ht.parentNode).display === "flex"
            ) && Oe);
        Gt.pin = ht;
        g = u.core.getCache(ht);
        if (g.spacer) D = g.pinState;
        else {
          if (Pt) {
            Pt = o(Pt);
            Pt && !Pt.nodeType && (Pt = Pt.current || Pt.nativeElement);
            g.spacerIsNative = !!Pt;
            Pt && (g.spacerState = At(Pt));
          }
          g.spacer = L = Pt || p.createElement("div");
          L.classList.add("pin-spacer");
          lt && L.classList.add("pin-spacer-" + lt);
          g.pinState = D = At(ht);
        }
        s.force3D !== false && u.set(ht, { force3D: true });
        Gt.spacer = L = g.spacer;
        ue = De(ht);
        te = ue[gt + Ft.os2];
        q = u.getProperty(ht);
        Y = u.quickSetter(ht, Ft.a, Be);
        kt(ht, L, ue);
        F = At(ht);
      }
      if (Xt) {
        z = me(Xt) ? Fe(Xt, Ke) : Ke;
        O = Qe("scroller-start", lt, Ht, Ft, z, 0);
        R = Qe("scroller-end", lt, Ht, Ft, z, 0, O);
        H = O["offset" + Ft.op.d2];
        var rr = o(e(Ht, "content") || Ht);
        P = this.markerStart = Qe("start", lt, rr, Ft, z, H, 0, Ot);
        M = this.markerEnd = Qe("end", lt, rr, Ft, z, H, 0, Ot);
        Ot && ($e = u.quickSetter([P, M], Ft.a, Be));
        if (!qt && !(t.length && e(Ht, "fixedMarkers") === true)) {
          Ne(Vt ? h : Ht);
          u.set([O, R], { force3D: true });
          oe = u.quickSetter(O, Ft.a, Be);
          le = u.quickSetter(R, Ft.a, Be);
        }
      }
      if (Ot) {
        var nr = Ot.vars.onUpdate,
          ir = Ot.vars.onUpdateParams;
        Ot.eventCallback("onUpdate", function () {
          Gt.update(0, 0, 1);
          nr && nr.apply(Ot, ir || []);
        });
      }
      Gt.previous = function () {
        return tt[tt.indexOf(Gt) - 1];
      };
      Gt.next = function () {
        return tt[tt.indexOf(Gt) + 1];
      };
      Gt.revert = function (e, t) {
        if (!t) return Gt.kill(true);
        var r = e !== false || !Gt.enabled,
          n = x;
        if (r !== Gt.isReverted) {
          if (r) {
            Ye = Math.max(tr(), Gt.scroll.rec || 0);
            er = Gt.progress;
            Ge = l && l.progress();
          }
          P &&
            [P, M, O, R].forEach(function (e) {
              return (e.style.display = r ? "none" : "block");
            });
          if (r) {
            x = Gt;
            Gt.update(r);
          }
          !ht ||
            (Tt && Gt.isActive) ||
            (r ? Ct(ht, L, D) : kt(ht, L, De(ht), re));
          r || Gt.update(r);
          x = n;
          Gt.isReverted = r;
        }
      };
      Gt.refresh = function (e, t, n, f) {
        if ((!x && Gt.enabled) || t)
          if (ht && e && Z) Xe(ScrollTrigger, "scrollEnd", ut);
          else {
            !U && Kt && Kt(Gt);
            x = Gt;
            if (c.tween && !n) {
              c.tween.kill();
              c.tween = 0;
            }
            we && we.pause();
            mt && l && l.revert({ kill: false }).invalidate();
            Gt.isReverted || Gt.revert(true, true);
            Gt._subPinOffset = false;
            var g,
              v,
              m,
              _,
              y,
              w,
              T,
              E,
              z,
              H,
              V,
              Y,
              X,
              j = Zt(),
              $ = $t(),
              Q = Ot ? Ot.duration() : pe(Ht, Ft),
              te = B <= 0.01,
              ne = 0,
              ie = f || 0,
              oe = me(n) ? n.end : s.end,
              se = s.endTrigger || dt,
              le = me(n)
                ? n.start
                : s.start ||
                  (s.start !== 0 && dt ? (ht ? "0 0" : "0 100%") : 0),
              ue = (Gt.pinnedContainer =
                s.pinnedContainer && o(s.pinnedContainer, Gt)),
              ce = (dt && Math.max(0, tt.indexOf(Gt))) || 0,
              fe = ce;
            if (Xt && me(n)) {
              Y = u.getProperty(O, Ft.p);
              X = u.getProperty(R, Ft.p);
            }
            while (fe--) {
              w = tt[fe];
              w.end || w.refresh(0, 1) || (x = Gt);
              T = w.pin;
              if (T && (T === dt || T === ht || T === ue) && !w.isReverted) {
                H || (H = []);
                H.unshift(w);
                w.revert(true, true);
              }
              if (w !== tt[fe]) {
                ce--;
                fe--;
              }
            }
            ge(le) && (le = le(Gt));
            le = J(le, "start", Gt);
            C =
              Rt(
                le,
                dt,
                j,
                Ft,
                tr(),
                P,
                O,
                Gt,
                $,
                jt,
                qt,
                Q,
                Ot,
                Gt._startClamp && "_startClamp"
              ) || (ht ? -0.001 : 0);
            ge(oe) && (oe = oe(Gt));
            if (he(oe) && !oe.indexOf("+="))
              if (~oe.indexOf(" ")) oe = (he(le) ? le.split(" ")[0] : "") + oe;
              else {
                ne = Je(oe.substr(2), j);
                oe = he(le)
                  ? le
                  : (Ot
                      ? u.utils.mapRange(
                          0,
                          Ot.duration(),
                          Ot.scrollTrigger.start,
                          Ot.scrollTrigger.end,
                          C
                        )
                      : C) + ne;
                se = dt;
              }
            oe = J(oe, "end", Gt);
            k =
              Math.max(
                C,
                Rt(
                  oe || (se ? "100% 0" : Q),
                  se,
                  j,
                  Ft,
                  tr() + ne,
                  M,
                  R,
                  Gt,
                  $,
                  jt,
                  qt,
                  Q,
                  Ot,
                  Gt._endClamp && "_endClamp"
                )
              ) || -0.001;
            ne = 0;
            fe = ce;
            while (fe--) {
              w = tt[fe];
              T = w.pin;
              if (T && w.start - w._pinPush <= C && !Ot && w.end > 0) {
                g = w.end - (Gt._startClamp ? Math.max(0, w.start) : w.start);
                ((T === dt && w.start - w._pinPush < C) || T === ue) &&
                  isNaN(le) &&
                  (ne += g * (1 - w.progress));
                T === ht && (ie += g);
              }
            }
            C += ne;
            k += ne;
            Gt._startClamp && (Gt._startClamp += ne);
            if (Gt._endClamp && !U) {
              Gt._endClamp = k || -0.001;
              k = Math.min(k, pe(Ht, Ft));
            }
            B = k - C || ((C -= 0.01) && 0.001);
            te && (er = u.utils.clamp(0, 1, u.utils.normalize(C, k, Ye)));
            Gt._pinPush = ie;
            if (P && ne) {
              g = {};
              g[Ft.a] = "+=" + ne;
              ue && (g[Ft.p] = "-=" + tr());
              u.set([P, M], g);
            }
            if (!ht || (W && Gt.end >= pe(Ht, Ft))) {
              if (dt && tr() && !Ot) {
                v = dt.parentNode;
                while (v && v !== h) {
                  if (v._pinOffset) {
                    C -= v._pinOffset;
                    k -= v._pinOffset;
                  }
                  v = v.parentNode;
                }
              }
            } else {
              g = De(ht);
              _ = Ft === r;
              m = tr();
              K = parseFloat(q(Ft.a)) + ie;
              if (!Q && k > 1) {
                V = (Vt ? p.scrollingElement || d : Ht).style;
                V = { style: V, value: V["overflow" + Ft.a.toUpperCase()] };
                Vt &&
                  De(h)["overflow" + Ft.a.toUpperCase()] !== "scroll" &&
                  (V.style["overflow" + Ft.a.toUpperCase()] = "scroll");
              }
              kt(ht, L, g);
              F = At(ht);
              v = Le(ht, true);
              E = qt && a(Ht, _ ? i : r)();
              if (gt) {
                re = [gt + Ft.os2, B + ie + Be];
                re.t = L;
                fe = gt === Oe ? He(ht, Ft) + B + ie : 0;
                if (fe) {
                  re.push(Ft.d, fe + Be);
                  L.style.flexBasis !== "auto" && (L.style.flexBasis = fe + Be);
                }
                Et(re);
                ue &&
                  tt.forEach(function (e) {
                    e.pin === ue &&
                      e.vars.pinSpacing !== false &&
                      (e._subPinOffset = true);
                  });
                qt && tr(Ye);
              } else {
                fe = He(ht, Ft);
                fe &&
                  L.style.flexBasis !== "auto" &&
                  (L.style.flexBasis = fe + Be);
              }
              if (qt) {
                y = {
                  top: v.top + (_ ? m - C : E) + Be,
                  left: v.left + (_ ? E : m - C) + Be,
                  boxSizing: "border-box",
                  position: "fixed",
                };
                y[Ce] = y["max" + ze] = Math.ceil(v.width) + Be;
                y[ke] = y["max" + Ie] = Math.ceil(v.height) + Be;
                y[Re] = y[Re + Ae] = y[Re + Pe] = y[Re + Me] = y[Re + Ee] = "0";
                y[Oe] = g[Oe];
                y[Oe + Ae] = g[Oe + Ae];
                y[Oe + Pe] = g[Oe + Pe];
                y[Oe + Me] = g[Oe + Me];
                y[Oe + Ee] = g[Oe + Ee];
                N = Mt(D, y, Tt);
                U && tr(0);
              }
              if (l) {
                z = l._initted;
                A(1);
                l.render(l.duration(), true, true);
                ee = q(Ft.a) - K + B + ie;
                ae = Math.abs(B - ee) > 1;
                qt && ae && N.splice(N.length - 2, 2);
                l.render(0, true, true);
                z || l.invalidate(true);
                l.parent || l.totalTime(l.totalTime());
                A(0);
              } else ee = B;
              V &&
                (V.value
                  ? (V.style["overflow" + Ft.a.toUpperCase()] = V.value)
                  : V.style.removeProperty("overflow-" + Ft.a));
            }
            H &&
              H.forEach(function (e) {
                return e.revert(false, true);
              });
            Gt.start = C;
            Gt.end = k;
            b = S = U ? Ye : tr();
            if (!Ot && !U) {
              b < Ye && tr(Ye);
              Gt.scroll.rec = 0;
            }
            Gt.revert(false, true);
            Qt = G();
            if (We) {
              Jt = -1;
              We.restart(true);
            }
            x = 0;
            l &&
              Lt &&
              (l._initted || Ge) &&
              l.progress() !== Ge &&
              l.progress(Ge || 0, true).render(l.time(), true, true);
            if (te || er !== Gt.progress || Ot || mt) {
              l &&
                !Lt &&
                l.totalProgress(
                  Ot && C < -0.001 && !er ? u.utils.normalize(C, k, 0) : er,
                  true
                );
              Gt.progress = te || (b - C) / B === er ? 0 : er;
            }
            ht && gt && (L._pinOffset = Math.round(Gt.progress * ee));
            we && we.invalidate();
            if (!isNaN(Y)) {
              Y -= u.getProperty(O, Ft.p);
              X -= u.getProperty(R, Ft.p);
              Dt(O, Ft, Y);
              Dt(P, Ft, Y - (f || 0));
              Dt(R, Ft, X);
              Dt(M, Ft, X - (f || 0));
            }
            te && !U && Gt.update();
            if (ft && !U && !I) {
              I = true;
              ft(Gt);
              I = false;
            }
          }
      };
      Gt.getVelocity = function () {
        return ((tr() - S) / (G() - y)) * 1e3 || 0;
      };
      Gt.endAnimation = function () {
        _e(Gt.callbackAnimation);
        l &&
          (we
            ? we.progress(1)
            : l.paused()
            ? Lt || _e(l, Gt.direction < 0, 1)
            : _e(l, l.reversed()));
      };
      Gt.labelToScroll = function (e) {
        return (
          (l &&
            l.labels &&
            (C || Gt.refresh() || C) + (l.labels[e] / l.duration()) * B) ||
          0
        );
      };
      Gt.getTrailing = function (e) {
        var t = tt.indexOf(Gt),
          r = Gt.direction > 0 ? tt.slice(0, t).reverse() : tt.slice(t + 1);
        return (
          he(e)
            ? r.filter(function (t) {
                return t.vars.preventOverlaps === e;
              })
            : r
        ).filter(function (e) {
          return Gt.direction > 0 ? e.end <= C : e.start >= k;
        });
      };
      Gt.update = function (e, t, n) {
        if (!Ot || n || e) {
          var i,
            o,
            a,
            s,
            u,
            f,
            p,
            d,
            g = U === true ? Ye : Gt.scroll(),
            v = e ? 0 : (g - C) / B,
            _ = v < 0 ? 0 : v > 1 ? 1 : v || 0,
            w = Gt.progress;
          if (t) {
            S = b;
            b = Ot ? tr() : g;
            if (St) {
              xe = de;
              de = l && !Lt ? l.totalProgress() : _;
            }
          }
          _t &&
            ht &&
            !x &&
            !j &&
            Z &&
            (!_ && C < g + ((g - S) / (G() - y)) * _t
              ? (_ = 1e-4)
              : _ === 1 && k > g + ((g - S) / (G() - y)) * _t && (_ = 0.9999));
          if (_ !== w && Gt.enabled) {
            i = Gt.isActive = !!_ && _ < 1;
            o = !!w && w < 1;
            f = i !== o;
            u = f || !!_ !== !!w;
            Gt.direction = _ > w ? 1 : -1;
            Gt.progress = _;
            if (u && !x) {
              a = _ && !w ? 0 : _ === 1 ? 1 : w === 1 ? 2 : 3;
              if (Lt) {
                s = (!f && Yt[a + 1] !== "none" && Yt[a + 1]) || Yt[a];
                d = l && (s === "complete" || s === "reset" || s in l);
              }
            }
            Bt &&
              (f || d) &&
              (d || pt || !l) &&
              (ge(Bt)
                ? Bt(Gt)
                : Gt.getTrailing(Bt).forEach(function (e) {
                    return e.endAnimation();
                  }));
            if (!Lt)
              if (!we || x || j) l && l.totalProgress(_, !!(x && (Qt || e)));
              else {
                we._dp._time - we._start !== we._time &&
                  we.render(we._dp._time - we._start);
                if (we.resetTo)
                  we.resetTo("totalProgress", _, l._tTime / l._tDur);
                else {
                  we.vars.totalProgress = _;
                  we.invalidate().restart();
                }
              }
            if (ht) {
              e && gt && (L.style[gt + Ft.os2] = te);
              if (qt) {
                if (u) {
                  p = !e && _ > w && k + 1 > g && g + 1 >= pe(Ht, Ft);
                  if (Tt)
                    if (e || (!i && !p)) It(ht, L);
                    else {
                      var T = Le(ht, true),
                        P = g - C;
                      It(
                        ht,
                        h,
                        T.top + (Ft === r ? P : 0) + Be,
                        T.left + (Ft === r ? 0 : P) + Be
                      );
                    }
                  Et(i || p ? N : F);
                  (ae && _ < 1 && i) || Y(K + (_ !== 1 || p ? 0 : ee));
                }
              } else Y(ie(K + ee * _));
            }
            St && !c.tween && !x && !j && We.restart(true);
            st &&
              (f || (wt && _ && (_ < 1 || !V))) &&
              m(st.targets).forEach(function (e) {
                return e.classList[i || wt ? "add" : "remove"](st.className);
              });
            ot && !Lt && !e && ot(Gt);
            if (u && !x) {
              if (Lt) {
                d &&
                  (s === "complete"
                    ? l.pause().totalProgress(1)
                    : s === "reset"
                    ? l.restart(true).pause()
                    : s === "restart"
                    ? l.restart(true)
                    : l[s]());
                ot && ot(Gt);
              }
              if (f || !V) {
                ct && f && ye(Gt, ct);
                Ut[a] && ye(Gt, Ut[a]);
                wt && (_ === 1 ? Gt.kill(false, 1) : (Ut[a] = 0));
                if (!f) {
                  a = _ === 1 ? 1 : 3;
                  Ut[a] && ye(Gt, Ut[a]);
                }
              }
              if (
                zt &&
                !i &&
                Math.abs(Gt.getVelocity()) > (ve(zt) ? zt : 2500)
              ) {
                _e(Gt.callbackAnimation);
                we ? we.progress(1) : _e(l, s === "reverse" ? 1 : !_, 1);
              }
            } else Lt && ot && !x && ot(Gt);
          }
          if (le) {
            var E = Ot ? (g / Ot.duration()) * (Ot._caScrollDist || 0) : g;
            oe(E + (O._isFlipped ? 1 : 0));
            le(E);
          }
          $e && $e((-g / Ot.duration()) * (Ot._caScrollDist || 0));
        }
      };
      Gt.enable = function (e, t) {
        if (!Gt.enabled) {
          Gt.enabled = true;
          Xe(Ht, "resize", at);
          Vt || Xe(Ht, "scroll", it);
          Kt && Xe(ScrollTrigger, "refreshInit", Kt);
          if (e !== false) {
            Gt.progress = er = 0;
            b = S = Jt = tr();
          }
          t !== false && Gt.refresh();
        }
      };
      Gt.getTween = function (e) {
        return e && c ? c.tween : we;
      };
      Gt.setPositions = function (e, t, r, n) {
        if (Ot) {
          var i = Ot.scrollTrigger,
            o = Ot.duration(),
            a = i.end - i.start;
          e = i.start + (a * e) / o;
          t = i.start + (a * t) / o;
        }
        Gt.refresh(
          false,
          false,
          {
            start: Q(e, r && !!Gt._startClamp),
            end: Q(t, r && !!Gt._endClamp),
          },
          n
        );
        Gt.update();
      };
      Gt.adjustPinSpacing = function (e) {
        if (re && e) {
          var t = re.indexOf(Ft.d) + 1;
          re[t] = parseFloat(re[t]) + e + Be;
          re[1] = parseFloat(re[1]) + e + Be;
          Et(re);
        }
      };
      Gt.disable = function (e, t) {
        if (Gt.enabled) {
          e !== false && Gt.revert(true, true);
          Gt.enabled = Gt.isActive = false;
          t || (we && we.pause());
          Ye = 0;
          g && (g.uncache = 1);
          Kt && je(ScrollTrigger, "refreshInit", Kt);
          if (We) {
            We.pause();
            c.tween && c.tween.kill() && (c.tween = 0);
          }
          if (!Vt) {
            var r = tt.length;
            while (r--) if (tt[r].scroller === Ht && tt[r] !== Gt) return;
            je(Ht, "resize", at);
            Vt || je(Ht, "scroll", it);
          }
        }
      };
      Gt.kill = function (e, t) {
        Gt.disable(e, t);
        we && !t && we.kill();
        lt && delete rt[lt];
        var r = tt.indexOf(Gt);
        r >= 0 && tt.splice(r, 1);
        r === T && xt > 0 && T--;
        r = 0;
        tt.forEach(function (e) {
          return e.scroller === Gt.scroller && (r = 1);
        });
        r || U || (Gt.scroll.rec = 0);
        if (l) {
          l.scrollTrigger = null;
          e && l.revert({ kill: false });
          t || l.kill();
        }
        P &&
          [P, M, O, R].forEach(function (e) {
            return e.parentNode && e.parentNode.removeChild(e);
          });
        X === Gt && (X = 0);
        if (ht) {
          g && (g.uncache = 1);
          r = 0;
          tt.forEach(function (e) {
            return e.pin === ht && r++;
          });
          r || (g.spacer = 0);
        }
        s.onKill && s.onKill(Gt);
      };
      tt.push(Gt);
      Gt.enable(false, false);
      et && et(Gt);
      if (l && l.add && !B) {
        var or = Gt.update;
        Gt.update = function () {
          Gt.update = or;
          C || k || Gt.refresh();
        };
        u.delayedCall(0.01, Gt.update);
        B = 0.01;
        C = k = 0;
      } else Gt.refresh();
      ht && vt();
    } else this.update = this.refresh = this.kill = ne;
  };
  ScrollTrigger.register = function register(e) {
    if (!c) {
      u = e || ae();
      oe() && window.document && ScrollTrigger.enable();
      c = $;
    }
    return c;
  };
  ScrollTrigger.defaults = function defaults(e) {
    if (e) for (var t in e) Ze[t] = e[t];
    return Ze;
  };
  ScrollTrigger.disable = function disable(e, t) {
    $ = 0;
    tt.forEach(function (r) {
      return r[t ? "kill" : "disable"](e);
    });
    je(f, "wheel", it);
    je(p, "scroll", it);
    clearInterval(b);
    je(p, "touchcancel", ne);
    je(h, "touchstart", ne);
    Ye(je, p, "pointerdown,touchstart,mousedown", te);
    Ye(je, p, "pointerup,touchend,mouseup", re);
    v.kill();
    de(je);
    for (var r = 0; r < n.length; r += 3) {
      Ge(je, n[r], n[r + 1]);
      Ge(je, n[r], n[r + 2]);
    }
  };
  ScrollTrigger.enable = function enable() {
    f = window;
    p = document;
    d = p.documentElement;
    h = p.body;
    if (u) {
      m = u.utils.toArray;
      _ = u.utils.clamp;
      D = u.core.context || ne;
      A = u.core.suppressOverwrites || ne;
      N = f.history.scrollRestoration || "auto";
      bt = f.pageYOffset;
      u.core.globals("ScrollTrigger", ScrollTrigger);
      if (h) {
        $ = 1;
        F = document.createElement("div");
        F.style.height = "100vh";
        F.style.position = "absolute";
        mt();
        ee();
        s.register(u);
        ScrollTrigger.isTouch = s.isTouch;
        B = s.isTouch && /(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent);
        R = s.isTouch === 1;
        Xe(f, "wheel", it);
        g = [f, p, d, h];
        if (u.matchMedia) {
          ScrollTrigger.matchMedia = function (e) {
            var t,
              r = u.matchMedia();
            for (t in e) r.add(t, e[t]);
            return r;
          };
          u.addEventListener("matchMediaInit", function () {
            return dt();
          });
          u.addEventListener("matchMediaRevert", function () {
            return pt();
          });
          u.addEventListener("matchMedia", function () {
            yt(0, 1);
            ct("matchMedia");
          });
          u.matchMedia("(orientation: portrait)", function () {
            ot();
            return ot;
          });
        } else console.warn("Requires GSAP 3.11.0 or later");
        ot();
        Xe(p, "scroll", it);
        var e,
          t,
          o = h.style,
          a = o.borderTopStyle,
          l = u.core.Animation.prototype;
        l.revert ||
          Object.defineProperty(l, "revert", {
            value: function value() {
              return this.time(-0.01, true);
            },
          });
        o.borderTopStyle = "solid";
        e = Le(h);
        r.m = Math.round(e.top + r.sc()) || 0;
        i.m = Math.round(e.left + i.sc()) || 0;
        a ? (o.borderTopStyle = a) : o.removeProperty("border-top-style");
        b = setInterval(nt, 250);
        u.delayedCall(0.5, function () {
          return (j = 0);
        });
        Xe(p, "touchcancel", ne);
        Xe(h, "touchstart", ne);
        Ye(Xe, p, "pointerdown,touchstart,mousedown", te);
        Ye(Xe, p, "pointerup,touchend,mouseup", re);
        S = u.utils.checkPrefix("transform");
        Tt.push(S);
        c = G();
        v = u.delayedCall(0.2, yt).pause();
        P = [
          p,
          "visibilitychange",
          function () {
            var e = f.innerWidth,
              t = f.innerHeight;
            if (p.hidden) {
              C = e;
              k = t;
            } else (C === e && k === t) || at();
          },
          p,
          "DOMContentLoaded",
          yt,
          f,
          "load",
          yt,
          f,
          "resize",
          at,
        ];
        de(Xe);
        tt.forEach(function (e) {
          return e.enable(0, 1);
        });
        for (t = 0; t < n.length; t += 3) {
          Ge(je, n[t], n[t + 1]);
          Ge(je, n[t], n[t + 2]);
        }
      }
    }
  };
  ScrollTrigger.config = function config(e) {
    "limitCallbacks" in e && (V = !!e.limitCallbacks);
    var t = e.syncInterval;
    (t && clearInterval(b)) || ((b = t) && setInterval(nt, t));
    "ignoreMobileResize" in e &&
      (R = ScrollTrigger.isTouch === 1 && e.ignoreMobileResize);
    if ("autoRefreshEvents" in e) {
      de(je) || de(Xe, e.autoRefreshEvents || "none");
      M = (e.autoRefreshEvents + "").indexOf("resize") === -1;
    }
  };
  ScrollTrigger.scrollerProxy = function scrollerProxy(e, r) {
    var i = o(e),
      a = n.indexOf(i),
      s = se(i);
    ~a && n.splice(a, s ? 6 : 2);
    r && (s ? t.unshift(f, r, h, r, d, r) : t.unshift(i, r));
  };
  ScrollTrigger.clearMatchMedia = function clearMatchMedia(e) {
    tt.forEach(function (t) {
      return t._ctx && t._ctx.query === e && t._ctx.kill(true, true);
    });
  };
  ScrollTrigger.isInViewport = function isInViewport(e, t, r) {
    var n = (he(e) ? o(e) : e).getBoundingClientRect(),
      i = n[r ? Ce : ke] * t || 0;
    return r
      ? n.right - i > 0 && n.left + i < f.innerWidth
      : n.bottom - i > 0 && n.top + i < f.innerHeight;
  };
  ScrollTrigger.positionInViewport = function positionInViewport(e, t, r) {
    he(e) && (e = o(e));
    var n = e.getBoundingClientRect(),
      i = n[r ? Ce : ke],
      a =
        t == null
          ? i / 2
          : t in $e
          ? $e[t] * i
          : ~t.indexOf("%")
          ? (parseFloat(t) * i) / 100
          : parseFloat(t) || 0;
    return r ? (n.left + a) / f.innerWidth : (n.top + a) / f.innerHeight;
  };
  ScrollTrigger.killAll = function killAll(e) {
    tt.slice(0).forEach(function (e) {
      return e.vars.id !== "ScrollSmoother" && e.kill();
    });
    if (e !== true) {
      var t = st.killAll || [];
      st = {};
      t.forEach(function (e) {
        return e();
      });
    }
  };
  return ScrollTrigger;
})();
Ft.version = "3.12.5";
Ft.saveStyles = function (e) {
  return e
    ? m(e).forEach(function (e) {
        if (e && e.style) {
          var t = ft.indexOf(e);
          t >= 0 && ft.splice(t, 5);
          ft.push(
            e,
            e.style.cssText,
            e.getBBox && e.getAttribute("transform"),
            u.core.getCache(e),
            D()
          );
        }
      })
    : ft;
};
Ft.revert = function (e, t) {
  return dt(!e, t);
};
Ft.create = function (e, t) {
  return new Ft(e, t);
};
Ft.refresh = function (e) {
  return e ? at() : (c || Ft.register()) && yt(true);
};
Ft.update = function (e) {
  return ++n.cache && wt(e === true ? 2 : 0);
};
Ft.clearScrollMemory = ht;
Ft.maxScroll = function (e, t) {
  return pe(e, t ? i : r);
};
Ft.getScrollFunc = function (e, t) {
  return a(o(e), t ? i : r);
};
Ft.getById = function (e) {
  return rt[e];
};
Ft.getAll = function () {
  return tt.filter(function (e) {
    return e.vars.id !== "ScrollSmoother";
  });
};
Ft.isScrolling = function () {
  return !!Z;
};
Ft.snapDirectional = qe;
Ft.addEventListener = function (e, t) {
  var r = st[e] || (st[e] = []);
  ~r.indexOf(t) || r.push(t);
};
Ft.removeEventListener = function (e, t) {
  var r = st[e],
    n = r && r.indexOf(t);
  n >= 0 && r.splice(n, 1);
};
Ft.batch = function (e, t) {
  var r,
    n = [],
    i = {},
    o = t.interval || 0.016,
    a = t.batchMax || 1e9,
    s = function proxyCallback(e, t) {
      var r = [],
        n = [],
        i = u
          .delayedCall(o, function () {
            t(r, n);
            r = [];
            n = [];
          })
          .pause();
      return function (e) {
        r.length || i.restart(true);
        r.push(e.trigger);
        n.push(e);
        a <= r.length && i.progress(1);
      };
    };
  for (r in t)
    i[r] =
      r.substr(0, 2) === "on" && ge(t[r]) && r !== "onRefreshInit"
        ? s(r, t[r])
        : t[r];
  if (ge(a)) {
    a = a();
    Xe(Ft, "refresh", function () {
      return (a = t.batchMax());
    });
  }
  m(e).forEach(function (e) {
    var t = {};
    for (r in i) t[r] = i[r];
    t.trigger = e;
    n.push(Ft.create(t));
  });
  return n;
};
var Lt,
  Ht = function _clampScrollAndGetDurationMultiplier(e, t, r, n) {
    t > n ? e(n) : t < 0 && e(0);
    return r > n ? (n - t) / (r - t) : r < 0 ? t / (t - r) : 1;
  },
  Wt = function _allowNativePanning(e, t) {
    t === true
      ? e.style.removeProperty("touch-action")
      : (e.style.touchAction =
          t === true
            ? "auto"
            : t
            ? "pan-" + t + (s.isTouch ? " pinch-zoom" : "")
            : "none");
    e === d && _allowNativePanning(h, t);
  },
  Vt = { auto: 1, scroll: 1 },
  qt = function _nestedScroll(e) {
    var t = e.event,
      r = e.target,
      n = e.axis;
    var i,
      o = (t.changedTouches ? t.changedTouches[0] : t).target,
      a = o._gsap || u.core.getCache(o),
      s = G();
    if (!a._isScrollT || s - a._isScrollT > 2e3) {
      while (
        o &&
        o !== h &&
        ((o.scrollHeight <= o.clientHeight && o.scrollWidth <= o.clientWidth) ||
          !(Vt[(i = De(o)).overflowY] || Vt[i.overflowX]))
      )
        o = o.parentNode;
      a._isScroll =
        o &&
        o !== r &&
        !se(o) &&
        (Vt[(i = De(o)).overflowY] || Vt[i.overflowX]);
      a._isScrollT = s;
    }
    if (a._isScroll || n === "x") {
      t.stopPropagation();
      t._gsapAllow = true;
    }
  },
  Ut = function _inputObserver(e, t, r, n) {
    return s.create({
      target: e,
      capture: true,
      debounce: false,
      lockAxis: true,
      type: t,
      onWheel: (n = n && qt),
      onPress: n,
      onDrag: n,
      onScroll: n,
      onEnable: function onEnable() {
        return r && Xe(p, s.eventTypes[0], Xt, false, true);
      },
      onDisable: function onDisable() {
        return je(p, s.eventTypes[0], Xt, true);
      },
    });
  },
  Yt = /(input|label|select|textarea)/i,
  Xt = function _captureInputs(e) {
    var t = Yt.test(e.target.tagName);
    if (t || Lt) {
      e._gsapAllow = true;
      Lt = t;
    }
  },
  jt = function _getScrollNormalizer(e) {
    me(e) || (e = {});
    e.preventDefault = e.isNormalizer = e.allowClicks = true;
    e.type || (e.type = "wheel,touch");
    e.debounce = !!e.debounce;
    e.id = e.id || "normalizer";
    var t,
      l,
      c,
      p,
      h,
      g,
      v,
      m,
      y = e,
      b = y.normalizeScrollX,
      x = y.momentum,
      w = y.allowNestedScroll,
      S = y.onRelease,
      T = o(e.target) || d,
      C = u.core.globals().ScrollSmoother,
      k = C && C.get(),
      P =
        B &&
        ((e.content && o(e.content)) ||
          (k && e.content !== false && !k.smooth() && k.content())),
      E = a(T, r),
      A = a(T, i),
      M = 1,
      O =
        (s.isTouch && f.visualViewport
          ? f.visualViewport.scale * f.visualViewport.width
          : f.outerWidth) / f.innerWidth,
      R = 0,
      z = ge(x)
        ? function () {
            return x(t);
          }
        : function () {
            return x || 2.8;
          },
      I = Ut(T, e.type, true, w),
      D = function resumeTouchMove() {
        return (p = false);
      },
      N = ne,
      F = ne,
      L = function updateClamps() {
        l = pe(T, r);
        F = _(B ? 1 : 0, l);
        b && (N = _(0, pe(T, i)));
        c = gt;
      },
      H = function removeContentOffset() {
        P._gsap.y = ie(parseFloat(P._gsap.y) + E.offset) + "px";
        P.style.transform =
          "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, " +
          parseFloat(P._gsap.y) +
          ", 0, 1)";
        E.offset = E.cacheID = 0;
      },
      W = function ignoreDrag() {
        if (p) {
          requestAnimationFrame(D);
          var e = ie(t.deltaY / 2),
            r = F(E.v - e);
          if (P && r !== E.v + E.offset) {
            E.offset = r - E.v;
            var i = ie((parseFloat(P && P._gsap.y) || 0) - E.offset);
            P.style.transform =
              "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, " +
              i +
              ", 0, 1)";
            P._gsap.y = i + "px";
            E.cacheID = n.cache;
            wt();
          }
          return true;
        }
        E.offset && H();
        p = true;
      },
      V = function onResize() {
        L();
        h.isActive() &&
          h.vars.scrollY > l &&
          (E() > l ? h.progress(1) && E(l) : h.resetTo("scrollY", l));
      };
    P && u.set(P, { y: "+=0" });
    e.ignoreCheck = function (e) {
      return (
        (B && e.type === "touchmove" && W(e)) ||
        (M > 1.05 && e.type !== "touchstart") ||
        t.isGesturing ||
        (e.touches && e.touches.length > 1)
      );
    };
    e.onPress = function () {
      p = false;
      var e = M;
      M = ie(((f.visualViewport && f.visualViewport.scale) || 1) / O);
      h.pause();
      e !== M && Wt(T, M > 1.01 || (!b && "x"));
      g = A();
      v = E();
      L();
      c = gt;
    };
    e.onRelease = e.onGestureStart = function (e, t) {
      E.offset && H();
      if (t) {
        n.cache++;
        var o,
          a,
          s = z();
        if (b) {
          o = A();
          a = o + (s * 0.05 * -e.velocityX) / 0.227;
          s *= Ht(A, o, a, pe(T, i));
          h.vars.scrollX = N(a);
        }
        o = E();
        a = o + (s * 0.05 * -e.velocityY) / 0.227;
        s *= Ht(E, o, a, pe(T, r));
        h.vars.scrollY = F(a);
        h.invalidate().duration(s).play(0.01);
        ((B && h.vars.scrollY >= l) || o >= l - 1) &&
          u.to({}, { onUpdate: V, duration: s });
      } else m.restart(true);
      S && S(e);
    };
    e.onWheel = function () {
      h._ts && h.pause();
      if (G() - R > 1e3) {
        c = 0;
        R = G();
      }
    };
    e.onChange = function (e, t, r, n, i) {
      gt !== c && L();
      t && b && A(N(n[2] === t ? g + (e.startX - e.x) : A() + t - n[1]));
      if (r) {
        E.offset && H();
        var o = i[2] === r,
          a = o ? v + e.startY - e.y : E() + r - i[1],
          s = F(a);
        o && a !== s && (v += s - a);
        E(s);
      }
      (r || t) && wt();
    };
    e.onEnable = function () {
      Wt(T, !b && "x");
      Ft.addEventListener("refresh", V);
      Xe(f, "resize", V);
      if (E.smooth) {
        E.target.style.scrollBehavior = "auto";
        E.smooth = A.smooth = false;
      }
      I.enable();
    };
    e.onDisable = function () {
      Wt(T, true);
      je(f, "resize", V);
      Ft.removeEventListener("refresh", V);
      I.kill();
    };
    e.lockAxis = e.lockAxis !== false;
    t = new s(e);
    t.iOS = B;
    B && !E() && E(1);
    B && u.ticker.add(ne);
    m = t._dc;
    h = u.to(t, {
      ease: "power4",
      paused: true,
      inherit: false,
      scrollX: b ? "+=0.1" : "+=0",
      scrollY: "+=0.1",
      modifiers: {
        scrollY: Bt(E, E(), function () {
          return h.pause();
        }),
      },
      onUpdate: wt,
      onComplete: m.vars.onComplete,
    });
    return t;
  };
Ft.sort = function (e) {
  return tt.sort(
    e ||
      function (e, t) {
        return (
          (e.vars.refreshPriority || 0) * -1e6 +
          e.start -
          (t.start + (t.vars.refreshPriority || 0) * -1e6)
        );
      }
  );
};
Ft.observe = function (e) {
  return new s(e);
};
Ft.normalizeScroll = function (e) {
  if (typeof e === "undefined") return O;
  if (e === true && O) return O.enable();
  if (e !== false) {
    var t = e instanceof s ? e : jt(e);
    O && O.target === t.target && O.kill();
    se(t.target) && (O = t);
    return t;
  }
  O && O.kill();
  O = e;
};
Ft.core = {
  _getVelocityProp: l,
  _inputObserver: Ut,
  _scrollers: n,
  _proxies: t,
  bridge: {
    ss: function ss() {
      Z || ct("scrollStart");
      Z = G();
    },
    ref: function ref() {
      return x;
    },
  },
};
ae() && u.registerPlugin(Ft);
export { Ft as ScrollTrigger, Ft as default };
//# sourceMappingURL=ScrollTrigger.js.map
