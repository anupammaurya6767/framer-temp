function _defineProperties(e, t) {
  for (var n = 0; n < t.length; n++) {
    var r = t[n];
    r.enumerable = r.enumerable || false;
    r.configurable = true;
    "value" in r && (r.writable = true);
    Object.defineProperty(e, r.key, r);
  }
}
function _createClass(e, t, n) {
  t && _defineProperties(e.prototype, t);
  n && _defineProperties(e, n);
  return e;
}
/*!
 * Observer 3.12.5
 * https://gsap.com
 *
 * @license Copyright 2008-2024, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for
 * Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
 */ var e,
  t,
  n,
  r,
  o,
  i,
  a,
  s,
  c,
  u,
  l,
  f,
  g,
  d = function _getGSAP() {
    return (
      e ||
      (typeof window !== "undefined" &&
        (e = window.gsap) &&
        e.registerPlugin &&
        e)
    );
  },
  h = 1,
  v = [],
  p = [],
  y = [],
  _ = Date.now,
  m = function _bridge(e, t) {
    return t;
  },
  x = function _integrate() {
    var e = c.core,
      t = e.bridge || {},
      n = e._scrollers,
      r = e._proxies;
    n.push.apply(n, p);
    r.push.apply(r, y);
    p = n;
    y = r;
    m = function _bridge(e, n) {
      return t[e](n);
    };
  },
  b = function _getProxyProp(e, t) {
    return ~y.indexOf(e) && y[y.indexOf(e) + 1][t];
  },
  M = function _isViewport(e) {
    return !!~u.indexOf(e);
  },
  w = function _addListener(e, t, n, r, o) {
    return e.addEventListener(t, n, { passive: r !== false, capture: !!o });
  },
  P = function _removeListener(e, t, n, r) {
    return e.removeEventListener(t, n, !!r);
  },
  D = "scrollLeft",
  O = "scrollTop",
  Y = function _onScroll() {
    return (l && l.isPressed) || p.cache++;
  },
  E = function _scrollCacheFunc(e, t) {
    var r = function cachingFunc(r) {
      if (r || r === 0) {
        h && (n.history.scrollRestoration = "manual");
        var o = l && l.isPressed;
        r = cachingFunc.v = Math.round(r) || (l && l.iOS ? 1 : 0);
        e(r);
        cachingFunc.cacheID = p.cache;
        o && m("ss", r);
      } else if (t || p.cache !== cachingFunc.cacheID || m("ref")) {
        cachingFunc.cacheID = p.cache;
        cachingFunc.v = e();
      }
      return cachingFunc.v + cachingFunc.offset;
    };
    r.offset = 0;
    return e && r;
  },
  X = {
    s: D,
    p: "left",
    p2: "Left",
    os: "right",
    os2: "Right",
    d: "width",
    d2: "Width",
    a: "x",
    sc: E(function (e) {
      return arguments.length
        ? n.scrollTo(e, k.sc())
        : n.pageXOffset || r[D] || o[D] || i[D] || 0;
    }),
  },
  k = {
    s: O,
    p: "top",
    p2: "Top",
    os: "bottom",
    os2: "Bottom",
    d: "height",
    d2: "Height",
    a: "y",
    op: X,
    sc: E(function (e) {
      return arguments.length
        ? n.scrollTo(X.sc(), e)
        : n.pageYOffset || r[O] || o[O] || i[O] || 0;
    }),
  },
  T = function _getTarget(t, n) {
    return (
      ((n && n._ctx && n._ctx.selector) || e.utils.toArray)(t)[0] ||
      (typeof t === "string" && e.config().nullTargetWarn !== false
        ? console.warn("Element not found:", t)
        : null)
    );
  },
  C = function _getScrollFunc(t, n) {
    var i = n.s,
      a = n.sc;
    M(t) && (t = r.scrollingElement || o);
    var s = p.indexOf(t),
      c = a === k.sc ? 1 : 2;
    !~s && (s = p.push(t) - 1);
    p[s + c] || w(t, "scroll", Y);
    var u = p[s + c],
      l =
        u ||
        (p[s + c] =
          E(b(t, i), true) ||
          (M(t)
            ? a
            : E(function (e) {
                return arguments.length ? (t[i] = e) : t[i];
              })));
    l.target = t;
    u || (l.smooth = e.getProperty(t, "scrollBehavior") === "smooth");
    return l;
  },
  S = function _getVelocityProp(e, t, n) {
    var r = e,
      o = e,
      i = _(),
      a = i,
      s = t || 50,
      c = Math.max(500, s * 3),
      u = function update(e, t) {
        var c = _();
        if (t || c - i > s) {
          o = r;
          r = e;
          a = i;
          i = c;
        } else n ? (r += e) : (r = o + ((e - o) / (c - a)) * (i - a));
      },
      l = function reset() {
        o = r = n ? 0 : r;
        a = i = 0;
      },
      f = function getVelocity(e) {
        var t = a,
          s = o,
          l = _();
        (e || e === 0) && e !== r && u(e);
        return i === a || l - a > c
          ? 0
          : ((r + (n ? s : -s)) / ((n ? l : i) - t)) * 1e3;
      };
    return { update: u, reset: l, getVelocity: f };
  },
  F = function _getEvent(e, t) {
    t && !e._gsapAllow && e.preventDefault();
    return e.changedTouches ? e.changedTouches[0] : e;
  },
  A = function _getAbsoluteMax(e) {
    var t = Math.max.apply(Math, e),
      n = Math.min.apply(Math, e);
    return Math.abs(t) >= Math.abs(n) ? t : n;
  },
  G = function _setScrollTrigger() {
    c = e.core.globals().ScrollTrigger;
    c && c.core && x();
  },
  H = function _initCore(c) {
    e = c || d();
    if (!t && e && typeof document !== "undefined" && document.body) {
      n = window;
      r = document;
      o = r.documentElement;
      i = r.body;
      u = [n, r, o, i];
      e.utils.clamp;
      g = e.core.context || function () {};
      s = "onpointerenter" in i ? "pointer" : "mouse";
      a = L.isTouch =
        n.matchMedia && n.matchMedia("(hover: none), (pointer: coarse)").matches
          ? 1
          : "ontouchstart" in n ||
            navigator.maxTouchPoints > 0 ||
            navigator.msMaxTouchPoints > 0
          ? 2
          : 0;
      f = L.eventTypes = (
        "ontouchstart" in o
          ? "touchstart,touchmove,touchcancel,touchend"
          : "onpointerdown" in o
          ? "pointerdown,pointermove,pointercancel,pointerup"
          : "mousedown,mousemove,mouseup,mouseup"
      ).split(",");
      setTimeout(function () {
        return (h = 0);
      }, 500);
      G();
      t = 1;
    }
    return t;
  };
X.op = k;
p.cache = 0;
var L = (function () {
  function Observer(e) {
    this.init(e);
  }
  var u = Observer.prototype;
  u.init = function init(u) {
    t || H(e) || console.warn("Please gsap.registerPlugin(Observer)");
    c || G();
    var d = u.tolerance,
      h = u.dragMinimum,
      p = u.type,
      y = u.target,
      m = u.lineHeight,
      x = u.debounce,
      b = u.preventDefault,
      D = u.onStop,
      O = u.onStopDelay,
      E = u.ignore,
      L = u.wheelSpeed,
      V = u.event,
      R = u.onDragStart,
      I = u.onDragEnd,
      W = u.onDrag,
      B = u.onPress,
      N = u.onRelease,
      q = u.onRight,
      j = u.onLeft,
      z = u.onUp,
      U = u.onDown,
      J = u.onChangeX,
      K = u.onChangeY,
      Q = u.onChange,
      Z = u.onToggleX,
      $ = u.onToggleY,
      ee = u.onHover,
      te = u.onHoverEnd,
      ne = u.onMove,
      re = u.ignoreCheck,
      oe = u.isNormalizer,
      ie = u.onGestureStart,
      ae = u.onGestureEnd,
      se = u.onWheel,
      ce = u.onEnable,
      ue = u.onDisable,
      le = u.onClick,
      fe = u.scrollSpeed,
      ge = u.capture,
      de = u.allowClicks,
      he = u.lockAxis,
      ve = u.onLockAxis;
    this.target = y = T(y) || o;
    this.vars = u;
    E && (E = e.utils.toArray(E));
    d = d || 1e-9;
    h = h || 0;
    L = L || 1;
    fe = fe || 1;
    p = p || "wheel,touch,pointer";
    x = x !== false;
    m || (m = parseFloat(n.getComputedStyle(i).lineHeight) || 22);
    var pe,
      ye,
      _e,
      me,
      xe,
      be,
      Me,
      we = this,
      Pe = 0,
      De = 0,
      Oe = u.passive || !b,
      Ye = C(y, X),
      Ee = C(y, k),
      Xe = Ye(),
      ke = Ee(),
      Te =
        ~p.indexOf("touch") && !~p.indexOf("pointer") && f[0] === "pointerdown",
      Ce = M(y),
      Se = y.ownerDocument || r,
      Fe = [0, 0, 0],
      Ae = [0, 0, 0],
      Ge = 0,
      He = function clickCapture() {
        return (Ge = _());
      },
      Le = function _ignoreCheck(e, t) {
        return (
          ((we.event = e) && E && ~E.indexOf(e.target)) ||
          (t && Te && e.pointerType !== "touch") ||
          (re && re(e, t))
        );
      },
      Ve = function onStopFunc() {
        we._vx.reset();
        we._vy.reset();
        ye.pause();
        D && D(we);
      },
      Re = function update() {
        var e = (we.deltaX = A(Fe)),
          t = (we.deltaY = A(Ae)),
          n = Math.abs(e) >= d,
          r = Math.abs(t) >= d;
        Q && (n || r) && Q(we, e, t, Fe, Ae);
        if (n) {
          q && we.deltaX > 0 && q(we);
          j && we.deltaX < 0 && j(we);
          J && J(we);
          Z && we.deltaX < 0 !== Pe < 0 && Z(we);
          Pe = we.deltaX;
          Fe[0] = Fe[1] = Fe[2] = 0;
        }
        if (r) {
          U && we.deltaY > 0 && U(we);
          z && we.deltaY < 0 && z(we);
          K && K(we);
          $ && we.deltaY < 0 !== De < 0 && $(we);
          De = we.deltaY;
          Ae[0] = Ae[1] = Ae[2] = 0;
        }
        if (me || _e) {
          ne && ne(we);
          if (_e) {
            W(we);
            _e = false;
          }
          me = false;
        }
        be && !(be = false) && ve && ve(we);
        if (xe) {
          se(we);
          xe = false;
        }
        pe = 0;
      },
      Ie = function onDelta(e, t, n) {
        Fe[n] += e;
        Ae[n] += t;
        we._vx.update(e);
        we._vy.update(t);
        x ? pe || (pe = requestAnimationFrame(Re)) : Re();
      },
      We = function onTouchOrPointerDelta(e, t) {
        if (he && !Me) {
          we.axis = Me = Math.abs(e) > Math.abs(t) ? "x" : "y";
          be = true;
        }
        if (Me !== "y") {
          Fe[2] += e;
          we._vx.update(e, true);
        }
        if (Me !== "x") {
          Ae[2] += t;
          we._vy.update(t, true);
        }
        x ? pe || (pe = requestAnimationFrame(Re)) : Re();
      },
      Be = function _onDrag(e) {
        if (!Le(e, 1)) {
          e = F(e, b);
          var t = e.clientX,
            n = e.clientY,
            r = t - we.x,
            o = n - we.y,
            i = we.isDragging;
          we.x = t;
          we.y = n;
          if (
            i ||
            Math.abs(we.startX - t) >= h ||
            Math.abs(we.startY - n) >= h
          ) {
            W && (_e = true);
            i || (we.isDragging = true);
            We(r, o);
            i || (R && R(we));
          }
        }
      },
      Ne = (we.onPress = function (e) {
        if (!(Le(e, 1) || (e && e.button))) {
          we.axis = Me = null;
          ye.pause();
          we.isPressed = true;
          e = F(e);
          Pe = De = 0;
          we.startX = we.x = e.clientX;
          we.startY = we.y = e.clientY;
          we._vx.reset();
          we._vy.reset();
          w(oe ? y : Se, f[1], Be, Oe, true);
          we.deltaX = we.deltaY = 0;
          B && B(we);
        }
      }),
      qe = (we.onRelease = function (t) {
        if (!Le(t, 1)) {
          P(oe ? y : Se, f[1], Be, true);
          var r = !isNaN(we.y - we.startY),
            o = we.isDragging,
            i =
              o &&
              (Math.abs(we.x - we.startX) > 3 ||
                Math.abs(we.y - we.startY) > 3),
            a = F(t);
          if (!i && r) {
            we._vx.reset();
            we._vy.reset();
            b &&
              de &&
              e.delayedCall(0.08, function () {
                if (_() - Ge > 300 && !t.defaultPrevented)
                  if (t.target.click) t.target.click();
                  else if (Se.createEvent) {
                    var e = Se.createEvent("MouseEvents");
                    e.initMouseEvent(
                      "click",
                      true,
                      true,
                      n,
                      1,
                      a.screenX,
                      a.screenY,
                      a.clientX,
                      a.clientY,
                      false,
                      false,
                      false,
                      false,
                      0,
                      null
                    );
                    t.target.dispatchEvent(e);
                  }
              });
          }
          we.isDragging = we.isGesturing = we.isPressed = false;
          D && o && !oe && ye.restart(true);
          I && o && I(we);
          N && N(we, i);
        }
      }),
      je = function _onGestureStart(e) {
        return (
          e.touches &&
          e.touches.length > 1 &&
          (we.isGesturing = true) &&
          ie(e, we.isDragging)
        );
      },
      ze = function _onGestureEnd() {
        return (we.isGesturing = false) || ae(we);
      },
      Ue = function onScroll(e) {
        if (!Le(e)) {
          var t = Ye(),
            n = Ee();
          Ie((t - Xe) * fe, (n - ke) * fe, 1);
          Xe = t;
          ke = n;
          D && ye.restart(true);
        }
      },
      Je = function _onWheel(e) {
        if (!Le(e)) {
          e = F(e, b);
          se && (xe = true);
          var t =
            (e.deltaMode === 1 ? m : e.deltaMode === 2 ? n.innerHeight : 1) * L;
          Ie(e.deltaX * t, e.deltaY * t, 0);
          D && !oe && ye.restart(true);
        }
      },
      Ke = function _onMove(e) {
        if (!Le(e)) {
          var t = e.clientX,
            n = e.clientY,
            r = t - we.x,
            o = n - we.y;
          we.x = t;
          we.y = n;
          me = true;
          D && ye.restart(true);
          (r || o) && We(r, o);
        }
      },
      Qe = function _onHover(e) {
        we.event = e;
        ee(we);
      },
      Ze = function _onHoverEnd(e) {
        we.event = e;
        te(we);
      },
      $e = function _onClick(e) {
        return Le(e) || (F(e, b) && le(we));
      };
    ye = we._dc = e.delayedCall(O || 0.25, Ve).pause();
    we.deltaX = we.deltaY = 0;
    we._vx = S(0, 50, true);
    we._vy = S(0, 50, true);
    we.scrollX = Ye;
    we.scrollY = Ee;
    we.isDragging = we.isGesturing = we.isPressed = false;
    g(this);
    we.enable = function (e) {
      if (!we.isEnabled) {
        w(Ce ? Se : y, "scroll", Y);
        p.indexOf("scroll") >= 0 && w(Ce ? Se : y, "scroll", Ue, Oe, ge);
        p.indexOf("wheel") >= 0 && w(y, "wheel", Je, Oe, ge);
        if ((p.indexOf("touch") >= 0 && a) || p.indexOf("pointer") >= 0) {
          w(y, f[0], Ne, Oe, ge);
          w(Se, f[2], qe);
          w(Se, f[3], qe);
          de && w(y, "click", He, true, true);
          le && w(y, "click", $e);
          ie && w(Se, "gesturestart", je);
          ae && w(Se, "gestureend", ze);
          ee && w(y, s + "enter", Qe);
          te && w(y, s + "leave", Ze);
          ne && w(y, s + "move", Ke);
        }
        we.isEnabled = true;
        e && e.type && Ne(e);
        ce && ce(we);
      }
      return we;
    };
    we.disable = function () {
      if (we.isEnabled) {
        v.filter(function (e) {
          return e !== we && M(e.target);
        }).length || P(Ce ? Se : y, "scroll", Y);
        if (we.isPressed) {
          we._vx.reset();
          we._vy.reset();
          P(oe ? y : Se, f[1], Be, true);
        }
        P(Ce ? Se : y, "scroll", Ue, ge);
        P(y, "wheel", Je, ge);
        P(y, f[0], Ne, ge);
        P(Se, f[2], qe);
        P(Se, f[3], qe);
        P(y, "click", He, true);
        P(y, "click", $e);
        P(Se, "gesturestart", je);
        P(Se, "gestureend", ze);
        P(y, s + "enter", Qe);
        P(y, s + "leave", Ze);
        P(y, s + "move", Ke);
        we.isEnabled = we.isPressed = we.isDragging = false;
        ue && ue(we);
      }
    };
    we.kill = we.revert = function () {
      we.disable();
      var e = v.indexOf(we);
      e >= 0 && v.splice(e, 1);
      l === we && (l = 0);
    };
    v.push(we);
    oe && M(y) && (l = we);
    we.enable(V);
  };
  _createClass(Observer, [
    {
      key: "velocityX",
      get: function get() {
        return this._vx.getVelocity();
      },
    },
    {
      key: "velocityY",
      get: function get() {
        return this._vy.getVelocity();
      },
    },
  ]);
  return Observer;
})();
L.version = "3.12.5";
L.create = function (e) {
  return new L(e);
};
L.register = H;
L.getAll = function () {
  return v.slice();
};
L.getById = function (e) {
  return v.filter(function (t) {
    return t.vars.id === e;
  })[0];
};
d() && e.registerPlugin(L);
export {
  L as Observer,
  b as _getProxyProp,
  C as _getScrollFunc,
  T as _getTarget,
  S as _getVelocityProp,
  X as _horizontal,
  M as _isViewport,
  y as _proxies,
  p as _scrollers,
  k as _vertical,
  L as default,
};
//# sourceMappingURL=Observer.js.map
