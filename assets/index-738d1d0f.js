function mg(e, t) {
  for (var n = 0; n < t.length; n++) {
    const r = t[n];
    if (typeof r != "string" && !Array.isArray(r)) {
      for (const o in r)
        if (o !== "default" && !(o in e)) {
          const s = Object.getOwnPropertyDescriptor(r, o);
          s &&
            Object.defineProperty(
              e,
              o,
              s.get ? s : { enumerable: !0, get: () => r[o] }
            );
        }
    }
  }
  return Object.freeze(
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" })
  );
}
(function () {
  const t = document.createElement("link").relList;
  if (t && t.supports && t.supports("modulepreload")) return;
  for (const o of document.querySelectorAll('link[rel="modulepreload"]')) r(o);
  new MutationObserver((o) => {
    for (const s of o)
      if (s.type === "childList")
        for (const a of s.addedNodes)
          a.tagName === "LINK" && a.rel === "modulepreload" && r(a);
  }).observe(document, { childList: !0, subtree: !0 });
  function n(o) {
    const s = {};
    return (
      o.integrity && (s.integrity = o.integrity),
      o.referrerPolicy && (s.referrerPolicy = o.referrerPolicy),
      o.crossOrigin === "use-credentials"
        ? (s.credentials = "include")
        : o.crossOrigin === "anonymous"
        ? (s.credentials = "omit")
        : (s.credentials = "same-origin"),
      s
    );
  }
  function r(o) {
    if (o.ep) return;
    o.ep = !0;
    const s = n(o);
    fetch(o.href, s);
  }
})();
function gg(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default")
    ? e.default
    : e;
}
var Fh = { exports: {} },
  ta = {},
  Vh = { exports: {} },
  H = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Co = Symbol.for("react.element"),
  xg = Symbol.for("react.portal"),
  yg = Symbol.for("react.fragment"),
  vg = Symbol.for("react.strict_mode"),
  wg = Symbol.for("react.profiler"),
  jg = Symbol.for("react.provider"),
  bg = Symbol.for("react.context"),
  kg = Symbol.for("react.forward_ref"),
  Sg = Symbol.for("react.suspense"),
  Cg = Symbol.for("react.memo"),
  Eg = Symbol.for("react.lazy"),
  Du = Symbol.iterator;
function Ng(e) {
  return e === null || typeof e != "object"
    ? null
    : ((e = (Du && e[Du]) || e["@@iterator"]),
      typeof e == "function" ? e : null);
}
var Wh = {
    isMounted: function () {
      return !1;
    },
    enqueueForceUpdate: function () {},
    enqueueReplaceState: function () {},
    enqueueSetState: function () {},
  },
  Uh = Object.assign,
  Hh = {};
function br(e, t, n) {
  (this.props = e),
    (this.context = t),
    (this.refs = Hh),
    (this.updater = n || Wh);
}
br.prototype.isReactComponent = {};
br.prototype.setState = function (e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null)
    throw Error(
      "setState(...): takes an object of state variables to update or a function which returns an object of state variables."
    );
  this.updater.enqueueSetState(this, e, t, "setState");
};
br.prototype.forceUpdate = function (e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function Gh() {}
Gh.prototype = br.prototype;
function Sc(e, t, n) {
  (this.props = e),
    (this.context = t),
    (this.refs = Hh),
    (this.updater = n || Wh);
}
var Cc = (Sc.prototype = new Gh());
Cc.constructor = Sc;
Uh(Cc, br.prototype);
Cc.isPureReactComponent = !0;
var Ou = Array.isArray,
  qh = Object.prototype.hasOwnProperty,
  Ec = { current: null },
  Xh = { key: !0, ref: !0, __self: !0, __source: !0 };
function Qh(e, t, n) {
  var r,
    o = {},
    s = null,
    a = null;
  if (t != null)
    for (r in (t.ref !== void 0 && (a = t.ref),
    t.key !== void 0 && (s = "" + t.key),
    t))
      qh.call(t, r) && !Xh.hasOwnProperty(r) && (o[r] = t[r]);
  var l = arguments.length - 2;
  if (l === 1) o.children = n;
  else if (1 < l) {
    for (var c = Array(l), u = 0; u < l; u++) c[u] = arguments[u + 2];
    o.children = c;
  }
  if (e && e.defaultProps)
    for (r in ((l = e.defaultProps), l)) o[r] === void 0 && (o[r] = l[r]);
  return {
    $$typeof: Co,
    type: e,
    key: s,
    ref: a,
    props: o,
    _owner: Ec.current,
  };
}
function Tg(e, t) {
  return {
    $$typeof: Co,
    type: e.type,
    key: t,
    ref: e.ref,
    props: e.props,
    _owner: e._owner,
  };
}
function Nc(e) {
  return typeof e == "object" && e !== null && e.$$typeof === Co;
}
function Pg(e) {
  var t = { "=": "=0", ":": "=2" };
  return (
    "$" +
    e.replace(/[=:]/g, function (n) {
      return t[n];
    })
  );
}
var Bu = /\/+/g;
function za(e, t) {
  return typeof e == "object" && e !== null && e.key != null
    ? Pg("" + e.key)
    : t.toString(36);
}
function is(e, t, n, r, o) {
  var s = typeof e;
  (s === "undefined" || s === "boolean") && (e = null);
  var a = !1;
  if (e === null) a = !0;
  else
    switch (s) {
      case "string":
      case "number":
        a = !0;
        break;
      case "object":
        switch (e.$$typeof) {
          case Co:
          case xg:
            a = !0;
        }
    }
  if (a)
    return (
      (a = e),
      (o = o(a)),
      (e = r === "" ? "." + za(a, 0) : r),
      Ou(o)
        ? ((n = ""),
          e != null && (n = e.replace(Bu, "$&/") + "/"),
          is(o, t, n, "", function (u) {
            return u;
          }))
        : o != null &&
          (Nc(o) &&
            (o = Tg(
              o,
              n +
                (!o.key || (a && a.key === o.key)
                  ? ""
                  : ("" + o.key).replace(Bu, "$&/") + "/") +
                e
            )),
          t.push(o)),
      1
    );
  if (((a = 0), (r = r === "" ? "." : r + ":"), Ou(e)))
    for (var l = 0; l < e.length; l++) {
      s = e[l];
      var c = r + za(s, l);
      a += is(s, t, n, c, o);
    }
  else if (((c = Ng(e)), typeof c == "function"))
    for (e = c.call(e), l = 0; !(s = e.next()).done; )
      (s = s.value), (c = r + za(s, l++)), (a += is(s, t, n, c, o));
  else if (s === "object")
    throw (
      ((t = String(e)),
      Error(
        "Objects are not valid as a React child (found: " +
          (t === "[object Object]"
            ? "object with keys {" + Object.keys(e).join(", ") + "}"
            : t) +
          "). If you meant to render a collection of children, use an array instead."
      ))
    );
  return a;
}
function Mo(e, t, n) {
  if (e == null) return e;
  var r = [],
    o = 0;
  return (
    is(e, r, "", "", function (s) {
      return t.call(n, s, o++);
    }),
    r
  );
}
function Ag(e) {
  if (e._status === -1) {
    var t = e._result;
    (t = t()),
      t.then(
        function (n) {
          (e._status === 0 || e._status === -1) &&
            ((e._status = 1), (e._result = n));
        },
        function (n) {
          (e._status === 0 || e._status === -1) &&
            ((e._status = 2), (e._result = n));
        }
      ),
      e._status === -1 && ((e._status = 0), (e._result = t));
  }
  if (e._status === 1) return e._result.default;
  throw e._result;
}
var Be = { current: null },
  rs = { transition: null },
  Rg = {
    ReactCurrentDispatcher: Be,
    ReactCurrentBatchConfig: rs,
    ReactCurrentOwner: Ec,
  };
function Yh() {
  throw Error("act(...) is not supported in production builds of React.");
}
H.Children = {
  map: Mo,
  forEach: function (e, t, n) {
    Mo(
      e,
      function () {
        t.apply(this, arguments);
      },
      n
    );
  },
  count: function (e) {
    var t = 0;
    return (
      Mo(e, function () {
        t++;
      }),
      t
    );
  },
  toArray: function (e) {
    return (
      Mo(e, function (t) {
        return t;
      }) || []
    );
  },
  only: function (e) {
    if (!Nc(e))
      throw Error(
        "React.Children.only expected to receive a single React element child."
      );
    return e;
  },
};
H.Component = br;
H.Fragment = yg;
H.Profiler = wg;
H.PureComponent = Sc;
H.StrictMode = vg;
H.Suspense = Sg;
H.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Rg;
H.act = Yh;
H.cloneElement = function (e, t, n) {
  if (e == null)
    throw Error(
      "React.cloneElement(...): The argument must be a React element, but you passed " +
        e +
        "."
    );
  var r = Uh({}, e.props),
    o = e.key,
    s = e.ref,
    a = e._owner;
  if (t != null) {
    if (
      (t.ref !== void 0 && ((s = t.ref), (a = Ec.current)),
      t.key !== void 0 && (o = "" + t.key),
      e.type && e.type.defaultProps)
    )
      var l = e.type.defaultProps;
    for (c in t)
      qh.call(t, c) &&
        !Xh.hasOwnProperty(c) &&
        (r[c] = t[c] === void 0 && l !== void 0 ? l[c] : t[c]);
  }
  var c = arguments.length - 2;
  if (c === 1) r.children = n;
  else if (1 < c) {
    l = Array(c);
    for (var u = 0; u < c; u++) l[u] = arguments[u + 2];
    r.children = l;
  }
  return { $$typeof: Co, type: e.type, key: o, ref: s, props: r, _owner: a };
};
H.createContext = function (e) {
  return (
    (e = {
      $$typeof: bg,
      _currentValue: e,
      _currentValue2: e,
      _threadCount: 0,
      Provider: null,
      Consumer: null,
      _defaultValue: null,
      _globalName: null,
    }),
    (e.Provider = { $$typeof: jg, _context: e }),
    (e.Consumer = e)
  );
};
H.createElement = Qh;
H.createFactory = function (e) {
  var t = Qh.bind(null, e);
  return (t.type = e), t;
};
H.createRef = function () {
  return { current: null };
};
H.forwardRef = function (e) {
  return { $$typeof: kg, render: e };
};
H.isValidElement = Nc;
H.lazy = function (e) {
  return { $$typeof: Eg, _payload: { _status: -1, _result: e }, _init: Ag };
};
H.memo = function (e, t) {
  return { $$typeof: Cg, type: e, compare: t === void 0 ? null : t };
};
H.startTransition = function (e) {
  var t = rs.transition;
  rs.transition = {};
  try {
    e();
  } finally {
    rs.transition = t;
  }
};
H.unstable_act = Yh;
H.useCallback = function (e, t) {
  return Be.current.useCallback(e, t);
};
H.useContext = function (e) {
  return Be.current.useContext(e);
};
H.useDebugValue = function () {};
H.useDeferredValue = function (e) {
  return Be.current.useDeferredValue(e);
};
H.useEffect = function (e, t) {
  return Be.current.useEffect(e, t);
};
H.useId = function () {
  return Be.current.useId();
};
H.useImperativeHandle = function (e, t, n) {
  return Be.current.useImperativeHandle(e, t, n);
};
H.useInsertionEffect = function (e, t) {
  return Be.current.useInsertionEffect(e, t);
};
H.useLayoutEffect = function (e, t) {
  return Be.current.useLayoutEffect(e, t);
};
H.useMemo = function (e, t) {
  return Be.current.useMemo(e, t);
};
H.useReducer = function (e, t, n) {
  return Be.current.useReducer(e, t, n);
};
H.useRef = function (e) {
  return Be.current.useRef(e);
};
H.useState = function (e) {
  return Be.current.useState(e);
};
H.useSyncExternalStore = function (e, t, n) {
  return Be.current.useSyncExternalStore(e, t, n);
};
H.useTransition = function () {
  return Be.current.useTransition();
};
H.version = "18.3.1";
Vh.exports = H;
var y = Vh.exports;
const bn = gg(y),
  Kh = mg({ __proto__: null, default: bn }, [y]);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Ig = y,
  zg = Symbol.for("react.element"),
  Lg = Symbol.for("react.fragment"),
  Mg = Object.prototype.hasOwnProperty,
  Dg = Ig.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
  Og = { key: !0, ref: !0, __self: !0, __source: !0 };
function Jh(e, t, n) {
  var r,
    o = {},
    s = null,
    a = null;
  n !== void 0 && (s = "" + n),
    t.key !== void 0 && (s = "" + t.key),
    t.ref !== void 0 && (a = t.ref);
  for (r in t) Mg.call(t, r) && !Og.hasOwnProperty(r) && (o[r] = t[r]);
  if (e && e.defaultProps)
    for (r in ((t = e.defaultProps), t)) o[r] === void 0 && (o[r] = t[r]);
  return {
    $$typeof: zg,
    type: e,
    key: s,
    ref: a,
    props: o,
    _owner: Dg.current,
  };
}
ta.Fragment = Lg;
ta.jsx = Jh;
ta.jsxs = Jh;
Fh.exports = ta;
var i = Fh.exports,
  xl = {},
  Zh = { exports: {} },
  nt = {},
  ep = { exports: {} },
  tp = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ (function (e) {
  function t(P, L) {
    var B = P.length;
    P.push(L);
    e: for (; 0 < B; ) {
      var Q = (B - 1) >>> 1,
        K = P[Q];
      if (0 < o(K, L)) (P[Q] = L), (P[B] = K), (B = Q);
      else break e;
    }
  }
  function n(P) {
    return P.length === 0 ? null : P[0];
  }
  function r(P) {
    if (P.length === 0) return null;
    var L = P[0],
      B = P.pop();
    if (B !== L) {
      P[0] = B;
      e: for (var Q = 0, K = P.length, fn = K >>> 1; Q < fn; ) {
        var qe = 2 * (Q + 1) - 1,
          dt = P[qe],
          Me = qe + 1,
          q = P[Me];
        if (0 > o(dt, B))
          Me < K && 0 > o(q, dt)
            ? ((P[Q] = q), (P[Me] = B), (Q = Me))
            : ((P[Q] = dt), (P[qe] = B), (Q = qe));
        else if (Me < K && 0 > o(q, B)) (P[Q] = q), (P[Me] = B), (Q = Me);
        else break e;
      }
    }
    return L;
  }
  function o(P, L) {
    var B = P.sortIndex - L.sortIndex;
    return B !== 0 ? B : P.id - L.id;
  }
  if (typeof performance == "object" && typeof performance.now == "function") {
    var s = performance;
    e.unstable_now = function () {
      return s.now();
    };
  } else {
    var a = Date,
      l = a.now();
    e.unstable_now = function () {
      return a.now() - l;
    };
  }
  var c = [],
    u = [],
    h = 1,
    d = null,
    m = 3,
    x = !1,
    j = !1,
    k = !1,
    C = typeof setTimeout == "function" ? setTimeout : null,
    p = typeof clearTimeout == "function" ? clearTimeout : null,
    f = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" &&
    navigator.scheduling !== void 0 &&
    navigator.scheduling.isInputPending !== void 0 &&
    navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function g(P) {
    for (var L = n(u); L !== null; ) {
      if (L.callback === null) r(u);
      else if (L.startTime <= P)
        r(u), (L.sortIndex = L.expirationTime), t(c, L);
      else break;
      L = n(u);
    }
  }
  function S(P) {
    if (((k = !1), g(P), !j))
      if (n(c) !== null) (j = !0), ee(E);
      else {
        var L = n(u);
        L !== null && _(S, L.startTime - P);
      }
  }
  function E(P, L) {
    (j = !1), k && ((k = !1), p(I), (I = -1)), (x = !0);
    var B = m;
    try {
      for (
        g(L), d = n(c);
        d !== null && (!(d.expirationTime > L) || (P && !z()));

      ) {
        var Q = d.callback;
        if (typeof Q == "function") {
          (d.callback = null), (m = d.priorityLevel);
          var K = Q(d.expirationTime <= L);
          (L = e.unstable_now()),
            typeof K == "function" ? (d.callback = K) : d === n(c) && r(c),
            g(L);
        } else r(c);
        d = n(c);
      }
      if (d !== null) var fn = !0;
      else {
        var qe = n(u);
        qe !== null && _(S, qe.startTime - L), (fn = !1);
      }
      return fn;
    } finally {
      (d = null), (m = B), (x = !1);
    }
  }
  var T = !1,
    N = null,
    I = -1,
    F = 5,
    $ = -1;
  function z() {
    return !(e.unstable_now() - $ < F);
  }
  function M() {
    if (N !== null) {
      var P = e.unstable_now();
      $ = P;
      var L = !0;
      try {
        L = N(!0, P);
      } finally {
        L ? V() : ((T = !1), (N = null));
      }
    } else T = !1;
  }
  var V;
  if (typeof f == "function")
    V = function () {
      f(M);
    };
  else if (typeof MessageChannel < "u") {
    var Z = new MessageChannel(),
      ke = Z.port2;
    (Z.port1.onmessage = M),
      (V = function () {
        ke.postMessage(null);
      });
  } else
    V = function () {
      C(M, 0);
    };
  function ee(P) {
    (N = P), T || ((T = !0), V());
  }
  function _(P, L) {
    I = C(function () {
      P(e.unstable_now());
    }, L);
  }
  (e.unstable_IdlePriority = 5),
    (e.unstable_ImmediatePriority = 1),
    (e.unstable_LowPriority = 4),
    (e.unstable_NormalPriority = 3),
    (e.unstable_Profiling = null),
    (e.unstable_UserBlockingPriority = 2),
    (e.unstable_cancelCallback = function (P) {
      P.callback = null;
    }),
    (e.unstable_continueExecution = function () {
      j || x || ((j = !0), ee(E));
    }),
    (e.unstable_forceFrameRate = function (P) {
      0 > P || 125 < P
        ? console.error(
            "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
          )
        : (F = 0 < P ? Math.floor(1e3 / P) : 5);
    }),
    (e.unstable_getCurrentPriorityLevel = function () {
      return m;
    }),
    (e.unstable_getFirstCallbackNode = function () {
      return n(c);
    }),
    (e.unstable_next = function (P) {
      switch (m) {
        case 1:
        case 2:
        case 3:
          var L = 3;
          break;
        default:
          L = m;
      }
      var B = m;
      m = L;
      try {
        return P();
      } finally {
        m = B;
      }
    }),
    (e.unstable_pauseExecution = function () {}),
    (e.unstable_requestPaint = function () {}),
    (e.unstable_runWithPriority = function (P, L) {
      switch (P) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          P = 3;
      }
      var B = m;
      m = P;
      try {
        return L();
      } finally {
        m = B;
      }
    }),
    (e.unstable_scheduleCallback = function (P, L, B) {
      var Q = e.unstable_now();
      switch (
        (typeof B == "object" && B !== null
          ? ((B = B.delay), (B = typeof B == "number" && 0 < B ? Q + B : Q))
          : (B = Q),
        P)
      ) {
        case 1:
          var K = -1;
          break;
        case 2:
          K = 250;
          break;
        case 5:
          K = 1073741823;
          break;
        case 4:
          K = 1e4;
          break;
        default:
          K = 5e3;
      }
      return (
        (K = B + K),
        (P = {
          id: h++,
          callback: L,
          priorityLevel: P,
          startTime: B,
          expirationTime: K,
          sortIndex: -1,
        }),
        B > Q
          ? ((P.sortIndex = B),
            t(u, P),
            n(c) === null &&
              P === n(u) &&
              (k ? (p(I), (I = -1)) : (k = !0), _(S, B - Q)))
          : ((P.sortIndex = K), t(c, P), j || x || ((j = !0), ee(E))),
        P
      );
    }),
    (e.unstable_shouldYield = z),
    (e.unstable_wrapCallback = function (P) {
      var L = m;
      return function () {
        var B = m;
        m = L;
        try {
          return P.apply(this, arguments);
        } finally {
          m = B;
        }
      };
    });
})(tp);
ep.exports = tp;
var Bg = ep.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var $g = y,
  Ze = Bg;
function R(e) {
  for (
    var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1;
    n < arguments.length;
    n++
  )
    t += "&args[]=" + encodeURIComponent(arguments[n]);
  return (
    "Minified React error #" +
    e +
    "; visit " +
    t +
    " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
  );
}
var np = new Set(),
  to = {};
function Si(e, t) {
  lr(e, t), lr(e + "Capture", t);
}
function lr(e, t) {
  for (to[e] = t, e = 0; e < t.length; e++) np.add(t[e]);
}
var kn = !(
    typeof window > "u" ||
    typeof window.document > "u" ||
    typeof window.document.createElement > "u"
  ),
  yl = Object.prototype.hasOwnProperty,
  _g =
    /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
  $u = {},
  _u = {};
function Fg(e) {
  return yl.call(_u, e)
    ? !0
    : yl.call($u, e)
    ? !1
    : _g.test(e)
    ? (_u[e] = !0)
    : (($u[e] = !0), !1);
}
function Vg(e, t, n, r) {
  if (n !== null && n.type === 0) return !1;
  switch (typeof t) {
    case "function":
    case "symbol":
      return !0;
    case "boolean":
      return r
        ? !1
        : n !== null
        ? !n.acceptsBooleans
        : ((e = e.toLowerCase().slice(0, 5)), e !== "data-" && e !== "aria-");
    default:
      return !1;
  }
}
function Wg(e, t, n, r) {
  if (t === null || typeof t > "u" || Vg(e, t, n, r)) return !0;
  if (r) return !1;
  if (n !== null)
    switch (n.type) {
      case 3:
        return !t;
      case 4:
        return t === !1;
      case 5:
        return isNaN(t);
      case 6:
        return isNaN(t) || 1 > t;
    }
  return !1;
}
function $e(e, t, n, r, o, s, a) {
  (this.acceptsBooleans = t === 2 || t === 3 || t === 4),
    (this.attributeName = r),
    (this.attributeNamespace = o),
    (this.mustUseProperty = n),
    (this.propertyName = e),
    (this.type = t),
    (this.sanitizeURL = s),
    (this.removeEmptyString = a);
}
var Ae = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style"
  .split(" ")
  .forEach(function (e) {
    Ae[e] = new $e(e, 0, !1, e, null, !1, !1);
  });
[
  ["acceptCharset", "accept-charset"],
  ["className", "class"],
  ["htmlFor", "for"],
  ["httpEquiv", "http-equiv"],
].forEach(function (e) {
  var t = e[0];
  Ae[t] = new $e(t, 1, !1, e[1], null, !1, !1);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function (e) {
  Ae[e] = new $e(e, 2, !1, e.toLowerCase(), null, !1, !1);
});
[
  "autoReverse",
  "externalResourcesRequired",
  "focusable",
  "preserveAlpha",
].forEach(function (e) {
  Ae[e] = new $e(e, 2, !1, e, null, !1, !1);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope"
  .split(" ")
  .forEach(function (e) {
    Ae[e] = new $e(e, 3, !1, e.toLowerCase(), null, !1, !1);
  });
["checked", "multiple", "muted", "selected"].forEach(function (e) {
  Ae[e] = new $e(e, 3, !0, e, null, !1, !1);
});
["capture", "download"].forEach(function (e) {
  Ae[e] = new $e(e, 4, !1, e, null, !1, !1);
});
["cols", "rows", "size", "span"].forEach(function (e) {
  Ae[e] = new $e(e, 6, !1, e, null, !1, !1);
});
["rowSpan", "start"].forEach(function (e) {
  Ae[e] = new $e(e, 5, !1, e.toLowerCase(), null, !1, !1);
});
var Tc = /[\-:]([a-z])/g;
function Pc(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height"
  .split(" ")
  .forEach(function (e) {
    var t = e.replace(Tc, Pc);
    Ae[t] = new $e(t, 1, !1, e, null, !1, !1);
  });
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type"
  .split(" ")
  .forEach(function (e) {
    var t = e.replace(Tc, Pc);
    Ae[t] = new $e(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  });
["xml:base", "xml:lang", "xml:space"].forEach(function (e) {
  var t = e.replace(Tc, Pc);
  Ae[t] = new $e(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function (e) {
  Ae[e] = new $e(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
Ae.xlinkHref = new $e(
  "xlinkHref",
  1,
  !1,
  "xlink:href",
  "http://www.w3.org/1999/xlink",
  !0,
  !1
);
["src", "href", "action", "formAction"].forEach(function (e) {
  Ae[e] = new $e(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function Ac(e, t, n, r) {
  var o = Ae.hasOwnProperty(t) ? Ae[t] : null;
  (o !== null
    ? o.type !== 0
    : r ||
      !(2 < t.length) ||
      (t[0] !== "o" && t[0] !== "O") ||
      (t[1] !== "n" && t[1] !== "N")) &&
    (Wg(t, n, o, r) && (n = null),
    r || o === null
      ? Fg(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n))
      : o.mustUseProperty
      ? (e[o.propertyName] = n === null ? (o.type === 3 ? !1 : "") : n)
      : ((t = o.attributeName),
        (r = o.attributeNamespace),
        n === null
          ? e.removeAttribute(t)
          : ((o = o.type),
            (n = o === 3 || (o === 4 && n === !0) ? "" : "" + n),
            r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
}
var Nn = $g.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
  Do = Symbol.for("react.element"),
  Vi = Symbol.for("react.portal"),
  Wi = Symbol.for("react.fragment"),
  Rc = Symbol.for("react.strict_mode"),
  vl = Symbol.for("react.profiler"),
  ip = Symbol.for("react.provider"),
  rp = Symbol.for("react.context"),
  Ic = Symbol.for("react.forward_ref"),
  wl = Symbol.for("react.suspense"),
  jl = Symbol.for("react.suspense_list"),
  zc = Symbol.for("react.memo"),
  Mn = Symbol.for("react.lazy"),
  op = Symbol.for("react.offscreen"),
  Fu = Symbol.iterator;
function Pr(e) {
  return e === null || typeof e != "object"
    ? null
    : ((e = (Fu && e[Fu]) || e["@@iterator"]),
      typeof e == "function" ? e : null);
}
var ce = Object.assign,
  La;
function _r(e) {
  if (La === void 0)
    try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      La = (t && t[1]) || "";
    }
  return (
    `
` +
    La +
    e
  );
}
var Ma = !1;
function Da(e, t) {
  if (!e || Ma) return "";
  Ma = !0;
  var n = Error.prepareStackTrace;
  Error.prepareStackTrace = void 0;
  try {
    if (t)
      if (
        ((t = function () {
          throw Error();
        }),
        Object.defineProperty(t.prototype, "props", {
          set: function () {
            throw Error();
          },
        }),
        typeof Reflect == "object" && Reflect.construct)
      ) {
        try {
          Reflect.construct(t, []);
        } catch (u) {
          var r = u;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (u) {
          r = u;
        }
        e.call(t.prototype);
      }
    else {
      try {
        throw Error();
      } catch (u) {
        r = u;
      }
      e();
    }
  } catch (u) {
    if (u && r && typeof u.stack == "string") {
      for (
        var o = u.stack.split(`
`),
          s = r.stack.split(`
`),
          a = o.length - 1,
          l = s.length - 1;
        1 <= a && 0 <= l && o[a] !== s[l];

      )
        l--;
      for (; 1 <= a && 0 <= l; a--, l--)
        if (o[a] !== s[l]) {
          if (a !== 1 || l !== 1)
            do
              if ((a--, l--, 0 > l || o[a] !== s[l])) {
                var c =
                  `
` + o[a].replace(" at new ", " at ");
                return (
                  e.displayName &&
                    c.includes("<anonymous>") &&
                    (c = c.replace("<anonymous>", e.displayName)),
                  c
                );
              }
            while (1 <= a && 0 <= l);
          break;
        }
    }
  } finally {
    (Ma = !1), (Error.prepareStackTrace = n);
  }
  return (e = e ? e.displayName || e.name : "") ? _r(e) : "";
}
function Ug(e) {
  switch (e.tag) {
    case 5:
      return _r(e.type);
    case 16:
      return _r("Lazy");
    case 13:
      return _r("Suspense");
    case 19:
      return _r("SuspenseList");
    case 0:
    case 2:
    case 15:
      return (e = Da(e.type, !1)), e;
    case 11:
      return (e = Da(e.type.render, !1)), e;
    case 1:
      return (e = Da(e.type, !0)), e;
    default:
      return "";
  }
}
function bl(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case Wi:
      return "Fragment";
    case Vi:
      return "Portal";
    case vl:
      return "Profiler";
    case Rc:
      return "StrictMode";
    case wl:
      return "Suspense";
    case jl:
      return "SuspenseList";
  }
  if (typeof e == "object")
    switch (e.$$typeof) {
      case rp:
        return (e.displayName || "Context") + ".Consumer";
      case ip:
        return (e._context.displayName || "Context") + ".Provider";
      case Ic:
        var t = e.render;
        return (
          (e = e.displayName),
          e ||
            ((e = t.displayName || t.name || ""),
            (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
          e
        );
      case zc:
        return (
          (t = e.displayName || null), t !== null ? t : bl(e.type) || "Memo"
        );
      case Mn:
        (t = e._payload), (e = e._init);
        try {
          return bl(e(t));
        } catch {}
    }
  return null;
}
function Hg(e) {
  var t = e.type;
  switch (e.tag) {
    case 24:
      return "Cache";
    case 9:
      return (t.displayName || "Context") + ".Consumer";
    case 10:
      return (t._context.displayName || "Context") + ".Provider";
    case 18:
      return "DehydratedFragment";
    case 11:
      return (
        (e = t.render),
        (e = e.displayName || e.name || ""),
        t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")
      );
    case 7:
      return "Fragment";
    case 5:
      return t;
    case 4:
      return "Portal";
    case 3:
      return "Root";
    case 6:
      return "Text";
    case 16:
      return bl(t);
    case 8:
      return t === Rc ? "StrictMode" : "Mode";
    case 22:
      return "Offscreen";
    case 12:
      return "Profiler";
    case 21:
      return "Scope";
    case 13:
      return "Suspense";
    case 19:
      return "SuspenseList";
    case 25:
      return "TracingMarker";
    case 1:
    case 0:
    case 17:
    case 2:
    case 14:
    case 15:
      if (typeof t == "function") return t.displayName || t.name || null;
      if (typeof t == "string") return t;
  }
  return null;
}
function Kn(e) {
  switch (typeof e) {
    case "boolean":
    case "number":
    case "string":
    case "undefined":
      return e;
    case "object":
      return e;
    default:
      return "";
  }
}
function sp(e) {
  var t = e.type;
  return (
    (e = e.nodeName) &&
    e.toLowerCase() === "input" &&
    (t === "checkbox" || t === "radio")
  );
}
function Gg(e) {
  var t = sp(e) ? "checked" : "value",
    n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t),
    r = "" + e[t];
  if (
    !e.hasOwnProperty(t) &&
    typeof n < "u" &&
    typeof n.get == "function" &&
    typeof n.set == "function"
  ) {
    var o = n.get,
      s = n.set;
    return (
      Object.defineProperty(e, t, {
        configurable: !0,
        get: function () {
          return o.call(this);
        },
        set: function (a) {
          (r = "" + a), s.call(this, a);
        },
      }),
      Object.defineProperty(e, t, { enumerable: n.enumerable }),
      {
        getValue: function () {
          return r;
        },
        setValue: function (a) {
          r = "" + a;
        },
        stopTracking: function () {
          (e._valueTracker = null), delete e[t];
        },
      }
    );
  }
}
function Oo(e) {
  e._valueTracker || (e._valueTracker = Gg(e));
}
function ap(e) {
  if (!e) return !1;
  var t = e._valueTracker;
  if (!t) return !0;
  var n = t.getValue(),
    r = "";
  return (
    e && (r = sp(e) ? (e.checked ? "true" : "false") : e.value),
    (e = r),
    e !== n ? (t.setValue(e), !0) : !1
  );
}
function js(e) {
  if (((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u"))
    return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function kl(e, t) {
  var n = t.checked;
  return ce({}, t, {
    defaultChecked: void 0,
    defaultValue: void 0,
    value: void 0,
    checked: n ?? e._wrapperState.initialChecked,
  });
}
function Vu(e, t) {
  var n = t.defaultValue == null ? "" : t.defaultValue,
    r = t.checked != null ? t.checked : t.defaultChecked;
  (n = Kn(t.value != null ? t.value : n)),
    (e._wrapperState = {
      initialChecked: r,
      initialValue: n,
      controlled:
        t.type === "checkbox" || t.type === "radio"
          ? t.checked != null
          : t.value != null,
    });
}
function lp(e, t) {
  (t = t.checked), t != null && Ac(e, "checked", t, !1);
}
function Sl(e, t) {
  lp(e, t);
  var n = Kn(t.value),
    r = t.type;
  if (n != null)
    r === "number"
      ? ((n === 0 && e.value === "") || e.value != n) && (e.value = "" + n)
      : e.value !== "" + n && (e.value = "" + n);
  else if (r === "submit" || r === "reset") {
    e.removeAttribute("value");
    return;
  }
  t.hasOwnProperty("value")
    ? Cl(e, t.type, n)
    : t.hasOwnProperty("defaultValue") && Cl(e, t.type, Kn(t.defaultValue)),
    t.checked == null &&
      t.defaultChecked != null &&
      (e.defaultChecked = !!t.defaultChecked);
}
function Wu(e, t, n) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var r = t.type;
    if (
      !(
        (r !== "submit" && r !== "reset") ||
        (t.value !== void 0 && t.value !== null)
      )
    )
      return;
    (t = "" + e._wrapperState.initialValue),
      n || t === e.value || (e.value = t),
      (e.defaultValue = t);
  }
  (n = e.name),
    n !== "" && (e.name = ""),
    (e.defaultChecked = !!e._wrapperState.initialChecked),
    n !== "" && (e.name = n);
}
function Cl(e, t, n) {
  (t !== "number" || js(e.ownerDocument) !== e) &&
    (n == null
      ? (e.defaultValue = "" + e._wrapperState.initialValue)
      : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
}
var Fr = Array.isArray;
function tr(e, t, n, r) {
  if (((e = e.options), t)) {
    t = {};
    for (var o = 0; o < n.length; o++) t["$" + n[o]] = !0;
    for (n = 0; n < e.length; n++)
      (o = t.hasOwnProperty("$" + e[n].value)),
        e[n].selected !== o && (e[n].selected = o),
        o && r && (e[n].defaultSelected = !0);
  } else {
    for (n = "" + Kn(n), t = null, o = 0; o < e.length; o++) {
      if (e[o].value === n) {
        (e[o].selected = !0), r && (e[o].defaultSelected = !0);
        return;
      }
      t !== null || e[o].disabled || (t = e[o]);
    }
    t !== null && (t.selected = !0);
  }
}
function El(e, t) {
  if (t.dangerouslySetInnerHTML != null) throw Error(R(91));
  return ce({}, t, {
    value: void 0,
    defaultValue: void 0,
    children: "" + e._wrapperState.initialValue,
  });
}
function Uu(e, t) {
  var n = t.value;
  if (n == null) {
    if (((n = t.children), (t = t.defaultValue), n != null)) {
      if (t != null) throw Error(R(92));
      if (Fr(n)) {
        if (1 < n.length) throw Error(R(93));
        n = n[0];
      }
      t = n;
    }
    t == null && (t = ""), (n = t);
  }
  e._wrapperState = { initialValue: Kn(n) };
}
function cp(e, t) {
  var n = Kn(t.value),
    r = Kn(t.defaultValue);
  n != null &&
    ((n = "" + n),
    n !== e.value && (e.value = n),
    t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)),
    r != null && (e.defaultValue = "" + r);
}
function Hu(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
}
function up(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function Nl(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml"
    ? up(t)
    : e === "http://www.w3.org/2000/svg" && t === "foreignObject"
    ? "http://www.w3.org/1999/xhtml"
    : e;
}
var Bo,
  dp = (function (e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction
      ? function (t, n, r, o) {
          MSApp.execUnsafeLocalFunction(function () {
            return e(t, n, r, o);
          });
        }
      : e;
  })(function (e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e)
      e.innerHTML = t;
    else {
      for (
        Bo = Bo || document.createElement("div"),
          Bo.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>",
          t = Bo.firstChild;
        e.firstChild;

      )
        e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
function no(e, t) {
  if (t) {
    var n = e.firstChild;
    if (n && n === e.lastChild && n.nodeType === 3) {
      n.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
var Hr = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0,
  },
  qg = ["Webkit", "ms", "Moz", "O"];
Object.keys(Hr).forEach(function (e) {
  qg.forEach(function (t) {
    (t = t + e.charAt(0).toUpperCase() + e.substring(1)), (Hr[t] = Hr[e]);
  });
});
function hp(e, t, n) {
  return t == null || typeof t == "boolean" || t === ""
    ? ""
    : n || typeof t != "number" || t === 0 || (Hr.hasOwnProperty(e) && Hr[e])
    ? ("" + t).trim()
    : t + "px";
}
function pp(e, t) {
  e = e.style;
  for (var n in t)
    if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0,
        o = hp(n, t[n], r);
      n === "float" && (n = "cssFloat"), r ? e.setProperty(n, o) : (e[n] = o);
    }
}
var Xg = ce(
  { menuitem: !0 },
  {
    area: !0,
    base: !0,
    br: !0,
    col: !0,
    embed: !0,
    hr: !0,
    img: !0,
    input: !0,
    keygen: !0,
    link: !0,
    meta: !0,
    param: !0,
    source: !0,
    track: !0,
    wbr: !0,
  }
);
function Tl(e, t) {
  if (t) {
    if (Xg[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
      throw Error(R(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null) throw Error(R(60));
      if (
        typeof t.dangerouslySetInnerHTML != "object" ||
        !("__html" in t.dangerouslySetInnerHTML)
      )
        throw Error(R(61));
    }
    if (t.style != null && typeof t.style != "object") throw Error(R(62));
  }
}
function Pl(e, t) {
  if (e.indexOf("-") === -1) return typeof t.is == "string";
  switch (e) {
    case "annotation-xml":
    case "color-profile":
    case "font-face":
    case "font-face-src":
    case "font-face-uri":
    case "font-face-format":
    case "font-face-name":
    case "missing-glyph":
      return !1;
    default:
      return !0;
  }
}
var Al = null;
function Lc(e) {
  return (
    (e = e.target || e.srcElement || window),
    e.correspondingUseElement && (e = e.correspondingUseElement),
    e.nodeType === 3 ? e.parentNode : e
  );
}
var Rl = null,
  nr = null,
  ir = null;
function Gu(e) {
  if ((e = To(e))) {
    if (typeof Rl != "function") throw Error(R(280));
    var t = e.stateNode;
    t && ((t = sa(t)), Rl(e.stateNode, e.type, t));
  }
}
function fp(e) {
  nr ? (ir ? ir.push(e) : (ir = [e])) : (nr = e);
}
function mp() {
  if (nr) {
    var e = nr,
      t = ir;
    if (((ir = nr = null), Gu(e), t)) for (e = 0; e < t.length; e++) Gu(t[e]);
  }
}
function gp(e, t) {
  return e(t);
}
function xp() {}
var Oa = !1;
function yp(e, t, n) {
  if (Oa) return e(t, n);
  Oa = !0;
  try {
    return gp(e, t, n);
  } finally {
    (Oa = !1), (nr !== null || ir !== null) && (xp(), mp());
  }
}
function io(e, t) {
  var n = e.stateNode;
  if (n === null) return null;
  var r = sa(n);
  if (r === null) return null;
  n = r[t];
  e: switch (t) {
    case "onClick":
    case "onClickCapture":
    case "onDoubleClick":
    case "onDoubleClickCapture":
    case "onMouseDown":
    case "onMouseDownCapture":
    case "onMouseMove":
    case "onMouseMoveCapture":
    case "onMouseUp":
    case "onMouseUpCapture":
    case "onMouseEnter":
      (r = !r.disabled) ||
        ((e = e.type),
        (r = !(
          e === "button" ||
          e === "input" ||
          e === "select" ||
          e === "textarea"
        ))),
        (e = !r);
      break e;
    default:
      e = !1;
  }
  if (e) return null;
  if (n && typeof n != "function") throw Error(R(231, t, typeof n));
  return n;
}
var Il = !1;
if (kn)
  try {
    var Ar = {};
    Object.defineProperty(Ar, "passive", {
      get: function () {
        Il = !0;
      },
    }),
      window.addEventListener("test", Ar, Ar),
      window.removeEventListener("test", Ar, Ar);
  } catch {
    Il = !1;
  }
function Qg(e, t, n, r, o, s, a, l, c) {
  var u = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, u);
  } catch (h) {
    this.onError(h);
  }
}
var Gr = !1,
  bs = null,
  ks = !1,
  zl = null,
  Yg = {
    onError: function (e) {
      (Gr = !0), (bs = e);
    },
  };
function Kg(e, t, n, r, o, s, a, l, c) {
  (Gr = !1), (bs = null), Qg.apply(Yg, arguments);
}
function Jg(e, t, n, r, o, s, a, l, c) {
  if ((Kg.apply(this, arguments), Gr)) {
    if (Gr) {
      var u = bs;
      (Gr = !1), (bs = null);
    } else throw Error(R(198));
    ks || ((ks = !0), (zl = u));
  }
}
function Ci(e) {
  var t = e,
    n = e;
  if (e.alternate) for (; t.return; ) t = t.return;
  else {
    e = t;
    do (t = e), t.flags & 4098 && (n = t.return), (e = t.return);
    while (e);
  }
  return t.tag === 3 ? n : null;
}
function vp(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if (
      (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
      t !== null)
    )
      return t.dehydrated;
  }
  return null;
}
function qu(e) {
  if (Ci(e) !== e) throw Error(R(188));
}
function Zg(e) {
  var t = e.alternate;
  if (!t) {
    if (((t = Ci(e)), t === null)) throw Error(R(188));
    return t !== e ? null : e;
  }
  for (var n = e, r = t; ; ) {
    var o = n.return;
    if (o === null) break;
    var s = o.alternate;
    if (s === null) {
      if (((r = o.return), r !== null)) {
        n = r;
        continue;
      }
      break;
    }
    if (o.child === s.child) {
      for (s = o.child; s; ) {
        if (s === n) return qu(o), e;
        if (s === r) return qu(o), t;
        s = s.sibling;
      }
      throw Error(R(188));
    }
    if (n.return !== r.return) (n = o), (r = s);
    else {
      for (var a = !1, l = o.child; l; ) {
        if (l === n) {
          (a = !0), (n = o), (r = s);
          break;
        }
        if (l === r) {
          (a = !0), (r = o), (n = s);
          break;
        }
        l = l.sibling;
      }
      if (!a) {
        for (l = s.child; l; ) {
          if (l === n) {
            (a = !0), (n = s), (r = o);
            break;
          }
          if (l === r) {
            (a = !0), (r = s), (n = o);
            break;
          }
          l = l.sibling;
        }
        if (!a) throw Error(R(189));
      }
    }
    if (n.alternate !== r) throw Error(R(190));
  }
  if (n.tag !== 3) throw Error(R(188));
  return n.stateNode.current === n ? e : t;
}
function wp(e) {
  return (e = Zg(e)), e !== null ? jp(e) : null;
}
function jp(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null; ) {
    var t = jp(e);
    if (t !== null) return t;
    e = e.sibling;
  }
  return null;
}
var bp = Ze.unstable_scheduleCallback,
  Xu = Ze.unstable_cancelCallback,
  ex = Ze.unstable_shouldYield,
  tx = Ze.unstable_requestPaint,
  he = Ze.unstable_now,
  nx = Ze.unstable_getCurrentPriorityLevel,
  Mc = Ze.unstable_ImmediatePriority,
  kp = Ze.unstable_UserBlockingPriority,
  Ss = Ze.unstable_NormalPriority,
  ix = Ze.unstable_LowPriority,
  Sp = Ze.unstable_IdlePriority,
  na = null,
  cn = null;
function rx(e) {
  if (cn && typeof cn.onCommitFiberRoot == "function")
    try {
      cn.onCommitFiberRoot(na, e, void 0, (e.current.flags & 128) === 128);
    } catch {}
}
var wt = Math.clz32 ? Math.clz32 : ax,
  ox = Math.log,
  sx = Math.LN2;
function ax(e) {
  return (e >>>= 0), e === 0 ? 32 : (31 - ((ox(e) / sx) | 0)) | 0;
}
var $o = 64,
  _o = 4194304;
function Vr(e) {
  switch (e & -e) {
    case 1:
      return 1;
    case 2:
      return 2;
    case 4:
      return 4;
    case 8:
      return 8;
    case 16:
      return 16;
    case 32:
      return 32;
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return e & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return e & 130023424;
    case 134217728:
      return 134217728;
    case 268435456:
      return 268435456;
    case 536870912:
      return 536870912;
    case 1073741824:
      return 1073741824;
    default:
      return e;
  }
}
function Cs(e, t) {
  var n = e.pendingLanes;
  if (n === 0) return 0;
  var r = 0,
    o = e.suspendedLanes,
    s = e.pingedLanes,
    a = n & 268435455;
  if (a !== 0) {
    var l = a & ~o;
    l !== 0 ? (r = Vr(l)) : ((s &= a), s !== 0 && (r = Vr(s)));
  } else (a = n & ~o), a !== 0 ? (r = Vr(a)) : s !== 0 && (r = Vr(s));
  if (r === 0) return 0;
  if (
    t !== 0 &&
    t !== r &&
    !(t & o) &&
    ((o = r & -r), (s = t & -t), o >= s || (o === 16 && (s & 4194240) !== 0))
  )
    return t;
  if ((r & 4 && (r |= n & 16), (t = e.entangledLanes), t !== 0))
    for (e = e.entanglements, t &= r; 0 < t; )
      (n = 31 - wt(t)), (o = 1 << n), (r |= e[n]), (t &= ~o);
  return r;
}
function lx(e, t) {
  switch (e) {
    case 1:
    case 2:
    case 4:
      return t + 250;
    case 8:
    case 16:
    case 32:
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return t + 5e3;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return -1;
    case 134217728:
    case 268435456:
    case 536870912:
    case 1073741824:
      return -1;
    default:
      return -1;
  }
}
function cx(e, t) {
  for (
    var n = e.suspendedLanes,
      r = e.pingedLanes,
      o = e.expirationTimes,
      s = e.pendingLanes;
    0 < s;

  ) {
    var a = 31 - wt(s),
      l = 1 << a,
      c = o[a];
    c === -1
      ? (!(l & n) || l & r) && (o[a] = lx(l, t))
      : c <= t && (e.expiredLanes |= l),
      (s &= ~l);
  }
}
function Ll(e) {
  return (
    (e = e.pendingLanes & -1073741825),
    e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
  );
}
function Cp() {
  var e = $o;
  return ($o <<= 1), !($o & 4194240) && ($o = 64), e;
}
function Ba(e) {
  for (var t = [], n = 0; 31 > n; n++) t.push(e);
  return t;
}
function Eo(e, t, n) {
  (e.pendingLanes |= t),
    t !== 536870912 && ((e.suspendedLanes = 0), (e.pingedLanes = 0)),
    (e = e.eventTimes),
    (t = 31 - wt(t)),
    (e[t] = n);
}
function ux(e, t) {
  var n = e.pendingLanes & ~t;
  (e.pendingLanes = t),
    (e.suspendedLanes = 0),
    (e.pingedLanes = 0),
    (e.expiredLanes &= t),
    (e.mutableReadLanes &= t),
    (e.entangledLanes &= t),
    (t = e.entanglements);
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < n; ) {
    var o = 31 - wt(n),
      s = 1 << o;
    (t[o] = 0), (r[o] = -1), (e[o] = -1), (n &= ~s);
  }
}
function Dc(e, t) {
  var n = (e.entangledLanes |= t);
  for (e = e.entanglements; n; ) {
    var r = 31 - wt(n),
      o = 1 << r;
    (o & t) | (e[r] & t) && (e[r] |= t), (n &= ~o);
  }
}
var J = 0;
function Ep(e) {
  return (e &= -e), 1 < e ? (4 < e ? (e & 268435455 ? 16 : 536870912) : 4) : 1;
}
var Np,
  Oc,
  Tp,
  Pp,
  Ap,
  Ml = !1,
  Fo = [],
  Vn = null,
  Wn = null,
  Un = null,
  ro = new Map(),
  oo = new Map(),
  On = [],
  dx =
    "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(
      " "
    );
function Qu(e, t) {
  switch (e) {
    case "focusin":
    case "focusout":
      Vn = null;
      break;
    case "dragenter":
    case "dragleave":
      Wn = null;
      break;
    case "mouseover":
    case "mouseout":
      Un = null;
      break;
    case "pointerover":
    case "pointerout":
      ro.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      oo.delete(t.pointerId);
  }
}
function Rr(e, t, n, r, o, s) {
  return e === null || e.nativeEvent !== s
    ? ((e = {
        blockedOn: t,
        domEventName: n,
        eventSystemFlags: r,
        nativeEvent: s,
        targetContainers: [o],
      }),
      t !== null && ((t = To(t)), t !== null && Oc(t)),
      e)
    : ((e.eventSystemFlags |= r),
      (t = e.targetContainers),
      o !== null && t.indexOf(o) === -1 && t.push(o),
      e);
}
function hx(e, t, n, r, o) {
  switch (t) {
    case "focusin":
      return (Vn = Rr(Vn, e, t, n, r, o)), !0;
    case "dragenter":
      return (Wn = Rr(Wn, e, t, n, r, o)), !0;
    case "mouseover":
      return (Un = Rr(Un, e, t, n, r, o)), !0;
    case "pointerover":
      var s = o.pointerId;
      return ro.set(s, Rr(ro.get(s) || null, e, t, n, r, o)), !0;
    case "gotpointercapture":
      return (
        (s = o.pointerId), oo.set(s, Rr(oo.get(s) || null, e, t, n, r, o)), !0
      );
  }
  return !1;
}
function Rp(e) {
  var t = li(e.target);
  if (t !== null) {
    var n = Ci(t);
    if (n !== null) {
      if (((t = n.tag), t === 13)) {
        if (((t = vp(n)), t !== null)) {
          (e.blockedOn = t),
            Ap(e.priority, function () {
              Tp(n);
            });
          return;
        }
      } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
        e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
        return;
      }
    }
  }
  e.blockedOn = null;
}
function os(e) {
  if (e.blockedOn !== null) return !1;
  for (var t = e.targetContainers; 0 < t.length; ) {
    var n = Dl(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var r = new n.constructor(n.type, n);
      (Al = r), n.target.dispatchEvent(r), (Al = null);
    } else return (t = To(n)), t !== null && Oc(t), (e.blockedOn = n), !1;
    t.shift();
  }
  return !0;
}
function Yu(e, t, n) {
  os(e) && n.delete(t);
}
function px() {
  (Ml = !1),
    Vn !== null && os(Vn) && (Vn = null),
    Wn !== null && os(Wn) && (Wn = null),
    Un !== null && os(Un) && (Un = null),
    ro.forEach(Yu),
    oo.forEach(Yu);
}
function Ir(e, t) {
  e.blockedOn === t &&
    ((e.blockedOn = null),
    Ml ||
      ((Ml = !0),
      Ze.unstable_scheduleCallback(Ze.unstable_NormalPriority, px)));
}
function so(e) {
  function t(o) {
    return Ir(o, e);
  }
  if (0 < Fo.length) {
    Ir(Fo[0], e);
    for (var n = 1; n < Fo.length; n++) {
      var r = Fo[n];
      r.blockedOn === e && (r.blockedOn = null);
    }
  }
  for (
    Vn !== null && Ir(Vn, e),
      Wn !== null && Ir(Wn, e),
      Un !== null && Ir(Un, e),
      ro.forEach(t),
      oo.forEach(t),
      n = 0;
    n < On.length;
    n++
  )
    (r = On[n]), r.blockedOn === e && (r.blockedOn = null);
  for (; 0 < On.length && ((n = On[0]), n.blockedOn === null); )
    Rp(n), n.blockedOn === null && On.shift();
}
var rr = Nn.ReactCurrentBatchConfig,
  Es = !0;
function fx(e, t, n, r) {
  var o = J,
    s = rr.transition;
  rr.transition = null;
  try {
    (J = 1), Bc(e, t, n, r);
  } finally {
    (J = o), (rr.transition = s);
  }
}
function mx(e, t, n, r) {
  var o = J,
    s = rr.transition;
  rr.transition = null;
  try {
    (J = 4), Bc(e, t, n, r);
  } finally {
    (J = o), (rr.transition = s);
  }
}
function Bc(e, t, n, r) {
  if (Es) {
    var o = Dl(e, t, n, r);
    if (o === null) Xa(e, t, r, Ns, n), Qu(e, r);
    else if (hx(o, e, t, n, r)) r.stopPropagation();
    else if ((Qu(e, r), t & 4 && -1 < dx.indexOf(e))) {
      for (; o !== null; ) {
        var s = To(o);
        if (
          (s !== null && Np(s),
          (s = Dl(e, t, n, r)),
          s === null && Xa(e, t, r, Ns, n),
          s === o)
        )
          break;
        o = s;
      }
      o !== null && r.stopPropagation();
    } else Xa(e, t, r, null, n);
  }
}
var Ns = null;
function Dl(e, t, n, r) {
  if (((Ns = null), (e = Lc(r)), (e = li(e)), e !== null))
    if (((t = Ci(e)), t === null)) e = null;
    else if (((n = t.tag), n === 13)) {
      if (((e = vp(t)), e !== null)) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated)
        return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
  return (Ns = e), null;
}
function Ip(e) {
  switch (e) {
    case "cancel":
    case "click":
    case "close":
    case "contextmenu":
    case "copy":
    case "cut":
    case "auxclick":
    case "dblclick":
    case "dragend":
    case "dragstart":
    case "drop":
    case "focusin":
    case "focusout":
    case "input":
    case "invalid":
    case "keydown":
    case "keypress":
    case "keyup":
    case "mousedown":
    case "mouseup":
    case "paste":
    case "pause":
    case "play":
    case "pointercancel":
    case "pointerdown":
    case "pointerup":
    case "ratechange":
    case "reset":
    case "resize":
    case "seeked":
    case "submit":
    case "touchcancel":
    case "touchend":
    case "touchstart":
    case "volumechange":
    case "change":
    case "selectionchange":
    case "textInput":
    case "compositionstart":
    case "compositionend":
    case "compositionupdate":
    case "beforeblur":
    case "afterblur":
    case "beforeinput":
    case "blur":
    case "fullscreenchange":
    case "focus":
    case "hashchange":
    case "popstate":
    case "select":
    case "selectstart":
      return 1;
    case "drag":
    case "dragenter":
    case "dragexit":
    case "dragleave":
    case "dragover":
    case "mousemove":
    case "mouseout":
    case "mouseover":
    case "pointermove":
    case "pointerout":
    case "pointerover":
    case "scroll":
    case "toggle":
    case "touchmove":
    case "wheel":
    case "mouseenter":
    case "mouseleave":
    case "pointerenter":
    case "pointerleave":
      return 4;
    case "message":
      switch (nx()) {
        case Mc:
          return 1;
        case kp:
          return 4;
        case Ss:
        case ix:
          return 16;
        case Sp:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var $n = null,
  $c = null,
  ss = null;
function zp() {
  if (ss) return ss;
  var e,
    t = $c,
    n = t.length,
    r,
    o = "value" in $n ? $n.value : $n.textContent,
    s = o.length;
  for (e = 0; e < n && t[e] === o[e]; e++);
  var a = n - e;
  for (r = 1; r <= a && t[n - r] === o[s - r]; r++);
  return (ss = o.slice(e, 1 < r ? 1 - r : void 0));
}
function as(e) {
  var t = e.keyCode;
  return (
    "charCode" in e
      ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
      : (e = t),
    e === 10 && (e = 13),
    32 <= e || e === 13 ? e : 0
  );
}
function Vo() {
  return !0;
}
function Ku() {
  return !1;
}
function it(e) {
  function t(n, r, o, s, a) {
    (this._reactName = n),
      (this._targetInst = o),
      (this.type = r),
      (this.nativeEvent = s),
      (this.target = a),
      (this.currentTarget = null);
    for (var l in e)
      e.hasOwnProperty(l) && ((n = e[l]), (this[l] = n ? n(s) : s[l]));
    return (
      (this.isDefaultPrevented = (
        s.defaultPrevented != null ? s.defaultPrevented : s.returnValue === !1
      )
        ? Vo
        : Ku),
      (this.isPropagationStopped = Ku),
      this
    );
  }
  return (
    ce(t.prototype, {
      preventDefault: function () {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n &&
          (n.preventDefault
            ? n.preventDefault()
            : typeof n.returnValue != "unknown" && (n.returnValue = !1),
          (this.isDefaultPrevented = Vo));
      },
      stopPropagation: function () {
        var n = this.nativeEvent;
        n &&
          (n.stopPropagation
            ? n.stopPropagation()
            : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
          (this.isPropagationStopped = Vo));
      },
      persist: function () {},
      isPersistent: Vo,
    }),
    t
  );
}
var kr = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function (e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0,
  },
  _c = it(kr),
  No = ce({}, kr, { view: 0, detail: 0 }),
  gx = it(No),
  $a,
  _a,
  zr,
  ia = ce({}, No, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: Fc,
    button: 0,
    buttons: 0,
    relatedTarget: function (e) {
      return e.relatedTarget === void 0
        ? e.fromElement === e.srcElement
          ? e.toElement
          : e.fromElement
        : e.relatedTarget;
    },
    movementX: function (e) {
      return "movementX" in e
        ? e.movementX
        : (e !== zr &&
            (zr && e.type === "mousemove"
              ? (($a = e.screenX - zr.screenX), (_a = e.screenY - zr.screenY))
              : (_a = $a = 0),
            (zr = e)),
          $a);
    },
    movementY: function (e) {
      return "movementY" in e ? e.movementY : _a;
    },
  }),
  Ju = it(ia),
  xx = ce({}, ia, { dataTransfer: 0 }),
  yx = it(xx),
  vx = ce({}, No, { relatedTarget: 0 }),
  Fa = it(vx),
  wx = ce({}, kr, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
  jx = it(wx),
  bx = ce({}, kr, {
    clipboardData: function (e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    },
  }),
  kx = it(bx),
  Sx = ce({}, kr, { data: 0 }),
  Zu = it(Sx),
  Cx = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified",
  },
  Ex = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta",
  },
  Nx = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey",
  };
function Tx(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = Nx[e]) ? !!t[e] : !1;
}
function Fc() {
  return Tx;
}
var Px = ce({}, No, {
    key: function (e) {
      if (e.key) {
        var t = Cx[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress"
        ? ((e = as(e)), e === 13 ? "Enter" : String.fromCharCode(e))
        : e.type === "keydown" || e.type === "keyup"
        ? Ex[e.keyCode] || "Unidentified"
        : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Fc,
    charCode: function (e) {
      return e.type === "keypress" ? as(e) : 0;
    },
    keyCode: function (e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function (e) {
      return e.type === "keypress"
        ? as(e)
        : e.type === "keydown" || e.type === "keyup"
        ? e.keyCode
        : 0;
    },
  }),
  Ax = it(Px),
  Rx = ce({}, ia, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0,
  }),
  ed = it(Rx),
  Ix = ce({}, No, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Fc,
  }),
  zx = it(Ix),
  Lx = ce({}, kr, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
  Mx = it(Lx),
  Dx = ce({}, ia, {
    deltaX: function (e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function (e) {
      return "deltaY" in e
        ? e.deltaY
        : "wheelDeltaY" in e
        ? -e.wheelDeltaY
        : "wheelDelta" in e
        ? -e.wheelDelta
        : 0;
    },
    deltaZ: 0,
    deltaMode: 0,
  }),
  Ox = it(Dx),
  Bx = [9, 13, 27, 32],
  Vc = kn && "CompositionEvent" in window,
  qr = null;
kn && "documentMode" in document && (qr = document.documentMode);
var $x = kn && "TextEvent" in window && !qr,
  Lp = kn && (!Vc || (qr && 8 < qr && 11 >= qr)),
  td = String.fromCharCode(32),
  nd = !1;
function Mp(e, t) {
  switch (e) {
    case "keyup":
      return Bx.indexOf(t.keyCode) !== -1;
    case "keydown":
      return t.keyCode !== 229;
    case "keypress":
    case "mousedown":
    case "focusout":
      return !0;
    default:
      return !1;
  }
}
function Dp(e) {
  return (e = e.detail), typeof e == "object" && "data" in e ? e.data : null;
}
var Ui = !1;
function _x(e, t) {
  switch (e) {
    case "compositionend":
      return Dp(t);
    case "keypress":
      return t.which !== 32 ? null : ((nd = !0), td);
    case "textInput":
      return (e = t.data), e === td && nd ? null : e;
    default:
      return null;
  }
}
function Fx(e, t) {
  if (Ui)
    return e === "compositionend" || (!Vc && Mp(e, t))
      ? ((e = zp()), (ss = $c = $n = null), (Ui = !1), e)
      : null;
  switch (e) {
    case "paste":
      return null;
    case "keypress":
      if (!(t.ctrlKey || t.altKey || t.metaKey) || (t.ctrlKey && t.altKey)) {
        if (t.char && 1 < t.char.length) return t.char;
        if (t.which) return String.fromCharCode(t.which);
      }
      return null;
    case "compositionend":
      return Lp && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var Vx = {
  color: !0,
  date: !0,
  datetime: !0,
  "datetime-local": !0,
  email: !0,
  month: !0,
  number: !0,
  password: !0,
  range: !0,
  search: !0,
  tel: !0,
  text: !0,
  time: !0,
  url: !0,
  week: !0,
};
function id(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!Vx[e.type] : t === "textarea";
}
function Op(e, t, n, r) {
  fp(r),
    (t = Ts(t, "onChange")),
    0 < t.length &&
      ((n = new _c("onChange", "change", null, n, r)),
      e.push({ event: n, listeners: t }));
}
var Xr = null,
  ao = null;
function Wx(e) {
  Xp(e, 0);
}
function ra(e) {
  var t = qi(e);
  if (ap(t)) return e;
}
function Ux(e, t) {
  if (e === "change") return t;
}
var Bp = !1;
if (kn) {
  var Va;
  if (kn) {
    var Wa = "oninput" in document;
    if (!Wa) {
      var rd = document.createElement("div");
      rd.setAttribute("oninput", "return;"),
        (Wa = typeof rd.oninput == "function");
    }
    Va = Wa;
  } else Va = !1;
  Bp = Va && (!document.documentMode || 9 < document.documentMode);
}
function od() {
  Xr && (Xr.detachEvent("onpropertychange", $p), (ao = Xr = null));
}
function $p(e) {
  if (e.propertyName === "value" && ra(ao)) {
    var t = [];
    Op(t, ao, e, Lc(e)), yp(Wx, t);
  }
}
function Hx(e, t, n) {
  e === "focusin"
    ? (od(), (Xr = t), (ao = n), Xr.attachEvent("onpropertychange", $p))
    : e === "focusout" && od();
}
function Gx(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown")
    return ra(ao);
}
function qx(e, t) {
  if (e === "click") return ra(t);
}
function Xx(e, t) {
  if (e === "input" || e === "change") return ra(t);
}
function Qx(e, t) {
  return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
}
var kt = typeof Object.is == "function" ? Object.is : Qx;
function lo(e, t) {
  if (kt(e, t)) return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null)
    return !1;
  var n = Object.keys(e),
    r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (r = 0; r < n.length; r++) {
    var o = n[r];
    if (!yl.call(t, o) || !kt(e[o], t[o])) return !1;
  }
  return !0;
}
function sd(e) {
  for (; e && e.firstChild; ) e = e.firstChild;
  return e;
}
function ad(e, t) {
  var n = sd(e);
  e = 0;
  for (var r; n; ) {
    if (n.nodeType === 3) {
      if (((r = e + n.textContent.length), e <= t && r >= t))
        return { node: n, offset: t - e };
      e = r;
    }
    e: {
      for (; n; ) {
        if (n.nextSibling) {
          n = n.nextSibling;
          break e;
        }
        n = n.parentNode;
      }
      n = void 0;
    }
    n = sd(n);
  }
}
function _p(e, t) {
  return e && t
    ? e === t
      ? !0
      : e && e.nodeType === 3
      ? !1
      : t && t.nodeType === 3
      ? _p(e, t.parentNode)
      : "contains" in e
      ? e.contains(t)
      : e.compareDocumentPosition
      ? !!(e.compareDocumentPosition(t) & 16)
      : !1
    : !1;
}
function Fp() {
  for (var e = window, t = js(); t instanceof e.HTMLIFrameElement; ) {
    try {
      var n = typeof t.contentWindow.location.href == "string";
    } catch {
      n = !1;
    }
    if (n) e = t.contentWindow;
    else break;
    t = js(e.document);
  }
  return t;
}
function Wc(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return (
    t &&
    ((t === "input" &&
      (e.type === "text" ||
        e.type === "search" ||
        e.type === "tel" ||
        e.type === "url" ||
        e.type === "password")) ||
      t === "textarea" ||
      e.contentEditable === "true")
  );
}
function Yx(e) {
  var t = Fp(),
    n = e.focusedElem,
    r = e.selectionRange;
  if (
    t !== n &&
    n &&
    n.ownerDocument &&
    _p(n.ownerDocument.documentElement, n)
  ) {
    if (r !== null && Wc(n)) {
      if (
        ((t = r.start),
        (e = r.end),
        e === void 0 && (e = t),
        "selectionStart" in n)
      )
        (n.selectionStart = t), (n.selectionEnd = Math.min(e, n.value.length));
      else if (
        ((e = ((t = n.ownerDocument || document) && t.defaultView) || window),
        e.getSelection)
      ) {
        e = e.getSelection();
        var o = n.textContent.length,
          s = Math.min(r.start, o);
        (r = r.end === void 0 ? s : Math.min(r.end, o)),
          !e.extend && s > r && ((o = r), (r = s), (s = o)),
          (o = ad(n, s));
        var a = ad(n, r);
        o &&
          a &&
          (e.rangeCount !== 1 ||
            e.anchorNode !== o.node ||
            e.anchorOffset !== o.offset ||
            e.focusNode !== a.node ||
            e.focusOffset !== a.offset) &&
          ((t = t.createRange()),
          t.setStart(o.node, o.offset),
          e.removeAllRanges(),
          s > r
            ? (e.addRange(t), e.extend(a.node, a.offset))
            : (t.setEnd(a.node, a.offset), e.addRange(t)));
      }
    }
    for (t = [], e = n; (e = e.parentNode); )
      e.nodeType === 1 &&
        t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
    for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++)
      (e = t[n]),
        (e.element.scrollLeft = e.left),
        (e.element.scrollTop = e.top);
  }
}
var Kx = kn && "documentMode" in document && 11 >= document.documentMode,
  Hi = null,
  Ol = null,
  Qr = null,
  Bl = !1;
function ld(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  Bl ||
    Hi == null ||
    Hi !== js(r) ||
    ((r = Hi),
    "selectionStart" in r && Wc(r)
      ? (r = { start: r.selectionStart, end: r.selectionEnd })
      : ((r = (
          (r.ownerDocument && r.ownerDocument.defaultView) ||
          window
        ).getSelection()),
        (r = {
          anchorNode: r.anchorNode,
          anchorOffset: r.anchorOffset,
          focusNode: r.focusNode,
          focusOffset: r.focusOffset,
        })),
    (Qr && lo(Qr, r)) ||
      ((Qr = r),
      (r = Ts(Ol, "onSelect")),
      0 < r.length &&
        ((t = new _c("onSelect", "select", null, t, n)),
        e.push({ event: t, listeners: r }),
        (t.target = Hi))));
}
function Wo(e, t) {
  var n = {};
  return (
    (n[e.toLowerCase()] = t.toLowerCase()),
    (n["Webkit" + e] = "webkit" + t),
    (n["Moz" + e] = "moz" + t),
    n
  );
}
var Gi = {
    animationend: Wo("Animation", "AnimationEnd"),
    animationiteration: Wo("Animation", "AnimationIteration"),
    animationstart: Wo("Animation", "AnimationStart"),
    transitionend: Wo("Transition", "TransitionEnd"),
  },
  Ua = {},
  Vp = {};
kn &&
  ((Vp = document.createElement("div").style),
  "AnimationEvent" in window ||
    (delete Gi.animationend.animation,
    delete Gi.animationiteration.animation,
    delete Gi.animationstart.animation),
  "TransitionEvent" in window || delete Gi.transitionend.transition);
function oa(e) {
  if (Ua[e]) return Ua[e];
  if (!Gi[e]) return e;
  var t = Gi[e],
    n;
  for (n in t) if (t.hasOwnProperty(n) && n in Vp) return (Ua[e] = t[n]);
  return e;
}
var Wp = oa("animationend"),
  Up = oa("animationiteration"),
  Hp = oa("animationstart"),
  Gp = oa("transitionend"),
  qp = new Map(),
  cd =
    "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
      " "
    );
function ni(e, t) {
  qp.set(e, t), Si(t, [e]);
}
for (var Ha = 0; Ha < cd.length; Ha++) {
  var Ga = cd[Ha],
    Jx = Ga.toLowerCase(),
    Zx = Ga[0].toUpperCase() + Ga.slice(1);
  ni(Jx, "on" + Zx);
}
ni(Wp, "onAnimationEnd");
ni(Up, "onAnimationIteration");
ni(Hp, "onAnimationStart");
ni("dblclick", "onDoubleClick");
ni("focusin", "onFocus");
ni("focusout", "onBlur");
ni(Gp, "onTransitionEnd");
lr("onMouseEnter", ["mouseout", "mouseover"]);
lr("onMouseLeave", ["mouseout", "mouseover"]);
lr("onPointerEnter", ["pointerout", "pointerover"]);
lr("onPointerLeave", ["pointerout", "pointerover"]);
Si(
  "onChange",
  "change click focusin focusout input keydown keyup selectionchange".split(" ")
);
Si(
  "onSelect",
  "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
    " "
  )
);
Si("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
Si(
  "onCompositionEnd",
  "compositionend focusout keydown keypress keyup mousedown".split(" ")
);
Si(
  "onCompositionStart",
  "compositionstart focusout keydown keypress keyup mousedown".split(" ")
);
Si(
  "onCompositionUpdate",
  "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
);
var Wr =
    "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
      " "
    ),
  ey = new Set("cancel close invalid load scroll toggle".split(" ").concat(Wr));
function ud(e, t, n) {
  var r = e.type || "unknown-event";
  (e.currentTarget = n), Jg(r, t, void 0, e), (e.currentTarget = null);
}
function Xp(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
    var r = e[n],
      o = r.event;
    r = r.listeners;
    e: {
      var s = void 0;
      if (t)
        for (var a = r.length - 1; 0 <= a; a--) {
          var l = r[a],
            c = l.instance,
            u = l.currentTarget;
          if (((l = l.listener), c !== s && o.isPropagationStopped())) break e;
          ud(o, l, u), (s = c);
        }
      else
        for (a = 0; a < r.length; a++) {
          if (
            ((l = r[a]),
            (c = l.instance),
            (u = l.currentTarget),
            (l = l.listener),
            c !== s && o.isPropagationStopped())
          )
            break e;
          ud(o, l, u), (s = c);
        }
    }
  }
  if (ks) throw ((e = zl), (ks = !1), (zl = null), e);
}
function ie(e, t) {
  var n = t[Wl];
  n === void 0 && (n = t[Wl] = new Set());
  var r = e + "__bubble";
  n.has(r) || (Qp(t, e, 2, !1), n.add(r));
}
function qa(e, t, n) {
  var r = 0;
  t && (r |= 4), Qp(n, e, r, t);
}
var Uo = "_reactListening" + Math.random().toString(36).slice(2);
function co(e) {
  if (!e[Uo]) {
    (e[Uo] = !0),
      np.forEach(function (n) {
        n !== "selectionchange" && (ey.has(n) || qa(n, !1, e), qa(n, !0, e));
      });
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[Uo] || ((t[Uo] = !0), qa("selectionchange", !1, t));
  }
}
function Qp(e, t, n, r) {
  switch (Ip(t)) {
    case 1:
      var o = fx;
      break;
    case 4:
      o = mx;
      break;
    default:
      o = Bc;
  }
  (n = o.bind(null, t, n, e)),
    (o = void 0),
    !Il ||
      (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
      (o = !0),
    r
      ? o !== void 0
        ? e.addEventListener(t, n, { capture: !0, passive: o })
        : e.addEventListener(t, n, !0)
      : o !== void 0
      ? e.addEventListener(t, n, { passive: o })
      : e.addEventListener(t, n, !1);
}
function Xa(e, t, n, r, o) {
  var s = r;
  if (!(t & 1) && !(t & 2) && r !== null)
    e: for (;;) {
      if (r === null) return;
      var a = r.tag;
      if (a === 3 || a === 4) {
        var l = r.stateNode.containerInfo;
        if (l === o || (l.nodeType === 8 && l.parentNode === o)) break;
        if (a === 4)
          for (a = r.return; a !== null; ) {
            var c = a.tag;
            if (
              (c === 3 || c === 4) &&
              ((c = a.stateNode.containerInfo),
              c === o || (c.nodeType === 8 && c.parentNode === o))
            )
              return;
            a = a.return;
          }
        for (; l !== null; ) {
          if (((a = li(l)), a === null)) return;
          if (((c = a.tag), c === 5 || c === 6)) {
            r = s = a;
            continue e;
          }
          l = l.parentNode;
        }
      }
      r = r.return;
    }
  yp(function () {
    var u = s,
      h = Lc(n),
      d = [];
    e: {
      var m = qp.get(e);
      if (m !== void 0) {
        var x = _c,
          j = e;
        switch (e) {
          case "keypress":
            if (as(n) === 0) break e;
          case "keydown":
          case "keyup":
            x = Ax;
            break;
          case "focusin":
            (j = "focus"), (x = Fa);
            break;
          case "focusout":
            (j = "blur"), (x = Fa);
            break;
          case "beforeblur":
          case "afterblur":
            x = Fa;
            break;
          case "click":
            if (n.button === 2) break e;
          case "auxclick":
          case "dblclick":
          case "mousedown":
          case "mousemove":
          case "mouseup":
          case "mouseout":
          case "mouseover":
          case "contextmenu":
            x = Ju;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            x = yx;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            x = zx;
            break;
          case Wp:
          case Up:
          case Hp:
            x = jx;
            break;
          case Gp:
            x = Mx;
            break;
          case "scroll":
            x = gx;
            break;
          case "wheel":
            x = Ox;
            break;
          case "copy":
          case "cut":
          case "paste":
            x = kx;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            x = ed;
        }
        var k = (t & 4) !== 0,
          C = !k && e === "scroll",
          p = k ? (m !== null ? m + "Capture" : null) : m;
        k = [];
        for (var f = u, g; f !== null; ) {
          g = f;
          var S = g.stateNode;
          if (
            (g.tag === 5 &&
              S !== null &&
              ((g = S),
              p !== null && ((S = io(f, p)), S != null && k.push(uo(f, S, g)))),
            C)
          )
            break;
          f = f.return;
        }
        0 < k.length &&
          ((m = new x(m, j, null, n, h)), d.push({ event: m, listeners: k }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (
          ((m = e === "mouseover" || e === "pointerover"),
          (x = e === "mouseout" || e === "pointerout"),
          m &&
            n !== Al &&
            (j = n.relatedTarget || n.fromElement) &&
            (li(j) || j[Sn]))
        )
          break e;
        if (
          (x || m) &&
          ((m =
            h.window === h
              ? h
              : (m = h.ownerDocument)
              ? m.defaultView || m.parentWindow
              : window),
          x
            ? ((j = n.relatedTarget || n.toElement),
              (x = u),
              (j = j ? li(j) : null),
              j !== null &&
                ((C = Ci(j)), j !== C || (j.tag !== 5 && j.tag !== 6)) &&
                (j = null))
            : ((x = null), (j = u)),
          x !== j)
        ) {
          if (
            ((k = Ju),
            (S = "onMouseLeave"),
            (p = "onMouseEnter"),
            (f = "mouse"),
            (e === "pointerout" || e === "pointerover") &&
              ((k = ed),
              (S = "onPointerLeave"),
              (p = "onPointerEnter"),
              (f = "pointer")),
            (C = x == null ? m : qi(x)),
            (g = j == null ? m : qi(j)),
            (m = new k(S, f + "leave", x, n, h)),
            (m.target = C),
            (m.relatedTarget = g),
            (S = null),
            li(h) === u &&
              ((k = new k(p, f + "enter", j, n, h)),
              (k.target = g),
              (k.relatedTarget = C),
              (S = k)),
            (C = S),
            x && j)
          )
            t: {
              for (k = x, p = j, f = 0, g = k; g; g = Bi(g)) f++;
              for (g = 0, S = p; S; S = Bi(S)) g++;
              for (; 0 < f - g; ) (k = Bi(k)), f--;
              for (; 0 < g - f; ) (p = Bi(p)), g--;
              for (; f--; ) {
                if (k === p || (p !== null && k === p.alternate)) break t;
                (k = Bi(k)), (p = Bi(p));
              }
              k = null;
            }
          else k = null;
          x !== null && dd(d, m, x, k, !1),
            j !== null && C !== null && dd(d, C, j, k, !0);
        }
      }
      e: {
        if (
          ((m = u ? qi(u) : window),
          (x = m.nodeName && m.nodeName.toLowerCase()),
          x === "select" || (x === "input" && m.type === "file"))
        )
          var E = Ux;
        else if (id(m))
          if (Bp) E = Xx;
          else {
            E = Gx;
            var T = Hx;
          }
        else
          (x = m.nodeName) &&
            x.toLowerCase() === "input" &&
            (m.type === "checkbox" || m.type === "radio") &&
            (E = qx);
        if (E && (E = E(e, u))) {
          Op(d, E, n, h);
          break e;
        }
        T && T(e, m, u),
          e === "focusout" &&
            (T = m._wrapperState) &&
            T.controlled &&
            m.type === "number" &&
            Cl(m, "number", m.value);
      }
      switch (((T = u ? qi(u) : window), e)) {
        case "focusin":
          (id(T) || T.contentEditable === "true") &&
            ((Hi = T), (Ol = u), (Qr = null));
          break;
        case "focusout":
          Qr = Ol = Hi = null;
          break;
        case "mousedown":
          Bl = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          (Bl = !1), ld(d, n, h);
          break;
        case "selectionchange":
          if (Kx) break;
        case "keydown":
        case "keyup":
          ld(d, n, h);
      }
      var N;
      if (Vc)
        e: {
          switch (e) {
            case "compositionstart":
              var I = "onCompositionStart";
              break e;
            case "compositionend":
              I = "onCompositionEnd";
              break e;
            case "compositionupdate":
              I = "onCompositionUpdate";
              break e;
          }
          I = void 0;
        }
      else
        Ui
          ? Mp(e, n) && (I = "onCompositionEnd")
          : e === "keydown" && n.keyCode === 229 && (I = "onCompositionStart");
      I &&
        (Lp &&
          n.locale !== "ko" &&
          (Ui || I !== "onCompositionStart"
            ? I === "onCompositionEnd" && Ui && (N = zp())
            : (($n = h),
              ($c = "value" in $n ? $n.value : $n.textContent),
              (Ui = !0))),
        (T = Ts(u, I)),
        0 < T.length &&
          ((I = new Zu(I, e, null, n, h)),
          d.push({ event: I, listeners: T }),
          N ? (I.data = N) : ((N = Dp(n)), N !== null && (I.data = N)))),
        (N = $x ? _x(e, n) : Fx(e, n)) &&
          ((u = Ts(u, "onBeforeInput")),
          0 < u.length &&
            ((h = new Zu("onBeforeInput", "beforeinput", null, n, h)),
            d.push({ event: h, listeners: u }),
            (h.data = N)));
    }
    Xp(d, t);
  });
}
function uo(e, t, n) {
  return { instance: e, listener: t, currentTarget: n };
}
function Ts(e, t) {
  for (var n = t + "Capture", r = []; e !== null; ) {
    var o = e,
      s = o.stateNode;
    o.tag === 5 &&
      s !== null &&
      ((o = s),
      (s = io(e, n)),
      s != null && r.unshift(uo(e, s, o)),
      (s = io(e, t)),
      s != null && r.push(uo(e, s, o))),
      (e = e.return);
  }
  return r;
}
function Bi(e) {
  if (e === null) return null;
  do e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function dd(e, t, n, r, o) {
  for (var s = t._reactName, a = []; n !== null && n !== r; ) {
    var l = n,
      c = l.alternate,
      u = l.stateNode;
    if (c !== null && c === r) break;
    l.tag === 5 &&
      u !== null &&
      ((l = u),
      o
        ? ((c = io(n, s)), c != null && a.unshift(uo(n, c, l)))
        : o || ((c = io(n, s)), c != null && a.push(uo(n, c, l)))),
      (n = n.return);
  }
  a.length !== 0 && e.push({ event: t, listeners: a });
}
var ty = /\r\n?/g,
  ny = /\u0000|\uFFFD/g;
function hd(e) {
  return (typeof e == "string" ? e : "" + e)
    .replace(
      ty,
      `
`
    )
    .replace(ny, "");
}
function Ho(e, t, n) {
  if (((t = hd(t)), hd(e) !== t && n)) throw Error(R(425));
}
function Ps() {}
var $l = null,
  _l = null;
function Fl(e, t) {
  return (
    e === "textarea" ||
    e === "noscript" ||
    typeof t.children == "string" ||
    typeof t.children == "number" ||
    (typeof t.dangerouslySetInnerHTML == "object" &&
      t.dangerouslySetInnerHTML !== null &&
      t.dangerouslySetInnerHTML.__html != null)
  );
}
var Vl = typeof setTimeout == "function" ? setTimeout : void 0,
  iy = typeof clearTimeout == "function" ? clearTimeout : void 0,
  pd = typeof Promise == "function" ? Promise : void 0,
  ry =
    typeof queueMicrotask == "function"
      ? queueMicrotask
      : typeof pd < "u"
      ? function (e) {
          return pd.resolve(null).then(e).catch(oy);
        }
      : Vl;
function oy(e) {
  setTimeout(function () {
    throw e;
  });
}
function Qa(e, t) {
  var n = t,
    r = 0;
  do {
    var o = n.nextSibling;
    if ((e.removeChild(n), o && o.nodeType === 8))
      if (((n = o.data), n === "/$")) {
        if (r === 0) {
          e.removeChild(o), so(t);
          return;
        }
        r--;
      } else (n !== "$" && n !== "$?" && n !== "$!") || r++;
    n = o;
  } while (n);
  so(t);
}
function Hn(e) {
  for (; e != null; e = e.nextSibling) {
    var t = e.nodeType;
    if (t === 1 || t === 3) break;
    if (t === 8) {
      if (((t = e.data), t === "$" || t === "$!" || t === "$?")) break;
      if (t === "/$") return null;
    }
  }
  return e;
}
function fd(e) {
  e = e.previousSibling;
  for (var t = 0; e; ) {
    if (e.nodeType === 8) {
      var n = e.data;
      if (n === "$" || n === "$!" || n === "$?") {
        if (t === 0) return e;
        t--;
      } else n === "/$" && t++;
    }
    e = e.previousSibling;
  }
  return null;
}
var Sr = Math.random().toString(36).slice(2),
  ln = "__reactFiber$" + Sr,
  ho = "__reactProps$" + Sr,
  Sn = "__reactContainer$" + Sr,
  Wl = "__reactEvents$" + Sr,
  sy = "__reactListeners$" + Sr,
  ay = "__reactHandles$" + Sr;
function li(e) {
  var t = e[ln];
  if (t) return t;
  for (var n = e.parentNode; n; ) {
    if ((t = n[Sn] || n[ln])) {
      if (
        ((n = t.alternate),
        t.child !== null || (n !== null && n.child !== null))
      )
        for (e = fd(e); e !== null; ) {
          if ((n = e[ln])) return n;
          e = fd(e);
        }
      return t;
    }
    (e = n), (n = e.parentNode);
  }
  return null;
}
function To(e) {
  return (
    (e = e[ln] || e[Sn]),
    !e || (e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3) ? null : e
  );
}
function qi(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(R(33));
}
function sa(e) {
  return e[ho] || null;
}
var Ul = [],
  Xi = -1;
function ii(e) {
  return { current: e };
}
function oe(e) {
  0 > Xi || ((e.current = Ul[Xi]), (Ul[Xi] = null), Xi--);
}
function ne(e, t) {
  Xi++, (Ul[Xi] = e.current), (e.current = t);
}
var Jn = {},
  Le = ii(Jn),
  Ue = ii(!1),
  xi = Jn;
function cr(e, t) {
  var n = e.type.contextTypes;
  if (!n) return Jn;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t)
    return r.__reactInternalMemoizedMaskedChildContext;
  var o = {},
    s;
  for (s in n) o[s] = t[s];
  return (
    r &&
      ((e = e.stateNode),
      (e.__reactInternalMemoizedUnmaskedChildContext = t),
      (e.__reactInternalMemoizedMaskedChildContext = o)),
    o
  );
}
function He(e) {
  return (e = e.childContextTypes), e != null;
}
function As() {
  oe(Ue), oe(Le);
}
function md(e, t, n) {
  if (Le.current !== Jn) throw Error(R(168));
  ne(Le, t), ne(Ue, n);
}
function Yp(e, t, n) {
  var r = e.stateNode;
  if (((t = t.childContextTypes), typeof r.getChildContext != "function"))
    return n;
  r = r.getChildContext();
  for (var o in r) if (!(o in t)) throw Error(R(108, Hg(e) || "Unknown", o));
  return ce({}, n, r);
}
function Rs(e) {
  return (
    (e =
      ((e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext) || Jn),
    (xi = Le.current),
    ne(Le, e),
    ne(Ue, Ue.current),
    !0
  );
}
function gd(e, t, n) {
  var r = e.stateNode;
  if (!r) throw Error(R(169));
  n
    ? ((e = Yp(e, t, xi)),
      (r.__reactInternalMemoizedMergedChildContext = e),
      oe(Ue),
      oe(Le),
      ne(Le, e))
    : oe(Ue),
    ne(Ue, n);
}
var yn = null,
  aa = !1,
  Ya = !1;
function Kp(e) {
  yn === null ? (yn = [e]) : yn.push(e);
}
function ly(e) {
  (aa = !0), Kp(e);
}
function ri() {
  if (!Ya && yn !== null) {
    Ya = !0;
    var e = 0,
      t = J;
    try {
      var n = yn;
      for (J = 1; e < n.length; e++) {
        var r = n[e];
        do r = r(!0);
        while (r !== null);
      }
      (yn = null), (aa = !1);
    } catch (o) {
      throw (yn !== null && (yn = yn.slice(e + 1)), bp(Mc, ri), o);
    } finally {
      (J = t), (Ya = !1);
    }
  }
  return null;
}
var Qi = [],
  Yi = 0,
  Is = null,
  zs = 0,
  rt = [],
  ot = 0,
  yi = null,
  vn = 1,
  wn = "";
function si(e, t) {
  (Qi[Yi++] = zs), (Qi[Yi++] = Is), (Is = e), (zs = t);
}
function Jp(e, t, n) {
  (rt[ot++] = vn), (rt[ot++] = wn), (rt[ot++] = yi), (yi = e);
  var r = vn;
  e = wn;
  var o = 32 - wt(r) - 1;
  (r &= ~(1 << o)), (n += 1);
  var s = 32 - wt(t) + o;
  if (30 < s) {
    var a = o - (o % 5);
    (s = (r & ((1 << a) - 1)).toString(32)),
      (r >>= a),
      (o -= a),
      (vn = (1 << (32 - wt(t) + o)) | (n << o) | r),
      (wn = s + e);
  } else (vn = (1 << s) | (n << o) | r), (wn = e);
}
function Uc(e) {
  e.return !== null && (si(e, 1), Jp(e, 1, 0));
}
function Hc(e) {
  for (; e === Is; )
    (Is = Qi[--Yi]), (Qi[Yi] = null), (zs = Qi[--Yi]), (Qi[Yi] = null);
  for (; e === yi; )
    (yi = rt[--ot]),
      (rt[ot] = null),
      (wn = rt[--ot]),
      (rt[ot] = null),
      (vn = rt[--ot]),
      (rt[ot] = null);
}
var Ke = null,
  Ye = null,
  se = !1,
  yt = null;
function Zp(e, t) {
  var n = st(5, null, null, 0);
  (n.elementType = "DELETED"),
    (n.stateNode = t),
    (n.return = e),
    (t = e.deletions),
    t === null ? ((e.deletions = [n]), (e.flags |= 16)) : t.push(n);
}
function xd(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return (
        (t =
          t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase()
            ? null
            : t),
        t !== null
          ? ((e.stateNode = t), (Ke = e), (Ye = Hn(t.firstChild)), !0)
          : !1
      );
    case 6:
      return (
        (t = e.pendingProps === "" || t.nodeType !== 3 ? null : t),
        t !== null ? ((e.stateNode = t), (Ke = e), (Ye = null), !0) : !1
      );
    case 13:
      return (
        (t = t.nodeType !== 8 ? null : t),
        t !== null
          ? ((n = yi !== null ? { id: vn, overflow: wn } : null),
            (e.memoizedState = {
              dehydrated: t,
              treeContext: n,
              retryLane: 1073741824,
            }),
            (n = st(18, null, null, 0)),
            (n.stateNode = t),
            (n.return = e),
            (e.child = n),
            (Ke = e),
            (Ye = null),
            !0)
          : !1
      );
    default:
      return !1;
  }
}
function Hl(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function Gl(e) {
  if (se) {
    var t = Ye;
    if (t) {
      var n = t;
      if (!xd(e, t)) {
        if (Hl(e)) throw Error(R(418));
        t = Hn(n.nextSibling);
        var r = Ke;
        t && xd(e, t)
          ? Zp(r, n)
          : ((e.flags = (e.flags & -4097) | 2), (se = !1), (Ke = e));
      }
    } else {
      if (Hl(e)) throw Error(R(418));
      (e.flags = (e.flags & -4097) | 2), (se = !1), (Ke = e);
    }
  }
}
function yd(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; )
    e = e.return;
  Ke = e;
}
function Go(e) {
  if (e !== Ke) return !1;
  if (!se) return yd(e), (se = !0), !1;
  var t;
  if (
    ((t = e.tag !== 3) &&
      !(t = e.tag !== 5) &&
      ((t = e.type),
      (t = t !== "head" && t !== "body" && !Fl(e.type, e.memoizedProps))),
    t && (t = Ye))
  ) {
    if (Hl(e)) throw (ef(), Error(R(418)));
    for (; t; ) Zp(e, t), (t = Hn(t.nextSibling));
  }
  if ((yd(e), e.tag === 13)) {
    if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
      throw Error(R(317));
    e: {
      for (e = e.nextSibling, t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "/$") {
            if (t === 0) {
              Ye = Hn(e.nextSibling);
              break e;
            }
            t--;
          } else (n !== "$" && n !== "$!" && n !== "$?") || t++;
        }
        e = e.nextSibling;
      }
      Ye = null;
    }
  } else Ye = Ke ? Hn(e.stateNode.nextSibling) : null;
  return !0;
}
function ef() {
  for (var e = Ye; e; ) e = Hn(e.nextSibling);
}
function ur() {
  (Ye = Ke = null), (se = !1);
}
function Gc(e) {
  yt === null ? (yt = [e]) : yt.push(e);
}
var cy = Nn.ReactCurrentBatchConfig;
function Lr(e, t, n) {
  if (
    ((e = n.ref), e !== null && typeof e != "function" && typeof e != "object")
  ) {
    if (n._owner) {
      if (((n = n._owner), n)) {
        if (n.tag !== 1) throw Error(R(309));
        var r = n.stateNode;
      }
      if (!r) throw Error(R(147, e));
      var o = r,
        s = "" + e;
      return t !== null &&
        t.ref !== null &&
        typeof t.ref == "function" &&
        t.ref._stringRef === s
        ? t.ref
        : ((t = function (a) {
            var l = o.refs;
            a === null ? delete l[s] : (l[s] = a);
          }),
          (t._stringRef = s),
          t);
    }
    if (typeof e != "string") throw Error(R(284));
    if (!n._owner) throw Error(R(290, e));
  }
  return e;
}
function qo(e, t) {
  throw (
    ((e = Object.prototype.toString.call(t)),
    Error(
      R(
        31,
        e === "[object Object]"
          ? "object with keys {" + Object.keys(t).join(", ") + "}"
          : e
      )
    ))
  );
}
function vd(e) {
  var t = e._init;
  return t(e._payload);
}
function tf(e) {
  function t(p, f) {
    if (e) {
      var g = p.deletions;
      g === null ? ((p.deletions = [f]), (p.flags |= 16)) : g.push(f);
    }
  }
  function n(p, f) {
    if (!e) return null;
    for (; f !== null; ) t(p, f), (f = f.sibling);
    return null;
  }
  function r(p, f) {
    for (p = new Map(); f !== null; )
      f.key !== null ? p.set(f.key, f) : p.set(f.index, f), (f = f.sibling);
    return p;
  }
  function o(p, f) {
    return (p = Qn(p, f)), (p.index = 0), (p.sibling = null), p;
  }
  function s(p, f, g) {
    return (
      (p.index = g),
      e
        ? ((g = p.alternate),
          g !== null
            ? ((g = g.index), g < f ? ((p.flags |= 2), f) : g)
            : ((p.flags |= 2), f))
        : ((p.flags |= 1048576), f)
    );
  }
  function a(p) {
    return e && p.alternate === null && (p.flags |= 2), p;
  }
  function l(p, f, g, S) {
    return f === null || f.tag !== 6
      ? ((f = il(g, p.mode, S)), (f.return = p), f)
      : ((f = o(f, g)), (f.return = p), f);
  }
  function c(p, f, g, S) {
    var E = g.type;
    return E === Wi
      ? h(p, f, g.props.children, S, g.key)
      : f !== null &&
        (f.elementType === E ||
          (typeof E == "object" &&
            E !== null &&
            E.$$typeof === Mn &&
            vd(E) === f.type))
      ? ((S = o(f, g.props)), (S.ref = Lr(p, f, g)), (S.return = p), S)
      : ((S = fs(g.type, g.key, g.props, null, p.mode, S)),
        (S.ref = Lr(p, f, g)),
        (S.return = p),
        S);
  }
  function u(p, f, g, S) {
    return f === null ||
      f.tag !== 4 ||
      f.stateNode.containerInfo !== g.containerInfo ||
      f.stateNode.implementation !== g.implementation
      ? ((f = rl(g, p.mode, S)), (f.return = p), f)
      : ((f = o(f, g.children || [])), (f.return = p), f);
  }
  function h(p, f, g, S, E) {
    return f === null || f.tag !== 7
      ? ((f = pi(g, p.mode, S, E)), (f.return = p), f)
      : ((f = o(f, g)), (f.return = p), f);
  }
  function d(p, f, g) {
    if ((typeof f == "string" && f !== "") || typeof f == "number")
      return (f = il("" + f, p.mode, g)), (f.return = p), f;
    if (typeof f == "object" && f !== null) {
      switch (f.$$typeof) {
        case Do:
          return (
            (g = fs(f.type, f.key, f.props, null, p.mode, g)),
            (g.ref = Lr(p, null, f)),
            (g.return = p),
            g
          );
        case Vi:
          return (f = rl(f, p.mode, g)), (f.return = p), f;
        case Mn:
          var S = f._init;
          return d(p, S(f._payload), g);
      }
      if (Fr(f) || Pr(f))
        return (f = pi(f, p.mode, g, null)), (f.return = p), f;
      qo(p, f);
    }
    return null;
  }
  function m(p, f, g, S) {
    var E = f !== null ? f.key : null;
    if ((typeof g == "string" && g !== "") || typeof g == "number")
      return E !== null ? null : l(p, f, "" + g, S);
    if (typeof g == "object" && g !== null) {
      switch (g.$$typeof) {
        case Do:
          return g.key === E ? c(p, f, g, S) : null;
        case Vi:
          return g.key === E ? u(p, f, g, S) : null;
        case Mn:
          return (E = g._init), m(p, f, E(g._payload), S);
      }
      if (Fr(g) || Pr(g)) return E !== null ? null : h(p, f, g, S, null);
      qo(p, g);
    }
    return null;
  }
  function x(p, f, g, S, E) {
    if ((typeof S == "string" && S !== "") || typeof S == "number")
      return (p = p.get(g) || null), l(f, p, "" + S, E);
    if (typeof S == "object" && S !== null) {
      switch (S.$$typeof) {
        case Do:
          return (p = p.get(S.key === null ? g : S.key) || null), c(f, p, S, E);
        case Vi:
          return (p = p.get(S.key === null ? g : S.key) || null), u(f, p, S, E);
        case Mn:
          var T = S._init;
          return x(p, f, g, T(S._payload), E);
      }
      if (Fr(S) || Pr(S)) return (p = p.get(g) || null), h(f, p, S, E, null);
      qo(f, S);
    }
    return null;
  }
  function j(p, f, g, S) {
    for (
      var E = null, T = null, N = f, I = (f = 0), F = null;
      N !== null && I < g.length;
      I++
    ) {
      N.index > I ? ((F = N), (N = null)) : (F = N.sibling);
      var $ = m(p, N, g[I], S);
      if ($ === null) {
        N === null && (N = F);
        break;
      }
      e && N && $.alternate === null && t(p, N),
        (f = s($, f, I)),
        T === null ? (E = $) : (T.sibling = $),
        (T = $),
        (N = F);
    }
    if (I === g.length) return n(p, N), se && si(p, I), E;
    if (N === null) {
      for (; I < g.length; I++)
        (N = d(p, g[I], S)),
          N !== null &&
            ((f = s(N, f, I)), T === null ? (E = N) : (T.sibling = N), (T = N));
      return se && si(p, I), E;
    }
    for (N = r(p, N); I < g.length; I++)
      (F = x(N, p, I, g[I], S)),
        F !== null &&
          (e && F.alternate !== null && N.delete(F.key === null ? I : F.key),
          (f = s(F, f, I)),
          T === null ? (E = F) : (T.sibling = F),
          (T = F));
    return (
      e &&
        N.forEach(function (z) {
          return t(p, z);
        }),
      se && si(p, I),
      E
    );
  }
  function k(p, f, g, S) {
    var E = Pr(g);
    if (typeof E != "function") throw Error(R(150));
    if (((g = E.call(g)), g == null)) throw Error(R(151));
    for (
      var T = (E = null), N = f, I = (f = 0), F = null, $ = g.next();
      N !== null && !$.done;
      I++, $ = g.next()
    ) {
      N.index > I ? ((F = N), (N = null)) : (F = N.sibling);
      var z = m(p, N, $.value, S);
      if (z === null) {
        N === null && (N = F);
        break;
      }
      e && N && z.alternate === null && t(p, N),
        (f = s(z, f, I)),
        T === null ? (E = z) : (T.sibling = z),
        (T = z),
        (N = F);
    }
    if ($.done) return n(p, N), se && si(p, I), E;
    if (N === null) {
      for (; !$.done; I++, $ = g.next())
        ($ = d(p, $.value, S)),
          $ !== null &&
            ((f = s($, f, I)), T === null ? (E = $) : (T.sibling = $), (T = $));
      return se && si(p, I), E;
    }
    for (N = r(p, N); !$.done; I++, $ = g.next())
      ($ = x(N, p, I, $.value, S)),
        $ !== null &&
          (e && $.alternate !== null && N.delete($.key === null ? I : $.key),
          (f = s($, f, I)),
          T === null ? (E = $) : (T.sibling = $),
          (T = $));
    return (
      e &&
        N.forEach(function (M) {
          return t(p, M);
        }),
      se && si(p, I),
      E
    );
  }
  function C(p, f, g, S) {
    if (
      (typeof g == "object" &&
        g !== null &&
        g.type === Wi &&
        g.key === null &&
        (g = g.props.children),
      typeof g == "object" && g !== null)
    ) {
      switch (g.$$typeof) {
        case Do:
          e: {
            for (var E = g.key, T = f; T !== null; ) {
              if (T.key === E) {
                if (((E = g.type), E === Wi)) {
                  if (T.tag === 7) {
                    n(p, T.sibling),
                      (f = o(T, g.props.children)),
                      (f.return = p),
                      (p = f);
                    break e;
                  }
                } else if (
                  T.elementType === E ||
                  (typeof E == "object" &&
                    E !== null &&
                    E.$$typeof === Mn &&
                    vd(E) === T.type)
                ) {
                  n(p, T.sibling),
                    (f = o(T, g.props)),
                    (f.ref = Lr(p, T, g)),
                    (f.return = p),
                    (p = f);
                  break e;
                }
                n(p, T);
                break;
              } else t(p, T);
              T = T.sibling;
            }
            g.type === Wi
              ? ((f = pi(g.props.children, p.mode, S, g.key)),
                (f.return = p),
                (p = f))
              : ((S = fs(g.type, g.key, g.props, null, p.mode, S)),
                (S.ref = Lr(p, f, g)),
                (S.return = p),
                (p = S));
          }
          return a(p);
        case Vi:
          e: {
            for (T = g.key; f !== null; ) {
              if (f.key === T)
                if (
                  f.tag === 4 &&
                  f.stateNode.containerInfo === g.containerInfo &&
                  f.stateNode.implementation === g.implementation
                ) {
                  n(p, f.sibling),
                    (f = o(f, g.children || [])),
                    (f.return = p),
                    (p = f);
                  break e;
                } else {
                  n(p, f);
                  break;
                }
              else t(p, f);
              f = f.sibling;
            }
            (f = rl(g, p.mode, S)), (f.return = p), (p = f);
          }
          return a(p);
        case Mn:
          return (T = g._init), C(p, f, T(g._payload), S);
      }
      if (Fr(g)) return j(p, f, g, S);
      if (Pr(g)) return k(p, f, g, S);
      qo(p, g);
    }
    return (typeof g == "string" && g !== "") || typeof g == "number"
      ? ((g = "" + g),
        f !== null && f.tag === 6
          ? (n(p, f.sibling), (f = o(f, g)), (f.return = p), (p = f))
          : (n(p, f), (f = il(g, p.mode, S)), (f.return = p), (p = f)),
        a(p))
      : n(p, f);
  }
  return C;
}
var dr = tf(!0),
  nf = tf(!1),
  Ls = ii(null),
  Ms = null,
  Ki = null,
  qc = null;
function Xc() {
  qc = Ki = Ms = null;
}
function Qc(e) {
  var t = Ls.current;
  oe(Ls), (e._currentValue = t);
}
function ql(e, t, n) {
  for (; e !== null; ) {
    var r = e.alternate;
    if (
      ((e.childLanes & t) !== t
        ? ((e.childLanes |= t), r !== null && (r.childLanes |= t))
        : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t),
      e === n)
    )
      break;
    e = e.return;
  }
}
function or(e, t) {
  (Ms = e),
    (qc = Ki = null),
    (e = e.dependencies),
    e !== null &&
      e.firstContext !== null &&
      (e.lanes & t && (Ve = !0), (e.firstContext = null));
}
function lt(e) {
  var t = e._currentValue;
  if (qc !== e)
    if (((e = { context: e, memoizedValue: t, next: null }), Ki === null)) {
      if (Ms === null) throw Error(R(308));
      (Ki = e), (Ms.dependencies = { lanes: 0, firstContext: e });
    } else Ki = Ki.next = e;
  return t;
}
var ci = null;
function Yc(e) {
  ci === null ? (ci = [e]) : ci.push(e);
}
function rf(e, t, n, r) {
  var o = t.interleaved;
  return (
    o === null ? ((n.next = n), Yc(t)) : ((n.next = o.next), (o.next = n)),
    (t.interleaved = n),
    Cn(e, r)
  );
}
function Cn(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; )
    (e.childLanes |= t),
      (n = e.alternate),
      n !== null && (n.childLanes |= t),
      (n = e),
      (e = e.return);
  return n.tag === 3 ? n.stateNode : null;
}
var Dn = !1;
function Kc(e) {
  e.updateQueue = {
    baseState: e.memoizedState,
    firstBaseUpdate: null,
    lastBaseUpdate: null,
    shared: { pending: null, interleaved: null, lanes: 0 },
    effects: null,
  };
}
function of(e, t) {
  (e = e.updateQueue),
    t.updateQueue === e &&
      (t.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        effects: e.effects,
      });
}
function jn(e, t) {
  return {
    eventTime: e,
    lane: t,
    tag: 0,
    payload: null,
    callback: null,
    next: null,
  };
}
function Gn(e, t, n) {
  var r = e.updateQueue;
  if (r === null) return null;
  if (((r = r.shared), X & 2)) {
    var o = r.pending;
    return (
      o === null ? (t.next = t) : ((t.next = o.next), (o.next = t)),
      (r.pending = t),
      Cn(e, n)
    );
  }
  return (
    (o = r.interleaved),
    o === null ? ((t.next = t), Yc(r)) : ((t.next = o.next), (o.next = t)),
    (r.interleaved = t),
    Cn(e, n)
  );
}
function ls(e, t, n) {
  if (
    ((t = t.updateQueue), t !== null && ((t = t.shared), (n & 4194240) !== 0))
  ) {
    var r = t.lanes;
    (r &= e.pendingLanes), (n |= r), (t.lanes = n), Dc(e, n);
  }
}
function wd(e, t) {
  var n = e.updateQueue,
    r = e.alternate;
  if (r !== null && ((r = r.updateQueue), n === r)) {
    var o = null,
      s = null;
    if (((n = n.firstBaseUpdate), n !== null)) {
      do {
        var a = {
          eventTime: n.eventTime,
          lane: n.lane,
          tag: n.tag,
          payload: n.payload,
          callback: n.callback,
          next: null,
        };
        s === null ? (o = s = a) : (s = s.next = a), (n = n.next);
      } while (n !== null);
      s === null ? (o = s = t) : (s = s.next = t);
    } else o = s = t;
    (n = {
      baseState: r.baseState,
      firstBaseUpdate: o,
      lastBaseUpdate: s,
      shared: r.shared,
      effects: r.effects,
    }),
      (e.updateQueue = n);
    return;
  }
  (e = n.lastBaseUpdate),
    e === null ? (n.firstBaseUpdate = t) : (e.next = t),
    (n.lastBaseUpdate = t);
}
function Ds(e, t, n, r) {
  var o = e.updateQueue;
  Dn = !1;
  var s = o.firstBaseUpdate,
    a = o.lastBaseUpdate,
    l = o.shared.pending;
  if (l !== null) {
    o.shared.pending = null;
    var c = l,
      u = c.next;
    (c.next = null), a === null ? (s = u) : (a.next = u), (a = c);
    var h = e.alternate;
    h !== null &&
      ((h = h.updateQueue),
      (l = h.lastBaseUpdate),
      l !== a &&
        (l === null ? (h.firstBaseUpdate = u) : (l.next = u),
        (h.lastBaseUpdate = c)));
  }
  if (s !== null) {
    var d = o.baseState;
    (a = 0), (h = u = c = null), (l = s);
    do {
      var m = l.lane,
        x = l.eventTime;
      if ((r & m) === m) {
        h !== null &&
          (h = h.next =
            {
              eventTime: x,
              lane: 0,
              tag: l.tag,
              payload: l.payload,
              callback: l.callback,
              next: null,
            });
        e: {
          var j = e,
            k = l;
          switch (((m = t), (x = n), k.tag)) {
            case 1:
              if (((j = k.payload), typeof j == "function")) {
                d = j.call(x, d, m);
                break e;
              }
              d = j;
              break e;
            case 3:
              j.flags = (j.flags & -65537) | 128;
            case 0:
              if (
                ((j = k.payload),
                (m = typeof j == "function" ? j.call(x, d, m) : j),
                m == null)
              )
                break e;
              d = ce({}, d, m);
              break e;
            case 2:
              Dn = !0;
          }
        }
        l.callback !== null &&
          l.lane !== 0 &&
          ((e.flags |= 64),
          (m = o.effects),
          m === null ? (o.effects = [l]) : m.push(l));
      } else
        (x = {
          eventTime: x,
          lane: m,
          tag: l.tag,
          payload: l.payload,
          callback: l.callback,
          next: null,
        }),
          h === null ? ((u = h = x), (c = d)) : (h = h.next = x),
          (a |= m);
      if (((l = l.next), l === null)) {
        if (((l = o.shared.pending), l === null)) break;
        (m = l),
          (l = m.next),
          (m.next = null),
          (o.lastBaseUpdate = m),
          (o.shared.pending = null);
      }
    } while (1);
    if (
      (h === null && (c = d),
      (o.baseState = c),
      (o.firstBaseUpdate = u),
      (o.lastBaseUpdate = h),
      (t = o.shared.interleaved),
      t !== null)
    ) {
      o = t;
      do (a |= o.lane), (o = o.next);
      while (o !== t);
    } else s === null && (o.shared.lanes = 0);
    (wi |= a), (e.lanes = a), (e.memoizedState = d);
  }
}
function jd(e, t, n) {
  if (((e = t.effects), (t.effects = null), e !== null))
    for (t = 0; t < e.length; t++) {
      var r = e[t],
        o = r.callback;
      if (o !== null) {
        if (((r.callback = null), (r = n), typeof o != "function"))
          throw Error(R(191, o));
        o.call(r);
      }
    }
}
var Po = {},
  un = ii(Po),
  po = ii(Po),
  fo = ii(Po);
function ui(e) {
  if (e === Po) throw Error(R(174));
  return e;
}
function Jc(e, t) {
  switch ((ne(fo, t), ne(po, e), ne(un, Po), (e = t.nodeType), e)) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : Nl(null, "");
      break;
    default:
      (e = e === 8 ? t.parentNode : t),
        (t = e.namespaceURI || null),
        (e = e.tagName),
        (t = Nl(t, e));
  }
  oe(un), ne(un, t);
}
function hr() {
  oe(un), oe(po), oe(fo);
}
function sf(e) {
  ui(fo.current);
  var t = ui(un.current),
    n = Nl(t, e.type);
  t !== n && (ne(po, e), ne(un, n));
}
function Zc(e) {
  po.current === e && (oe(un), oe(po));
}
var ae = ii(0);
function Os(e) {
  for (var t = e; t !== null; ) {
    if (t.tag === 13) {
      var n = t.memoizedState;
      if (
        n !== null &&
        ((n = n.dehydrated), n === null || n.data === "$?" || n.data === "$!")
      )
        return t;
    } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
      if (t.flags & 128) return t;
    } else if (t.child !== null) {
      (t.child.return = t), (t = t.child);
      continue;
    }
    if (t === e) break;
    for (; t.sibling === null; ) {
      if (t.return === null || t.return === e) return null;
      t = t.return;
    }
    (t.sibling.return = t.return), (t = t.sibling);
  }
  return null;
}
var Ka = [];
function eu() {
  for (var e = 0; e < Ka.length; e++)
    Ka[e]._workInProgressVersionPrimary = null;
  Ka.length = 0;
}
var cs = Nn.ReactCurrentDispatcher,
  Ja = Nn.ReactCurrentBatchConfig,
  vi = 0,
  le = null,
  ye = null,
  Se = null,
  Bs = !1,
  Yr = !1,
  mo = 0,
  uy = 0;
function Re() {
  throw Error(R(321));
}
function tu(e, t) {
  if (t === null) return !1;
  for (var n = 0; n < t.length && n < e.length; n++)
    if (!kt(e[n], t[n])) return !1;
  return !0;
}
function nu(e, t, n, r, o, s) {
  if (
    ((vi = s),
    (le = t),
    (t.memoizedState = null),
    (t.updateQueue = null),
    (t.lanes = 0),
    (cs.current = e === null || e.memoizedState === null ? fy : my),
    (e = n(r, o)),
    Yr)
  ) {
    s = 0;
    do {
      if (((Yr = !1), (mo = 0), 25 <= s)) throw Error(R(301));
      (s += 1),
        (Se = ye = null),
        (t.updateQueue = null),
        (cs.current = gy),
        (e = n(r, o));
    } while (Yr);
  }
  if (
    ((cs.current = $s),
    (t = ye !== null && ye.next !== null),
    (vi = 0),
    (Se = ye = le = null),
    (Bs = !1),
    t)
  )
    throw Error(R(300));
  return e;
}
function iu() {
  var e = mo !== 0;
  return (mo = 0), e;
}
function sn() {
  var e = {
    memoizedState: null,
    baseState: null,
    baseQueue: null,
    queue: null,
    next: null,
  };
  return Se === null ? (le.memoizedState = Se = e) : (Se = Se.next = e), Se;
}
function ct() {
  if (ye === null) {
    var e = le.alternate;
    e = e !== null ? e.memoizedState : null;
  } else e = ye.next;
  var t = Se === null ? le.memoizedState : Se.next;
  if (t !== null) (Se = t), (ye = e);
  else {
    if (e === null) throw Error(R(310));
    (ye = e),
      (e = {
        memoizedState: ye.memoizedState,
        baseState: ye.baseState,
        baseQueue: ye.baseQueue,
        queue: ye.queue,
        next: null,
      }),
      Se === null ? (le.memoizedState = Se = e) : (Se = Se.next = e);
  }
  return Se;
}
function go(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function Za(e) {
  var t = ct(),
    n = t.queue;
  if (n === null) throw Error(R(311));
  n.lastRenderedReducer = e;
  var r = ye,
    o = r.baseQueue,
    s = n.pending;
  if (s !== null) {
    if (o !== null) {
      var a = o.next;
      (o.next = s.next), (s.next = a);
    }
    (r.baseQueue = o = s), (n.pending = null);
  }
  if (o !== null) {
    (s = o.next), (r = r.baseState);
    var l = (a = null),
      c = null,
      u = s;
    do {
      var h = u.lane;
      if ((vi & h) === h)
        c !== null &&
          (c = c.next =
            {
              lane: 0,
              action: u.action,
              hasEagerState: u.hasEagerState,
              eagerState: u.eagerState,
              next: null,
            }),
          (r = u.hasEagerState ? u.eagerState : e(r, u.action));
      else {
        var d = {
          lane: h,
          action: u.action,
          hasEagerState: u.hasEagerState,
          eagerState: u.eagerState,
          next: null,
        };
        c === null ? ((l = c = d), (a = r)) : (c = c.next = d),
          (le.lanes |= h),
          (wi |= h);
      }
      u = u.next;
    } while (u !== null && u !== s);
    c === null ? (a = r) : (c.next = l),
      kt(r, t.memoizedState) || (Ve = !0),
      (t.memoizedState = r),
      (t.baseState = a),
      (t.baseQueue = c),
      (n.lastRenderedState = r);
  }
  if (((e = n.interleaved), e !== null)) {
    o = e;
    do (s = o.lane), (le.lanes |= s), (wi |= s), (o = o.next);
    while (o !== e);
  } else o === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch];
}
function el(e) {
  var t = ct(),
    n = t.queue;
  if (n === null) throw Error(R(311));
  n.lastRenderedReducer = e;
  var r = n.dispatch,
    o = n.pending,
    s = t.memoizedState;
  if (o !== null) {
    n.pending = null;
    var a = (o = o.next);
    do (s = e(s, a.action)), (a = a.next);
    while (a !== o);
    kt(s, t.memoizedState) || (Ve = !0),
      (t.memoizedState = s),
      t.baseQueue === null && (t.baseState = s),
      (n.lastRenderedState = s);
  }
  return [s, r];
}
function af() {}
function lf(e, t) {
  var n = le,
    r = ct(),
    o = t(),
    s = !kt(r.memoizedState, o);
  if (
    (s && ((r.memoizedState = o), (Ve = !0)),
    (r = r.queue),
    ru(df.bind(null, n, r, e), [e]),
    r.getSnapshot !== t || s || (Se !== null && Se.memoizedState.tag & 1))
  ) {
    if (
      ((n.flags |= 2048),
      xo(9, uf.bind(null, n, r, o, t), void 0, null),
      Ee === null)
    )
      throw Error(R(349));
    vi & 30 || cf(n, t, o);
  }
  return o;
}
function cf(e, t, n) {
  (e.flags |= 16384),
    (e = { getSnapshot: t, value: n }),
    (t = le.updateQueue),
    t === null
      ? ((t = { lastEffect: null, stores: null }),
        (le.updateQueue = t),
        (t.stores = [e]))
      : ((n = t.stores), n === null ? (t.stores = [e]) : n.push(e));
}
function uf(e, t, n, r) {
  (t.value = n), (t.getSnapshot = r), hf(t) && pf(e);
}
function df(e, t, n) {
  return n(function () {
    hf(t) && pf(e);
  });
}
function hf(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !kt(e, n);
  } catch {
    return !0;
  }
}
function pf(e) {
  var t = Cn(e, 1);
  t !== null && jt(t, e, 1, -1);
}
function bd(e) {
  var t = sn();
  return (
    typeof e == "function" && (e = e()),
    (t.memoizedState = t.baseState = e),
    (e = {
      pending: null,
      interleaved: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: go,
      lastRenderedState: e,
    }),
    (t.queue = e),
    (e = e.dispatch = py.bind(null, le, e)),
    [t.memoizedState, e]
  );
}
function xo(e, t, n, r) {
  return (
    (e = { tag: e, create: t, destroy: n, deps: r, next: null }),
    (t = le.updateQueue),
    t === null
      ? ((t = { lastEffect: null, stores: null }),
        (le.updateQueue = t),
        (t.lastEffect = e.next = e))
      : ((n = t.lastEffect),
        n === null
          ? (t.lastEffect = e.next = e)
          : ((r = n.next), (n.next = e), (e.next = r), (t.lastEffect = e))),
    e
  );
}
function ff() {
  return ct().memoizedState;
}
function us(e, t, n, r) {
  var o = sn();
  (le.flags |= e),
    (o.memoizedState = xo(1 | t, n, void 0, r === void 0 ? null : r));
}
function la(e, t, n, r) {
  var o = ct();
  r = r === void 0 ? null : r;
  var s = void 0;
  if (ye !== null) {
    var a = ye.memoizedState;
    if (((s = a.destroy), r !== null && tu(r, a.deps))) {
      o.memoizedState = xo(t, n, s, r);
      return;
    }
  }
  (le.flags |= e), (o.memoizedState = xo(1 | t, n, s, r));
}
function kd(e, t) {
  return us(8390656, 8, e, t);
}
function ru(e, t) {
  return la(2048, 8, e, t);
}
function mf(e, t) {
  return la(4, 2, e, t);
}
function gf(e, t) {
  return la(4, 4, e, t);
}
function xf(e, t) {
  if (typeof t == "function")
    return (
      (e = e()),
      t(e),
      function () {
        t(null);
      }
    );
  if (t != null)
    return (
      (e = e()),
      (t.current = e),
      function () {
        t.current = null;
      }
    );
}
function yf(e, t, n) {
  return (
    (n = n != null ? n.concat([e]) : null), la(4, 4, xf.bind(null, t, e), n)
  );
}
function ou() {}
function vf(e, t) {
  var n = ct();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && tu(t, r[1])
    ? r[0]
    : ((n.memoizedState = [e, t]), e);
}
function wf(e, t) {
  var n = ct();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && tu(t, r[1])
    ? r[0]
    : ((e = e()), (n.memoizedState = [e, t]), e);
}
function jf(e, t, n) {
  return vi & 21
    ? (kt(n, t) || ((n = Cp()), (le.lanes |= n), (wi |= n), (e.baseState = !0)),
      t)
    : (e.baseState && ((e.baseState = !1), (Ve = !0)), (e.memoizedState = n));
}
function dy(e, t) {
  var n = J;
  (J = n !== 0 && 4 > n ? n : 4), e(!0);
  var r = Ja.transition;
  Ja.transition = {};
  try {
    e(!1), t();
  } finally {
    (J = n), (Ja.transition = r);
  }
}
function bf() {
  return ct().memoizedState;
}
function hy(e, t, n) {
  var r = Xn(e);
  if (
    ((n = {
      lane: r,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
    kf(e))
  )
    Sf(t, n);
  else if (((n = rf(e, t, n, r)), n !== null)) {
    var o = Oe();
    jt(n, e, r, o), Cf(n, t, r);
  }
}
function py(e, t, n) {
  var r = Xn(e),
    o = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
  if (kf(e)) Sf(t, o);
  else {
    var s = e.alternate;
    if (
      e.lanes === 0 &&
      (s === null || s.lanes === 0) &&
      ((s = t.lastRenderedReducer), s !== null)
    )
      try {
        var a = t.lastRenderedState,
          l = s(a, n);
        if (((o.hasEagerState = !0), (o.eagerState = l), kt(l, a))) {
          var c = t.interleaved;
          c === null
            ? ((o.next = o), Yc(t))
            : ((o.next = c.next), (c.next = o)),
            (t.interleaved = o);
          return;
        }
      } catch {
      } finally {
      }
    (n = rf(e, t, o, r)),
      n !== null && ((o = Oe()), jt(n, e, r, o), Cf(n, t, r));
  }
}
function kf(e) {
  var t = e.alternate;
  return e === le || (t !== null && t === le);
}
function Sf(e, t) {
  Yr = Bs = !0;
  var n = e.pending;
  n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)),
    (e.pending = t);
}
function Cf(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    (r &= e.pendingLanes), (n |= r), (t.lanes = n), Dc(e, n);
  }
}
var $s = {
    readContext: lt,
    useCallback: Re,
    useContext: Re,
    useEffect: Re,
    useImperativeHandle: Re,
    useInsertionEffect: Re,
    useLayoutEffect: Re,
    useMemo: Re,
    useReducer: Re,
    useRef: Re,
    useState: Re,
    useDebugValue: Re,
    useDeferredValue: Re,
    useTransition: Re,
    useMutableSource: Re,
    useSyncExternalStore: Re,
    useId: Re,
    unstable_isNewReconciler: !1,
  },
  fy = {
    readContext: lt,
    useCallback: function (e, t) {
      return (sn().memoizedState = [e, t === void 0 ? null : t]), e;
    },
    useContext: lt,
    useEffect: kd,
    useImperativeHandle: function (e, t, n) {
      return (
        (n = n != null ? n.concat([e]) : null),
        us(4194308, 4, xf.bind(null, t, e), n)
      );
    },
    useLayoutEffect: function (e, t) {
      return us(4194308, 4, e, t);
    },
    useInsertionEffect: function (e, t) {
      return us(4, 2, e, t);
    },
    useMemo: function (e, t) {
      var n = sn();
      return (
        (t = t === void 0 ? null : t), (e = e()), (n.memoizedState = [e, t]), e
      );
    },
    useReducer: function (e, t, n) {
      var r = sn();
      return (
        (t = n !== void 0 ? n(t) : t),
        (r.memoizedState = r.baseState = t),
        (e = {
          pending: null,
          interleaved: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: e,
          lastRenderedState: t,
        }),
        (r.queue = e),
        (e = e.dispatch = hy.bind(null, le, e)),
        [r.memoizedState, e]
      );
    },
    useRef: function (e) {
      var t = sn();
      return (e = { current: e }), (t.memoizedState = e);
    },
    useState: bd,
    useDebugValue: ou,
    useDeferredValue: function (e) {
      return (sn().memoizedState = e);
    },
    useTransition: function () {
      var e = bd(!1),
        t = e[0];
      return (e = dy.bind(null, e[1])), (sn().memoizedState = e), [t, e];
    },
    useMutableSource: function () {},
    useSyncExternalStore: function (e, t, n) {
      var r = le,
        o = sn();
      if (se) {
        if (n === void 0) throw Error(R(407));
        n = n();
      } else {
        if (((n = t()), Ee === null)) throw Error(R(349));
        vi & 30 || cf(r, t, n);
      }
      o.memoizedState = n;
      var s = { value: n, getSnapshot: t };
      return (
        (o.queue = s),
        kd(df.bind(null, r, s, e), [e]),
        (r.flags |= 2048),
        xo(9, uf.bind(null, r, s, n, t), void 0, null),
        n
      );
    },
    useId: function () {
      var e = sn(),
        t = Ee.identifierPrefix;
      if (se) {
        var n = wn,
          r = vn;
        (n = (r & ~(1 << (32 - wt(r) - 1))).toString(32) + n),
          (t = ":" + t + "R" + n),
          (n = mo++),
          0 < n && (t += "H" + n.toString(32)),
          (t += ":");
      } else (n = uy++), (t = ":" + t + "r" + n.toString(32) + ":");
      return (e.memoizedState = t);
    },
    unstable_isNewReconciler: !1,
  },
  my = {
    readContext: lt,
    useCallback: vf,
    useContext: lt,
    useEffect: ru,
    useImperativeHandle: yf,
    useInsertionEffect: mf,
    useLayoutEffect: gf,
    useMemo: wf,
    useReducer: Za,
    useRef: ff,
    useState: function () {
      return Za(go);
    },
    useDebugValue: ou,
    useDeferredValue: function (e) {
      var t = ct();
      return jf(t, ye.memoizedState, e);
    },
    useTransition: function () {
      var e = Za(go)[0],
        t = ct().memoizedState;
      return [e, t];
    },
    useMutableSource: af,
    useSyncExternalStore: lf,
    useId: bf,
    unstable_isNewReconciler: !1,
  },
  gy = {
    readContext: lt,
    useCallback: vf,
    useContext: lt,
    useEffect: ru,
    useImperativeHandle: yf,
    useInsertionEffect: mf,
    useLayoutEffect: gf,
    useMemo: wf,
    useReducer: el,
    useRef: ff,
    useState: function () {
      return el(go);
    },
    useDebugValue: ou,
    useDeferredValue: function (e) {
      var t = ct();
      return ye === null ? (t.memoizedState = e) : jf(t, ye.memoizedState, e);
    },
    useTransition: function () {
      var e = el(go)[0],
        t = ct().memoizedState;
      return [e, t];
    },
    useMutableSource: af,
    useSyncExternalStore: lf,
    useId: bf,
    unstable_isNewReconciler: !1,
  };
function gt(e, t) {
  if (e && e.defaultProps) {
    (t = ce({}, t)), (e = e.defaultProps);
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function Xl(e, t, n, r) {
  (t = e.memoizedState),
    (n = n(r, t)),
    (n = n == null ? t : ce({}, t, n)),
    (e.memoizedState = n),
    e.lanes === 0 && (e.updateQueue.baseState = n);
}
var ca = {
  isMounted: function (e) {
    return (e = e._reactInternals) ? Ci(e) === e : !1;
  },
  enqueueSetState: function (e, t, n) {
    e = e._reactInternals;
    var r = Oe(),
      o = Xn(e),
      s = jn(r, o);
    (s.payload = t),
      n != null && (s.callback = n),
      (t = Gn(e, s, o)),
      t !== null && (jt(t, e, o, r), ls(t, e, o));
  },
  enqueueReplaceState: function (e, t, n) {
    e = e._reactInternals;
    var r = Oe(),
      o = Xn(e),
      s = jn(r, o);
    (s.tag = 1),
      (s.payload = t),
      n != null && (s.callback = n),
      (t = Gn(e, s, o)),
      t !== null && (jt(t, e, o, r), ls(t, e, o));
  },
  enqueueForceUpdate: function (e, t) {
    e = e._reactInternals;
    var n = Oe(),
      r = Xn(e),
      o = jn(n, r);
    (o.tag = 2),
      t != null && (o.callback = t),
      (t = Gn(e, o, r)),
      t !== null && (jt(t, e, r, n), ls(t, e, r));
  },
};
function Sd(e, t, n, r, o, s, a) {
  return (
    (e = e.stateNode),
    typeof e.shouldComponentUpdate == "function"
      ? e.shouldComponentUpdate(r, s, a)
      : t.prototype && t.prototype.isPureReactComponent
      ? !lo(n, r) || !lo(o, s)
      : !0
  );
}
function Ef(e, t, n) {
  var r = !1,
    o = Jn,
    s = t.contextType;
  return (
    typeof s == "object" && s !== null
      ? (s = lt(s))
      : ((o = He(t) ? xi : Le.current),
        (r = t.contextTypes),
        (s = (r = r != null) ? cr(e, o) : Jn)),
    (t = new t(n, s)),
    (e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null),
    (t.updater = ca),
    (e.stateNode = t),
    (t._reactInternals = e),
    r &&
      ((e = e.stateNode),
      (e.__reactInternalMemoizedUnmaskedChildContext = o),
      (e.__reactInternalMemoizedMaskedChildContext = s)),
    t
  );
}
function Cd(e, t, n, r) {
  (e = t.state),
    typeof t.componentWillReceiveProps == "function" &&
      t.componentWillReceiveProps(n, r),
    typeof t.UNSAFE_componentWillReceiveProps == "function" &&
      t.UNSAFE_componentWillReceiveProps(n, r),
    t.state !== e && ca.enqueueReplaceState(t, t.state, null);
}
function Ql(e, t, n, r) {
  var o = e.stateNode;
  (o.props = n), (o.state = e.memoizedState), (o.refs = {}), Kc(e);
  var s = t.contextType;
  typeof s == "object" && s !== null
    ? (o.context = lt(s))
    : ((s = He(t) ? xi : Le.current), (o.context = cr(e, s))),
    (o.state = e.memoizedState),
    (s = t.getDerivedStateFromProps),
    typeof s == "function" && (Xl(e, t, s, n), (o.state = e.memoizedState)),
    typeof t.getDerivedStateFromProps == "function" ||
      typeof o.getSnapshotBeforeUpdate == "function" ||
      (typeof o.UNSAFE_componentWillMount != "function" &&
        typeof o.componentWillMount != "function") ||
      ((t = o.state),
      typeof o.componentWillMount == "function" && o.componentWillMount(),
      typeof o.UNSAFE_componentWillMount == "function" &&
        o.UNSAFE_componentWillMount(),
      t !== o.state && ca.enqueueReplaceState(o, o.state, null),
      Ds(e, n, o, r),
      (o.state = e.memoizedState)),
    typeof o.componentDidMount == "function" && (e.flags |= 4194308);
}
function pr(e, t) {
  try {
    var n = "",
      r = t;
    do (n += Ug(r)), (r = r.return);
    while (r);
    var o = n;
  } catch (s) {
    o =
      `
Error generating stack: ` +
      s.message +
      `
` +
      s.stack;
  }
  return { value: e, source: t, stack: o, digest: null };
}
function tl(e, t, n) {
  return { value: e, source: null, stack: n ?? null, digest: t ?? null };
}
function Yl(e, t) {
  try {
    console.error(t.value);
  } catch (n) {
    setTimeout(function () {
      throw n;
    });
  }
}
var xy = typeof WeakMap == "function" ? WeakMap : Map;
function Nf(e, t, n) {
  (n = jn(-1, n)), (n.tag = 3), (n.payload = { element: null });
  var r = t.value;
  return (
    (n.callback = function () {
      Fs || ((Fs = !0), (sc = r)), Yl(e, t);
    }),
    n
  );
}
function Tf(e, t, n) {
  (n = jn(-1, n)), (n.tag = 3);
  var r = e.type.getDerivedStateFromError;
  if (typeof r == "function") {
    var o = t.value;
    (n.payload = function () {
      return r(o);
    }),
      (n.callback = function () {
        Yl(e, t);
      });
  }
  var s = e.stateNode;
  return (
    s !== null &&
      typeof s.componentDidCatch == "function" &&
      (n.callback = function () {
        Yl(e, t),
          typeof r != "function" &&
            (qn === null ? (qn = new Set([this])) : qn.add(this));
        var a = t.stack;
        this.componentDidCatch(t.value, {
          componentStack: a !== null ? a : "",
        });
      }),
    n
  );
}
function Ed(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new xy();
    var o = new Set();
    r.set(t, o);
  } else (o = r.get(t)), o === void 0 && ((o = new Set()), r.set(t, o));
  o.has(n) || (o.add(n), (e = Ry.bind(null, e, t, n)), t.then(e, e));
}
function Nd(e) {
  do {
    var t;
    if (
      ((t = e.tag === 13) &&
        ((t = e.memoizedState), (t = t !== null ? t.dehydrated !== null : !0)),
      t)
    )
      return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function Td(e, t, n, r, o) {
  return e.mode & 1
    ? ((e.flags |= 65536), (e.lanes = o), e)
    : (e === t
        ? (e.flags |= 65536)
        : ((e.flags |= 128),
          (n.flags |= 131072),
          (n.flags &= -52805),
          n.tag === 1 &&
            (n.alternate === null
              ? (n.tag = 17)
              : ((t = jn(-1, 1)), (t.tag = 2), Gn(n, t, 1))),
          (n.lanes |= 1)),
      e);
}
var yy = Nn.ReactCurrentOwner,
  Ve = !1;
function De(e, t, n, r) {
  t.child = e === null ? nf(t, null, n, r) : dr(t, e.child, n, r);
}
function Pd(e, t, n, r, o) {
  n = n.render;
  var s = t.ref;
  return (
    or(t, o),
    (r = nu(e, t, n, r, s, o)),
    (n = iu()),
    e !== null && !Ve
      ? ((t.updateQueue = e.updateQueue),
        (t.flags &= -2053),
        (e.lanes &= ~o),
        En(e, t, o))
      : (se && n && Uc(t), (t.flags |= 1), De(e, t, r, o), t.child)
  );
}
function Ad(e, t, n, r, o) {
  if (e === null) {
    var s = n.type;
    return typeof s == "function" &&
      !pu(s) &&
      s.defaultProps === void 0 &&
      n.compare === null &&
      n.defaultProps === void 0
      ? ((t.tag = 15), (t.type = s), Pf(e, t, s, r, o))
      : ((e = fs(n.type, null, r, t, t.mode, o)),
        (e.ref = t.ref),
        (e.return = t),
        (t.child = e));
  }
  if (((s = e.child), !(e.lanes & o))) {
    var a = s.memoizedProps;
    if (
      ((n = n.compare), (n = n !== null ? n : lo), n(a, r) && e.ref === t.ref)
    )
      return En(e, t, o);
  }
  return (
    (t.flags |= 1),
    (e = Qn(s, r)),
    (e.ref = t.ref),
    (e.return = t),
    (t.child = e)
  );
}
function Pf(e, t, n, r, o) {
  if (e !== null) {
    var s = e.memoizedProps;
    if (lo(s, r) && e.ref === t.ref)
      if (((Ve = !1), (t.pendingProps = r = s), (e.lanes & o) !== 0))
        e.flags & 131072 && (Ve = !0);
      else return (t.lanes = e.lanes), En(e, t, o);
  }
  return Kl(e, t, n, r, o);
}
function Af(e, t, n) {
  var r = t.pendingProps,
    o = r.children,
    s = e !== null ? e.memoizedState : null;
  if (r.mode === "hidden")
    if (!(t.mode & 1))
      (t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }),
        ne(Zi, Qe),
        (Qe |= n);
    else {
      if (!(n & 1073741824))
        return (
          (e = s !== null ? s.baseLanes | n : n),
          (t.lanes = t.childLanes = 1073741824),
          (t.memoizedState = {
            baseLanes: e,
            cachePool: null,
            transitions: null,
          }),
          (t.updateQueue = null),
          ne(Zi, Qe),
          (Qe |= e),
          null
        );
      (t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }),
        (r = s !== null ? s.baseLanes : n),
        ne(Zi, Qe),
        (Qe |= r);
    }
  else
    s !== null ? ((r = s.baseLanes | n), (t.memoizedState = null)) : (r = n),
      ne(Zi, Qe),
      (Qe |= r);
  return De(e, t, o, n), t.child;
}
function Rf(e, t) {
  var n = t.ref;
  ((e === null && n !== null) || (e !== null && e.ref !== n)) &&
    ((t.flags |= 512), (t.flags |= 2097152));
}
function Kl(e, t, n, r, o) {
  var s = He(n) ? xi : Le.current;
  return (
    (s = cr(t, s)),
    or(t, o),
    (n = nu(e, t, n, r, s, o)),
    (r = iu()),
    e !== null && !Ve
      ? ((t.updateQueue = e.updateQueue),
        (t.flags &= -2053),
        (e.lanes &= ~o),
        En(e, t, o))
      : (se && r && Uc(t), (t.flags |= 1), De(e, t, n, o), t.child)
  );
}
function Rd(e, t, n, r, o) {
  if (He(n)) {
    var s = !0;
    Rs(t);
  } else s = !1;
  if ((or(t, o), t.stateNode === null))
    ds(e, t), Ef(t, n, r), Ql(t, n, r, o), (r = !0);
  else if (e === null) {
    var a = t.stateNode,
      l = t.memoizedProps;
    a.props = l;
    var c = a.context,
      u = n.contextType;
    typeof u == "object" && u !== null
      ? (u = lt(u))
      : ((u = He(n) ? xi : Le.current), (u = cr(t, u)));
    var h = n.getDerivedStateFromProps,
      d =
        typeof h == "function" ||
        typeof a.getSnapshotBeforeUpdate == "function";
    d ||
      (typeof a.UNSAFE_componentWillReceiveProps != "function" &&
        typeof a.componentWillReceiveProps != "function") ||
      ((l !== r || c !== u) && Cd(t, a, r, u)),
      (Dn = !1);
    var m = t.memoizedState;
    (a.state = m),
      Ds(t, r, a, o),
      (c = t.memoizedState),
      l !== r || m !== c || Ue.current || Dn
        ? (typeof h == "function" && (Xl(t, n, h, r), (c = t.memoizedState)),
          (l = Dn || Sd(t, n, l, r, m, c, u))
            ? (d ||
                (typeof a.UNSAFE_componentWillMount != "function" &&
                  typeof a.componentWillMount != "function") ||
                (typeof a.componentWillMount == "function" &&
                  a.componentWillMount(),
                typeof a.UNSAFE_componentWillMount == "function" &&
                  a.UNSAFE_componentWillMount()),
              typeof a.componentDidMount == "function" && (t.flags |= 4194308))
            : (typeof a.componentDidMount == "function" && (t.flags |= 4194308),
              (t.memoizedProps = r),
              (t.memoizedState = c)),
          (a.props = r),
          (a.state = c),
          (a.context = u),
          (r = l))
        : (typeof a.componentDidMount == "function" && (t.flags |= 4194308),
          (r = !1));
  } else {
    (a = t.stateNode),
      of(e, t),
      (l = t.memoizedProps),
      (u = t.type === t.elementType ? l : gt(t.type, l)),
      (a.props = u),
      (d = t.pendingProps),
      (m = a.context),
      (c = n.contextType),
      typeof c == "object" && c !== null
        ? (c = lt(c))
        : ((c = He(n) ? xi : Le.current), (c = cr(t, c)));
    var x = n.getDerivedStateFromProps;
    (h =
      typeof x == "function" ||
      typeof a.getSnapshotBeforeUpdate == "function") ||
      (typeof a.UNSAFE_componentWillReceiveProps != "function" &&
        typeof a.componentWillReceiveProps != "function") ||
      ((l !== d || m !== c) && Cd(t, a, r, c)),
      (Dn = !1),
      (m = t.memoizedState),
      (a.state = m),
      Ds(t, r, a, o);
    var j = t.memoizedState;
    l !== d || m !== j || Ue.current || Dn
      ? (typeof x == "function" && (Xl(t, n, x, r), (j = t.memoizedState)),
        (u = Dn || Sd(t, n, u, r, m, j, c) || !1)
          ? (h ||
              (typeof a.UNSAFE_componentWillUpdate != "function" &&
                typeof a.componentWillUpdate != "function") ||
              (typeof a.componentWillUpdate == "function" &&
                a.componentWillUpdate(r, j, c),
              typeof a.UNSAFE_componentWillUpdate == "function" &&
                a.UNSAFE_componentWillUpdate(r, j, c)),
            typeof a.componentDidUpdate == "function" && (t.flags |= 4),
            typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024))
          : (typeof a.componentDidUpdate != "function" ||
              (l === e.memoizedProps && m === e.memoizedState) ||
              (t.flags |= 4),
            typeof a.getSnapshotBeforeUpdate != "function" ||
              (l === e.memoizedProps && m === e.memoizedState) ||
              (t.flags |= 1024),
            (t.memoizedProps = r),
            (t.memoizedState = j)),
        (a.props = r),
        (a.state = j),
        (a.context = c),
        (r = u))
      : (typeof a.componentDidUpdate != "function" ||
          (l === e.memoizedProps && m === e.memoizedState) ||
          (t.flags |= 4),
        typeof a.getSnapshotBeforeUpdate != "function" ||
          (l === e.memoizedProps && m === e.memoizedState) ||
          (t.flags |= 1024),
        (r = !1));
  }
  return Jl(e, t, n, r, s, o);
}
function Jl(e, t, n, r, o, s) {
  Rf(e, t);
  var a = (t.flags & 128) !== 0;
  if (!r && !a) return o && gd(t, n, !1), En(e, t, s);
  (r = t.stateNode), (yy.current = t);
  var l =
    a && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return (
    (t.flags |= 1),
    e !== null && a
      ? ((t.child = dr(t, e.child, null, s)), (t.child = dr(t, null, l, s)))
      : De(e, t, l, s),
    (t.memoizedState = r.state),
    o && gd(t, n, !0),
    t.child
  );
}
function If(e) {
  var t = e.stateNode;
  t.pendingContext
    ? md(e, t.pendingContext, t.pendingContext !== t.context)
    : t.context && md(e, t.context, !1),
    Jc(e, t.containerInfo);
}
function Id(e, t, n, r, o) {
  return ur(), Gc(o), (t.flags |= 256), De(e, t, n, r), t.child;
}
var Zl = { dehydrated: null, treeContext: null, retryLane: 0 };
function ec(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function zf(e, t, n) {
  var r = t.pendingProps,
    o = ae.current,
    s = !1,
    a = (t.flags & 128) !== 0,
    l;
  if (
    ((l = a) ||
      (l = e !== null && e.memoizedState === null ? !1 : (o & 2) !== 0),
    l
      ? ((s = !0), (t.flags &= -129))
      : (e === null || e.memoizedState !== null) && (o |= 1),
    ne(ae, o & 1),
    e === null)
  )
    return (
      Gl(t),
      (e = t.memoizedState),
      e !== null && ((e = e.dehydrated), e !== null)
        ? (t.mode & 1
            ? e.data === "$!"
              ? (t.lanes = 8)
              : (t.lanes = 1073741824)
            : (t.lanes = 1),
          null)
        : ((a = r.children),
          (e = r.fallback),
          s
            ? ((r = t.mode),
              (s = t.child),
              (a = { mode: "hidden", children: a }),
              !(r & 1) && s !== null
                ? ((s.childLanes = 0), (s.pendingProps = a))
                : (s = ha(a, r, 0, null)),
              (e = pi(e, r, n, null)),
              (s.return = t),
              (e.return = t),
              (s.sibling = e),
              (t.child = s),
              (t.child.memoizedState = ec(n)),
              (t.memoizedState = Zl),
              e)
            : su(t, a))
    );
  if (((o = e.memoizedState), o !== null && ((l = o.dehydrated), l !== null)))
    return vy(e, t, a, r, l, o, n);
  if (s) {
    (s = r.fallback), (a = t.mode), (o = e.child), (l = o.sibling);
    var c = { mode: "hidden", children: r.children };
    return (
      !(a & 1) && t.child !== o
        ? ((r = t.child),
          (r.childLanes = 0),
          (r.pendingProps = c),
          (t.deletions = null))
        : ((r = Qn(o, c)), (r.subtreeFlags = o.subtreeFlags & 14680064)),
      l !== null ? (s = Qn(l, s)) : ((s = pi(s, a, n, null)), (s.flags |= 2)),
      (s.return = t),
      (r.return = t),
      (r.sibling = s),
      (t.child = r),
      (r = s),
      (s = t.child),
      (a = e.child.memoizedState),
      (a =
        a === null
          ? ec(n)
          : {
              baseLanes: a.baseLanes | n,
              cachePool: null,
              transitions: a.transitions,
            }),
      (s.memoizedState = a),
      (s.childLanes = e.childLanes & ~n),
      (t.memoizedState = Zl),
      r
    );
  }
  return (
    (s = e.child),
    (e = s.sibling),
    (r = Qn(s, { mode: "visible", children: r.children })),
    !(t.mode & 1) && (r.lanes = n),
    (r.return = t),
    (r.sibling = null),
    e !== null &&
      ((n = t.deletions),
      n === null ? ((t.deletions = [e]), (t.flags |= 16)) : n.push(e)),
    (t.child = r),
    (t.memoizedState = null),
    r
  );
}
function su(e, t) {
  return (
    (t = ha({ mode: "visible", children: t }, e.mode, 0, null)),
    (t.return = e),
    (e.child = t)
  );
}
function Xo(e, t, n, r) {
  return (
    r !== null && Gc(r),
    dr(t, e.child, null, n),
    (e = su(t, t.pendingProps.children)),
    (e.flags |= 2),
    (t.memoizedState = null),
    e
  );
}
function vy(e, t, n, r, o, s, a) {
  if (n)
    return t.flags & 256
      ? ((t.flags &= -257), (r = tl(Error(R(422)))), Xo(e, t, a, r))
      : t.memoizedState !== null
      ? ((t.child = e.child), (t.flags |= 128), null)
      : ((s = r.fallback),
        (o = t.mode),
        (r = ha({ mode: "visible", children: r.children }, o, 0, null)),
        (s = pi(s, o, a, null)),
        (s.flags |= 2),
        (r.return = t),
        (s.return = t),
        (r.sibling = s),
        (t.child = r),
        t.mode & 1 && dr(t, e.child, null, a),
        (t.child.memoizedState = ec(a)),
        (t.memoizedState = Zl),
        s);
  if (!(t.mode & 1)) return Xo(e, t, a, null);
  if (o.data === "$!") {
    if (((r = o.nextSibling && o.nextSibling.dataset), r)) var l = r.dgst;
    return (r = l), (s = Error(R(419))), (r = tl(s, r, void 0)), Xo(e, t, a, r);
  }
  if (((l = (a & e.childLanes) !== 0), Ve || l)) {
    if (((r = Ee), r !== null)) {
      switch (a & -a) {
        case 4:
          o = 2;
          break;
        case 16:
          o = 8;
          break;
        case 64:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
          o = 32;
          break;
        case 536870912:
          o = 268435456;
          break;
        default:
          o = 0;
      }
      (o = o & (r.suspendedLanes | a) ? 0 : o),
        o !== 0 &&
          o !== s.retryLane &&
          ((s.retryLane = o), Cn(e, o), jt(r, e, o, -1));
    }
    return hu(), (r = tl(Error(R(421)))), Xo(e, t, a, r);
  }
  return o.data === "$?"
    ? ((t.flags |= 128),
      (t.child = e.child),
      (t = Iy.bind(null, e)),
      (o._reactRetry = t),
      null)
    : ((e = s.treeContext),
      (Ye = Hn(o.nextSibling)),
      (Ke = t),
      (se = !0),
      (yt = null),
      e !== null &&
        ((rt[ot++] = vn),
        (rt[ot++] = wn),
        (rt[ot++] = yi),
        (vn = e.id),
        (wn = e.overflow),
        (yi = t)),
      (t = su(t, r.children)),
      (t.flags |= 4096),
      t);
}
function zd(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  r !== null && (r.lanes |= t), ql(e.return, t, n);
}
function nl(e, t, n, r, o) {
  var s = e.memoizedState;
  s === null
    ? (e.memoizedState = {
        isBackwards: t,
        rendering: null,
        renderingStartTime: 0,
        last: r,
        tail: n,
        tailMode: o,
      })
    : ((s.isBackwards = t),
      (s.rendering = null),
      (s.renderingStartTime = 0),
      (s.last = r),
      (s.tail = n),
      (s.tailMode = o));
}
function Lf(e, t, n) {
  var r = t.pendingProps,
    o = r.revealOrder,
    s = r.tail;
  if ((De(e, t, r.children, n), (r = ae.current), r & 2))
    (r = (r & 1) | 2), (t.flags |= 128);
  else {
    if (e !== null && e.flags & 128)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && zd(e, n, t);
        else if (e.tag === 19) zd(e, n, t);
        else if (e.child !== null) {
          (e.child.return = e), (e = e.child);
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) break e;
          e = e.return;
        }
        (e.sibling.return = e.return), (e = e.sibling);
      }
    r &= 1;
  }
  if ((ne(ae, r), !(t.mode & 1))) t.memoizedState = null;
  else
    switch (o) {
      case "forwards":
        for (n = t.child, o = null; n !== null; )
          (e = n.alternate),
            e !== null && Os(e) === null && (o = n),
            (n = n.sibling);
        (n = o),
          n === null
            ? ((o = t.child), (t.child = null))
            : ((o = n.sibling), (n.sibling = null)),
          nl(t, !1, o, n, s);
        break;
      case "backwards":
        for (n = null, o = t.child, t.child = null; o !== null; ) {
          if (((e = o.alternate), e !== null && Os(e) === null)) {
            t.child = o;
            break;
          }
          (e = o.sibling), (o.sibling = n), (n = o), (o = e);
        }
        nl(t, !0, n, null, s);
        break;
      case "together":
        nl(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
  return t.child;
}
function ds(e, t) {
  !(t.mode & 1) &&
    e !== null &&
    ((e.alternate = null), (t.alternate = null), (t.flags |= 2));
}
function En(e, t, n) {
  if (
    (e !== null && (t.dependencies = e.dependencies),
    (wi |= t.lanes),
    !(n & t.childLanes))
  )
    return null;
  if (e !== null && t.child !== e.child) throw Error(R(153));
  if (t.child !== null) {
    for (
      e = t.child, n = Qn(e, e.pendingProps), t.child = n, n.return = t;
      e.sibling !== null;

    )
      (e = e.sibling), (n = n.sibling = Qn(e, e.pendingProps)), (n.return = t);
    n.sibling = null;
  }
  return t.child;
}
function wy(e, t, n) {
  switch (t.tag) {
    case 3:
      If(t), ur();
      break;
    case 5:
      sf(t);
      break;
    case 1:
      He(t.type) && Rs(t);
      break;
    case 4:
      Jc(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context,
        o = t.memoizedProps.value;
      ne(Ls, r._currentValue), (r._currentValue = o);
      break;
    case 13:
      if (((r = t.memoizedState), r !== null))
        return r.dehydrated !== null
          ? (ne(ae, ae.current & 1), (t.flags |= 128), null)
          : n & t.child.childLanes
          ? zf(e, t, n)
          : (ne(ae, ae.current & 1),
            (e = En(e, t, n)),
            e !== null ? e.sibling : null);
      ne(ae, ae.current & 1);
      break;
    case 19:
      if (((r = (n & t.childLanes) !== 0), e.flags & 128)) {
        if (r) return Lf(e, t, n);
        t.flags |= 128;
      }
      if (
        ((o = t.memoizedState),
        o !== null &&
          ((o.rendering = null), (o.tail = null), (o.lastEffect = null)),
        ne(ae, ae.current),
        r)
      )
        break;
      return null;
    case 22:
    case 23:
      return (t.lanes = 0), Af(e, t, n);
  }
  return En(e, t, n);
}
var Mf, tc, Df, Of;
Mf = function (e, t) {
  for (var n = t.child; n !== null; ) {
    if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
    else if (n.tag !== 4 && n.child !== null) {
      (n.child.return = n), (n = n.child);
      continue;
    }
    if (n === t) break;
    for (; n.sibling === null; ) {
      if (n.return === null || n.return === t) return;
      n = n.return;
    }
    (n.sibling.return = n.return), (n = n.sibling);
  }
};
tc = function () {};
Df = function (e, t, n, r) {
  var o = e.memoizedProps;
  if (o !== r) {
    (e = t.stateNode), ui(un.current);
    var s = null;
    switch (n) {
      case "input":
        (o = kl(e, o)), (r = kl(e, r)), (s = []);
        break;
      case "select":
        (o = ce({}, o, { value: void 0 })),
          (r = ce({}, r, { value: void 0 })),
          (s = []);
        break;
      case "textarea":
        (o = El(e, o)), (r = El(e, r)), (s = []);
        break;
      default:
        typeof o.onClick != "function" &&
          typeof r.onClick == "function" &&
          (e.onclick = Ps);
    }
    Tl(n, r);
    var a;
    n = null;
    for (u in o)
      if (!r.hasOwnProperty(u) && o.hasOwnProperty(u) && o[u] != null)
        if (u === "style") {
          var l = o[u];
          for (a in l) l.hasOwnProperty(a) && (n || (n = {}), (n[a] = ""));
        } else
          u !== "dangerouslySetInnerHTML" &&
            u !== "children" &&
            u !== "suppressContentEditableWarning" &&
            u !== "suppressHydrationWarning" &&
            u !== "autoFocus" &&
            (to.hasOwnProperty(u)
              ? s || (s = [])
              : (s = s || []).push(u, null));
    for (u in r) {
      var c = r[u];
      if (
        ((l = o != null ? o[u] : void 0),
        r.hasOwnProperty(u) && c !== l && (c != null || l != null))
      )
        if (u === "style")
          if (l) {
            for (a in l)
              !l.hasOwnProperty(a) ||
                (c && c.hasOwnProperty(a)) ||
                (n || (n = {}), (n[a] = ""));
            for (a in c)
              c.hasOwnProperty(a) &&
                l[a] !== c[a] &&
                (n || (n = {}), (n[a] = c[a]));
          } else n || (s || (s = []), s.push(u, n)), (n = c);
        else
          u === "dangerouslySetInnerHTML"
            ? ((c = c ? c.__html : void 0),
              (l = l ? l.__html : void 0),
              c != null && l !== c && (s = s || []).push(u, c))
            : u === "children"
            ? (typeof c != "string" && typeof c != "number") ||
              (s = s || []).push(u, "" + c)
            : u !== "suppressContentEditableWarning" &&
              u !== "suppressHydrationWarning" &&
              (to.hasOwnProperty(u)
                ? (c != null && u === "onScroll" && ie("scroll", e),
                  s || l === c || (s = []))
                : (s = s || []).push(u, c));
    }
    n && (s = s || []).push("style", n);
    var u = s;
    (t.updateQueue = u) && (t.flags |= 4);
  }
};
Of = function (e, t, n, r) {
  n !== r && (t.flags |= 4);
};
function Mr(e, t) {
  if (!se)
    switch (e.tailMode) {
      case "hidden":
        t = e.tail;
        for (var n = null; t !== null; )
          t.alternate !== null && (n = t), (t = t.sibling);
        n === null ? (e.tail = null) : (n.sibling = null);
        break;
      case "collapsed":
        n = e.tail;
        for (var r = null; n !== null; )
          n.alternate !== null && (r = n), (n = n.sibling);
        r === null
          ? t || e.tail === null
            ? (e.tail = null)
            : (e.tail.sibling = null)
          : (r.sibling = null);
    }
}
function Ie(e) {
  var t = e.alternate !== null && e.alternate.child === e.child,
    n = 0,
    r = 0;
  if (t)
    for (var o = e.child; o !== null; )
      (n |= o.lanes | o.childLanes),
        (r |= o.subtreeFlags & 14680064),
        (r |= o.flags & 14680064),
        (o.return = e),
        (o = o.sibling);
  else
    for (o = e.child; o !== null; )
      (n |= o.lanes | o.childLanes),
        (r |= o.subtreeFlags),
        (r |= o.flags),
        (o.return = e),
        (o = o.sibling);
  return (e.subtreeFlags |= r), (e.childLanes = n), t;
}
function jy(e, t, n) {
  var r = t.pendingProps;
  switch ((Hc(t), t.tag)) {
    case 2:
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
      return Ie(t), null;
    case 1:
      return He(t.type) && As(), Ie(t), null;
    case 3:
      return (
        (r = t.stateNode),
        hr(),
        oe(Ue),
        oe(Le),
        eu(),
        r.pendingContext &&
          ((r.context = r.pendingContext), (r.pendingContext = null)),
        (e === null || e.child === null) &&
          (Go(t)
            ? (t.flags |= 4)
            : e === null ||
              (e.memoizedState.isDehydrated && !(t.flags & 256)) ||
              ((t.flags |= 1024), yt !== null && (cc(yt), (yt = null)))),
        tc(e, t),
        Ie(t),
        null
      );
    case 5:
      Zc(t);
      var o = ui(fo.current);
      if (((n = t.type), e !== null && t.stateNode != null))
        Df(e, t, n, r, o),
          e.ref !== t.ref && ((t.flags |= 512), (t.flags |= 2097152));
      else {
        if (!r) {
          if (t.stateNode === null) throw Error(R(166));
          return Ie(t), null;
        }
        if (((e = ui(un.current)), Go(t))) {
          (r = t.stateNode), (n = t.type);
          var s = t.memoizedProps;
          switch (((r[ln] = t), (r[ho] = s), (e = (t.mode & 1) !== 0), n)) {
            case "dialog":
              ie("cancel", r), ie("close", r);
              break;
            case "iframe":
            case "object":
            case "embed":
              ie("load", r);
              break;
            case "video":
            case "audio":
              for (o = 0; o < Wr.length; o++) ie(Wr[o], r);
              break;
            case "source":
              ie("error", r);
              break;
            case "img":
            case "image":
            case "link":
              ie("error", r), ie("load", r);
              break;
            case "details":
              ie("toggle", r);
              break;
            case "input":
              Vu(r, s), ie("invalid", r);
              break;
            case "select":
              (r._wrapperState = { wasMultiple: !!s.multiple }),
                ie("invalid", r);
              break;
            case "textarea":
              Uu(r, s), ie("invalid", r);
          }
          Tl(n, s), (o = null);
          for (var a in s)
            if (s.hasOwnProperty(a)) {
              var l = s[a];
              a === "children"
                ? typeof l == "string"
                  ? r.textContent !== l &&
                    (s.suppressHydrationWarning !== !0 &&
                      Ho(r.textContent, l, e),
                    (o = ["children", l]))
                  : typeof l == "number" &&
                    r.textContent !== "" + l &&
                    (s.suppressHydrationWarning !== !0 &&
                      Ho(r.textContent, l, e),
                    (o = ["children", "" + l]))
                : to.hasOwnProperty(a) &&
                  l != null &&
                  a === "onScroll" &&
                  ie("scroll", r);
            }
          switch (n) {
            case "input":
              Oo(r), Wu(r, s, !0);
              break;
            case "textarea":
              Oo(r), Hu(r);
              break;
            case "select":
            case "option":
              break;
            default:
              typeof s.onClick == "function" && (r.onclick = Ps);
          }
          (r = o), (t.updateQueue = r), r !== null && (t.flags |= 4);
        } else {
          (a = o.nodeType === 9 ? o : o.ownerDocument),
            e === "http://www.w3.org/1999/xhtml" && (e = up(n)),
            e === "http://www.w3.org/1999/xhtml"
              ? n === "script"
                ? ((e = a.createElement("div")),
                  (e.innerHTML = "<script></script>"),
                  (e = e.removeChild(e.firstChild)))
                : typeof r.is == "string"
                ? (e = a.createElement(n, { is: r.is }))
                : ((e = a.createElement(n)),
                  n === "select" &&
                    ((a = e),
                    r.multiple
                      ? (a.multiple = !0)
                      : r.size && (a.size = r.size)))
              : (e = a.createElementNS(e, n)),
            (e[ln] = t),
            (e[ho] = r),
            Mf(e, t, !1, !1),
            (t.stateNode = e);
          e: {
            switch (((a = Pl(n, r)), n)) {
              case "dialog":
                ie("cancel", e), ie("close", e), (o = r);
                break;
              case "iframe":
              case "object":
              case "embed":
                ie("load", e), (o = r);
                break;
              case "video":
              case "audio":
                for (o = 0; o < Wr.length; o++) ie(Wr[o], e);
                o = r;
                break;
              case "source":
                ie("error", e), (o = r);
                break;
              case "img":
              case "image":
              case "link":
                ie("error", e), ie("load", e), (o = r);
                break;
              case "details":
                ie("toggle", e), (o = r);
                break;
              case "input":
                Vu(e, r), (o = kl(e, r)), ie("invalid", e);
                break;
              case "option":
                o = r;
                break;
              case "select":
                (e._wrapperState = { wasMultiple: !!r.multiple }),
                  (o = ce({}, r, { value: void 0 })),
                  ie("invalid", e);
                break;
              case "textarea":
                Uu(e, r), (o = El(e, r)), ie("invalid", e);
                break;
              default:
                o = r;
            }
            Tl(n, o), (l = o);
            for (s in l)
              if (l.hasOwnProperty(s)) {
                var c = l[s];
                s === "style"
                  ? pp(e, c)
                  : s === "dangerouslySetInnerHTML"
                  ? ((c = c ? c.__html : void 0), c != null && dp(e, c))
                  : s === "children"
                  ? typeof c == "string"
                    ? (n !== "textarea" || c !== "") && no(e, c)
                    : typeof c == "number" && no(e, "" + c)
                  : s !== "suppressContentEditableWarning" &&
                    s !== "suppressHydrationWarning" &&
                    s !== "autoFocus" &&
                    (to.hasOwnProperty(s)
                      ? c != null && s === "onScroll" && ie("scroll", e)
                      : c != null && Ac(e, s, c, a));
              }
            switch (n) {
              case "input":
                Oo(e), Wu(e, r, !1);
                break;
              case "textarea":
                Oo(e), Hu(e);
                break;
              case "option":
                r.value != null && e.setAttribute("value", "" + Kn(r.value));
                break;
              case "select":
                (e.multiple = !!r.multiple),
                  (s = r.value),
                  s != null
                    ? tr(e, !!r.multiple, s, !1)
                    : r.defaultValue != null &&
                      tr(e, !!r.multiple, r.defaultValue, !0);
                break;
              default:
                typeof o.onClick == "function" && (e.onclick = Ps);
            }
            switch (n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                r = !!r.autoFocus;
                break e;
              case "img":
                r = !0;
                break e;
              default:
                r = !1;
            }
          }
          r && (t.flags |= 4);
        }
        t.ref !== null && ((t.flags |= 512), (t.flags |= 2097152));
      }
      return Ie(t), null;
    case 6:
      if (e && t.stateNode != null) Of(e, t, e.memoizedProps, r);
      else {
        if (typeof r != "string" && t.stateNode === null) throw Error(R(166));
        if (((n = ui(fo.current)), ui(un.current), Go(t))) {
          if (
            ((r = t.stateNode),
            (n = t.memoizedProps),
            (r[ln] = t),
            (s = r.nodeValue !== n) && ((e = Ke), e !== null))
          )
            switch (e.tag) {
              case 3:
                Ho(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 &&
                  Ho(r.nodeValue, n, (e.mode & 1) !== 0);
            }
          s && (t.flags |= 4);
        } else
          (r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r)),
            (r[ln] = t),
            (t.stateNode = r);
      }
      return Ie(t), null;
    case 13:
      if (
        (oe(ae),
        (r = t.memoizedState),
        e === null ||
          (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
      ) {
        if (se && Ye !== null && t.mode & 1 && !(t.flags & 128))
          ef(), ur(), (t.flags |= 98560), (s = !1);
        else if (((s = Go(t)), r !== null && r.dehydrated !== null)) {
          if (e === null) {
            if (!s) throw Error(R(318));
            if (
              ((s = t.memoizedState),
              (s = s !== null ? s.dehydrated : null),
              !s)
            )
              throw Error(R(317));
            s[ln] = t;
          } else
            ur(), !(t.flags & 128) && (t.memoizedState = null), (t.flags |= 4);
          Ie(t), (s = !1);
        } else yt !== null && (cc(yt), (yt = null)), (s = !0);
        if (!s) return t.flags & 65536 ? t : null;
      }
      return t.flags & 128
        ? ((t.lanes = n), t)
        : ((r = r !== null),
          r !== (e !== null && e.memoizedState !== null) &&
            r &&
            ((t.child.flags |= 8192),
            t.mode & 1 &&
              (e === null || ae.current & 1 ? ve === 0 && (ve = 3) : hu())),
          t.updateQueue !== null && (t.flags |= 4),
          Ie(t),
          null);
    case 4:
      return (
        hr(), tc(e, t), e === null && co(t.stateNode.containerInfo), Ie(t), null
      );
    case 10:
      return Qc(t.type._context), Ie(t), null;
    case 17:
      return He(t.type) && As(), Ie(t), null;
    case 19:
      if ((oe(ae), (s = t.memoizedState), s === null)) return Ie(t), null;
      if (((r = (t.flags & 128) !== 0), (a = s.rendering), a === null))
        if (r) Mr(s, !1);
        else {
          if (ve !== 0 || (e !== null && e.flags & 128))
            for (e = t.child; e !== null; ) {
              if (((a = Os(e)), a !== null)) {
                for (
                  t.flags |= 128,
                    Mr(s, !1),
                    r = a.updateQueue,
                    r !== null && ((t.updateQueue = r), (t.flags |= 4)),
                    t.subtreeFlags = 0,
                    r = n,
                    n = t.child;
                  n !== null;

                )
                  (s = n),
                    (e = r),
                    (s.flags &= 14680066),
                    (a = s.alternate),
                    a === null
                      ? ((s.childLanes = 0),
                        (s.lanes = e),
                        (s.child = null),
                        (s.subtreeFlags = 0),
                        (s.memoizedProps = null),
                        (s.memoizedState = null),
                        (s.updateQueue = null),
                        (s.dependencies = null),
                        (s.stateNode = null))
                      : ((s.childLanes = a.childLanes),
                        (s.lanes = a.lanes),
                        (s.child = a.child),
                        (s.subtreeFlags = 0),
                        (s.deletions = null),
                        (s.memoizedProps = a.memoizedProps),
                        (s.memoizedState = a.memoizedState),
                        (s.updateQueue = a.updateQueue),
                        (s.type = a.type),
                        (e = a.dependencies),
                        (s.dependencies =
                          e === null
                            ? null
                            : {
                                lanes: e.lanes,
                                firstContext: e.firstContext,
                              })),
                    (n = n.sibling);
                return ne(ae, (ae.current & 1) | 2), t.child;
              }
              e = e.sibling;
            }
          s.tail !== null &&
            he() > fr &&
            ((t.flags |= 128), (r = !0), Mr(s, !1), (t.lanes = 4194304));
        }
      else {
        if (!r)
          if (((e = Os(a)), e !== null)) {
            if (
              ((t.flags |= 128),
              (r = !0),
              (n = e.updateQueue),
              n !== null && ((t.updateQueue = n), (t.flags |= 4)),
              Mr(s, !0),
              s.tail === null && s.tailMode === "hidden" && !a.alternate && !se)
            )
              return Ie(t), null;
          } else
            2 * he() - s.renderingStartTime > fr &&
              n !== 1073741824 &&
              ((t.flags |= 128), (r = !0), Mr(s, !1), (t.lanes = 4194304));
        s.isBackwards
          ? ((a.sibling = t.child), (t.child = a))
          : ((n = s.last),
            n !== null ? (n.sibling = a) : (t.child = a),
            (s.last = a));
      }
      return s.tail !== null
        ? ((t = s.tail),
          (s.rendering = t),
          (s.tail = t.sibling),
          (s.renderingStartTime = he()),
          (t.sibling = null),
          (n = ae.current),
          ne(ae, r ? (n & 1) | 2 : n & 1),
          t)
        : (Ie(t), null);
    case 22:
    case 23:
      return (
        du(),
        (r = t.memoizedState !== null),
        e !== null && (e.memoizedState !== null) !== r && (t.flags |= 8192),
        r && t.mode & 1
          ? Qe & 1073741824 && (Ie(t), t.subtreeFlags & 6 && (t.flags |= 8192))
          : Ie(t),
        null
      );
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(R(156, t.tag));
}
function by(e, t) {
  switch ((Hc(t), t.tag)) {
    case 1:
      return (
        He(t.type) && As(),
        (e = t.flags),
        e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 3:
      return (
        hr(),
        oe(Ue),
        oe(Le),
        eu(),
        (e = t.flags),
        e & 65536 && !(e & 128) ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 5:
      return Zc(t), null;
    case 13:
      if (
        (oe(ae), (e = t.memoizedState), e !== null && e.dehydrated !== null)
      ) {
        if (t.alternate === null) throw Error(R(340));
        ur();
      }
      return (
        (e = t.flags), e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 19:
      return oe(ae), null;
    case 4:
      return hr(), null;
    case 10:
      return Qc(t.type._context), null;
    case 22:
    case 23:
      return du(), null;
    case 24:
      return null;
    default:
      return null;
  }
}
var Qo = !1,
  ze = !1,
  ky = typeof WeakSet == "function" ? WeakSet : Set,
  O = null;
function Ji(e, t) {
  var n = e.ref;
  if (n !== null)
    if (typeof n == "function")
      try {
        n(null);
      } catch (r) {
        ue(e, t, r);
      }
    else n.current = null;
}
function nc(e, t, n) {
  try {
    n();
  } catch (r) {
    ue(e, t, r);
  }
}
var Ld = !1;
function Sy(e, t) {
  if ((($l = Es), (e = Fp()), Wc(e))) {
    if ("selectionStart" in e)
      var n = { start: e.selectionStart, end: e.selectionEnd };
    else
      e: {
        n = ((n = e.ownerDocument) && n.defaultView) || window;
        var r = n.getSelection && n.getSelection();
        if (r && r.rangeCount !== 0) {
          n = r.anchorNode;
          var o = r.anchorOffset,
            s = r.focusNode;
          r = r.focusOffset;
          try {
            n.nodeType, s.nodeType;
          } catch {
            n = null;
            break e;
          }
          var a = 0,
            l = -1,
            c = -1,
            u = 0,
            h = 0,
            d = e,
            m = null;
          t: for (;;) {
            for (
              var x;
              d !== n || (o !== 0 && d.nodeType !== 3) || (l = a + o),
                d !== s || (r !== 0 && d.nodeType !== 3) || (c = a + r),
                d.nodeType === 3 && (a += d.nodeValue.length),
                (x = d.firstChild) !== null;

            )
              (m = d), (d = x);
            for (;;) {
              if (d === e) break t;
              if (
                (m === n && ++u === o && (l = a),
                m === s && ++h === r && (c = a),
                (x = d.nextSibling) !== null)
              )
                break;
              (d = m), (m = d.parentNode);
            }
            d = x;
          }
          n = l === -1 || c === -1 ? null : { start: l, end: c };
        } else n = null;
      }
    n = n || { start: 0, end: 0 };
  } else n = null;
  for (_l = { focusedElem: e, selectionRange: n }, Es = !1, O = t; O !== null; )
    if (((t = O), (e = t.child), (t.subtreeFlags & 1028) !== 0 && e !== null))
      (e.return = t), (O = e);
    else
      for (; O !== null; ) {
        t = O;
        try {
          var j = t.alternate;
          if (t.flags & 1024)
            switch (t.tag) {
              case 0:
              case 11:
              case 15:
                break;
              case 1:
                if (j !== null) {
                  var k = j.memoizedProps,
                    C = j.memoizedState,
                    p = t.stateNode,
                    f = p.getSnapshotBeforeUpdate(
                      t.elementType === t.type ? k : gt(t.type, k),
                      C
                    );
                  p.__reactInternalSnapshotBeforeUpdate = f;
                }
                break;
              case 3:
                var g = t.stateNode.containerInfo;
                g.nodeType === 1
                  ? (g.textContent = "")
                  : g.nodeType === 9 &&
                    g.documentElement &&
                    g.removeChild(g.documentElement);
                break;
              case 5:
              case 6:
              case 4:
              case 17:
                break;
              default:
                throw Error(R(163));
            }
        } catch (S) {
          ue(t, t.return, S);
        }
        if (((e = t.sibling), e !== null)) {
          (e.return = t.return), (O = e);
          break;
        }
        O = t.return;
      }
  return (j = Ld), (Ld = !1), j;
}
function Kr(e, t, n) {
  var r = t.updateQueue;
  if (((r = r !== null ? r.lastEffect : null), r !== null)) {
    var o = (r = r.next);
    do {
      if ((o.tag & e) === e) {
        var s = o.destroy;
        (o.destroy = void 0), s !== void 0 && nc(t, n, s);
      }
      o = o.next;
    } while (o !== r);
  }
}
function ua(e, t) {
  if (
    ((t = t.updateQueue), (t = t !== null ? t.lastEffect : null), t !== null)
  ) {
    var n = (t = t.next);
    do {
      if ((n.tag & e) === e) {
        var r = n.create;
        n.destroy = r();
      }
      n = n.next;
    } while (n !== t);
  }
}
function ic(e) {
  var t = e.ref;
  if (t !== null) {
    var n = e.stateNode;
    switch (e.tag) {
      case 5:
        e = n;
        break;
      default:
        e = n;
    }
    typeof t == "function" ? t(e) : (t.current = e);
  }
}
function Bf(e) {
  var t = e.alternate;
  t !== null && ((e.alternate = null), Bf(t)),
    (e.child = null),
    (e.deletions = null),
    (e.sibling = null),
    e.tag === 5 &&
      ((t = e.stateNode),
      t !== null &&
        (delete t[ln], delete t[ho], delete t[Wl], delete t[sy], delete t[ay])),
    (e.stateNode = null),
    (e.return = null),
    (e.dependencies = null),
    (e.memoizedProps = null),
    (e.memoizedState = null),
    (e.pendingProps = null),
    (e.stateNode = null),
    (e.updateQueue = null);
}
function $f(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function Md(e) {
  e: for (;;) {
    for (; e.sibling === null; ) {
      if (e.return === null || $f(e.return)) return null;
      e = e.return;
    }
    for (
      e.sibling.return = e.return, e = e.sibling;
      e.tag !== 5 && e.tag !== 6 && e.tag !== 18;

    ) {
      if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
      (e.child.return = e), (e = e.child);
    }
    if (!(e.flags & 2)) return e.stateNode;
  }
}
function rc(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6)
    (e = e.stateNode),
      t
        ? n.nodeType === 8
          ? n.parentNode.insertBefore(e, t)
          : n.insertBefore(e, t)
        : (n.nodeType === 8
            ? ((t = n.parentNode), t.insertBefore(e, n))
            : ((t = n), t.appendChild(e)),
          (n = n._reactRootContainer),
          n != null || t.onclick !== null || (t.onclick = Ps));
  else if (r !== 4 && ((e = e.child), e !== null))
    for (rc(e, t, n), e = e.sibling; e !== null; ) rc(e, t, n), (e = e.sibling);
}
function oc(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6)
    (e = e.stateNode), t ? n.insertBefore(e, t) : n.appendChild(e);
  else if (r !== 4 && ((e = e.child), e !== null))
    for (oc(e, t, n), e = e.sibling; e !== null; ) oc(e, t, n), (e = e.sibling);
}
var Te = null,
  xt = !1;
function zn(e, t, n) {
  for (n = n.child; n !== null; ) _f(e, t, n), (n = n.sibling);
}
function _f(e, t, n) {
  if (cn && typeof cn.onCommitFiberUnmount == "function")
    try {
      cn.onCommitFiberUnmount(na, n);
    } catch {}
  switch (n.tag) {
    case 5:
      ze || Ji(n, t);
    case 6:
      var r = Te,
        o = xt;
      (Te = null),
        zn(e, t, n),
        (Te = r),
        (xt = o),
        Te !== null &&
          (xt
            ? ((e = Te),
              (n = n.stateNode),
              e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n))
            : Te.removeChild(n.stateNode));
      break;
    case 18:
      Te !== null &&
        (xt
          ? ((e = Te),
            (n = n.stateNode),
            e.nodeType === 8
              ? Qa(e.parentNode, n)
              : e.nodeType === 1 && Qa(e, n),
            so(e))
          : Qa(Te, n.stateNode));
      break;
    case 4:
      (r = Te),
        (o = xt),
        (Te = n.stateNode.containerInfo),
        (xt = !0),
        zn(e, t, n),
        (Te = r),
        (xt = o);
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (
        !ze &&
        ((r = n.updateQueue), r !== null && ((r = r.lastEffect), r !== null))
      ) {
        o = r = r.next;
        do {
          var s = o,
            a = s.destroy;
          (s = s.tag),
            a !== void 0 && (s & 2 || s & 4) && nc(n, t, a),
            (o = o.next);
        } while (o !== r);
      }
      zn(e, t, n);
      break;
    case 1:
      if (
        !ze &&
        (Ji(n, t),
        (r = n.stateNode),
        typeof r.componentWillUnmount == "function")
      )
        try {
          (r.props = n.memoizedProps),
            (r.state = n.memoizedState),
            r.componentWillUnmount();
        } catch (l) {
          ue(n, t, l);
        }
      zn(e, t, n);
      break;
    case 21:
      zn(e, t, n);
      break;
    case 22:
      n.mode & 1
        ? ((ze = (r = ze) || n.memoizedState !== null), zn(e, t, n), (ze = r))
        : zn(e, t, n);
      break;
    default:
      zn(e, t, n);
  }
}
function Dd(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    n === null && (n = e.stateNode = new ky()),
      t.forEach(function (r) {
        var o = zy.bind(null, e, r);
        n.has(r) || (n.add(r), r.then(o, o));
      });
  }
}
function ht(e, t) {
  var n = t.deletions;
  if (n !== null)
    for (var r = 0; r < n.length; r++) {
      var o = n[r];
      try {
        var s = e,
          a = t,
          l = a;
        e: for (; l !== null; ) {
          switch (l.tag) {
            case 5:
              (Te = l.stateNode), (xt = !1);
              break e;
            case 3:
              (Te = l.stateNode.containerInfo), (xt = !0);
              break e;
            case 4:
              (Te = l.stateNode.containerInfo), (xt = !0);
              break e;
          }
          l = l.return;
        }
        if (Te === null) throw Error(R(160));
        _f(s, a, o), (Te = null), (xt = !1);
        var c = o.alternate;
        c !== null && (c.return = null), (o.return = null);
      } catch (u) {
        ue(o, t, u);
      }
    }
  if (t.subtreeFlags & 12854)
    for (t = t.child; t !== null; ) Ff(t, e), (t = t.sibling);
}
function Ff(e, t) {
  var n = e.alternate,
    r = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if ((ht(t, e), nn(e), r & 4)) {
        try {
          Kr(3, e, e.return), ua(3, e);
        } catch (k) {
          ue(e, e.return, k);
        }
        try {
          Kr(5, e, e.return);
        } catch (k) {
          ue(e, e.return, k);
        }
      }
      break;
    case 1:
      ht(t, e), nn(e), r & 512 && n !== null && Ji(n, n.return);
      break;
    case 5:
      if (
        (ht(t, e),
        nn(e),
        r & 512 && n !== null && Ji(n, n.return),
        e.flags & 32)
      ) {
        var o = e.stateNode;
        try {
          no(o, "");
        } catch (k) {
          ue(e, e.return, k);
        }
      }
      if (r & 4 && ((o = e.stateNode), o != null)) {
        var s = e.memoizedProps,
          a = n !== null ? n.memoizedProps : s,
          l = e.type,
          c = e.updateQueue;
        if (((e.updateQueue = null), c !== null))
          try {
            l === "input" && s.type === "radio" && s.name != null && lp(o, s),
              Pl(l, a);
            var u = Pl(l, s);
            for (a = 0; a < c.length; a += 2) {
              var h = c[a],
                d = c[a + 1];
              h === "style"
                ? pp(o, d)
                : h === "dangerouslySetInnerHTML"
                ? dp(o, d)
                : h === "children"
                ? no(o, d)
                : Ac(o, h, d, u);
            }
            switch (l) {
              case "input":
                Sl(o, s);
                break;
              case "textarea":
                cp(o, s);
                break;
              case "select":
                var m = o._wrapperState.wasMultiple;
                o._wrapperState.wasMultiple = !!s.multiple;
                var x = s.value;
                x != null
                  ? tr(o, !!s.multiple, x, !1)
                  : m !== !!s.multiple &&
                    (s.defaultValue != null
                      ? tr(o, !!s.multiple, s.defaultValue, !0)
                      : tr(o, !!s.multiple, s.multiple ? [] : "", !1));
            }
            o[ho] = s;
          } catch (k) {
            ue(e, e.return, k);
          }
      }
      break;
    case 6:
      if ((ht(t, e), nn(e), r & 4)) {
        if (e.stateNode === null) throw Error(R(162));
        (o = e.stateNode), (s = e.memoizedProps);
        try {
          o.nodeValue = s;
        } catch (k) {
          ue(e, e.return, k);
        }
      }
      break;
    case 3:
      if (
        (ht(t, e), nn(e), r & 4 && n !== null && n.memoizedState.isDehydrated)
      )
        try {
          so(t.containerInfo);
        } catch (k) {
          ue(e, e.return, k);
        }
      break;
    case 4:
      ht(t, e), nn(e);
      break;
    case 13:
      ht(t, e),
        nn(e),
        (o = e.child),
        o.flags & 8192 &&
          ((s = o.memoizedState !== null),
          (o.stateNode.isHidden = s),
          !s ||
            (o.alternate !== null && o.alternate.memoizedState !== null) ||
            (cu = he())),
        r & 4 && Dd(e);
      break;
    case 22:
      if (
        ((h = n !== null && n.memoizedState !== null),
        e.mode & 1 ? ((ze = (u = ze) || h), ht(t, e), (ze = u)) : ht(t, e),
        nn(e),
        r & 8192)
      ) {
        if (
          ((u = e.memoizedState !== null),
          (e.stateNode.isHidden = u) && !h && e.mode & 1)
        )
          for (O = e, h = e.child; h !== null; ) {
            for (d = O = h; O !== null; ) {
              switch (((m = O), (x = m.child), m.tag)) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Kr(4, m, m.return);
                  break;
                case 1:
                  Ji(m, m.return);
                  var j = m.stateNode;
                  if (typeof j.componentWillUnmount == "function") {
                    (r = m), (n = m.return);
                    try {
                      (t = r),
                        (j.props = t.memoizedProps),
                        (j.state = t.memoizedState),
                        j.componentWillUnmount();
                    } catch (k) {
                      ue(r, n, k);
                    }
                  }
                  break;
                case 5:
                  Ji(m, m.return);
                  break;
                case 22:
                  if (m.memoizedState !== null) {
                    Bd(d);
                    continue;
                  }
              }
              x !== null ? ((x.return = m), (O = x)) : Bd(d);
            }
            h = h.sibling;
          }
        e: for (h = null, d = e; ; ) {
          if (d.tag === 5) {
            if (h === null) {
              h = d;
              try {
                (o = d.stateNode),
                  u
                    ? ((s = o.style),
                      typeof s.setProperty == "function"
                        ? s.setProperty("display", "none", "important")
                        : (s.display = "none"))
                    : ((l = d.stateNode),
                      (c = d.memoizedProps.style),
                      (a =
                        c != null && c.hasOwnProperty("display")
                          ? c.display
                          : null),
                      (l.style.display = hp("display", a)));
              } catch (k) {
                ue(e, e.return, k);
              }
            }
          } else if (d.tag === 6) {
            if (h === null)
              try {
                d.stateNode.nodeValue = u ? "" : d.memoizedProps;
              } catch (k) {
                ue(e, e.return, k);
              }
          } else if (
            ((d.tag !== 22 && d.tag !== 23) ||
              d.memoizedState === null ||
              d === e) &&
            d.child !== null
          ) {
            (d.child.return = d), (d = d.child);
            continue;
          }
          if (d === e) break e;
          for (; d.sibling === null; ) {
            if (d.return === null || d.return === e) break e;
            h === d && (h = null), (d = d.return);
          }
          h === d && (h = null), (d.sibling.return = d.return), (d = d.sibling);
        }
      }
      break;
    case 19:
      ht(t, e), nn(e), r & 4 && Dd(e);
      break;
    case 21:
      break;
    default:
      ht(t, e), nn(e);
  }
}
function nn(e) {
  var t = e.flags;
  if (t & 2) {
    try {
      e: {
        for (var n = e.return; n !== null; ) {
          if ($f(n)) {
            var r = n;
            break e;
          }
          n = n.return;
        }
        throw Error(R(160));
      }
      switch (r.tag) {
        case 5:
          var o = r.stateNode;
          r.flags & 32 && (no(o, ""), (r.flags &= -33));
          var s = Md(e);
          oc(e, s, o);
          break;
        case 3:
        case 4:
          var a = r.stateNode.containerInfo,
            l = Md(e);
          rc(e, l, a);
          break;
        default:
          throw Error(R(161));
      }
    } catch (c) {
      ue(e, e.return, c);
    }
    e.flags &= -3;
  }
  t & 4096 && (e.flags &= -4097);
}
function Cy(e, t, n) {
  (O = e), Vf(e);
}
function Vf(e, t, n) {
  for (var r = (e.mode & 1) !== 0; O !== null; ) {
    var o = O,
      s = o.child;
    if (o.tag === 22 && r) {
      var a = o.memoizedState !== null || Qo;
      if (!a) {
        var l = o.alternate,
          c = (l !== null && l.memoizedState !== null) || ze;
        l = Qo;
        var u = ze;
        if (((Qo = a), (ze = c) && !u))
          for (O = o; O !== null; )
            (a = O),
              (c = a.child),
              a.tag === 22 && a.memoizedState !== null
                ? $d(o)
                : c !== null
                ? ((c.return = a), (O = c))
                : $d(o);
        for (; s !== null; ) (O = s), Vf(s), (s = s.sibling);
        (O = o), (Qo = l), (ze = u);
      }
      Od(e);
    } else
      o.subtreeFlags & 8772 && s !== null ? ((s.return = o), (O = s)) : Od(e);
  }
}
function Od(e) {
  for (; O !== null; ) {
    var t = O;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772)
          switch (t.tag) {
            case 0:
            case 11:
            case 15:
              ze || ua(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !ze)
                if (n === null) r.componentDidMount();
                else {
                  var o =
                    t.elementType === t.type
                      ? n.memoizedProps
                      : gt(t.type, n.memoizedProps);
                  r.componentDidUpdate(
                    o,
                    n.memoizedState,
                    r.__reactInternalSnapshotBeforeUpdate
                  );
                }
              var s = t.updateQueue;
              s !== null && jd(t, s, r);
              break;
            case 3:
              var a = t.updateQueue;
              if (a !== null) {
                if (((n = null), t.child !== null))
                  switch (t.child.tag) {
                    case 5:
                      n = t.child.stateNode;
                      break;
                    case 1:
                      n = t.child.stateNode;
                  }
                jd(t, a, n);
              }
              break;
            case 5:
              var l = t.stateNode;
              if (n === null && t.flags & 4) {
                n = l;
                var c = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    c.autoFocus && n.focus();
                    break;
                  case "img":
                    c.src && (n.src = c.src);
                }
              }
              break;
            case 6:
              break;
            case 4:
              break;
            case 12:
              break;
            case 13:
              if (t.memoizedState === null) {
                var u = t.alternate;
                if (u !== null) {
                  var h = u.memoizedState;
                  if (h !== null) {
                    var d = h.dehydrated;
                    d !== null && so(d);
                  }
                }
              }
              break;
            case 19:
            case 17:
            case 21:
            case 22:
            case 23:
            case 25:
              break;
            default:
              throw Error(R(163));
          }
        ze || (t.flags & 512 && ic(t));
      } catch (m) {
        ue(t, t.return, m);
      }
    }
    if (t === e) {
      O = null;
      break;
    }
    if (((n = t.sibling), n !== null)) {
      (n.return = t.return), (O = n);
      break;
    }
    O = t.return;
  }
}
function Bd(e) {
  for (; O !== null; ) {
    var t = O;
    if (t === e) {
      O = null;
      break;
    }
    var n = t.sibling;
    if (n !== null) {
      (n.return = t.return), (O = n);
      break;
    }
    O = t.return;
  }
}
function $d(e) {
  for (; O !== null; ) {
    var t = O;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            ua(4, t);
          } catch (c) {
            ue(t, n, c);
          }
          break;
        case 1:
          var r = t.stateNode;
          if (typeof r.componentDidMount == "function") {
            var o = t.return;
            try {
              r.componentDidMount();
            } catch (c) {
              ue(t, o, c);
            }
          }
          var s = t.return;
          try {
            ic(t);
          } catch (c) {
            ue(t, s, c);
          }
          break;
        case 5:
          var a = t.return;
          try {
            ic(t);
          } catch (c) {
            ue(t, a, c);
          }
      }
    } catch (c) {
      ue(t, t.return, c);
    }
    if (t === e) {
      O = null;
      break;
    }
    var l = t.sibling;
    if (l !== null) {
      (l.return = t.return), (O = l);
      break;
    }
    O = t.return;
  }
}
var Ey = Math.ceil,
  _s = Nn.ReactCurrentDispatcher,
  au = Nn.ReactCurrentOwner,
  at = Nn.ReactCurrentBatchConfig,
  X = 0,
  Ee = null,
  ge = null,
  Pe = 0,
  Qe = 0,
  Zi = ii(0),
  ve = 0,
  yo = null,
  wi = 0,
  da = 0,
  lu = 0,
  Jr = null,
  Fe = null,
  cu = 0,
  fr = 1 / 0,
  gn = null,
  Fs = !1,
  sc = null,
  qn = null,
  Yo = !1,
  _n = null,
  Vs = 0,
  Zr = 0,
  ac = null,
  hs = -1,
  ps = 0;
function Oe() {
  return X & 6 ? he() : hs !== -1 ? hs : (hs = he());
}
function Xn(e) {
  return e.mode & 1
    ? X & 2 && Pe !== 0
      ? Pe & -Pe
      : cy.transition !== null
      ? (ps === 0 && (ps = Cp()), ps)
      : ((e = J),
        e !== 0 || ((e = window.event), (e = e === void 0 ? 16 : Ip(e.type))),
        e)
    : 1;
}
function jt(e, t, n, r) {
  if (50 < Zr) throw ((Zr = 0), (ac = null), Error(R(185)));
  Eo(e, n, r),
    (!(X & 2) || e !== Ee) &&
      (e === Ee && (!(X & 2) && (da |= n), ve === 4 && Bn(e, Pe)),
      Ge(e, r),
      n === 1 && X === 0 && !(t.mode & 1) && ((fr = he() + 500), aa && ri()));
}
function Ge(e, t) {
  var n = e.callbackNode;
  cx(e, t);
  var r = Cs(e, e === Ee ? Pe : 0);
  if (r === 0)
    n !== null && Xu(n), (e.callbackNode = null), (e.callbackPriority = 0);
  else if (((t = r & -r), e.callbackPriority !== t)) {
    if ((n != null && Xu(n), t === 1))
      e.tag === 0 ? ly(_d.bind(null, e)) : Kp(_d.bind(null, e)),
        ry(function () {
          !(X & 6) && ri();
        }),
        (n = null);
    else {
      switch (Ep(r)) {
        case 1:
          n = Mc;
          break;
        case 4:
          n = kp;
          break;
        case 16:
          n = Ss;
          break;
        case 536870912:
          n = Sp;
          break;
        default:
          n = Ss;
      }
      n = Yf(n, Wf.bind(null, e));
    }
    (e.callbackPriority = t), (e.callbackNode = n);
  }
}
function Wf(e, t) {
  if (((hs = -1), (ps = 0), X & 6)) throw Error(R(327));
  var n = e.callbackNode;
  if (sr() && e.callbackNode !== n) return null;
  var r = Cs(e, e === Ee ? Pe : 0);
  if (r === 0) return null;
  if (r & 30 || r & e.expiredLanes || t) t = Ws(e, r);
  else {
    t = r;
    var o = X;
    X |= 2;
    var s = Hf();
    (Ee !== e || Pe !== t) && ((gn = null), (fr = he() + 500), hi(e, t));
    do
      try {
        Py();
        break;
      } catch (l) {
        Uf(e, l);
      }
    while (1);
    Xc(),
      (_s.current = s),
      (X = o),
      ge !== null ? (t = 0) : ((Ee = null), (Pe = 0), (t = ve));
  }
  if (t !== 0) {
    if (
      (t === 2 && ((o = Ll(e)), o !== 0 && ((r = o), (t = lc(e, o)))), t === 1)
    )
      throw ((n = yo), hi(e, 0), Bn(e, r), Ge(e, he()), n);
    if (t === 6) Bn(e, r);
    else {
      if (
        ((o = e.current.alternate),
        !(r & 30) &&
          !Ny(o) &&
          ((t = Ws(e, r)),
          t === 2 && ((s = Ll(e)), s !== 0 && ((r = s), (t = lc(e, s)))),
          t === 1))
      )
        throw ((n = yo), hi(e, 0), Bn(e, r), Ge(e, he()), n);
      switch (((e.finishedWork = o), (e.finishedLanes = r), t)) {
        case 0:
        case 1:
          throw Error(R(345));
        case 2:
          ai(e, Fe, gn);
          break;
        case 3:
          if (
            (Bn(e, r), (r & 130023424) === r && ((t = cu + 500 - he()), 10 < t))
          ) {
            if (Cs(e, 0) !== 0) break;
            if (((o = e.suspendedLanes), (o & r) !== r)) {
              Oe(), (e.pingedLanes |= e.suspendedLanes & o);
              break;
            }
            e.timeoutHandle = Vl(ai.bind(null, e, Fe, gn), t);
            break;
          }
          ai(e, Fe, gn);
          break;
        case 4:
          if ((Bn(e, r), (r & 4194240) === r)) break;
          for (t = e.eventTimes, o = -1; 0 < r; ) {
            var a = 31 - wt(r);
            (s = 1 << a), (a = t[a]), a > o && (o = a), (r &= ~s);
          }
          if (
            ((r = o),
            (r = he() - r),
            (r =
              (120 > r
                ? 120
                : 480 > r
                ? 480
                : 1080 > r
                ? 1080
                : 1920 > r
                ? 1920
                : 3e3 > r
                ? 3e3
                : 4320 > r
                ? 4320
                : 1960 * Ey(r / 1960)) - r),
            10 < r)
          ) {
            e.timeoutHandle = Vl(ai.bind(null, e, Fe, gn), r);
            break;
          }
          ai(e, Fe, gn);
          break;
        case 5:
          ai(e, Fe, gn);
          break;
        default:
          throw Error(R(329));
      }
    }
  }
  return Ge(e, he()), e.callbackNode === n ? Wf.bind(null, e) : null;
}
function lc(e, t) {
  var n = Jr;
  return (
    e.current.memoizedState.isDehydrated && (hi(e, t).flags |= 256),
    (e = Ws(e, t)),
    e !== 2 && ((t = Fe), (Fe = n), t !== null && cc(t)),
    e
  );
}
function cc(e) {
  Fe === null ? (Fe = e) : Fe.push.apply(Fe, e);
}
function Ny(e) {
  for (var t = e; ; ) {
    if (t.flags & 16384) {
      var n = t.updateQueue;
      if (n !== null && ((n = n.stores), n !== null))
        for (var r = 0; r < n.length; r++) {
          var o = n[r],
            s = o.getSnapshot;
          o = o.value;
          try {
            if (!kt(s(), o)) return !1;
          } catch {
            return !1;
          }
        }
    }
    if (((n = t.child), t.subtreeFlags & 16384 && n !== null))
      (n.return = t), (t = n);
    else {
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return !0;
        t = t.return;
      }
      (t.sibling.return = t.return), (t = t.sibling);
    }
  }
  return !0;
}
function Bn(e, t) {
  for (
    t &= ~lu,
      t &= ~da,
      e.suspendedLanes |= t,
      e.pingedLanes &= ~t,
      e = e.expirationTimes;
    0 < t;

  ) {
    var n = 31 - wt(t),
      r = 1 << n;
    (e[n] = -1), (t &= ~r);
  }
}
function _d(e) {
  if (X & 6) throw Error(R(327));
  sr();
  var t = Cs(e, 0);
  if (!(t & 1)) return Ge(e, he()), null;
  var n = Ws(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = Ll(e);
    r !== 0 && ((t = r), (n = lc(e, r)));
  }
  if (n === 1) throw ((n = yo), hi(e, 0), Bn(e, t), Ge(e, he()), n);
  if (n === 6) throw Error(R(345));
  return (
    (e.finishedWork = e.current.alternate),
    (e.finishedLanes = t),
    ai(e, Fe, gn),
    Ge(e, he()),
    null
  );
}
function uu(e, t) {
  var n = X;
  X |= 1;
  try {
    return e(t);
  } finally {
    (X = n), X === 0 && ((fr = he() + 500), aa && ri());
  }
}
function ji(e) {
  _n !== null && _n.tag === 0 && !(X & 6) && sr();
  var t = X;
  X |= 1;
  var n = at.transition,
    r = J;
  try {
    if (((at.transition = null), (J = 1), e)) return e();
  } finally {
    (J = r), (at.transition = n), (X = t), !(X & 6) && ri();
  }
}
function du() {
  (Qe = Zi.current), oe(Zi);
}
function hi(e, t) {
  (e.finishedWork = null), (e.finishedLanes = 0);
  var n = e.timeoutHandle;
  if ((n !== -1 && ((e.timeoutHandle = -1), iy(n)), ge !== null))
    for (n = ge.return; n !== null; ) {
      var r = n;
      switch ((Hc(r), r.tag)) {
        case 1:
          (r = r.type.childContextTypes), r != null && As();
          break;
        case 3:
          hr(), oe(Ue), oe(Le), eu();
          break;
        case 5:
          Zc(r);
          break;
        case 4:
          hr();
          break;
        case 13:
          oe(ae);
          break;
        case 19:
          oe(ae);
          break;
        case 10:
          Qc(r.type._context);
          break;
        case 22:
        case 23:
          du();
      }
      n = n.return;
    }
  if (
    ((Ee = e),
    (ge = e = Qn(e.current, null)),
    (Pe = Qe = t),
    (ve = 0),
    (yo = null),
    (lu = da = wi = 0),
    (Fe = Jr = null),
    ci !== null)
  ) {
    for (t = 0; t < ci.length; t++)
      if (((n = ci[t]), (r = n.interleaved), r !== null)) {
        n.interleaved = null;
        var o = r.next,
          s = n.pending;
        if (s !== null) {
          var a = s.next;
          (s.next = o), (r.next = a);
        }
        n.pending = r;
      }
    ci = null;
  }
  return e;
}
function Uf(e, t) {
  do {
    var n = ge;
    try {
      if ((Xc(), (cs.current = $s), Bs)) {
        for (var r = le.memoizedState; r !== null; ) {
          var o = r.queue;
          o !== null && (o.pending = null), (r = r.next);
        }
        Bs = !1;
      }
      if (
        ((vi = 0),
        (Se = ye = le = null),
        (Yr = !1),
        (mo = 0),
        (au.current = null),
        n === null || n.return === null)
      ) {
        (ve = 1), (yo = t), (ge = null);
        break;
      }
      e: {
        var s = e,
          a = n.return,
          l = n,
          c = t;
        if (
          ((t = Pe),
          (l.flags |= 32768),
          c !== null && typeof c == "object" && typeof c.then == "function")
        ) {
          var u = c,
            h = l,
            d = h.tag;
          if (!(h.mode & 1) && (d === 0 || d === 11 || d === 15)) {
            var m = h.alternate;
            m
              ? ((h.updateQueue = m.updateQueue),
                (h.memoizedState = m.memoizedState),
                (h.lanes = m.lanes))
              : ((h.updateQueue = null), (h.memoizedState = null));
          }
          var x = Nd(a);
          if (x !== null) {
            (x.flags &= -257),
              Td(x, a, l, s, t),
              x.mode & 1 && Ed(s, u, t),
              (t = x),
              (c = u);
            var j = t.updateQueue;
            if (j === null) {
              var k = new Set();
              k.add(c), (t.updateQueue = k);
            } else j.add(c);
            break e;
          } else {
            if (!(t & 1)) {
              Ed(s, u, t), hu();
              break e;
            }
            c = Error(R(426));
          }
        } else if (se && l.mode & 1) {
          var C = Nd(a);
          if (C !== null) {
            !(C.flags & 65536) && (C.flags |= 256),
              Td(C, a, l, s, t),
              Gc(pr(c, l));
            break e;
          }
        }
        (s = c = pr(c, l)),
          ve !== 4 && (ve = 2),
          Jr === null ? (Jr = [s]) : Jr.push(s),
          (s = a);
        do {
          switch (s.tag) {
            case 3:
              (s.flags |= 65536), (t &= -t), (s.lanes |= t);
              var p = Nf(s, c, t);
              wd(s, p);
              break e;
            case 1:
              l = c;
              var f = s.type,
                g = s.stateNode;
              if (
                !(s.flags & 128) &&
                (typeof f.getDerivedStateFromError == "function" ||
                  (g !== null &&
                    typeof g.componentDidCatch == "function" &&
                    (qn === null || !qn.has(g))))
              ) {
                (s.flags |= 65536), (t &= -t), (s.lanes |= t);
                var S = Tf(s, l, t);
                wd(s, S);
                break e;
              }
          }
          s = s.return;
        } while (s !== null);
      }
      qf(n);
    } catch (E) {
      (t = E), ge === n && n !== null && (ge = n = n.return);
      continue;
    }
    break;
  } while (1);
}
function Hf() {
  var e = _s.current;
  return (_s.current = $s), e === null ? $s : e;
}
function hu() {
  (ve === 0 || ve === 3 || ve === 2) && (ve = 4),
    Ee === null || (!(wi & 268435455) && !(da & 268435455)) || Bn(Ee, Pe);
}
function Ws(e, t) {
  var n = X;
  X |= 2;
  var r = Hf();
  (Ee !== e || Pe !== t) && ((gn = null), hi(e, t));
  do
    try {
      Ty();
      break;
    } catch (o) {
      Uf(e, o);
    }
  while (1);
  if ((Xc(), (X = n), (_s.current = r), ge !== null)) throw Error(R(261));
  return (Ee = null), (Pe = 0), ve;
}
function Ty() {
  for (; ge !== null; ) Gf(ge);
}
function Py() {
  for (; ge !== null && !ex(); ) Gf(ge);
}
function Gf(e) {
  var t = Qf(e.alternate, e, Qe);
  (e.memoizedProps = e.pendingProps),
    t === null ? qf(e) : (ge = t),
    (au.current = null);
}
function qf(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (((e = t.return), t.flags & 32768)) {
      if (((n = by(n, t)), n !== null)) {
        (n.flags &= 32767), (ge = n);
        return;
      }
      if (e !== null)
        (e.flags |= 32768), (e.subtreeFlags = 0), (e.deletions = null);
      else {
        (ve = 6), (ge = null);
        return;
      }
    } else if (((n = jy(n, t, Qe)), n !== null)) {
      ge = n;
      return;
    }
    if (((t = t.sibling), t !== null)) {
      ge = t;
      return;
    }
    ge = t = e;
  } while (t !== null);
  ve === 0 && (ve = 5);
}
function ai(e, t, n) {
  var r = J,
    o = at.transition;
  try {
    (at.transition = null), (J = 1), Ay(e, t, n, r);
  } finally {
    (at.transition = o), (J = r);
  }
  return null;
}
function Ay(e, t, n, r) {
  do sr();
  while (_n !== null);
  if (X & 6) throw Error(R(327));
  n = e.finishedWork;
  var o = e.finishedLanes;
  if (n === null) return null;
  if (((e.finishedWork = null), (e.finishedLanes = 0), n === e.current))
    throw Error(R(177));
  (e.callbackNode = null), (e.callbackPriority = 0);
  var s = n.lanes | n.childLanes;
  if (
    (ux(e, s),
    e === Ee && ((ge = Ee = null), (Pe = 0)),
    (!(n.subtreeFlags & 2064) && !(n.flags & 2064)) ||
      Yo ||
      ((Yo = !0),
      Yf(Ss, function () {
        return sr(), null;
      })),
    (s = (n.flags & 15990) !== 0),
    n.subtreeFlags & 15990 || s)
  ) {
    (s = at.transition), (at.transition = null);
    var a = J;
    J = 1;
    var l = X;
    (X |= 4),
      (au.current = null),
      Sy(e, n),
      Ff(n, e),
      Yx(_l),
      (Es = !!$l),
      (_l = $l = null),
      (e.current = n),
      Cy(n),
      tx(),
      (X = l),
      (J = a),
      (at.transition = s);
  } else e.current = n;
  if (
    (Yo && ((Yo = !1), (_n = e), (Vs = o)),
    (s = e.pendingLanes),
    s === 0 && (qn = null),
    rx(n.stateNode),
    Ge(e, he()),
    t !== null)
  )
    for (r = e.onRecoverableError, n = 0; n < t.length; n++)
      (o = t[n]), r(o.value, { componentStack: o.stack, digest: o.digest });
  if (Fs) throw ((Fs = !1), (e = sc), (sc = null), e);
  return (
    Vs & 1 && e.tag !== 0 && sr(),
    (s = e.pendingLanes),
    s & 1 ? (e === ac ? Zr++ : ((Zr = 0), (ac = e))) : (Zr = 0),
    ri(),
    null
  );
}
function sr() {
  if (_n !== null) {
    var e = Ep(Vs),
      t = at.transition,
      n = J;
    try {
      if (((at.transition = null), (J = 16 > e ? 16 : e), _n === null))
        var r = !1;
      else {
        if (((e = _n), (_n = null), (Vs = 0), X & 6)) throw Error(R(331));
        var o = X;
        for (X |= 4, O = e.current; O !== null; ) {
          var s = O,
            a = s.child;
          if (O.flags & 16) {
            var l = s.deletions;
            if (l !== null) {
              for (var c = 0; c < l.length; c++) {
                var u = l[c];
                for (O = u; O !== null; ) {
                  var h = O;
                  switch (h.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Kr(8, h, s);
                  }
                  var d = h.child;
                  if (d !== null) (d.return = h), (O = d);
                  else
                    for (; O !== null; ) {
                      h = O;
                      var m = h.sibling,
                        x = h.return;
                      if ((Bf(h), h === u)) {
                        O = null;
                        break;
                      }
                      if (m !== null) {
                        (m.return = x), (O = m);
                        break;
                      }
                      O = x;
                    }
                }
              }
              var j = s.alternate;
              if (j !== null) {
                var k = j.child;
                if (k !== null) {
                  j.child = null;
                  do {
                    var C = k.sibling;
                    (k.sibling = null), (k = C);
                  } while (k !== null);
                }
              }
              O = s;
            }
          }
          if (s.subtreeFlags & 2064 && a !== null) (a.return = s), (O = a);
          else
            e: for (; O !== null; ) {
              if (((s = O), s.flags & 2048))
                switch (s.tag) {
                  case 0:
                  case 11:
                  case 15:
                    Kr(9, s, s.return);
                }
              var p = s.sibling;
              if (p !== null) {
                (p.return = s.return), (O = p);
                break e;
              }
              O = s.return;
            }
        }
        var f = e.current;
        for (O = f; O !== null; ) {
          a = O;
          var g = a.child;
          if (a.subtreeFlags & 2064 && g !== null) (g.return = a), (O = g);
          else
            e: for (a = f; O !== null; ) {
              if (((l = O), l.flags & 2048))
                try {
                  switch (l.tag) {
                    case 0:
                    case 11:
                    case 15:
                      ua(9, l);
                  }
                } catch (E) {
                  ue(l, l.return, E);
                }
              if (l === a) {
                O = null;
                break e;
              }
              var S = l.sibling;
              if (S !== null) {
                (S.return = l.return), (O = S);
                break e;
              }
              O = l.return;
            }
        }
        if (
          ((X = o), ri(), cn && typeof cn.onPostCommitFiberRoot == "function")
        )
          try {
            cn.onPostCommitFiberRoot(na, e);
          } catch {}
        r = !0;
      }
      return r;
    } finally {
      (J = n), (at.transition = t);
    }
  }
  return !1;
}
function Fd(e, t, n) {
  (t = pr(n, t)),
    (t = Nf(e, t, 1)),
    (e = Gn(e, t, 1)),
    (t = Oe()),
    e !== null && (Eo(e, 1, t), Ge(e, t));
}
function ue(e, t, n) {
  if (e.tag === 3) Fd(e, e, n);
  else
    for (; t !== null; ) {
      if (t.tag === 3) {
        Fd(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (
          typeof t.type.getDerivedStateFromError == "function" ||
          (typeof r.componentDidCatch == "function" &&
            (qn === null || !qn.has(r)))
        ) {
          (e = pr(n, e)),
            (e = Tf(t, e, 1)),
            (t = Gn(t, e, 1)),
            (e = Oe()),
            t !== null && (Eo(t, 1, e), Ge(t, e));
          break;
        }
      }
      t = t.return;
    }
}
function Ry(e, t, n) {
  var r = e.pingCache;
  r !== null && r.delete(t),
    (t = Oe()),
    (e.pingedLanes |= e.suspendedLanes & n),
    Ee === e &&
      (Pe & n) === n &&
      (ve === 4 || (ve === 3 && (Pe & 130023424) === Pe && 500 > he() - cu)
        ? hi(e, 0)
        : (lu |= n)),
    Ge(e, t);
}
function Xf(e, t) {
  t === 0 &&
    (e.mode & 1
      ? ((t = _o), (_o <<= 1), !(_o & 130023424) && (_o = 4194304))
      : (t = 1));
  var n = Oe();
  (e = Cn(e, t)), e !== null && (Eo(e, t, n), Ge(e, n));
}
function Iy(e) {
  var t = e.memoizedState,
    n = 0;
  t !== null && (n = t.retryLane), Xf(e, n);
}
function zy(e, t) {
  var n = 0;
  switch (e.tag) {
    case 13:
      var r = e.stateNode,
        o = e.memoizedState;
      o !== null && (n = o.retryLane);
      break;
    case 19:
      r = e.stateNode;
      break;
    default:
      throw Error(R(314));
  }
  r !== null && r.delete(t), Xf(e, n);
}
var Qf;
Qf = function (e, t, n) {
  if (e !== null)
    if (e.memoizedProps !== t.pendingProps || Ue.current) Ve = !0;
    else {
      if (!(e.lanes & n) && !(t.flags & 128)) return (Ve = !1), wy(e, t, n);
      Ve = !!(e.flags & 131072);
    }
  else (Ve = !1), se && t.flags & 1048576 && Jp(t, zs, t.index);
  switch (((t.lanes = 0), t.tag)) {
    case 2:
      var r = t.type;
      ds(e, t), (e = t.pendingProps);
      var o = cr(t, Le.current);
      or(t, n), (o = nu(null, t, r, e, o, n));
      var s = iu();
      return (
        (t.flags |= 1),
        typeof o == "object" &&
        o !== null &&
        typeof o.render == "function" &&
        o.$$typeof === void 0
          ? ((t.tag = 1),
            (t.memoizedState = null),
            (t.updateQueue = null),
            He(r) ? ((s = !0), Rs(t)) : (s = !1),
            (t.memoizedState =
              o.state !== null && o.state !== void 0 ? o.state : null),
            Kc(t),
            (o.updater = ca),
            (t.stateNode = o),
            (o._reactInternals = t),
            Ql(t, r, e, n),
            (t = Jl(null, t, r, !0, s, n)))
          : ((t.tag = 0), se && s && Uc(t), De(null, t, o, n), (t = t.child)),
        t
      );
    case 16:
      r = t.elementType;
      e: {
        switch (
          (ds(e, t),
          (e = t.pendingProps),
          (o = r._init),
          (r = o(r._payload)),
          (t.type = r),
          (o = t.tag = My(r)),
          (e = gt(r, e)),
          o)
        ) {
          case 0:
            t = Kl(null, t, r, e, n);
            break e;
          case 1:
            t = Rd(null, t, r, e, n);
            break e;
          case 11:
            t = Pd(null, t, r, e, n);
            break e;
          case 14:
            t = Ad(null, t, r, gt(r.type, e), n);
            break e;
        }
        throw Error(R(306, r, ""));
      }
      return t;
    case 0:
      return (
        (r = t.type),
        (o = t.pendingProps),
        (o = t.elementType === r ? o : gt(r, o)),
        Kl(e, t, r, o, n)
      );
    case 1:
      return (
        (r = t.type),
        (o = t.pendingProps),
        (o = t.elementType === r ? o : gt(r, o)),
        Rd(e, t, r, o, n)
      );
    case 3:
      e: {
        if ((If(t), e === null)) throw Error(R(387));
        (r = t.pendingProps),
          (s = t.memoizedState),
          (o = s.element),
          of(e, t),
          Ds(t, r, null, n);
        var a = t.memoizedState;
        if (((r = a.element), s.isDehydrated))
          if (
            ((s = {
              element: r,
              isDehydrated: !1,
              cache: a.cache,
              pendingSuspenseBoundaries: a.pendingSuspenseBoundaries,
              transitions: a.transitions,
            }),
            (t.updateQueue.baseState = s),
            (t.memoizedState = s),
            t.flags & 256)
          ) {
            (o = pr(Error(R(423)), t)), (t = Id(e, t, r, n, o));
            break e;
          } else if (r !== o) {
            (o = pr(Error(R(424)), t)), (t = Id(e, t, r, n, o));
            break e;
          } else
            for (
              Ye = Hn(t.stateNode.containerInfo.firstChild),
                Ke = t,
                se = !0,
                yt = null,
                n = nf(t, null, r, n),
                t.child = n;
              n;

            )
              (n.flags = (n.flags & -3) | 4096), (n = n.sibling);
        else {
          if ((ur(), r === o)) {
            t = En(e, t, n);
            break e;
          }
          De(e, t, r, n);
        }
        t = t.child;
      }
      return t;
    case 5:
      return (
        sf(t),
        e === null && Gl(t),
        (r = t.type),
        (o = t.pendingProps),
        (s = e !== null ? e.memoizedProps : null),
        (a = o.children),
        Fl(r, o) ? (a = null) : s !== null && Fl(r, s) && (t.flags |= 32),
        Rf(e, t),
        De(e, t, a, n),
        t.child
      );
    case 6:
      return e === null && Gl(t), null;
    case 13:
      return zf(e, t, n);
    case 4:
      return (
        Jc(t, t.stateNode.containerInfo),
        (r = t.pendingProps),
        e === null ? (t.child = dr(t, null, r, n)) : De(e, t, r, n),
        t.child
      );
    case 11:
      return (
        (r = t.type),
        (o = t.pendingProps),
        (o = t.elementType === r ? o : gt(r, o)),
        Pd(e, t, r, o, n)
      );
    case 7:
      return De(e, t, t.pendingProps, n), t.child;
    case 8:
      return De(e, t, t.pendingProps.children, n), t.child;
    case 12:
      return De(e, t, t.pendingProps.children, n), t.child;
    case 10:
      e: {
        if (
          ((r = t.type._context),
          (o = t.pendingProps),
          (s = t.memoizedProps),
          (a = o.value),
          ne(Ls, r._currentValue),
          (r._currentValue = a),
          s !== null)
        )
          if (kt(s.value, a)) {
            if (s.children === o.children && !Ue.current) {
              t = En(e, t, n);
              break e;
            }
          } else
            for (s = t.child, s !== null && (s.return = t); s !== null; ) {
              var l = s.dependencies;
              if (l !== null) {
                a = s.child;
                for (var c = l.firstContext; c !== null; ) {
                  if (c.context === r) {
                    if (s.tag === 1) {
                      (c = jn(-1, n & -n)), (c.tag = 2);
                      var u = s.updateQueue;
                      if (u !== null) {
                        u = u.shared;
                        var h = u.pending;
                        h === null
                          ? (c.next = c)
                          : ((c.next = h.next), (h.next = c)),
                          (u.pending = c);
                      }
                    }
                    (s.lanes |= n),
                      (c = s.alternate),
                      c !== null && (c.lanes |= n),
                      ql(s.return, n, t),
                      (l.lanes |= n);
                    break;
                  }
                  c = c.next;
                }
              } else if (s.tag === 10) a = s.type === t.type ? null : s.child;
              else if (s.tag === 18) {
                if (((a = s.return), a === null)) throw Error(R(341));
                (a.lanes |= n),
                  (l = a.alternate),
                  l !== null && (l.lanes |= n),
                  ql(a, n, t),
                  (a = s.sibling);
              } else a = s.child;
              if (a !== null) a.return = s;
              else
                for (a = s; a !== null; ) {
                  if (a === t) {
                    a = null;
                    break;
                  }
                  if (((s = a.sibling), s !== null)) {
                    (s.return = a.return), (a = s);
                    break;
                  }
                  a = a.return;
                }
              s = a;
            }
        De(e, t, o.children, n), (t = t.child);
      }
      return t;
    case 9:
      return (
        (o = t.type),
        (r = t.pendingProps.children),
        or(t, n),
        (o = lt(o)),
        (r = r(o)),
        (t.flags |= 1),
        De(e, t, r, n),
        t.child
      );
    case 14:
      return (
        (r = t.type),
        (o = gt(r, t.pendingProps)),
        (o = gt(r.type, o)),
        Ad(e, t, r, o, n)
      );
    case 15:
      return Pf(e, t, t.type, t.pendingProps, n);
    case 17:
      return (
        (r = t.type),
        (o = t.pendingProps),
        (o = t.elementType === r ? o : gt(r, o)),
        ds(e, t),
        (t.tag = 1),
        He(r) ? ((e = !0), Rs(t)) : (e = !1),
        or(t, n),
        Ef(t, r, o),
        Ql(t, r, o, n),
        Jl(null, t, r, !0, e, n)
      );
    case 19:
      return Lf(e, t, n);
    case 22:
      return Af(e, t, n);
  }
  throw Error(R(156, t.tag));
};
function Yf(e, t) {
  return bp(e, t);
}
function Ly(e, t, n, r) {
  (this.tag = e),
    (this.key = n),
    (this.sibling =
      this.child =
      this.return =
      this.stateNode =
      this.type =
      this.elementType =
        null),
    (this.index = 0),
    (this.ref = null),
    (this.pendingProps = t),
    (this.dependencies =
      this.memoizedState =
      this.updateQueue =
      this.memoizedProps =
        null),
    (this.mode = r),
    (this.subtreeFlags = this.flags = 0),
    (this.deletions = null),
    (this.childLanes = this.lanes = 0),
    (this.alternate = null);
}
function st(e, t, n, r) {
  return new Ly(e, t, n, r);
}
function pu(e) {
  return (e = e.prototype), !(!e || !e.isReactComponent);
}
function My(e) {
  if (typeof e == "function") return pu(e) ? 1 : 0;
  if (e != null) {
    if (((e = e.$$typeof), e === Ic)) return 11;
    if (e === zc) return 14;
  }
  return 2;
}
function Qn(e, t) {
  var n = e.alternate;
  return (
    n === null
      ? ((n = st(e.tag, t, e.key, e.mode)),
        (n.elementType = e.elementType),
        (n.type = e.type),
        (n.stateNode = e.stateNode),
        (n.alternate = e),
        (e.alternate = n))
      : ((n.pendingProps = t),
        (n.type = e.type),
        (n.flags = 0),
        (n.subtreeFlags = 0),
        (n.deletions = null)),
    (n.flags = e.flags & 14680064),
    (n.childLanes = e.childLanes),
    (n.lanes = e.lanes),
    (n.child = e.child),
    (n.memoizedProps = e.memoizedProps),
    (n.memoizedState = e.memoizedState),
    (n.updateQueue = e.updateQueue),
    (t = e.dependencies),
    (n.dependencies =
      t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
    (n.sibling = e.sibling),
    (n.index = e.index),
    (n.ref = e.ref),
    n
  );
}
function fs(e, t, n, r, o, s) {
  var a = 2;
  if (((r = e), typeof e == "function")) pu(e) && (a = 1);
  else if (typeof e == "string") a = 5;
  else
    e: switch (e) {
      case Wi:
        return pi(n.children, o, s, t);
      case Rc:
        (a = 8), (o |= 8);
        break;
      case vl:
        return (
          (e = st(12, n, t, o | 2)), (e.elementType = vl), (e.lanes = s), e
        );
      case wl:
        return (e = st(13, n, t, o)), (e.elementType = wl), (e.lanes = s), e;
      case jl:
        return (e = st(19, n, t, o)), (e.elementType = jl), (e.lanes = s), e;
      case op:
        return ha(n, o, s, t);
      default:
        if (typeof e == "object" && e !== null)
          switch (e.$$typeof) {
            case ip:
              a = 10;
              break e;
            case rp:
              a = 9;
              break e;
            case Ic:
              a = 11;
              break e;
            case zc:
              a = 14;
              break e;
            case Mn:
              (a = 16), (r = null);
              break e;
          }
        throw Error(R(130, e == null ? e : typeof e, ""));
    }
  return (
    (t = st(a, n, t, o)), (t.elementType = e), (t.type = r), (t.lanes = s), t
  );
}
function pi(e, t, n, r) {
  return (e = st(7, e, r, t)), (e.lanes = n), e;
}
function ha(e, t, n, r) {
  return (
    (e = st(22, e, r, t)),
    (e.elementType = op),
    (e.lanes = n),
    (e.stateNode = { isHidden: !1 }),
    e
  );
}
function il(e, t, n) {
  return (e = st(6, e, null, t)), (e.lanes = n), e;
}
function rl(e, t, n) {
  return (
    (t = st(4, e.children !== null ? e.children : [], e.key, t)),
    (t.lanes = n),
    (t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation,
    }),
    t
  );
}
function Dy(e, t, n, r, o) {
  (this.tag = t),
    (this.containerInfo = e),
    (this.finishedWork =
      this.pingCache =
      this.current =
      this.pendingChildren =
        null),
    (this.timeoutHandle = -1),
    (this.callbackNode = this.pendingContext = this.context = null),
    (this.callbackPriority = 0),
    (this.eventTimes = Ba(0)),
    (this.expirationTimes = Ba(-1)),
    (this.entangledLanes =
      this.finishedLanes =
      this.mutableReadLanes =
      this.expiredLanes =
      this.pingedLanes =
      this.suspendedLanes =
      this.pendingLanes =
        0),
    (this.entanglements = Ba(0)),
    (this.identifierPrefix = r),
    (this.onRecoverableError = o),
    (this.mutableSourceEagerHydrationData = null);
}
function fu(e, t, n, r, o, s, a, l, c) {
  return (
    (e = new Dy(e, t, n, l, c)),
    t === 1 ? ((t = 1), s === !0 && (t |= 8)) : (t = 0),
    (s = st(3, null, null, t)),
    (e.current = s),
    (s.stateNode = e),
    (s.memoizedState = {
      element: r,
      isDehydrated: n,
      cache: null,
      transitions: null,
      pendingSuspenseBoundaries: null,
    }),
    Kc(s),
    e
  );
}
function Oy(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return {
    $$typeof: Vi,
    key: r == null ? null : "" + r,
    children: e,
    containerInfo: t,
    implementation: n,
  };
}
function Kf(e) {
  if (!e) return Jn;
  e = e._reactInternals;
  e: {
    if (Ci(e) !== e || e.tag !== 1) throw Error(R(170));
    var t = e;
    do {
      switch (t.tag) {
        case 3:
          t = t.stateNode.context;
          break e;
        case 1:
          if (He(t.type)) {
            t = t.stateNode.__reactInternalMemoizedMergedChildContext;
            break e;
          }
      }
      t = t.return;
    } while (t !== null);
    throw Error(R(171));
  }
  if (e.tag === 1) {
    var n = e.type;
    if (He(n)) return Yp(e, n, t);
  }
  return t;
}
function Jf(e, t, n, r, o, s, a, l, c) {
  return (
    (e = fu(n, r, !0, e, o, s, a, l, c)),
    (e.context = Kf(null)),
    (n = e.current),
    (r = Oe()),
    (o = Xn(n)),
    (s = jn(r, o)),
    (s.callback = t ?? null),
    Gn(n, s, o),
    (e.current.lanes = o),
    Eo(e, o, r),
    Ge(e, r),
    e
  );
}
function pa(e, t, n, r) {
  var o = t.current,
    s = Oe(),
    a = Xn(o);
  return (
    (n = Kf(n)),
    t.context === null ? (t.context = n) : (t.pendingContext = n),
    (t = jn(s, a)),
    (t.payload = { element: e }),
    (r = r === void 0 ? null : r),
    r !== null && (t.callback = r),
    (e = Gn(o, t, a)),
    e !== null && (jt(e, o, a, s), ls(e, o, a)),
    a
  );
}
function Us(e) {
  if (((e = e.current), !e.child)) return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function Vd(e, t) {
  if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function mu(e, t) {
  Vd(e, t), (e = e.alternate) && Vd(e, t);
}
function By() {
  return null;
}
var Zf =
  typeof reportError == "function"
    ? reportError
    : function (e) {
        console.error(e);
      };
function gu(e) {
  this._internalRoot = e;
}
fa.prototype.render = gu.prototype.render = function (e) {
  var t = this._internalRoot;
  if (t === null) throw Error(R(409));
  pa(e, t, null, null);
};
fa.prototype.unmount = gu.prototype.unmount = function () {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    ji(function () {
      pa(null, e, null, null);
    }),
      (t[Sn] = null);
  }
};
function fa(e) {
  this._internalRoot = e;
}
fa.prototype.unstable_scheduleHydration = function (e) {
  if (e) {
    var t = Pp();
    e = { blockedOn: null, target: e, priority: t };
    for (var n = 0; n < On.length && t !== 0 && t < On[n].priority; n++);
    On.splice(n, 0, e), n === 0 && Rp(e);
  }
};
function xu(e) {
  return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
}
function ma(e) {
  return !(
    !e ||
    (e.nodeType !== 1 &&
      e.nodeType !== 9 &&
      e.nodeType !== 11 &&
      (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
  );
}
function Wd() {}
function $y(e, t, n, r, o) {
  if (o) {
    if (typeof r == "function") {
      var s = r;
      r = function () {
        var u = Us(a);
        s.call(u);
      };
    }
    var a = Jf(t, r, e, 0, null, !1, !1, "", Wd);
    return (
      (e._reactRootContainer = a),
      (e[Sn] = a.current),
      co(e.nodeType === 8 ? e.parentNode : e),
      ji(),
      a
    );
  }
  for (; (o = e.lastChild); ) e.removeChild(o);
  if (typeof r == "function") {
    var l = r;
    r = function () {
      var u = Us(c);
      l.call(u);
    };
  }
  var c = fu(e, 0, !1, null, null, !1, !1, "", Wd);
  return (
    (e._reactRootContainer = c),
    (e[Sn] = c.current),
    co(e.nodeType === 8 ? e.parentNode : e),
    ji(function () {
      pa(t, c, n, r);
    }),
    c
  );
}
function ga(e, t, n, r, o) {
  var s = n._reactRootContainer;
  if (s) {
    var a = s;
    if (typeof o == "function") {
      var l = o;
      o = function () {
        var c = Us(a);
        l.call(c);
      };
    }
    pa(t, a, e, o);
  } else a = $y(n, t, e, o, r);
  return Us(a);
}
Np = function (e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = Vr(t.pendingLanes);
        n !== 0 &&
          (Dc(t, n | 1), Ge(t, he()), !(X & 6) && ((fr = he() + 500), ri()));
      }
      break;
    case 13:
      ji(function () {
        var r = Cn(e, 1);
        if (r !== null) {
          var o = Oe();
          jt(r, e, 1, o);
        }
      }),
        mu(e, 1);
  }
};
Oc = function (e) {
  if (e.tag === 13) {
    var t = Cn(e, 134217728);
    if (t !== null) {
      var n = Oe();
      jt(t, e, 134217728, n);
    }
    mu(e, 134217728);
  }
};
Tp = function (e) {
  if (e.tag === 13) {
    var t = Xn(e),
      n = Cn(e, t);
    if (n !== null) {
      var r = Oe();
      jt(n, e, t, r);
    }
    mu(e, t);
  }
};
Pp = function () {
  return J;
};
Ap = function (e, t) {
  var n = J;
  try {
    return (J = e), t();
  } finally {
    J = n;
  }
};
Rl = function (e, t, n) {
  switch (t) {
    case "input":
      if ((Sl(e, n), (t = n.name), n.type === "radio" && t != null)) {
        for (n = e; n.parentNode; ) n = n.parentNode;
        for (
          n = n.querySelectorAll(
            "input[name=" + JSON.stringify("" + t) + '][type="radio"]'
          ),
            t = 0;
          t < n.length;
          t++
        ) {
          var r = n[t];
          if (r !== e && r.form === e.form) {
            var o = sa(r);
            if (!o) throw Error(R(90));
            ap(r), Sl(r, o);
          }
        }
      }
      break;
    case "textarea":
      cp(e, n);
      break;
    case "select":
      (t = n.value), t != null && tr(e, !!n.multiple, t, !1);
  }
};
gp = uu;
xp = ji;
var _y = { usingClientEntryPoint: !1, Events: [To, qi, sa, fp, mp, uu] },
  Dr = {
    findFiberByHostInstance: li,
    bundleType: 0,
    version: "18.3.1",
    rendererPackageName: "react-dom",
  },
  Fy = {
    bundleType: Dr.bundleType,
    version: Dr.version,
    rendererPackageName: Dr.rendererPackageName,
    rendererConfig: Dr.rendererConfig,
    overrideHookState: null,
    overrideHookStateDeletePath: null,
    overrideHookStateRenamePath: null,
    overrideProps: null,
    overridePropsDeletePath: null,
    overridePropsRenamePath: null,
    setErrorHandler: null,
    setSuspenseHandler: null,
    scheduleUpdate: null,
    currentDispatcherRef: Nn.ReactCurrentDispatcher,
    findHostInstanceByFiber: function (e) {
      return (e = wp(e)), e === null ? null : e.stateNode;
    },
    findFiberByHostInstance: Dr.findFiberByHostInstance || By,
    findHostInstancesForRefresh: null,
    scheduleRefresh: null,
    scheduleRoot: null,
    setRefreshHandler: null,
    getCurrentFiber: null,
    reconcilerVersion: "18.3.1-next-f1338f8080-20240426",
  };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var Ko = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!Ko.isDisabled && Ko.supportsFiber)
    try {
      (na = Ko.inject(Fy)), (cn = Ko);
    } catch {}
}
nt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = _y;
nt.createPortal = function (e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!xu(t)) throw Error(R(200));
  return Oy(e, t, null, n);
};
nt.createRoot = function (e, t) {
  if (!xu(e)) throw Error(R(299));
  var n = !1,
    r = "",
    o = Zf;
  return (
    t != null &&
      (t.unstable_strictMode === !0 && (n = !0),
      t.identifierPrefix !== void 0 && (r = t.identifierPrefix),
      t.onRecoverableError !== void 0 && (o = t.onRecoverableError)),
    (t = fu(e, 1, !1, null, null, n, !1, r, o)),
    (e[Sn] = t.current),
    co(e.nodeType === 8 ? e.parentNode : e),
    new gu(t)
  );
};
nt.findDOMNode = function (e) {
  if (e == null) return null;
  if (e.nodeType === 1) return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function"
      ? Error(R(188))
      : ((e = Object.keys(e).join(",")), Error(R(268, e)));
  return (e = wp(t)), (e = e === null ? null : e.stateNode), e;
};
nt.flushSync = function (e) {
  return ji(e);
};
nt.hydrate = function (e, t, n) {
  if (!ma(t)) throw Error(R(200));
  return ga(null, e, t, !0, n);
};
nt.hydrateRoot = function (e, t, n) {
  if (!xu(e)) throw Error(R(405));
  var r = (n != null && n.hydratedSources) || null,
    o = !1,
    s = "",
    a = Zf;
  if (
    (n != null &&
      (n.unstable_strictMode === !0 && (o = !0),
      n.identifierPrefix !== void 0 && (s = n.identifierPrefix),
      n.onRecoverableError !== void 0 && (a = n.onRecoverableError)),
    (t = Jf(t, null, e, 1, n ?? null, o, !1, s, a)),
    (e[Sn] = t.current),
    co(e),
    r)
  )
    for (e = 0; e < r.length; e++)
      (n = r[e]),
        (o = n._getVersion),
        (o = o(n._source)),
        t.mutableSourceEagerHydrationData == null
          ? (t.mutableSourceEagerHydrationData = [n, o])
          : t.mutableSourceEagerHydrationData.push(n, o);
  return new fa(t);
};
nt.render = function (e, t, n) {
  if (!ma(t)) throw Error(R(200));
  return ga(null, e, t, !1, n);
};
nt.unmountComponentAtNode = function (e) {
  if (!ma(e)) throw Error(R(40));
  return e._reactRootContainer
    ? (ji(function () {
        ga(null, null, e, !1, function () {
          (e._reactRootContainer = null), (e[Sn] = null);
        });
      }),
      !0)
    : !1;
};
nt.unstable_batchedUpdates = uu;
nt.unstable_renderSubtreeIntoContainer = function (e, t, n, r) {
  if (!ma(n)) throw Error(R(200));
  if (e == null || e._reactInternals === void 0) throw Error(R(38));
  return ga(e, t, n, !1, r);
};
nt.version = "18.3.1-next-f1338f8080-20240426";
function em() {
  if (
    !(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    )
  )
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(em);
    } catch (e) {
      console.error(e);
    }
}
em(), (Zh.exports = nt);
var yu = Zh.exports,
  Ud = yu;
(xl.createRoot = Ud.createRoot), (xl.hydrateRoot = Ud.hydrateRoot);
/**
 * @remix-run/router v1.16.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */ function vo() {
  return (
    (vo = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
              Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    vo.apply(this, arguments)
  );
}
var Fn;
(function (e) {
  (e.Pop = "POP"), (e.Push = "PUSH"), (e.Replace = "REPLACE");
})(Fn || (Fn = {}));
const Hd = "popstate";
function Vy(e) {
  e === void 0 && (e = {});
  function t(r, o) {
    let { pathname: s, search: a, hash: l } = r.location;
    return uc(
      "",
      { pathname: s, search: a, hash: l },
      (o.state && o.state.usr) || null,
      (o.state && o.state.key) || "default"
    );
  }
  function n(r, o) {
    return typeof o == "string" ? o : Hs(o);
  }
  return Uy(t, n, null, e);
}
function xe(e, t) {
  if (e === !1 || e === null || typeof e > "u") throw new Error(t);
}
function tm(e, t) {
  if (!e) {
    typeof console < "u" && console.warn(t);
    try {
      throw new Error(t);
    } catch {}
  }
}
function Wy() {
  return Math.random().toString(36).substr(2, 8);
}
function Gd(e, t) {
  return { usr: e.state, key: e.key, idx: t };
}
function uc(e, t, n, r) {
  return (
    n === void 0 && (n = null),
    vo(
      { pathname: typeof e == "string" ? e : e.pathname, search: "", hash: "" },
      typeof t == "string" ? Cr(t) : t,
      { state: n, key: (t && t.key) || r || Wy() }
    )
  );
}
function Hs(e) {
  let { pathname: t = "/", search: n = "", hash: r = "" } = e;
  return (
    n && n !== "?" && (t += n.charAt(0) === "?" ? n : "?" + n),
    r && r !== "#" && (t += r.charAt(0) === "#" ? r : "#" + r),
    t
  );
}
function Cr(e) {
  let t = {};
  if (e) {
    let n = e.indexOf("#");
    n >= 0 && ((t.hash = e.substr(n)), (e = e.substr(0, n)));
    let r = e.indexOf("?");
    r >= 0 && ((t.search = e.substr(r)), (e = e.substr(0, r))),
      e && (t.pathname = e);
  }
  return t;
}
function Uy(e, t, n, r) {
  r === void 0 && (r = {});
  let { window: o = document.defaultView, v5Compat: s = !1 } = r,
    a = o.history,
    l = Fn.Pop,
    c = null,
    u = h();
  u == null && ((u = 0), a.replaceState(vo({}, a.state, { idx: u }), ""));
  function h() {
    return (a.state || { idx: null }).idx;
  }
  function d() {
    l = Fn.Pop;
    let C = h(),
      p = C == null ? null : C - u;
    (u = C), c && c({ action: l, location: k.location, delta: p });
  }
  function m(C, p) {
    l = Fn.Push;
    let f = uc(k.location, C, p);
    n && n(f, C), (u = h() + 1);
    let g = Gd(f, u),
      S = k.createHref(f);
    try {
      a.pushState(g, "", S);
    } catch (E) {
      if (E instanceof DOMException && E.name === "DataCloneError") throw E;
      o.location.assign(S);
    }
    s && c && c({ action: l, location: k.location, delta: 1 });
  }
  function x(C, p) {
    l = Fn.Replace;
    let f = uc(k.location, C, p);
    n && n(f, C), (u = h());
    let g = Gd(f, u),
      S = k.createHref(f);
    a.replaceState(g, "", S),
      s && c && c({ action: l, location: k.location, delta: 0 });
  }
  function j(C) {
    let p = o.location.origin !== "null" ? o.location.origin : o.location.href,
      f = typeof C == "string" ? C : Hs(C);
    return (
      (f = f.replace(/ $/, "%20")),
      xe(
        p,
        "No window.location.(origin|href) available to create URL for href: " +
          f
      ),
      new URL(f, p)
    );
  }
  let k = {
    get action() {
      return l;
    },
    get location() {
      return e(o, a);
    },
    listen(C) {
      if (c) throw new Error("A history only accepts one active listener");
      return (
        o.addEventListener(Hd, d),
        (c = C),
        () => {
          o.removeEventListener(Hd, d), (c = null);
        }
      );
    },
    createHref(C) {
      return t(o, C);
    },
    createURL: j,
    encodeLocation(C) {
      let p = j(C);
      return { pathname: p.pathname, search: p.search, hash: p.hash };
    },
    push: m,
    replace: x,
    go(C) {
      return a.go(C);
    },
  };
  return k;
}
var qd;
(function (e) {
  (e.data = "data"),
    (e.deferred = "deferred"),
    (e.redirect = "redirect"),
    (e.error = "error");
})(qd || (qd = {}));
function Hy(e, t, n) {
  n === void 0 && (n = "/");
  let r = typeof t == "string" ? Cr(t) : t,
    o = vu(r.pathname || "/", n);
  if (o == null) return null;
  let s = nm(e);
  Gy(s);
  let a = null;
  for (let l = 0; a == null && l < s.length; ++l) {
    let c = r0(o);
    a = t0(s[l], c);
  }
  return a;
}
function nm(e, t, n, r) {
  t === void 0 && (t = []), n === void 0 && (n = []), r === void 0 && (r = "");
  let o = (s, a, l) => {
    let c = {
      relativePath: l === void 0 ? s.path || "" : l,
      caseSensitive: s.caseSensitive === !0,
      childrenIndex: a,
      route: s,
    };
    c.relativePath.startsWith("/") &&
      (xe(
        c.relativePath.startsWith(r),
        'Absolute route path "' +
          c.relativePath +
          '" nested under path ' +
          ('"' + r + '" is not valid. An absolute child route path ') +
          "must start with the combined path of all its parent routes."
      ),
      (c.relativePath = c.relativePath.slice(r.length)));
    let u = Yn([r, c.relativePath]),
      h = n.concat(c);
    s.children &&
      s.children.length > 0 &&
      (xe(
        s.index !== !0,
        "Index routes must not have child routes. Please remove " +
          ('all child routes from route path "' + u + '".')
      ),
      nm(s.children, t, h, u)),
      !(s.path == null && !s.index) &&
        t.push({ path: u, score: Zy(u, s.index), routesMeta: h });
  };
  return (
    e.forEach((s, a) => {
      var l;
      if (s.path === "" || !((l = s.path) != null && l.includes("?"))) o(s, a);
      else for (let c of im(s.path)) o(s, a, c);
    }),
    t
  );
}
function im(e) {
  let t = e.split("/");
  if (t.length === 0) return [];
  let [n, ...r] = t,
    o = n.endsWith("?"),
    s = n.replace(/\?$/, "");
  if (r.length === 0) return o ? [s, ""] : [s];
  let a = im(r.join("/")),
    l = [];
  return (
    l.push(...a.map((c) => (c === "" ? s : [s, c].join("/")))),
    o && l.push(...a),
    l.map((c) => (e.startsWith("/") && c === "" ? "/" : c))
  );
}
function Gy(e) {
  e.sort((t, n) =>
    t.score !== n.score
      ? n.score - t.score
      : e0(
          t.routesMeta.map((r) => r.childrenIndex),
          n.routesMeta.map((r) => r.childrenIndex)
        )
  );
}
const qy = /^:[\w-]+$/,
  Xy = 3,
  Qy = 2,
  Yy = 1,
  Ky = 10,
  Jy = -2,
  Xd = (e) => e === "*";
function Zy(e, t) {
  let n = e.split("/"),
    r = n.length;
  return (
    n.some(Xd) && (r += Jy),
    t && (r += Qy),
    n
      .filter((o) => !Xd(o))
      .reduce((o, s) => o + (qy.test(s) ? Xy : s === "" ? Yy : Ky), r)
  );
}
function e0(e, t) {
  return e.length === t.length && e.slice(0, -1).every((r, o) => r === t[o])
    ? e[e.length - 1] - t[t.length - 1]
    : 0;
}
function t0(e, t) {
  let { routesMeta: n } = e,
    r = {},
    o = "/",
    s = [];
  for (let a = 0; a < n.length; ++a) {
    let l = n[a],
      c = a === n.length - 1,
      u = o === "/" ? t : t.slice(o.length) || "/",
      h = n0(
        { path: l.relativePath, caseSensitive: l.caseSensitive, end: c },
        u
      );
    if (!h) return null;
    Object.assign(r, h.params);
    let d = l.route;
    s.push({
      params: r,
      pathname: Yn([o, h.pathname]),
      pathnameBase: l0(Yn([o, h.pathnameBase])),
      route: d,
    }),
      h.pathnameBase !== "/" && (o = Yn([o, h.pathnameBase]));
  }
  return s;
}
function n0(e, t) {
  typeof e == "string" && (e = { path: e, caseSensitive: !1, end: !0 });
  let [n, r] = i0(e.path, e.caseSensitive, e.end),
    o = t.match(n);
  if (!o) return null;
  let s = o[0],
    a = s.replace(/(.)\/+$/, "$1"),
    l = o.slice(1);
  return {
    params: r.reduce((u, h, d) => {
      let { paramName: m, isOptional: x } = h;
      if (m === "*") {
        let k = l[d] || "";
        a = s.slice(0, s.length - k.length).replace(/(.)\/+$/, "$1");
      }
      const j = l[d];
      return (
        x && !j ? (u[m] = void 0) : (u[m] = (j || "").replace(/%2F/g, "/")), u
      );
    }, {}),
    pathname: s,
    pathnameBase: a,
    pattern: e,
  };
}
function i0(e, t, n) {
  t === void 0 && (t = !1),
    n === void 0 && (n = !0),
    tm(
      e === "*" || !e.endsWith("*") || e.endsWith("/*"),
      'Route path "' +
        e +
        '" will be treated as if it were ' +
        ('"' + e.replace(/\*$/, "/*") + '" because the `*` character must ') +
        "always follow a `/` in the pattern. To get rid of this warning, " +
        ('please change the route path to "' + e.replace(/\*$/, "/*") + '".')
    );
  let r = [],
    o =
      "^" +
      e
        .replace(/\/*\*?$/, "")
        .replace(/^\/*/, "/")
        .replace(/[\\.*+^${}|()[\]]/g, "\\$&")
        .replace(
          /\/:([\w-]+)(\?)?/g,
          (a, l, c) => (
            r.push({ paramName: l, isOptional: c != null }),
            c ? "/?([^\\/]+)?" : "/([^\\/]+)"
          )
        );
  return (
    e.endsWith("*")
      ? (r.push({ paramName: "*" }),
        (o += e === "*" || e === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$"))
      : n
      ? (o += "\\/*$")
      : e !== "" && e !== "/" && (o += "(?:(?=\\/|$))"),
    [new RegExp(o, t ? void 0 : "i"), r]
  );
}
function r0(e) {
  try {
    return e
      .split("/")
      .map((t) => decodeURIComponent(t).replace(/\//g, "%2F"))
      .join("/");
  } catch (t) {
    return (
      tm(
        !1,
        'The URL path "' +
          e +
          '" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent ' +
          ("encoding (" + t + ").")
      ),
      e
    );
  }
}
function vu(e, t) {
  if (t === "/") return e;
  if (!e.toLowerCase().startsWith(t.toLowerCase())) return null;
  let n = t.endsWith("/") ? t.length - 1 : t.length,
    r = e.charAt(n);
  return r && r !== "/" ? null : e.slice(n) || "/";
}
function o0(e, t) {
  t === void 0 && (t = "/");
  let {
    pathname: n,
    search: r = "",
    hash: o = "",
  } = typeof e == "string" ? Cr(e) : e;
  return {
    pathname: n ? (n.startsWith("/") ? n : s0(n, t)) : t,
    search: c0(r),
    hash: u0(o),
  };
}
function s0(e, t) {
  let n = t.replace(/\/+$/, "").split("/");
  return (
    e.split("/").forEach((o) => {
      o === ".." ? n.length > 1 && n.pop() : o !== "." && n.push(o);
    }),
    n.length > 1 ? n.join("/") : "/"
  );
}
function ol(e, t, n, r) {
  return (
    "Cannot include a '" +
    e +
    "' character in a manually specified " +
    ("`to." +
      t +
      "` field [" +
      JSON.stringify(r) +
      "].  Please separate it out to the ") +
    ("`to." + n + "` field. Alternatively you may provide the full path as ") +
    'a string in <Link to="..."> and the router will parse it for you.'
  );
}
function a0(e) {
  return e.filter(
    (t, n) => n === 0 || (t.route.path && t.route.path.length > 0)
  );
}
function rm(e, t) {
  let n = a0(e);
  return t
    ? n.map((r, o) => (o === e.length - 1 ? r.pathname : r.pathnameBase))
    : n.map((r) => r.pathnameBase);
}
function om(e, t, n, r) {
  r === void 0 && (r = !1);
  let o;
  typeof e == "string"
    ? (o = Cr(e))
    : ((o = vo({}, e)),
      xe(
        !o.pathname || !o.pathname.includes("?"),
        ol("?", "pathname", "search", o)
      ),
      xe(
        !o.pathname || !o.pathname.includes("#"),
        ol("#", "pathname", "hash", o)
      ),
      xe(!o.search || !o.search.includes("#"), ol("#", "search", "hash", o)));
  let s = e === "" || o.pathname === "",
    a = s ? "/" : o.pathname,
    l;
  if (a == null) l = n;
  else {
    let d = t.length - 1;
    if (!r && a.startsWith("..")) {
      let m = a.split("/");
      for (; m[0] === ".."; ) m.shift(), (d -= 1);
      o.pathname = m.join("/");
    }
    l = d >= 0 ? t[d] : "/";
  }
  let c = o0(o, l),
    u = a && a !== "/" && a.endsWith("/"),
    h = (s || a === ".") && n.endsWith("/");
  return !c.pathname.endsWith("/") && (u || h) && (c.pathname += "/"), c;
}
const Yn = (e) => e.join("/").replace(/\/\/+/g, "/"),
  l0 = (e) => e.replace(/\/+$/, "").replace(/^\/*/, "/"),
  c0 = (e) => (!e || e === "?" ? "" : e.startsWith("?") ? e : "?" + e),
  u0 = (e) => (!e || e === "#" ? "" : e.startsWith("#") ? e : "#" + e);
function d0(e) {
  return (
    e != null &&
    typeof e.status == "number" &&
    typeof e.statusText == "string" &&
    typeof e.internal == "boolean" &&
    "data" in e
  );
}
const sm = ["post", "put", "patch", "delete"];
new Set(sm);
const h0 = ["get", ...sm];
new Set(h0);
/**
 * React Router v6.23.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */ function wo() {
  return (
    (wo = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
              Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    wo.apply(this, arguments)
  );
}
const wu = y.createContext(null),
  p0 = y.createContext(null),
  Ei = y.createContext(null),
  xa = y.createContext(null),
  Ni = y.createContext({ outlet: null, matches: [], isDataRoute: !1 }),
  am = y.createContext(null);
function f0(e, t) {
  let { relative: n } = t === void 0 ? {} : t;
  Ao() || xe(!1);
  let { basename: r, navigator: o } = y.useContext(Ei),
    { hash: s, pathname: a, search: l } = cm(e, { relative: n }),
    c = a;
  return (
    r !== "/" && (c = a === "/" ? r : Yn([r, a])),
    o.createHref({ pathname: c, search: l, hash: s })
  );
}
function Ao() {
  return y.useContext(xa) != null;
}
function Ro() {
  return Ao() || xe(!1), y.useContext(xa).location;
}
function lm(e) {
  y.useContext(Ei).static || y.useLayoutEffect(e);
}
function m0() {
  let { isDataRoute: e } = y.useContext(Ni);
  return e ? T0() : g0();
}
function g0() {
  Ao() || xe(!1);
  let e = y.useContext(wu),
    { basename: t, future: n, navigator: r } = y.useContext(Ei),
    { matches: o } = y.useContext(Ni),
    { pathname: s } = Ro(),
    a = JSON.stringify(rm(o, n.v7_relativeSplatPath)),
    l = y.useRef(!1);
  return (
    lm(() => {
      l.current = !0;
    }),
    y.useCallback(
      function (u, h) {
        if ((h === void 0 && (h = {}), !l.current)) return;
        if (typeof u == "number") {
          r.go(u);
          return;
        }
        let d = om(u, JSON.parse(a), s, h.relative === "path");
        e == null &&
          t !== "/" &&
          (d.pathname = d.pathname === "/" ? t : Yn([t, d.pathname])),
          (h.replace ? r.replace : r.push)(d, h.state, h);
      },
      [t, r, a, s, e]
    )
  );
}
function cm(e, t) {
  let { relative: n } = t === void 0 ? {} : t,
    { future: r } = y.useContext(Ei),
    { matches: o } = y.useContext(Ni),
    { pathname: s } = Ro(),
    a = JSON.stringify(rm(o, r.v7_relativeSplatPath));
  return y.useMemo(() => om(e, JSON.parse(a), s, n === "path"), [e, a, s, n]);
}
function x0(e, t) {
  return y0(e, t);
}
function y0(e, t, n, r) {
  Ao() || xe(!1);
  let { navigator: o } = y.useContext(Ei),
    { matches: s } = y.useContext(Ni),
    a = s[s.length - 1],
    l = a ? a.params : {};
  a && a.pathname;
  let c = a ? a.pathnameBase : "/";
  a && a.route;
  let u = Ro(),
    h;
  if (t) {
    var d;
    let C = typeof t == "string" ? Cr(t) : t;
    c === "/" || ((d = C.pathname) != null && d.startsWith(c)) || xe(!1),
      (h = C);
  } else h = u;
  let m = h.pathname || "/",
    x = m;
  if (c !== "/") {
    let C = c.replace(/^\//, "").split("/");
    x = "/" + m.replace(/^\//, "").split("/").slice(C.length).join("/");
  }
  let j = Hy(e, { pathname: x }),
    k = k0(
      j &&
        j.map((C) =>
          Object.assign({}, C, {
            params: Object.assign({}, l, C.params),
            pathname: Yn([
              c,
              o.encodeLocation
                ? o.encodeLocation(C.pathname).pathname
                : C.pathname,
            ]),
            pathnameBase:
              C.pathnameBase === "/"
                ? c
                : Yn([
                    c,
                    o.encodeLocation
                      ? o.encodeLocation(C.pathnameBase).pathname
                      : C.pathnameBase,
                  ]),
          })
        ),
      s,
      n,
      r
    );
  return t && k
    ? y.createElement(
        xa.Provider,
        {
          value: {
            location: wo(
              {
                pathname: "/",
                search: "",
                hash: "",
                state: null,
                key: "default",
              },
              h
            ),
            navigationType: Fn.Pop,
          },
        },
        k
      )
    : k;
}
function v0() {
  let e = N0(),
    t = d0(e)
      ? e.status + " " + e.statusText
      : e instanceof Error
      ? e.message
      : JSON.stringify(e),
    n = e instanceof Error ? e.stack : null,
    o = { padding: "0.5rem", backgroundColor: "rgba(200,200,200, 0.5)" },
    s = null;
  return y.createElement(
    y.Fragment,
    null,
    y.createElement("h2", null, "Unexpected Application Error!"),
    y.createElement("h3", { style: { fontStyle: "italic" } }, t),
    n ? y.createElement("pre", { style: o }, n) : null,
    s
  );
}
const w0 = y.createElement(v0, null);
class j0 extends y.Component {
  constructor(t) {
    super(t),
      (this.state = {
        location: t.location,
        revalidation: t.revalidation,
        error: t.error,
      });
  }
  static getDerivedStateFromError(t) {
    return { error: t };
  }
  static getDerivedStateFromProps(t, n) {
    return n.location !== t.location ||
      (n.revalidation !== "idle" && t.revalidation === "idle")
      ? { error: t.error, location: t.location, revalidation: t.revalidation }
      : {
          error: t.error !== void 0 ? t.error : n.error,
          location: n.location,
          revalidation: t.revalidation || n.revalidation,
        };
  }
  componentDidCatch(t, n) {
    console.error(
      "React Router caught the following error during render",
      t,
      n
    );
  }
  render() {
    return this.state.error !== void 0
      ? y.createElement(
          Ni.Provider,
          { value: this.props.routeContext },
          y.createElement(am.Provider, {
            value: this.state.error,
            children: this.props.component,
          })
        )
      : this.props.children;
  }
}
function b0(e) {
  let { routeContext: t, match: n, children: r } = e,
    o = y.useContext(wu);
  return (
    o &&
      o.static &&
      o.staticContext &&
      (n.route.errorElement || n.route.ErrorBoundary) &&
      (o.staticContext._deepestRenderedBoundaryId = n.route.id),
    y.createElement(Ni.Provider, { value: t }, r)
  );
}
function k0(e, t, n, r) {
  var o;
  if (
    (t === void 0 && (t = []),
    n === void 0 && (n = null),
    r === void 0 && (r = null),
    e == null)
  ) {
    var s;
    if ((s = n) != null && s.errors) e = n.matches;
    else return null;
  }
  let a = e,
    l = (o = n) == null ? void 0 : o.errors;
  if (l != null) {
    let h = a.findIndex(
      (d) => d.route.id && (l == null ? void 0 : l[d.route.id]) !== void 0
    );
    h >= 0 || xe(!1), (a = a.slice(0, Math.min(a.length, h + 1)));
  }
  let c = !1,
    u = -1;
  if (n && r && r.v7_partialHydration)
    for (let h = 0; h < a.length; h++) {
      let d = a[h];
      if (
        ((d.route.HydrateFallback || d.route.hydrateFallbackElement) && (u = h),
        d.route.id)
      ) {
        let { loaderData: m, errors: x } = n,
          j =
            d.route.loader &&
            m[d.route.id] === void 0 &&
            (!x || x[d.route.id] === void 0);
        if (d.route.lazy || j) {
          (c = !0), u >= 0 ? (a = a.slice(0, u + 1)) : (a = [a[0]]);
          break;
        }
      }
    }
  return a.reduceRight((h, d, m) => {
    let x,
      j = !1,
      k = null,
      C = null;
    n &&
      ((x = l && d.route.id ? l[d.route.id] : void 0),
      (k = d.route.errorElement || w0),
      c &&
        (u < 0 && m === 0
          ? (P0("route-fallback", !1), (j = !0), (C = null))
          : u === m &&
            ((j = !0), (C = d.route.hydrateFallbackElement || null))));
    let p = t.concat(a.slice(0, m + 1)),
      f = () => {
        let g;
        return (
          x
            ? (g = k)
            : j
            ? (g = C)
            : d.route.Component
            ? (g = y.createElement(d.route.Component, null))
            : d.route.element
            ? (g = d.route.element)
            : (g = h),
          y.createElement(b0, {
            match: d,
            routeContext: { outlet: h, matches: p, isDataRoute: n != null },
            children: g,
          })
        );
      };
    return n && (d.route.ErrorBoundary || d.route.errorElement || m === 0)
      ? y.createElement(j0, {
          location: n.location,
          revalidation: n.revalidation,
          component: k,
          error: x,
          children: f(),
          routeContext: { outlet: null, matches: p, isDataRoute: !0 },
        })
      : f();
  }, null);
}
var um = (function (e) {
    return (
      (e.UseBlocker = "useBlocker"),
      (e.UseRevalidator = "useRevalidator"),
      (e.UseNavigateStable = "useNavigate"),
      e
    );
  })(um || {}),
  Gs = (function (e) {
    return (
      (e.UseBlocker = "useBlocker"),
      (e.UseLoaderData = "useLoaderData"),
      (e.UseActionData = "useActionData"),
      (e.UseRouteError = "useRouteError"),
      (e.UseNavigation = "useNavigation"),
      (e.UseRouteLoaderData = "useRouteLoaderData"),
      (e.UseMatches = "useMatches"),
      (e.UseRevalidator = "useRevalidator"),
      (e.UseNavigateStable = "useNavigate"),
      (e.UseRouteId = "useRouteId"),
      e
    );
  })(Gs || {});
function S0(e) {
  let t = y.useContext(wu);
  return t || xe(!1), t;
}
function C0(e) {
  let t = y.useContext(p0);
  return t || xe(!1), t;
}
function E0(e) {
  let t = y.useContext(Ni);
  return t || xe(!1), t;
}
function dm(e) {
  let t = E0(),
    n = t.matches[t.matches.length - 1];
  return n.route.id || xe(!1), n.route.id;
}
function N0() {
  var e;
  let t = y.useContext(am),
    n = C0(Gs.UseRouteError),
    r = dm(Gs.UseRouteError);
  return t !== void 0 ? t : (e = n.errors) == null ? void 0 : e[r];
}
function T0() {
  let { router: e } = S0(um.UseNavigateStable),
    t = dm(Gs.UseNavigateStable),
    n = y.useRef(!1);
  return (
    lm(() => {
      n.current = !0;
    }),
    y.useCallback(
      function (o, s) {
        s === void 0 && (s = {}),
          n.current &&
            (typeof o == "number"
              ? e.navigate(o)
              : e.navigate(o, wo({ fromRouteId: t }, s)));
      },
      [e, t]
    )
  );
}
const Qd = {};
function P0(e, t, n) {
  !t && !Qd[e] && (Qd[e] = !0);
}
function fe(e) {
  xe(!1);
}
function A0(e) {
  let {
    basename: t = "/",
    children: n = null,
    location: r,
    navigationType: o = Fn.Pop,
    navigator: s,
    static: a = !1,
    future: l,
  } = e;
  Ao() && xe(!1);
  let c = t.replace(/^\/*/, "/"),
    u = y.useMemo(
      () => ({
        basename: c,
        navigator: s,
        static: a,
        future: wo({ v7_relativeSplatPath: !1 }, l),
      }),
      [c, l, s, a]
    );
  typeof r == "string" && (r = Cr(r));
  let {
      pathname: h = "/",
      search: d = "",
      hash: m = "",
      state: x = null,
      key: j = "default",
    } = r,
    k = y.useMemo(() => {
      let C = vu(h, c);
      return C == null
        ? null
        : {
            location: { pathname: C, search: d, hash: m, state: x, key: j },
            navigationType: o,
          };
    }, [c, h, d, m, x, j, o]);
  return k == null
    ? null
    : y.createElement(
        Ei.Provider,
        { value: u },
        y.createElement(xa.Provider, { children: n, value: k })
      );
}
function R0(e) {
  let { children: t, location: n } = e;
  return x0(dc(t), n);
}
new Promise(() => {});
function dc(e, t) {
  t === void 0 && (t = []);
  let n = [];
  return (
    y.Children.forEach(e, (r, o) => {
      if (!y.isValidElement(r)) return;
      let s = [...t, o];
      if (r.type === y.Fragment) {
        n.push.apply(n, dc(r.props.children, s));
        return;
      }
      r.type !== fe && xe(!1), !r.props.index || !r.props.children || xe(!1);
      let a = {
        id: r.props.id || s.join("-"),
        caseSensitive: r.props.caseSensitive,
        element: r.props.element,
        Component: r.props.Component,
        index: r.props.index,
        path: r.props.path,
        loader: r.props.loader,
        action: r.props.action,
        errorElement: r.props.errorElement,
        ErrorBoundary: r.props.ErrorBoundary,
        hasErrorBoundary:
          r.props.ErrorBoundary != null || r.props.errorElement != null,
        shouldRevalidate: r.props.shouldRevalidate,
        handle: r.props.handle,
        lazy: r.props.lazy,
      };
      r.props.children && (a.children = dc(r.props.children, s)), n.push(a);
    }),
    n
  );
}
/**
 * React Router DOM v6.23.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */ function hc() {
  return (
    (hc = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
              Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    hc.apply(this, arguments)
  );
}
function I0(e, t) {
  if (e == null) return {};
  var n = {},
    r = Object.keys(e),
    o,
    s;
  for (s = 0; s < r.length; s++)
    (o = r[s]), !(t.indexOf(o) >= 0) && (n[o] = e[o]);
  return n;
}
function z0(e) {
  return !!(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey);
}
function L0(e, t) {
  return e.button === 0 && (!t || t === "_self") && !z0(e);
}
const M0 = [
    "onClick",
    "relative",
    "reloadDocument",
    "replace",
    "state",
    "target",
    "to",
    "preventScrollReset",
    "unstable_viewTransition",
  ],
  D0 = "6";
try {
  window.__reactRouterVersion = D0;
} catch {}
const O0 = "startTransition",
  Yd = Kh[O0];
function B0(e) {
  let { basename: t, children: n, future: r, window: o } = e,
    s = y.useRef();
  s.current == null && (s.current = Vy({ window: o, v5Compat: !0 }));
  let a = s.current,
    [l, c] = y.useState({ action: a.action, location: a.location }),
    { v7_startTransition: u } = r || {},
    h = y.useCallback(
      (d) => {
        u && Yd ? Yd(() => c(d)) : c(d);
      },
      [c, u]
    );
  return (
    y.useLayoutEffect(() => a.listen(h), [a, h]),
    y.createElement(A0, {
      basename: t,
      children: n,
      location: l.location,
      navigationType: l.action,
      navigator: a,
      future: r,
    })
  );
}
const $0 =
    typeof window < "u" &&
    typeof window.document < "u" &&
    typeof window.document.createElement < "u",
  _0 = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,
  dn = y.forwardRef(function (t, n) {
    let {
        onClick: r,
        relative: o,
        reloadDocument: s,
        replace: a,
        state: l,
        target: c,
        to: u,
        preventScrollReset: h,
        unstable_viewTransition: d,
      } = t,
      m = I0(t, M0),
      { basename: x } = y.useContext(Ei),
      j,
      k = !1;
    if (typeof u == "string" && _0.test(u) && ((j = u), $0))
      try {
        let g = new URL(window.location.href),
          S = u.startsWith("//") ? new URL(g.protocol + u) : new URL(u),
          E = vu(S.pathname, x);
        S.origin === g.origin && E != null
          ? (u = E + S.search + S.hash)
          : (k = !0);
      } catch {}
    let C = f0(u, { relative: o }),
      p = F0(u, {
        replace: a,
        state: l,
        target: c,
        preventScrollReset: h,
        relative: o,
        unstable_viewTransition: d,
      });
    function f(g) {
      r && r(g), g.defaultPrevented || p(g);
    }
    return y.createElement(
      "a",
      hc({}, m, { href: j || C, onClick: k || s ? r : f, ref: n, target: c })
    );
  });
var Kd;
(function (e) {
  (e.UseScrollRestoration = "useScrollRestoration"),
    (e.UseSubmit = "useSubmit"),
    (e.UseSubmitFetcher = "useSubmitFetcher"),
    (e.UseFetcher = "useFetcher"),
    (e.useViewTransitionState = "useViewTransitionState");
})(Kd || (Kd = {}));
var Jd;
(function (e) {
  (e.UseFetcher = "useFetcher"),
    (e.UseFetchers = "useFetchers"),
    (e.UseScrollRestoration = "useScrollRestoration");
})(Jd || (Jd = {}));
function F0(e, t) {
  let {
      target: n,
      replace: r,
      state: o,
      preventScrollReset: s,
      relative: a,
      unstable_viewTransition: l,
    } = t === void 0 ? {} : t,
    c = m0(),
    u = Ro(),
    h = cm(e, { relative: a });
  return y.useCallback(
    (d) => {
      if (L0(d, n)) {
        d.preventDefault();
        let m = r !== void 0 ? r : Hs(u) === Hs(h);
        c(e, {
          replace: m,
          state: o,
          preventScrollReset: s,
          relative: a,
          unstable_viewTransition: l,
        });
      }
    },
    [u, c, h, r, o, n, e, s, a, l]
  );
}
var We = function () {
  return (
    (We =
      Object.assign ||
      function (t) {
        for (var n, r = 1, o = arguments.length; r < o; r++) {
          n = arguments[r];
          for (var s in n)
            Object.prototype.hasOwnProperty.call(n, s) && (t[s] = n[s]);
        }
        return t;
      }),
    We.apply(this, arguments)
  );
};
function jo(e, t, n) {
  if (n || arguments.length === 2)
    for (var r = 0, o = t.length, s; r < o; r++)
      (s || !(r in t)) &&
        (s || (s = Array.prototype.slice.call(t, 0, r)), (s[r] = t[r]));
  return e.concat(s || Array.prototype.slice.call(t));
}
var re = "-ms-",
  eo = "-moz-",
  Y = "-webkit-",
  hm = "comm",
  ya = "rule",
  ju = "decl",
  V0 = "@import",
  pm = "@keyframes",
  W0 = "@layer",
  fm = Math.abs,
  bu = String.fromCharCode,
  pc = Object.assign;
function U0(e, t) {
  return Ce(e, 0) ^ 45
    ? (((((((t << 2) ^ Ce(e, 0)) << 2) ^ Ce(e, 1)) << 2) ^ Ce(e, 2)) << 2) ^
        Ce(e, 3)
    : 0;
}
function mm(e) {
  return e.trim();
}
function xn(e, t) {
  return (e = t.exec(e)) ? e[0] : e;
}
function W(e, t, n) {
  return e.replace(t, n);
}
function ms(e, t, n) {
  return e.indexOf(t, n);
}
function Ce(e, t) {
  return e.charCodeAt(t) | 0;
}
function mr(e, t, n) {
  return e.slice(t, n);
}
function an(e) {
  return e.length;
}
function gm(e) {
  return e.length;
}
function Ur(e, t) {
  return t.push(e), e;
}
function H0(e, t) {
  return e.map(t).join("");
}
function Zd(e, t) {
  return e.filter(function (n) {
    return !xn(n, t);
  });
}
var va = 1,
  gr = 1,
  xm = 0,
  ut = 0,
  me = 0,
  Er = "";
function wa(e, t, n, r, o, s, a, l) {
  return {
    value: e,
    root: t,
    parent: n,
    type: r,
    props: o,
    children: s,
    line: va,
    column: gr,
    length: a,
    return: "",
    siblings: l,
  };
}
function Ln(e, t) {
  return pc(
    wa("", null, null, "", null, null, 0, e.siblings),
    e,
    { length: -e.length },
    t
  );
}
function $i(e) {
  for (; e.root; ) e = Ln(e.root, { children: [e] });
  Ur(e, e.siblings);
}
function G0() {
  return me;
}
function q0() {
  return (
    (me = ut > 0 ? Ce(Er, --ut) : 0), gr--, me === 10 && ((gr = 1), va--), me
  );
}
function bt() {
  return (
    (me = ut < xm ? Ce(Er, ut++) : 0), gr++, me === 10 && ((gr = 1), va++), me
  );
}
function fi() {
  return Ce(Er, ut);
}
function gs() {
  return ut;
}
function ja(e, t) {
  return mr(Er, e, t);
}
function fc(e) {
  switch (e) {
    case 0:
    case 9:
    case 10:
    case 13:
    case 32:
      return 5;
    case 33:
    case 43:
    case 44:
    case 47:
    case 62:
    case 64:
    case 126:
    case 59:
    case 123:
    case 125:
      return 4;
    case 58:
      return 3;
    case 34:
    case 39:
    case 40:
    case 91:
      return 2;
    case 41:
    case 93:
      return 1;
  }
  return 0;
}
function X0(e) {
  return (va = gr = 1), (xm = an((Er = e))), (ut = 0), [];
}
function Q0(e) {
  return (Er = ""), e;
}
function sl(e) {
  return mm(ja(ut - 1, mc(e === 91 ? e + 2 : e === 40 ? e + 1 : e)));
}
function Y0(e) {
  for (; (me = fi()) && me < 33; ) bt();
  return fc(e) > 2 || fc(me) > 3 ? "" : " ";
}
function K0(e, t) {
  for (
    ;
    --t &&
    bt() &&
    !(me < 48 || me > 102 || (me > 57 && me < 65) || (me > 70 && me < 97));

  );
  return ja(e, gs() + (t < 6 && fi() == 32 && bt() == 32));
}
function mc(e) {
  for (; bt(); )
    switch (me) {
      case e:
        return ut;
      case 34:
      case 39:
        e !== 34 && e !== 39 && mc(me);
        break;
      case 40:
        e === 41 && mc(e);
        break;
      case 92:
        bt();
        break;
    }
  return ut;
}
function J0(e, t) {
  for (; bt() && e + me !== 47 + 10; )
    if (e + me === 42 + 42 && fi() === 47) break;
  return "/*" + ja(t, ut - 1) + "*" + bu(e === 47 ? e : bt());
}
function Z0(e) {
  for (; !fc(fi()); ) bt();
  return ja(e, ut);
}
function ev(e) {
  return Q0(xs("", null, null, null, [""], (e = X0(e)), 0, [0], e));
}
function xs(e, t, n, r, o, s, a, l, c) {
  for (
    var u = 0,
      h = 0,
      d = a,
      m = 0,
      x = 0,
      j = 0,
      k = 1,
      C = 1,
      p = 1,
      f = 0,
      g = "",
      S = o,
      E = s,
      T = r,
      N = g;
    C;

  )
    switch (((j = f), (f = bt()))) {
      case 40:
        if (j != 108 && Ce(N, d - 1) == 58) {
          ms((N += W(sl(f), "&", "&\f")), "&\f", fm(u ? l[u - 1] : 0)) != -1 &&
            (p = -1);
          break;
        }
      case 34:
      case 39:
      case 91:
        N += sl(f);
        break;
      case 9:
      case 10:
      case 13:
      case 32:
        N += Y0(j);
        break;
      case 92:
        N += K0(gs() - 1, 7);
        continue;
      case 47:
        switch (fi()) {
          case 42:
          case 47:
            Ur(tv(J0(bt(), gs()), t, n, c), c);
            break;
          default:
            N += "/";
        }
        break;
      case 123 * k:
        l[u++] = an(N) * p;
      case 125 * k:
      case 59:
      case 0:
        switch (f) {
          case 0:
          case 125:
            C = 0;
          case 59 + h:
            p == -1 && (N = W(N, /\f/g, "")),
              x > 0 &&
                an(N) - d &&
                Ur(
                  x > 32
                    ? th(N + ";", r, n, d - 1, c)
                    : th(W(N, " ", "") + ";", r, n, d - 2, c),
                  c
                );
            break;
          case 59:
            N += ";";
          default:
            if (
              (Ur(
                (T = eh(N, t, n, u, h, o, l, g, (S = []), (E = []), d, s)),
                s
              ),
              f === 123)
            )
              if (h === 0) xs(N, t, T, T, S, s, d, l, E);
              else
                switch (m === 99 && Ce(N, 3) === 110 ? 100 : m) {
                  case 100:
                  case 108:
                  case 109:
                  case 115:
                    xs(
                      e,
                      T,
                      T,
                      r && Ur(eh(e, T, T, 0, 0, o, l, g, o, (S = []), d, E), E),
                      o,
                      E,
                      d,
                      l,
                      r ? S : E
                    );
                    break;
                  default:
                    xs(N, T, T, T, [""], E, 0, l, E);
                }
        }
        (u = h = x = 0), (k = p = 1), (g = N = ""), (d = a);
        break;
      case 58:
        (d = 1 + an(N)), (x = j);
      default:
        if (k < 1) {
          if (f == 123) --k;
          else if (f == 125 && k++ == 0 && q0() == 125) continue;
        }
        switch (((N += bu(f)), f * k)) {
          case 38:
            p = h > 0 ? 1 : ((N += "\f"), -1);
            break;
          case 44:
            (l[u++] = (an(N) - 1) * p), (p = 1);
            break;
          case 64:
            fi() === 45 && (N += sl(bt())),
              (m = fi()),
              (h = d = an((g = N += Z0(gs())))),
              f++;
            break;
          case 45:
            j === 45 && an(N) == 2 && (k = 0);
        }
    }
  return s;
}
function eh(e, t, n, r, o, s, a, l, c, u, h, d) {
  for (
    var m = o - 1, x = o === 0 ? s : [""], j = gm(x), k = 0, C = 0, p = 0;
    k < r;
    ++k
  )
    for (var f = 0, g = mr(e, m + 1, (m = fm((C = a[k])))), S = e; f < j; ++f)
      (S = mm(C > 0 ? x[f] + " " + g : W(g, /&\f/g, x[f]))) && (c[p++] = S);
  return wa(e, t, n, o === 0 ? ya : l, c, u, h, d);
}
function tv(e, t, n, r) {
  return wa(e, t, n, hm, bu(G0()), mr(e, 2, -2), 0, r);
}
function th(e, t, n, r, o) {
  return wa(e, t, n, ju, mr(e, 0, r), mr(e, r + 1, -1), r, o);
}
function ym(e, t, n) {
  switch (U0(e, t)) {
    case 5103:
      return Y + "print-" + e + e;
    case 5737:
    case 4201:
    case 3177:
    case 3433:
    case 1641:
    case 4457:
    case 2921:
    case 5572:
    case 6356:
    case 5844:
    case 3191:
    case 6645:
    case 3005:
    case 6391:
    case 5879:
    case 5623:
    case 6135:
    case 4599:
    case 4855:
    case 4215:
    case 6389:
    case 5109:
    case 5365:
    case 5621:
    case 3829:
      return Y + e + e;
    case 4789:
      return eo + e + e;
    case 5349:
    case 4246:
    case 4810:
    case 6968:
    case 2756:
      return Y + e + eo + e + re + e + e;
    case 5936:
      switch (Ce(e, t + 11)) {
        case 114:
          return Y + e + re + W(e, /[svh]\w+-[tblr]{2}/, "tb") + e;
        case 108:
          return Y + e + re + W(e, /[svh]\w+-[tblr]{2}/, "tb-rl") + e;
        case 45:
          return Y + e + re + W(e, /[svh]\w+-[tblr]{2}/, "lr") + e;
      }
    case 6828:
    case 4268:
    case 2903:
      return Y + e + re + e + e;
    case 6165:
      return Y + e + re + "flex-" + e + e;
    case 5187:
      return (
        Y + e + W(e, /(\w+).+(:[^]+)/, Y + "box-$1$2" + re + "flex-$1$2") + e
      );
    case 5443:
      return (
        Y +
        e +
        re +
        "flex-item-" +
        W(e, /flex-|-self/g, "") +
        (xn(e, /flex-|baseline/)
          ? ""
          : re + "grid-row-" + W(e, /flex-|-self/g, "")) +
        e
      );
    case 4675:
      return (
        Y +
        e +
        re +
        "flex-line-pack" +
        W(e, /align-content|flex-|-self/g, "") +
        e
      );
    case 5548:
      return Y + e + re + W(e, "shrink", "negative") + e;
    case 5292:
      return Y + e + re + W(e, "basis", "preferred-size") + e;
    case 6060:
      return (
        Y +
        "box-" +
        W(e, "-grow", "") +
        Y +
        e +
        re +
        W(e, "grow", "positive") +
        e
      );
    case 4554:
      return Y + W(e, /([^-])(transform)/g, "$1" + Y + "$2") + e;
    case 6187:
      return (
        W(W(W(e, /(zoom-|grab)/, Y + "$1"), /(image-set)/, Y + "$1"), e, "") + e
      );
    case 5495:
    case 3959:
      return W(e, /(image-set\([^]*)/, Y + "$1$`$1");
    case 4968:
      return (
        W(
          W(e, /(.+:)(flex-)?(.*)/, Y + "box-pack:$3" + re + "flex-pack:$3"),
          /s.+-b[^;]+/,
          "justify"
        ) +
        Y +
        e +
        e
      );
    case 4200:
      if (!xn(e, /flex-|baseline/))
        return re + "grid-column-align" + mr(e, t) + e;
      break;
    case 2592:
    case 3360:
      return re + W(e, "template-", "") + e;
    case 4384:
    case 3616:
      return n &&
        n.some(function (r, o) {
          return (t = o), xn(r.props, /grid-\w+-end/);
        })
        ? ~ms(e + (n = n[t].value), "span", 0)
          ? e
          : re +
            W(e, "-start", "") +
            e +
            re +
            "grid-row-span:" +
            (~ms(n, "span", 0) ? xn(n, /\d+/) : +xn(n, /\d+/) - +xn(e, /\d+/)) +
            ";"
        : re + W(e, "-start", "") + e;
    case 4896:
    case 4128:
      return n &&
        n.some(function (r) {
          return xn(r.props, /grid-\w+-start/);
        })
        ? e
        : re + W(W(e, "-end", "-span"), "span ", "") + e;
    case 4095:
    case 3583:
    case 4068:
    case 2532:
      return W(e, /(.+)-inline(.+)/, Y + "$1$2") + e;
    case 8116:
    case 7059:
    case 5753:
    case 5535:
    case 5445:
    case 5701:
    case 4933:
    case 4677:
    case 5533:
    case 5789:
    case 5021:
    case 4765:
      if (an(e) - 1 - t > 6)
        switch (Ce(e, t + 1)) {
          case 109:
            if (Ce(e, t + 4) !== 45) break;
          case 102:
            return (
              W(
                e,
                /(.+:)(.+)-([^]+)/,
                "$1" +
                  Y +
                  "$2-$3$1" +
                  eo +
                  (Ce(e, t + 3) == 108 ? "$3" : "$2-$3")
              ) + e
            );
          case 115:
            return ~ms(e, "stretch", 0)
              ? ym(W(e, "stretch", "fill-available"), t, n) + e
              : e;
        }
      break;
    case 5152:
    case 5920:
      return W(
        e,
        /(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,
        function (r, o, s, a, l, c, u) {
          return (
            re +
            o +
            ":" +
            s +
            u +
            (a ? re + o + "-span:" + (l ? c : +c - +s) + u : "") +
            e
          );
        }
      );
    case 4949:
      if (Ce(e, t + 6) === 121) return W(e, ":", ":" + Y) + e;
      break;
    case 6444:
      switch (Ce(e, Ce(e, 14) === 45 ? 18 : 11)) {
        case 120:
          return (
            W(
              e,
              /(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,
              "$1" +
                Y +
                (Ce(e, 14) === 45 ? "inline-" : "") +
                "box$3$1" +
                Y +
                "$2$3$1" +
                re +
                "$2box$3"
            ) + e
          );
        case 100:
          return W(e, ":", ":" + re) + e;
      }
      break;
    case 5719:
    case 2647:
    case 2135:
    case 3927:
    case 2391:
      return W(e, "scroll-", "scroll-snap-") + e;
  }
  return e;
}
function qs(e, t) {
  for (var n = "", r = 0; r < e.length; r++) n += t(e[r], r, e, t) || "";
  return n;
}
function nv(e, t, n, r) {
  switch (e.type) {
    case W0:
      if (e.children.length) break;
    case V0:
    case ju:
      return (e.return = e.return || e.value);
    case hm:
      return "";
    case pm:
      return (e.return = e.value + "{" + qs(e.children, r) + "}");
    case ya:
      if (!an((e.value = e.props.join(",")))) return "";
  }
  return an((n = qs(e.children, r)))
    ? (e.return = e.value + "{" + n + "}")
    : "";
}
function iv(e) {
  var t = gm(e);
  return function (n, r, o, s) {
    for (var a = "", l = 0; l < t; l++) a += e[l](n, r, o, s) || "";
    return a;
  };
}
function rv(e) {
  return function (t) {
    t.root || ((t = t.return) && e(t));
  };
}
function ov(e, t, n, r) {
  if (e.length > -1 && !e.return)
    switch (e.type) {
      case ju:
        e.return = ym(e.value, e.length, n);
        return;
      case pm:
        return qs([Ln(e, { value: W(e.value, "@", "@" + Y) })], r);
      case ya:
        if (e.length)
          return H0((n = e.props), function (o) {
            switch (xn(o, (r = /(::plac\w+|:read-\w+)/))) {
              case ":read-only":
              case ":read-write":
                $i(Ln(e, { props: [W(o, /:(read-\w+)/, ":" + eo + "$1")] })),
                  $i(Ln(e, { props: [o] })),
                  pc(e, { props: Zd(n, r) });
                break;
              case "::placeholder":
                $i(
                  Ln(e, { props: [W(o, /:(plac\w+)/, ":" + Y + "input-$1")] })
                ),
                  $i(Ln(e, { props: [W(o, /:(plac\w+)/, ":" + eo + "$1")] })),
                  $i(Ln(e, { props: [W(o, /:(plac\w+)/, re + "input-$1")] })),
                  $i(Ln(e, { props: [o] })),
                  pc(e, { props: Zd(n, r) });
                break;
            }
            return "";
          });
    }
}
var sv = {
    animationIterationCount: 1,
    aspectRatio: 1,
    borderImageOutset: 1,
    borderImageSlice: 1,
    borderImageWidth: 1,
    boxFlex: 1,
    boxFlexGroup: 1,
    boxOrdinalGroup: 1,
    columnCount: 1,
    columns: 1,
    flex: 1,
    flexGrow: 1,
    flexPositive: 1,
    flexShrink: 1,
    flexNegative: 1,
    flexOrder: 1,
    gridRow: 1,
    gridRowEnd: 1,
    gridRowSpan: 1,
    gridRowStart: 1,
    gridColumn: 1,
    gridColumnEnd: 1,
    gridColumnSpan: 1,
    gridColumnStart: 1,
    msGridRow: 1,
    msGridRowSpan: 1,
    msGridColumn: 1,
    msGridColumnSpan: 1,
    fontWeight: 1,
    lineHeight: 1,
    opacity: 1,
    order: 1,
    orphans: 1,
    tabSize: 1,
    widows: 1,
    zIndex: 1,
    zoom: 1,
    WebkitLineClamp: 1,
    fillOpacity: 1,
    floodOpacity: 1,
    stopOpacity: 1,
    strokeDasharray: 1,
    strokeDashoffset: 1,
    strokeMiterlimit: 1,
    strokeOpacity: 1,
    strokeWidth: 1,
  },
  xr =
    (typeof process < "u" &&
      process.env !== void 0 &&
      ({}.REACT_APP_SC_ATTR || {}.SC_ATTR)) ||
    "data-styled",
  vm = "active",
  wm = "data-styled-version",
  ba = "6.1.11",
  ku = `/*!sc*/
`,
  Su = typeof window < "u" && "HTMLElement" in window,
  av = !!(typeof SC_DISABLE_SPEEDY == "boolean"
    ? SC_DISABLE_SPEEDY
    : typeof process < "u" &&
      process.env !== void 0 &&
      {}.REACT_APP_SC_DISABLE_SPEEDY !== void 0 &&
      {}.REACT_APP_SC_DISABLE_SPEEDY !== ""
    ? {}.REACT_APP_SC_DISABLE_SPEEDY !== "false" &&
      {}.REACT_APP_SC_DISABLE_SPEEDY
    : typeof process < "u" &&
      process.env !== void 0 &&
      {}.SC_DISABLE_SPEEDY !== void 0 &&
      {}.SC_DISABLE_SPEEDY !== "" &&
      {}.SC_DISABLE_SPEEDY !== "false" &&
      {}.SC_DISABLE_SPEEDY),
  ka = Object.freeze([]),
  yr = Object.freeze({});
function lv(e, t, n) {
  return (
    n === void 0 && (n = yr), (e.theme !== n.theme && e.theme) || t || n.theme
  );
}
var jm = new Set([
    "a",
    "abbr",
    "address",
    "area",
    "article",
    "aside",
    "audio",
    "b",
    "base",
    "bdi",
    "bdo",
    "big",
    "blockquote",
    "body",
    "br",
    "button",
    "canvas",
    "caption",
    "cite",
    "code",
    "col",
    "colgroup",
    "data",
    "datalist",
    "dd",
    "del",
    "details",
    "dfn",
    "dialog",
    "div",
    "dl",
    "dt",
    "em",
    "embed",
    "fieldset",
    "figcaption",
    "figure",
    "footer",
    "form",
    "h1",
    "h2",
    "h3",
    "h4",
    "h5",
    "h6",
    "header",
    "hgroup",
    "hr",
    "html",
    "i",
    "iframe",
    "img",
    "input",
    "ins",
    "kbd",
    "keygen",
    "label",
    "legend",
    "li",
    "link",
    "main",
    "map",
    "mark",
    "menu",
    "menuitem",
    "meta",
    "meter",
    "nav",
    "noscript",
    "object",
    "ol",
    "optgroup",
    "option",
    "output",
    "p",
    "param",
    "picture",
    "pre",
    "progress",
    "q",
    "rp",
    "rt",
    "ruby",
    "s",
    "samp",
    "script",
    "section",
    "select",
    "small",
    "source",
    "span",
    "strong",
    "style",
    "sub",
    "summary",
    "sup",
    "table",
    "tbody",
    "td",
    "textarea",
    "tfoot",
    "th",
    "thead",
    "time",
    "tr",
    "track",
    "u",
    "ul",
    "use",
    "var",
    "video",
    "wbr",
    "circle",
    "clipPath",
    "defs",
    "ellipse",
    "foreignObject",
    "g",
    "image",
    "line",
    "linearGradient",
    "marker",
    "mask",
    "path",
    "pattern",
    "polygon",
    "polyline",
    "radialGradient",
    "rect",
    "stop",
    "svg",
    "text",
    "tspan",
  ]),
  cv = /[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,
  uv = /(^-|-$)/g;
function nh(e) {
  return e.replace(cv, "-").replace(uv, "");
}
var dv = /(a)(d)/gi,
  Jo = 52,
  ih = function (e) {
    return String.fromCharCode(e + (e > 25 ? 39 : 97));
  };
function gc(e) {
  var t,
    n = "";
  for (t = Math.abs(e); t > Jo; t = (t / Jo) | 0) n = ih(t % Jo) + n;
  return (ih(t % Jo) + n).replace(dv, "$1-$2");
}
var al,
  bm = 5381,
  er = function (e, t) {
    for (var n = t.length; n; ) e = (33 * e) ^ t.charCodeAt(--n);
    return e;
  },
  km = function (e) {
    return er(bm, e);
  };
function Sm(e) {
  return gc(km(e) >>> 0);
}
function hv(e) {
  return e.displayName || e.name || "Component";
}
function ll(e) {
  return typeof e == "string" && !0;
}
var Cm = typeof Symbol == "function" && Symbol.for,
  Em = Cm ? Symbol.for("react.memo") : 60115,
  pv = Cm ? Symbol.for("react.forward_ref") : 60112,
  fv = {
    childContextTypes: !0,
    contextType: !0,
    contextTypes: !0,
    defaultProps: !0,
    displayName: !0,
    getDefaultProps: !0,
    getDerivedStateFromError: !0,
    getDerivedStateFromProps: !0,
    mixins: !0,
    propTypes: !0,
    type: !0,
  },
  mv = {
    name: !0,
    length: !0,
    prototype: !0,
    caller: !0,
    callee: !0,
    arguments: !0,
    arity: !0,
  },
  Nm = {
    $$typeof: !0,
    compare: !0,
    defaultProps: !0,
    displayName: !0,
    propTypes: !0,
    type: !0,
  },
  gv =
    (((al = {})[pv] = {
      $$typeof: !0,
      render: !0,
      defaultProps: !0,
      displayName: !0,
      propTypes: !0,
    }),
    (al[Em] = Nm),
    al);
function rh(e) {
  return ("type" in (t = e) && t.type.$$typeof) === Em
    ? Nm
    : "$$typeof" in e
    ? gv[e.$$typeof]
    : fv;
  var t;
}
var xv = Object.defineProperty,
  yv = Object.getOwnPropertyNames,
  oh = Object.getOwnPropertySymbols,
  vv = Object.getOwnPropertyDescriptor,
  wv = Object.getPrototypeOf,
  sh = Object.prototype;
function Tm(e, t, n) {
  if (typeof t != "string") {
    if (sh) {
      var r = wv(t);
      r && r !== sh && Tm(e, r, n);
    }
    var o = yv(t);
    oh && (o = o.concat(oh(t)));
    for (var s = rh(e), a = rh(t), l = 0; l < o.length; ++l) {
      var c = o[l];
      if (!(c in mv || (n && n[c]) || (a && c in a) || (s && c in s))) {
        var u = vv(t, c);
        try {
          xv(e, c, u);
        } catch {}
      }
    }
  }
  return e;
}
function vr(e) {
  return typeof e == "function";
}
function Cu(e) {
  return typeof e == "object" && "styledComponentId" in e;
}
function di(e, t) {
  return e && t ? "".concat(e, " ").concat(t) : e || t || "";
}
function xc(e, t) {
  if (e.length === 0) return "";
  for (var n = e[0], r = 1; r < e.length; r++) n += t ? t + e[r] : e[r];
  return n;
}
function bo(e) {
  return (
    e !== null &&
    typeof e == "object" &&
    e.constructor.name === Object.name &&
    !("props" in e && e.$$typeof)
  );
}
function yc(e, t, n) {
  if ((n === void 0 && (n = !1), !n && !bo(e) && !Array.isArray(e))) return t;
  if (Array.isArray(t))
    for (var r = 0; r < t.length; r++) e[r] = yc(e[r], t[r]);
  else if (bo(t)) for (var r in t) e[r] = yc(e[r], t[r]);
  return e;
}
function Eu(e, t) {
  Object.defineProperty(e, "toString", { value: t });
}
function Io(e) {
  for (var t = [], n = 1; n < arguments.length; n++) t[n - 1] = arguments[n];
  return new Error(
    "An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#"
      .concat(e, " for more information.")
      .concat(t.length > 0 ? " Args: ".concat(t.join(", ")) : "")
  );
}
var jv = (function () {
    function e(t) {
      (this.groupSizes = new Uint32Array(512)),
        (this.length = 512),
        (this.tag = t);
    }
    return (
      (e.prototype.indexOfGroup = function (t) {
        for (var n = 0, r = 0; r < t; r++) n += this.groupSizes[r];
        return n;
      }),
      (e.prototype.insertRules = function (t, n) {
        if (t >= this.groupSizes.length) {
          for (var r = this.groupSizes, o = r.length, s = o; t >= s; )
            if ((s <<= 1) < 0) throw Io(16, "".concat(t));
          (this.groupSizes = new Uint32Array(s)),
            this.groupSizes.set(r),
            (this.length = s);
          for (var a = o; a < s; a++) this.groupSizes[a] = 0;
        }
        for (
          var l = this.indexOfGroup(t + 1), c = ((a = 0), n.length);
          a < c;
          a++
        )
          this.tag.insertRule(l, n[a]) && (this.groupSizes[t]++, l++);
      }),
      (e.prototype.clearGroup = function (t) {
        if (t < this.length) {
          var n = this.groupSizes[t],
            r = this.indexOfGroup(t),
            o = r + n;
          this.groupSizes[t] = 0;
          for (var s = r; s < o; s++) this.tag.deleteRule(r);
        }
      }),
      (e.prototype.getGroup = function (t) {
        var n = "";
        if (t >= this.length || this.groupSizes[t] === 0) return n;
        for (
          var r = this.groupSizes[t],
            o = this.indexOfGroup(t),
            s = o + r,
            a = o;
          a < s;
          a++
        )
          n += "".concat(this.tag.getRule(a)).concat(ku);
        return n;
      }),
      e
    );
  })(),
  ys = new Map(),
  Xs = new Map(),
  vs = 1,
  Zo = function (e) {
    if (ys.has(e)) return ys.get(e);
    for (; Xs.has(vs); ) vs++;
    var t = vs++;
    return ys.set(e, t), Xs.set(t, e), t;
  },
  bv = function (e, t) {
    (vs = t + 1), ys.set(e, t), Xs.set(t, e);
  },
  kv = "style[".concat(xr, "][").concat(wm, '="').concat(ba, '"]'),
  Sv = new RegExp(
    "^".concat(xr, '\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)')
  ),
  Cv = function (e, t, n) {
    for (var r, o = n.split(","), s = 0, a = o.length; s < a; s++)
      (r = o[s]) && e.registerName(t, r);
  },
  Ev = function (e, t) {
    for (
      var n,
        r = ((n = t.textContent) !== null && n !== void 0 ? n : "").split(ku),
        o = [],
        s = 0,
        a = r.length;
      s < a;
      s++
    ) {
      var l = r[s].trim();
      if (l) {
        var c = l.match(Sv);
        if (c) {
          var u = 0 | parseInt(c[1], 10),
            h = c[2];
          u !== 0 && (bv(h, u), Cv(e, h, c[3]), e.getTag().insertRules(u, o)),
            (o.length = 0);
        } else o.push(l);
      }
    }
  };
function Nv() {
  return typeof __webpack_nonce__ < "u" ? __webpack_nonce__ : null;
}
var Pm = function (e) {
    var t = document.head,
      n = e || t,
      r = document.createElement("style"),
      o = (function (l) {
        var c = Array.from(l.querySelectorAll("style[".concat(xr, "]")));
        return c[c.length - 1];
      })(n),
      s = o !== void 0 ? o.nextSibling : null;
    r.setAttribute(xr, vm), r.setAttribute(wm, ba);
    var a = Nv();
    return a && r.setAttribute("nonce", a), n.insertBefore(r, s), r;
  },
  Tv = (function () {
    function e(t) {
      (this.element = Pm(t)),
        this.element.appendChild(document.createTextNode("")),
        (this.sheet = (function (n) {
          if (n.sheet) return n.sheet;
          for (var r = document.styleSheets, o = 0, s = r.length; o < s; o++) {
            var a = r[o];
            if (a.ownerNode === n) return a;
          }
          throw Io(17);
        })(this.element)),
        (this.length = 0);
    }
    return (
      (e.prototype.insertRule = function (t, n) {
        try {
          return this.sheet.insertRule(n, t), this.length++, !0;
        } catch {
          return !1;
        }
      }),
      (e.prototype.deleteRule = function (t) {
        this.sheet.deleteRule(t), this.length--;
      }),
      (e.prototype.getRule = function (t) {
        var n = this.sheet.cssRules[t];
        return n && n.cssText ? n.cssText : "";
      }),
      e
    );
  })(),
  Pv = (function () {
    function e(t) {
      (this.element = Pm(t)),
        (this.nodes = this.element.childNodes),
        (this.length = 0);
    }
    return (
      (e.prototype.insertRule = function (t, n) {
        if (t <= this.length && t >= 0) {
          var r = document.createTextNode(n);
          return (
            this.element.insertBefore(r, this.nodes[t] || null),
            this.length++,
            !0
          );
        }
        return !1;
      }),
      (e.prototype.deleteRule = function (t) {
        this.element.removeChild(this.nodes[t]), this.length--;
      }),
      (e.prototype.getRule = function (t) {
        return t < this.length ? this.nodes[t].textContent : "";
      }),
      e
    );
  })(),
  Av = (function () {
    function e(t) {
      (this.rules = []), (this.length = 0);
    }
    return (
      (e.prototype.insertRule = function (t, n) {
        return (
          t <= this.length && (this.rules.splice(t, 0, n), this.length++, !0)
        );
      }),
      (e.prototype.deleteRule = function (t) {
        this.rules.splice(t, 1), this.length--;
      }),
      (e.prototype.getRule = function (t) {
        return t < this.length ? this.rules[t] : "";
      }),
      e
    );
  })(),
  ah = Su,
  Rv = { isServer: !Su, useCSSOMInjection: !av },
  Am = (function () {
    function e(t, n, r) {
      t === void 0 && (t = yr), n === void 0 && (n = {});
      var o = this;
      (this.options = We(We({}, Rv), t)),
        (this.gs = n),
        (this.names = new Map(r)),
        (this.server = !!t.isServer),
        !this.server &&
          Su &&
          ah &&
          ((ah = !1),
          (function (s) {
            for (
              var a = document.querySelectorAll(kv), l = 0, c = a.length;
              l < c;
              l++
            ) {
              var u = a[l];
              u &&
                u.getAttribute(xr) !== vm &&
                (Ev(s, u), u.parentNode && u.parentNode.removeChild(u));
            }
          })(this)),
        Eu(this, function () {
          return (function (s) {
            for (
              var a = s.getTag(),
                l = a.length,
                c = "",
                u = function (d) {
                  var m = (function (p) {
                    return Xs.get(p);
                  })(d);
                  if (m === void 0) return "continue";
                  var x = s.names.get(m),
                    j = a.getGroup(d);
                  if (x === void 0 || j.length === 0) return "continue";
                  var k = ""
                      .concat(xr, ".g")
                      .concat(d, '[id="')
                      .concat(m, '"]'),
                    C = "";
                  x !== void 0 &&
                    x.forEach(function (p) {
                      p.length > 0 && (C += "".concat(p, ","));
                    }),
                    (c += ""
                      .concat(j)
                      .concat(k, '{content:"')
                      .concat(C, '"}')
                      .concat(ku));
                },
                h = 0;
              h < l;
              h++
            )
              u(h);
            return c;
          })(o);
        });
    }
    return (
      (e.registerId = function (t) {
        return Zo(t);
      }),
      (e.prototype.reconstructWithOptions = function (t, n) {
        return (
          n === void 0 && (n = !0),
          new e(
            We(We({}, this.options), t),
            this.gs,
            (n && this.names) || void 0
          )
        );
      }),
      (e.prototype.allocateGSInstance = function (t) {
        return (this.gs[t] = (this.gs[t] || 0) + 1);
      }),
      (e.prototype.getTag = function () {
        return (
          this.tag ||
          (this.tag =
            ((t = (function (n) {
              var r = n.useCSSOMInjection,
                o = n.target;
              return n.isServer ? new Av(o) : r ? new Tv(o) : new Pv(o);
            })(this.options)),
            new jv(t)))
        );
        var t;
      }),
      (e.prototype.hasNameForId = function (t, n) {
        return this.names.has(t) && this.names.get(t).has(n);
      }),
      (e.prototype.registerName = function (t, n) {
        if ((Zo(t), this.names.has(t))) this.names.get(t).add(n);
        else {
          var r = new Set();
          r.add(n), this.names.set(t, r);
        }
      }),
      (e.prototype.insertRules = function (t, n, r) {
        this.registerName(t, n), this.getTag().insertRules(Zo(t), r);
      }),
      (e.prototype.clearNames = function (t) {
        this.names.has(t) && this.names.get(t).clear();
      }),
      (e.prototype.clearRules = function (t) {
        this.getTag().clearGroup(Zo(t)), this.clearNames(t);
      }),
      (e.prototype.clearTag = function () {
        this.tag = void 0;
      }),
      e
    );
  })(),
  Iv = /&/g,
  zv = /^\s*\/\/.*$/gm;
function Rm(e, t) {
  return e.map(function (n) {
    return (
      n.type === "rule" &&
        ((n.value = "".concat(t, " ").concat(n.value)),
        (n.value = n.value.replaceAll(",", ",".concat(t, " "))),
        (n.props = n.props.map(function (r) {
          return "".concat(t, " ").concat(r);
        }))),
      Array.isArray(n.children) &&
        n.type !== "@keyframes" &&
        (n.children = Rm(n.children, t)),
      n
    );
  });
}
function Lv(e) {
  var t,
    n,
    r,
    o = e === void 0 ? yr : e,
    s = o.options,
    a = s === void 0 ? yr : s,
    l = o.plugins,
    c = l === void 0 ? ka : l,
    u = function (m, x, j) {
      return j.startsWith(n) && j.endsWith(n) && j.replaceAll(n, "").length > 0
        ? ".".concat(t)
        : m;
    },
    h = c.slice();
  h.push(function (m) {
    m.type === ya &&
      m.value.includes("&") &&
      (m.props[0] = m.props[0].replace(Iv, n).replace(r, u));
  }),
    a.prefix && h.push(ov),
    h.push(nv);
  var d = function (m, x, j, k) {
    x === void 0 && (x = ""),
      j === void 0 && (j = ""),
      k === void 0 && (k = "&"),
      (t = k),
      (n = x),
      (r = new RegExp("\\".concat(n, "\\b"), "g"));
    var C = m.replace(zv, ""),
      p = ev(j || x ? "".concat(j, " ").concat(x, " { ").concat(C, " }") : C);
    a.namespace && (p = Rm(p, a.namespace));
    var f = [];
    return (
      qs(
        p,
        iv(
          h.concat(
            rv(function (g) {
              return f.push(g);
            })
          )
        )
      ),
      f
    );
  };
  return (
    (d.hash = c.length
      ? c
          .reduce(function (m, x) {
            return x.name || Io(15), er(m, x.name);
          }, bm)
          .toString()
      : ""),
    d
  );
}
var Mv = new Am(),
  vc = Lv(),
  Im = bn.createContext({
    shouldForwardProp: void 0,
    styleSheet: Mv,
    stylis: vc,
  });
Im.Consumer;
bn.createContext(void 0);
function lh() {
  return y.useContext(Im);
}
var zm = (function () {
    function e(t, n) {
      var r = this;
      (this.inject = function (o, s) {
        s === void 0 && (s = vc);
        var a = r.name + s.hash;
        o.hasNameForId(r.id, a) ||
          o.insertRules(r.id, a, s(r.rules, a, "@keyframes"));
      }),
        (this.name = t),
        (this.id = "sc-keyframes-".concat(t)),
        (this.rules = n),
        Eu(this, function () {
          throw Io(12, String(r.name));
        });
    }
    return (
      (e.prototype.getName = function (t) {
        return t === void 0 && (t = vc), this.name + t.hash;
      }),
      e
    );
  })(),
  Dv = function (e) {
    return e >= "A" && e <= "Z";
  };
function ch(e) {
  for (var t = "", n = 0; n < e.length; n++) {
    var r = e[n];
    if (n === 1 && r === "-" && e[0] === "-") return e;
    Dv(r) ? (t += "-" + r.toLowerCase()) : (t += r);
  }
  return t.startsWith("ms-") ? "-" + t : t;
}
var Lm = function (e) {
    return e == null || e === !1 || e === "";
  },
  Mm = function (e) {
    var t,
      n,
      r = [];
    for (var o in e) {
      var s = e[o];
      e.hasOwnProperty(o) &&
        !Lm(s) &&
        ((Array.isArray(s) && s.isCss) || vr(s)
          ? r.push("".concat(ch(o), ":"), s, ";")
          : bo(s)
          ? r.push.apply(r, jo(jo(["".concat(o, " {")], Mm(s), !1), ["}"], !1))
          : r.push(
              ""
                .concat(ch(o), ": ")
                .concat(
                  ((t = o),
                  (n = s) == null || typeof n == "boolean" || n === ""
                    ? ""
                    : typeof n != "number" ||
                      n === 0 ||
                      t in sv ||
                      t.startsWith("--")
                    ? String(n).trim()
                    : "".concat(n, "px")),
                  ";"
                )
            ));
    }
    return r;
  };
function mi(e, t, n, r) {
  if (Lm(e)) return [];
  if (Cu(e)) return [".".concat(e.styledComponentId)];
  if (vr(e)) {
    if (!vr((s = e)) || (s.prototype && s.prototype.isReactComponent) || !t)
      return [e];
    var o = e(t);
    return mi(o, t, n, r);
  }
  var s;
  return e instanceof zm
    ? n
      ? (e.inject(n, r), [e.getName(r)])
      : [e]
    : bo(e)
    ? Mm(e)
    : Array.isArray(e)
    ? Array.prototype.concat.apply(
        ka,
        e.map(function (a) {
          return mi(a, t, n, r);
        })
      )
    : [e.toString()];
}
function Ov(e) {
  for (var t = 0; t < e.length; t += 1) {
    var n = e[t];
    if (vr(n) && !Cu(n)) return !1;
  }
  return !0;
}
var Bv = km(ba),
  $v = (function () {
    function e(t, n, r) {
      (this.rules = t),
        (this.staticRulesId = ""),
        (this.isStatic = (r === void 0 || r.isStatic) && Ov(t)),
        (this.componentId = n),
        (this.baseHash = er(Bv, n)),
        (this.baseStyle = r),
        Am.registerId(n);
    }
    return (
      (e.prototype.generateAndInjectStyles = function (t, n, r) {
        var o = this.baseStyle
          ? this.baseStyle.generateAndInjectStyles(t, n, r)
          : "";
        if (this.isStatic && !r.hash)
          if (
            this.staticRulesId &&
            n.hasNameForId(this.componentId, this.staticRulesId)
          )
            o = di(o, this.staticRulesId);
          else {
            var s = xc(mi(this.rules, t, n, r)),
              a = gc(er(this.baseHash, s) >>> 0);
            if (!n.hasNameForId(this.componentId, a)) {
              var l = r(s, ".".concat(a), void 0, this.componentId);
              n.insertRules(this.componentId, a, l);
            }
            (o = di(o, a)), (this.staticRulesId = a);
          }
        else {
          for (
            var c = er(this.baseHash, r.hash), u = "", h = 0;
            h < this.rules.length;
            h++
          ) {
            var d = this.rules[h];
            if (typeof d == "string") u += d;
            else if (d) {
              var m = xc(mi(d, t, n, r));
              (c = er(c, m + h)), (u += m);
            }
          }
          if (u) {
            var x = gc(c >>> 0);
            n.hasNameForId(this.componentId, x) ||
              n.insertRules(
                this.componentId,
                x,
                r(u, ".".concat(x), void 0, this.componentId)
              ),
              (o = di(o, x));
          }
        }
        return o;
      }),
      e
    );
  })(),
  Dm = bn.createContext(void 0);
Dm.Consumer;
var cl = {};
function _v(e, t, n) {
  var r = Cu(e),
    o = e,
    s = !ll(e),
    a = t.attrs,
    l = a === void 0 ? ka : a,
    c = t.componentId,
    u =
      c === void 0
        ? (function (S, E) {
            var T = typeof S != "string" ? "sc" : nh(S);
            cl[T] = (cl[T] || 0) + 1;
            var N = "".concat(T, "-").concat(Sm(ba + T + cl[T]));
            return E ? "".concat(E, "-").concat(N) : N;
          })(t.displayName, t.parentComponentId)
        : c,
    h = t.displayName,
    d =
      h === void 0
        ? (function (S) {
            return ll(S) ? "styled.".concat(S) : "Styled(".concat(hv(S), ")");
          })(e)
        : h,
    m =
      t.displayName && t.componentId
        ? "".concat(nh(t.displayName), "-").concat(t.componentId)
        : t.componentId || u,
    x = r && o.attrs ? o.attrs.concat(l).filter(Boolean) : l,
    j = t.shouldForwardProp;
  if (r && o.shouldForwardProp) {
    var k = o.shouldForwardProp;
    if (t.shouldForwardProp) {
      var C = t.shouldForwardProp;
      j = function (S, E) {
        return k(S, E) && C(S, E);
      };
    } else j = k;
  }
  var p = new $v(n, m, r ? o.componentStyle : void 0);
  function f(S, E) {
    return (function (T, N, I) {
      var F = T.attrs,
        $ = T.componentStyle,
        z = T.defaultProps,
        M = T.foldedComponentIds,
        V = T.styledComponentId,
        Z = T.target,
        ke = bn.useContext(Dm),
        ee = lh(),
        _ = T.shouldForwardProp || ee.shouldForwardProp,
        P = lv(N, ke, z) || yr,
        L = (function (dt, Me, q) {
          for (
            var G, te = We(We({}, Me), { className: void 0, theme: q }), Ne = 0;
            Ne < dt.length;
            Ne += 1
          ) {
            var mn = vr((G = dt[Ne])) ? G(te) : G;
            for (var In in mn)
              te[In] =
                In === "className"
                  ? di(te[In], mn[In])
                  : In === "style"
                  ? We(We({}, te[In]), mn[In])
                  : mn[In];
          }
          return (
            Me.className && (te.className = di(te.className, Me.className)), te
          );
        })(F, N, P),
        B = L.as || Z,
        Q = {};
      for (var K in L)
        L[K] === void 0 ||
          K[0] === "$" ||
          K === "as" ||
          (K === "theme" && L.theme === P) ||
          (K === "forwardedAs"
            ? (Q.as = L.forwardedAs)
            : (_ && !_(K, B)) || (Q[K] = L[K]));
      var fn = (function (dt, Me) {
          var q = lh(),
            G = dt.generateAndInjectStyles(Me, q.styleSheet, q.stylis);
          return G;
        })($, L),
        qe = di(M, V);
      return (
        fn && (qe += " " + fn),
        L.className && (qe += " " + L.className),
        (Q[ll(B) && !jm.has(B) ? "class" : "className"] = qe),
        (Q.ref = I),
        y.createElement(B, Q)
      );
    })(g, S, E);
  }
  f.displayName = d;
  var g = bn.forwardRef(f);
  return (
    (g.attrs = x),
    (g.componentStyle = p),
    (g.displayName = d),
    (g.shouldForwardProp = j),
    (g.foldedComponentIds = r
      ? di(o.foldedComponentIds, o.styledComponentId)
      : ""),
    (g.styledComponentId = m),
    (g.target = r ? o.target : e),
    Object.defineProperty(g, "defaultProps", {
      get: function () {
        return this._foldedDefaultProps;
      },
      set: function (S) {
        this._foldedDefaultProps = r
          ? (function (E) {
              for (var T = [], N = 1; N < arguments.length; N++)
                T[N - 1] = arguments[N];
              for (var I = 0, F = T; I < F.length; I++) yc(E, F[I], !0);
              return E;
            })({}, o.defaultProps, S)
          : S;
      },
    }),
    Eu(g, function () {
      return ".".concat(g.styledComponentId);
    }),
    s &&
      Tm(g, e, {
        attrs: !0,
        componentStyle: !0,
        displayName: !0,
        foldedComponentIds: !0,
        shouldForwardProp: !0,
        styledComponentId: !0,
        target: !0,
      }),
    g
  );
}
function uh(e, t) {
  for (var n = [e[0]], r = 0, o = t.length; r < o; r += 1)
    n.push(t[r], e[r + 1]);
  return n;
}
var dh = function (e) {
  return Object.assign(e, { isCss: !0 });
};
function Om(e) {
  for (var t = [], n = 1; n < arguments.length; n++) t[n - 1] = arguments[n];
  if (vr(e) || bo(e)) return dh(mi(uh(ka, jo([e], t, !0))));
  var r = e;
  return t.length === 0 && r.length === 1 && typeof r[0] == "string"
    ? mi(r)
    : dh(mi(uh(r, t)));
}
function wc(e, t, n) {
  if ((n === void 0 && (n = yr), !t)) throw Io(1, t);
  var r = function (o) {
    for (var s = [], a = 1; a < arguments.length; a++) s[a - 1] = arguments[a];
    return e(t, n, Om.apply(void 0, jo([o], s, !1)));
  };
  return (
    (r.attrs = function (o) {
      return wc(
        e,
        t,
        We(We({}, n), {
          attrs: Array.prototype.concat(n.attrs, o).filter(Boolean),
        })
      );
    }),
    (r.withConfig = function (o) {
      return wc(e, t, We(We({}, n), o));
    }),
    r
  );
}
var Bm = function (e) {
    return wc(_v, e);
  },
  w = Bm;
jm.forEach(function (e) {
  w[e] = Bm(e);
});
function Tn(e) {
  for (var t = [], n = 1; n < arguments.length; n++) t[n - 1] = arguments[n];
  var r = xc(Om.apply(void 0, jo([e], t, !1))),
    o = Sm(r);
  return new zm(o, r);
}
const Fv = "/slay.gif",
  Vv = w.div.withConfig({ displayName: "Hero" })([
    'width:100%;height:100vh;min-height:850px;max-width:1920px;display:flex;flex-direction:row;align-items:center;justify-content:left;background-image:url("/home/hero1/bg.png");background-size:auto;background-position:70%;background-repeat:no-repeat;margin-left:auto;margin-right:auto;@media (max-width:768px){background-position:10% 0%;margin-bottom:5vh;margin-top:0px;align-items:start;padding-top:110px;}',
  ]),
  Wv = w.div.withConfig({ displayName: "HeroContainer" })([
    "margin-left:5%;@media (max-width:768px){margin-left:3%;margin-right:3%;}",
  ]),
  Uv = w.div.withConfig({ displayName: "Title" })([
    'font-family:"Retron2000";font-size:58px;width:700px;color:#7ff0ac;margin-bottom:10px;text-shadow:-1px -1px 0 #1930c7,1px -1px 0 #1930c7,-1px 1px 0 #1930c7,1px 1px 0 #1930c7;@media (max-width:768px){margin-top:100px;font-size:36px;width:100%;}',
  ]),
  Hv = w.div.withConfig({ displayName: "SubTitle" })([
    'font-family:"AthensClassic";font-size:27px;width:700px;color:#7ff0ac;margin-bottom:20px;text-shadow:-2px -2px 0 #1930c7,2px -2px 0 #1930c7,-2px 2px 0 #1930c7,2px 2px 0 #1930c7;@media (max-width:768px){font-size:20px;width:100%;}',
  ]),
  Gv = Tn([
    "0%{background:#7ff0ac;color:#1930c7;}50%{background:#11218b;color:#7ff0ac;}100%{background:#7ff0ac;color:#1930c7;}",
  ]),
  qv = w.div.withConfig({ displayName: "DialogButton" })([
    "position:relative;display:inline-block;margin-top:5px;",
  ]),
  Xv = w.button.withConfig({ displayName: "CustomButton" })(
    [
      'background-color:#7ff0ac;padding:2px 10px 2px 16px;border:2px solid #7ff0ac;border-radius:0px;font-size:20px;min-width:100px;cursor:pointer;position:relative;z-index:1;font-family:"Retron2000";color:#1930c7;animation:',
      " 0.64s cubic-bezier(1,0,0,1) infinite;user-select:none;",
    ],
    Gv
  ),
  Qv = w.div.withConfig({ displayName: "ButtonShadow" })([
    'position:absolute;top:5px;left:5px;width:100px;height:100%;z-index:0;background-image:url("/d1.png");',
  ]),
  Yv = w.a.withConfig({ displayName: "CustomButtonLinkEXT" })([
    "text-decoration:none;display:flex;align-items:center;gap:5px;",
  ]),
  Kv = () =>
    i.jsx(Vv, {
      children: i.jsxs(Wv, {
        children: [
          i.jsx(Uv, {
            children: i.jsxs("p", {
              children: ["Make dApps", i.jsx("br", {}), "Great Again"],
            }),
          }),
          i.jsx(Hv, {
            children: i.jsx("p", {
              children:
                "Semantic AI is bringing better incentive alignment to dApps, enabling MEV internalization and sequencing sovereignty.",
            }),
          }),
          i.jsxs(qv, {
            children: [
              i.jsx(Xv, {
                children: i.jsxs(Yv, {
                  href: "https://slay.semanticai.xyz/",
                  target: "_blank",
                  rel: "noopener noreferrer",
                  children: [
                    i.jsx("div", {
                      style: { paddingBottom: "2px" },
                      children: "Open App",
                    }),
                    i.jsx("img", { src: Fv, alt: "SLAY", width: 135 }),
                  ],
                }),
              }),
              i.jsx(Qv, {}),
            ],
          }),
        ],
      }),
    }),
  Jv = w.div.withConfig({ displayName: "Hero" })([
    'width:100%;height:100%;min-height:750px;max-width:1920px;display:flex;flex-direction:row;align-items:center;justify-content:right;margin-left:auto;margin-right:auto;background-image:url("/home/hero2/bg2.png");background-size:auto;background-position:20%;background-repeat:no-repeat;margin-bottom:25vh;@media (max-width:768px){margin-bottom:5vh;justify-content:center;background-position:50% 0%;}',
  ]),
  Zv = w.p.withConfig({ displayName: "Title" })([
    'font-family:"Retron2000";font-size:32px;width:100%;color:#1930c7;margin-bottom:10px;@media (max-width:768px){font-size:28px;width:100%;}',
  ]),
  ew = w.p.withConfig({ displayName: "SubTitle" })([
    'width:100%;flex-direction:column;font-family:"Retron2000";font-size:24px;color:#7ff0ac;padding-left:10px;padding-right:10px;padding-bottom:3px;background-color:#1930c7;margin-bottom:10px;text-align:left;@media (max-width:768px){font-size:20px;}',
  ]),
  tw = w.div.withConfig({ displayName: "DialogBox" })([
    "margin-top:300px;display:flex;flex-direction:column;width:90%;max-width:800px;height:auto;background-color:#7ff0ac;border-radius:1px;margin-right:5%;@media (max-width:768px){margin-top:200px;width:95%;margin-left:10px;margin-right:10px;}",
  ]),
  nw = w.div.withConfig({ displayName: "DialogContent" })([
    "display:flex;flex-direction:column;justify-content:center;align-items:left;width:100%;height:100%;padding:10px;padding-left:20px;padding-right:20px;",
  ]),
  iw = w.p.withConfig({ displayName: "DialogText" })([
    'width:100%;flex-direction:column;padding-left:3px;font-family:"AthensClassic";font-size:21px;color:#1930c7;margin-bottom:10px;margin-top:16px;text-align:left;@media (max-width:768px){font-size:20px;}',
  ]),
  rw = w.div.withConfig({ displayName: "BoxShadow" })([
    'height:20px;background-position:-3px;background-image:url("/d1.png");',
  ]),
  hh = w.div.withConfig({ displayName: "DialogButton" })([
    "position:relative;display:inline-block;margin-bottom:5px;",
  ]),
  ph = w.button.withConfig({ displayName: "CustomButton" })([
    'background-color:#1930c7;padding:7px 20px 9px 20px;border:none;border-radius:0px;font-size:16px;cursor:pointer;position:relative;z-index:1;font-family:"Retron2000";color:#7ff0ac;user-select:none;',
  ]),
  fh = w.div.withConfig({ displayName: "ButtonShadow" })([
    'position:absolute;top:5px;left:5px;width:100%;height:100%;z-index:0;background-image:url("/d1.png");',
  ]),
  ow = w.p.withConfig({ displayName: "PageCount" })([
    'display:flex;flex-direction:row;justify-content:center;width:100%;font-family:"Retron2000";font-size:22px;color:#1930c7;',
  ]),
  sw = w.div.withConfig({ displayName: "PageBar" })([
    "background-color:#7ff0ac;display:flex;align-items:center;justify-content:space-between;padding:4px;padding-top:0px;padding-bottom:0px;margin-top:12px;width:100%;border-radius:1px;margin-bottom:12px;",
  ]),
  aw = w.div.withConfig({ displayName: "VerticalDivider" })([
    "border:1px solid #1930c7;height:auto;margin-left:10px;margin-right:10px;@media (max-width:768px){display:none;}",
  ]),
  lw = w.div.withConfig({ displayName: "InfoBox" })([
    "display:flex;flex-direction:row;flex-grow:1;flex-shrink:1;@media (max-width:768px){flex-direction:column;}",
  ]),
  cw = w.div.withConfig({ displayName: "InfoText" })([
    "width:auto;display:flex;flex-direction:column;justify-content:space-between;flex-grow:1;flex-shrink:1;@media (max-width:768px){margin-top:20px;}",
  ]),
  uw = w.div.withConfig({ displayName: "InfoParagraph" })([""]),
  dw = w.img.withConfig({ displayName: "InfoImageV" })([
    "width:260px;height:380px;object-fit:cover;object-position:center;background-color:#1930c7;border:2px solid #1930c7;padding:2px;@media (max-width:768px){display:none;}",
  ]),
  hw = w.img.withConfig({ displayName: "InfoImageH" })([
    "width:100%;height:auto;object-fit:cover;object-position:center;border:2px solid #1930c7;padding:2px;@media (min-width:768px){display:none;}",
  ]),
  pw = { fontFamily: "AthensClassic", fontSize: "20px", color: "#1930c7" },
  fw = ({ text: e }) => {
    const t = e.split("<br/>");
    return i.jsx(iw, {
      children: t.map((n, r) =>
        i.jsxs(
          bn.Fragment,
          { children: [n.trim(), r < t.length - 1 && i.jsx("br", {})] },
          r
        )
      ),
    });
  },
  Or = [
    {
      subtitle: "MEV distribution is highly skewed",
      dialog:
        "From the moment the user sends a transaction to when the transaction is included on-chain, MEV is extracted along the way. However, the current MEV distribution is highly skewed, with over 70% going to the validators, the remainder split amongst builders and searchers, and the users receiving 0%. This is not how it's supposed to be, as users are the ultimate origin of the transaction, and they should be receiving the majority of the MEV share.",
    },
    {
      subtitle: "Proactive security is not possible",
      dialog:
        "Smart contract hackers have plagued the DeFi space since its inception. For the past years, security researchers have proposed various proactive security solutions, which all rely on the ability to 'front-run' the hacker's transaction. However, the existing MEV supply chain allows hackers to send private transactions that cannot be detected until it's too late. The existing MEV supply chain makes it impossible to provide proactive security.",
    },
    {
      subtitle: "Not ready for order flow auction",
      dialog:
        "The current MEV supply chain infrastructure was built at the height of DeFi summer, with the intention of moving blockspace bidding off-chain and mitigating on-chain gas wars. As MEV extraction becomes more sophisticated, many participants shift focus to exclusive order flow. However, the existing MEV supply chain infrastructure can only facilitate blockspace bidding, making it necessary to build a new infrastructure for facilitating order flow bidding.",
    },
  ],
  mw = () => {
    const [e, t] = y.useState(0),
      n = () => {
        t((o) => (o + 1) % Or.length);
      },
      r = () => {
        t((o) => (o === 0 ? Or.length - 1 : o - 1));
      };
    return i.jsx(Jv, {
      children: i.jsxs(tw, {
        children: [
          i.jsxs("div", {
            className: "title-bar",
            children: [
              i.jsx("button", { "aria-label": "Close", className: "close" }),
              i.jsx("h1", { className: "title", style: pw }),
              i.jsx("button", { "aria-label": "Resize", className: "resize" }),
            ],
          }),
          i.jsxs(nw, {
            children: [
              i.jsx(Zv, { children: "Legacy MEV supply chain" }),
              i.jsxs(lw, {
                children: [
                  i.jsx(dw, { src: "/home/hero2/v.gif", alt: "Posting Image" }),
                  i.jsx(hw, { src: "/home/hero2/h.gif", alt: "Posting Image" }),
                  i.jsx(aw, {}),
                  i.jsxs(cw, {
                    children: [
                      i.jsxs(uw, {
                        children: [
                          i.jsx(ew, { children: Or[e].subtitle }),
                          i.jsx(fw, { text: Or[e].dialog }),
                        ],
                      }),
                      i.jsxs(sw, {
                        children: [
                          i.jsxs(hh, {
                            onClick: r,
                            children: [
                              i.jsx(ph, { children: "Prev" }),
                              i.jsx(fh, {}),
                            ],
                          }),
                          i.jsxs(ow, { children: [e + 1, "/", Or.length] }),
                          i.jsxs(hh, {
                            onClick: n,
                            children: [
                              i.jsx(ph, { children: "Next" }),
                              i.jsx(fh, {}),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          i.jsx(rw, {}),
        ],
      }),
    });
  },
  gw = w.div.withConfig({ displayName: "Hero" })([
    'width:100%;height:100%;min-height:850px;max-width:1920px;display:flex;flex-direction:row;align-items:center;justify-content:right;margin-left:auto;margin-right:auto;background-image:url("/home/hero3/bg.png");background-size:auto;background-position:20% 0%;background-repeat:no-repeat;margin-bottom:10vh;@media (max-width:768px){margin-bottom:5vh;background-position:60% 0%;align-items:start;padding-top:110px;min-height:800px;}',
  ]),
  xw = w.div.withConfig({ displayName: "HeroContainer" })([
    "margin-right:5%;@media (max-width:768px){margin-right:3%;}",
  ]),
  yw = w.div.withConfig({ displayName: "Title" })([
    'font-family:"Retron2000";font-size:58px;width:700px;color:#7ff0ac;margin-bottom:10px;text-align:right;text-shadow:-1px -1px 0 #1930c7,1px -1px 0 #1930c7,-1px 1px 0 #1930c7,1px 1px 0 #1930c7;@media (max-width:768px){margin-top:100px;font-size:36px;width:100%;}',
  ]),
  vw = w.div.withConfig({ displayName: "SubTitle" })([
    'font-family:"AthensClassic";font-size:27px;width:700px;color:#7ff0ac;margin-bottom:20px;text-align:right;text-shadow:-2px -2px 0 #1930c7,2px -2px 0 #1930c7,-2px 2px 0 #1930c7,2px 2px 0 #1930c7;@media (max-width:768px){font-size:20px;width:100%;}',
  ]),
  ww = () =>
    i.jsx(gw, {
      children: i.jsxs(xw, {
        children: [
          i.jsx(yw, {
            children: i.jsx("p", {
              children: "Aligned incentives, native scaling",
            }),
          }),
          i.jsx(vw, {
            children: i.jsx("p", {
              children:
                "Semantic AI makes the meta transaction programmable, enabling customized MEV distribution and native scaling for protocols.",
            }),
          }),
        ],
      }),
    }),
  jw = w.div.withConfig({ displayName: "Hero" })([
    'width:100%;height:100%;min-height:750px;max-width:1920px;display:flex;flex-direction:row;align-items:center;justify-content:left;margin-left:auto;margin-right:auto;background-image:url("/home/hero4/bg.png");background-size:auto;background-position:25vw;background-repeat:no-repeat;margin-bottom:10vh;@media (max-width:768px){margin-bottom:5vh;justify-content:center;background-position:10% 5%;}',
  ]),
  bw = w.p.withConfig({ displayName: "Title" })([
    'font-family:"Retron2000";font-size:32px;width:100%;color:#1930c7;margin-bottom:10px;@media (max-width:768px){font-size:28px;width:100%;}',
  ]),
  kw = w.p.withConfig({ displayName: "SubTitle" })([
    'width:100%;flex-direction:column;font-family:"Retron2000";font-size:24px;color:#7ff0ac;padding-left:10px;padding-right:10px;padding-bottom:3px;background-color:#1930c7;margin-bottom:10px;text-align:left;@media (max-width:768px){font-size:20px;}',
  ]),
  Sw = w.div.withConfig({ displayName: "DialogBox" })([
    "margin-top:300px;display:flex;flex-direction:column;width:90%;max-width:800px;height:auto;background-color:#7ff0ac;border-radius:1px;margin-left:5%;@media (max-width:768px){margin-top:200px;width:95%;margin-left:10px;}",
  ]),
  Cw = w.div.withConfig({ displayName: "DialogContent" })([
    "display:flex;flex-direction:column;justify-content:center;align-items:left;width:100%;height:100%;padding:10px;padding-left:20px;padding-right:20px;",
  ]),
  Ew = w.p.withConfig({ displayName: "DialogText" })([
    'width:100%;flex-direction:column;padding-left:3px;font-family:"AthensClassic";font-size:21px;color:#1930c7;margin-bottom:10px;margin-top:16px;text-align:left;@media (max-width:768px){font-size:20px;}',
  ]),
  Nw = w.div.withConfig({ displayName: "BoxShadow" })([
    'height:20px;background-position:-3px;background-image:url("/d1.png");',
  ]),
  mh = w.div.withConfig({ displayName: "DialogButton" })([
    "position:relative;display:inline-block;margin-bottom:5px;",
  ]),
  gh = w.button.withConfig({ displayName: "CustomButton" })([
    'background-color:#1930c7;padding:7px 20px 9px 20px;border:none;border-radius:0px;font-size:16px;cursor:pointer;position:relative;z-index:1;font-family:"Retron2000";color:#7ff0ac;user-select:none;',
  ]),
  xh = w.div.withConfig({ displayName: "ButtonShadow" })([
    'position:absolute;top:5px;left:5px;width:100%;height:100%;z-index:0;background-image:url("/d1.png");',
  ]),
  Tw = w.p.withConfig({ displayName: "PageCount" })([
    'display:flex;flex-direction:row;justify-content:center;width:100%;font-family:"Retron2000";font-size:22px;color:#1930c7;',
  ]),
  Pw = w.div.withConfig({ displayName: "PageBar" })([
    "background-color:#7ff0ac;display:flex;align-items:center;justify-content:space-between;padding:4px;padding-top:0px;padding-bottom:0px;margin-top:12px;width:100%;border-radius:1px;margin-bottom:12px;",
  ]),
  Aw = w.div.withConfig({ displayName: "VerticalDivider" })([
    "border:1px solid #1930c7;height:auto;margin-left:10px;margin-right:10px;@media (max-width:768px){display:none;}",
  ]),
  Rw = w.div.withConfig({ displayName: "InfoBox" })([
    "display:flex;flex-direction:row;flex-grow:1;flex-shrink:1;@media (max-width:768px){flex-direction:column;}",
  ]),
  Iw = w.div.withConfig({ displayName: "InfoText" })([
    "width:auto;display:flex;flex-direction:column;justify-content:space-between;flex-grow:1;flex-shrink:1;@media (max-width:768px){margin-top:20px;}",
  ]),
  zw = w.div.withConfig({ displayName: "InfoParagraph" })([""]),
  Lw = w.img.withConfig({ displayName: "InfoImageV" })([
    "width:260px;height:380px;object-fit:cover;object-position:center;background-color:#1930c7;border:2px solid #1930c7;padding:2px;@media (max-width:768px){display:none;}",
  ]),
  Mw = w.img.withConfig({ displayName: "InfoImageH" })([
    "width:100%;height:auto;object-fit:cover;object-position:center;border:2px solid #1930c7;padding:2px;@media (min-width:768px){display:none;}",
  ]),
  Dw = { fontFamily: "AthensClassic", fontSize: "20px", color: "#1930c7" },
  Ow = ({ text: e }) => {
    const t = e.split("<br/>");
    return i.jsx(Ew, {
      children: t.map((n, r) =>
        i.jsxs(
          bn.Fragment,
          { children: [n.trim(), r < t.length - 1 && i.jsx("br", {})] },
          r
        )
      ),
    });
  },
  Br = [
    {
      subtitle: "Users first, developers first",
      dialog:
        "We believe that users and developers are the backbone of any ecosystem. Semantic AI is a programmable MEV supply chain that improves the welfare of users and developers. This improvement is realized within the MEV supply chain layer. The programmability enables better incentive alignment through fairer MEV distribution and enhanced security via proactive solutions.",
    },
    {
      subtitle: "Compatable with existing infrastructure",
      dialog:
        "Semantic AI is designed to be functionally revolutionary but universally compatible. We recognize the power of inertia and the robustness of redundancy. Semantic AI operates alongside the default MEV supply chain layer of the target blockchain system. It can be seamlessly integrated with existing blockchain systems without interruption.",
    },
    {
      subtitle: "Expandable with open sourced standard",
      dialog:
        "Semantic AI enables developers to program sophisticated TX routing and execution logic. In addition to launching reference applications, we are open-sourcing the programmable MEV supply chain standard and inviting developers to build innovative applications utilizing the power of programming TX routing and execution conditions.",
    },
  ],
  Bw = () => {
    const [e, t] = y.useState(0),
      n = () => {
        t((o) => (o + 1) % Br.length);
      },
      r = () => {
        t((o) => (o === 0 ? Br.length - 1 : o - 1));
      };
    return i.jsx(jw, {
      children: i.jsxs(Sw, {
        children: [
          i.jsxs("div", {
            className: "title-bar",
            children: [
              i.jsx("button", { "aria-label": "Close", className: "close" }),
              i.jsx("h1", { className: "title", style: Dw }),
              i.jsx("button", { "aria-label": "Resize", className: "resize" }),
            ],
          }),
          i.jsxs(Cw, {
            children: [
              i.jsx(bw, { children: "Smart Meta Transaction Standard" }),
              i.jsxs(Rw, {
                children: [
                  i.jsx(Lw, { src: "/home/hero4/v.gif", alt: "Posting Image" }),
                  i.jsx(Mw, { src: "/home/hero4/h.gif", alt: "Posting Image" }),
                  i.jsx(Aw, {}),
                  i.jsxs(Iw, {
                    children: [
                      i.jsxs(zw, {
                        children: [
                          i.jsx(kw, { children: Br[e].subtitle }),
                          i.jsx(Ow, { text: Br[e].dialog }),
                        ],
                      }),
                      i.jsxs(Pw, {
                        children: [
                          i.jsxs(mh, {
                            onClick: r,
                            children: [
                              i.jsx(gh, { children: "Prev" }),
                              i.jsx(xh, {}),
                            ],
                          }),
                          i.jsxs(Tw, { children: [e + 1, "/", Br.length] }),
                          i.jsxs(mh, {
                            onClick: n,
                            children: [
                              i.jsx(gh, { children: "Next" }),
                              i.jsx(xh, {}),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          i.jsx(Nw, {}),
        ],
      }),
    });
  },
  $w = w.div.withConfig({ displayName: "Hero" })([
    "width:100%;height:100%;max-width:1920px;display:flex;position:relative;flex-direction:row;align-items:center;justify-content:center;margin-left:auto;margin-right:auto;margin-bottom:20vh;@media (max-width:768px){background-position:10% 0%;margin-bottom:140px;margin-top:40px;align-items:start;}",
  ]),
  _w = w.div.withConfig({ displayName: "Title" })([
    'font-family:"Retron2000";font-size:58px;width:80%;margin-left:auto;margin-right:auto;color:#7ff0ac;margin-bottom:10px;text-align:center;text-shadow:-1px -1px 0 #1930c7,1px -1px 0 #1930c7,-1px 1px 0 #1930c7,1px 1px 0 #1930c7;@media (max-width:768px){font-size:36px;width:100%;}',
  ]),
  Fw = w.div.withConfig({ displayName: "SubTitle" })([
    'font-family:"AthensClassic";font-size:27px;width:80%;margin-left:auto;margin-right:auto;color:#7ff0ac;margin-bottom:20px;text-align:center;text-shadow:-2px -2px 0 #1930c7,2px -2px 0 #1930c7,-2px 2px 0 #1930c7,2px 2px 0 #1930c7;@media (max-width:768px){font-size:20px;width:100%;}',
  ]),
  Vw = [
    { name: "Anagram", logo: "/home/partner-logo/ac.png" },
    { name: "BVC", logo: "/home/partner-logo/bv.png" },
    { name: "FBS", logo: "/home/partner-logo/fbs.png" },
    { name: "Figment", logo: "/home/partner-logo/fc.png" },
    { name: "Hack", logo: "/home/partner-logo/hv.png" },
    { name: "Perridon", logo: "/home/partner-logo/pv.png" },
    { name: "Robot", logo: "/home/partner-logo/rv.png" },
  ],
  Ww = () =>
    i.jsxs("div", {
      children: [
        i.jsx(_w, { children: i.jsx("p", { children: "Our Investors" }) }),
        i.jsx(Fw, {
          children: i.jsx("p", {
            children: "We are backed by the world’s most innovative teams.",
          }),
        }),
        i.jsxs($w, {
          children: [
            i.jsxs("div", {
              className: "flex justify-center w-full",
              children: [
                i.jsx("img", {
                  src: "/home/hero2/bg-cropped.png",
                  alt: "3d art",
                }),
                i.jsx("div", {
                  className: "w-full absolute flex justify-center",
                  style: { zIndex: 111 },
                  children: i.jsx("img", {
                    src: "/home/hero2/bg-mask.png",
                    alt: "3d art",
                  }),
                }),
              ],
            }),
            i.jsx("div", {
              className: "logos w-full",
              children: i.jsx("div", {
                className: "gallery",
                children: i.jsx("div", {
                  className: "",
                  id: "carousel",
                  children: Vw.map((e, t) =>
                    i.jsx(
                      "figure",
                      {
                        className: "!flex justify-center",
                        children: i.jsx("img", {
                          className: "logo-3d",
                          src: e.logo,
                          alt: e.name,
                        }),
                      },
                      t
                    )
                  ),
                }),
              }),
            }),
          ],
        }),
      ],
    }),
  Uw = Tn([
    "0%{background:#1930c7;}50%{background:#7ff0ac;}100%{background:#1930c7;}",
  ]),
  Ct = w.div.withConfig({ displayName: "DialogBox" })([
    "display:flex;flex-direction:column;width:auto;height:auto;background-color:#7ff0ac;border-radius:1px;",
  ]),
  Et = w.div.withConfig({ displayName: "DialogContent" })([
    "display:flex;flex-direction:column;justify-content:space-between;align-items:center;width:100%;height:100%;padding:20px;padding-bottom:25px;",
  ]),
  Nt = w.p.withConfig({ displayName: "DialogText" })([
    'width:100%;flex-direction:column;font-family:"AthensClassic";font-size:20px;color:#1930c7;margin-bottom:10px;text-align:left;',
  ]),
  Tt = w.p.withConfig({ displayName: "ArticleTitle" })([
    'width:100%;flex-direction:column;font-family:"Retron2000";font-size:22px;margin-bottom:8px;height:auto;color:#1930c7;text-align:left;',
  ]),
  Pt = w.p.withConfig({ displayName: "ArticleInfo" })([
    'width:100%;flex-direction:column;font-family:"Retron2000";font-size:14px;color:#1930c7;margin-bottom:16px;text-align:left;',
  ]),
  At = w.div.withConfig({ displayName: "BoxShadow" })([
    'height:20px;background-position:-3px;background-image:url("/d1.png");',
  ]),
  Rt = w.div.withConfig({ displayName: "DialogButton" })([
    "position:relative;display:inline-block;margin-top:5px;",
  ]),
  It = w.button.withConfig({ displayName: "CustomButton" })(
    [
      'background-color:#1930c7;padding:7px 20px 9px 20px;border:none;border-radius:0px;font-size:16px;cursor:pointer;position:relative;z-index:1;font-family:"Retron2000";color:#7ff0ac;&:hover{text-decoration:underline;animation:',
      " 0.35s cubic-bezier(1,0,0,1) infinite;}user-select:none;",
    ],
    Uw
  ),
  zt = w(dn).withConfig({ displayName: "CustomButtonLink" })([
    "text-decoration:none;",
  ]),
  Lt = w.div.withConfig({ displayName: "ButtonShadow" })([
    'position:absolute;top:5px;left:5px;width:100%;height:100%;z-index:0;background-image:url("/d1.png");',
  ]),
  Mt = w.div.withConfig({ displayName: "ImageContainer" })([
    "width:100%;height:180px;overflow:hidden;border:2px solid #1930c7;margin-bottom:12px;",
  ]),
  Dt = w.img.withConfig({ displayName: "PostingImage" })([
    "width:100%;height:180px;object-fit:cover;object-position:center;transform:scale(1.5);",
  ]),
  Ot = w.div.withConfig({ displayName: "ContentWrapper" })([""]),
  Nu = () => {
    const e = {
        fontFamily: "AthensClassic",
        fontSize: "20px",
        color: "#1930c7",
      },
      [t, n] = y.useState(window.innerWidth < 870);
    y.useEffect(() => {
      const s = () => {
        n(window.innerWidth < 870);
      };
      return (
        window.addEventListener("resize", s),
        () => {
          window.removeEventListener("resize", s);
        }
      );
    }, []);
    const r = () => {
        n(!0);
      },
      o = () => {
        n(window.innerWidth < 870);
      };
    return i.jsxs(Ct, {
      onMouseEnter: () => n(!0),
      onMouseLeave: () => n(window.innerWidth < 870),
      onTouchStart: r,
      onTouchEnd: o,
      children: [
        i.jsxs("div", {
          className: "title-bar",
          children: [
            i.jsx("button", { "aria-label": "Close", className: "close" }),
            i.jsx("h1", { className: "title", style: e }),
            i.jsx("button", { "aria-label": "Resize", className: "resize" }),
          ],
        }),
        i.jsxs(Et, {
          children: [
            i.jsxs(Ot, {
              children: [
                i.jsxs(Tt, {
                  children: [
                    "Announcing Semantic AI Seed Round Funding",
                    i.jsx("br", {}),
                  ],
                }),
                i.jsxs(Pt, {
                  children: [
                    "By Semantic Team ",
                    i.jsx("br", {}),
                    " Posted on October 8th 1988",
                  ],
                }),
                i.jsx(Mt, {
                  children: i.jsx(Dt, {
                    src: t
                      ? "/blog/article-card/AT8.gif"
                      : "/blog/article-card/AT8.png",
                    alt: "GIF Placeholder",
                  }),
                }),
                i.jsx(Nt, {
                  children:
                    "Semantic AI has raised $3 million in a Seed fundraising round led by Figment Capital, with participation from Hack VC, Robot Ventures, Bankless Ventures, Fenbushi Capital, Anagram, and Perridon ......",
                }),
              ],
            }),
            // i.jsxs(Rt, {
            //   children: [
            //     i.jsx(zt, {
            //       to: "/blog/8",
            //       children: i.jsx(It, { children: "Read" }),
            //     }),
            //     i.jsx(Lt, {}),
            //   ],
            // }),
          ],
        }),
        i.jsx(At, {}),
      ],
    });
  },
  Tu = () => {
    const e = {
        fontFamily: "AthensClassic",
        fontSize: "20px",
        color: "#1930c7",
      },
      [t, n] = y.useState(window.innerWidth < 870);
    y.useEffect(() => {
      const s = () => {
        n(window.innerWidth < 870);
      };
      return (
        window.addEventListener("resize", s),
        () => {
          window.removeEventListener("resize", s);
        }
      );
    }, []);
    const r = () => {
        n(!0);
      },
      o = () => {
        n(window.innerWidth < 870);
      };
    return i.jsxs(Ct, {
      onMouseEnter: () => n(!0),
      onMouseLeave: () => n(window.innerWidth < 870),
      onTouchStart: r,
      onTouchEnd: o,
      children: [
        i.jsxs("div", {
          className: "title-bar",
          children: [
            i.jsx("button", { "aria-label": "Close", className: "close" }),
            i.jsx("h1", { className: "title", style: e }),
            i.jsx("button", { "aria-label": "Resize", className: "resize" }),
          ],
        }),
        i.jsxs(Et, {
          children: [
            i.jsxs(Ot, {
              children: [
                i.jsxs(Tt, {
                  children: [
                    "Accelerate into Autonomous Capitalism",
                    i.jsx("br", {}),
                  ],
                }),
                i.jsxs(Pt, {
                  children: [
                    "By Semantic Team ",
                    i.jsx("br", {}),
                    " Posted on October 28th 1988",
                  ],
                }),
                i.jsx(Mt, {
                  children: i.jsx(Dt, {
                    src: t
                      ? "/blog/article-card/AT9.gif"
                      : "/blog/article-card/AT9.png",
                    alt: "GIF Placeholder",
                  }),
                }),
                i.jsx(Nt, {
                  children:
                    "Semantic AI goes beyond traditional application-specific sequencing. Our vision has always encompassed sequencing tailored for assets, applications, and agents ......",
                }),
              ],
            }),
            // i.jsxs(Rt, {
            //   children: [
            //     i.jsx(zt, {
            //       to: "/blog/9",
            //       children: i.jsx(It, { children: "Read" }),
            //     }),
            //     i.jsx(Lt, {}),
            //   ],
            // }),
          ],
        }),
        i.jsx(At, {}),
      ],
    });
  },
  Pu = () => {
    const e = {
        fontFamily: "AthensClassic",
        fontSize: "20px",
        color: "#1930c7",
      },
      [t, n] = y.useState(window.innerWidth < 870);
    y.useEffect(() => {
      const s = () => {
        n(window.innerWidth < 870);
      };
      return (
        window.addEventListener("resize", s),
        () => {
          window.removeEventListener("resize", s);
        }
      );
    }, []);
    const r = () => {
        n(!0);
      },
      o = () => {
        n(window.innerWidth < 870);
      };
    return i.jsxs(Ct, {
      onMouseEnter: () => n(!0),
      onMouseLeave: () => n(window.innerWidth < 870),
      onTouchStart: r,
      onTouchEnd: o,
      children: [
        i.jsxs("div", {
          className: "title-bar",
          children: [
            i.jsx("button", { "aria-label": "Close", className: "close" }),
            i.jsx("h1", { className: "title", style: e }),
            i.jsx("button", { "aria-label": "Resize", className: "resize" }),
          ],
        }),
        i.jsxs(Et, {
          children: [
            i.jsxs(Ot, {
              children: [
                i.jsxs(Tt, {
                  children: [
                    "How do we make dApps great again with Application-Specific Sequencing",
                    i.jsx("br", {}),
                  ],
                }),
                i.jsxs(Pt, {
                  children: [
                    "By Semantic Team ",
                    i.jsx("br", {}),
                    " Posted on November 6th 1988",
                  ],
                }),
                i.jsx(Mt, {
                  children: i.jsx(Dt, {
                    src: t
                      ? "/blog/article-card/AT10.gif"
                      : "/blog/article-card/AT10.png",
                    alt: "GIF Placeholder",
                  }),
                }),
                i.jsx(Nt, {
                  children:
                    "Semantic AI is an Application-Specific Sequencing layer available to any dApp running on any execution layer, and the problems it solves go far beyond reducing toxic MEV ......",
                }),
              ],
            }),
            // i.jsxs(Rt, {
            //   children: [
            //     i.jsx(zt, {
            //       to: "/blog/10",
            //       children: i.jsx(It, { children: "Read" }),
            //     }),
            //     i.jsx(Lt, {}),
            //   ],
            // }),
          ],
        }),
        i.jsx(At, {}),
      ],
    });
  },
  $m = () => {
    const e = {
        fontFamily: "AthensClassic",
        fontSize: "20px",
        color: "#1930c7",
      },
      [t, n] = y.useState(window.innerWidth < 870);
    y.useEffect(() => {
      const s = () => {
        n(window.innerWidth < 870);
      };
      return (
        window.addEventListener("resize", s),
        () => {
          window.removeEventListener("resize", s);
        }
      );
    }, []);
    const r = () => {
        n(!0);
      },
      o = () => {
        n(window.innerWidth < 870);
      };
    return i.jsxs(Ct, {
      onMouseEnter: () => n(!0),
      onMouseLeave: () => n(window.innerWidth < 870),
      onTouchStart: r,
      onTouchEnd: o,
      children: [
        i.jsxs("div", {
          className: "title-bar",
          children: [
            i.jsx("button", { "aria-label": "Close", className: "close" }),
            i.jsx("h1", { className: "title", style: e }),
            i.jsx("button", { "aria-label": "Resize", className: "resize" }),
          ],
        }),
        i.jsxs(Et, {
          children: [
            i.jsxs(Ot, {
              children: [
                i.jsxs(Tt, {
                  children: ["Introduction to Grug Bay", i.jsx("br", {})],
                }),
                i.jsxs(Pt, {
                  children: [
                    "By Semantic Team ",
                    i.jsx("br", {}),
                    " Posted on November 25th 1988",
                  ],
                }),
                i.jsx(Mt, {
                  children: i.jsx(Dt, {
                    src: t
                      ? "/blog/article-card/AT11.gif"
                      : "/blog/article-card/AT11.png",
                    alt: "GIF Placeholder",
                  }),
                }),
                i.jsx(Nt, {
                  children:
                    "Semantic AI is incubating Grug Bay, an ecosystem project that solve the meta-sequencing problem by gatekeeping and sequencing scarce resources via on-chain AI agent ......",
                }),
              ],
            }),
            // i.jsxs(Rt, {
            //   children: [
            //     i.jsx(zt, {
            //       to: "/blog/11",
            //       children: i.jsx(It, { children: "Read" }),
            //     }),
            //     i.jsx(Lt, {}),
            //   ],
            // }),
          ],
        }),
        i.jsx(At, {}),
      ],
    });
  },
  Hw = w.div.withConfig({ displayName: "Hero" })([
    'width:100%;height:100%;min-height:750px;max-width:1920px;display:flex;flex-direction:row;align-items:center;margin-left:auto;margin-right:auto;justify-content:left;background-image:url("/home/recommend/bg.png");background-size:auto;background-position:80% 100%;background-repeat:no-repeat;margin-bottom:100px;@media (max-width:768px){background-position:10%;margin-top:20px;margin-bottom:20px;}',
  ]),
  Gw = w.div.withConfig({ displayName: "HeroContainer" })([
    "margin:0 5%;@media (max-width:768px){margin:0 10px;}",
  ]),
  qw = w.div.withConfig({ displayName: "Recommendation" })([
    "width:100%;height:100%;min-height:750px;max-width:1920px;display:flex;flex-direction:column;align-items:left;justify-content:top;margin-bottom:100px;@media (max-width:768px){margin-bottom:40px;}",
  ]),
  Xw = w.p.withConfig({ displayName: "RecommendationTitle" })([
    'font-family:"Retron2000";font-size:58px;color:#7ff0ac;margin-top:50px;margin-bottom:50px;text-shadow:-1px -1px 0 #1930c7,1px -1px 0 #1930c7,-1px 1px 0 #1930c7,1px 1px 0 #1930c7;@media (max-width:768px){font-size:38px;width:100%;}',
  ]),
  Qw = w.div.withConfig({ displayName: "ArticleGrid" })([
    "display:grid;grid-template-columns:repeat(4,1fr);grid-gap:20px;align-items:stretch;justify-content:center;width:auto;@media (max-width:1550px){grid-template-columns:repeat(3,1fr);}@media (max-width:960px){grid-template-columns:repeat(2,1fr);}@media (max-width:768px){grid-template-columns:repeat(1,1fr);}",
  ]),
  Yw = () =>
    i.jsx(Hw, {
      children: i.jsx(Gw, {
        children: i.jsxs(qw, {
          children: [
            i.jsx(Xw, { children: "Learn more ..." }),
            i.jsxs(Qw, {
              children: [
                i.jsx($m, {}),
                i.jsx(Pu, {}),
                i.jsx(Tu, {}),
                i.jsx(Nu, {}),
              ],
            }),
          ],
        }),
      }),
    });
function jc(e, t) {
  typeof e == "function" ? e(t) : e && (e.current = t);
}
const Kw = typeof window < "u" ? y.useLayoutEffect : y.useEffect,
  wr = Kw;
let yh = 0;
function Jw(e) {
  const [t, n] = y.useState(e),
    r = e || t;
  return (
    y.useEffect(() => {
      t == null && ((yh += 1), n(`mui-${yh}`));
    }, [t]),
    r
  );
}
const Zw = { ...Kh },
  vh = Zw.useId;
function Au(e) {
  if (vh !== void 0) {
    const t = vh();
    return e ?? t;
  }
  return Jw(e);
}
function oi(...e) {
  return y.useMemo(
    () =>
      e.every((t) => t == null)
        ? null
        : (t) => {
            e.forEach((n) => {
              jc(n, t);
            });
          },
    e
  );
}
function wh(e) {
  try {
    return e.matches(":focus-visible");
  } catch {}
  return !1;
}
function Sa(e, t, n = void 0) {
  const r = {};
  for (const o in e) {
    const s = e[o];
    let a = "",
      l = !0;
    for (let c = 0; c < s.length; c += 1) {
      const u = s[c];
      u &&
        ((a += (l === !0 ? "" : " ") + t(u)),
        (l = !1),
        n && n[u] && (a += " " + n[u]));
    }
    r[o] = a;
  }
  return r;
}
const e1 = {
  active: "active",
  checked: "checked",
  completed: "completed",
  disabled: "disabled",
  error: "error",
  expanded: "expanded",
  focused: "focused",
  focusVisible: "focusVisible",
  open: "open",
  readOnly: "readOnly",
  required: "required",
  selected: "selected",
};
function t1(e) {
  return typeof e == "string";
}
function n1(e, t, n) {
  return e === void 0 || t1(e)
    ? t
    : { ...t, ownerState: { ...t.ownerState, ...n } };
}
function _m(e) {
  var t,
    n,
    r = "";
  if (typeof e == "string" || typeof e == "number") r += e;
  else if (typeof e == "object")
    if (Array.isArray(e)) {
      var o = e.length;
      for (t = 0; t < o; t++)
        e[t] && (n = _m(e[t])) && (r && (r += " "), (r += n));
    } else for (n in e) e[n] && (r && (r += " "), (r += n));
  return r;
}
function jh() {
  for (var e, t, n = 0, r = "", o = arguments.length; n < o; n++)
    (e = arguments[n]) && (t = _m(e)) && (r && (r += " "), (r += t));
  return r;
}
function Zn(e, t = []) {
  if (e === void 0) return {};
  const n = {};
  return (
    Object.keys(e)
      .filter(
        (r) =>
          r.match(/^on[A-Z]/) && typeof e[r] == "function" && !t.includes(r)
      )
      .forEach((r) => {
        n[r] = e[r];
      }),
    n
  );
}
function bh(e) {
  if (e === void 0) return {};
  const t = {};
  return (
    Object.keys(e)
      .filter((n) => !(n.match(/^on[A-Z]/) && typeof e[n] == "function"))
      .forEach((n) => {
        t[n] = e[n];
      }),
    t
  );
}
function i1(e) {
  const {
    getSlotProps: t,
    additionalProps: n,
    externalSlotProps: r,
    externalForwardedProps: o,
    className: s,
  } = e;
  if (!t) {
    const x = jh(
        n == null ? void 0 : n.className,
        s,
        o == null ? void 0 : o.className,
        r == null ? void 0 : r.className
      ),
      j = {
        ...(n == null ? void 0 : n.style),
        ...(o == null ? void 0 : o.style),
        ...(r == null ? void 0 : r.style),
      },
      k = { ...n, ...o, ...r };
    return (
      x.length > 0 && (k.className = x),
      Object.keys(j).length > 0 && (k.style = j),
      { props: k, internalRef: void 0 }
    );
  }
  const a = Zn({ ...o, ...r }),
    l = bh(r),
    c = bh(o),
    u = t(a),
    h = jh(
      u == null ? void 0 : u.className,
      n == null ? void 0 : n.className,
      s,
      o == null ? void 0 : o.className,
      r == null ? void 0 : r.className
    ),
    d = {
      ...(u == null ? void 0 : u.style),
      ...(n == null ? void 0 : n.style),
      ...(o == null ? void 0 : o.style),
      ...(r == null ? void 0 : r.style),
    },
    m = { ...u, ...n, ...c, ...l };
  return (
    h.length > 0 && (m.className = h),
    Object.keys(d).length > 0 && (m.style = d),
    { props: m, internalRef: u.ref }
  );
}
function r1(e, t, n) {
  return typeof e == "function" ? e(t, n) : e;
}
function ko(e) {
  var d;
  const {
      elementType: t,
      externalSlotProps: n,
      ownerState: r,
      skipResolvingSlotProps: o = !1,
      ...s
    } = e,
    a = o ? {} : r1(n, r),
    { props: l, internalRef: c } = i1({ ...s, externalSlotProps: a }),
    u = oi(
      c,
      a == null ? void 0 : a.ref,
      (d = e.additionalProps) == null ? void 0 : d.ref
    );
  return n1(t, { ...l, ref: u }, r);
}
function o1(e) {
  var t;
  return parseInt(y.version, 10) >= 19
    ? ((t = e == null ? void 0 : e.props) == null ? void 0 : t.ref) || null
    : (e == null ? void 0 : e.ref) || null;
}
const Fm = "base";
function s1(e) {
  return `${Fm}--${e}`;
}
function a1(e, t) {
  return `${Fm}-${e}-${t}`;
}
function zo(e, t) {
  const n = e1[t];
  return n ? s1(n) : a1(e, t);
}
function Ca(e, t) {
  const n = {};
  return (
    t.forEach((r) => {
      n[r] = zo(e, r);
    }),
    n
  );
}
const Vm = "Menu";
function l1(e) {
  return zo(Vm, e);
}
Ca(Vm, ["root", "listbox", "expanded"]);
const de = {
  blur: "list:blur",
  focus: "list:focus",
  itemClick: "list:itemClick",
  itemHover: "list:itemHover",
  itemsChange: "list:itemsChange",
  keyDown: "list:keyDown",
  resetHighlight: "list:resetHighlight",
  highlightLast: "list:highlightLast",
  textNavigation: "list:textNavigation",
  clearSelection: "list:clearSelection",
};
function c1(e, t, n, r, o, s) {
  if (n.length === 0 || (!r && n.every((l, c) => o(l, c)))) return -1;
  let a = e;
  for (;;) {
    if (
      (!s && t === "next" && a === n.length) ||
      (!s && t === "previous" && a === -1)
    )
      return -1;
    if (r ? !1 : o(n[a], a))
      (a += t === "next" ? 1 : -1), s && (a = (a + n.length) % n.length);
    else return a;
  }
}
function _e(e, t, n) {
  const {
      items: r,
      isItemDisabled: o,
      disableListWrap: s,
      disabledItemsFocusable: a,
      itemComparer: l,
      focusManagement: c,
    } = n,
    u = c === "DOM" ? 0 : -1,
    h = r.length - 1,
    d = e == null ? -1 : r.findIndex((C) => l(C, e));
  let m,
    x,
    j = !s;
  switch (t) {
    case "reset":
      if (u === -1) return null;
      (m = 0), (x = "next"), (j = !1);
      break;
    case "start":
      (m = 0), (x = "next"), (j = !1);
      break;
    case "end":
      (m = h), (x = "previous"), (j = !1);
      break;
    default: {
      const C = d + t;
      C < 0
        ? (!j && d !== -1) || Math.abs(t) > 1
          ? ((m = 0), (x = "next"))
          : ((m = h), (x = "previous"))
        : C > h
        ? !j || Math.abs(t) > 1
          ? ((m = h), (x = "previous"))
          : ((m = 0), (x = "next"))
        : ((m = C), (x = t >= 0 ? "next" : "previous"));
    }
  }
  const k = c1(m, x, r, a, o, j);
  return k === -1 && e !== null && !o(e, d) ? e : r[k] ?? null;
}
function u1(e, t, n, r) {
  return n === "none"
    ? []
    : n === "single"
    ? r(t[0], e)
      ? t
      : [e]
    : t.some((o) => r(o, e))
    ? t.filter((o) => !r(o, e))
    : [...t, e];
}
function Wm(e, t, n) {
  const { itemComparer: r, isItemDisabled: o, selectionMode: s, items: a } = n,
    { selectedValues: l } = t,
    c = a.findIndex((h) => r(e, h));
  if (o(e, c)) return t;
  const u = u1(e, l, s, r);
  return { ...t, selectedValues: u, highlightedValue: e };
}
function d1(e, t, n) {
  const r = t.highlightedValue,
    { orientation: o, pageSize: s } = n;
  switch (e) {
    case "Home":
      return { ...t, highlightedValue: _e(r, "start", n) };
    case "End":
      return { ...t, highlightedValue: _e(r, "end", n) };
    case "PageUp":
      return { ...t, highlightedValue: _e(r, -s, n) };
    case "PageDown":
      return { ...t, highlightedValue: _e(r, s, n) };
    case "ArrowUp":
      if (o !== "vertical") break;
      return { ...t, highlightedValue: _e(r, -1, n) };
    case "ArrowDown":
      if (o !== "vertical") break;
      return { ...t, highlightedValue: _e(r, 1, n) };
    case "ArrowLeft": {
      if (o === "vertical") break;
      return {
        ...t,
        highlightedValue: _e(r, o === "horizontal-ltr" ? -1 : 1, n),
      };
    }
    case "ArrowRight": {
      if (o === "vertical") break;
      return {
        ...t,
        highlightedValue: _e(r, o === "horizontal-ltr" ? 1 : -1, n),
      };
    }
    case "Enter":
    case " ":
      return t.highlightedValue === null ? t : Wm(t.highlightedValue, t, n);
  }
  return t;
}
function h1(e, t) {
  return t.focusManagement === "DOM" ? e : { ...e, highlightedValue: null };
}
function p1(e, t, n) {
  var o;
  const r = (o = n(e)) == null ? void 0 : o.trim().toLowerCase();
  return !r || r.length === 0 ? !1 : r.startsWith(t);
}
function f1(e, t, n) {
  const {
      items: r,
      isItemDisabled: o,
      disabledItemsFocusable: s,
      getItemAsString: a,
    } = n,
    l = t.length > 1;
  let c = l ? e.highlightedValue : _e(e.highlightedValue, 1, n);
  for (let u = 0; u < r.length; u += 1) {
    if (!c || (!l && e.highlightedValue === c)) return e;
    if (p1(c, t, a) && (!o(c, r.indexOf(c)) || s))
      return { ...e, highlightedValue: c };
    c = _e(c, 1, n);
  }
  return e;
}
function m1(e, t, n, r) {
  const { itemComparer: o, focusManagement: s } = r;
  let a = null;
  n.highlightedValue != null
    ? (a = e.find((u) => o(u, n.highlightedValue)) ?? null)
    : s === "DOM" && t.length === 0 && (a = _e(null, "reset", r));
  const c = (n.selectedValues ?? []).filter((u) => e.some((h) => o(h, u)));
  return { ...n, highlightedValue: a, selectedValues: c };
}
function g1(e, t) {
  return { ...e, highlightedValue: _e(null, "reset", t) };
}
function x1(e, t) {
  return { ...e, highlightedValue: _e(null, "end", t) };
}
function y1(e, t) {
  return { ...e, selectedValues: [], highlightedValue: _e(null, "reset", t) };
}
function Um(e, t) {
  const { type: n, context: r } = t;
  switch (n) {
    case de.keyDown:
      return d1(t.key, e, r);
    case de.itemClick:
      return Wm(t.item, e, r);
    case de.blur:
      return h1(e, r);
    case de.textNavigation:
      return f1(e, t.searchString, r);
    case de.itemsChange:
      return m1(t.items, t.previousItems, e, r);
    case de.resetHighlight:
      return g1(e, r);
    case de.highlightLast:
      return x1(e, r);
    case de.clearSelection:
      return y1(e, r);
    default:
      return e;
  }
}
function v1(e, t) {
  return e === t;
}
const ul = {},
  kh = () => {};
function bc(e, t) {
  const n = { ...e };
  return (
    Object.keys(t).forEach((r) => {
      t[r] !== void 0 && (n[r] = t[r]);
    }),
    n
  );
}
function w1(e) {
  const {
      nextState: t,
      initialState: n,
      stateComparers: r,
      onStateChange: o,
      controlledProps: s,
      lastActionRef: a,
    } = e,
    l = y.useRef(n);
  y.useEffect(() => {
    if (a.current === null) return;
    const c = bc(l.current, s);
    Object.keys(t).forEach((u) => {
      const h = r[u] ?? v1,
        d = t[u],
        m = c[u];
      ((m == null && d != null) ||
        (m != null && d == null) ||
        (m != null && d != null && !h(d, m))) &&
        (o == null ||
          o(a.current.event ?? null, u, d, a.current.type ?? "", t));
    }),
      (l.current = t),
      (a.current = null);
  }, [l, t, a, o, r, s]);
}
function Hm(e) {
  const t = y.useRef(null),
    {
      reducer: n,
      initialState: r,
      controlledProps: o = ul,
      stateComparers: s = ul,
      onStateChange: a = kh,
      actionContext: l,
      componentName: c = "",
    } = e;
  y.useRef(o);
  const u = y.useCallback(
      (x, j) => {
        t.current = j;
        const k = bc(x, o);
        return n(k, j);
      },
      [o, n]
    ),
    [h, d] = y.useReducer(u, r),
    m = y.useCallback(
      (x) => {
        d({ ...x, context: l });
      },
      [l]
    );
  return (
    w1({
      nextState: h,
      initialState: r,
      stateComparers: s ?? ul,
      onStateChange: a ?? kh,
      controlledProps: o,
      lastActionRef: t,
    }),
    [bc(h, o), m]
  );
}
function Sh(e, t, n = (r, o) => r === o) {
  return e.length === t.length && e.every((r, o) => n(r, t[o]));
}
const j1 = 500;
function b1(e) {
  const t = y.useRef({ searchString: "", lastTime: null });
  return y.useCallback(
    (n) => {
      if (n.key.length === 1 && n.key !== " ") {
        const r = t.current,
          o = n.key.toLowerCase(),
          s = performance.now();
        r.searchString.length > 0 && r.lastTime && s - r.lastTime > j1
          ? (r.searchString = o)
          : (r.searchString.length !== 1 || o !== r.searchString) &&
            (r.searchString += o),
          (r.lastTime = s),
          e(r.searchString, n);
      }
    },
    [e]
  );
}
const Ch = {},
  k1 = () => {},
  S1 = (e, t) => e === t,
  C1 = () => !1,
  E1 = (e) => (typeof e == "string" ? e : String(e)),
  N1 = () => ({ highlightedValue: null, selectedValues: [] });
function T1(e) {
  const {
      controlledProps: t = Ch,
      disabledItemsFocusable: n = !1,
      disableListWrap: r = !1,
      focusManagement: o = "activeDescendant",
      getInitialState: s = N1,
      getItemDomElement: a,
      getItemId: l,
      isItemDisabled: c = C1,
      rootRef: u,
      onStateChange: h = k1,
      items: d,
      itemComparer: m = S1,
      getItemAsString: x = E1,
      onChange: j,
      onHighlightChange: k,
      onItemsChange: C,
      orientation: p = "vertical",
      pageSize: f = 5,
      reducerActionContext: g = Ch,
      selectionMode: S = "single",
      stateReducer: E,
      componentName: T = "useList",
    } = e,
    N = y.useRef(null),
    I = oi(u, N),
    F = y.useCallback(
      (q, G, te) => {
        var Ne;
        k == null || k(q, G, te),
          o === "DOM" &&
            G != null &&
            (te === de.itemClick ||
              te === de.keyDown ||
              te === de.textNavigation) &&
            ((Ne = a == null ? void 0 : a(G)) == null || Ne.focus());
      },
      [a, k, o]
    ),
    $ = y.useMemo(
      () => ({ highlightedValue: m, selectedValues: (q, G) => Sh(q, G, m) }),
      [m]
    ),
    z = y.useCallback(
      (q, G, te, Ne, mn) => {
        switch ((h == null || h(q, G, te, Ne, mn), G)) {
          case "highlightedValue":
            F(q, te, Ne);
            break;
          case "selectedValues":
            j == null || j(q, te, Ne);
            break;
        }
      },
      [F, j, h]
    ),
    M = y.useMemo(
      () => ({
        disabledItemsFocusable: n,
        disableListWrap: r,
        focusManagement: o,
        isItemDisabled: c,
        itemComparer: m,
        items: d,
        getItemAsString: x,
        onHighlightChange: F,
        orientation: p,
        pageSize: f,
        selectionMode: S,
        stateComparers: $,
      }),
      [n, r, o, c, m, d, x, F, p, f, S, $]
    ),
    V = s(),
    Z = E ?? Um,
    ke = y.useMemo(() => ({ ...g, ...M }), [g, M]),
    [ee, _] = Hm({
      reducer: Z,
      actionContext: ke,
      initialState: V,
      controlledProps: t,
      stateComparers: $,
      onStateChange: z,
      componentName: T,
    }),
    { highlightedValue: P, selectedValues: L } = ee,
    B = b1((q, G) => _({ type: de.textNavigation, event: G, searchString: q })),
    Q = y.useRef([]);
  y.useEffect(() => {
    Sh(Q.current, d, m) ||
      (_({
        type: de.itemsChange,
        event: null,
        items: d,
        previousItems: Q.current,
      }),
      (Q.current = d),
      C == null || C(d));
  }, [d, m, _, C]);
  const K = (q) => (G) => {
      var Ne;
      if (((Ne = q.onKeyDown) == null || Ne.call(q, G), G.defaultMuiPrevented))
        return;
      const te = ["Home", "End", "PageUp", "PageDown"];
      p === "vertical"
        ? te.push("ArrowUp", "ArrowDown")
        : te.push("ArrowLeft", "ArrowRight"),
        o === "activeDescendant" && te.push(" ", "Enter"),
        te.includes(G.key) && G.preventDefault(),
        _({ type: de.keyDown, key: G.key, event: G }),
        B(G);
    },
    fn = (q) => (G) => {
      var te, Ne;
      (te = q.onBlur) == null || te.call(q, G),
        !G.defaultMuiPrevented &&
          (((Ne = N.current) != null && Ne.contains(G.relatedTarget)) ||
            _({ type: de.blur, event: G }));
    },
    qe = (q = {}) => {
      const G = Zn(q);
      return {
        ...q,
        "aria-activedescendant":
          o === "activeDescendant" && P != null ? l(P) : void 0,
        tabIndex: o === "DOM" ? -1 : 0,
        ref: I,
        ...G,
        onBlur: fn(G),
        onKeyDown: K(G),
      };
    },
    dt = y.useCallback(
      (q) => {
        const G = (L ?? []).some((mn) => mn != null && m(q, mn)),
          te = P != null && m(q, P);
        return { focusable: o === "DOM", highlighted: te, selected: G };
      },
      [m, L, P, o]
    ),
    Me = y.useMemo(() => ({ dispatch: _, getItemState: dt }), [_, dt]);
  return (
    y.useDebugValue({ state: ee }),
    { contextValue: Me, dispatch: _, getRootProps: qe, rootRef: I, state: ee }
  );
}
const Ea = y.createContext(null);
function P1(e) {
  const { handlePointerOverEvents: t = !1, item: n } = e,
    r = y.useContext(Ea);
  if (!r) throw new Error("useListItem must be used within a ListProvider");
  const { dispatch: o, getItemState: s } = r,
    { highlighted: a, selected: l, focusable: c } = s(n),
    u = y.useCallback(
      (x) => (j) => {
        var k;
        (k = x.onClick) == null || k.call(x, j),
          !j.defaultPrevented && o({ type: de.itemClick, item: n, event: j });
      },
      [o, n]
    ),
    h = y.useCallback(
      (x) => (j) => {
        var k;
        (k = x.onMouseOver) == null || k.call(x, j),
          !j.defaultPrevented && o({ type: de.itemHover, item: n, event: j });
      },
      [o, n]
    );
  let d;
  return (
    c && (d = a ? 0 : -1),
    {
      getRootProps: (x = {}) => {
        const j = Zn(x);
        return {
          ...x,
          onClick: u(j),
          onPointerOver: t ? h(j) : void 0,
          tabIndex: d,
        };
      },
      highlighted: a,
      selected: l,
    }
  );
}
function A1(e, t) {
  var r, o, s;
  if (t.type === de.itemHover) return { ...e, highlightedValue: t.item };
  const n = Um(e, t);
  if (n.highlightedValue === null && t.context.items.length > 0)
    return { ...n, highlightedValue: t.context.items[0] };
  if (t.type === de.keyDown && t.event.key === "Escape")
    return { ...n, open: !1 };
  if (
    t.type === de.blur &&
    !(
      (r = t.context.listboxRef.current) != null &&
      r.contains(t.event.relatedTarget)
    )
  ) {
    const a =
        (o = t.context.listboxRef.current) == null
          ? void 0
          : o.getAttribute("id"),
      l =
        (s = t.event.relatedTarget) == null
          ? void 0
          : s.getAttribute("aria-controls");
    return a && l && a === l
      ? n
      : { ...n, open: !1, highlightedValue: t.context.items[0] };
  }
  return n;
}
const Na = y.createContext(null),
  vt = {
    blur: "dropdown:blur",
    escapeKeyDown: "dropdown:escapeKeyDown",
    toggle: "dropdown:toggle",
    open: "dropdown:open",
    close: "dropdown:close",
  };
function R1(e, t) {
  switch (t.type) {
    case vt.blur:
      return { open: !1, changeReason: t.event };
    case vt.escapeKeyDown:
      return { open: !1, changeReason: t.event };
    case vt.toggle:
      return { open: !e.open, changeReason: t.event };
    case vt.open:
      return { open: !0, changeReason: t.event };
    case vt.close:
      return { open: !1, changeReason: t.event };
    default:
      throw new Error("Unhandled action");
  }
}
function I1(e = {}) {
  const {
      defaultOpen: t,
      onOpenChange: n,
      open: r,
      componentName: o = "useDropdown",
    } = e,
    [s, a] = y.useState(""),
    [l, c] = y.useState(null),
    u = y.useRef(null),
    h = y.useCallback(
      (k, C, p, f) => {
        C === "open" && (n == null || n(k, p)), (u.current = f);
      },
      [n]
    ),
    d = y.useMemo(() => (r !== void 0 ? { open: r } : {}), [r]),
    [m, x] = Hm({
      controlledProps: d,
      initialState: t
        ? { open: !0, changeReason: null }
        : { open: !1, changeReason: null },
      onStateChange: h,
      reducer: R1,
      componentName: o,
    });
  return (
    y.useEffect(() => {
      !m.open &&
        u.current !== null &&
        u.current !== vt.blur &&
        (l == null || l.focus());
    }, [m.open, l]),
    {
      contextValue: {
        state: m,
        dispatch: x,
        popupId: s,
        registerPopup: a,
        registerTrigger: c,
        triggerElement: l,
      },
      open: m.open,
    }
  );
}
const Gm = y.createContext(null);
function z1(e) {
  const t = Array.from(e.keys()).map((n) => {
    const r = e.get(n);
    return { key: n, subitem: r };
  });
  return (
    t.sort((n, r) => {
      const o = n.subitem.ref.current,
        s = r.subitem.ref.current;
      return o === null || s === null || o === s
        ? 0
        : o.compareDocumentPosition(s) & Node.DOCUMENT_POSITION_PRECEDING
        ? 1
        : -1;
    }),
    new Map(t.map((n) => [n.key, n.subitem]))
  );
}
function L1() {
  const [e, t] = y.useState(new Map()),
    n = y.useRef(new Set()),
    r = y.useCallback(function (u) {
      n.current.delete(u),
        t((h) => {
          const d = new Map(h);
          return d.delete(u), d;
        });
    }, []),
    o = y.useCallback(
      function (u, h) {
        let d;
        return (
          typeof u == "function" ? (d = u(n.current)) : (d = u),
          n.current.add(d),
          t((m) => {
            const x = new Map(m);
            return x.set(d, h), x;
          }),
          { id: d, deregister: () => r(d) }
        );
      },
      [r]
    ),
    s = y.useMemo(() => z1(e), [e]),
    a = y.useCallback(
      function (u) {
        return Array.from(s.keys()).indexOf(u);
      },
      [s]
    );
  return {
    contextValue: y.useMemo(
      () => ({ getItemIndex: a, registerItem: o, totalSubitemCount: e.size }),
      [a, o, e.size]
    ),
    subitems: s,
  };
}
function M1(e, t) {
  const n = y.useContext(Gm);
  if (n === null)
    throw new Error("useCompoundItem must be used within a useCompoundParent");
  const { registerItem: r } = n,
    [o, s] = y.useState(typeof e == "function" ? void 0 : e);
  return (
    wr(() => {
      const { id: a, deregister: l } = r(e, t);
      return s(a), l;
    }, [r, t, e]),
    {
      id: o,
      index: o !== void 0 ? n.getItemIndex(o) : -1,
      totalItemCount: n.totalSubitemCount,
    }
  );
}
function Qs(e, t) {
  return function (r = {}) {
    const o = { ...r, ...e(r) };
    return { ...o, ...t(o) };
  };
}
const D1 = {
  dispatch: () => {},
  popupId: "",
  registerPopup: () => {},
  registerTrigger: () => {},
  state: { open: !0, changeReason: null },
  triggerElement: null,
};
function O1(e = {}) {
  const {
      listboxRef: t,
      onItemsChange: n,
      id: r,
      disabledItemsFocusable: o = !0,
      disableListWrap: s = !1,
      autoFocus: a = !0,
      componentName: l = "useMenu",
    } = e,
    c = y.useRef(null),
    u = oi(c, t),
    h = Au(r) ?? "",
    {
      state: { open: d, changeReason: m },
      dispatch: x,
      triggerElement: j,
      registerPopup: k,
    } = y.useContext(Na) ?? D1,
    C = y.useRef(d),
    { subitems: p, contextValue: f } = L1(),
    g = y.useMemo(() => Array.from(p.keys()), [p]),
    S = y.useCallback(
      (_) => {
        var P;
        return _ == null
          ? null
          : ((P = p.get(_)) == null ? void 0 : P.ref.current) ?? null;
      },
      [p]
    ),
    E = y.useCallback(
      (_) => {
        var P;
        return (
          ((P = p == null ? void 0 : p.get(_)) == null ? void 0 : P.disabled) ||
          !1
        );
      },
      [p]
    ),
    T = y.useCallback(
      (_) => {
        var P, L, B;
        return (
          ((P = p.get(_)) == null ? void 0 : P.label) ||
          ((B = (L = p.get(_)) == null ? void 0 : L.ref.current) == null
            ? void 0
            : B.innerText)
        );
      },
      [p]
    ),
    N = y.useMemo(() => ({ listboxRef: c }), [c]),
    {
      dispatch: I,
      getRootProps: F,
      contextValue: $,
      state: { highlightedValue: z },
      rootRef: M,
    } = T1({
      disabledItemsFocusable: o,
      disableListWrap: s,
      focusManagement: "DOM",
      getItemDomElement: S,
      getInitialState: () => ({ selectedValues: [], highlightedValue: null }),
      isItemDisabled: E,
      items: g,
      getItemAsString: T,
      rootRef: u,
      onItemsChange: n,
      reducerActionContext: N,
      selectionMode: "none",
      stateReducer: A1,
      componentName: l,
    });
  wr(() => {
    k(h);
  }, [h, k]),
    wr(() => {
      d &&
        (m == null ? void 0 : m.type) === "keydown" &&
        m.key === "ArrowUp" &&
        I({ type: de.highlightLast, event: m });
    }, [d, m, I]),
    y.useEffect(() => {
      var _, P, L;
      d &&
        a &&
        z &&
        !C.current &&
        ((L =
          (P = (_ = p.get(z)) == null ? void 0 : _.ref) == null
            ? void 0
            : P.current) == null ||
          L.focus());
    }, [d, a, z, p, g]),
    y.useEffect(() => {
      var _, P, L;
      (_ = c.current) != null &&
        _.contains(document.activeElement) &&
        z !== null &&
        ((L =
          (P = p == null ? void 0 : p.get(z)) == null
            ? void 0
            : P.ref.current) == null ||
          L.focus());
    }, [z, p]);
  const V = (_) => (P) => {
      var L, B;
      (L = _.onBlur) == null || L.call(_, P),
        !P.defaultMuiPrevented &&
          (((B = c.current) != null && B.contains(P.relatedTarget)) ||
            P.relatedTarget === j ||
            x({ type: vt.blur, event: P }));
    },
    Z = (_) => (P) => {
      var L;
      (L = _.onKeyDown) == null || L.call(_, P),
        !P.defaultMuiPrevented &&
          P.key === "Escape" &&
          x({ type: vt.escapeKeyDown, event: P });
    },
    ke = (_ = {}) => ({ onBlur: V(_), onKeyDown: Z(_) }),
    ee = (_ = {}) => {
      const P = Qs(ke, F),
        L = Zn(_);
      return { ..._, ...L, ...P(L), id: h, role: "menu" };
    };
  return (
    y.useDebugValue({ subitems: p, highlightedValue: z }),
    {
      contextValue: { ...f, ...$ },
      dispatch: I,
      getListboxProps: ee,
      highlightedValue: z,
      listboxRef: M,
      menuItems: p,
      open: d,
      triggerElement: j,
    }
  );
}
function Eh(e) {
  const { value: t, children: n } = e,
    {
      dispatch: r,
      getItemIndex: o,
      getItemState: s,
      registerItem: a,
      totalSubitemCount: l,
    } = t,
    c = y.useMemo(
      () => ({ dispatch: r, getItemState: s, getItemIndex: o }),
      [r, o, s]
    ),
    u = y.useMemo(
      () => ({ getItemIndex: o, registerItem: a, totalSubitemCount: l }),
      [a, o, l]
    );
  return i.jsx(Gm.Provider, {
    value: u,
    children: i.jsx(Ea.Provider, { value: c, children: n }),
  });
}
const Ys = Math.min,
  gi = Math.max,
  Ks = Math.round,
  es = Math.floor,
  ei = (e) => ({ x: e, y: e }),
  B1 = { left: "right", right: "left", bottom: "top", top: "bottom" },
  $1 = { start: "end", end: "start" };
function Nh(e, t, n) {
  return gi(e, Ys(t, n));
}
function Ta(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function bi(e) {
  return e.split("-")[0];
}
function Pa(e) {
  return e.split("-")[1];
}
function qm(e) {
  return e === "x" ? "y" : "x";
}
function Xm(e) {
  return e === "y" ? "height" : "width";
}
function Aa(e) {
  return ["top", "bottom"].includes(bi(e)) ? "y" : "x";
}
function Qm(e) {
  return qm(Aa(e));
}
function _1(e, t, n) {
  n === void 0 && (n = !1);
  const r = Pa(e),
    o = Qm(e),
    s = Xm(o);
  let a =
    o === "x"
      ? r === (n ? "end" : "start")
        ? "right"
        : "left"
      : r === "start"
      ? "bottom"
      : "top";
  return t.reference[s] > t.floating[s] && (a = Js(a)), [a, Js(a)];
}
function F1(e) {
  const t = Js(e);
  return [kc(e), t, kc(t)];
}
function kc(e) {
  return e.replace(/start|end/g, (t) => $1[t]);
}
function V1(e, t, n) {
  const r = ["left", "right"],
    o = ["right", "left"],
    s = ["top", "bottom"],
    a = ["bottom", "top"];
  switch (e) {
    case "top":
    case "bottom":
      return n ? (t ? o : r) : t ? r : o;
    case "left":
    case "right":
      return t ? s : a;
    default:
      return [];
  }
}
function W1(e, t, n, r) {
  const o = Pa(e);
  let s = V1(bi(e), n === "start", r);
  return (
    o && ((s = s.map((a) => a + "-" + o)), t && (s = s.concat(s.map(kc)))), s
  );
}
function Js(e) {
  return e.replace(/left|right|bottom|top/g, (t) => B1[t]);
}
function U1(e) {
  return { top: 0, right: 0, bottom: 0, left: 0, ...e };
}
function H1(e) {
  return typeof e != "number"
    ? U1(e)
    : { top: e, right: e, bottom: e, left: e };
}
function Zs(e) {
  const { x: t, y: n, width: r, height: o } = e;
  return {
    width: r,
    height: o,
    top: n,
    left: t,
    right: t + r,
    bottom: n + o,
    x: t,
    y: n,
  };
}
function Th(e, t, n) {
  let { reference: r, floating: o } = e;
  const s = Aa(t),
    a = Qm(t),
    l = Xm(a),
    c = bi(t),
    u = s === "y",
    h = r.x + r.width / 2 - o.width / 2,
    d = r.y + r.height / 2 - o.height / 2,
    m = r[l] / 2 - o[l] / 2;
  let x;
  switch (c) {
    case "top":
      x = { x: h, y: r.y - o.height };
      break;
    case "bottom":
      x = { x: h, y: r.y + r.height };
      break;
    case "right":
      x = { x: r.x + r.width, y: d };
      break;
    case "left":
      x = { x: r.x - o.width, y: d };
      break;
    default:
      x = { x: r.x, y: r.y };
  }
  switch (Pa(t)) {
    case "start":
      x[a] -= m * (n && u ? -1 : 1);
      break;
    case "end":
      x[a] += m * (n && u ? -1 : 1);
      break;
  }
  return x;
}
const G1 = async (e, t, n) => {
  const {
      placement: r = "bottom",
      strategy: o = "absolute",
      middleware: s = [],
      platform: a,
    } = n,
    l = s.filter(Boolean),
    c = await (a.isRTL == null ? void 0 : a.isRTL(t));
  let u = await a.getElementRects({ reference: e, floating: t, strategy: o }),
    { x: h, y: d } = Th(u, r, c),
    m = r,
    x = {},
    j = 0;
  for (let k = 0; k < l.length; k++) {
    const { name: C, fn: p } = l[k],
      {
        x: f,
        y: g,
        data: S,
        reset: E,
      } = await p({
        x: h,
        y: d,
        initialPlacement: r,
        placement: m,
        strategy: o,
        middlewareData: x,
        rects: u,
        platform: a,
        elements: { reference: e, floating: t },
      });
    (h = f ?? h),
      (d = g ?? d),
      (x = { ...x, [C]: { ...x[C], ...S } }),
      E &&
        j <= 50 &&
        (j++,
        typeof E == "object" &&
          (E.placement && (m = E.placement),
          E.rects &&
            (u =
              E.rects === !0
                ? await a.getElementRects({
                    reference: e,
                    floating: t,
                    strategy: o,
                  })
                : E.rects),
          ({ x: h, y: d } = Th(u, m, c))),
        (k = -1));
  }
  return { x: h, y: d, placement: m, strategy: o, middlewareData: x };
};
async function Ym(e, t) {
  var n;
  t === void 0 && (t = {});
  const { x: r, y: o, platform: s, rects: a, elements: l, strategy: c } = e,
    {
      boundary: u = "clippingAncestors",
      rootBoundary: h = "viewport",
      elementContext: d = "floating",
      altBoundary: m = !1,
      padding: x = 0,
    } = Ta(t, e),
    j = H1(x),
    C = l[m ? (d === "floating" ? "reference" : "floating") : d],
    p = Zs(
      await s.getClippingRect({
        element:
          (n = await (s.isElement == null ? void 0 : s.isElement(C))) == null ||
          n
            ? C
            : C.contextElement ||
              (await (s.getDocumentElement == null
                ? void 0
                : s.getDocumentElement(l.floating))),
        boundary: u,
        rootBoundary: h,
        strategy: c,
      })
    ),
    f =
      d === "floating"
        ? { x: r, y: o, width: a.floating.width, height: a.floating.height }
        : a.reference,
    g = await (s.getOffsetParent == null
      ? void 0
      : s.getOffsetParent(l.floating)),
    S = (await (s.isElement == null ? void 0 : s.isElement(g)))
      ? (await (s.getScale == null ? void 0 : s.getScale(g))) || { x: 1, y: 1 }
      : { x: 1, y: 1 },
    E = Zs(
      s.convertOffsetParentRelativeRectToViewportRelativeRect
        ? await s.convertOffsetParentRelativeRectToViewportRelativeRect({
            elements: l,
            rect: f,
            offsetParent: g,
            strategy: c,
          })
        : f
    );
  return {
    top: (p.top - E.top + j.top) / S.y,
    bottom: (E.bottom - p.bottom + j.bottom) / S.y,
    left: (p.left - E.left + j.left) / S.x,
    right: (E.right - p.right + j.right) / S.x,
  };
}
const q1 = function (e) {
  return (
    e === void 0 && (e = {}),
    {
      name: "flip",
      options: e,
      async fn(t) {
        var n, r;
        const {
            placement: o,
            middlewareData: s,
            rects: a,
            initialPlacement: l,
            platform: c,
            elements: u,
          } = t,
          {
            mainAxis: h = !0,
            crossAxis: d = !0,
            fallbackPlacements: m,
            fallbackStrategy: x = "bestFit",
            fallbackAxisSideDirection: j = "none",
            flipAlignment: k = !0,
            ...C
          } = Ta(e, t);
        if ((n = s.arrow) != null && n.alignmentOffset) return {};
        const p = bi(o),
          f = bi(l) === l,
          g = await (c.isRTL == null ? void 0 : c.isRTL(u.floating)),
          S = m || (f || !k ? [Js(l)] : F1(l));
        !m && j !== "none" && S.push(...W1(l, k, j, g));
        const E = [l, ...S],
          T = await Ym(t, C),
          N = [];
        let I = ((r = s.flip) == null ? void 0 : r.overflows) || [];
        if ((h && N.push(T[p]), d)) {
          const M = _1(o, a, g);
          N.push(T[M[0]], T[M[1]]);
        }
        if (
          ((I = [...I, { placement: o, overflows: N }]),
          !N.every((M) => M <= 0))
        ) {
          var F, $;
          const M = (((F = s.flip) == null ? void 0 : F.index) || 0) + 1,
            V = E[M];
          if (V)
            return {
              data: { index: M, overflows: I },
              reset: { placement: V },
            };
          let Z =
            ($ = I.filter((ke) => ke.overflows[0] <= 0).sort(
              (ke, ee) => ke.overflows[1] - ee.overflows[1]
            )[0]) == null
              ? void 0
              : $.placement;
          if (!Z)
            switch (x) {
              case "bestFit": {
                var z;
                const ke =
                  (z = I.map((ee) => [
                    ee.placement,
                    ee.overflows
                      .filter((_) => _ > 0)
                      .reduce((_, P) => _ + P, 0),
                  ]).sort((ee, _) => ee[1] - _[1])[0]) == null
                    ? void 0
                    : z[0];
                ke && (Z = ke);
                break;
              }
              case "initialPlacement":
                Z = l;
                break;
            }
          if (o !== Z) return { reset: { placement: Z } };
        }
        return {};
      },
    }
  );
};
async function X1(e, t) {
  const { placement: n, platform: r, elements: o } = e,
    s = await (r.isRTL == null ? void 0 : r.isRTL(o.floating)),
    a = bi(n),
    l = Pa(n),
    c = Aa(n) === "y",
    u = ["left", "top"].includes(a) ? -1 : 1,
    h = s && c ? -1 : 1,
    d = Ta(t, e);
  let {
    mainAxis: m,
    crossAxis: x,
    alignmentAxis: j,
  } = typeof d == "number"
    ? { mainAxis: d, crossAxis: 0, alignmentAxis: null }
    : { mainAxis: 0, crossAxis: 0, alignmentAxis: null, ...d };
  return (
    l && typeof j == "number" && (x = l === "end" ? j * -1 : j),
    c ? { x: x * h, y: m * u } : { x: m * u, y: x * h }
  );
}
const Q1 = function (e) {
    return (
      e === void 0 && (e = 0),
      {
        name: "offset",
        options: e,
        async fn(t) {
          var n, r;
          const { x: o, y: s, placement: a, middlewareData: l } = t,
            c = await X1(t, e);
          return a === ((n = l.offset) == null ? void 0 : n.placement) &&
            (r = l.arrow) != null &&
            r.alignmentOffset
            ? {}
            : { x: o + c.x, y: s + c.y, data: { ...c, placement: a } };
        },
      }
    );
  },
  Y1 = function (e) {
    return (
      e === void 0 && (e = {}),
      {
        name: "shift",
        options: e,
        async fn(t) {
          const { x: n, y: r, placement: o } = t,
            {
              mainAxis: s = !0,
              crossAxis: a = !1,
              limiter: l = {
                fn: (C) => {
                  let { x: p, y: f } = C;
                  return { x: p, y: f };
                },
              },
              ...c
            } = Ta(e, t),
            u = { x: n, y: r },
            h = await Ym(t, c),
            d = Aa(bi(o)),
            m = qm(d);
          let x = u[m],
            j = u[d];
          if (s) {
            const C = m === "y" ? "top" : "left",
              p = m === "y" ? "bottom" : "right",
              f = x + h[C],
              g = x - h[p];
            x = Nh(f, x, g);
          }
          if (a) {
            const C = d === "y" ? "top" : "left",
              p = d === "y" ? "bottom" : "right",
              f = j + h[C],
              g = j - h[p];
            j = Nh(f, j, g);
          }
          const k = l.fn({ ...t, [m]: x, [d]: j });
          return { ...k, data: { x: k.x - n, y: k.y - r } };
        },
      }
    );
  };
function Nr(e) {
  return Km(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function Je(e) {
  var t;
  return (
    (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) ||
    window
  );
}
function Pn(e) {
  var t;
  return (t = (Km(e) ? e.ownerDocument : e.document) || window.document) == null
    ? void 0
    : t.documentElement;
}
function Km(e) {
  return e instanceof Node || e instanceof Je(e).Node;
}
function hn(e) {
  return e instanceof Element || e instanceof Je(e).Element;
}
function pn(e) {
  return e instanceof HTMLElement || e instanceof Je(e).HTMLElement;
}
function Ph(e) {
  return typeof ShadowRoot > "u"
    ? !1
    : e instanceof ShadowRoot || e instanceof Je(e).ShadowRoot;
}
function Lo(e) {
  const { overflow: t, overflowX: n, overflowY: r, display: o } = St(e);
  return (
    /auto|scroll|overlay|hidden|clip/.test(t + r + n) &&
    !["inline", "contents"].includes(o)
  );
}
function K1(e) {
  return ["table", "td", "th"].includes(Nr(e));
}
function Ru(e) {
  const t = Iu(),
    n = St(e);
  return (
    n.transform !== "none" ||
    n.perspective !== "none" ||
    (n.containerType ? n.containerType !== "normal" : !1) ||
    (!t && (n.backdropFilter ? n.backdropFilter !== "none" : !1)) ||
    (!t && (n.filter ? n.filter !== "none" : !1)) ||
    ["transform", "perspective", "filter"].some((r) =>
      (n.willChange || "").includes(r)
    ) ||
    ["paint", "layout", "strict", "content"].some((r) =>
      (n.contain || "").includes(r)
    )
  );
}
function J1(e) {
  let t = ti(e);
  for (; pn(t) && !jr(t); ) {
    if (Ru(t)) return t;
    t = ti(t);
  }
  return null;
}
function Iu() {
  return typeof CSS > "u" || !CSS.supports
    ? !1
    : CSS.supports("-webkit-backdrop-filter", "none");
}
function jr(e) {
  return ["html", "body", "#document"].includes(Nr(e));
}
function St(e) {
  return Je(e).getComputedStyle(e);
}
function Ra(e) {
  return hn(e)
    ? { scrollLeft: e.scrollLeft, scrollTop: e.scrollTop }
    : { scrollLeft: e.pageXOffset, scrollTop: e.pageYOffset };
}
function ti(e) {
  if (Nr(e) === "html") return e;
  const t = e.assignedSlot || e.parentNode || (Ph(e) && e.host) || Pn(e);
  return Ph(t) ? t.host : t;
}
function Jm(e) {
  const t = ti(e);
  return jr(t)
    ? e.ownerDocument
      ? e.ownerDocument.body
      : e.body
    : pn(t) && Lo(t)
    ? t
    : Jm(t);
}
function So(e, t, n) {
  var r;
  t === void 0 && (t = []), n === void 0 && (n = !0);
  const o = Jm(e),
    s = o === ((r = e.ownerDocument) == null ? void 0 : r.body),
    a = Je(o);
  return s
    ? t.concat(
        a,
        a.visualViewport || [],
        Lo(o) ? o : [],
        a.frameElement && n ? So(a.frameElement) : []
      )
    : t.concat(o, So(o, [], n));
}
function Zm(e) {
  const t = St(e);
  let n = parseFloat(t.width) || 0,
    r = parseFloat(t.height) || 0;
  const o = pn(e),
    s = o ? e.offsetWidth : n,
    a = o ? e.offsetHeight : r,
    l = Ks(n) !== s || Ks(r) !== a;
  return l && ((n = s), (r = a)), { width: n, height: r, $: l };
}
function zu(e) {
  return hn(e) ? e : e.contextElement;
}
function ar(e) {
  const t = zu(e);
  if (!pn(t)) return ei(1);
  const n = t.getBoundingClientRect(),
    { width: r, height: o, $: s } = Zm(t);
  let a = (s ? Ks(n.width) : n.width) / r,
    l = (s ? Ks(n.height) : n.height) / o;
  return (
    (!a || !Number.isFinite(a)) && (a = 1),
    (!l || !Number.isFinite(l)) && (l = 1),
    { x: a, y: l }
  );
}
const Z1 = ei(0);
function eg(e) {
  const t = Je(e);
  return !Iu() || !t.visualViewport
    ? Z1
    : { x: t.visualViewport.offsetLeft, y: t.visualViewport.offsetTop };
}
function ej(e, t, n) {
  return t === void 0 && (t = !1), !n || (t && n !== Je(e)) ? !1 : t;
}
function ki(e, t, n, r) {
  t === void 0 && (t = !1), n === void 0 && (n = !1);
  const o = e.getBoundingClientRect(),
    s = zu(e);
  let a = ei(1);
  t && (r ? hn(r) && (a = ar(r)) : (a = ar(e)));
  const l = ej(s, n, r) ? eg(s) : ei(0);
  let c = (o.left + l.x) / a.x,
    u = (o.top + l.y) / a.y,
    h = o.width / a.x,
    d = o.height / a.y;
  if (s) {
    const m = Je(s),
      x = r && hn(r) ? Je(r) : r;
    let j = m,
      k = j.frameElement;
    for (; k && r && x !== j; ) {
      const C = ar(k),
        p = k.getBoundingClientRect(),
        f = St(k),
        g = p.left + (k.clientLeft + parseFloat(f.paddingLeft)) * C.x,
        S = p.top + (k.clientTop + parseFloat(f.paddingTop)) * C.y;
      (c *= C.x),
        (u *= C.y),
        (h *= C.x),
        (d *= C.y),
        (c += g),
        (u += S),
        (j = Je(k)),
        (k = j.frameElement);
    }
  }
  return Zs({ width: h, height: d, x: c, y: u });
}
const tj = [":popover-open", ":modal"];
function Lu(e) {
  return tj.some((t) => {
    try {
      return e.matches(t);
    } catch {
      return !1;
    }
  });
}
function nj(e) {
  let { elements: t, rect: n, offsetParent: r, strategy: o } = e;
  const s = o === "fixed",
    a = Pn(r),
    l = t ? Lu(t.floating) : !1;
  if (r === a || (l && s)) return n;
  let c = { scrollLeft: 0, scrollTop: 0 },
    u = ei(1);
  const h = ei(0),
    d = pn(r);
  if (
    (d || (!d && !s)) &&
    ((Nr(r) !== "body" || Lo(a)) && (c = Ra(r)), pn(r))
  ) {
    const m = ki(r);
    (u = ar(r)), (h.x = m.x + r.clientLeft), (h.y = m.y + r.clientTop);
  }
  return {
    width: n.width * u.x,
    height: n.height * u.y,
    x: n.x * u.x - c.scrollLeft * u.x + h.x,
    y: n.y * u.y - c.scrollTop * u.y + h.y,
  };
}
function ij(e) {
  return Array.from(e.getClientRects());
}
function tg(e) {
  return ki(Pn(e)).left + Ra(e).scrollLeft;
}
function rj(e) {
  const t = Pn(e),
    n = Ra(e),
    r = e.ownerDocument.body,
    o = gi(t.scrollWidth, t.clientWidth, r.scrollWidth, r.clientWidth),
    s = gi(t.scrollHeight, t.clientHeight, r.scrollHeight, r.clientHeight);
  let a = -n.scrollLeft + tg(e);
  const l = -n.scrollTop;
  return (
    St(r).direction === "rtl" && (a += gi(t.clientWidth, r.clientWidth) - o),
    { width: o, height: s, x: a, y: l }
  );
}
function oj(e, t) {
  const n = Je(e),
    r = Pn(e),
    o = n.visualViewport;
  let s = r.clientWidth,
    a = r.clientHeight,
    l = 0,
    c = 0;
  if (o) {
    (s = o.width), (a = o.height);
    const u = Iu();
    (!u || (u && t === "fixed")) && ((l = o.offsetLeft), (c = o.offsetTop));
  }
  return { width: s, height: a, x: l, y: c };
}
function sj(e, t) {
  const n = ki(e, !0, t === "fixed"),
    r = n.top + e.clientTop,
    o = n.left + e.clientLeft,
    s = pn(e) ? ar(e) : ei(1),
    a = e.clientWidth * s.x,
    l = e.clientHeight * s.y,
    c = o * s.x,
    u = r * s.y;
  return { width: a, height: l, x: c, y: u };
}
function Ah(e, t, n) {
  let r;
  if (t === "viewport") r = oj(e, n);
  else if (t === "document") r = rj(Pn(e));
  else if (hn(t)) r = sj(t, n);
  else {
    const o = eg(e);
    r = { ...t, x: t.x - o.x, y: t.y - o.y };
  }
  return Zs(r);
}
function ng(e, t) {
  const n = ti(e);
  return n === t || !hn(n) || jr(n)
    ? !1
    : St(n).position === "fixed" || ng(n, t);
}
function aj(e, t) {
  const n = t.get(e);
  if (n) return n;
  let r = So(e, [], !1).filter((l) => hn(l) && Nr(l) !== "body"),
    o = null;
  const s = St(e).position === "fixed";
  let a = s ? ti(e) : e;
  for (; hn(a) && !jr(a); ) {
    const l = St(a),
      c = Ru(a);
    !c && l.position === "fixed" && (o = null),
      (
        s
          ? !c && !o
          : (!c &&
              l.position === "static" &&
              !!o &&
              ["absolute", "fixed"].includes(o.position)) ||
            (Lo(a) && !c && ng(e, a))
      )
        ? (r = r.filter((h) => h !== a))
        : (o = l),
      (a = ti(a));
  }
  return t.set(e, r), r;
}
function lj(e) {
  let { element: t, boundary: n, rootBoundary: r, strategy: o } = e;
  const a = [
      ...(n === "clippingAncestors"
        ? Lu(t)
          ? []
          : aj(t, this._c)
        : [].concat(n)),
      r,
    ],
    l = a[0],
    c = a.reduce((u, h) => {
      const d = Ah(t, h, o);
      return (
        (u.top = gi(d.top, u.top)),
        (u.right = Ys(d.right, u.right)),
        (u.bottom = Ys(d.bottom, u.bottom)),
        (u.left = gi(d.left, u.left)),
        u
      );
    }, Ah(t, l, o));
  return {
    width: c.right - c.left,
    height: c.bottom - c.top,
    x: c.left,
    y: c.top,
  };
}
function cj(e) {
  const { width: t, height: n } = Zm(e);
  return { width: t, height: n };
}
function uj(e, t, n) {
  const r = pn(t),
    o = Pn(t),
    s = n === "fixed",
    a = ki(e, !0, s, t);
  let l = { scrollLeft: 0, scrollTop: 0 };
  const c = ei(0);
  if (r || (!r && !s))
    if (((Nr(t) !== "body" || Lo(o)) && (l = Ra(t)), r)) {
      const d = ki(t, !0, s, t);
      (c.x = d.x + t.clientLeft), (c.y = d.y + t.clientTop);
    } else o && (c.x = tg(o));
  const u = a.left + l.scrollLeft - c.x,
    h = a.top + l.scrollTop - c.y;
  return { x: u, y: h, width: a.width, height: a.height };
}
function dl(e) {
  return St(e).position === "static";
}
function Rh(e, t) {
  return !pn(e) || St(e).position === "fixed"
    ? null
    : t
    ? t(e)
    : e.offsetParent;
}
function ig(e, t) {
  const n = Je(e);
  if (Lu(e)) return n;
  if (!pn(e)) {
    let o = ti(e);
    for (; o && !jr(o); ) {
      if (hn(o) && !dl(o)) return o;
      o = ti(o);
    }
    return n;
  }
  let r = Rh(e, t);
  for (; r && K1(r) && dl(r); ) r = Rh(r, t);
  return r && jr(r) && dl(r) && !Ru(r) ? n : r || J1(e) || n;
}
const dj = async function (e) {
  const t = this.getOffsetParent || ig,
    n = this.getDimensions,
    r = await n(e.floating);
  return {
    reference: uj(e.reference, await t(e.floating), e.strategy),
    floating: { x: 0, y: 0, width: r.width, height: r.height },
  };
};
function hj(e) {
  return St(e).direction === "rtl";
}
const pj = {
  convertOffsetParentRelativeRectToViewportRelativeRect: nj,
  getDocumentElement: Pn,
  getClippingRect: lj,
  getOffsetParent: ig,
  getElementRects: dj,
  getClientRects: ij,
  getDimensions: cj,
  getScale: ar,
  isElement: hn,
  isRTL: hj,
};
function fj(e, t) {
  let n = null,
    r;
  const o = Pn(e);
  function s() {
    var l;
    clearTimeout(r), (l = n) == null || l.disconnect(), (n = null);
  }
  function a(l, c) {
    l === void 0 && (l = !1), c === void 0 && (c = 1), s();
    const { left: u, top: h, width: d, height: m } = e.getBoundingClientRect();
    if ((l || t(), !d || !m)) return;
    const x = es(h),
      j = es(o.clientWidth - (u + d)),
      k = es(o.clientHeight - (h + m)),
      C = es(u),
      f = {
        rootMargin: -x + "px " + -j + "px " + -k + "px " + -C + "px",
        threshold: gi(0, Ys(1, c)) || 1,
      };
    let g = !0;
    function S(E) {
      const T = E[0].intersectionRatio;
      if (T !== c) {
        if (!g) return a();
        T
          ? a(!1, T)
          : (r = setTimeout(() => {
              a(!1, 1e-7);
            }, 1e3));
      }
      g = !1;
    }
    try {
      n = new IntersectionObserver(S, { ...f, root: o.ownerDocument });
    } catch {
      n = new IntersectionObserver(S, f);
    }
    n.observe(e);
  }
  return a(!0), s;
}
function Ih(e, t, n, r) {
  r === void 0 && (r = {});
  const {
      ancestorScroll: o = !0,
      ancestorResize: s = !0,
      elementResize: a = typeof ResizeObserver == "function",
      layoutShift: l = typeof IntersectionObserver == "function",
      animationFrame: c = !1,
    } = r,
    u = zu(e),
    h = o || s ? [...(u ? So(u) : []), ...So(t)] : [];
  h.forEach((p) => {
    o && p.addEventListener("scroll", n, { passive: !0 }),
      s && p.addEventListener("resize", n);
  });
  const d = u && l ? fj(u, n) : null;
  let m = -1,
    x = null;
  a &&
    ((x = new ResizeObserver((p) => {
      let [f] = p;
      f &&
        f.target === u &&
        x &&
        (x.unobserve(t),
        cancelAnimationFrame(m),
        (m = requestAnimationFrame(() => {
          var g;
          (g = x) == null || g.observe(t);
        }))),
        n();
    })),
    u && !c && x.observe(u),
    x.observe(t));
  let j,
    k = c ? ki(e) : null;
  c && C();
  function C() {
    const p = ki(e);
    k &&
      (p.x !== k.x ||
        p.y !== k.y ||
        p.width !== k.width ||
        p.height !== k.height) &&
      n(),
      (k = p),
      (j = requestAnimationFrame(C));
  }
  return (
    n(),
    () => {
      var p;
      h.forEach((f) => {
        o && f.removeEventListener("scroll", n),
          s && f.removeEventListener("resize", n);
      }),
        d == null || d(),
        (p = x) == null || p.disconnect(),
        (x = null),
        c && cancelAnimationFrame(j);
    }
  );
}
const mj = Q1,
  gj = Y1,
  xj = q1,
  yj = (e, t, n) => {
    const r = new Map(),
      o = { platform: pj, ...n },
      s = { ...o.platform, _c: r };
    return G1(e, t, { ...o, platform: s });
  };
var ws = typeof document < "u" ? y.useLayoutEffect : y.useEffect;
function ea(e, t) {
  if (e === t) return !0;
  if (typeof e != typeof t) return !1;
  if (typeof e == "function" && e.toString() === t.toString()) return !0;
  let n, r, o;
  if (e && t && typeof e == "object") {
    if (Array.isArray(e)) {
      if (((n = e.length), n !== t.length)) return !1;
      for (r = n; r-- !== 0; ) if (!ea(e[r], t[r])) return !1;
      return !0;
    }
    if (((o = Object.keys(e)), (n = o.length), n !== Object.keys(t).length))
      return !1;
    for (r = n; r-- !== 0; ) if (!{}.hasOwnProperty.call(t, o[r])) return !1;
    for (r = n; r-- !== 0; ) {
      const s = o[r];
      if (!(s === "_owner" && e.$$typeof) && !ea(e[s], t[s])) return !1;
    }
    return !0;
  }
  return e !== e && t !== t;
}
function rg(e) {
  return typeof window > "u"
    ? 1
    : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function zh(e, t) {
  const n = rg(e);
  return Math.round(t * n) / n;
}
function hl(e) {
  const t = y.useRef(e);
  return (
    ws(() => {
      t.current = e;
    }),
    t
  );
}
function vj(e) {
  e === void 0 && (e = {});
  const {
      placement: t = "bottom",
      strategy: n = "absolute",
      middleware: r = [],
      platform: o,
      elements: { reference: s, floating: a } = {},
      transform: l = !0,
      whileElementsMounted: c,
      open: u,
    } = e,
    [h, d] = y.useState({
      x: 0,
      y: 0,
      strategy: n,
      placement: t,
      middlewareData: {},
      isPositioned: !1,
    }),
    [m, x] = y.useState(r);
  ea(m, r) || x(r);
  const [j, k] = y.useState(null),
    [C, p] = y.useState(null),
    f = y.useCallback((P) => {
      P !== T.current && ((T.current = P), k(P));
    }, []),
    g = y.useCallback((P) => {
      P !== N.current && ((N.current = P), p(P));
    }, []),
    S = s || j,
    E = a || C,
    T = y.useRef(null),
    N = y.useRef(null),
    I = y.useRef(h),
    F = c != null,
    $ = hl(c),
    z = hl(o),
    M = hl(u),
    V = y.useCallback(() => {
      if (!T.current || !N.current) return;
      const P = { placement: t, strategy: n, middleware: m };
      z.current && (P.platform = z.current),
        yj(T.current, N.current, P).then((L) => {
          const B = { ...L, isPositioned: M.current !== !1 };
          Z.current &&
            !ea(I.current, B) &&
            ((I.current = B),
            yu.flushSync(() => {
              d(B);
            }));
        });
    }, [m, t, n, z, M]);
  ws(() => {
    u === !1 &&
      I.current.isPositioned &&
      ((I.current.isPositioned = !1), d((P) => ({ ...P, isPositioned: !1 })));
  }, [u]);
  const Z = y.useRef(!1);
  ws(
    () => (
      (Z.current = !0),
      () => {
        Z.current = !1;
      }
    ),
    []
  ),
    ws(() => {
      if ((S && (T.current = S), E && (N.current = E), S && E)) {
        if ($.current) return $.current(S, E, V);
        V();
      }
    }, [S, E, V, $, F]);
  const ke = y.useMemo(
      () => ({ reference: T, floating: N, setReference: f, setFloating: g }),
      [f, g]
    ),
    ee = y.useMemo(() => ({ reference: S, floating: E }), [S, E]),
    _ = y.useMemo(() => {
      const P = { position: n, left: 0, top: 0 };
      if (!ee.floating) return P;
      const L = zh(ee.floating, h.x),
        B = zh(ee.floating, h.y);
      return l
        ? {
            ...P,
            transform: "translate(" + L + "px, " + B + "px)",
            ...(rg(ee.floating) >= 1.5 && { willChange: "transform" }),
          }
        : { position: n, left: L, top: B };
    }, [n, l, ee.floating, h.x, h.y]);
  return y.useMemo(
    () => ({ ...h, update: V, refs: ke, elements: ee, floatingStyles: _ }),
    [h, V, ke, ee, _]
  );
}
const Lh = (e, t) => ({ ...mj(e), options: [e, t] }),
  wj = (e, t) => ({ ...gj(e), options: [e, t] }),
  jj = (e, t) => ({ ...xj(e), options: [e, t] });
function bj(e) {
  return typeof e == "function" ? e() : e;
}
const kj = y.forwardRef(function (t, n) {
    const { children: r, container: o, disablePortal: s = !1 } = t,
      [a, l] = y.useState(null),
      c = oi(y.isValidElement(r) ? o1(r) : null, n);
    if (
      (wr(() => {
        s || l(bj(o) || document.body);
      }, [o, s]),
      wr(() => {
        if (a && !s)
          return (
            jc(n, a),
            () => {
              jc(n, null);
            }
          );
      }, [n, a, s]),
      s)
    ) {
      if (y.isValidElement(r)) {
        const u = { ref: c };
        return y.cloneElement(r, u);
      }
      return i.jsx(y.Fragment, { children: r });
    }
    return i.jsx(y.Fragment, { children: a && yu.createPortal(r, a) });
  }),
  Sj = { disableDefaultClasses: !1 },
  Cj = y.createContext(Sj);
function Ia(e) {
  const { disableDefaultClasses: t } = y.useContext(Cj);
  return (n) => (t ? "" : e(n));
}
function Ej(e) {
  const { rootElementName: t = "", componentName: n } = e,
    [r, o] = y.useState(t.toUpperCase()),
    s = y.useCallback((a) => {
      o((a == null ? void 0 : a.tagName) ?? "");
    }, []);
  return [r, s];
}
const og = "Popup";
function Nj(e) {
  return zo(og, e);
}
Ca(og, ["root", "open"]);
const Tj = y.createContext(null);
function Pj(e) {
  const [t, n] = y.useState(!0),
    r = y.useRef(!1),
    o = y.useRef(0),
    [s, a] = y.useState(!1),
    l = y.useRef(e);
  y.useEffect(() => {
    !e && o.current > 0 && l.current !== e && ((r.current = !0), n(!1)),
      (l.current = e);
  }, [e]);
  const c = y.useCallback(() => {
      (r.current = !1), n(!0);
    }, []),
    u = y.useCallback(
      () => (
        (o.current += 1),
        a(!0),
        () => {
          (o.current -= 1), o.current === 0 && a(!1);
        }
      ),
      []
    );
  let h;
  return (
    s ? (e ? (h = !1) : (h = !r.current && t)) : (h = !e),
    {
      contextValue: y.useMemo(
        () => ({
          requestedEnter: e,
          onExited: c,
          registerTransition: u,
          hasExited: h,
        }),
        [c, e, u, h]
      ),
      hasExited: h,
    }
  );
}
const Aj = y.createContext(null);
function Rj(e) {
  const { open: t } = e;
  return Sa({ root: ["root", t && "open"] }, Ia(Nj));
}
function Ij(e) {
  return typeof e == "function" ? e() : e;
}
const zj = y.forwardRef(function (t, n) {
  const {
      anchor: r,
      children: o,
      container: s,
      disablePortal: a = !1,
      keepMounted: l = !1,
      middleware: c,
      offset: u = 0,
      open: h = !1,
      placement: d = "bottom",
      slotProps: m = {},
      slots: x = {},
      strategy: j = "absolute",
      ...k
    } = t,
    {
      refs: C,
      elements: p,
      floatingStyles: f,
      update: g,
      placement: S,
    } = vj({
      elements: { reference: Ij(r) },
      open: h,
      middleware: c ?? [Lh(u ?? 0), jj(), wj()],
      placement: d,
      strategy: j,
      whileElementsMounted: l ? void 0 : Ih,
    }),
    E = oi(C.setFloating, n);
  wr(() => {
    if (l && h && p.reference && p.floating)
      return Ih(p.reference, p.floating, g);
  }, [l, h, p, g]);
  const T = {
      ...t,
      disablePortal: a,
      keepMounted: l,
      offset: Lh,
      open: h,
      placement: d,
      finalPlacement: S,
      strategy: j,
    },
    { contextValue: N, hasExited: I } = Pj(h),
    F = l && I ? "hidden" : void 0,
    $ = Rj(T),
    z = (x == null ? void 0 : x.root) ?? "div",
    M = ko({
      elementType: z,
      externalSlotProps: m.root,
      externalForwardedProps: k,
      ownerState: T,
      className: $.root,
      additionalProps: {
        ref: E,
        role: "tooltip",
        style: { ...f, visibility: F },
      },
    }),
    V = y.useMemo(() => ({ placement: S }), [S]);
  return l || !I
    ? i.jsx(kj, {
        disablePortal: a,
        container: s,
        children: i.jsx(Aj.Provider, {
          value: V,
          children: i.jsx(Tj.Provider, {
            value: N,
            children: i.jsx(z, { ...M, children: o }),
          }),
        }),
      })
    : null;
});
function Lj(e) {
  const { open: t } = e;
  return Sa(
    { root: ["root", t && "expanded"], listbox: ["listbox", t && "expanded"] },
    Ia(l1)
  );
}
const Mj = y.forwardRef(function (t, n) {
    const {
        actions: r,
        anchor: o,
        children: s,
        onItemsChange: a,
        slotProps: l = {},
        slots: c = {},
        ...u
      } = t,
      {
        contextValue: h,
        getListboxProps: d,
        dispatch: m,
        open: x,
        triggerElement: j,
      } = O1({ onItemsChange: a, componentName: "Menu" }),
      k = o ?? j;
    y.useImperativeHandle(
      r,
      () => ({
        dispatch: m,
        resetHighlight: () => m({ type: de.resetHighlight, event: null }),
      }),
      [m]
    );
    const C = { ...t, open: x },
      p = Lj(C),
      f = c.root ?? "div",
      g = ko({
        elementType: f,
        externalSlotProps: l.root,
        externalForwardedProps: u,
        additionalProps: { ref: n, role: void 0 },
        className: p.root,
        ownerState: C,
      }),
      S = c.listbox ?? "ul",
      E = ko({
        elementType: S,
        getSlotProps: d,
        externalSlotProps: l.listbox,
        className: p.listbox,
        ownerState: C,
      });
    return x === !0 && k == null
      ? i.jsx(f, {
          ...g,
          children: i.jsx(S, {
            ...E,
            children: i.jsx(Eh, { value: h, children: s }),
          }),
        })
      : i.jsx(zj, {
          keepMounted: !0,
          ...g,
          open: x,
          anchor: k,
          slots: { root: f },
          children: i.jsx(S, {
            ...E,
            children: i.jsx(Eh, { value: h, children: s }),
          }),
        });
  }),
  sg = "MenuItem";
function Dj(e) {
  return zo(sg, e);
}
Ca(sg, ["root", "disabled", "focusVisible"]);
function ag(e = {}) {
  const {
      disabled: t = !1,
      focusableWhenDisabled: n,
      href: r,
      rootRef: o,
      tabIndex: s,
      to: a,
      type: l,
      rootElementName: c,
    } = e,
    u = y.useRef(null),
    [h, d] = y.useState(!1),
    [m, x] = y.useState(!1);
  t && !n && m && x(!1);
  const [j, k] = Ej({
      rootElementName: c ?? (r || a ? "a" : void 0),
      componentName: "Button",
    }),
    C = (z) => (M) => {
      var V;
      m && M.preventDefault(), (V = z.onMouseLeave) == null || V.call(z, M);
    },
    p = (z) => (M) => {
      var V;
      wh(M.target) || x(!1), (V = z.onBlur) == null || V.call(z, M);
    },
    f = (z) => (M) => {
      var V, Z;
      u.current || (u.current = M.currentTarget),
        wh(M.target) && (x(!0), (V = z.onFocusVisible) == null || V.call(z, M)),
        (Z = z.onFocus) == null || Z.call(z, M);
    },
    g = () => {
      const z = u.current;
      return (
        j === "BUTTON" ||
        (j === "INPUT" &&
          ["button", "submit", "reset"].includes(
            z == null ? void 0 : z.type
          )) ||
        (j === "A" && (z == null ? void 0 : z.href))
      );
    },
    S = (z) => (M) => {
      var V;
      t || (V = z.onClick) == null || V.call(z, M);
    },
    E = (z) => (M) => {
      var V;
      t ||
        (d(!0),
        document.addEventListener(
          "mouseup",
          () => {
            d(!1);
          },
          { once: !0 }
        )),
        (V = z.onMouseDown) == null || V.call(z, M);
    },
    T = (z) => (M) => {
      var V, Z;
      (V = z.onKeyDown) == null || V.call(z, M),
        !M.defaultMuiPrevented &&
          (M.target === M.currentTarget &&
            !g() &&
            M.key === " " &&
            M.preventDefault(),
          M.target === M.currentTarget && M.key === " " && !t && d(!0),
          M.target === M.currentTarget &&
            !g() &&
            M.key === "Enter" &&
            !t &&
            ((Z = z.onClick) == null || Z.call(z, M), M.preventDefault()));
    },
    N = (z) => (M) => {
      var V, Z;
      M.target === M.currentTarget && d(!1),
        (V = z.onKeyUp) == null || V.call(z, M),
        M.target === M.currentTarget &&
          !g() &&
          !t &&
          M.key === " " &&
          !M.defaultMuiPrevented &&
          ((Z = z.onClick) == null || Z.call(z, M));
    },
    I = oi(k, o, u),
    F = {};
  return (
    s !== void 0 && (F.tabIndex = s),
    j === "BUTTON"
      ? ((F.type = l ?? "button"),
        n ? (F["aria-disabled"] = t) : (F.disabled = t))
      : j === "INPUT"
      ? l &&
        ["button", "submit", "reset"].includes(l) &&
        (n ? (F["aria-disabled"] = t) : (F.disabled = t))
      : j !== "" &&
        (!r && !a && ((F.role = "button"), (F.tabIndex = s ?? 0)),
        t && ((F["aria-disabled"] = t), (F.tabIndex = n ? s ?? 0 : -1))),
    {
      getRootProps: (z = {}) => {
        const M = { ...Zn(e), ...Zn(z) },
          V = {
            type: l,
            ...M,
            ...F,
            ...z,
            onBlur: p(M),
            onClick: S(M),
            onFocus: f(M),
            onKeyDown: T(M),
            onKeyUp: N(M),
            onMouseDown: E(M),
            onMouseLeave: C(M),
            ref: I,
          };
        return delete V.onFocusVisible, V;
      },
      focusVisible: m,
      setFocusVisible: x,
      active: h,
      rootRef: I,
    }
  );
}
function Oj(e) {
  return `menu-item-${e.size}`;
}
const Bj = {
  dispatch: () => {},
  popupId: "",
  registerPopup: () => {},
  registerTrigger: () => {},
  state: { open: !0, changeReason: null },
  triggerElement: null,
};
function $j(e) {
  const {
      disabled: t = !1,
      id: n,
      rootRef: r,
      label: o,
      disableFocusOnHover: s = !1,
    } = e,
    a = Au(n),
    l = y.useRef(null),
    c = y.useMemo(
      () => ({ disabled: t, id: a ?? "", label: o, ref: l }),
      [t, a, o]
    ),
    { dispatch: u } = y.useContext(Na) ?? Bj,
    { getRootProps: h, highlighted: d } = P1({
      item: a,
      handlePointerOverEvents: !s,
    }),
    { index: m, totalItemCount: x } = M1(a ?? Oj, c),
    {
      getRootProps: j,
      focusVisible: k,
      rootRef: C,
    } = ag({ disabled: t, focusableWhenDisabled: !0 }),
    p = oi(C, r, l);
  y.useDebugValue({ id: a, highlighted: d, disabled: t, label: o });
  const f = (E) => (T) => {
      var N;
      (N = E.onClick) == null || N.call(E, T),
        !T.defaultMuiPrevented && u({ type: vt.close, event: T });
    },
    g = (E = {}) => ({ ...E, onClick: f(E) });
  function S(E = {}) {
    const T = Zn(E),
      N = Qs(g, Qs(j, h));
    return { ...E, ...T, ...N(T), id: a, ref: p, role: "menuitem" };
  }
  return a === void 0
    ? {
        getRootProps: S,
        disabled: !1,
        focusVisible: k,
        highlighted: !1,
        index: -1,
        totalItemCount: 0,
        rootRef: p,
      }
    : {
        getRootProps: S,
        disabled: t,
        focusVisible: k,
        highlighted: d,
        index: m,
        totalItemCount: x,
        rootRef: p,
      };
}
function _j(e) {
  const t = y.useContext(Ea);
  if (!t) throw new Error("MenuItem: ListContext was not found.");
  const n = Au(e),
    { getItemState: r, dispatch: o } = t;
  let s;
  n != null
    ? (s = r(n))
    : (s = { focusable: !0, highlighted: !1, selected: !1 });
  const { highlighted: a, selected: l, focusable: c } = s,
    u = y.useCallback(
      (d) => {
        if (d !== n)
          throw new Error(
            [
              "Base UI MenuItem: Tried to access the state of another MenuItem.",
              `itemValue: ${d} | id: ${n}`,
              "This is unsupported when the MenuItem uses the MenuItemContextStabilizer as a performance optimization.",
            ].join("/n")
          );
        return { highlighted: a, selected: l, focusable: c };
      },
      [a, l, c, n]
    );
  return {
    contextValue: y.useMemo(() => ({ dispatch: o, getItemState: u }), [o, u]),
    id: n,
  };
}
function Fj(e) {
  const { disabled: t, focusVisible: n } = e;
  return Sa({ root: ["root", t && "disabled", n && "focusVisible"] }, Ia(Dj));
}
const Vj = y.memo(
    y.forwardRef(function (t, n) {
      const {
          children: r,
          disabled: o = !1,
          label: s,
          id: a,
          slotProps: l = {},
          slots: c = {},
          ...u
        } = t,
        {
          getRootProps: h,
          disabled: d,
          focusVisible: m,
          highlighted: x,
        } = $j({ id: a, disabled: o, rootRef: n, label: s }),
        j = { ...t, disabled: d, focusVisible: m, highlighted: x },
        k = Fj(j),
        C = c.root ?? "li",
        p = ko({
          elementType: C,
          getSlotProps: h,
          externalSlotProps: l.root,
          externalForwardedProps: u,
          className: k.root,
          ownerState: j,
        });
      return i.jsx(C, { ...p, children: r });
    })
  ),
  Wj = y.forwardRef(function (t, n) {
    const { id: r } = t,
      { contextValue: o, id: s } = _j(r);
    return i.jsx(Ea.Provider, {
      value: o,
      children: i.jsx(Vj, { ...t, id: s, ref: n }),
    });
  });
function Uj(e = {}) {
  const { disabled: t = !1, focusableWhenDisabled: n, rootRef: r } = e,
    o = y.useContext(Na);
  if (o === null) throw new Error("useMenuButton: no menu context available.");
  const { state: s, dispatch: a, registerTrigger: l, popupId: c } = o,
    {
      getRootProps: u,
      rootRef: h,
      active: d,
    } = ag({ disabled: t, focusableWhenDisabled: n, rootRef: r }),
    m = oi(h, l),
    x = (p) => (f) => {
      var g;
      (g = p.onClick) == null || g.call(p, f),
        !f.defaultMuiPrevented && a({ type: vt.toggle, event: f });
    },
    j = (p) => (f) => {
      var g;
      (g = p.onKeyDown) == null || g.call(p, f),
        !f.defaultMuiPrevented &&
          (f.key === "ArrowDown" || f.key === "ArrowUp") &&
          (f.preventDefault(), a({ type: vt.open, event: f }));
    },
    k = (p = {}) => ({ onClick: x(p), onKeyDown: j(p) });
  return {
    active: d,
    getRootProps: (p = {}) => {
      const f = Zn(p),
        g = Qs(k, u);
      return {
        "aria-haspopup": "menu",
        "aria-expanded": s.open,
        "aria-controls": c,
        ...p,
        ...f,
        ...g(f),
        tabIndex: 0,
        ref: m,
      };
    },
    open: s.open,
    rootRef: m,
  };
}
const lg = "MenuButton";
function Hj(e) {
  return zo(lg, e);
}
Ca(lg, ["root", "active", "disabled", "expanded"]);
const Gj = (e) => {
    const { active: t, disabled: n, open: r } = e;
    return Sa(
      { root: ["root", n && "disabled", t && "active", r && "expanded"] },
      Ia(Hj)
    );
  },
  qj = y.forwardRef(function (t, n) {
    const {
        children: r,
        disabled: o = !1,
        label: s,
        slots: a = {},
        slotProps: l = {},
        focusableWhenDisabled: c = !1,
        ...u
      } = t,
      {
        getRootProps: h,
        open: d,
        active: m,
      } = Uj({ disabled: o, focusableWhenDisabled: c, rootRef: n }),
      x = { ...t, open: d, active: m, disabled: o, focusableWhenDisabled: c },
      j = Gj(x),
      k = a.root || "button",
      C = ko({
        elementType: k,
        getSlotProps: h,
        externalForwardedProps: u,
        externalSlotProps: l.root,
        additionalProps: { ref: n, type: "button" },
        ownerState: x,
        className: j.root,
      });
    return i.jsx(k, { ...C, children: r });
  });
function Xj(e) {
  const { children: t, open: n, defaultOpen: r, onOpenChange: o } = e,
    { contextValue: s } = I1({ defaultOpen: r, onOpenChange: o, open: n });
  return i.jsx(Na.Provider, { value: s, children: t });
}
const cg = Tn([
    "0%{background:#1930c7;}50%{background:#7ff0ac;}100%{background:#1930c7;}",
  ]),
  Qj = w.div.withConfig({ displayName: "NavbarContainer" })([
    "background-color:#7ff0ac;display:flex;align-items:center;justify-content:space-between;position:fixed;top:0;padding:4px;padding-top:0px;padding-bottom:0px;margin-top:12px;width:98%;border-radius:1px;border-width:2px;border-color:#1930c7;@media (max-width:768px){display:none;}z-index:10000;",
  ]),
  Mh = w.div.withConfig({ displayName: "Logo" })([
    "img{height:70px;padding:10px;margin-left:0px;margin-right:40px;}user-select:none;",
  ]),
  Yj = w.div.withConfig({ displayName: "NavButtons" })([
    "display:flex;align-items:center;margin-right:8px;",
  ]),
  pt = w.div.withConfig({ displayName: "CustomButtonContainer" })([
    "width:80px;position:relative;display:inline-block;margin-bottom:8px;margin-top:8px;margin-left:8px;margin-right:8px;@media (max-width:768px){width:100px;margin-right:20px;}user-select:none;",
  ]),
  _i = w.button.withConfig({ displayName: "CustomButton" })(
    [
      'width:100%;background-color:#1930c7;padding:7px 0 9px 0;border:none;border-radius:0px;font-size:15px;cursor:pointer;position:relative;z-index:1;font-family:"Retron2000";color:#7ff0ac;&:hover{animation:',
      " 0.35s cubic-bezier(1,0,0,1) infinite;}",
    ],
    cg
  ),
  ft = w.div.withConfig({ displayName: "ShadowImage" })([
    'position:absolute;top:5px;left:5px;width:100%;height:100%;z-index:0;background-image:url("/d1.png");',
  ]),
  Fi = w(dn).withConfig({ displayName: "CustomButtonLink" })([
    "text-decoration:none;",
  ]),
  Kj = w.div.withConfig({ displayName: "NavbarContainerSmall" })([
    "background-color:#7ff0ac;display:flex;align-items:center;height:70px;width:98%;position:fixed;top:0;border-radius:1px;border-width:2px;border-color:#1930c7;justify-content:space-between;margin-top:12px;@media (min-width:768px){display:none;}z-index:10000;",
  ]),
  Dh = w.a.withConfig({ displayName: "ExternalLinkButton" })(
    [
      'text-decoration:none;width:100%;background-color:#1930c7;padding:7px 0 9px 0;border:none;border-radius:0px;font-size:15px;cursor:pointer;position:relative;z-index:1;font-family:"Retron2000";color:#7ff0ac;display:flex;align-items:center;justify-content:center;&:hover{animation:',
      " 0.35s cubic-bezier(1,0,0,1) infinite;}",
    ],
    cg
  ),
  Oh = w.a.withConfig({ displayName: "AppButton" })([
    'text-decoration:none;width:100%;background:linear-gradient(to bottom,#ff0054,#00ffff,#0096ff,#0000ff);color:#1930c7;padding:7px 0 9px 0;border:none;border-radius:0px;font-size:15px;cursor:pointer;position:relative;z-index:1;font-family:"Retron2000";display:flex;align-items:center;justify-content:center;@keyframes chromeRainbow{0%{background-position:0% 0%;color:#7ff0ac;}50%{background-position:0% 100%;color:#1930c7;}100%{background-position:0% 0%;color:#7ff0ac;}}background-size:100% 800%;animation:chromeRainbow 4s cubic-bezier(1,0,0,1) infinite;background-image:linear-gradient( to bottom,#ff00ff,#00ffff,#0096ff,#7ff0ac,#ffff00 );&:hover{animation:chromeRainbow 2s cubic-bezier(1,0,0,1) infinite;}',
  ]),
  Jj = w(qj).withConfig({ displayName: "ToggleButton" })([
    'width:100%;background-color:#1930c7;padding:7px 10px;margin-right:12px;border:none;border-radius:0px;font-size:16px;cursor:pointer;position:relative;z-index:1;font-family:"Retron2000";color:#7ff0ac;&:hover{text-decoration:underline;}',
  ]),
  Zj = w("ul").withConfig({ displayName: "StyledListbox" })([
    "font-size:20px;box-sizing:border-box;padding:6px;margin:12px 0;min-width:100px;overflow:auto;outline:0px;",
  ]),
  $r = w(Wj).withConfig({ displayName: "StyledMenuItem" })([
    "display:flex;justify-content:center;",
  ]);
function we() {
  return (
    typeof Audio < "u" && new Audio("/nokia.mp3"),
    i.jsxs("div", {
      style: { width: "98%", margin: "0 auto" },
      children: [
        i.jsxs(Qj, {
          children: [
            i.jsx(Mh, {
              children: i.jsx(dn, {
                to: "/",
                children: i.jsx("img", { src: "/fl1.png", alt: "Logo" }),
              }),
            }),
            i.jsxs(Yj, {
              children: [
                // i.jsxs(pt, {
                //   children: [
                //     i.jsx(Fi, {
                //       to: "/",
                //       children: i.jsx(_i, { children: "Home" }),
                //     }),
                //     i.jsx(ft, {}),
                //   ],
                // }),
                // i.jsxs(pt, {
                //   children: [
                //     i.jsx(Fi, {
                //       to: "/blog",
                //       children: i.jsx(_i, { children: "Blog" }),
                //     }),
                //     i.jsx(ft, {}),
                //   ],
                // }),
                i.jsxs(pt, {
                  children: [
                    i.jsx(Dh, {
                      href: "https://t.me/Semantic_AI_community",
                      target: "_blank",
                      rel: "noopener noreferrer",
                      children: "TG",
                    }),
                    i.jsx(ft, {}),
                  ],
                }),
                i.jsxs(pt, {
                  children: [
                    i.jsx(Dh, {
                      href: "https://x.com/AI_Semantic",
                      target: "_blank",
                      rel: "noopener noreferrer",
                      children: "X",
                    }),
                    i.jsx(ft, {}),
                  ],
                }),
                i.jsxs(pt, {
                  children: [
                    i.jsx(Dh, {
                      href: "https://www.dextools.io/app/en/ether/pair-explorer/0xa87474e69125b9c1346cf3a19f138e2ccdff0c7e",
                      target: "_blank",
                      rel: "noopener noreferrer",
                      children: "Chart",
                    }),
                    i.jsx(ft, {}),
                  ],
                }),
                i.jsxs(pt, {
                  className: "!w-auto",
                  children: [
                    i.jsx(Oh, {
                      href: "https://slay.semanticai.xyz",
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className: "!px-4",
                      children: "Open App",
                    }),
                    i.jsx(ft, {}),
                  ],
                }),
              ],
            }),
          ],
        }),
        i.jsxs(Kj, {
          children: [
            i.jsx(Mh, {
              children: i.jsx(dn, {
                to: "/",
                children: i.jsx("img", { src: "/fl1.png", alt: "Logo" }),
              }),
            }),
            i.jsxs(Xj, {
              children: [
                i.jsxs(pt, {
                  children: [i.jsx(Jj, { children: "Menu" }), i.jsx(ft, {})],
                }),
                i.jsxs(Mj, {
                  slots: { listbox: Zj },
                  style: { zIndex: 10001 },
                  children: [
                    i.jsx($r, {
                      className: "mt-2",
                      children: i.jsxs(pt, {
                        className: "!mx-0",
                        children: [
                          i.jsx(Fi, {
                            to: "/",
                            children: i.jsx(_i, { children: "Home" }),
                          }),
                          i.jsx(ft, {}),
                        ],
                      }),
                    }),
                    i.jsx($r, {
                      children: i.jsxs(pt, {
                        className: "!mx-0",
                        children: [
                          i.jsx(Fi, {
                            to: "/blog",
                            children: i.jsx(_i, { children: "Blog" }),
                          }),
                          i.jsx(ft, {}),
                        ],
                      }),
                    }),
                    i.jsx($r, {
                      children: i.jsxs(pt, {
                        className: "!mx-0",
                        children: [
                          i.jsx(Fi, {
                            to: "/jobs",
                            children: i.jsx(_i, { children: "Jobs" }),
                          }),
                          i.jsx(ft, {}),
                        ],
                      }),
                    }),
                    i.jsx($r, {
                      children: i.jsxs(pt, {
                        className: "!mx-0",
                        children: [
                          i.jsx(Dh, {
                            href: "https://linktr.ee/semanticlayer",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            children: "Links",
                          }),
                          i.jsx(ft, {}),
                        ],
                      }),
                    }),
                    i.jsx($r, {
                      children: i.jsxs(pt, {
                        className: "!w-auto !mx-0 !mb-4",
                        children: [
                          i.jsx(Oh, {
                            href: "https://slay.semanticai.xyz",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            className: "!px-4",
                            children: "Open App",
                          }),
                          i.jsx(ft, {}),
                        ],
                      }),
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      ],
    })
  );
}
const eb = w.footer.withConfig({ displayName: "FooterContainer" })([
    "position:fixed;bottom:0;width:100%;margin-top:0px;height:60px;color:#7ff0ac;display:flex;align-items:center;justify-content:center;z-index:1000;user-select:none;",
  ]),
  tb = w.img.withConfig({ displayName: "FooterBackgroundImage" })([
    "position:absolute;object-position:50% 26%;width:100%;height:150px;object-fit:cover;z-index:-1;@media (min-width:2133px){height:200px;object-position:50% 25%;}@media (max-width:768px){height:200px;object-fit:none;object-position:52% 20%;}",
  ]),
  nb = w.div.withConfig({ displayName: "Overlay" })([
    "position:absolute;top:50%;left:0;right:0;bottom:0;display:flex;flex-direction:row;align-items:center;justify-content:center;",
  ]),
  ib = w.p.withConfig({ displayName: "Text" })([
    'font-size:18px;font-family:"AthensClassic";padding:0px;border-radius:1px;text-shadow:-2px -2px 0 #1930c7,2px -2px 0 #1930c7,-2px 2px 0 #1930c7,2px 2px 0 #1930c7;',
  ]),
  je = () =>
    i.jsxs(eb, {
      children: [
        i.jsx(tb, { src: "/Dune.png", alt: "Background" }),
        i.jsx(nb, {
          children: i.jsxs(ib, {
            children: ["© ", new Date().getFullYear(), " Semantic AI Labs"],
          }),
        }),
      ],
    }),
  rb = w.div.withConfig({ displayName: "SitemapContainer" })([
    'background-color:black;display:flex;flex-direction:row;align-items:start;justify-content:space-between;width:100%;border-radius:1px;background-image:url("/stars.png");padding-left:5%;padding-right:5%;padding-top:40px;padding-bottom:100px;',
  ]),
  ob = w.div.withConfig({ displayName: "Logo" })([
    "img{height:auto;width:300px;padding:0px;margin-left:10px;margin-right:0px;}user-select:none;",
  ]),
  pl = w.div.withConfig({ displayName: "HorizontalLine" })([
    "width:100%;height:2px;background-color:#7ff0ac;margin:5px 0;",
  ]),
  sb = w.div.withConfig({ displayName: "SitemapBlocks" })([
    "display:grid;grid-template-columns:repeat( 3,1fr );// Create three columns with equal width gap:20px;width:100%;@media (max-width:1050px){grid-template-columns:repeat( 2,1fr );// Create three columns with equal width}@media (max-width:768px){grid-template-columns:repeat( 1,1fr );// Create three columns with equal width}",
  ]),
  fl = w.div.withConfig({ displayName: "SitemapBlock" })([
    'font-family:"AthensClassic";color:#7ff0ac;text-shadow:-2px -2px 0 #1930c7,2px -2px 0 #1930c7,-2px 2px 0 #1930c7,2px 2px 0 #1930c7;',
  ]),
  ml = w.p.withConfig({ displayName: "BlockTitle" })(["font-size:24px;"]),
  gl = w.a.withConfig({ displayName: "LinksExternal" })([
    "font-size:18px;&:hover{text-decoration:underline;}",
  ]),
  ts = w(dn).withConfig({ displayName: "LinksInternal" })([
    "font-size:18px;&:hover{text-decoration:underline;}",
  ]);
function be() {
  return i.jsxs(rb, {
    children: [
      i.jsxs(sb, {
        children: [
          i.jsxs(fl, {
            children: [
              i.jsx(ml, { children: "Learn" }),
              i.jsx(pl, {}),
              i.jsx(gl, {
                href: "https://app.uniswap.org/swap?inputCurrency=ETH&outputCurrency=0x77e6e7a4175088f3951add2d114ddade483a76a9",
                target: "_blank",
                rel: "noopener noreferrer",
                children: "Buy Now",
              }),
              i.jsx("br", {}),
              i.jsx(gl, {
                href: "https://www.dextools.io/app/en/ether/pair-explorer/0xa87474e69125b9c1346cf3a19f138e2ccdff0c7e",
                target: "_blank",
                rel: "noopener noreferrer",
                children: "Chart",
              }),
            ],
          }),
          i.jsxs(fl, {
            children: [
              i.jsx(ml, { children: "Community" }),
              i.jsx(pl, {}),
              // i.jsx(ts, { to: "/jobs", children: "Jobs" }),
              // i.jsx("br", {}),
              i.jsx(gl, {
                href: "https://x.com/AI_Semantic",
                target: "_blank",
                rel: "noopener noreferrer",
                children: "Twitter",
              }),
              i.jsx("br", {}),
              i.jsx(gl, {
                href: "https://t.me/Semantic_AI_community",
                target: "_blank",
                rel: "noopener noreferrer",
                children: "Telegram",
              }),
              i.jsx("br", {}),
              i.jsx(gl, {
                href: "https://docs.semanticai.xyz",
                target: "_blank",
                rel: "noopener noreferrer",
                children: "Documentation",
              }),
            ],
          }),
          i.jsxs(fl, {
            style: {opacity: 0, pointerEvents: "none"},
            children: [
              i.jsx(ml, { children: "Terms" }),
              i.jsx(pl, {}),
              i.jsx(ts, { to: "/tos", children: "ToS" }),
              i.jsx("br", {}),
              i.jsx(ts, { to: "/privacy", children: "Privacy Policy" }),
            ],
          }),
        ],
      }),
      i.jsx(ob, {
        children: i.jsx(dn, {
          to: "/",
          children: i.jsx("img", { src: "/fl2.png", alt: "Logo" }),
        }),
      }),
    ],
  });
}
const ab = w.div.withConfig({ displayName: "HomeContainer" })([
  'display:flex;flex-direction:column;justify-content:center;align-items:left;background-color:#1930c7;background-image:url("/stars.png");',
]);
function lb() {
  return i.jsxs(ab, {
    children: [
      i.jsx(we, {}),
      i.jsx(Kv, {}),
      i.jsx(Ww, {}),
      i.jsx(mw, {}),
      i.jsx(ww, {}),
      i.jsx(Bw, {}),
      i.jsx(Yw, {}),
      i.jsx(be, {}),
      i.jsx(je, {}),
    ],
  });
}
const cb = Tn([
    "0%{background:#1930c7;}50%{background:#7ff0ac;}100%{background:#1930c7;}",
  ]),
  ub = w.div.withConfig({ displayName: "Hero" })([
    "width:50dvw;min-height:500px;height:calc(100dvh - 250px);display:flex;flex-direction:row;align-items:center;justify-content:center;@media (max-width:768px){width:90%;}",
  ]),
  db = w.div.withConfig({ displayName: "DialogBox" })([
    "display:flex;flex-direction:column;width:500px;height:auto;background-color:#7ff0ac;border-radius:1px;margin-top:10px;@media (max-width:768px){width:98%;}",
  ]),
  hb = w.div.withConfig({ displayName: "DialogContent" })([
    "display:flex;flex-direction:column;justify-content:center;align-items:center;width:100%;height:100%;padding:10px;",
  ]),
  pb = w.p.withConfig({ displayName: "DialogText" })([
    'width:100%;flex-direction:column;font-family:"AthensClassic";font-size:28px;color:#1930c7;margin-bottom:10px;padding-top:18px;padding-bottom:10px;text-align:center;',
  ]),
  fb = w.div.withConfig({ displayName: "BoxShadow" })([
    'height:20px;background-position:-3px;background-image:url("/d1.png");',
  ]),
  mb = w.div.withConfig({ displayName: "DialogButton" })([
    "position:relative;display:inline-block;margin-bottom:24px;",
  ]),
  gb = w.button.withConfig({ displayName: "CustomButton" })(
    [
      'background-color:#1930c7;padding:7px 20px 9px 20px;border:none;border-radius:0px;font-size:16px;cursor:pointer;position:relative;z-index:1;font-family:"Retron2000";color:#7ff0ac;&:hover{text-decoration:underline;animation:',
      " 0.35s cubic-bezier(1,0,0,1) infinite;}user-select:none;",
    ],
    cb
  ),
  xb = w.div.withConfig({ displayName: "ButtonShadow" })([
    'position:absolute;top:5px;left:5px;width:100%;height:100%;z-index:0;background-image:url("/d1.png");',
  ]),
  yb = w(dn).withConfig({ displayName: "CustomButtonLink" })([
    "text-decoration:none;",
  ]),
  ug = ({ title: e, description: t }) => {
    const n = {
      fontFamily: "AthensClassic",
      fontSize: "20px",
      color: "#1930c7",
    };
    return i.jsx(ub, {
      children: i.jsxs(db, {
        children: [
          i.jsxs("div", {
            className: "title-bar",
            children: [
              i.jsx("button", { "aria-label": "Close", className: "close" }),
              i.jsx("h1", { className: "title", style: n, children: e }),
              i.jsx("button", { "aria-label": "Resize", className: "resize" }),
            ],
          }),
          i.jsxs(hb, {
            children: [
              i.jsx(pb, { children: t }),
              i.jsxs(mb, {
                children: [
                  i.jsx(yb, {
                    to: "/",
                    children: i.jsx(gb, { children: "Return" }),
                  }),
                  i.jsx(xb, {}),
                ],
              }),
            ],
          }),
          i.jsx(fb, {}),
        ],
      }),
    });
  },
  vb = w.div.withConfig({ displayName: "HomeContainer" })([
    'display:flex;flex-direction:column;justify-content:center;align-items:center;background-color:#1930c7;background-image:url("/stars.png");',
  ]);
function wb() {
  return i.jsxs(vb, {
    children: [
      i.jsx(we, {}),
      i.jsx(ug, {
        title: "Attention",
        description: "Area under construction.",
      }),
      i.jsx(be, {}),
      i.jsx(je, {}),
    ],
  });
}
const jb = w.div.withConfig({ displayName: "Hero" })([
    'margin-top:100px;width:100%;height:100%;min-height:850px;max-width:1920px;display:flex;flex-direction:row;align-items:center;justify-content:left;margin-left:auto;margin-right:auto;background-image:url("/blog/hero1/bg.png");background-size:auto;background-position:70%;background-repeat:no-repeat;margin-bottom:5vh;@media (max-width:768px){background-position:50% 0%;margin-bottom:5vh;margin-top:0px;align-items:start;padding-top:110px;}',
  ]),
  bb = w.div.withConfig({ displayName: "HeroContainer" })([
    "margin-left:5%;@media (max-width:768px){margin-left:3%;}",
  ]),
  kb = w.p.withConfig({ displayName: "Title" })([
    'font-family:"Retron2000";font-size:58px;width:700px;color:#7ff0ac;margin-bottom:10px;text-shadow:-1px -1px 0 #1930c7,1px -1px 0 #1930c7,-1px 1px 0 #1930c7,1px 1px 0 #1930c7;@media (max-width:768px){margin-top:100px;font-size:36px;width:100%;}',
  ]),
  Sb = w.p.withConfig({ displayName: "SubTitle" })([
    'font-family:"AthensClassic";font-size:28px;width:700px;color:#7ff0ac;margin-bottom:20px;text-shadow:-2px -2px 0 #1930c7,2px -2px 0 #1930c7,-2px 2px 0 #1930c7,2px 2px 0 #1930c7;@media (max-width:768px){font-size:20px;width:100%;}',
  ]),
  Cb = () =>
    i.jsx(jb, {
      children: i.jsxs(bb, {
        children: [
          i.jsx(kb, {
            children: i.jsx("p", {
              children: "Publications from us and our friends",
            }),
          }),
          i.jsx(Sb, {
            children: i.jsx("p", {
              children:
                "Read more about MEV supply chain and incentive coordination.",
            }),
          }),
        ],
      }),
    }),
  An = () => {
    const e = {
        fontFamily: "AthensClassic",
        fontSize: "20px",
        color: "#1930c7",
      },
      [t, n] = y.useState(window.innerWidth < 870);
    y.useEffect(() => {
      const s = () => {
        n(window.innerWidth < 870);
      };
      return (
        window.addEventListener("resize", s),
        () => {
          window.removeEventListener("resize", s);
        }
      );
    }, []);
    const r = () => {
        n(!0);
      },
      o = () => {
        n(window.innerWidth < 870);
      };
    return i.jsxs(Ct, {
      onMouseEnter: () => n(!0),
      onMouseLeave: () => n(window.innerWidth < 870),
      onTouchStart: r,
      onTouchEnd: o,
      children: [
        i.jsxs("div", {
          className: "title-bar",
          children: [
            i.jsx("button", { "aria-label": "Close", className: "close" }),
            i.jsx("h1", { className: "title", style: e }),
            i.jsx("button", { "aria-label": "Resize", className: "resize" }),
          ],
        }),
        i.jsxs(Et, {
          children: [
            i.jsxs(Ot, {
              children: [
                i.jsx(Tt, { children: "TX Life Cycle Thru. Lens of MEV" }),
                i.jsxs(Pt, {
                  children: [
                    "By Semantic Team ",
                    i.jsx("br", {}),
                    "Posted on Nov 19th 1987",
                  ],
                }),
                i.jsx(Mt, {
                  children: i.jsx(Dt, {
                    src: t
                      ? "/blog/article-card/AT1.gif"
                      : "/blog/article-card/AT1.png",
                    alt: "GIF Placeholder",
                  }),
                }),
                i.jsx(Nt, {
                  children:
                    "Semantic AI collects and aggregates metadata, allowing every layer of the Web3 stack to be a part of incentive coordination. Metadata is generated as the transaction ......",
                }),
              ],
            }),
            // i.jsxs(Rt, {
            //   children: [
            //     i.jsx(zt, {
            //       to: "/blog/1",
            //       children: i.jsx(It, { children: "Read" }),
            //     }),
            //     i.jsx(Lt, {}),
            //   ],
            // }),
          ],
        }),
        i.jsx(At, {}),
      ],
    });
  },
  Rn = () => {
    const e = {
        fontFamily: "AthensClassic",
        fontSize: "20px",
        color: "#1930c7",
      },
      [t, n] = y.useState(window.innerWidth < 870);
    y.useEffect(() => {
      const s = () => {
        n(window.innerWidth < 870);
      };
      return (
        window.addEventListener("resize", s),
        () => {
          window.removeEventListener("resize", s);
        }
      );
    }, []);
    const r = () => {
        n(!0);
      },
      o = () => {
        n(window.innerWidth < 870);
      };
    return i.jsxs(Ct, {
      onMouseEnter: () => n(!0),
      onMouseLeave: () => n(window.innerWidth < 870),
      onTouchStart: r,
      onTouchEnd: o,
      children: [
        i.jsxs("div", {
          className: "title-bar",
          children: [
            i.jsx("button", { "aria-label": "Close", className: "close" }),
            i.jsx("h1", { className: "title", style: e }),
            i.jsx("button", { "aria-label": "Resize", className: "resize" }),
          ],
        }),
        i.jsxs(Et, {
          children: [
            i.jsxs(Ot, {
              children: [
                i.jsx(Tt, {
                  children: "Power Dynamics in the TX Supply Chain, Part1",
                }),
                i.jsxs(Pt, {
                  children: [
                    "By Semantic Team ",
                    i.jsx("br", {}),
                    "Posted on Nov 20th 1987",
                  ],
                }),
                i.jsx(Mt, {
                  children: i.jsx(Dt, {
                    src: t
                      ? "/blog/article-card/AT2.gif"
                      : "/blog/article-card/AT2.png",
                    alt: "GIF Placeholder",
                  }),
                }),
                i.jsx(Nt, {
                  children:
                    "In the previous TX supply chain article, we explained the roles of each layer in a TX’s life cycle. This article explores the power dynamics and potential for value extraction ......",
                }),
                " ",
              ],
            }),
            // i.jsxs(Rt, {
            //   children: [
            //     i.jsx(zt, {
            //       to: "/blog/2",
            //       children: i.jsx(It, { children: "Read" }),
            //     }),
            //     i.jsx(Lt, {}),
            //   ],
            // }),
          ],
        }),
        i.jsx(At, {}),
      ],
    });
  },
  Mu = () => {
    const e = {
        fontFamily: "AthensClassic",
        fontSize: "20px",
        color: "#1930c7",
      },
      [t, n] = y.useState(window.innerWidth < 870);
    y.useEffect(() => {
      const s = () => {
        n(window.innerWidth < 870);
      };
      return (
        window.addEventListener("resize", s),
        () => {
          window.removeEventListener("resize", s);
        }
      );
    }, []);
    const r = () => {
        n(!0);
      },
      o = () => {
        n(window.innerWidth < 870);
      };
    return i.jsxs(Ct, {
      onMouseEnter: () => n(!0),
      onMouseLeave: () => n(window.innerWidth < 870),
      onTouchStart: r,
      onTouchEnd: o,
      children: [
        i.jsxs("div", {
          className: "title-bar",
          children: [
            i.jsx("button", { "aria-label": "Close", className: "close" }),
            i.jsx("h1", { className: "title", style: e }),
            i.jsx("button", { "aria-label": "Resize", className: "resize" }),
          ],
        }),
        i.jsxs(Et, {
          children: [
            i.jsxs(Ot, {
              children: [
                i.jsx(Tt, {
                  children: "Power Dynamics in the TX Supply Chain, Part2",
                }),
                i.jsxs(Pt, {
                  children: [
                    "By Semantic Team ",
                    i.jsx("br", {}),
                    " Posted on Nov 21st 1987",
                  ],
                }),
                i.jsx(Mt, {
                  children: i.jsx(Dt, {
                    src: t
                      ? "/blog/article-card/AT3.gif"
                      : "/blog/article-card/AT3.png",
                    alt: "GIF Placeholder",
                  }),
                }),
                i.jsx(Nt, {
                  children:
                    "In the previous article, we explored the power dynamics of some layers in the transaction stack, including wallets, RPCs, and searchers. In this article, we continue ......",
                }),
              ],
            }),
            // i.jsxs(Rt, {
            //   children: [
            //     i.jsx(zt, {
            //       to: "/blog/3",
            //       children: i.jsx(It, { children: "Read" }),
            //     }),
            //     i.jsx(Lt, {}),
            //   ],
            // }),
          ],
        }),
        i.jsx(At, {}),
      ],
    });
  },
  Tr = () => {
    const e = {
        fontFamily: "AthensClassic",
        fontSize: "20px",
        color: "#1930c7",
      },
      [t, n] = y.useState(window.innerWidth < 870);
    y.useEffect(() => {
      const s = () => {
        n(window.innerWidth < 870);
      };
      return (
        window.addEventListener("resize", s),
        () => {
          window.removeEventListener("resize", s);
        }
      );
    }, []);
    const r = () => {
        n(!0);
      },
      o = () => {
        n(window.innerWidth < 870);
      };
    return i.jsxs(Ct, {
      onMouseEnter: () => n(!0),
      onMouseLeave: () => n(window.innerWidth < 870),
      onTouchStart: r,
      onTouchEnd: o,
      children: [
        i.jsxs("div", {
          className: "title-bar",
          children: [
            i.jsx("button", { "aria-label": "Close", className: "close" }),
            i.jsx("h1", { className: "title", style: e }),
            i.jsx("button", { "aria-label": "Resize", className: "resize" }),
          ],
        }),
        i.jsxs(Et, {
          children: [
            i.jsxs(Ot, {
              children: [
                i.jsx(Tt, {
                  children: "Dynamics in Exclusive Order Flow, Part1",
                }),
                i.jsxs(Pt, {
                  children: [
                    "By Semantic Team ",
                    i.jsx("br", {}),
                    " Posted on Nov 22nd 1987",
                  ],
                }),
                i.jsx(Mt, {
                  children: i.jsx(Dt, {
                    src: t
                      ? "/blog/article-card/AT4.gif"
                      : "/blog/article-card/AT4.png",
                    alt: "GIF Placeholder",
                  }),
                }),
                i.jsx(Nt, {
                  children:
                    "This article aims to explore EOF in depth, examine the challenges of trading EOF, and consider how metadata can enhance EOF trading schemes ......",
                }),
              ],
            }),
            // i.jsxs(Rt, {
            //   children: [
            //     i.jsx(zt, {
            //       to: "/blog/4",
            //       children: i.jsx(It, { children: "Read" }),
            //     }),
            //     i.jsx(Lt, {}),
            //   ],
            // }),
          ],
        }),
        i.jsx(At, {}),
      ],
    });
  },
  Ti = () => {
    const e = {
        fontFamily: "AthensClassic",
        fontSize: "20px",
        color: "#1930c7",
      },
      [t, n] = y.useState(window.innerWidth < 870);
    y.useEffect(() => {
      const s = () => {
        n(window.innerWidth < 870);
      };
      return (
        window.addEventListener("resize", s),
        () => {
          window.removeEventListener("resize", s);
        }
      );
    }, []);
    const r = () => {
        n(!0);
      },
      o = () => {
        n(window.innerWidth < 870);
      };
    return i.jsxs(Ct, {
      onMouseEnter: () => n(!0),
      onMouseLeave: () => n(window.innerWidth < 870),
      onTouchStart: r,
      onTouchEnd: o,
      children: [
        i.jsxs("div", {
          className: "title-bar",
          children: [
            i.jsx("button", { "aria-label": "Close", className: "close" }),
            i.jsx("h1", { className: "title", style: e }),
            i.jsx("button", { "aria-label": "Resize", className: "resize" }),
          ],
        }),
        i.jsxs(Et, {
          children: [
            i.jsxs(Ot, {
              children: [
                i.jsx(Tt, {
                  children: "Make dApps great again with Semantic AI",
                }),
                i.jsxs(Pt, {
                  children: [
                    "By Semantic Team ",
                    i.jsx("br", {}),
                    " Posted on May 28th 1988",
                  ],
                }),
                i.jsx(Mt, {
                  children: i.jsx(Dt, {
                    src: t
                      ? "/blog/article-card/AT5.gif"
                      : "/blog/article-card/AT5.png",
                    alt: "GIF Placeholder",
                  }),
                }),
                i.jsx(Nt, {
                  children:
                    "dApps are leaking hundreds of millions of MEV revenue, and this ultimately hurts the users. Semantic AI is building a programmable transaction layer to help dApps and users take back control ......",
                }),
              ],
            }),
            // i.jsxs(Rt, {
            //   children: [
            //     i.jsx(zt, {
            //       to: "/blog/5",
            //       children: i.jsx(It, { children: "Read" }),
            //     }),
            //     i.jsx(Lt, {}),
            //   ],
            // }),
          ],
        }),
        i.jsx(At, {}),
      ],
    });
  },
  dg = () => {
    const e = {
        fontFamily: "AthensClassic",
        fontSize: "20px",
        color: "#1930c7",
      },
      [t, n] = y.useState(window.innerWidth < 870);
    y.useEffect(() => {
      const s = () => {
        n(window.innerWidth < 870);
      };
      return (
        window.addEventListener("resize", s),
        () => {
          window.removeEventListener("resize", s);
        }
      );
    }, []);
    const r = () => {
        n(!0);
      },
      o = () => {
        n(window.innerWidth < 870);
      };
    return i.jsxs(Ct, {
      onMouseEnter: () => n(!0),
      onMouseLeave: () => n(window.innerWidth < 870),
      onTouchStart: r,
      onTouchEnd: o,
      children: [
        i.jsxs("div", {
          className: "title-bar",
          children: [
            i.jsx("button", { "aria-label": "Close", className: "close" }),
            i.jsx("h1", { className: "title", style: e }),
            i.jsx("button", { "aria-label": "Resize", className: "resize" }),
          ],
        }),
        i.jsxs(Et, {
          children: [
            i.jsxs(Ot, {
              children: [
                i.jsxs(Tt, {
                  children: ["Introducing Degen Options (DO)", i.jsx("br", {})],
                }),
                i.jsxs(Pt, {
                  children: [
                    "By Semantic Team ",
                    i.jsx("br", {}),
                    " Posted on June 9th 1988",
                  ],
                }),
                i.jsx(Mt, {
                  children: i.jsx(Dt, {
                    src: t
                      ? "/blog/article-card/AT6.gif"
                      : "/blog/article-card/AT6.png",
                    alt: "GIF Placeholder",
                  }),
                }),
                i.jsx(Nt, {
                  children:
                    "Degen Option is a product feature we have been working on for the past couple of months, under the Uniswap Hook Incubator program. Degen Option is a Uniswap V4 hook that rewards users based on ......",
                }),
              ],
            }),
            // i.jsxs(Rt, {
            //   children: [
            //     i.jsx(zt, {
            //       to: "/blog/6",
            //       children: i.jsx(It, { children: "Read" }),
            //     }),
            //     i.jsx(Lt, {}),
            //   ],
            // }),
          ],
        }),
        i.jsx(At, {}),
      ],
    });
  },
  Eb = () => {
    const e = {
        fontFamily: "AthensClassic",
        fontSize: "20px",
        color: "#1930c7",
      },
      [t, n] = y.useState(window.innerWidth < 870);
    y.useEffect(() => {
      const s = () => {
        n(window.innerWidth < 870);
      };
      return (
        window.addEventListener("resize", s),
        () => {
          window.removeEventListener("resize", s);
        }
      );
    }, []);
    const r = () => {
        n(!0);
      },
      o = () => {
        n(window.innerWidth < 870);
      };
    return i.jsxs(Ct, {
      onMouseEnter: () => n(!0),
      onMouseLeave: () => n(window.innerWidth < 870),
      onTouchStart: r,
      onTouchEnd: o,
      children: [
        i.jsxs("div", {
          className: "title-bar",
          children: [
            i.jsx("button", { "aria-label": "Close", className: "close" }),
            i.jsx("h1", { className: "title", style: e }),
            i.jsx("button", { "aria-label": "Resize", className: "resize" }),
          ],
        }),
        i.jsxs(Et, {
          children: [
            i.jsxs(Ot, {
              children: [
                i.jsxs(Tt, {
                  children: [
                    "Introducing Semantic AI Galxe Campaign",
                    i.jsx("br", {}),
                  ],
                }),
                i.jsxs(Pt, {
                  children: [
                    "By Semantic Team ",
                    i.jsx("br", {}),
                    " Posted on December 5th 1988",
                  ],
                }),
                i.jsx(Mt, {
                  children: i.jsx(Dt, {
                    src: t
                      ? "/blog/article-card/AT7.gif"
                      : "/blog/article-card/AT7.png",
                    alt: "GIF Placeholder",
                  }),
                }),
                i.jsx(Nt, {
                  children:
                    "GM, after months of building in stealth, we are ready to reveal the Semantic AI and launch our community growth program. Get ready to learn more about Semantic AI and become an early community ......",
                }),
              ],
            }),
            // i.jsxs(Rt, {
            //   children: [
            //     i.jsx(zt, {
            //       to: "/blog/7",
            //       children: i.jsx(It, { children: "Read" }),
            //     }),
            //     i.jsx(Lt, {}),
            //   ],
            // }),
          ],
        }),
        i.jsx(At, {}),
      ],
    });
  },
  Nb = Tn([
    "0%{background:#1930c7;}50%{background:#7ff0ac;}100%{background:#1930c7;}",
  ]),
  Tb = w.div.withConfig({ displayName: "Section" })([
    "margin-top:0px;width:100%;max-width:1920px;margin-left:auto;margin-right:auto;display:flex;flex-direction:column;align-items:center;justify-content:center;margin-bottom:200px;",
  ]),
  Pb = w.div.withConfig({ displayName: "ArticleGrid" })([
    "display:grid;margin:10px 0;grid-template-columns:repeat(3,1fr);grid-gap:20px;align-items:stretch;justify-content:center;width:80%;@media (max-width:1480px){grid-template-columns:repeat(2,1fr);}@media (max-width:870px){grid-template-columns:repeat(1,1fr);width:90%;}",
  ]),
  Ab = w.div.withConfig({ displayName: "PageBar" })([
    "background-color:#7ff0ac;display:flex;align-items:center;justify-content:space-between;padding:4px;margin-top:12px;width:80%;border-radius:1px;margin-bottom:12px;",
  ]),
  Bh = w.div.withConfig({ displayName: "DialogButton" })([
    "position:relative;display:inline-block;margin:10px;",
  ]),
  $h = w.button.withConfig({ displayName: "CustomButton" })(
    [
      'background-color:#1930c7;padding:7px 20px 9px 20px;border:none;border-radius:0px;font-size:16px;cursor:pointer;position:relative;z-index:1;font-family:"Retron2000";color:#7ff0ac;&:hover{text-decoration:underline;animation:',
      " 0.35s cubic-bezier(1,0,0,1) infinite;}&:disabled{cursor:not-allowed;animation:none;text-decoration:none;}user-select:none;",
    ],
    Nb
  ),
  _h = w.div.withConfig({ displayName: "ButtonShadow" })([
    'position:absolute;top:5px;left:5px;width:100%;height:100%;z-index:0;background-image:url("/d1.png");',
  ]),
  Rb = w.p.withConfig({ displayName: "PageCount" })([
    'display:flex;flex-direction:row;justify-content:center;width:100%;font-family:"Retron2000";font-size:22px;color:#1930c7;',
  ]),
  Ib = w.div.withConfig({ displayName: "TabContainer" })([
    "display:flex;justify-content:center;margin-bottom:20px;",
  ]),
  ns = w.button.withConfig({ displayName: "Tab" })(
    [
      "background-color:",
      ";color:",
      ';border:2px solid #7ff0ac;padding:10px 20px;margin:0 5px;cursor:pointer;font-family:"Retron2000";font-size:16px;@media (max-width:870px){padding:7px 14px;}',
    ],
    (e) => (e.active ? "#1930c7" : "#7ff0ac"),
    (e) => (e.active ? "#7ff0ac" : "#1930c7")
  ),
  zb = w.div.withConfig({ displayName: "SearchBarContainer" })([
    "position:relative;width:60%;margin-bottom:20px;@media (max-width:870px){width:90%;}",
  ]),
  Lb = w.input.withConfig({ displayName: "SearchBar" })([
    'width:100%;padding:10px;padding-right:40px;font-size:16px;background-color:#1930c7;box-shadow:0 0 0 2px #7ff0acb3;font-family:"Retron2000";color:#7ff0ac;transition:box-shadow 0.1s ease-in-out;&:hover,&:focus{box-shadow:0 0 0 3px #7ff0ac;outline:none;}',
  ]),
  Mb = w.button.withConfig({ displayName: "ClearButton" })([
    "position:absolute;right:10px;top:50%;transform:translateY(-50%);background:none;border:none;color:#7ff0acb3;font-size:18px;cursor:pointer;transition:color 0.1s ease-in-out;&:hover{color:#7ff0ac;}",
  ]),
  Db = () => {
    const [t, n] = y.useState(1),
      [r, o] = y.useState("All"),
      [s, a] = y.useState(""),
      l = [
        {
          component: i.jsx(Eb, {}),
          category: "Products",
          title: "Introduction to Galxe Points",
        },
        {
          component: i.jsx($m, {}),
          category: "Products",
          title: "Introduction to Grug Bay",
        },
        {
          component: i.jsx(Pu, {}),
          category: "MEV",
          title:
            "How do we make dApps great again with Application-Specific Sequencing",
        },
        {
          component: i.jsx(Tu, {}),
          category: "News",
          title: "Accelerate into Automated Capitalism",
        },
        {
          component: i.jsx(Nu, {}),
          category: "News",
          title: "Announcing Semantic AI Seed Round Funding",
        },
        {
          component: i.jsx(dg, {}),
          category: "Products",
          title: "Introducing Degen Options (DO)",
        },
        {
          component: i.jsx(Ti, {}),
          category: "News",
          title: "Make dApps great again with Semantic AI",
        },
        {
          component: i.jsx(Tr, {}),
          category: "MEV",
          title: "Dynamics in Exclusive Order Flow, Part1",
        },
        {
          component: i.jsx(Mu, {}),
          category: "MEV",
          title: "Power Dynamics in the TX Supply Chain, Part2",
        },
        {
          component: i.jsx(Rn, {}),
          category: "MEV",
          title: "Power Dynamics in the TX Supply Chain, Part1",
        },
        {
          component: i.jsx(An, {}),
          category: "MEV",
          title: "TX Life Cycle Thru. Lens of MEV",
        },
      ],
      c = l.filter(
        (g) =>
          (r === "All" || g.category === r) &&
          g.title.toLowerCase().includes(s.toLowerCase())
      ),
      u = c.length,
      h = Math.max(1, Math.ceil(u / 6)),
      d = t * 6,
      m = d - 6,
      x = c.slice(m, d).map((g) => g.component),
      j = () => {
        n((g) => Math.min(g + 1, h));
      },
      k = () => {
        n((g) => Math.max(g - 1, 1));
      },
      C = (g) => {
        o(g), n(1);
      },
      p = (g) => {
        const S = g.target.value;
        a(S);
        const E = l.filter(
          (T) =>
            (r === "All" || T.category === r) &&
            T.title.toLowerCase().includes(S.toLowerCase())
        );
        n(E.length > 0 ? 1 : 0);
      },
      f = () => {
        a(""), n(1);
      };
    return i.jsxs(Tb, {
      children: [
        i.jsxs(Ib, {
          children: [
            i.jsx(ns, {
              active: r === "All",
              onClick: () => C("All"),
              children: "All",
            }),
            i.jsx(ns, {
              active: r === "MEV",
              onClick: () => C("MEV"),
              children: "MEV",
            }),
            i.jsx(ns, {
              active: r === "Products",
              onClick: () => C("Products"),
              children: "Products",
            }),
            i.jsx(ns, {
              active: r === "News",
              onClick: () => C("News"),
              children: "News",
            }),
          ],
        }),
        i.jsxs(zb, {
          children: [
            i.jsx(Lb, {
              type: "text",
              placeholder: "Search articles...",
              value: s,
              onChange: p,
            }),
            s &&
              i.jsx(Mb, {
                onClick: f,
                children: i.jsx("svg", {
                  xmlns: "http://www.w3.org/2000/svg",
                  viewBox: "0 0 24 24",
                  fill: "currentColor",
                  width: "24",
                  height: "24",
                  children: i.jsx("path", {
                    d: "M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z",
                  }),
                }),
              }),
          ],
        }),
        x.length > 0 && i.jsx(Pb, { children: x }),
        x.length === 0 &&
          i.jsx("div", {
            className:
              "flex justify-center items-center w-full text-2xl font-retron2000 text-deepgreen mt-10",
            children: "No articles found.",
          }),
        u > 0 &&
          i.jsxs(Ab, {
            children: [
              i.jsxs(Bh, {
                children: [
                  i.jsx($h, { onClick: k, disabled: t <= 1, children: "Prev" }),
                  i.jsx(_h, {}),
                ],
              }),
              i.jsxs(Rb, { children: [t, "/", h] }),
              i.jsxs(Bh, {
                children: [
                  i.jsx($h, { onClick: j, disabled: t >= h, children: "Next" }),
                  i.jsx(_h, {}),
                ],
              }),
            ],
          }),
      ],
    });
  },
  Ob = w.div.withConfig({ displayName: "HomeContainer" })([
    'display:flex;flex-direction:column;justify-content:center;align-items:left;background-color:#1930c7;background-image:url("/stars.png");',
  ]);
function Bb() {
  return i.jsxs(Ob, {
    children: [
      i.jsx(we, {}),
      i.jsx(Cb, {}),
      i.jsx(Db, {}),
      i.jsx(be, {}),
      i.jsx(je, {}),
    ],
  });
}
const $b = w.div.withConfig({ displayName: "Hero" })([
    'margin-top:100px;width:100%;height:100%;min-height:850px;max-width:1920px;display:flex;flex-direction:row;align-items:center;justify-content:left;margin-left:auto;margin-right:auto;background-image:url("/jobs/hero1/bg.png");background-size:auto;background-position:70%;background-repeat:no-repeat;margin-bottom:5vh;@media (max-width:768px){background-position:50%;margin-bottom:5vh;margin-top:0px;align-items:start;padding-top:110px;}',
  ]),
  _b = w.div.withConfig({ displayName: "HeroContainer" })([
    "margin-left:5%;@media (max-width:768px){margin-left:3%;}",
  ]),
  Fb = w.p.withConfig({ displayName: "Title" })([
    'font-family:"Retron2000";font-size:58px;width:700px;color:#7ff0ac;margin-bottom:10px;text-shadow:-1px -1px 0 #1930c7,1px -1px 0 #1930c7,-1px 1px 0 #1930c7,1px 1px 0 #1930c7;@media (max-width:768px){margin-top:100px;font-size:36px;width:100%;}',
  ]),
  Vb = w.p.withConfig({ displayName: "SubTitle" })([
    'font-family:"AthensClassic";font-size:28px;width:700px;color:#7ff0ac;margin-bottom:20px;text-shadow:-2px -2px 0 #1930c7,2px -2px 0 #1930c7,-2px 2px 0 #1930c7,2px 2px 0 #1930c7;@media (max-width:768px){font-size:20px;width:100%;}',
  ]),
  Wb = () =>
    i.jsx($b, {
      children: i.jsxs(_b, {
        children: [
          i.jsx(Fb, {
            children: i.jsx("p", { children: "Join Semantic AI" }),
          }),
          i.jsx(Vb, {
            children: i.jsx("p", { children: "Come cook with us." }),
          }),
        ],
      }),
    }),
  Ub = Tn([
    "0%{background:#1930c7;}50%{background:#7ff0ac;}100%{background:#1930c7;}",
  ]),
  pe = w.p.withConfig({ displayName: "ArticleSectionTitle" })([
    'width:100%;flex-direction:column;font-family:"Retron2000";font-size:22px;color:#7ff0ac;padding-left:5px;padding-bottom:3px;background-color:#1930c7;margin-top:10px;margin-bottom:10px;text-align:left;@media (max-width:768px){font-size:21px;}',
  ]),
  Pi = w.div.withConfig({ displayName: "DialogBox" })([
    "display:flex;flex-direction:column;width:auto;height:auto;background-color:#7ff0ac;border-radius:1px;margin-top:10px;",
  ]),
  Ai = w.div.withConfig({ displayName: "DialogContent" })([
    "display:flex;flex-direction:column;justify-content:space-between;align-items:center;width:100%;height:100%;padding:20px;padding-bottom:25px;",
  ]),
  A = w.p.withConfig({ displayName: "DialogText" })([
    'width:100%;flex-direction:column;font-family:"AthensClassic";font-size:20px;color:#1930c7;margin-bottom:10px;text-align:left;@media (max-width:768px){font-size:19px;}',
  ]),
  Ri = w.p.withConfig({ displayName: "JobTitle" })([
    'width:100%;flex-direction:column;font-family:"Retron2000";font-size:30px;color:#1930c7;margin-bottom:10px;text-align:left;@media (max-width:768px){font-size:26px;}',
  ]),
  Ii = w.div.withConfig({ displayName: "BoxShadow" })([
    'height:20px;background-position:-3px;background-image:url("/d1.png");',
  ]),
  zi = w.div.withConfig({ displayName: "DialogButton" })([
    "position:relative;display:inline-block;margin-top:5px;",
  ]),
  Li = w.button.withConfig({ displayName: "CustomButton" })(
    [
      'background-color:#1930c7;padding:7px 20px 9px 20px;border:none;border-radius:0px;font-size:16px;cursor:pointer;position:relative;z-index:1;font-family:"Retron2000";color:#7ff0ac;user-select:none;&:hover{text-decoration:underline;animation:',
      " 0.35s cubic-bezier(1,0,0,1) infinite;}",
    ],
    Ub
  ),
  Mi = w.div.withConfig({ displayName: "ButtonShadow" })([
    'position:absolute;top:5px;left:5px;width:100%;height:100%;z-index:0;background-image:url("/d1.png");',
  ]),
  Di = w.img.withConfig({ displayName: "PostingImage" })([
    "width:100%;height:200px;object-fit:cover;object-position:center;border:2px solid #1930c7;padding:2px;user-select:none;",
  ]),
  Oi = w.div.withConfig({ displayName: "Posting" })([""]),
  Hb = () => {
    const e = {
        fontFamily: "AthensClassic",
        fontSize: "20px",
        color: "#1930c7",
      },
      t = () => {
        const a = "https://cook-with-us.semanticlayer.io/30673";
        window.open(a, "_blank");
      },
      [n, r] = y.useState(window.innerWidth < 1050);
    y.useEffect(() => {
      const a = () => {
        r(window.innerWidth < 1050);
      };
      return (
        window.addEventListener("resize", a),
        () => {
          window.removeEventListener("resize", a);
        }
      );
    }, []);
    const o = () => {
        r(!0);
      },
      s = () => {
        r(window.innerWidth < 1050);
      };
    return i.jsxs(Pi, {
      onMouseEnter: () => r(!0),
      onMouseLeave: () => r(window.innerWidth < 1050),
      onTouchStart: o,
      onTouchEnd: s,
      children: [
        i.jsxs("div", {
          className: "title-bar",
          children: [
            i.jsx("button", { "aria-label": "Close", className: "close" }),
            i.jsx("h1", { className: "title", style: e }),
            i.jsx("button", { "aria-label": "Resize", className: "resize" }),
          ],
        }),
        i.jsxs(Ai, {
          children: [
            i.jsxs(Oi, {
              children: [
                i.jsx(Ri, { children: "Events Manager" }),
                i.jsx(Di, {
                  src: n
                    ? "/jobs/jobs-card/eventManager.gif"
                    : "/jobs/jobs-card/eventManager.png",
                  alt: "GIF Placeholder",
                }),
                i.jsx(pe, { children: "**What You’ll Do:**" }),
                i.jsx(A, {
                  children:
                    "- Develop and manage the content program for our event series, including identifying and collaborating with external speakers and the internal team.",
                }),
                i.jsx(A, {
                  children:
                    "- Oversee the end-to-end process of event planning, from conceptualization to execution, ensuring high-quality content delivery.",
                }),
                i.jsx(A, {
                  children:
                    "- Partner with various teams to create compelling, educational, and engaging event experiences for attendees and online viewers.",
                }),
                i.jsx(A, {
                  children:
                    "- Handle logistics for live events, ensuring seamless execution and high-quality audio/video capture for online distribution.",
                }),
                i.jsx(A, {
                  children:
                    "- Lead the planning and execution of significant events, including large-scale presentations and 'Demo Day' activities.",
                }),
                i.jsx(A, {
                  children:
                    "- Own all production documentation, communication, and timelines, ensuring flawless execution.",
                }),
                i.jsx(pe, { children: "**Required Skills:**" }),
                i.jsx(A, {
                  children:
                    "- Strong background in tech, preferably with experience in crypto/web3.",
                }),
                i.jsx(A, {
                  children:
                    "- Ability to work independently, with strong project management and collaboration skills.",
                }),
                i.jsx(A, {
                  children:
                    "- Excellent communication skills, capable of engaging effectively across all levels of the organization.",
                }),
                i.jsx(A, {
                  children:
                    "- Passionate about creating impactful programs and events through strong content.",
                }),
                i.jsx(A, {
                  children:
                    "- Experience in partnering with A/V and production teams for event management.",
                }),
                i.jsx(pe, { children: "**Preferred Qualifications:**" }),
                i.jsx(A, {
                  children:
                    "- Familiarity with cryptocurrencies, web3, and blockchain technologies.",
                }),
                i.jsx(A, {
                  children:
                    "- Experience in content creation, event programming, or related areas.",
                }),
                i.jsx(A, {
                  children:
                    "- Proven track record in managing large-scale events, preferably in technology or crypto industries.",
                }),
                i.jsx(A, {
                  children:
                    "- Strong network within the industry and excellent stakeholder management skills.",
                }),
                i.jsx(A, {
                  children:
                    "- Ability to conceptualize unique event experiences, incorporating innovative technologies and engaging content.",
                }),
                i.jsx(A, {
                  children:
                    "- Comfortable working remotely and asynchronously, with experience in open-source organizations preferred.",
                }),
                i.jsx(A, {
                  children:
                    "- Bachelor's degree in Event Management, Marketing, or a related field is a bonus.",
                }),
              ],
            }),
            i.jsxs(zi, {
              children: [
                i.jsx(Li, { onClick: t, children: "Apply" }),
                i.jsx(Mi, {}),
              ],
            }),
          ],
        }),
        i.jsx(Ii, {}),
      ],
    });
  },
  Gb = () => {
    const e = {
        fontFamily: "AthensClassic",
        fontSize: "20px",
        color: "#1930c7",
      },
      t = () => {
        const a = "https://cook-with-us.semanticlayer.io/30671";
        window.open(a, "_blank");
      },
      [n, r] = y.useState(window.innerWidth < 1050);
    y.useEffect(() => {
      const a = () => {
        r(window.innerWidth < 1050);
      };
      return (
        window.addEventListener("resize", a),
        () => {
          window.removeEventListener("resize", a);
        }
      );
    }, []);
    const o = () => {
        r(!0);
      },
      s = () => {
        r(window.innerWidth < 1050);
      };
    return i.jsxs(Pi, {
      onMouseEnter: () => r(!0),
      onMouseLeave: () => r(window.innerWidth < 1050),
      onTouchStart: o,
      onTouchEnd: s,
      children: [
        i.jsxs("div", {
          className: "title-bar",
          children: [
            i.jsx("button", { "aria-label": "Close", className: "close" }),
            i.jsx("h1", { className: "title", style: e }),
            i.jsx("button", { "aria-label": "Resize", className: "resize" }),
          ],
        }),
        i.jsxs(Ai, {
          children: [
            i.jsxs(Oi, {
              children: [
                i.jsx(Ri, { children: "Backend Developer" }),
                i.jsx(Di, {
                  src: n
                    ? "/jobs/jobs-card/backEnd.gif"
                    : "/jobs/jobs-card/backEnd.png",
                  alt: "GIF Placeholder",
                }),
                i.jsx(pe, { children: "**What You’ll Do:**" }),
                i.jsx(A, {
                  children:
                    "- Develop and maintain scalable backend services focusing on functionality, security, and user experience.",
                }),
                i.jsx(A, {
                  children:
                    "- Collaborate with cross-functional teams to understand requirements and deliver comprehensive solutions.",
                }),
                i.jsx(A, {
                  children:
                    "- Take full ownership of projects from conception to deployment, ensuring high standards of quality and innovation.",
                }),
                i.jsx(A, {
                  children:
                    "- Contribute to the continuous improvement of our platform by implementing new features and enhancing existing ones.",
                }),
                i.jsx(A, {
                  children:
                    "- Engage in problem-solving and optimization, tackling complex challenges to improve performance and scalability.",
                }),
                i.jsx(pe, { children: "**Required Skills:**" }),
                i.jsx(A, {
                  children:
                    "- Proficient in Node.js (Typescript preferred), Python, and experience with Ethereum RPCs.",
                }),
                i.jsx(A, {
                  children:
                    "- Strong understanding of database technologies (PostgreSQL, MongoDB).",
                }),
                i.jsx(A, {
                  children:
                    "- Solid experience in building and maintaining APIs and microservices architectures.",
                }),
                i.jsx(A, {
                  children:
                    "- Excellent knowledge of blockchain technology, smart contracts, and the Ethereum ecosystem.",
                }),
                i.jsx(A, {
                  children:
                    "- Familiarity with CI/CD tools, Agile methodology, and working in a remote team environment.",
                }),
                i.jsx(pe, { children: "**Preferred Qualifications:**" }),
                i.jsx(A, {
                  children:
                    "- Leadership experience in technical or team lead roles.",
                }),
                i.jsx(A, {
                  children:
                    "- Experience in the financial or cryptocurrency sector.",
                }),
                i.jsx(A, {
                  children:
                    "- Familiarity with Docker, Kubernetes, Golang, TypeScript.",
                }),
                i.jsx(A, {
                  children:
                    "- Contributions to open source projects or experience developing open source tools.",
                }),
                i.jsx(A, {
                  children:
                    "- Bachelor’s/Master’s in Computer Science, Mathematics, or related fields.",
                }),
              ],
            }),
            " ",
            i.jsxs(zi, {
              children: [
                i.jsx(Li, { onClick: t, children: "Apply" }),
                i.jsx(Mi, {}),
              ],
            }),
          ],
        }),
        i.jsx(Ii, {}),
      ],
    });
  },
  qb = () => {
    const e = {
        fontFamily: "AthensClassic",
        fontSize: "20px",
        color: "#1930c7",
      },
      t = () => {
        const a = "https://cook-with-us.semanticlayer.io/30672";
        window.open(a, "_blank");
      },
      [n, r] = y.useState(window.innerWidth < 1050);
    y.useEffect(() => {
      const a = () => {
        r(window.innerWidth < 1050);
      };
      return (
        window.addEventListener("resize", a),
        () => {
          window.removeEventListener("resize", a);
        }
      );
    }, []);
    const o = () => {
        r(!0);
      },
      s = () => {
        r(window.innerWidth < 1050);
      };
    return i.jsxs(Pi, {
      onMouseEnter: () => r(!0),
      onMouseLeave: () => r(window.innerWidth < 1050),
      onTouchStart: o,
      onTouchEnd: s,
      children: [
        i.jsxs("div", {
          className: "title-bar",
          children: [
            i.jsx("button", { "aria-label": "Close", className: "close" }),
            i.jsx("h1", { className: "title", style: e }),
            i.jsx("button", { "aria-label": "Resize", className: "resize" }),
          ],
        }),
        i.jsxs(Ai, {
          children: [
            i.jsxs(Oi, {
              children: [
                i.jsx(Ri, { children: "Frontend Developer" }),
                i.jsx(Di, {
                  src: n
                    ? "/jobs/jobs-card/frontEnd.gif"
                    : "/jobs/jobs-card/frontEnd.png",
                  alt: "GIF Placeholder",
                }),
                i.jsx(pe, { children: "**What You’ll Do:**" }),
                i.jsx(A, {
                  children:
                    "- Develop high-quality, fast, and real-time web applications using React.js and related technologies.",
                }),
                i.jsx(A, {
                  children:
                    "- Work independently and collaboratively across teams to deliver end-user products, including new features, bug fixes, and performance tuning.",
                }),
                i.jsx(A, {
                  children:
                    "- Integrate features with API and Engine teams to create unique, consumer-facing products.",
                }),
                i.jsx(A, {
                  children:
                    "- Mentor other engineers in coding practices, design philosophies, and engineering craft.",
                }),
                i.jsx(A, {
                  children:
                    "- Explore and evaluate new stack components and architecture ideas as necessary.",
                }),
                i.jsx(A, {
                  children:
                    "- Regularly review and maintain code for high performance and scalability.",
                }),
                i.jsx(pe, { children: "**Required Skills:**" }),
                i.jsx(A, {
                  children:
                    "- Strong experience with JavaScript and its performance characteristics.",
                }),
                i.jsx(A, {
                  children:
                    "- Proficient in NodeJS, React, and Flux architecture.",
                }),
                i.jsx(A, {
                  children:
                    "- Experience with Jest, Flow, Webpack, Make, and Sass is advantageous.",
                }),
                i.jsx(A, {
                  children:
                    "- Skilled in creating complex, data-driven products accessible to consumers.",
                }),
                i.jsx(A, {
                  children:
                    "- Familiarity with current UX trends and a willingness to explore new UX concepts.",
                }),
                i.jsx(pe, { children: "**Preferred Qualifications:**" }),
                i.jsx(A, { children: "- Expert knowledge of git and React." }),
                i.jsx(A, {
                  children:
                    "- Experience with CSS-in-JS using Emotion and familiarity with advanced features in Emotion libraries.",
                }),
                i.jsx(A, {
                  children:
                    "- Familiarity with Storybook, a11y, rollup features, esbuild, and Vite.",
                }),
                i.jsx(A, {
                  children:
                    "- Ability to write effective tests with Jest and testing-library.",
                }),
                i.jsx(A, {
                  children:
                    "- Knowledge of crypto/blockchain is beneficial, even without direct coding experience in the field.",
                }),
                i.jsx(A, {
                  children:
                    "- Experience with ethers.js/Wagmi/Viem/Web3, Solidity, and interacting with smart contracts in the UI is a plus.",
                }),
                i.jsx(A, {
                  children:
                    "- Ability to architect end-to-end solutions combining business analyst skills with architect skills.",
                }),
              ],
            }),
            i.jsxs(zi, {
              children: [
                i.jsx(Li, { onClick: t, children: "Apply" }),
                i.jsx(Mi, {}),
              ],
            }),
          ],
        }),
        i.jsx(Ii, {}),
      ],
    });
  },
  Xb = () => {
    const e = {
        fontFamily: "AthensClassic",
        fontSize: "20px",
        color: "#1930c7",
      },
      t = () => {
        const a = "https://cook-with-us.semanticlayer.io/30655";
        window.open(a, "_blank");
      },
      [n, r] = y.useState(window.innerWidth < 1050);
    y.useEffect(() => {
      const a = () => {
        r(window.innerWidth < 1050);
      };
      return (
        window.addEventListener("resize", a),
        () => {
          window.removeEventListener("resize", a);
        }
      );
    }, []);
    const o = () => {
        r(!0);
      },
      s = () => {
        r(window.innerWidth < 1050);
      };
    return i.jsxs(Pi, {
      onMouseEnter: () => r(!0),
      onMouseLeave: () => r(window.innerWidth < 1050),
      onTouchStart: o,
      onTouchEnd: s,
      children: [
        i.jsxs("div", {
          className: "title-bar",
          children: [
            i.jsx("button", { "aria-label": "Close", className: "close" }),
            i.jsx("h1", { className: "title", style: e }),
            i.jsx("button", { "aria-label": "Resize", className: "resize" }),
          ],
        }),
        i.jsxs(Ai, {
          children: [
            i.jsxs(Oi, {
              children: [
                i.jsx(Ri, { children: "Blockchain Engineer" }),
                i.jsx(Di, {
                  src: n
                    ? "/jobs//jobs-card/blockchainEng.gif"
                    : "/jobs/jobs-card/blockchainEng.png",
                  alt: "GIF Placeholder",
                }),
                i.jsx(pe, { children: "**What You’ll Do:**" }),
                i.jsx(A, {
                  children:
                    "- Develop and maintain smart contract libraries and frameworks.",
                }),
                i.jsx(A, {
                  children:
                    "- Manage smart contract release cycles, including architecture, audits, and post-release support.",
                }),
                i.jsx(A, {
                  children:
                    "- Research and implement novel blockchain functionalities and protocols.",
                }),
                i.jsx(A, {
                  children:
                    "- Collaborate with engineers, designers, product managers, and operations teams to create best-in-class blockchain products.",
                }),
                i.jsx(pe, { children: "**Required Skills:**" }),
                i.jsx(A, {
                  children:
                    "- Mastery in software engineering principles and strong proficiency in Solidity and other programming languages.",
                }),
                i.jsx(A, {
                  children:
                    "- Deep understanding of EVM, L1/L2/L3 environments, and node architectures.",
                }),
                i.jsx(A, {
                  children:
                    "- Experience in smart contract audits and a desire to innovate at the lowest levels of blockchain technology.",
                }),
                i.jsx(A, {
                  children:
                    "- Excellent communication skills, with an emphasis on written communication.",
                }),
                i.jsx(A, {
                  children:
                    "- Proven experience in smart contract development and deployment on various blockchain platforms.",
                }),
                i.jsx(pe, { children: "**Preferred Qualifications:**" }),
                i.jsx(A, {
                  children:
                    "- Experience with non-EVM-based and EVM-based execution environments and open-source contributions.",
                }),
                i.jsx(A, {
                  children:
                    "- Knowledge of cross-chain interoperability techniques and Layer-2 technologies.",
                }),
                i.jsx(A, {
                  children:
                    "- Proficiency in low-level programming languages (e.g., Rust, Go) is a plus.",
                }),
                i.jsx(A, {
                  children:
                    "- Strong knowledge of cryptography and secure coding practices.",
                }),
                i.jsx(A, {
                  children:
                    "- Bachelor's or Master's degree in Computer Science, Mathematics, or a related field.",
                }),
              ],
            }),
            i.jsxs(zi, {
              children: [
                i.jsx(Li, { onClick: t, children: "Apply" }),
                i.jsx(Mi, {}),
              ],
            }),
          ],
        }),
        i.jsx(Ii, {}),
      ],
    });
  },
  Qb = () => {
    const e = {
        fontFamily: "AthensClassic",
        fontSize: "20px",
        color: "#1930c7",
      },
      t = () => {
        const a = "https://cook-with-us.semanticlayer.io/30674";
        window.open(a, "_blank");
      },
      [n, r] = y.useState(window.innerWidth < 1050);
    y.useEffect(() => {
      const a = () => {
        r(window.innerWidth < 1050);
      };
      return (
        window.addEventListener("resize", a),
        () => {
          window.removeEventListener("resize", a);
        }
      );
    }, []);
    const o = () => {
        r(!0);
      },
      s = () => {
        r(window.innerWidth < 1050);
      };
    return i.jsxs(Pi, {
      onMouseEnter: () => r(!0),
      onMouseLeave: () => r(window.innerWidth < 1050),
      onTouchStart: o,
      onTouchEnd: s,
      children: [
        i.jsxs("div", {
          className: "title-bar",
          children: [
            i.jsx("button", { "aria-label": "Close", className: "close" }),
            i.jsx("h1", { className: "title", style: e }),
            i.jsx("button", { "aria-label": "Resize", className: "resize" }),
          ],
        }),
        i.jsxs(Ai, {
          children: [
            i.jsxs(Oi, {
              children: [
                i.jsx(Ri, { children: "Marketing Manager" }),
                i.jsx(Di, {
                  src: n
                    ? "/jobs/jobs-card/marketing.gif"
                    : "/jobs/jobs-card/marketing.png",
                  alt: "GIF Placeholder",
                }),
                i.jsx(pe, { children: "**What You’ll Do:**" }),
                i.jsx(A, {
                  children:
                    "- Spearhead the adoption and usage of products through strategic partnerships across various ecosystem.",
                }),
                i.jsx(A, {
                  children:
                    "- Define and execute joint marketing strategies and campaigns with strategic partners.",
                }),
                i.jsx(A, {
                  children:
                    "- Collaborate cross-functionally with Partnerships, Product, and other teams to develop and leverage marketing campaigns.",
                }),
                i.jsx(A, {
                  children:
                    "- Develop KPIs and metrics for campaign effectiveness and identify areas for improvement.",
                }),
                i.jsx(A, {
                  children:
                    "- Maintain regular communication with partners, ensuring alignment and sharing insights across teams.",
                }),
                i.jsx(pe, { children: "**Required Skills:**" }),
                i.jsx(A, {
                  children:
                    "- Proven experience as a Partner Marketing Manager or similar role.",
                }),
                i.jsx(A, {
                  children:
                    "- Strong background in direct marketing, partnerships, or business development in the tech industry.",
                }),
                i.jsx(A, {
                  children:
                    "- Demonstrated ability to drive successful global marketing campaigns with strategic partners.",
                }),
                i.jsx(A, {
                  children:
                    "- Ability to work independently, set priorities, and thrive in a fast-paced environment.",
                }),
                i.jsx(A, {
                  children:
                    "- Excellent communication and collaborative skills, with an ability to engage effectively across different teams.",
                }),
                i.jsx(pe, { children: "**Preferred Qualifications:**" }),
                i.jsx(A, {
                  children: "- Knowledge and experience in the Web3 space.",
                }),
                i.jsx(A, {
                  children:
                    "- Familiarity with both centralized and decentralized blockchain platforms and services.",
                }),
                i.jsx(A, {
                  children:
                    "- Strategic and ROI-driven mindset, with creativity and analytical skills.",
                }),
                i.jsx(A, {
                  children:
                    "- Ability to manage multiple projects simultaneously, meet tight deadlines, and handle budgets effectively.",
                }),
                i.jsx(A, {
                  children:
                    "- Excellent interpersonal skills with an ability to influence stakeholders and resolve problems quickly.",
                }),
              ],
            }),
            i.jsxs(zi, {
              children: [
                i.jsx(Li, { onClick: t, children: "Apply" }),
                i.jsx(Mi, {}),
              ],
            }),
          ],
        }),
        i.jsx(Ii, {}),
      ],
    });
  },
  Yb = () => {
    const e = {
        fontFamily: "AthensClassic",
        fontSize: "20px",
        color: "#1930c7",
      },
      t = () => {
        const a = "https://cook-with-us.semanticlayer.io/30675";
        window.open(a, "_blank");
      },
      [n, r] = y.useState(window.innerWidth < 1050);
    y.useEffect(() => {
      const a = () => {
        r(window.innerWidth < 1050);
      };
      return (
        window.addEventListener("resize", a),
        () => {
          window.removeEventListener("resize", a);
        }
      );
    }, []);
    const o = () => {
        r(!0);
      },
      s = () => {
        r(window.innerWidth < 1050);
      };
    return i.jsxs(Pi, {
      onMouseEnter: () => r(!0),
      onMouseLeave: () => r(window.innerWidth < 1050),
      onTouchStart: o,
      onTouchEnd: s,
      children: [
        i.jsxs("div", {
          className: "title-bar",
          children: [
            i.jsx("button", { "aria-label": "Close", className: "close" }),
            i.jsx("h1", { className: "title", style: e }),
            i.jsx("button", { "aria-label": "Resize", className: "resize" }),
          ],
        }),
        i.jsxs(Ai, {
          children: [
            i.jsxs(Oi, {
              children: [
                i.jsx(Ri, { children: "Community Manager" }),
                i.jsx(Di, {
                  src: n
                    ? "/jobs/jobs-card/community.gif"
                    : "/jobs/jobs-card/community.png",
                  alt: "GIF Placeholder",
                }),
                i.jsx(pe, { children: "**What You’ll Do:**" }),
                i.jsx(A, {
                  children:
                    "- Develop comprehensive, strategic marketing plans aligning with company goals and target audiences.",
                }),
                i.jsx(A, {
                  children:
                    "- Collaborate with the team to implement campaigns that grow the community base and increase user engagement.",
                }),
                i.jsx(A, {
                  children:
                    "- Monitor and analyze marketing performance, adjusting strategies to optimize ROI.",
                }),
                i.jsx(A, {
                  children:
                    "- Take ownership of external facing user communities such as Discord, Reddit, etc.",
                }),
                i.jsx(A, {
                  children:
                    "- Set direction, goals, and metrics to measure and improve community success.",
                }),
                i.jsx(A, {
                  children:
                    "- Work collaboratively to understand and implement customer feedback.",
                }),
                i.jsx(pe, { children: "**Required Skills:**" }),
                i.jsx(A, {
                  children:
                    "- Passion for building and fostering relationships.",
                }),
                i.jsx(A, {
                  children:
                    "- Familiarity with blockchain technology and/or decentralized finance.",
                }),
                i.jsx(A, {
                  children:
                    "- Ability to thrive in an early-stage startup environment with ambiguity.",
                }),
                i.jsx(A, {
                  children:
                    "- Experience with marketing and community engagement platforms like Twitter, Discord, and Reddit.",
                }),
                i.jsx(A, {
                  children:
                    "- Proven experience in marketing, user experience, or hands-on community management roles.",
                }),
                i.jsx(pe, { children: "**Preferred Qualifications:**" }),
                i.jsx(A, {
                  children: "- Deep understanding of the Web3 landscapes.",
                }),
                i.jsx(A, {
                  children:
                    "- Skilled in diverse content creation and social media strategies.",
                }),
                i.jsx(A, {
                  children:
                    "- Demonstrated ability to ideate, collaborate, and execute from inception to completion.",
                }),
                i.jsx(A, {
                  children:
                    "- Familiarity with social media planning tools like Notion.",
                }),
                i.jsx(A, {
                  children:
                    "- Creative communication skills with an adaptable writing style.",
                }),
                i.jsx(A, {
                  children:
                    "- Autonomous with exceptional prioritization and analytical skills.",
                }),
                i.jsx(A, {
                  children:
                    "- Comfortable in a remote work environment, adept at driving cross-team results.",
                }),
              ],
            }),
            i.jsxs(zi, {
              children: [
                i.jsx(Li, { onClick: t, children: "Apply" }),
                i.jsx(Mi, {}),
              ],
            }),
          ],
        }),
        i.jsx(Ii, {}),
      ],
    });
  },
  Kb = () => {
    const e = {
        fontFamily: "AthensClassic",
        fontSize: "20px",
        color: "#1930c7",
      },
      t = () => {
        const a = "https://cook-with-us.semanticlayer.io/30746";
        window.open(a, "_blank");
      },
      [n, r] = y.useState(window.innerWidth < 1050);
    y.useEffect(() => {
      const a = () => {
        r(window.innerWidth < 1050);
      };
      return (
        window.addEventListener("resize", a),
        () => {
          window.removeEventListener("resize", a);
        }
      );
    }, []);
    const o = () => {
        r(!0);
      },
      s = () => {
        r(window.innerWidth < 1050);
      };
    return i.jsxs(Pi, {
      onMouseEnter: () => r(!0),
      onMouseLeave: () => r(window.innerWidth < 1050),
      onTouchStart: o,
      onTouchEnd: s,
      children: [
        i.jsxs("div", {
          className: "title-bar",
          children: [
            i.jsx("button", { "aria-label": "Close", className: "close" }),
            i.jsx("h1", { className: "title", style: e }),
            i.jsx("button", { "aria-label": "Resize", className: "resize" }),
          ],
        }),
        i.jsxs(Ai, {
          children: [
            i.jsxs(Oi, {
              children: [
                i.jsx(Ri, { children: "Researcher" }),
                i.jsx(Di, {
                  src: n
                    ? "/jobs/jobs-card/researcher.gif"
                    : "/jobs/jobs-card/researcher.png",
                  alt: "GIF Placeholder",
                }),
                i.jsx(pe, { children: "**What You’ll Do:**" }),
                i.jsx(A, {
                  children:
                    "- Conduct in-depth research on MEV, intents, and orderflow auction design, contributing to the development of innovative solutions.",
                }),
                i.jsx(A, {
                  children:
                    "- Analyze and interpret recent research papers in the field, particularly those in the domain of game theory and blockchain economics.",
                }),
                i.jsx(A, {
                  children:
                    "- Collaborate with our team to produce high-quality research papers and articles that will be published and presented at conferences.",
                }),
                i.jsx(A, {
                  children:
                    "- Attend and represent Semantic AI at various crypto conferences, research workshops, and meetups events.",
                }),
                i.jsx(pe, { children: "**Preferred Qualifications:**" }),
                i.jsx(A, {
                  children:
                    "- Currently enrolled in a Master’s or PhD program, specializing in economics, game theory, or a related field.",
                }),
                i.jsx(A, {
                  children:
                    "- Strong understanding of MEV, intents, and orderflow auction design.",
                }),
                i.jsx(A, {
                  children:
                    "- Ability to comprehend and analyze complex research papers, particularly in the area of game theory and decentralized finance.",
                }),
                i.jsx(A, {
                  children:
                    "- Excellent analytical, writing, and communication skills.",
                }),
                i.jsx(A, {
                  children:
                    "- Passionate about blockchain technology and its potential to transform financial systems.",
                }),
                i.jsx(A, {
                  children:
                    "- Ability to work independently and collaboratively in a remote, flexible environment.",
                }),
                i.jsx(pe, { children: "**Benefits:**" }),
                i.jsx(A, {
                  children:
                    "- Part-time opportunity with flexible expectations, allowing you to continue your current academic research and responsibilities.",
                }),
                i.jsx(A, {
                  children:
                    "- Sponsorship to attend and participate in leading crypto conferences, workshops, and meetups.",
                }),
                i.jsx(A, {
                  children:
                    "- Opportunity to work with a dynamic and innovative team at the forefront of blockchain research and development.",
                }),
                i.jsx(A, {
                  children:
                    "- Enhance your academic profile and establish connections within the crypto and blockchain research community.",
                }),
              ],
            }),
            i.jsxs(zi, {
              children: [
                i.jsx(Li, { onClick: t, children: "Apply" }),
                i.jsx(Mi, {}),
              ],
            }),
          ],
        }),
        i.jsx(Ii, {}),
      ],
    });
  },
  Jb = w.div.withConfig({ displayName: "Section" })([
    "width:100%;max-width:1920px;min-height:750px;margin-bottom:200px;margin-left:auto;margin-right:auto;display:flex;align-items:center;justify-content:center;",
  ]),
  Zb = w.div.withConfig({ displayName: "JobsGrid" })([
    "display:grid;grid-template-columns:repeat(2,1fr);grid-gap:20px;align-items:center;justify-content:center;align-items:stretch;width:80%;max-width:1050px;@media (max-width:1050px){grid-template-columns:1fr;margin-top:20px;width:90%;max-width:520px;}",
  ]),
  ek = () =>
    i.jsx(Jb, {
      children: i.jsxs(Zb, {
        children: [
          i.jsx(Xb, {}),
          " ",
          i.jsx(Gb, {}),
          " ",
          i.jsx(qb, {}),
          " ",
          i.jsx(Hb, {}),
          i.jsx(Qb, {}),
          " ",
          i.jsx(Yb, {}),
          " ",
          i.jsx(Kb, {}),
        ],
      }),
    }),
  tk = w.div.withConfig({ displayName: "HomeContainer" })([
    'display:flex;flex-direction:column;justify-content:center;align-items:left;background-color:#1930c7;background-image:url("/stars.png");',
  ]);
function nk() {
  return i.jsxs(tk, {
    children: [
      i.jsx(we, {}),
      i.jsx(Wb, {}),
      i.jsx(ek, {}),
      i.jsx(be, {}),
      i.jsx(je, {}),
    ],
  });
}
const ik = w.div.withConfig({ displayName: "Hero" })([
    'margin-top:100px;width:100%;height:100%;min-height:850px;max-width:1920px;display:flex;flex-direction:row;align-items:center;justify-content:left;background-image:url("/jobs/hero1/bg.png");background-size:auto;background-position:70%;background-repeat:no-repeat;margin-bottom:5vh;@media (max-width:768px){background-position:50%;margin-bottom:5vh;margin-top:0px;align-items:start;padding-top:110px;}',
  ]),
  rk = w.div.withConfig({ displayName: "HeroContainer" })([
    "margin-left:5%;@media (max-width:768px){margin-left:3%;}",
  ]),
  ok = w.p.withConfig({ displayName: "Title" })([
    'font-family:"Retron2000";font-size:58px;width:700px;color:#7ff0ac;margin-bottom:10px;text-shadow:-1px -1px 0 #1930c7,1px -1px 0 #1930c7,-1px 1px 0 #1930c7,1px 1px 0 #1930c7;@media (max-width:768px){margin-top:100px;font-size:36px;width:100%;}',
  ]),
  sk = w.p.withConfig({ displayName: "SubTitle" })([
    'font-family:"AthensClassic";font-size:28px;width:700px;color:#7ff0ac;margin-bottom:20px;text-shadow:-2px -2px 0 #1930c7,2px -2px 0 #1930c7,-2px 2px 0 #1930c7,2px 2px 0 #1930c7;@media (max-width:768px){font-size:20px;width:100%;}',
  ]),
  ak = () =>
    i.jsx(ik, {
      children: i.jsxs(rk, {
        children: [
          i.jsx(ok, {
            children: i.jsx("p", { children: "Join Semantic AI" }),
          }),
          i.jsx(sk, {
            children: i.jsx("p", {
              children:
                "We value your time. If you believe you are a good fit for the role, simply send us your resume. No application required.",
            }),
          }),
        ],
      }),
    }),
  lk = w.div.withConfig({ displayName: "Hero" })([
    'margin-top:100px;width:100%;height:100%;min-height:850px;max-width:1920px;display:flex;flex-direction:row;align-items:center;justify-content:left;background-image:url("/jobs/hero1/bg.png");background-size:auto;background-position:70%;background-repeat:no-repeat;margin-bottom:5vh;@media (max-width:768px){background-position:50%;margin-bottom:5vh;margin-top:0px;align-items:start;padding-top:110px;}',
  ]),
  ck = w.div.withConfig({ displayName: "HeroContainer" })([
    "margin-left:5%;@media (max-width:768px){margin-left:3%;}",
  ]),
  uk = w.p.withConfig({ displayName: "Title" })([
    'font-family:"Retron2000";font-size:58px;width:700px;color:#7ff0ac;margin-bottom:10px;text-shadow:-1px -1px 0 #1930c7,1px -1px 0 #1930c7,-1px 1px 0 #1930c7,1px 1px 0 #1930c7;@media (max-width:768px){margin-top:100px;font-size:36px;width:100%;}',
  ]),
  dk = w.p.withConfig({ displayName: "SubTitle" })([
    'font-family:"AthensClassic";font-size:28px;width:700px;color:#7ff0ac;margin-bottom:20px;text-shadow:-2px -2px 0 #1930c7,2px -2px 0 #1930c7,-2px 2px 0 #1930c7,2px 2px 0 #1930c7;@media (max-width:768px){font-size:20px;width:100%;}',
  ]),
  hk = () =>
    i.jsx(lk, {
      children: i.jsxs(ck, {
        children: [
          i.jsx(uk, {
            children: i.jsx("p", { children: "Join Semantic AI" }),
          }),
          i.jsx(dk, {
            children: i.jsx("p", {
              children:
                "We value your time. If you believe you are a good fit for the role, simply send us your resume. No application required.",
            }),
          }),
        ],
      }),
    }),
  pk = w.div.withConfig({ displayName: "HomeContainer" })([
    'display:flex;flex-direction:column;justify-content:center;align-items:left;background-color:#1930c7;background-image:url("/stars.png");',
  ]);
function fk() {
  return i.jsxs(pk, {
    children: [
      i.jsx(we, {}),
      i.jsx(ak, {}),
      i.jsx(hk, {}),
      i.jsx(be, {}),
      i.jsx(je, {}),
    ],
  });
}
const mk = Tn([
    "0%{background:#1930c7;}50%{background:#7ff0ac;}100%{background:#1930c7;}",
  ]),
  gk = w.div.withConfig({ displayName: "ArticlePage" })([
    'display:flex;flex-direction:column;justify-content:center;align-items:left;background-color:#1930c7;background-image:url("/stars.png");',
  ]),
  xk = w.div.withConfig({ displayName: "MainArticle" })([
    "display:flex;flex-direction:column;justify-content:center;align-items:center;",
  ]),
  yk = w.div.withConfig({ displayName: "Article" })([
    'width:100%;height:100%;min-height:750px;max-width:1920px;display:flex;flex-direction:column;align-items:center;justify-content:center;margin-left:auto;margin-right:auto;background-image:url("/unusedpng/bg-planets/6.png");background-repeat:no-repeat;background-size:auto;background-position-y:3%;@media (max-width:768px){background-position-y:0%;}',
  ]),
  vk = w.div.withConfig({ displayName: "BoxShadow" })([
    'height:20px;background-position:-3px;background-image:url("/d1.png");',
  ]),
  wk = w.div.withConfig({ displayName: "DialogBox" })([
    "margin-top:130px;margin-bottom:100px;display:flex;flex-direction:column;width:90%;max-width:850px;height:auto;background-color:#7ff0ac;border-radius:1px;@media (max-width:768px){margin-top:100px;width:95%;}",
  ]),
  jk = w.p.withConfig({ displayName: "ArticleTitle" })([
    'width:100%;flex-direction:column;font-family:"Retron2000";font-size:30px;color:#1930c7;margin-bottom:10px;text-align:left;@media (max-width:768px){font-size:24px;}',
  ]),
  rn = w.p.withConfig({ displayName: "ArticleSectionTitle" })([
    'width:100%;flex-direction:column;font-family:"Retron2000";font-size:21px;color:#7ff0ac;padding-left:6px;padding-bottom:3px;background-color:#1930c7;margin-bottom:8px;text-align:left;@media (max-width:768px){font-size:20px;}',
  ]),
  bk = w.div.withConfig({ displayName: "DialogContent" })([
    "display:flex;flex-direction:column;justify-content:center;align-items:left;width:100%;height:100%;padding:20px 30px 32px 30px;",
  ]),
  mt = w.p.withConfig({ displayName: "DialogText" })([
    'width:100%;flex-direction:column;font-family:"AthensClassic";font-size:21px;color:#1930c7;margin-bottom:20px;text-align:left;@media (max-width:768px){font-size:20px;}',
  ]),
  kk = w.div.withConfig({ displayName: "DialogButton" })([
    "position:relative;display:inline-block;margin-top:5px;",
  ]),
  Sk = w.button.withConfig({ displayName: "CustomButton" })(
    [
      'background-color:#1930c7;padding:7px 20px 9px 20px;border:none;border-radius:0px;font-size:18px;min-width:100px;cursor:pointer;position:relative;z-index:1;font-family:"Retron2000";color:#7ff0ac;&:hover{text-decoration:underline;animation:',
      " 0.35s cubic-bezier(1,0,0,1) infinite;}user-select:none;",
    ],
    mk
  ),
  Ck = w(dn).withConfig({ displayName: "CustomButtonLink" })([
    "text-decoration:none;",
  ]),
  Ek = w.div.withConfig({ displayName: "ButtonShadow" })([
    'position:absolute;top:5px;left:5px;width:100px;height:100%;z-index:0;background-image:url("/d1.png");',
  ]),
  Nk = w.div.withConfig({ displayName: "HorizontalLine" })([
    "width:100%;height:2px;background-color:#1930c7;margin:20px 0;",
  ]),
  Tk = w.div.withConfig({ displayName: "InfoSection" })([
    "display:flex;justify-content:center;align-items:center;",
  ]),
  Pk = w.img.withConfig({ displayName: "AuthorPFP" })([
    "width:40px;height:40px;margin-right:15px;object-fit:cover;object-position:center;@media (max-width:768px){width:36px;height:36px;}",
  ]),
  Ak = w.p.withConfig({ displayName: "ArticleInfo" })([
    'width:100%;flex-direction:column;font-family:"Retron2000";font-size:16px;color:#1930c7;text-align:left;',
  ]);
function Rk() {
  const e = { fontFamily: "AthensClassic", fontSize: "20px", color: "#1930c7" };
  return i.jsxs(gk, {
    children: [
      i.jsx(we, {}),
      i.jsx(yk, {
        children: i.jsxs(wk, {
          children: [
            i.jsxs("div", {
              className: "title-bar",
              children: [
                i.jsx("button", { "aria-label": "Close", className: "close" }),
                i.jsx("h1", { className: "title", style: e }),
                i.jsx("button", {
                  "aria-label": "Resize",
                  className: "resize",
                }),
              ],
            }),
            i.jsxs(bk, {
              children: [
                i.jsx(jk, { children: "Privacy Policy" }),
                i.jsxs(Tk, {
                  children: [
                    i.jsx(Pk, {
                      src: "/blog/author-pfp/semanticteam.png",
                      alt: "Posting Image",
                    }),
                    " ",
                    i.jsxs(Ak, {
                      children: [
                        "By Semantic Team ",
                        i.jsx("br", {}),
                        "Sep 11th 2023",
                      ],
                    }),
                  ],
                }),
                i.jsx(Nk, {}),
                " ",
                i.jsxs(xk, {
                  children: [
                    i.jsx(mt, {
                      children:
                        'Semantic AI Labs ("we," "us," or "our") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website [insert website URL], including any other media form, media channel, mobile website, or mobile application related or connected thereto (collectively, the “Site”).',
                    }),
                    i.jsx(rn, { children: "1. Information Collection" }),
                    i.jsxs(mt, {
                      children: [
                        "We collect information about you when you:",
                        i.jsx("br", {}),
                        "*Visit our Site ",
                        i.jsx("br", {}),
                        "*Register on our Site ",
                        i.jsx("br", {}),
                        "*Place an order ",
                        i.jsx("br", {}),
                        "*Subscribe to our newsletter ",
                        i.jsx("br", {}),
                        "*Fill out a form ",
                        i.jsx("br", {}),
                        "*Provide us with feedback on our products or services ",
                        i.jsx("br", {}),
                        "The personal information collected might include your name, email address, phone number, and if necessary, credit card information.",
                      ],
                    }),
                    i.jsx(rn, { children: "2. Use of Information" }),
                    i.jsxs(mt, {
                      children: [
                        "Any of the information we collect from you may be used in one of the following ways:",
                        i.jsx("br", {}),
                        "*To personalize your experience",
                        i.jsx("br", {}),
                        "*To improve our Site",
                        i.jsx("br", {}),
                        "*To improve customer service",
                        i.jsx("br", {}),
                        "*To process transactions",
                        i.jsx("br", {}),
                        "*To send periodic emails",
                        i.jsx("br", {}),
                      ],
                    }),
                    i.jsx(rn, { children: "3. Protection of Information" }),
                    i.jsx(mt, {
                      children:
                        "We implement a variety of security measures to maintain the safety of your personal information when you place an order or enter, submit, or access your personal information.",
                    }),
                    i.jsx(rn, { children: "4. Cookies" }),
                    i.jsx(mt, {
                      children:
                        'Our Site may use "cookies" to enhance user experience. Your web browser places cookies on your hard drive for record-keeping purposes and sometimes to track information about them. You may choose to set your web browser to refuse cookies or to alert you when cookies are being sent. If you do so, note that some parts of the Site may not function properly.',
                    }),
                    i.jsx(rn, {
                      children: "5. Disclosure of Information to Third Parties",
                    }),
                    i.jsx(mt, {
                      children:
                        "We do not sell, trade, or otherwise transfer to outside parties your personally identifiable information unless we provide you with advance notice. This does not include website hosting partners and other parties who assist us in operating our website, conducting our business, or serving our users, so long as those parties agree to keep this information confidential.",
                    }),
                    i.jsx(rn, { children: "6. Third-Party Links" }),
                    i.jsx(mt, {
                      children:
                        "Occasionally, at our discretion, we may include or offer third-party products or services on our website. These third-party sites have separate and independent privacy policies. We, therefore, have no responsibility or liability for the content and activities of these linked sites.",
                    }),
                    i.jsx(rn, { children: "7. Changes to our Privacy Policy" }),
                    i.jsx(mt, {
                      children:
                        "If we decide to change our privacy policy, we will update the Privacy Policy modification date above.",
                    }),
                    i.jsx(rn, { children: "7. Changes to our Privacy Policy" }),
                    i.jsx(mt, {
                      children:
                        "If we decide to change our privacy policy, we will update the Privacy Policy modification date above.",
                    }),
                    i.jsx(rn, { children: "8. Your Consent" }),
                    i.jsx(mt, {
                      children:
                        "By using our Site, you consent to our website's privacy policy.",
                    }),
                    i.jsx(rn, { children: "9. Contacting Us" }),
                    i.jsx(mt, {
                      children:
                        "If there are any questions regarding this privacy policy, you may contact us directly.",
                    }),
                  ],
                }),
                i.jsx("div", {
                  className: "flex justify-center",
                  children: i.jsxs(kk, {
                    children: [
                      i.jsx(Ck, {
                        to: "/",
                        children: i.jsx(Sk, { children: "Back" }),
                      }),
                      i.jsx(Ek, {}),
                    ],
                  }),
                }),
              ],
            }),
            i.jsx(vk, {}),
          ],
        }),
      }),
      i.jsx(be, {}),
      i.jsx(je, {}),
    ],
  });
}
const Ik = Tn([
    "0%{background:#1930c7;}50%{background:#7ff0ac;}100%{background:#1930c7;}",
  ]),
  zk = w.div.withConfig({ displayName: "ArticlePage" })([
    'display:flex;flex-direction:column;justify-content:center;align-items:left;background-color:#1930c7;background-image:url("/stars.png");',
  ]),
  Lk = w.div.withConfig({ displayName: "MainArticle" })([
    "display:flex;flex-direction:column;justify-content:center;align-items:center;",
  ]),
  Mk = w.div.withConfig({ displayName: "Article" })([
    'width:100%;height:100%;min-height:750px;max-width:1920px;display:flex;flex-direction:column;align-items:center;justify-content:center;margin-left:auto;margin-right:auto;background-image:url("/unusedpng/bg-planets/6.png");background-repeat:no-repeat;background-size:auto;background-position-y:3%;@media (max-width:768px){background-position-y:0%;}',
  ]),
  Dk = w.div.withConfig({ displayName: "BoxShadow" })([
    'height:20px;background-position:-3px;background-image:url("/d1.png");',
  ]),
  Ok = w.div.withConfig({ displayName: "DialogBox" })([
    "margin-top:130px;margin-bottom:100px;display:flex;flex-direction:column;width:90%;max-width:850px;height:auto;background-color:#7ff0ac;border-radius:1px;@media (max-width:768px){margin-top:100px;width:95%;}",
  ]),
  Bk = w.p.withConfig({ displayName: "ArticleTitle" })([
    'width:100%;flex-direction:column;font-family:"Retron2000";font-size:30px;color:#1930c7;margin-bottom:10px;text-align:left;@media (max-width:768px){font-size:24px;}',
  ]),
  on = w.p.withConfig({ displayName: "ArticleSectionTitle" })([
    'width:100%;flex-direction:column;font-family:"Retron2000";font-size:21px;color:#7ff0ac;padding-left:6px;padding-bottom:3px;background-color:#1930c7;margin-bottom:8px;text-align:left;@media (max-width:768px){font-size:20px;}',
  ]),
  $k = w.div.withConfig({ displayName: "DialogContent" })([
    "display:flex;flex-direction:column;justify-content:center;align-items:left;width:100%;height:100%;padding:20px 30px 32px 30px;",
  ]),
  Xe = w.p.withConfig({ displayName: "DialogText" })([
    'width:100%;flex-direction:column;font-family:"AthensClassic";font-size:21px;color:#1930c7;margin-bottom:20px;text-align:left;@media (max-width:768px){font-size:20px;}',
  ]),
  _k = w.div.withConfig({ displayName: "DialogButton" })([
    "position:relative;display:inline-block;margin-top:5px;",
  ]),
  Fk = w.button.withConfig({ displayName: "CustomButton" })(
    [
      'background-color:#1930c7;padding:7px 20px 9px 20px;border:none;border-radius:0px;font-size:18px;min-width:100px;cursor:pointer;position:relative;z-index:1;font-family:"Retron2000";color:#7ff0ac;&:hover{text-decoration:underline;animation:',
      " 0.35s cubic-bezier(1,0,0,1) infinite;}user-select:none;",
    ],
    Ik
  ),
  Vk = w(dn).withConfig({ displayName: "CustomButtonLink" })([
    "text-decoration:none;",
  ]),
  Wk = w.div.withConfig({ displayName: "ButtonShadow" })([
    'position:absolute;top:5px;left:5px;width:100px;height:100%;z-index:0;background-image:url("/d1.png");',
  ]),
  Uk = w.div.withConfig({ displayName: "HorizontalLine" })([
    "width:100%;height:2px;background-color:#1930c7;margin:20px 0;",
  ]),
  Hk = w.div.withConfig({ displayName: "InfoSection" })([
    "display:flex;justify-content:center;align-items:center;",
  ]),
  Gk = w.img.withConfig({ displayName: "AuthorPFP" })([
    "width:40px;height:40px;margin-right:15px;object-fit:cover;object-position:center;@media (max-width:768px){width:36px;height:36px;}",
  ]),
  qk = w.p.withConfig({ displayName: "ArticleInfo" })([
    'width:100%;flex-direction:column;font-family:"Retron2000";font-size:16px;color:#1930c7;text-align:left;',
  ]);
function Xk() {
  const e = { fontFamily: "AthensClassic", fontSize: "20px", color: "#1930c7" };
  return i.jsxs(zk, {
    children: [
      i.jsx(we, {}),
      i.jsx(Mk, {
        children: i.jsxs(Ok, {
          children: [
            i.jsxs("div", {
              className: "title-bar",
              children: [
                i.jsx("button", { "aria-label": "Close", className: "close" }),
                i.jsx("h1", { className: "title", style: e }),
                i.jsx("button", {
                  "aria-label": "Resize",
                  className: "resize",
                }),
              ],
            }),
            i.jsxs($k, {
              children: [
                i.jsx(Bk, { children: "Terms of Service" }),
                i.jsxs(Hk, {
                  children: [
                    i.jsx(Gk, {
                      src: "/blog/author-pfp/semanticteam.png",
                      alt: "Posting Image",
                    }),
                    " ",
                    i.jsxs(qk, {
                      children: [
                        "By Semantic Team ",
                        i.jsx("br", {}),
                        "Sep 11th 2023",
                      ],
                    }),
                  ],
                }),
                i.jsx(Uk, {}),
                " ",
                i.jsxs(Lk, {
                  children: [
                    i.jsxs(Xe, {
                      children: [
                        'Welcome to SemanticLayer.io (“Site”, "Service", "we", "us", or "our"). The following terms and conditions (collectively, these "Terms of Service") apply to your use of SemanticLayer.io, including any content, functionality, and services offered on or via SemanticLayer.io.',
                        i.jsx("br", {}),
                        "Please read the Terms of Service carefully before you start using SemanticLayer.io, because by using the Website you accept and agree to be bound and abide by these Terms of Service.",
                      ],
                    }),
                    i.jsx(on, { children: "1. Binding Agreement" }),
                    i.jsx(Xe, {
                      children:
                        "These Terms of Service are a binding agreement between you and Semantic AI Labs. By using the Internet site located at SemanticLayer.io (the “Site”) or any services provided in connection with the Site (the “Service”), you agree to abide by these Terms of Service, as they may be amended by Semantic AI Labs from time to time.",
                    }),
                    i.jsx(on, { children: "2. Privacy Policy" }),
                    i.jsx(Xe, {
                      children:
                        "Semantic AI Labs respects your privacy and permits you to control the treatment of your personal information. A complete statement of our current privacy policy can be found by clicking Privacy Policy in the sitemap section. Our privacy policy is expressly incorporated into this Agreement by this reference.",
                    }),
                    i.jsx(on, {
                      children: "3. Accessing the Site and Account Security",
                    }),
                    i.jsx(Xe, {
                      children:
                        "We reserve the right to withdraw or amend this Site, and any service or material we provide on the Site, in our sole discretion without notice. We will not be liable if for any reason all or any part of the Site is unavailable at any time or for any period.",
                    }),
                    i.jsx(Xe, {
                      children:
                        "To access some of the resources the Site offers, you may be asked to provide certain registration details or other information. It is a condition of your use of the Site that all the information you provide on the Site is correct, current, and complete.",
                    }),
                    i.jsx(on, { children: "4. Intellectual Property Rights" }),
                    i.jsx(Xe, {
                      children:
                        "The content on the Site, including without limitation, the text, software, scripts, graphics, photos, sounds, music, videos, and interactive features and the trademarks, service marks, and logos contained therein, are owned by or licensed to [Your Company Name], subject to copyright and other intellectual property rights under national and international laws and conventions.",
                    }),
                    i.jsx(on, { children: "5. User Conduct" }),
                    i.jsxs(Xe, {
                      children: [
                        "Users agree not to use the Site to:",
                        i.jsx("br", {}),
                        "*Post content or initiate communications which are unlawful, libelous, abusive, obscene, discriminatory, or otherwise objectionable.",
                        i.jsx("br", {}),
                        "*Use the Site for any illegal purpose, including but not limited to conspiring to violate laws.",
                        i.jsx("br", {}),
                        "*Falsify or delete any author attributions, legal or other proper notices or proprietary designations or labels of the origin or source of software or other material.",
                      ],
                    }),
                    i.jsx(on, { children: "6. User Contributions" }),
                    i.jsx(Xe, {
                      children:
                        'The Site may contain message boards, chat rooms, personal web pages or profiles, forums, bulletin boards, and other interactive features (collectively, "Interactive Services") that allow users to post, submit, publish, display, or transmit to other users or other persons content or materials (collectively, "User Contributions") on or through the Site.',
                    }),
                    i.jsx(Xe, {
                      children:
                        "Any User Contribution you post to the site will be considered non-confidential and non-proprietary. By providing any User Contribution on the Site, you grant us and our affiliates and service providers, and each of their and our respective licensees, successors, and assigns the right to use, reproduce, modify, perform, display, distribute, and otherwise disclose to third parties any such material.",
                    }),
                    i.jsx(on, { children: "7. Changes to our Privacy Policy" }),
                    i.jsx(Xe, {
                      children:
                        "If we decide to change our privacy policy, we will update the Privacy Policy modification date above.",
                    }),
                    i.jsx(on, { children: "7. Changes to Terms of Service" }),
                    i.jsx(Xe, {
                      children:
                        "We may revise and update these Terms of Service from time to time in our sole discretion. All changes are effective immediately when we post them.",
                    }),
                    i.jsx(on, { children: "8. Governing Law" }),
                    i.jsx(Xe, {
                      children:
                        "All matters relating to the Site and these Terms of Service, and any dispute or claim arising therefrom or related thereto, shall be governed by and construed in accordance with the internal laws of Cayman Islands without giving effect to any choice or conflict of law provision or rule.",
                    }),
                    i.jsx(on, { children: "9. Contacting Us" }),
                    i.jsx(Xe, {
                      children:
                        "If there are any questions regarding this terms of service, you may contact us directly.",
                    }),
                  ],
                }),
                i.jsx("div", {
                  className: "flex justify-center",
                  children: i.jsxs(_k, {
                    children: [
                      i.jsx(Vk, {
                        to: "/",
                        children: i.jsx(Fk, { children: "Back" }),
                      }),
                      i.jsx(Wk, {}),
                    ],
                  }),
                }),
              ],
            }),
            i.jsx(Dk, {}),
          ],
        }),
      }),
      i.jsx(be, {}),
      i.jsx(je, {}),
    ],
  });
}
const hg = Tn([
    "0%{background:#1930c7;}50%{background:#7ff0ac;}100%{background:#1930c7;}",
  ]),
  Bt = w.div.withConfig({ displayName: "ArticlePage" })([
    'display:flex;flex-direction:column;justify-content:center;align-items:left;background-color:#1930c7;background-image:url("/stars.png");',
  ]),
  $t = w.div.withConfig({ displayName: "MainArticle" })([
    "display:flex;flex-direction:column;justify-content:center;align-items:center;",
  ]),
  _t = w.div.withConfig({ displayName: "Article" })([
    'width:100%;height:100%;min-height:750px;max-width:1920px;display:flex;flex-direction:column;align-items:center;justify-content:center;margin-left:auto;margin-right:auto;background-image:url("/unusedpng/bg-planets/6.png");background-repeat:no-repeat;background-size:auto;background-position-y:3%;@media (max-width:768px){background-position-y:0%;}',
  ]),
  Ft = w.div.withConfig({ displayName: "BoxShadow" })([
    'height:20px;background-position:-3px;background-image:url("/d1.png");',
  ]),
  Vt = w.div.withConfig({ displayName: "DialogBox" })([
    "margin-top:130px;display:flex;flex-direction:column;width:90%;max-width:850px;height:auto;background-color:#7ff0ac;border-radius:1px;@media (max-width:768px){margin-top:100px;width:95%;}",
  ]),
  Wt = w.p.withConfig({ displayName: "ArticleTitle" })([
    'width:100%;flex-direction:column;font-family:"Retron2000";font-size:30px;color:#1930c7;margin-bottom:10px;text-align:left;@media (max-width:768px){font-size:24px;}',
  ]),
  D = w.p.withConfig({ displayName: "ArticleSectionTitle" })([
    'width:100%;flex-direction:column;font-family:"Retron2000";font-size:21px;color:#7ff0ac;padding-left:6px;padding-bottom:3px;background-color:#1930c7;margin-bottom:8px;text-align:left;@media (max-width:768px){font-size:20px;}',
  ]),
  Ut = w.div.withConfig({ displayName: "DialogContent" })([
    "display:flex;flex-direction:column;justify-content:center;align-items:left;width:100%;height:100%;padding:20px 30px 32px 30px;",
  ]),
  v = w.p.withConfig({ displayName: "DialogText" })([
    'width:100%;flex-direction:column;font-family:"AthensClassic";font-size:21px;color:#1930c7;margin-bottom:20px;text-align:left;@media (max-width:768px){font-size:20px;}',
  ]),
  et = w.div.withConfig({ displayName: "DialogButton" })([
    "position:relative;display:inline-block;margin-top:5px;",
  ]),
  tt = w.button.withConfig({ displayName: "CustomButton" })(
    [
      'background-color:#1930c7;padding:7px 20px 9px 20px;border:none;border-radius:0px;font-size:18px;min-width:100px;cursor:pointer;position:relative;z-index:1;font-family:"Retron2000";color:#7ff0ac;&:hover{text-decoration:underline;animation:',
      " 0.35s cubic-bezier(1,0,0,1) infinite;}user-select:none;",
    ],
    hg
  ),
  Ht = w(dn).withConfig({ displayName: "CustomButtonLink" })([
    "text-decoration:none;",
  ]),
  pg = w.a.withConfig({ displayName: "CustomButtonLinkEXT" })([
    "text-decoration:none;",
  ]),
  Gt = w.div.withConfig({ displayName: "ButtonShadow" })([
    'position:absolute;top:5px;left:5px;width:100px;height:100%;z-index:0;background-image:url("/d1.png");',
  ]),
  fg = w.div.withConfig({ displayName: "ButtonShadowB" })([
    'position:absolute;top:5px;left:5px;width:100%;height:100%;z-index:0;background-image:url("/d1.png");',
  ]),
  U = w.img.withConfig({ displayName: "PostingImage" })([
    "width:auto;height:auto;margin-top:12px;margin-bottom:12px;object-fit:cover;object-position:center;border:2px solid #1930c7;padding:2px;",
  ]),
  qt = w.div.withConfig({ displayName: "HorizontalLine" })([
    "width:100%;height:2px;background-color:#1930c7;margin:20px 0;",
  ]),
  Xt = w.div.withConfig({ displayName: "Recommendation" })([
    "width:80%;height:100%;min-height:750px;max-width:1920px;display:flex;flex-direction:column;align-items:left;justify-content:top;margin-bottom:100px;@media (max-width:768px){width:95%;}",
  ]),
  Qt = w.p.withConfig({ displayName: "RecommendationTitle" })([
    'font-family:"Retron2000";font-size:58px;color:#7ff0ac;margin-top:50px;margin-bottom:50px;text-shadow:-1px -1px 0 #1930c7,1px -1px 0 #1930c7,-1px 1px 0 #1930c7,1px 1px 0 #1930c7;@media (max-width:768px){font-size:38px;width:100%;}',
  ]),
  Yt = w.div.withConfig({ displayName: "ArticleGrid" })([
    "display:grid;grid-template-columns:repeat(3,1fr);grid-gap:20px;align-items:stretch;justify-content:center;width:auto;@media (max-width:1480px){grid-template-columns:repeat(2,1fr);}@media (max-width:870px){grid-template-columns:repeat(1,1fr);}",
  ]),
  Kt = w.div.withConfig({ displayName: "InfoSection" })([
    "display:flex;justify-content:center;align-items:center;",
  ]),
  Jt = w.img.withConfig({ displayName: "AuthorPFP" })([
    "width:40px;height:40px;margin-right:15px;object-fit:cover;object-position:center;@media (max-width:768px){width:36px;height:36px;}",
  ]),
  Zt = w.span.withConfig({ displayName: "ArticleDate" })([""]),
  en = w.a.withConfig({ displayName: "AuthorName" })(
    [
      "color:#1930c7;text-decoration:underline;&:hover{color:#7ff0ac;animation:",
      " 0.35s cubic-bezier(1,0,0,1) infinite;}",
    ],
    hg
  ),
  tn = w.p.withConfig({ displayName: "ArticleInfo" })([
    'width:100%;flex-direction:column;font-family:"Retron2000";font-size:16px;color:#1930c7;text-align:left;',
  ]),
  b = w.span.withConfig({ displayName: "TextHighlight" })(
    ["", "{}text-decoration:underline double;"],
    v
  );
function Qk() {
  const e = { fontFamily: "AthensClassic", fontSize: "20px", color: "#1930c7" };
  return i.jsxs(Bt, {
    children: [
      i.jsx(we, {}),
      i.jsxs(_t, {
        children: [
          i.jsxs(Vt, {
            children: [
              i.jsxs("div", {
                className: "title-bar",
                children: [
                  i.jsx("button", {
                    "aria-label": "Close",
                    className: "close",
                  }),
                  i.jsx("h1", { className: "title", style: e }),
                  i.jsx("button", {
                    "aria-label": "Resize",
                    className: "resize",
                  }),
                ],
              }),
              i.jsxs(Ut, {
                children: [
                  i.jsx(Wt, { children: "TX Life Cycle Thru. Lens of MEV" }),
                  i.jsxs(Kt, {
                    children: [
                      i.jsx(Jt, {
                        src: "/blog/author-pfp/semanticteam.png",
                        alt: "Posting Image",
                      }),
                      " ",
                      i.jsxs(tn, {
                        children: [
                          " ",
                          i.jsx(en, {
                            href: "https://www.x.com/semanticlayer",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            children: "By Semantic Team",
                          }),
                          i.jsxs(Zt, {
                            children: [i.jsx("br", {}), "Nov 19th 1987"],
                          }),
                        ],
                      }),
                    ],
                  }),
                  i.jsx(qt, {}),
                  " ",
                  i.jsxs($t, {
                    children: [
                      i.jsx(U, {
                        src: "/blog/articles/A1/2.gif",
                        alt: "Posting Image",
                      }),
                      " ",
                      i.jsx(D, { children: "Introduction" }),
                      i.jsxs(v, {
                        children: [
                          "Semantic AI collects and aggregates metadata, allowing every layer of the Web3 stack to be a part of incentive coordination. Metadata is generated as the transaction goes through each layer. Here in this article, we explain the life cycle of a transaction and the role of each layer in this life cycle, through the lens of ",
                          i.jsx(b, { children: "MEV" }),
                          ", which is a form of incentive coordination already happening in the Ethereum and EVM-like blockspace.",
                        ],
                      }),
                      i.jsx(D, { children: "MEV" }),
                      i.jsxs(v, {
                        children: [
                          "Originally coined in the Proof-of-Work phase of Ethereum, the term",
                          " ",
                          i.jsx(b, {
                            children: "MEV (Maximal Extractable Value)",
                          }),
                          " ",
                          "referred to the control miners had over selecting transactions and blocks for the blockchain. With Ethereum's transition to",
                          " ",
                          i.jsx(b, { children: "Proof-of-Stake (PoS)" }),
                          ", this control shifted from miners to validators, yet the objective to profit by manipulating transactions persisted.",
                        ],
                      }),
                      i.jsxs(v, {
                        children: [
                          "MEV goes beyond just theory; it's an active, ongoing process within blockchain systems, particularly evident in transaction frontrunning on decentralized exchanges. This practice significantly affects the user experience. Investigations reveal that since 2020, an excess of",
                          " ",
                          i.jsx(b, { children: "$908.3 million in MEV" }),
                          " has been extracted, though accurately measuring the total is complex due to the hidden nature of many extraction methods aimed at preserving competitive edges.",
                        ],
                      }),
                      i.jsx(v, {
                        children:
                          "MEV arises when those who produce blocks in a blockchain, like miners and validators, reorder, add, or omit transactions within a block to extract value, often compromising user interests. Essentially, these block producers have the capability to dictate the sequence of transaction processing on the blockchain, leveraging this ability for their benefit.",
                      }),
                      i.jsxs(v, {
                        children: [
                          "The primary entities involved in MEV include",
                          " ",
                          i.jsx(b, {
                            children:
                              "wallets, searchers, validators, mempools, and relays",
                          }),
                          ".",
                        ],
                      }),
                      i.jsxs(D, {
                        children: [
                          "The life cycle of a transaction (Front-end-",
                          ">",
                          "Wallet-",
                          ">",
                          "RPC)",
                        ],
                      }),
                      i.jsx(U, {
                        src: "/blog/articles/A1/1.png",
                        alt: "Posting Image",
                      }),
                      " ",
                      i.jsx(v, {
                        children:
                          "Credit: The MEV Supply Chain: a peek into the Future of this Industry by Thegostep and Flashbots",
                      }),
                      i.jsx(v, {
                        children:
                          "When a user initiates a transaction, it starts a complex journey, passing through the hands of various participants as depicted above.",
                      }),
                      i.jsxs(v, {
                        children: [
                          "Consider a user who wants to exchange",
                          " ",
                          i.jsx(b, { children: "10 ETH for USDC" }),
                          " on",
                          " ",
                          i.jsx(b, { children: "Uniswap" }),
                          ". The process begins with the wallet creating the transaction and the user signing the transaction. This signed transaction is subsequently dispatched to the ",
                          i.jsx(b, { children: "mempool" }),
                          " associated with the wallet’s ",
                          i.jsx(b, { children: "RPC" }),
                          ".",
                        ],
                      }),
                      i.jsxs(v, {
                        children: [
                          i.jsx(b, { children: "'Flashbots Protect'" }),
                          " is an example of an ",
                          i.jsx(b, { children: "RPC provider" }),
                          ". This provider grants access to a",
                          " ",
                          i.jsx(b, { children: "private mempool" }),
                          " for select searchers who are committed to avoiding harmful MEV practices like front-running.",
                        ],
                      }),
                      i.jsxs(v, {
                        children: [
                          "Additionally, wallets may be linked to",
                          " ",
                          i.jsx(b, { children: "public RPC providers" }),
                          " as well, which forward the transaction to a general mempool. An example is ",
                          i.jsx(b, { children: "Metamask" }),
                          ", which typically uses",
                          " ",
                          i.jsx(b, { children: "Infura" }),
                          " as its default RPC, directing transactions to a public mempool.",
                        ],
                      }),
                      i.jsxs(D, {
                        children: [
                          "The life cycle of a transaction (RPC-",
                          ">",
                          "Searcher-",
                          ">",
                          "Builder)",
                        ],
                      }),
                      i.jsxs(v, {
                        children: [
                          "The ",
                          i.jsx(b, { children: "searcher" }),
                          " utilizes specialized algorithms to identify lucrative",
                          " ",
                          i.jsx(b, { children: "MEV opportunities" }),
                          ", such as",
                          " ",
                          i.jsx(b, { children: "cross-DEX arbitrage" }),
                          ". They compile a bundle of transactions, integrating the original transaction that presents MEV opportunities with those executed by the searchers to capitalize on these opportunities.",
                        ],
                      }),
                      i.jsxs(v, {
                        children: [
                          "Once ready, the transaction bundle is sent to the",
                          " ",
                          i.jsx(b, { children: "builders" }),
                          ". Builders often receive various bundles from multiple searchers. Due to the possibility of these bundles being incompatible with each other, builders apply their algorithm to determine and assemble the most profitable ones, prioritizing those that offer the highest fees in exclusive bundles.",
                        ],
                      }),
                      i.jsxs(v, {
                        children: [
                          "These selected bundles, along with other pending transactions in the ",
                          i.jsx(b, { children: "mempool" }),
                          ", are then organized into a block. This block is now primed and ready for the",
                          " ",
                          i.jsx(b, { children: "mining or proposing process" }),
                          ".",
                        ],
                      }),
                      i.jsxs(D, {
                        children: [
                          "The life cycle of a transaction (Builder-",
                          ">",
                          "Relay-",
                          ">",
                          "Validator)",
                        ],
                      }),
                      i.jsxs(v, {
                        children: [
                          "Subsequently, the block offering the highest profitability is dispatched to ",
                          i.jsx(b, { children: "validators" }),
                          " for adding to the blockchain. In the realm of MEV, it is standard practice to route these blocks first through",
                          " ",
                          i.jsx(b, { children: "relays" }),
                          ", an integral component of the ",
                          i.jsx(b, { children: "MEV-boost framework" }),
                          ", serving as aggregators of these blocks.",
                        ],
                      }),
                      i.jsxs(v, {
                        children: [
                          "Each relay connects with several block builders, receiving an assortment of built blocks from them. It is the relay's task to select the block that promises the greatest profitability for the validator and forward it to the connected validators. It's important to note that a single validator may be linked to numerous relays through the",
                          " ",
                          i.jsx(b, { children: "MEV-boost system" }),
                          ".",
                        ],
                      }),
                      i.jsxs(v, {
                        children: [
                          "Additionally, relays implement a",
                          " ",
                          i.jsx(b, { children: "commit-reveal mechanism" }),
                          ", a safeguard against validators stealing the MEV opportunity for themselves. Initially, the relay discloses only the block header to the validator, who signs and returns it to the relay. Following this, the relay provides the validator with the complete block, including the transactions. Should the validator attempt to steal the MEV opportunity by proposing an alternative block, the previously signed header will be sent to the consensus layer, resulting in slashing for the validator due to",
                          " ",
                          i.jsx(b, { children: "double-signing" }),
                          ".",
                        ],
                      }),
                      i.jsx(U, {
                        src: "/blog/articles/A1/3.gif",
                        alt: "Posting Image",
                      }),
                      " ",
                      i.jsx(D, { children: "Conclusion" }),
                      i.jsx(v, {
                        children:
                          "In examining the transaction lifecycle within the MEV context, we uncover a complex web of incentives in the Web3 stack. At Semantic AI, we aim to democratize this playing field, making it possible for all layers to access unified metadata and engage in new forms of incentive coordination.",
                      }),
                      i.jsx(D, { children: "Glossary: Wallet" }),
                      i.jsx(v, {
                        children:
                          "A wallet, existing as either a digital or physical form, functions to securely store private keys. These keys are essential for accessing and managing digital assets, including cryptocurrencies and NFTs.",
                      }),
                      i.jsx(D, { children: "Glossary: Searcher" }),
                      i.jsx(v, {
                        children:
                          "Searchers refer to those individuals who inspect the mempool and use specialized algorithms to detect and extract MEV opportunities, creating transactions that capitalize on these opportunities, such as by engaging in front-running.",
                      }),
                      i.jsx(D, { children: "Glossary: Validator" }),
                      i.jsx(v, {
                        children:
                          "Validators are tasked with the storage of blockchain data, processing of transactions, and proposing new blocks to the blockchain. Validators are crucial for maintaining the network’s security and consistency. For example, validators on Ethereum typically stake 32 ETH and receive fees and token inflation as part of their incentive structure.",
                      }),
                      i.jsx(D, { children: "Glossary: Mempool" }),
                      i.jsx(v, {
                        children:
                          "Mempools are found within nodes, serving as repositories for transactions awaiting being added to blockspace. They are of two types: public mempools, accessible to all, and private mempools, limited to authorized entities. Within mempool, transactions are typically prioritized based on fees, with higher fees increasing the chances of earlier blockspace entry. Nevertheless, the order of transactions included in an upcoming block is ultimately decided by the block builder.",
                      }),
                      i.jsx(D, { children: "Glossary: Relay" }),
                      i.jsx(v, {
                        children:
                          "Relays serve as middlemen between validators and block builders in the blockchain system. They perform a block escrow function, ensuring that validators do not steal MEV opportunities. Currently, relays operate centrally and possess the authority to filter transactions.",
                      }),
                    ],
                  }),
                  i.jsx("div", {
                    className: "flex justify-center",
                    children: i.jsxs(et, {
                      children: [
                        i.jsx(Ht, {
                          to: "/Blog",
                          children: i.jsx(tt, { children: "Back" }),
                        }),
                        i.jsx(Gt, {}),
                      ],
                    }),
                  }),
                ],
              }),
              i.jsx(Ft, {}),
            ],
          }),
          i.jsxs(Xt, {
            children: [
              i.jsx(Qt, { children: "You might also be interested ..." }),
              i.jsxs(Yt, {
                children: [i.jsx(Tr, {}), i.jsx(Rn, {}), i.jsx(Mu, {})],
              }),
            ],
          }),
        ],
      }),
      i.jsx(be, {}),
      i.jsx(je, {}),
    ],
  });
}
function Yk() {
  const e = { fontFamily: "AthensClassic", fontSize: "20px", color: "#1930c7" };
  return i.jsxs(Bt, {
    children: [
      i.jsx(we, {}),
      i.jsxs(_t, {
        children: [
          i.jsxs(Vt, {
            children: [
              i.jsxs("div", {
                className: "title-bar",
                children: [
                  i.jsx("button", {
                    "aria-label": "Close",
                    className: "close",
                  }),
                  i.jsx("h1", { className: "title", style: e }),
                  i.jsx("button", {
                    "aria-label": "Resize",
                    className: "resize",
                  }),
                ],
              }),
              i.jsxs(Ut, {
                children: [
                  i.jsx(Wt, {
                    children: "Power Dynamics in the TX Supply Chain, Part1",
                  }),
                  i.jsxs(Kt, {
                    children: [
                      i.jsx(Jt, {
                        src: "/blog/author-pfp/semanticteam.png",
                        alt: "Posting Image",
                      }),
                      " ",
                      i.jsxs(tn, {
                        children: [
                          " ",
                          i.jsx(en, {
                            href: "https://www.x.com/semanticlayer",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            children: "By Semantic Team",
                          }),
                          i.jsxs(Zt, {
                            children: [i.jsx("br", {}), "Nov 20th 1987"],
                          }),
                        ],
                      }),
                    ],
                  }),
                  i.jsx(qt, {}),
                  " ",
                  i.jsxs($t, {
                    children: [
                      i.jsx(U, {
                        src: "/blog/articles/A2/1.gif",
                        alt: "Posting Image",
                      }),
                      " ",
                      i.jsx(D, { children: "Introduction" }),
                      i.jsxs(v, {
                        children: [
                          "In the previous TX supply chain article, we explained the roles of each layer in a TX’s life cycle. This article explores the",
                          " ",
                          i.jsx(b, { children: "power dynamics" }),
                          " and",
                          " ",
                          i.jsx(b, {
                            children: "potential for value extraction",
                          }),
                          " at each layer. This understanding aids in designing better",
                          " ",
                          i.jsx(b, { children: "incentive coordination" }),
                          " across layers.",
                        ],
                      }),
                      i.jsx(D, { children: "Wallet" }),
                      i.jsxs(v, {
                        children: [
                          "The ",
                          i.jsx(b, { children: "wallet" }),
                          " is where everything starts in the transaction journey. When users send transactions, wallets are the first to touch them. These transactions might include potential",
                          " ",
                          i.jsx(b, { children: "MEV opportunities" }),
                          ", making them extremely valuable.",
                        ],
                      }),
                      i.jsxs(v, {
                        children: [
                          "Wallets possess significant",
                          " ",
                          i.jsx(b, { children: "negotiating power" }),
                          " in the supply chain due to their",
                          " ",
                          i.jsx(b, { children: "upstream position" }),
                          " in transaction flow. They've got the advantage because they are situated upstream of the transaction flow and decide where transactions go, influencing who gets their hands on the",
                          " ",
                          i.jsx(b, {
                            children: "profitable transaction order flow",
                          }),
                          ". This concept isn't new; it already happens in the",
                          " ",
                          i.jsx(b, { children: "traditional finance" }),
                          " space. For example, Robinhood offers free trading and makes money by selling this order flow.",
                        ],
                      }),
                      i.jsxs(v, {
                        children: [
                          "However, the worth of these order flows isn't the same in traditional finance (tradfi) and",
                          " ",
                          i.jsx(b, {
                            children: "decentralized finance (DeFi)",
                          }),
                          ". In tradfi, the retail orders are valuable because the average Joe doesn't usually have market info, making their trades less risky for market makers to fill. But in DeFi, the opportunity is mostly in the form of the",
                          " ",
                          i.jsx(b, { children: "MEV opportunities" }),
                          ", like",
                          " ",
                          i.jsx(b, { children: "front-running" }),
                          " and",
                          " ",
                          i.jsx(b, { children: "back-running" }),
                          ".",
                        ],
                      }),
                      i.jsxs(v, {
                        children: [
                          "When it comes to attracting new users, wallets are in a constant battle. ",
                          i.jsx(b, { children: "Metamask" }),
                          " is currently the market-dominating wallet, making it tough for new wallets to break through. But the game is changing. More and more",
                          " ",
                          i.jsx(b, { children: "DeFi" }),
                          " and",
                          " ",
                          i.jsx(b, { children: "Web3 platforms" }),
                          ", like Uniswap and StepN, are launching their own wallets. They already have a loyal user base, making it a bit easier to get these users to try their wallets.",
                        ],
                      }),
                      i.jsxs(v, {
                        children: [
                          "To wrap it up, wallets are in the",
                          " ",
                          i.jsx(b, {
                            children: "upper stream in the MEV supply chain",
                          }),
                          ", holding the most power in negotiations. It's all about",
                          " ",
                          i.jsx(b, { children: "user acquisition" }),
                          " for the wallets. Incumbents like Metamask have a",
                          " ",
                          i.jsx(b, { children: "first-mover advantage" }),
                          " because of their well-known name and countless",
                          " ",
                          i.jsx(b, { children: "Web3 integrations" }),
                          ". But the new entrants, coming from successful",
                          " ",
                          i.jsx(b, { children: "DeFi/Gamefi products" }),
                          ", are using their existing followers to carve out their own space in the wallet world.",
                        ],
                      }),
                      i.jsx(D, {
                        children: i.jsx(b, {
                          children: "RPC provider/Node operator",
                        }),
                      }),
                      i.jsxs(v, {
                        children: [
                          "In our previous discussion, the role of the",
                          " ",
                          i.jsx(b, { children: "node operator" }),
                          " wasn't highlighted. It's crucial to know that the node operator is the one providing the ",
                          i.jsx(b, { children: "RPC connection" }),
                          " to wallets and users, facilitating the transfer of transactions to validators.",
                        ],
                      }),
                      i.jsxs(v, {
                        children: [
                          "Transactions from users are temporarily stored in the",
                          " ",
                          i.jsx(b, { children: "RPC provider's mempool" }),
                          ", which might be either public (open to all nodes and validators) or private (restricted to certain searchers). The RPC provider is the second entity to interact with user transactions. For example, Metamask typically uses",
                          " ",
                          i.jsx(b, { children: "Infura" }),
                          " as its default RPC provider.",
                        ],
                      }),
                      i.jsxs(v, {
                        children: [
                          "However, this doesn't mean RPC Providers are solely dependent on wallets for transaction flow. Wallets like",
                          " ",
                          i.jsx(b, { children: "Metamask" }),
                          " allow users the flexibility to choose their RPC provider, enabling these RPC providers to directly appeal to retail users and persuade them to use their services.",
                        ],
                      }),
                      i.jsxs(v, {
                        children: [
                          "Many RPC providers now attract retail users by offering",
                          " ",
                          i.jsx(b, {
                            children: "protection against front-running",
                          }),
                          ". However, it's hard for these users to compare the effectiveness of different RPC providers. Therefore, it's likely that RPC providers will need to offer additional features beyond",
                          " ",
                          i.jsx(b, { children: "MEV protection" }),
                          " to stand out.",
                        ],
                      }),
                      i.jsxs(v, {
                        children: [
                          "In terms of influence, RPC Providers have a certain degree of power over ",
                          i.jsx(b, { children: "searchers" }),
                          ", mainly because they have access to",
                          " ",
                          i.jsx(b, { children: "private transactions" }),
                          " that aren't available in the public mempool. This access is typically granted only under certain conditions, like compliance with",
                          " ",
                          i.jsx(b, { children: "anti-front-running" }),
                          " rules.",
                        ],
                      }),
                      i.jsxs(v, {
                        children: [
                          "This controlled access also creates an opportunity for RPC Providers to charge searchers for the privilege of accessing this ",
                          i.jsx(b, { children: "exclusive transaction flow" }),
                          ". Alternatively, they might choose to deploy their own",
                          " ",
                          i.jsx(b, { children: "searcher strategies" }),
                          ".",
                        ],
                      }),
                      i.jsxs(v, {
                        children: [
                          "In conclusion, the ",
                          i.jsx(b, { children: "RPC provider" }),
                          " ",
                          "is a key player in the",
                          " ",
                          i.jsx(b, { children: "MEV supply chain" }),
                          ", positioned right after wallets. They have a certain amount of influence over downstream searchers and are in charge of enforcing rules around ",
                          i.jsx(b, { children: "private transactions" }),
                          ". RPC providers are in constant competition to attract transaction flows, either by becoming the default provider in wallets or by directly marketing to retail users. Controlling",
                          " ",
                          i.jsx(b, { children: "private mempools" }),
                          ", RPC providers can extract MEV or demand payment from searchers for access to this data. This positions them to potentially execute their own",
                          " ",
                          i.jsx(b, { children: "searcher strategies" }),
                          ".",
                        ],
                      }),
                      i.jsx(D, {
                        children: i.jsx(b, { children: "Searcher" }),
                      }),
                      i.jsxs(v, {
                        children: [
                          "Searchers are the ones who dive into the world of transactions, looking for those",
                          " ",
                          i.jsx(b, { children: "MEV opportunities" }),
                          " hidden in both public and private mempools that they can access. They create transaction bundles designed to extract these MEV opportunities, which can range from the more aggressive tactics like",
                          " ",
                          i.jsx(b, { children: "sandwiching" }),
                          " to the more benign ones, like ",
                          i.jsx(b, { children: "cross-DEX arbitrage" }),
                          ". It's important to note that access to",
                          " ",
                          i.jsx(b, { children: "private mempools" }),
                          " is selective and some of these pools have strict rules against malicious MEV strategies.",
                        ],
                      }),
                      i.jsx(v, {
                        children:
                          "When it comes to competition, searchers face challenges on two fronts:",
                      }),
                      i.jsxs(v, {
                        children: [
                          "Getting access to",
                          " ",
                          i.jsx(b, { children: "transaction flows" }),
                          ". A searcher with access to a broader range of private mempools has a larger universe to find MEV opportunities, potentially leading to higher earnings per block compared to those with limited access.",
                        ],
                      }),
                      i.jsxs(v, {
                        children: [
                          "Creating a",
                          " ",
                          i.jsx(b, { children: "competitive MEV strategy" }),
                          ". Searchers need to quickly identify the most profitable MEV opportunities and create transactions that effectively exploit these opportunities, all within the limited time of a block. This demands an algorithm that’s not just good, but",
                          " ",
                          i.jsx(b, { children: "exceptionally efficient" }),
                          ".",
                        ],
                      }),
                      i.jsxs(v, {
                        children: [
                          "The barriers to entry for accessing transaction flows and developing competitive MEV strategies are markedly different. Access to",
                          " ",
                          i.jsx(b, { children: "exclusive transaction flow" }),
                          " is more difficult. Some mempools are exclusive, accessible only to the RPC provider’s own search teams. On the other hand, developing a search strategy is more accessible for independent developers. Anyone can develop MEV strategies, but the differentiator is the ability to develop highly efficient ones. There is also the option of seeking out less competitive,",
                          " ",
                          i.jsx(b, { children: "niche opportunities" }),
                          " in lesser-known chains or DeFi applications.",
                        ],
                      }),
                      i.jsxs(v, {
                        children: [
                          "Searchers don't usually have any power in the transaction stack. The competition is fierce, with multiple searchers looking for the same MEV opportunities and trying to outbid each other by offering better fees to validators. This intense competition has led many searchers to search for those",
                          " ",
                          i.jsx(b, { children: "niche MEV opportunities" }),
                          ".",
                        ],
                      }),
                      i.jsxs(v, {
                        children: [
                          "Thus, the real edge for a searcher lies in",
                          " ",
                          i.jsx(b, {
                            children: "proprietary transaction flow",
                          }),
                          ". The landscape is tough, and it's likely that most individual searchers will be overshadowed by in-house search teams run by wallets and RPC providers.",
                        ],
                      }),
                      i.jsxs(v, {
                        children: [
                          "In summary, searchers are the",
                          " ",
                          i.jsx(b, { children: "treasure hunters" }),
                          " in public and private mempools, assembling transaction bundles to capture MEV opportunities. Their competitiveness is in the access to",
                          " ",
                          i.jsx(b, { children: "transaction flows" }),
                          " and the efficiency of their strategies. Without much leverage over the downstream builders, the searchers’ differentiator is likely to be their",
                          " ",
                          i.jsx(b, {
                            children:
                              "exclusive access to proprietary transaction flows",
                          }),
                        ],
                      }),
                      i.jsx(U, {
                        src: "/blog/articles/A2/2.gif",
                        alt: "Posting Image",
                      }),
                      " ",
                      i.jsx(D, { children: "Conclusion" }),
                      i.jsxs(v, {
                        children: [
                          "In this article, we have reviewed the",
                          " ",
                          i.jsx(b, { children: "power dynamics" }),
                          " between",
                          " ",
                          i.jsx(b, {
                            children: "wallets, RPCs, and searchers",
                          }),
                          ". It’s clear that entities at the upper levels of the transaction flow hierarchy hold more",
                          " ",
                          i.jsx(b, { children: "negotiating power" }),
                          " over the downstream, as they can direct the transaction flow.",
                        ],
                      }),
                      i.jsxs(v, {
                        children: [
                          "In the next article, we will be reviewing the power dynamics between",
                          " ",
                          i.jsx(b, {
                            children: "block builders, relays, and validators",
                          }),
                          ".",
                        ],
                      }),
                    ],
                  }),
                  i.jsx("div", {
                    className: "flex justify-center",
                    children: i.jsxs(et, {
                      children: [
                        i.jsx(Ht, {
                          to: "/Blog",
                          children: i.jsx(tt, { children: "Back" }),
                        }),
                        i.jsx(Gt, {}),
                      ],
                    }),
                  }),
                ],
              }),
              i.jsx(Ft, {}),
            ],
          }),
          i.jsxs(Xt, {
            children: [
              i.jsx(Qt, { children: "You might also be interested ..." }),
              i.jsxs(Yt, {
                children: [i.jsx(An, {}), i.jsx(Mu, {}), i.jsx(Tr, {})],
              }),
            ],
          }),
        ],
      }),
      i.jsx(be, {}),
      i.jsx(je, {}),
    ],
  });
}
function Kk() {
  const e = { fontFamily: "AthensClassic", fontSize: "20px", color: "#1930c7" };
  return i.jsxs(Bt, {
    children: [
      i.jsx(we, {}),
      i.jsxs(_t, {
        children: [
          i.jsxs(Vt, {
            children: [
              i.jsxs("div", {
                className: "title-bar",
                children: [
                  i.jsx("button", {
                    "aria-label": "Close",
                    className: "close",
                  }),
                  i.jsx("h1", { className: "title", style: e }),
                  i.jsx("button", {
                    "aria-label": "Resize",
                    className: "resize",
                  }),
                ],
              }),
              i.jsxs(Ut, {
                children: [
                  i.jsx(Wt, {
                    children: "Power Dynamics in the TX Supply Chain, Part2",
                  }),
                  i.jsxs(Kt, {
                    children: [
                      i.jsx(Jt, {
                        src: "/blog/author-pfp/semanticteam.png",
                        alt: "Posting Image",
                      }),
                      " ",
                      i.jsxs(tn, {
                        children: [
                          " ",
                          i.jsx(en, {
                            href: "https://www.x.com/semanticlayer",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            children: "By Semantic Team",
                          }),
                          i.jsxs(Zt, {
                            children: [i.jsx("br", {}), "Nov 21st 1987"],
                          }),
                        ],
                      }),
                    ],
                  }),
                  i.jsx(qt, {}),
                  " ",
                  i.jsxs($t, {
                    children: [
                      i.jsx(U, {
                        src: "/blog/articles/A3/1.gif",
                        alt: "Posting Image",
                      }),
                      " ",
                      i.jsx(D, { children: "Introduction" }),
                      i.jsxs(v, {
                        children: [
                          "In the previous article, we explored the",
                          " ",
                          i.jsx(b, { children: "power dynamics" }),
                          " of some layers in the transaction stack, including",
                          " ",
                          i.jsx(b, {
                            children: "wallets, RPCs, and searchers",
                          }),
                          ". In this article, we continue exploring the power dynamics, focusing on other layers within the transaction stack.",
                        ],
                      }),
                      i.jsx(D, { children: "Builder" }),
                      i.jsxs(v, {
                        children: [
                          i.jsx(b, { children: "Builders" }),
                          " are important in a transaction’s life cycle. Their job is to take transaction bundles from searchers, pack as many profitable ones into a block as possible, and then send this block downstream to",
                          " ",
                          i.jsx(b, { children: "relays" }),
                          ". These relays are responsible for passing the block on to",
                          " ",
                          i.jsx(b, { children: "validators" }),
                          ".",
                        ],
                      }),
                      i.jsxs(v, {
                        children: [
                          "Builders play a ",
                          i.jsx(b, { children: "pivotal role" }),
                          " in determining the split of transaction fees between",
                          " ",
                          i.jsx(b, { children: "validators" }),
                          " and themselves. However, builders cannot retain all the fees for themselves. Validators have the option to connect with several builders and will likely choose the builder that offers them the most attractive fee. So, builders who skimp on fees to validators risk their blocks not being selected, and consequently, miss out on compensation.",
                        ],
                      }),
                      i.jsxs(v, {
                        children: [
                          "In practice, the ",
                          i.jsx(b, { children: "relay" }),
                          " is connected to multiple builders and selects the block that’s most profitable for the validator to forward.",
                        ],
                      }),
                      i.jsx(v, {
                        children:
                          "Builders face competition on two key fronts:",
                      }),
                      i.jsxs(v, {
                        children: [
                          "Attracting ",
                          i.jsx(b, { children: "searchers" }),
                          " for their",
                          " ",
                          i.jsx(b, { children: "bundle flow" }),
                          ". Searchers prioritize builders based on their reliability and the probability of their blocks getting included in the chain. Resources like",
                          " ",
                          i.jsx(b, { children: "https://www.mevboost.org/" }),
                          " track the performance of builders in terms of the number of blocks built.",
                        ],
                      }),
                      i.jsxs(v, {
                        children: [
                          i.jsx(b, { children: "Access to block space" }),
                          " from validators. The more a builder is willing to share fees with validators, the higher the chance their block gets mined. This competition happens at the",
                          " ",
                          i.jsx(b, { children: "relay level" }),
                          ", with the relay choosing the block offering the best deal to validators. Although blocks more valuable to validators have higher inclusion chances, they yield lesser profit per block for the builder.",
                        ],
                      }),
                      i.jsxs(v, {
                        children: [
                          "Builders have complete visibility of transactions, giving them the potential to steal",
                          " ",
                          i.jsx(b, { children: "MEV opportunities" }),
                          " or even censor transactions. Therefore, searchers tend to collaborate only with trusted builders.",
                        ],
                      }),
                      i.jsxs(v, {
                        children: [
                          "To sum it up, builders’ main task is to assemble transactions and ",
                          i.jsx(b, { children: "MEV bundles" }),
                          " into blocks, and then send these to ",
                          i.jsx(b, { children: "relays" }),
                          " for distribution to validators. They have the discretion to decide the fee split between themselves and the validators. This fee percentage is crucial, as it's how builders compete for block space. Builders compete with each other on both gaining searchers' bundle flow and gaining block space by creating more valuable blocks than their rivals.",
                        ],
                      }),
                      i.jsxs(v, {
                        children: [
                          "There's a kind of ",
                          i.jsx(b, { children: "flywheel effect" }),
                          " ",
                          "here: builders who secure more searchers' bundles can create more valuable blocks, which in turn attracts even more bundles, leading to greater access to block space. This dynamic could lead to a ",
                          i.jsx(b, { children: "monopolistic trend" }),
                          ' in the block builder space."',
                        ],
                      }),
                      i.jsx(D, { children: "Relay" }),
                      i.jsxs(v, {
                        children: [
                          "Relays act as a ",
                          i.jsx(b, { children: "middleman" }),
                          ", or more like a safe keeper, between builders and validators. They hold onto the full content of the block until the validator is committed to propose the said block, ensuring that validators cannot steal ",
                          i.jsx(b, { children: "MEV opportunities" }),
                          ".",
                        ],
                      }),
                      i.jsxs(v, {
                        children: [
                          "A process is designed to prevent validators from stealing MEV opportunities. First, the relay sends only the block header and asks the validator to sign just the block header. Only after this step does the relay reveal the full contents of the block. If a validator tries to steal MEV by proposing a different block, the already signed header can be released, leading to penalties for ",
                          i.jsx(b, { children: "double-signing" }),
                          ' for the validator."',
                        ],
                      }),
                      i.jsxs(v, {
                        children: [
                          "Currently, relays aren't in it for",
                          " ",
                          i.jsx(b, { children: "direct profit" }),
                          " – they operate more like a ",
                          i.jsx(b, { children: "public service" }),
                          ". Neither builders nor validators have to cut them in on the transaction fees.",
                        ],
                      }),
                      i.jsxs(v, {
                        children: [
                          "Since relays see the full transaction details, they have the ability to steal",
                          " ",
                          i.jsx(b, { children: "MEV opportunities" }),
                          " or censor certain transactions. Thus builders will only work with relays they can trust.",
                        ],
                      }),
                      i.jsxs(v, {
                        children: [
                          "Now, if we go with the assumption that block builders might end up consolidating, as suggested earlier, it's not a stretch to think that these powerful builders might start running their own",
                          " ",
                          i.jsx(b, { children: "relay services" }),
                          " in the future.",
                        ],
                      }),
                      i.jsx(D, { children: "Validator" }),
                      i.jsxs(v, {
                        children: [
                          i.jsx(b, { children: "Validators" }),
                          " receive blocks from relays and then propose these blocks for mining on the blockchain. In essence, they're selling",
                          " ",
                          i.jsx(b, { children: "block space" }),
                          " to builders, searchers, and users.",
                        ],
                      }),
                      i.jsxs(v, {
                        children: [
                          "On Ethereum's network, which validator gets to propose the next block is determined by the",
                          " ",
                          i.jsx(b, { children: "RANDAO algorithm" }),
                          ". It's a random selection but weighted according to the",
                          " ",
                          i.jsx(b, { children: "effective ETH balance" }),
                          " of each node, calculated as 32 ETH minus or plus any penalties or rewards the node has accumulated.",
                        ],
                      }),
                      i.jsxs(v, {
                        children: [
                          "This system creates an",
                          " ",
                          i.jsx(b, { children: "uneven playfield" }),
                          " between individual validators and larger validator groups, like those run by ",
                          i.jsx(b, { children: "centralized exchanges" }),
                          " or",
                          " ",
                          i.jsx(b, { children: "liquid staking protocols" }),
                          ". For a solo validator with just a handful of nodes, the odds of being chosen to propose a block are slimmer, meaning the rewards they earn via attestation can only incrementally increase their effective ETH balance.",
                        ],
                      }),
                      i.jsx(v, {
                        children:
                          "On the other hand, validator groups operating numerous nodes have a better shot at getting one of their nodes selected for block proposal. This means more rewards, which in turn boosts their effective ETH balance and further ups their chances of future selections.",
                      }),
                      i.jsxs(v, {
                        children: [
                          "Validator groups benefit from",
                          " ",
                          i.jsx(b, { children: "economies of scale" }),
                          ", but they’re also in a competition with each other to attract user deposits. They compete in areas such as:",
                        ],
                      }),
                      i.jsxs(v, {
                        children: [
                          i.jsx(b, { children: "Security" }),
                          ": This is critical. There have been cases such as the",
                          " ",
                          i.jsx(b, { children: "StakeHound incident" }),
                          ", where operational mistakes led to a total loss of staked ETH.",
                        ],
                      }),
                      i.jsxs(v, {
                        children: [
                          i.jsx(b, { children: "Liquidity" }),
                          ": Withdrawing staked ETH can take time, so these services often offer",
                          " ",
                          i.jsx(b, { children: "derivative tokens" }),
                          " representing the staked ETH. Users can trade these tokens without the wait. The more liquid these derivative tokens are, the more attractive the service.",
                        ],
                      }),
                      i.jsxs(v, {
                        children: [
                          i.jsx(b, { children: "Additional Yield" }),
                          ": Some providers offer extra yield through their",
                          " ",
                          i.jsx(b, { children: "governance token emissions" }),
                          " to attract more ETH deposits.",
                        ],
                      }),
                      i.jsxs(v, {
                        children: [
                          "In summary, while an individual validator doesn’t have much power in the supply chain due to the commodified nature of block space and the low entry barrier, running a validator can scale up effectively.",
                          " ",
                          i.jsx(b, { children: "Staking service providers" }),
                          " have emerged as a viable business model, profiting by offering convenient services to those looking to stake ETH. They stand out from their competitors by focusing on",
                          " ",
                          i.jsx(b, { children: "security" }),
                          ",",
                          " ",
                          i.jsx(b, { children: "liquidity" }),
                          " of their derivative tokens, and ",
                          i.jsx(b, { children: "additional yields" }),
                          ' to attract more ETH deposits."',
                        ],
                      }),
                      i.jsx(U, {
                        src: "/blog/articles/A3/2.gif",
                        alt: "Posting Image",
                      }),
                      " ",
                      i.jsx(D, { children: "Conclusion" }),
                      i.jsxs(v, {
                        children: [
                          "In this article, we reviewed the power dynamics in the remainder of the blockchain stack, including",
                          " ",
                          i.jsx(b, {
                            children: "block builders, relays, and validators",
                          }),
                          ".",
                        ],
                      }),
                      i.jsxs(v, {
                        children: [
                          "Currently, the only incentive coordination happening on-chain is",
                          " ",
                          i.jsx(b, { children: "MEV" }),
                          ", which happens between searchers, block builders, and validators. Other layers in the transaction stack are left out from incentive coordination.",
                        ],
                      }),
                      i.jsx(v, {
                        children:
                          "However, as revealed in this article and the previous article, it is apparent that each layer in the stack would have an incentive to receive transaction flow and also the ability to forward transaction flow.",
                      }),
                      i.jsxs(v, {
                        children: [
                          "Yet, the challenge lies in the fact that metadata attributing the flow of transactions is",
                          " ",
                          i.jsx(b, { children: "siloed" }),
                          " across different entities in each layer. Therefore, we are developing the",
                          " ",
                          i.jsx(b, { children: "Semantic AI" }),
                          " to provide unified access to this metadata, enabling more layers in the transaction stack to engage in incentive coordination.",
                        ],
                      }),
                    ],
                  }),
                  i.jsx("div", {
                    className: "flex justify-center",
                    children: i.jsxs(et, {
                      children: [
                        i.jsx(Ht, {
                          to: "/Blog",
                          children: i.jsx(tt, { children: "Back" }),
                        }),
                        i.jsx(Gt, {}),
                      ],
                    }),
                  }),
                ],
              }),
              i.jsx(Ft, {}),
            ],
          }),
          i.jsxs(Xt, {
            children: [
              i.jsx(Qt, { children: "You might also be interested ..." }),
              i.jsxs(Yt, {
                children: [i.jsx(An, {}), i.jsx(Rn, {}), i.jsx(Tr, {})],
              }),
            ],
          }),
        ],
      }),
      i.jsx(be, {}),
      i.jsx(je, {}),
    ],
  });
}
function Jk() {
  const e = { fontFamily: "AthensClassic", fontSize: "20px", color: "#1930c7" };
  return i.jsxs(Bt, {
    children: [
      i.jsx(we, {}),
      i.jsxs(_t, {
        children: [
          i.jsxs(Vt, {
            children: [
              i.jsxs("div", {
                className: "title-bar",
                children: [
                  i.jsx("button", {
                    "aria-label": "Close",
                    className: "close",
                  }),
                  i.jsx("h1", { className: "title", style: e }),
                  i.jsx("button", {
                    "aria-label": "Resize",
                    className: "resize",
                  }),
                ],
              }),
              i.jsxs(Ut, {
                children: [
                  i.jsx(Wt, {
                    children: "Dynamics in Exclusive Order Flow, Part1",
                  }),
                  i.jsxs(Kt, {
                    children: [
                      i.jsx(Jt, {
                        src: "/blog/author-pfp/semanticteam.png",
                        alt: "Posting Image",
                      }),
                      " ",
                      i.jsxs(tn, {
                        children: [
                          " ",
                          i.jsx(en, {
                            href: "https://www.x.com/semanticlayer",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            children: "By Semantic Team",
                          }),
                          i.jsxs(Zt, {
                            children: [i.jsx("br", {}), "Nov 22nd 1987"],
                          }),
                        ],
                      }),
                    ],
                  }),
                  i.jsx(qt, {}),
                  " ",
                  i.jsxs($t, {
                    children: [
                      i.jsx(U, {
                        src: "/blog/articles/A4/1.gif",
                        alt: "Posting Image",
                      }),
                      " ",
                      i.jsx(D, { children: "Introduction" }),
                      i.jsxs(v, {
                        children: [
                          "In our previous articles, we delved into the MEV supply chain, highlighting entities such as wallets, RPCs, and builders. We discussed how each entity in the MEV supply chain can direct transaction order flow. Our past discussions hinted at the significant influence entities with",
                          " ",
                          i.jsx(b, { children: "exclusive order flow (EOF)" }),
                          " can exercise over the supply chain. This article aims to explore EOF in depth, examine the challenges of trading EOF, and consider how metadata can enhance EOF trading schemes.",
                        ],
                      }),
                      i.jsx(D, {
                        children:
                          "Exclusive Order Flow (EOF) Significance and Dynamics",
                      }),
                      i.jsxs(v, {
                        children: [
                          "EOF's impact is most pronounced in two distinct stages within the MEV supply chain: ",
                          i.jsx(b, { children: "stage 1" }),
                          " is when RPC/Builder receives transactions forwarded from wallets, and ",
                          i.jsx(b, { children: "stage 2" }),
                          " is when searchers look for MEV opportunities in RPC/Builder’s mempool.",
                        ],
                      }),
                      i.jsx(U, {
                        src: "/blog/articles/A4/2.png",
                        alt: "Posting Image",
                      }),
                      " ",
                      i.jsx(v, { children: "Credit: danning.eth @sui414" }),
                      i.jsxs(v, {
                        children: [
                          "This article focuses on stage 1 EOF, where RPCs and Builders receive",
                          " ",
                          i.jsx(b, { children: "exclusive transaction flows" }),
                          " from wallets. This exclusivity is crucial, as evidenced by Danning's research (https://twitter.com/sui414/status/1730375530003009755), which suggests that exclusive order flow can significantly increase a builder's chances of having their block proposals accepted.",
                        ],
                      }),
                      i.jsxs(v, {
                        children: [
                          "This increase is primarily due to exclusive order flows likely containing valuable MEV opportunities. Blocks that are built with these exclusive flows inherently carry a higher MEV value compared to those without, thus increasing the likelihood of this block being proposed. Consequently, this leads to an increase in the builder's revenue, making the acquisition of EOF from wallets a",
                          " ",
                          i.jsx(b, { children: "strategic advantage" }),
                          " for builders.",
                        ],
                      }),
                      i.jsx(v, {
                        children:
                          "Thus it is clear that RPC/Builders have a strong incentive to acquire EOF from their suppliers. In the next section, we are diving into the details of how RPC/Builders can acquire EOF from their suppliers, which can be wallets.",
                      }),
                      i.jsx(D, {
                        children: "Exploring RPC/Builder EOF Dynamics",
                      }),
                      i.jsxs(v, {
                        children: [
                          "There are multiple ways that an RPC/Builder can acquire EOF from wallets: ",
                          i.jsx(b, { children: "vertical integration" }),
                          ",",
                          " ",
                          i.jsx(b, {
                            children: "contractual payment for access",
                          }),
                          ", or ",
                          i.jsx(b, { children: "user-specified RPC" }),
                          ".",
                        ],
                      }),
                      i.jsx(D, {
                        children:
                          "Vertical Integration of RPC/Builder and Wallets",
                      }),
                      i.jsx(v, {
                        children:
                          "Wallets may choose to operate their own RPC/Builder and prioritize their transactions to their own RPC/Builder. While this seems efficient, the diversified nature of the builder space poses risks of transactions not being included on time. There is no guarantee that the block built by the vertically integrated builder will be proposed by the validator for the next block or next next block. Thus by favoring its own builder over others, a wallet's user experience (UX) could suffer as the transaction inclusion can be delayed.",
                      }),
                      i.jsx(D, {
                        children:
                          "Contractual Payment for Access between RPC/Builder and Wallets",
                      }),
                      i.jsx(v, {
                        children:
                          "Wallets can enter into private contracts with specific RPC/Builder teams, providing preferential treatment for accessing their transactions. This method, much like vertical integration, can lead to UX issues. Such agreements can take various forms, such as a fixed monthly payment for favoring a particular RPC or a per-transaction fee model. However, the focus on a specific builder or RPC could again negatively impact the UX due to potential delays in transaction processing.",
                      }),
                      i.jsx(D, { children: "User-Specified RPC" }),
                      i.jsx(v, {
                        children:
                          "Some wallets, like Metamask, allow users to manually select their RPC. RPCs and Builders might attempt to attract users by offering unique features such as rebates, sandwiching attack protection, or contract interaction scanning. However, this approach has limited effectiveness. Most users are either unaware of how to change their RPC settings or find the process cumbersome. Additionally, the services offered by various RPCs often lack distinctiveness, typically revolving around similar offerings such as rebates, MEV protection, or security features. Also, this acquisition method relies on the fact that wallets allow users to choose RPC, and not all wallets facilitate such user-specific RPC selection.",
                      }),
                      i.jsx(D, { children: "Summary and Alternatives" }),
                      i.jsx(v, {
                        children:
                          "Thus far, it seems that vertical integration and selling order flow through contractual agreements have significant downsides, mainly affecting the UX. Allowing users to specify their RPC is neither the most efficient method for RPCs/Builders to acquire order flow.",
                      }),
                      i.jsx(v, { children: "So, what alternatives remain?" }),
                      i.jsx(v, {
                        children:
                          "One viable solution is for builders to commit to sharing a percentage of their revenue with wallets in exchange for EOF. This approach allows wallets to distribute and broadcast EOF as widely as possible without worrying about UX issues or their capabilities in block building. It also frees builders/RPCs from the challenges of direct-to-consumer user acquisition, allowing them to focus on their core competency: building blocks.",
                      }),
                      i.jsx(D, { children: "Implementing the Scheme" }),
                      i.jsxs(v, {
                        children: [
                          "To implement such a scheme, two critical components are necessary: the ability to accurately account for MEV profits post-MEV bundle landing on-chain and an enforcement mechanism to ensure revenue sharing according to the builder's commitment. Addressing these needs, we at Semantic AI are developing a",
                          " ",
                          i.jsx(b, {
                            children: "neutral metadata infrastructure",
                          }),
                          ". This infrastructure will facilitate alternative payment models for order flow, addressing the challenges of data opacity and block state uncertainty in the MEV space.",
                        ],
                      }),
                      i.jsx(U, {
                        src: "/blog/articles/A4/3.gif",
                        alt: "Posting Image",
                      }),
                      " ",
                      i.jsx(D, { children: "Conclusion" }),
                      i.jsx(v, {
                        children:
                          "Currently, MEV bidding is primarily centered around searchers bidding for block space. However, the future landscape may evolve to include builders and searchers bidding for exclusive order flow. Several strategies are being actively explored, each grappling with unique challenges. At Semantic AI, our goal is to create a metadata infrastructure that resolves these challenges, particularly those related to data opacity and block state uncertainty. This article has focused on EOF dynamics between wallets and builders/RPCs. Our next article will delve into EOF dynamics between builders/RPCs and searchers.",
                      }),
                      i.jsx(D, {
                        children: "Note: Definition and Characteristics of EOF",
                      }),
                      i.jsxs(v, {
                        children: [
                          "EOF does not imply that transactions (TX) are entirely inaccessible to entities outside the privileged circle. The core of EOF lies in granting",
                          " ",
                          i.jsx(b, { children: "priority access" }),
                          " to certain privileged parties. This priority can manifest in various forms, such as faster access to transaction information. This delay, while seemingly minor, can create a substantial competitive edge for privileged entities.",
                        ],
                      }),
                      i.jsx(D, {
                        children: "Note: Inspirations and References",
                      }),
                      i.jsx(v, {
                        children:
                          "Research and Community Discussions: Our understanding and conceptualization of EOF have been significantly influenced by discussions and research within the blockchain community. Notable references include: https://collective.flashbots.net/t/order-flow-auctions-and-centralisation-i-a-warning/258/6 https://writings.flashbots.net/order-flow-auctions-and-centralisation-II",
                      }),
                      i.jsx(v, {
                        children:
                          "Academic and Practical Insights: The insights provided by Danning Sui, as showcased in the Twitter post (Time to Bribe: Measuring Block Construction Markets), offer valuable perspectives on the practical implications of EOF in the MEV landscape. https://twitter.com/sui414/status/1730375530003009755",
                      }),
                      i.jsx(v, {
                        children:
                          "We extend our gratitude to the authors and contributors of the aforementioned posts and discussions. Their pioneering work in exploring the nuances of EOF has been instrumental in shaping our approach and understanding of this complex topic.",
                      }),
                    ],
                  }),
                  i.jsx("div", {
                    className: "flex justify-center",
                    children: i.jsxs(et, {
                      children: [
                        i.jsx(Ht, {
                          to: "/Blog",
                          children: i.jsx(tt, { children: "Back" }),
                        }),
                        i.jsx(Gt, {}),
                      ],
                    }),
                  }),
                ],
              }),
              i.jsx(Ft, {}),
            ],
          }),
          i.jsxs(Xt, {
            children: [
              i.jsx(Qt, { children: "You might also be interested ..." }),
              i.jsxs(Yt, {
                children: [i.jsx(An, {}), i.jsx(Rn, {}), i.jsx(Tr, {})],
              }),
            ],
          }),
        ],
      }),
      i.jsx(be, {}),
      i.jsx(je, {}),
    ],
  });
}
function Zk() {
  const e = { fontFamily: "AthensClassic", fontSize: "20px", color: "#1930c7" };
  return i.jsxs(Bt, {
    children: [
      i.jsx(we, {}),
      i.jsxs(_t, {
        children: [
          i.jsxs(Vt, {
            children: [
              i.jsxs("div", {
                className: "title-bar",
                children: [
                  i.jsx("button", {
                    "aria-label": "Close",
                    className: "close",
                  }),
                  i.jsx("h1", { className: "title", style: e }),
                  i.jsx("button", {
                    "aria-label": "Resize",
                    className: "resize",
                  }),
                ],
              }),
              i.jsxs(Ut, {
                children: [
                  i.jsx(Wt, {
                    children: "Make dApps great again with Semantic AI",
                  }),
                  i.jsxs(Kt, {
                    children: [
                      i.jsx(Jt, {
                        src: "/blog/author-pfp/semanticteam.png",
                        alt: "Posting Image",
                      }),
                      " ",
                      i.jsxs(tn, {
                        children: [
                          " ",
                          i.jsx(en, {
                            href: "https://www.x.com/semanticlayer",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            children: "By Semantic Team",
                          }),
                          i.jsxs(Zt, {
                            children: [i.jsx("br", {}), "May 28th 1988"],
                          }),
                        ],
                      }),
                    ],
                  }),
                  i.jsx(qt, {}),
                  " ",
                  i.jsxs($t, {
                    children: [
                      i.jsx(D, { children: "TLDR;" }),
                      i.jsxs(v, {
                        children: [
                          "dApps are leaking hundreds of millions of dollars in MEV revenue, and this hurts the users the most. Semantic AI is building a programmable transaction layer to help dApps and users take back control over their transactions. Semantic AI is building a",
                          " ",
                          i.jsx(b, { children: "user-aligned ecosystem" }),
                          " with natively developed dApps. We are here to redistribute MEV back to the dApps and people.",
                        ],
                      }),
                      i.jsx(D, { children: "Why aren’t dApps doing great?" }),
                      i.jsxs(v, {
                        children: [
                          " ",
                          "dApps are not doing great. The main culprit is due to MEV leakage. MEV leakage is harming users and extracting revenue from dApps. In 2022 alone, $300 million was extracted from users and dApps in the form of MEV (Maximal Extractable Value). These $300 million are real yield denominated in USD, and this money could have gone to the users or the dApps. Instead, it went to MEV middlemen, leaving the users hurt and dApps poor.",
                        ],
                      }),
                      i.jsx(U, {
                        src: "/blog/articles/A5/1.png",
                        alt: "Posting Image",
                      }),
                      " ",
                      i.jsx(v, {
                        children:
                          "“Apu and frens trying to fix the MEV leakage issue”",
                      }),
                      i.jsxs(v, {
                        children: [
                          " ",
                          "MEV leakage is due to how the transaction supply chain is designed. Transactions in blocks are ordered by block builders; this privilege is valuable because they decide which transactions are included and where they are placed in the block. Block builders also decide if they will sell the right to execute profitable MEV strategies, such as front-running or back-running. This is also why many researchers have been warning us about block builder centralization since the early days of PBS (Proposer Builder Separation).",
                        ],
                      }),
                      i.jsx(v, {
                        children:
                          "Users largely have no ability to express their preferences in how they want their transactions sequenced. Even on the rare occasion when users are technical enough to use special RPCs to express their preferences, there is no mechanism to enforce the preference beyond the “trust me bro” messages offered by those RPCs. Similarly, dApps can’t do anything to express or enforce their own MEV policy. Once the transaction is signed, it’s entirely up to the block builder to decide where to place the transaction in the block.",
                      }),
                      i.jsxs(v, {
                        children: [
                          " ",
                          "dApps and users should be more powerful than they currently are; dApps and users are the ultimate source of transaction flow. dApps and users are currently in a disadvantageous position because there is no infrastructure that allows them to express and enforce their sequencing preferences. Semantic AI is here to change that. We are building a programmable transaction layer that allows users and dApps to express how they want their transactions sequenced. We are redistributing MEV back to dApps and the people!",
                        ],
                      }),
                      i.jsx(U, {
                        src: "/blog/articles/A5/2.png",
                        alt: "Posting Image",
                      }),
                      " ",
                      i.jsx(v, {
                        children:
                          "“Join the revolution to take back control over your transactions”",
                      }),
                      i.jsx(D, {
                        children:
                          "Empowering application sequencing sovereignty",
                      }),
                      i.jsxs(v, {
                        children: [
                          " ",
                          "Semantic AI introduces a new primitive: programmable transactions, which empower dApps to reclaim their sequencing sovereignty on both EVM and non-EVM systems. Currently, the transaction supply chain is overly centralized towards downstream infrastructure providers, stifling competition and innovation while preventing optimal transaction execution. We advocate for dApp developers and users to have the autonomy to determine how MEV is extracted and distributed. By integrating a programmable transaction layer, dApps can achieve better user experiences and sustainable revenue streams, fostering a more competitive and innovative ecosystem.",
                        ],
                      }),
                      i.jsx(D, {
                        children: "Transaction supply chain misalignment",
                      }),
                      i.jsxs(v, {
                        children: [
                          " ",
                          "To understand application sequencing sovereignty, we have to first understand the transaction supply chain as of right now:",
                        ],
                      }),
                      i.jsx(U, {
                        src: "/blog/articles/A5/3.png",
                        alt: "Posting Image",
                      }),
                      " ",
                      i.jsxs(v, {
                        children: [
                          " ",
                          "Web3 applications consist of two parts: a front-end where users interact and smart contracts that handle the business logic. While dApp developers can program these components, they lack control over the sequencing of users’ transactions. The sequencing of users’ transactions is controlled by block builders. Many third parties pay block builders to insert their own transactions around a user’s transaction, leveraging MEV strategies like arbitrage and front-running. While some MEV strategies, like arbitrage, are harmless, others, such as front-running, can be detrimental to users.",
                        ],
                      }),
                      i.jsx(U, {
                        src: "/blog/articles/A5/4.png",
                        alt: "Posting Image",
                      }),
                      " ",
                      i.jsx(v, {
                        children:
                          "“Henlo, this is Apu the dev, I would love to not get front-runned on my tx. Henlo? Are you there? Henlo?”",
                      }),
                      i.jsxs(v, {
                        children: [
                          " ",
                          "So, when a user interacts with a dApp, the dApp can't protect them from harmful MEV strategies or capture revenue from neutral strategies, like arbitrage. This limitation exists because dApps only touch the transaction at two points: the front-end that composes it and the smart contract that executes it. dApps can’t control the sequencing of transactions, but block builders do, thus giving block builders the ability to dominate the MEV distribution game.",
                        ],
                      }),
                      i.jsx(D, { children: "MEGA TX makes dApps great again" }),
                      i.jsxs(v, {
                        children: [
                          " ",
                          "But there’s hope. Intent-based DEXes like 1inch Fusion, Uniswap X, and CowSwap have shown us how dApps can capture order flow and provide MEV protection. When you interact with these DEXes, you are not signing on-chain transactions but EIP-712 encoded orders, which contain details of your trade. Rather than sending signed EIP-712 encoded orders to RPCs, signatures are sent directly to the DEXes’ centralized servers. These servers run a matching algorithm to select the best solver to fill the order on-chain. This design has been very effective in protecting users against MEV and offering additional utilities such as limit orders and gasless swaps.",
                        ],
                      }),
                      i.jsxs(v, {
                        children: [
                          " ",
                          "Inspired by these dApps, we designed the MEGA TX standard, which powers Semantic AI. The MEGA TX standard defines a new transaction type, where dApps can specify how the transactions should be sequenced and aggregated with Verifiable Sequencing Rules (VSR) and Verifiable Aggregation Rules (VAR). By integrating with Semantic AI, developers now have the ability to program how their dApps’ transactions should be sequenced, thus giving dApps application sequencing sovereignty and the full freedom to adopt any MEV policy they choose.",
                        ],
                      }),
                      i.jsx(U, {
                        src: "/blog/articles/A5/5.png",
                        alt: "Posting Image",
                      }),
                      " ",
                      i.jsx(v, {
                        children:
                          "“Gmgm, this is Apu sheriff. Time to lay down the law on transaction sequencing”",
                      }),
                      i.jsx(D, { children: "Beyond MEV" }),
                      i.jsxs(v, {
                        children: [
                          " ",
                          "But MEGA TX isn’t just about internalizing MEV revenue. By making transactions programmable, dApps can execute arbitrary pieces of code on Semantic AI before the transaction is executed on the base layer. We have provided developers with a new primitive to experiment with, and we expect innovative use cases such as native scaling, localized fee markets, and fair market mechanisms to be built down the road.",
                        ],
                      }),
                      i.jsxs(v, {
                        children: [
                          " ",
                          "Take native scaling, for example. We all want to deploy our dApps to ecosystems that have a lot of user activity and TVL, but those ecosystems are often congested and expensive for users to interact with. Appchain/L3 could be a solution, but it comes with trade-offs such as fragmented liquidity and user experience. With Semantic AI, developers can deploy core functions on those congested but popular chains and deploy computationally intensive functions on Semantic AI. Under this kind of setup, dApps maintain composability with other dApps on popular chains while also increasing throughput. Integrated dApps increase their performance without leaving the chain, hence achieving “native scaling.”",
                        ],
                      }),
                      i.jsxs(v, {
                        children: [
                          " ",
                          "Much of the unfairness and inefficiencies in DeFi can also be addressed by Semantic AI. Liquidity sniping has been plaguing new token launches. Liquidity snipers exploit a phenomenon called LP mispricing, where the creator of a liquidity pool sets the price too low, which gives snipers the opportunity to buy the token cheaply. The current generation of DEXes can’t do anything about it because snipers bribe block builders to be the first one interacting with the new liquidity pool. However, with Semantic AI, DEXes can auction off the right to be the first trader in a new liquidity pool, thus mitigating the liquidity sniping problem. For more details, please see",
                          i.jsxs(b, {
                            children: [
                              " ",
                              i.jsx("a", {
                                href: "https://collective.flashbots.net/t/compensating-mispricing-risk/3245",
                                target: "_blank",
                                rel: "noopener noreferrer",
                                children:
                                  "https://collective.flashbots.net/t/compensating-mispricing-risk/3245",
                              }),
                            ],
                          }),
                          ".",
                        ],
                      }),
                      i.jsx(D, { children: "A user-aligned ecosystem" }),
                      i.jsxs(v, {
                        children: [
                          " ",
                          "We are building a user-aligned ecosystem on Semantic AI by making dApps more accessible and MEV less predatory, and we need your help. You users are what bring soul to an ecosystem, and we intend to build an inclusive community for developers and non-developers alike. We are making Semantic AI a “playable” infrastructure protocol from day one by releasing native dApps that utilize Semantic AI technology, and we are using those native dApps to set an example of what a user-aligned ecosystem represents: fun, simple, accessible, and fair to all users, regardless of technical level.",
                        ],
                      }),
                      i.jsxs(v, {
                        children: [
                          " ",
                          "The first native dApp we are releasing is an AI-enabled NFT platform where you can only join the platform by convincing the AI agent that you understand certain crypto memes and culture. The platform is an evolving experience, where additional AI-enabled functionality such as trading and PVP mode will be enabled in later stages. Semantic AI is used to provide native scalability and make it affordable to interact with the on-chain AI agent.",
                        ],
                      }),
                      i.jsxs(v, {
                        children: [
                          " ",
                          "Additional native dApps are also in the development pipeline, including an MEV internalized meme coin DEX, a consumer-focused bridge, and an inscription asset exchange. We are using these native dApps to set a high standard for the Semantic AI ecosystem, such that we can inspire developers to work on applications that are fun, simple, and innovative, while leveraging transaction programmability enabled by Semantic AI.",
                        ],
                      }),
                      i.jsx(U, {
                        src: "/blog/articles/A5/6.png",
                        alt: "Posting Image",
                      }),
                      " ",
                      i.jsx(v, {
                        children:
                          "“Building a user-aligned ecosystem, block by block”",
                      }),
                      i.jsx(D, {
                        children:
                          "How you can help MAGA (Make dApps Great Again)",
                      }),
                      i.jsxs(v, {
                        children: [
                          " ",
                          "Want to reach out to us? Join our discord at",
                          " ",
                          i.jsxs(b, {
                            children: [
                              " ",
                              i.jsx("a", {
                                href: "https://discord.gg/semanticlayer",
                                target: "_blank",
                                rel: "noopener noreferrer",
                                children: "https://discord.gg/semanticlayer",
                              }),
                            ],
                          }),
                          " ",
                          "to ask us any question you might have.",
                        ],
                      }),
                      i.jsxs(v, {
                        children: [
                          " ",
                          "Want to stay on top of the latest news and announcements from Semantic AI? Follow us on X at",
                          i.jsxs(b, {
                            children: [
                              " ",
                              i.jsx("a", {
                                href: "https://twitter.com/semanticlayer",
                                target: "_blank",
                                rel: "noopener noreferrer",
                                children: "https://twitter.com/semanticlayer",
                              }),
                            ],
                          }),
                          " ",
                          "for updates.",
                        ],
                      }),
                      i.jsxs(v, {
                        children: [
                          " ",
                          "Want to join our team and help build Semantic AI? Check out our job postings at",
                          " ",
                          i.jsxs(b, {
                            children: [
                              " ",
                              i.jsx("a", {
                                href: "https://www.semanticlayer.io/jobs",
                                target: "_blank",
                                rel: "noopener noreferrer",
                                children: "https://www.semanticlayer.io/jobs",
                              }),
                            ],
                          }),
                          " ",
                          ".",
                        ],
                      }),
                      i.jsx(U, {
                        src: "/blog/articles/A5/7.png",
                        alt: "Posting Image",
                      }),
                      " ",
                      i.jsx(v, {
                        children:
                          "“Join Semantic AI discord and cook with us”",
                      }),
                      i.jsx(D, { children: "Why call it MEGA TX?" }),
                      i.jsx(v, {
                        children:
                          "We call it MEGA TX because it stands for Make Ethereum Great Again. We hope MEGA TX helps make the Ethereum ecosystem less fragmented and less centralized, allowing developers to innovate on dApp designs. However, we are not limiting ourselves to the EVM-compatible ecosystem and will expand to non-EVM ecosystems in the future.",
                      }),
                      i.jsx(D, { children: "Credits" }),
                      i.jsxs(v, {
                        children: [
                          " ",
                          "Our most sincere thanks to the folks who have contributed to this article (ordered alphabetically by last names): ",
                          i.jsx(b, {
                            children: i.jsx("a", {
                              href: "https://x.com/RyanSAdams",
                              target: "_blank",
                              rel: "noopener noreferrer",
                              children: "Ryan Sean Adams",
                            }),
                          }),
                          " ",
                          i.jsx(b, {
                            children: i.jsx("a", {
                              href: "https://x.com/0xkimberly",
                              target: "_blank",
                              rel: "noopener noreferrer",
                              children: "Kimberly Adams",
                            }),
                          }),
                          " ",
                          i.jsx(b, {
                            children: i.jsx("a", {
                              href: "https://x.com/baygeeth",
                              target: "_blank",
                              rel: "noopener noreferrer",
                              children: "Alexander Baigent",
                            }),
                          }),
                          " ",
                          i.jsx(b, {
                            children: i.jsx("a", {
                              href: "https://x.com/0xcarnation",
                              target: "_blank",
                              rel: "noopener noreferrer",
                              children: "0xCarnation",
                            }),
                          }),
                          " ",
                          i.jsx(b, {
                            children: i.jsx("a", {
                              href: "https://x.com/sgallardo_9",
                              target: "_blank",
                              rel: "noopener noreferrer",
                              children: "Sergio Gallardo",
                            }),
                          }),
                          " ",
                          i.jsx(b, {
                            children: i.jsx("a", {
                              href: "https://x.com/0xgodking",
                              target: "_blank",
                              rel: "noopener noreferrer",
                              children: "0xGodking",
                            }),
                          }),
                          " ",
                          i.jsx(b, {
                            children: i.jsx("a", {
                              href: "https://x.com/VelvetMilkman",
                              target: "_blank",
                              rel: "noopener noreferrer",
                              children: "James Parillo",
                            }),
                          }),
                          " ",
                          i.jsx(b, {
                            children: i.jsx("a", {
                              href: "https://x.com/FloydCrypto",
                              target: "_blank",
                              rel: "noopener noreferrer",
                              children: "Floyd Perridon",
                            }),
                          }),
                          " ",
                          i.jsx(b, {
                            children: i.jsx("a", {
                              href: "https://x.com/ballsyalchemist",
                              target: "_blank",
                              rel: "noopener noreferrer",
                              children: "Yuki Yuminaga",
                            }),
                          }),
                        ],
                      }),
                    ],
                  }),
                  i.jsx("div", {
                    className: "flex justify-center",
                    children: i.jsxs(et, {
                      children: [
                        i.jsx(Ht, {
                          to: "/Blog",
                          children: i.jsx(tt, { children: "Back" }),
                        }),
                        i.jsx(Gt, {}),
                      ],
                    }),
                  }),
                ],
              }),
              i.jsx(Ft, {}),
            ],
          }),
          i.jsxs(Xt, {
            children: [
              i.jsx(Qt, { children: "You might also be interested ..." }),
              i.jsxs(Yt, {
                children: [i.jsx(An, {}), i.jsx(Rn, {}), i.jsx(Tr, {})],
              }),
            ],
          }),
        ],
      }),
      i.jsx(be, {}),
      i.jsx(je, {}),
    ],
  });
}
function eS() {
  const e = { fontFamily: "AthensClassic", fontSize: "20px", color: "#1930c7" };
  return i.jsxs(Bt, {
    children: [
      i.jsx(we, {}),
      i.jsxs(_t, {
        children: [
          i.jsxs(Vt, {
            children: [
              i.jsxs("div", {
                className: "title-bar",
                children: [
                  i.jsx("button", {
                    "aria-label": "Close",
                    className: "close",
                  }),
                  i.jsx("h1", { className: "title", style: e }),
                  i.jsx("button", {
                    "aria-label": "Resize",
                    className: "resize",
                  }),
                ],
              }),
              i.jsxs(Ut, {
                children: [
                  i.jsx(Wt, { children: "Introducing Degen Options" }),
                  i.jsxs(Kt, {
                    children: [
                      i.jsx(Jt, {
                        src: "/blog/author-pfp/semanticteam.png",
                        alt: "Posting Image",
                      }),
                      " ",
                      i.jsxs(tn, {
                        children: [
                          " ",
                          i.jsx(en, {
                            href: "https://www.x.com/semanticlayer",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            children: "By Semantic Team",
                          }),
                          i.jsxs(Zt, {
                            children: [i.jsx("br", {}), "June 9th 1988"],
                          }),
                        ],
                      }),
                    ],
                  }),
                  i.jsx(qt, {}),
                  " ",
                  i.jsxs($t, {
                    children: [
                      i.jsx(D, { children: "What is Degen Option?" }),
                      i.jsxs(v, {
                        children: [
                          "Degen Option is a product feature we have been working on for the past couple of months, under the",
                          " ",
                          i.jsx("a", {
                            href: "https://atrium.academy/uniswap",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            children: i.jsx(b, {
                              children: "Uniswap Hook Incubator",
                            }),
                          }),
                          " ",
                          "program. Degen Option is a Uniswap V4 hook that rewards users based on their trading volume, by giving them degen options (DO), which is a non-fungible token that is tradable and gives the holder the right to purchase additional tokens at a fixed strike price. We have deployed the Degen Options contract on Sepolia testnet and released a returns simulator on Degen Option dashboard.",
                          " ",
                          i.jsx(b, {
                            children:
                              "Please use the remainder of this article as a guide for interacting with the simulator and DO contracts.",
                          }),
                        ],
                      }),
                      i.jsx(U, {
                        src: "/blog/articles/A6/2.png",
                        alt: "Posting Image",
                      }),
                      " ",
                      i.jsxs(et, {
                        className: "mb-6",
                        children: [
                          i.jsx(pg, {
                            href: "https://degen-option.web.app/",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            children: i.jsx(tt, {
                              children: "Open Degen Option Dashboard",
                            }),
                          }),
                          i.jsx(fg, {}),
                        ],
                      }),
                      i.jsxs(v, {
                        children: [
                          "Degen Option will be deployed as a feature in Market Making Meme Machine, a meme coin launchpad/trading platform built on",
                          " ",
                          i.jsx("a", {
                            href: "https://www.semanticlayer.io/",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            children: i.jsx(b, { children: "Semantic AI" }),
                          }),
                          ". Follow Semantic AI on",
                          " ",
                          i.jsx("a", {
                            href: "https://x.com/AI_Semantic",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            children: i.jsx(b, { children: "X" }),
                          }),
                          " ",
                          "and join our",
                          " ",
                          i.jsx("a", {
                            href: "https://discord.gg/semanticlayer",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            children: i.jsx(b, { children: "Discord" }),
                          }),
                          " ",
                          "for updates.",
                        ],
                      }),
                      i.jsx(D, { children: "Degen Option Design" }),
                      i.jsx(v, {
                        children:
                          "When deploying the Degen Option, the deployer is able to set issuance parameters (number of DO issued ~ trading volume) and strike price parameters (moneyness ~ liquidity in pool). When a user trades the Uniswap V4 pool that integrated DO hook, DO is issued to user based on the aforementioned parameters.",
                      }),
                      i.jsx(v, {
                        children:
                          "Each degen option has a strike price, which is the price the user pays if they choose to exercise the option. The strike price is calculated by multiplying the moneyness factor with the spot price. Moneyness is calculated from a step-wise linear function, based on the amount of liquidity in the Uniswap V4 pool. If the liquidity is low, price is more volatile, then the strike price will be further away from the spot price and vice versa.",
                      }),
                      i.jsx(v, {
                        children:
                          "Each degen option also has a expiry price, which is calculated as (spot price)^2/strike price. If the spot price drops below the expiry price, the degen option is expired and can no longer be exercised. Even if the spot price recovers, the option remains expired. We are aware of manipulation around spot price and liquidity and are working solutions to mitigate the manipulation issues.",
                      }),
                      i.jsx(D, { children: "Narrative Controller Contract" }),
                      i.jsx(v, {
                        children:
                          "SushiSwap named their contract MasterChef.sol (MC) to commemorate Chef Nomi. We named our contract to NarrativeController.sol (NC) to commemorate Reddit user ControlTheNarrative, a fellow options connoisseur who was active on Wallstreetbets. CTN has discovered an infinite money glitch on Robinhood and proceed to use it to gamble on OTM Short Dated options. And he lost it all. Farewell old friend.",
                      }),
                      i.jsx(U, {
                        src: "/blog/articles/A6/1.png",
                        alt: "Posting Image",
                      }),
                      " ",
                      i.jsx(v, {
                        children:
                          '"We named our contract Narrative Controller to commemorate the WSB legend"',
                      }),
                      i.jsx(v, {
                        children:
                          "Narrative controller contract is responsible for DO mint, exercise, and expire. The above section explains how DO option is minted. For exercise option, the user will pay strike price * amount of DO to be exercised to the narrative controller contract. This proceed will then be used to conduct a buyback (atomically in the same TX where the user exercise) on the underlying pool, using the same Uniswap v4 pool. This buyback will also help replenish the amount of tokens in the NC contract for underwriting additional DO.",
                      }),
                      i.jsx(v, {
                        children:
                          "Deployer of each NC contract can also specify the percentage of the proceeds to be used for the buyback, and the deployer can sweep any of the remainder proceeds that are not used for buyback to their EOAs. This opens a new revenue stream for meme coin deployers.",
                      }),
                      i.jsx(D, { children: "Gains Simulator" }),
                      i.jsx(v, {
                        children:
                          "We have also built a simulator for return profile of DO under different circumstances. For simulation purpose, we have used Harrypotterobama10inu (people's bitcoin) as an example, and let you simulate your returns if $BITCOIN is incentivized with a DO farm.",
                      }),
                      i.jsx(v, {
                        children:
                          "We have pre-filled the issuance parameters with default values, but please feel free to change them. Moneyness is used to calculate the strike price (which equals to spot price * moneyness) and expiry price. If the simulated liquidity for $BITCOIN is between $0 and liquidity threshold, the moneyness will be linearly scaled between max moneyness and min moneyness. If the simulated liquidity is more than the threshold, the moneyness is the min moneyness. Lower moneyness means it's eaiser for the option to be in profit but also easier for the option to be expired.",
                      }),
                      i.jsx(v, {
                        children:
                          'In the next box, you will input the time and size of your simulated $BITCOIN entry. Adjust the slider for the date and input your size in the box. As DO is rewarded based in your trading volume, you could immediately sell $BITCOIN but still retain your DO earned. Check the "Immediately Selling" box if this is your strategy. Below you can also see the size of DO you earned and its strike and expiry price.',
                      }),
                      i.jsx(v, {
                        children:
                          'For the next box, you will input the time of your simulated $BITCOIN exit. Use the slider to change the date you would sell $BITCOIN, or click the "Not Selling" box. The last two lines will show if your DO is in-the-money, out-of-the-money, or expired. If your DO is ITM as of today, it will also show you how much you would earn.',
                      }),
                      i.jsx(D, { children: "Swap and mint DO front-end" }),
                      i.jsx(v, {
                        children:
                          "Besides the simulator, we have also deployed the Degen Option contracts to Sepolia testnet and integrated with a Uniswap V4 deployment there. You can use the front-end to swap for a test-token $OK and mint DO to your wallet. Please note that the option exercise front-end integration is not yet implemented, although you can manually call the narrative controller contract to exercise your option.",
                      }),
                      i.jsx(D, { children: "To-dos" }),
                      i.jsx(v, {
                        children:
                          "Option exercise front-end: Currently the options exercise function is implemented in the smart contract. However, the front-end implementation of the option exercise is still under the way.",
                      }),
                      i.jsx(v, {
                        children:
                          "Index options held by address: Currently the options owned by a user is not indexed anywhere, and we would implement Graph protocol to properly index and display all options owned by the user in the front-end.",
                      }),
                      i.jsx(v, {
                        children:
                          "Liquidate options under expired conditions: Currently the options can be expired by manually calling Narrative Controller contract. We would implement a keeper to automatically liquidate options.",
                      }),
                      i.jsx(v, {
                        children:
                          "Front-end for narrative controller deployment: Currently DO farms need to be manually deployed with scripts. Our goal is to build a front-end and let anyone to permissionlessly setup a DO farm, regardless of their technical skills.",
                      }),
                    ],
                  }),
                  i.jsx("div", {
                    className: "flex justify-center",
                    children: i.jsxs(et, {
                      children: [
                        i.jsx(Ht, {
                          to: "/Blog",
                          children: i.jsx(tt, { children: "Back" }),
                        }),
                        i.jsx(Gt, {}),
                      ],
                    }),
                  }),
                ],
              }),
              i.jsx(Ft, {}),
            ],
          }),
          i.jsxs(Xt, {
            children: [
              i.jsx(Qt, { children: "You might also be interested ..." }),
              i.jsxs(Yt, {
                children: [i.jsx(An, {}), i.jsx(Rn, {}), i.jsx(Ti, {})],
              }),
            ],
          }),
        ],
      }),
      i.jsx(be, {}),
      i.jsx(je, {}),
    ],
  });
}
function tS() {
  const e = { fontFamily: "AthensClassic", fontSize: "20px", color: "#1930c7" };
  return i.jsxs(Bt, {
    children: [
      i.jsx(we, {}),
      i.jsxs(_t, {
        children: [
          i.jsxs(Vt, {
            children: [
              i.jsxs("div", {
                className: "title-bar",
                children: [
                  i.jsx("button", {
                    "aria-label": "Close",
                    className: "close",
                  }),
                  i.jsx("h1", { className: "title", style: e }),
                  i.jsx("button", {
                    "aria-label": "Resize",
                    className: "resize",
                  }),
                ],
              }),
              i.jsxs(Ut, {
                children: [
                  i.jsx(Wt, {
                    children: "Introducing Semantic AI Galxe Campaign",
                  }),
                  i.jsxs(Kt, {
                    children: [
                      i.jsx(Jt, {
                        src: "/blog/author-pfp/semanticteam.png",
                        alt: "Posting Image",
                      }),
                      " ",
                      i.jsxs(tn, {
                        children: [
                          " ",
                          i.jsx(en, {
                            href: "https://www.x.com/semanticlayer",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            children: "By Semantic Team",
                          }),
                          i.jsxs(Zt, {
                            children: [i.jsx("br", {}), "December 5th 1988"],
                          }),
                        ],
                      }),
                    ],
                  }),
                  i.jsx(qt, {}),
                  " ",
                  i.jsxs($t, {
                    children: [
                      i.jsxs(v, {
                        children: [
                          "Gsem, after months of building in stealth, we are ready to reveal more about the Semantic AI ecosystem and our community growth program. Dive into the future of Sequencing Sovereignty with us, learn about Semantic AI, and join our community by participating in our Galxe quests, community educational events and founder AMAs. Your Galxe points will be redeemed in the future for Grug Points onchain, ready to be used! Check out our",
                          " ",
                          i.jsx("a", {
                            href: "https://app.galxe.com/quest/semanticlayer",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            children: i.jsx(b, { children: "Galxe quests" }),
                          }),
                          ".",
                        ],
                      }),
                      i.jsx(U, {
                        src: "/blog/articles/A7/1.png",
                        alt: "Posting Image",
                      }),
                      " ",
                      i.jsxs(et, {
                        className: "mb-6",
                        children: [
                          i.jsx(pg, {
                            href: "https://app.galxe.com/quest/semanticlayer",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            children: i.jsx(tt, {
                              children: "Visit Semantic AI Galxe Quests",
                            }),
                          }),
                          i.jsx(fg, {}),
                        ],
                      }),
                      i.jsx(D, { children: "What is Semantic AI?" }),
                      i.jsxs(v, {
                        children: [
                          "Semantic AI enables Application-Specific Sequencing to empower dApps across all your favorite chains. You’ve probably heard about MEV (Maximal Extractable Value) and how bots are extracting hundreds of millions of MEV revenue every year — Semantic AI is enabling dApps to re-capture this MEV revenue and redistribute it back to the dApps and their users. Read more about Semantic AI at ",
                          " ",
                          i.jsx("a", {
                            href: "https://www.semanticlayer.io/blog/5",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            children: i.jsx(b, { children: "this blog" }),
                          }),
                          ".",
                        ],
                      }),
                      i.jsx(D, {
                        children: "What is Semantic AI ecosystem?",
                      }),
                      i.jsx(v, {
                        children:
                          "In addition to several tier-1 partnerships in the pipeline, Semantic AI Labs is internally incubating three native dApps. These ecosystem dApps cover the issuance, trading, and bridging for both fungible and non-fungible assets. The first Semantic AI native dApp is Grug Bay, an AI-enabled NFT issuance and trading platform set to debut later this year on Berachain. Grug Bay introduces Proof-of-Soul, a totally unique mechanism built out to align communities and combat sybils. Grug Bay’s next steps will be introducing peer2agent and agent2agent trading.",
                      }),
                      i.jsx(D, {
                        children:
                          "What can you use Semantic AI Galxe points for?",
                      }),
                      i.jsx(v, {
                        children:
                          "Your Galxe points will be redeemed to Grug Points when Grug Bay launches. Grug Points will be essential for interacting with Grug Bay and will only be obtainable post-launch through staking or completing tasks on the platform. By earning Galxe points now, you’ll get a significant head start when Grug Bay goes live.",
                      }),
                      i.jsx(D, {
                        children: "How do I earn Semantic AI Galxe points?",
                      }),
                      i.jsxs(v, {
                        children: [
                          "It's simple. Visit our",
                          " ",
                          i.jsx("a", {
                            href: "https://app.galxe.com/quest/semanticlayer",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            children: i.jsx(b, { children: "Galxe page" }),
                          }),
                          " ",
                          "for tasks and quests to complete. Our 3rd quest is live for 2 more weeks, don’t miss out! Additionally, join our",
                          " ",
                          i.jsx("a", {
                            href: "https://discord.gg/semanticlayer",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            children: i.jsx(b, { children: "Discord" }),
                          }),
                          " ",
                          ", contribute to discussions, and earn the OG title which grants you an extra boost on Galxe points. Note that even if you don’t have OG, your Galxe quest participation will still reward you with Grug Points. OG is an extra bonus, not something that is needed to earn you points! Follow Semantic AI on",
                          " ",
                          i.jsx("a", {
                            href: "https://x.com/AI_Semantic",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            children: i.jsx(b, { children: "X" }),
                          }),
                          " ",
                          "for updates.",
                        ],
                      }),
                    ],
                  }),
                  i.jsx("div", {
                    className: "flex justify-center",
                    children: i.jsxs(et, {
                      children: [
                        i.jsx(Ht, {
                          to: "/Blog",
                          children: i.jsx(tt, { children: "Back" }),
                        }),
                        i.jsx(Gt, {}),
                      ],
                    }),
                  }),
                ],
              }),
              i.jsx(Ft, {}),
            ],
          }),
          i.jsxs(Xt, {
            children: [
              i.jsx(Qt, { children: "You might also be interested ..." }),
              i.jsxs(Yt, {
                children: [i.jsx(An, {}), i.jsx(Rn, {}), i.jsx(Ti, {})],
              }),
            ],
          }),
        ],
      }),
      i.jsx(be, {}),
      i.jsx(je, {}),
    ],
  });
}
function nS() {
  const e = { fontFamily: "AthensClassic", fontSize: "20px", color: "#1930c7" };
  return i.jsxs(Bt, {
    children: [
      i.jsx(we, {}),
      i.jsxs(_t, {
        children: [
          i.jsxs(Vt, {
            children: [
              i.jsxs("div", {
                className: "title-bar",
                children: [
                  i.jsx("button", {
                    "aria-label": "Close",
                    className: "close",
                  }),
                  i.jsx("h1", { className: "title", style: e }),
                  i.jsx("button", {
                    "aria-label": "Resize",
                    className: "resize",
                  }),
                ],
              }),
              i.jsxs(Ut, {
                children: [
                  i.jsx(Wt, {
                    children: "Announcing Semantic AI Seed Round Funding",
                  }),
                  i.jsxs(Kt, {
                    children: [
                      i.jsx(Jt, {
                        src: "/blog/author-pfp/semanticteam.png",
                        alt: "Posting Image",
                      }),
                      " ",
                      i.jsxs(tn, {
                        children: [
                          " ",
                          i.jsx(en, {
                            href: "https://www.x.com/semanticlayer",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            children: "By Semantic Team",
                          }),
                          i.jsxs(Zt, {
                            children: [i.jsx("br", {}), "October 8th 1988"],
                          }),
                        ],
                      }),
                    ],
                  }),
                  i.jsx(qt, {}),
                  " ",
                  i.jsxs($t, {
                    children: [
                      i.jsx(U, {
                        src: "/blog/articles/A8/2.png",
                        alt: "Posting Image",
                      }),
                      " ",
                      i.jsxs(v, {
                        children: [
                          "Semantic AI has raised $3 million in a Seed fundraising round led by Figment Capital, with participation from Hack VC, Robot Ventures, Bankless Ventures, Fenbushi Capital, Anagram, and Perridon Ventures. This funding will accelerate our mission to bring Sequencing Sovereignty to dApps by harnessing the power of  ",
                          i.jsx(b, {
                            children: "Application-Specific Sequencing (ASS)",
                          }),
                          ".",
                        ],
                      }),
                      i.jsx(D, { children: "Introducing Semantic AI" }),
                      i.jsxs(v, {
                        children: [
                          "Semantic AI is transforming transaction execution and shifting the power dynamic from the chain level to where it should be, at the dApp level. Within the ASS framework, Semantic AI has created a new toolset, consisting of  ",
                          i.jsx(b, {
                            children: "Verifiable Aggregation Rules (VAR)",
                          }),
                          " and  ",
                          i.jsx(b, {
                            children: "Verifiable Sequencing Rules (VSR)",
                          }),
                          ". When combined, they let dApps control how transactions are ordered and bundled across multiple blockchains. This major shift brings power back to dApps and their users, both in terms of security, decentralization, and revenue capture.",
                        ],
                      }),
                      i.jsx(v, {
                        children:
                          "One of the biggest challenges in the current on-chain and DeFi landscape is that dApps have no visibility into or control of how their users’ transactions are ordered, bundled, and executed. This introduces limitations such as maximal extractable value (MEV) leakage, lack of execution policies, and a dependence on execution layers’ rules. ASS will remove these barriers by giving dApps the power to customize and enforce their own transaction execution rules, allowing developers to influence their dApp’s execution environments. We believe ASS will bring unprecedented flexibility, autonomy, and control to decentralized finance (DeFi) and enable new features previously unimagined when transacting on chain.",
                      }),
                      i.jsx(v, {
                        children:
                          "While traditional solutions have focused primarily on capturing MEV, Semantic AI’s ASS goes one step further by allowing dApps to define their own execution rules. For example, ASS allows dApps to:",
                      }),
                      i.jsxs(v, {
                        children: [
                          "* Capture  ",
                          i.jsx(b, { children: "Order Flow Revenue" }),
                          ", which opens new income streams to dApps beyond typical protocol-level rewards.",
                        ],
                      }),
                      i.jsxs(v, {
                        children: [
                          "* Implement transaction ",
                          i.jsx(b, { children: "circuit breakers" }),
                          " , which intercept potentially malicious transactions that might exploit the protocol.",
                        ],
                      }),
                      i.jsxs(v, {
                        children: [
                          "* Deploy  ",
                          i.jsx(b, { children: "on-chain agents" }),
                          " that can autonomously call other smart contracts and perform actions.",
                        ],
                      }),
                      i.jsx(v, {
                        children:
                          "By introducing a new layer of programmability and control over transaction execution, Semantic AI enables the next generation of dApps with better value capturing mechanisms, security, and decentralization.",
                      }),
                      "              ",
                      i.jsx(U, {
                        className: "!mt-0 !mb-5",
                        src: "/blog/articles/A8/1.gif",
                        alt: "Posting Image",
                      }),
                      " ",
                      i.jsx(D, {
                        children: "Join us to make dApps great again",
                      }),
                      i.jsxs(v, {
                        children: [
                          "What does the future hold? To stay up to date with Semantic AI and the other innovative products being built in stealth, follow us on ",
                          " ",
                          i.jsx("a", {
                            href: "https://x.com/AI_Semantic",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            children: i.jsx(b, { children: "X" }),
                          }),
                          " ",
                          ", join our ",
                          " ",
                          i.jsx("a", {
                            href: "https://discord.gg/semanticlayer",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            children: i.jsx(b, { children: "Discord Server" }),
                          }),
                          " ",
                          ", and  ",
                          " ",
                          i.jsx("a", {
                            href: "https://slay.semanticai.xyz",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            children: i.jsx(b, {
                              children: "sign your support for Semantic AI",
                            }),
                          }),
                          " ",
                          ".",
                        ],
                      }),
                    ],
                  }),
                  i.jsx("div", {
                    className: "flex justify-center",
                    children: i.jsxs(et, {
                      children: [
                        i.jsx(Ht, {
                          to: "/Blog",
                          children: i.jsx(tt, { children: "Back" }),
                        }),
                        i.jsx(Gt, {}),
                      ],
                    }),
                  }),
                ],
              }),
              i.jsx(Ft, {}),
            ],
          }),
          i.jsxs(Xt, {
            children: [
              i.jsx(Qt, { children: "You might also be interested ..." }),
              i.jsxs(Yt, {
                children: [i.jsx(An, {}), i.jsx(Rn, {}), i.jsx(Ti, {})],
              }),
            ],
          }),
        ],
      }),
      i.jsx(be, {}),
      i.jsx(je, {}),
    ],
  });
}
function iS() {
  const e = { fontFamily: "AthensClassic", fontSize: "20px", color: "#1930c7" };
  return i.jsxs(Bt, {
    children: [
      i.jsx(we, {}),
      i.jsxs(_t, {
        children: [
          i.jsxs(Vt, {
            children: [
              i.jsxs("div", {
                className: "title-bar",
                children: [
                  i.jsx("button", {
                    "aria-label": "Close",
                    className: "close",
                  }),
                  i.jsx("h1", { className: "title", style: e }),
                  i.jsx("button", {
                    "aria-label": "Resize",
                    className: "resize",
                  }),
                ],
              }),
              i.jsxs(Ut, {
                children: [
                  i.jsx(Wt, {
                    children: "Accelerate into Autonomous Capitalism",
                  }),
                  i.jsxs(Kt, {
                    children: [
                      i.jsx(Jt, {
                        src: "/blog/author-pfp/semanticteam.png",
                        alt: "Posting Image",
                      }),
                      " ",
                      i.jsxs(tn, {
                        children: [
                          " ",
                          i.jsx(en, {
                            href: "https://www.x.com/semanticlayer",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            children: "By Semantic Team",
                          }),
                          i.jsxs(Zt, {
                            children: [i.jsx("br", {}), "October 28th 1988"],
                          }),
                        ],
                      }),
                    ],
                  }),
                  i.jsx(qt, {}),
                  " ",
                  i.jsxs($t, {
                    children: [
                      i.jsx(U, {
                        src: "/blog/articles/A9/1.png",
                        alt: "Posting Image",
                      }),
                      i.jsxs(v, {
                        children: [
                          i.jsx(b, { children: "TLDR;" }),
                          " Semantic AI goes beyond traditional application-specific sequencing. Our vision has always encompassed sequencing tailored for assets, applications, and agents, pushing the boundaries of DeFi into the realm of autonomous capitalism. We’ve already deployed GrugBay—an AI-agent-driven NFT issuance and trading platform—across multiple testnets. Stay tuned for GrugBay and more inventive dApps emerging from the Semantic AI ecosystem.",
                        ],
                      }),
                      i.jsx(D, {
                        children:
                          "Crypto X AI: from sussy scam to legit ecosystem",
                      }),
                      i.jsx(U, {
                        src: "/blog/articles/A9/2.png",
                        alt: "Posting Image",
                      }),
                      i.jsx(v, {
                        children:
                          "The release of ChatGPT in 2023 captured both positive and negative attention. Many sussy teams just added AI to their protocol and saw it 10x. A wave of AI animal coins or AI meme coins also launched in 2023. However, beyond these less credible projects, some legitimate crypto AI infrastructure projects were also funded, with a focus on the supply side. By late 2023, people started to realize that AI agents were mainly confined to content generation, and interest in crypto x AI died down until $GOAT rekindled the spark. The story of $GOAT and Terminal of Truth (ToT) showed the potential of connecting agents and enabling them to perform actions like social media engagement. The first on-chain AI millionaire was thus made, though with a footnote—$GOAT wasn’t deployed but was only endorsed by ToT. Nevertheless, it reignited imaginations around AI’s potential. People once again began asking, “What if we allowed agents to act on-chain? What if AI agents became meme coin developers?”",
                      }),
                      i.jsx(D, {
                        children:
                          "The blurred line between agent and application",
                      }),
                      i.jsx(U, {
                        src: "/blog/articles/A9/3.png",
                        alt: "Posting Image",
                      }),
                      i.jsx(v, {
                        children:
                          "This renewed interest excited us at Semantic AI because it reaffirmed our beliefs. We‘ve been working on Application-Specific Sequencing (ASS) before it had a name. And we knew the line between assets, agents, and applications was becoming increasingly blurred. Besides using Semantic AI for MEV revenue capture, we proposed early on that SL could enable AI agents to interact on-chain. Our supporters backed us to build such a product and demonstrate the possibilities of Crypto x AI x Semantic AI. After building in stealth, we’re finally ready to reveal our full vision: enabling not just applications, but also assets and agents, to control their own sequencing.",
                      }),
                      i.jsx(v, {
                        children:
                          'Application-Specific Sequencing is about more than just applications—the "A" in ASS can also stand for "agent." Since early March, we have been quietly working on GrugBay, an AI-agent-enabled NFT issuance and trading platform. We’re proud to announce that GrugBay has been secretly deployed on [Redacted] and [Redacted] testnets, and it will be accessible in the very near future.',
                      }),
                      i.jsx(v, {
                        children:
                          "We’ll soon release a detailed blog post on GrugBay. For now, let’s turn back to how the fusion of applications and agents could propel us into the age of autonomous capitalism.",
                      }),
                      i.jsx(D, {
                        children: "Expanding definition of developer",
                      }),
                      i.jsx(U, {
                        src: "/blog/articles/A9/4.png",
                        alt: "Posting Image",
                      }),
                      i.jsx(v, {
                        children:
                          'The definition of "developer" has evolved significantly in Web3. During the DeFi era, being a developer meant you could code your own smart contracts and deploy a full-stack dApp. But with memecoin launch pads, the term “dev” has expanded and become more flexible. Now, as long as you know how to launch a memecoin on a platform like pump.fun, you’re considered a “dev.” This shift is more than just semantics—it signifies a lowering of the barrier for anyone to launch assets in our industry.',
                      }),
                      i.jsx(v, {
                        children:
                          "However, this also highlights a key weakness of human developers. We’ve seen countless meme coins launch, only for their creators to rug-pull or lose interest. Many devs fail to engage with the community due to lack of motivation or interest. Humans are inherently fickle and unreliable; it’s hard to hold human devs accountable, and even harder to make them transparent.",
                      }),
                      i.jsx(v, {
                        children:
                          "These challenges can be partially addressed when we shift to agents as developers. Autonomous agents deployed on decentralized inference networks offer transparency, as all prompts and outputs are publicly visible. These agents can maintain wallets across ecosystems and even launch assets autonomously. Moreover, they can be deployed as dApps themselves, enabling other agents or users to interact with them directly on-chain. With Semantic AI, these agent-dApp hybrids can customize their transaction execution, empowering them to perform actions across ecosystems and control how other agents or users interact with them.",
                      }),
                      i.jsx(D, {
                        children:
                          "How it leads to a future of Autonomous Capitalism",
                      }),
                      i.jsx(U, {
                        src: "/blog/articles/A9/5.png",
                        alt: "Posting Image",
                      }),
                      i.jsx(v, {
                        children:
                          "Crypto X AI has endured two phases so far. In the first phase, developers simply rode the AI hype, adding “AI” to their tokens and watching prices pump. We’re now in the second phase, where autonomous agents can perform actions independently and interact with Web2 infrastructure like social media. Soon, Semantic AI will bring these agents on-chain and enter the third phase, enabling them to interact with Web3 assets directly.",
                      }),
                      i.jsx(v, {
                        children:
                          "The line between agents and applications will continue to blur. dApps will evolve into agents, and agents will become dApps. Today, we’re experimenting with agents that can perform simple actions like launching meme coins, but tomorrow, we’ll see agents with vastly expanded capabilities. What if agents could write, deploy, and update their own dApps? What if they could use Semantic AI to capture MEV for their own dApps? What if agents could trade or even sandwich against other agents? Or invest in the development of other dApps?",
                      }),
                      i.jsx(v, {
                        children:
                          "Together, we’re brewing an AI x Crypto primordial soup, from which the future of autonomous capitalism will emerge. The future of autonomous capitalism looks bright.",
                      }),
                      i.jsx(D, {
                        children: "Next: making asset-specific sequencing",
                      }),
                      i.jsx(U, {
                        src: "/blog/articles/A9/6.png",
                        alt: "Posting Image",
                      }),
                      i.jsx(v, {
                        children:
                          "Not only is the line between applications and agents becoming blurred, but the distinction between applications and assets is also fading. Many of the challenges facing today’s dApps also apply to assets. For instance, dApps suffer from liquidity fragmentation due to limited interoperability across different chains, and multi-chain assets—like $BITCOIN on Ethereum versus $BITCOIN on Base—face the same fragmentation. Similarly, dApps experience MEV leakage, a challenge that also impacts assets.",
                      }),
                      i.jsx(v, {
                        children:
                          "At Semantic AI, our team is building solutions for dApps to control their sequencing. We’re also experimenting with enabling dApps to delegate this right to the assets trading on their platforms. Imagine a future where memecoins not only internalize MEV revenue but also use it to fund various programs—whether purely financial, like liquidity incentives, or business-oriented, such as charitable donations or public goods funding. We’re excited to announce that Semantic AI has once again been selected for the Uniswap Hook Incubator program. After previously winning an award at ETH CC Hookathon with Degen Options, we’re now gearing up for our latest asset-specific sequencing experiment—stay tuned!",
                      }),
                    ],
                  }),
                  i.jsx("div", {
                    className: "flex justify-center",
                    children: i.jsxs(et, {
                      children: [
                        i.jsx(Ht, {
                          to: "/Blog",
                          children: i.jsx(tt, { children: "Back" }),
                        }),
                        i.jsx(Gt, {}),
                      ],
                    }),
                  }),
                ],
              }),
              i.jsx(Ft, {}),
            ],
          }),
          i.jsxs(Xt, {
            children: [
              i.jsx(Qt, { children: "You might also be interested ..." }),
              i.jsxs(Yt, {
                children: [i.jsx(An, {}), i.jsx(Rn, {}), i.jsx(Ti, {})],
              }),
            ],
          }),
        ],
      }),
      i.jsx(be, {}),
      i.jsx(je, {}),
    ],
  });
}
function rS() {
  const e = { fontFamily: "AthensClassic", fontSize: "20px", color: "#1930c7" };
  return i.jsxs(Bt, {
    children: [
      i.jsx(we, {}),
      i.jsxs(_t, {
        children: [
          i.jsxs(Vt, {
            children: [
              i.jsxs("div", {
                className: "title-bar",
                children: [
                  i.jsx("button", {
                    "aria-label": "Close",
                    className: "close",
                  }),
                  i.jsx("h1", { className: "title", style: e }),
                  i.jsx("button", {
                    "aria-label": "Resize",
                    className: "resize",
                  }),
                ],
              }),
              i.jsxs(Ut, {
                children: [
                  i.jsx(Wt, {
                    children:
                      "How do we make dApps great again with Application-Specific Sequencing",
                  }),
                  i.jsxs(Kt, {
                    children: [
                      i.jsx(Jt, {
                        src: "/blog/author-pfp/semanticteam.png",
                        alt: "Posting Image",
                      }),
                      " ",
                      i.jsxs(tn, {
                        children: [
                          " ",
                          i.jsx(en, {
                            href: "https://www.x.com/semanticlayer",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            children: "By Semantic Team",
                          }),
                          i.jsxs(Zt, {
                            children: [i.jsx("br", {}), "November 6th 1988"],
                          }),
                        ],
                      }),
                    ],
                  }),
                  i.jsx(qt, {}),
                  " ",
                  i.jsxs($t, {
                    children: [
                      i.jsx(U, {
                        src: "/blog/articles/A10/1.png",
                        alt: "Posting Image",
                        className: "!mt-0",
                      }),
                      i.jsx(v, {
                        children:
                          "Semantic AI is an Application-Specific Sequencing layer available to any dApp running on any execution layer, and the problems it solves go far beyond reducing toxic MEV.",
                      }),
                      i.jsx(v, {
                        children:
                          "Application-specific sequencing (ASS) allows developers to integrate customized transaction execution into their dApp, enabling a new generation of decentralized applications to flourish.",
                      }),
                      i.jsxs("div", {
                        className: "ml-4",
                        children: [
                          i.jsxs("div", {
                            className: "flex flex-row gap-4",
                            children: [
                              i.jsx("div", {
                                className: "text-xl text-deepblue",
                                children: "-",
                              }),
                              i.jsx(v, {
                                children:
                                  "The current paradigm of dApps consists mainly of front-ends and smart contracts, where actions are only triggered by an Externally Owned Account (EOA), not another smart contract. These smart contracts, which consist of the core program logic, are unaware of how transactions are ordered or executed, nor can the contracts programmably enforce any rule(s) regarding the transactions. The inability to programmatically enforce rules on incoming transactions has limited dApp development and impacts users’ experience. Some of the common limitations include the need of a keeper function, limiting MEV, poor transaction readability, and the inability to intercept hacker transactions seeking to exploit the protocol.",
                              }),
                            ],
                          }),
                          i.jsxs("div", {
                            className: "flex flex-row gap-4",
                            children: [
                              i.jsx("div", {
                                className: "text-xl text-deepblue",
                                children: "-",
                              }),
                              i.jsx(v, {
                                children:
                                  "Application-specific sequencing, reverentially referred to as “ASS”, will enable a new generation of dApps to be built and thrive. Granting dApps the ability to customize and take control of transaction execution will soon become table stakes. Semantic AI is the sequencing layer that helps connect dApps with different L1s and L2s, allowing dApps to achieve sequencing sovereignty. We are excited to explore what new capabilities Semantic AI can bring to the dApp layer.",
                              }),
                            ],
                          }),
                        ],
                      }),
                      i.jsx(v, {
                        children:
                          "First, let’s dive into the limitations of existing systems. Today’s dApps can’t observe transactions before they are executed by the L1 or L2 node. This is due to the unidirectional nature of the transaction supply chain.",
                      }),
                      i.jsx("div", {
                        className: "ml-4",
                        children: i.jsxs("div", {
                          className: "flex flex-row gap-4",
                          children: [
                            i.jsx("div", {
                              className: "text-xl text-deepblue",
                              children: "-",
                            }),
                            i.jsx(v, {
                              children:
                                "Whenever a user interacts with a dApp, the front-end specifies the initial parameters of the transaction. The user signs the transaction within their wallet, and the signed transaction is sent to a RPC node. The RPC node then sends the signed transaction to the block builder. The block builder will add the signed transaction into a block, which is then proposed and executed by the proposer before the block is validated. Notice that the dApp has no control in how the transaction is routed or executed during this entire process. While we are referencing Ethereum in our example, this limitation is common across other L1s and L2s, where the dApp (either the front-end or the smart contract) is not aware of users’ transactions and has no ability to affect or influence how transactions are executed.",
                            }),
                          ],
                        }),
                      }),
                      i.jsx(v, {
                        children:
                          "There are three major implications that stem from this:",
                      }),
                      i.jsxs("div", {
                        className: "ml-4",
                        children: [
                          i.jsxs("div", {
                            className: "flex flex-row gap-4",
                            children: [
                              i.jsx("div", {
                                className: "text-xl text-deepblue",
                                children: "-",
                              }),
                              i.jsxs("div", {
                                children: [
                                  i.jsx(D, {
                                    children:
                                      "Inability to Control Transaction Ordering",
                                  }),
                                  i.jsx(v, {
                                    children:
                                      "Whenever a user interacts with a dApp, the front-end specifies the initial parameters of the transaction. The user signs the transaction within their wallet, and the signed transaction is sent to a RPC node. The RPC node then sends the signed transaction to the block builder. The block builder will add the signed transaction into a block, which is then proposed and executed by the proposer before the block is validated. Notice that the dApp has no control in how the transaction is routed or executed during this entire process. While we are referencing Ethereum in our example, this limitation is common across other L1s and L2s, where the dApp (either the front-end or the smart contract) is not aware of users’ transactions and has no ability to affect or influence how transactions are executed.",
                                  }),
                                ],
                              }),
                            ],
                          }),
                          i.jsxs("div", {
                            className: "flex flex-row gap-4",
                            children: [
                              i.jsx("div", {
                                className: "text-xl text-deepblue",
                                children: "-",
                              }),
                              i.jsxs("div", {
                                children: [
                                  i.jsx(D, {
                                    children:
                                      "Inability to Implement Execution Policies",
                                  }),
                                  i.jsx(v, {
                                    children:
                                      "The second implication is that dApps cannot implement execution policies, which dictate what transactions can be executed under what condition. One utility provided by execution policies is ex-ante circuit breakers for protocols. Many protocols (especially DeFi applications) implement off-chain ex-post circuit breakers, where developers set up an off-chain script to monitor protocol behavior and suspend the protocol via specialized admin privileges. This especially holds true when exploitive activity is detected. However, those ex-post circuit breakers have several limitations and weaknesses. First, they only work after an initial exploit concludes, which can result in the entire TVL (Total Value Locked) of the protocol being compromised or drained. Second, they require off-chain infrastructure, which may not be in-sync with the execution layer. Third, it requires dApps to have built-in admin privileges for pausing the protocol, which is unaligned and undermines the decentralization ethos. These limitations can only be lifted if the dApp implements execution policies, whereby the policy is permissionlessly and trustlessly executed—in real-time, and in sync with the transaction and execution layers.",
                                  }),
                                ],
                              }),
                            ],
                          }),
                          i.jsxs("div", {
                            className: "flex flex-row gap-4",
                            children: [
                              i.jsx("div", {
                                className: "text-xl text-deepblue",
                                children: "-",
                              }),
                              i.jsxs("div", {
                                children: [
                                  i.jsx(D, {
                                    children:
                                      "Inability to Autonomously Execute Functions",
                                  }),
                                  i.jsx(v, {
                                    children:
                                      "The third implication is that dApps cannot autonomously execute functions. All functions in a smart contract need to be triggered by EOAs. In the current dApp development paradigm, keeper services are essential for triggering smart contracts conditionally. For example, yield farming requires keeper services to periodically harvest yield and compound rewards. Lending protocols need liquidation rewards to incentivize external accounts to liquidate risky lending positions. These keeper services are off-chain and are either centralized with admin privileges, or decentralized, but must include additional incentives. The inability for dApps to autonomously execute functions not only creates centralization risks, but also severely limits the types of dApps that can currently be built. We at Semantic AI hold the firm belief that crypto will be the native currency for AI agents living on the blockchain. But for that to happen, the very first step is to lift the current limitations and make it possible for smart contracts to autonomously execute functions.",
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                      i.jsxs(v, {
                        children: [
                          "Semantic AI addresses these three limitations with",
                          " ",
                          i.jsx(b, {
                            children: "Application-Specific Sequencing",
                          }),
                          ". Once integrated with Semantic AI, dApps can observe users’ transactions before they are executed and developers can impose sequencing rules on these incoming transactions.",
                        ],
                      }),
                      i.jsxs("div", {
                        className: "ml-4",
                        children: [
                          i.jsxs("div", {
                            className: "flex flex-row gap-4",
                            children: [
                              i.jsx("div", {
                                className: "text-xl text-deepblue",
                                children: "-",
                              }),
                              i.jsxs(v, {
                                children: [
                                  "Developers can craft",
                                  " ",
                                  i.jsx(b, {
                                    children:
                                      "verifiable sequencing rules (VSR)",
                                  }),
                                  " ",
                                  "and/or",
                                  " ",
                                  i.jsx(b, {
                                    children:
                                      "verifiable aggregation rules (VAR)",
                                  }),
                                  ", and deploy these rules to Semantic AI.",
                                ],
                              }),
                            ],
                          }),
                          i.jsxs("div", {
                            className: "flex flex-row gap-4",
                            children: [
                              i.jsx("div", {
                                className: "text-xl text-deepblue",
                                children: "-",
                              }),
                              i.jsx(v, {
                                children:
                                  "Think of these rules as “meta smart contracts” that specify how transactions interacting with smart contracts should be ordered and executed. In this new design paradigm, a dApp consists of its front-end, the smart contracts, and the verifiable sequencing and aggregation rules (VSRs and VARs). The front-end provides users a GUI for interacting with the dApp. After a user triggers actions on the front-end, the user signs the operation, which is broadcast to Semantic AI via API endpoints in the front-end. Semantic AI nodes then execute the sequencing and aggregation rules on the user’s operation, and the serialized operations are sent to the execution layer to be included in a block, whether it’s a block builder, sequencer, or validator.",
                              }),
                            ],
                          }),
                          i.jsx("div", {
                            className: "flex flex-row gap-4 pr-6",
                            children: i.jsx(U, {
                              src: "/blog/articles/A10/2.png",
                              alt: "Posting Image",
                              className: "!mt-0",
                            }),
                          }),
                          i.jsxs("div", {
                            className: "flex flex-row gap-4",
                            children: [
                              i.jsx("div", {
                                className: "text-xl text-deepblue",
                                children: "-",
                              }),
                              i.jsx(v, {
                                children:
                                  "Semantic AI serves as the verifiable backbone, ensuring the availability and immutability of these sequencing and aggregation rules. Not only does Semantic AI make application-specific sequencing possible, it also opens the door for a new generation of dApps to be built.",
                              }),
                            ],
                          }),
                        ],
                      }),
                      i.jsx(D, {
                        children: "Enabling the next generation of dApps",
                      }),
                      i.jsx(v, {
                        children:
                          "For the team at Semantic AI, the most exciting aspects about Application-Specific Sequencing doesn’t end in helping dApps capture MEV revenue. ASS creates a new design space for dApp developers and allows them to create new mechanisms through the combination of VARs and VSRs. A areas we’re excited to explore with developers include:",
                      }),
                      i.jsx(U, {
                        src: "/blog/articles/A10/3.gif",
                        alt: "Posting Image",
                        className: "!mt-0",
                      }),
                      i.jsxs("div", {
                        className: "ml-4",
                        children: [
                          i.jsxs("div", {
                            className: "flex flex-row gap-4",
                            children: [
                              i.jsx("div", {
                                className: "text-xl mt-1 text-deepblue",
                                children: "-",
                              }),
                              i.jsxs(v, {
                                className: "!mb-2",
                                children: [
                                  "dApps will be capable of generating",
                                  " ",
                                  i.jsx(b, {
                                    children: "revenue from order flow",
                                  }),
                                  ".",
                                ],
                              }),
                            ],
                          }),
                          i.jsx("div", {
                            className: "ml-6",
                            children: i.jsxs("div", {
                              className: "flex flex-row gap-4",
                              children: [
                                i.jsx("div", {
                                  className: "text-xl text-deepblue",
                                  children: "*",
                                }),
                                i.jsx(v, {
                                  className: "!mb-2",
                                  children:
                                    "Why is this so powerful? We can learn from Web2 history. Advertising changed the basic economics of websites because it enabled profiting from network effects. The more people that visit a website, the higher the advertising revenue, which further incentivizes good content that attracts more people in a feedback loop.",
                                }),
                              ],
                            }),
                          }),
                          i.jsx("div", {
                            className: "ml-6",
                            children: i.jsxs("div", {
                              className: "flex flex-row gap-4",
                              children: [
                                i.jsx("div", {
                                  className: "text-xl text-deepblue",
                                  children: "*",
                                }),
                                i.jsx(v, {
                                  children:
                                    "Similarly, order flow revenue will shift the economics and mechanism design landscape for dApps because it benefits from the network effects they create. The more people using the dApp, the greater the transaction volume; the greater the transaction volume, more dApps can generate order flow revenue. This further incentivizes developers to improve the user experience and add features to attract more people to use their protocol.",
                                }),
                              ],
                            }),
                          }),
                        ],
                      }),
                      i.jsxs("div", {
                        className: "ml-6",
                        children: [
                          i.jsxs("div", {
                            className: "flex flex-row gap-4",
                            children: [
                              i.jsx("div", {
                                className: "text-xl mt-1 text-deepblue",
                                children: "-",
                              }),
                              i.jsx(v, {
                                className: "!mb-2",
                                children:
                                  "Application-Specific Sequencing grants dApps the ability to execute autonomous operations.",
                              }),
                            ],
                          }),
                          i.jsx("div", {
                            className: "flex flex-row gap-4 pr-6",
                            children: i.jsx(U, {
                              src: "/blog/articles/A10/4.gif",
                              alt: "Posting Image",
                              className: "!mt-0",
                            }),
                          }),
                          i.jsx("div", {
                            className: "ml-6",
                            children: i.jsxs("div", {
                              className: "flex flex-row gap-4",
                              children: [
                                i.jsx("div", {
                                  className: "text-xl text-deepblue",
                                  children: "*",
                                }),
                                i.jsx(v, {
                                  className: "!mb-2",
                                  children:
                                    "As mentioned above, currently dApps can only be triggered by signed EOA transactions. This reduces dApps to passive market participants whose actions can only be triggered by external actors.",
                                }),
                              ],
                            }),
                          }),
                          i.jsx("div", {
                            className: "ml-6",
                            children: i.jsxs("div", {
                              className: "flex flex-row gap-4",
                              children: [
                                i.jsx("div", {
                                  className: "text-xl text-deepblue",
                                  children: "*",
                                }),
                                i.jsxs(v, {
                                  children: [
                                    "With Application-Specific Sequencing, dApps can be triggered by an autonomous agent that lives permissionlessly on chain. This enables an entirely new category of AI-agent powered dApps, where dApps can freely interact with other dApps on their own volition, using natively on-chain assets as a medium of exchange. Those dApps will enable",
                                    " ",
                                    i.jsx(b, {
                                      children: "autonomous capitalism",
                                    }),
                                    ". We at Semantic AI are internally incubating a project called Grug Bay, which experiments at the forefront of",
                                    i.jsx(b, {
                                      children: "autonomous capitalism",
                                    }),
                                    " by enabling peer-to-agent trading.",
                                  ],
                                }),
                              ],
                            }),
                          }),
                        ],
                      }),
                      i.jsxs("div", {
                        className: "ml-6",
                        children: [
                          i.jsxs("div", {
                            className: "flex flex-row gap-4",
                            children: [
                              i.jsx("div", {
                                className: "text-xl mt-1 text-deepblue",
                                children: "-",
                              }),
                              i.jsx(v, {
                                className: "!mb-2",
                                children:
                                  "dApps will have greater sovereignty over the execution layer.",
                              }),
                            ],
                          }),
                          i.jsx(U, {
                            src: "/blog/articles/A10/5.png",
                            alt: "Posting Image",
                            className: "!mt-0 mx-auto",
                          }),
                          i.jsx("div", {
                            className: "ml-6",
                            children: i.jsxs("div", {
                              className: "flex flex-row gap-4",
                              children: [
                                i.jsx("div", {
                                  className: "text-xl text-deepblue",
                                  children: "*",
                                }),
                                i.jsx(v, {
                                  className: "!mb-2",
                                  children:
                                    "In today’s dApp deployments, developers choose an execution layer (L1 or L2), deploy the smart contract on the host chain, and the assets and users are bonded to that execution layer. Expanding to new execution layers means redeploying smart contracts thereby fragmenting liquidity and their user base. Developers nowadays are under on-chain serfdom, where the fruits of their labor (dApp volumes) are tethered to whichever execution layer they choose to deploy.",
                                }),
                              ],
                            }),
                          }),
                          i.jsx("div", {
                            className: "ml-6",
                            children: i.jsxs("div", {
                              className: "flex flex-row gap-4",
                              children: [
                                i.jsx("div", {
                                  className: "text-xl text-deepblue",
                                  children: "*",
                                }),
                                i.jsx(v, {
                                  children:
                                    "With Application-Specific Sequencing, dApps become execution layer independent, and are free to execute users’ transactions and settle on any execution environment. In the future on-chain world, every dApp will be an aggregator, where user operations are forwarded and executed on the most optimized execution environment. dApps and users will have full mobility across different execution layers and true chain abstraction can be achieved by Application-Specific Sequencing. Application-specific sequencing is advancing the on-chain world from serfdom to capitalism, where free market competition incentivizes the entire stack, from dApps to execution layers.",
                                }),
                              ],
                            }),
                          }),
                        ],
                      }),
                      i.jsx(D, { children: "dApp First, User First" }),
                      i.jsx(v, {
                        children:
                          "Our founding team transitioned from smart contract auditing to building for the future. In our past life, we worked closely with dApp builders, in the trenches. We deeply understand the challenges and thrills of building consumer facing applications. Building dApps is challenging. Oftentimes it’s more than an engineering issue of who can write the best code, but also who can build the most useful and interesting application for their user base. Building dApps is also thrilling because the Web3 industry allows developers to directly engage with users and their community. This real-time feedback, whether critical or praise, makes up the most exciting part of building dApps and lets us improve at a faster pace than any other industry.",
                      }),
                      i.jsx(U, {
                        src: "/blog/articles/A10/6.png",
                        alt: "Posting Image",
                        className: "!mt-0",
                      }),
                      i.jsx(v, {
                        children:
                          "Semantic AI serves as Application-Specific Sequencing infrastructure. We are delighted to support innovative dApps enabled by ASS. We look forward to the potential of ASS that we have internally incubated two dApps, Grug Bay and Degen Options, both using Semantic AI under the hood. These two dApps are not possible without the execution autonomy offered by ASS and Semantic AI. To learn more about how Grug Bay and Degen Options utilize Semantic AI, follow us on our socials. We’ll be sharing more information and news about these protocols in the coming weeks.",
                      }),
                      i.jsx(D, { children: "Summary" }),
                      i.jsx(U, {
                        src: "/blog/articles/A10/7.gif",
                        alt: "Posting Image",
                        className: "!mt-0",
                      }),
                      i.jsxs(v, {
                        children: [
                          "Semantic AI introduces",
                          " ",
                          i.jsx(b, {
                            children: "Application-Specific Sequencing (ASS)",
                          }),
                          ", new infrastructure that empowers dApps to overcome the limitations of traditional decentralized applications. ASS empowers dApps and allows customized transaction execution, giving developers control over how transactions are ordered, executed, and aggregated. This marks a significant shift in dApp design, allowing for the implementation of verifiable sequencing rules (VSR) and verifiable aggregation rules (VAR), which enhance security, efficiency, and operational autonomy.",
                        ],
                      }),
                      i.jsx(v, {
                        children:
                          "The limitations of the current dApp paradigm—including the inability to control transaction ordering, enforce execution policies, or autonomously execute functions—are addressed by ASS. With ASS, dApps can protect against MEV (Maximal Extractible Value) leakage, implement real-time circuit breakers, and eliminate the need for off-chain keeper services, thus reducing centralization risks. This paves the way for a new generation of dApps that are more secure, flexible, and capable of performing autonomous operations.",
                      }),
                      i.jsxs(v, {
                        children: [
                          "Moreover, ASS introduces new business models for dApps, such as",
                          " ",
                          i.jsx(b, {
                            children: "generating revenue from order flow",
                          }),
                          ", which aligns the interests of developers and users and creates an incentivize for developers to continue building network effects. dApps can now achieve",
                          " ",
                          i.jsx(b, { children: "execution layer sovereignty" }),
                          ", making them independent of any specific blockchain and allowing seamless cross-chain functionality.",
                        ],
                      }),
                      i.jsxs(v, {
                        children: [
                          "Semantic AI serves as the backbone of this new shift in transaction sequencing, incubating projects like",
                          " ",
                          i.jsx(b, { children: "Grug Bay" }),
                          " and",
                          " ",
                          i.jsx(b, { children: "Degen Options" }),
                          ", which leverage ASS to unlock decentralized, AI-powered applications and advance the on-chain economy.",
                        ],
                      }),
                      i.jsx(v, {
                        children:
                          "By enabling customizable sequencing, ASS empowers developers to build innovative and user-first dApps, unlocking new possibilities for decentralized applications in the evolving Web3 universe.",
                      }),
                      i.jsx(D, { children: "Credits" }),
                      i.jsxs(v, {
                        children: [
                          " ",
                          "Our most sincere thanks to the folks who have contributed to this article (ordered alphabetically by last names): ",
                          i.jsx(b, {
                            children: i.jsx("a", {
                              href: "https://x.com/RyanSAdams",
                              target: "_blank",
                              rel: "noopener noreferrer",
                              children: "Ryan Sean Adams",
                            }),
                          }),
                          " ",
                          i.jsx(b, {
                            children: i.jsx("a", {
                              href: "https://x.com/0xkimberly",
                              target: "_blank",
                              rel: "noopener noreferrer",
                              children: "Kimberly Adams",
                            }),
                          }),
                          " ",
                          i.jsx(b, {
                            children: i.jsx("a", {
                              href: "https://x.com/sgallardo_9",
                              target: "_blank",
                              rel: "noopener noreferrer",
                              children: "Sergio Gallardo",
                            }),
                          }),
                          " ",
                          i.jsx(b, {
                            children: i.jsx("a", {
                              href: "https://x.com/VelvetMilkman",
                              target: "_blank",
                              rel: "noopener noreferrer",
                              children: "James Parillo",
                            }),
                          }),
                          " ",
                          i.jsx(b, {
                            children: i.jsx("a", {
                              href: "https://x.com/FloydCrypto",
                              target: "_blank",
                              rel: "noopener noreferrer",
                              children: "Floyd Perridon",
                            }),
                          }),
                          " ",
                          i.jsx(b, {
                            children: i.jsx("a", {
                              href: "https://x.com/ballsyalchemist",
                              target: "_blank",
                              rel: "noopener noreferrer",
                              children: "Yuki Yuminaga",
                            }),
                          }),
                        ],
                      }),
                    ],
                  }),
                  i.jsx("div", {
                    className: "flex justify-center",
                    children: i.jsxs(et, {
                      children: [
                        i.jsx(Ht, {
                          to: "/Blog",
                          children: i.jsx(tt, { children: "Back" }),
                        }),
                        i.jsx(Gt, {}),
                      ],
                    }),
                  }),
                ],
              }),
              i.jsx(Ft, {}),
            ],
          }),
          i.jsxs(Xt, {
            children: [
              i.jsx(Qt, { children: "You might also be interested ..." }),
              i.jsxs(Yt, {
                children: [i.jsx(Nu, {}), i.jsx(Tu, {}), i.jsx(Ti, {})],
              }),
            ],
          }),
        ],
      }),
      i.jsx(be, {}),
      i.jsx(je, {}),
    ],
  });
}
function oS() {
  const e = { fontFamily: "AthensClassic", fontSize: "20px", color: "#1930c7" };
  return i.jsxs(Bt, {
    children: [
      i.jsx(we, {}),
      i.jsxs(_t, {
        children: [
          i.jsxs(Vt, {
            children: [
              i.jsxs("div", {
                className: "title-bar",
                children: [
                  i.jsx("button", {
                    "aria-label": "Close",
                    className: "close",
                  }),
                  i.jsx("h1", { className: "title", style: e }),
                  i.jsx("button", {
                    "aria-label": "Resize",
                    className: "resize",
                  }),
                ],
              }),
              i.jsxs(Ut, {
                children: [
                  i.jsx(Wt, { children: "Introduction to Grug Bay" }),
                  i.jsxs(Kt, {
                    children: [
                      i.jsx(Jt, {
                        src: "/blog/author-pfp/semanticteam.png",
                        alt: "Posting Image",
                      }),
                      " ",
                      i.jsxs(tn, {
                        children: [
                          " ",
                          i.jsx(en, {
                            href: "https://www.x.com/semanticlayer",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            children: "By Semantic Team",
                          }),
                          i.jsxs(Zt, {
                            children: [i.jsx("br", {}), "November 25th 1988"],
                          }),
                        ],
                      }),
                    ],
                  }),
                  i.jsx(qt, {}),
                  " ",
                  i.jsxs($t, {
                    children: [
                      i.jsxs(v, {
                        children: [
                          i.jsx(b, { children: "TLDR;" }),
                          " Allocating airdrops, NFT mints, or anything that is scarce are meta-sequencing problems, and those are plagued by bots right now, creating an unfair playground for real users and destroying any form of community building. Semantic AI is incubating Grug Bay, an ecosystem project that solve the meta-sequencing problem by gatekeeping and sequencing scarce resources via on-chain AI agent. We are community-first and user-first, and you can interact with Grug Bay very soon to mint your membership in the IQ50 club on Berachain, if you can pass the proof-of-soul test. We envision protocols and memecoins that can use Grug Bay to build a sustainable community and foster a cohesive culture.",
                        ],
                      }),
                      i.jsx(D, {
                        children: "Pointsfi meta is a broken mechanism",
                      }),
                      i.jsx(v, {
                        className: "!mb-2",
                        children:
                          "The release of ChatGPT in 2023 captured both positive and negative attention. Many sussy teams just added AI to their protocol and saw it 10x. A wave of AI animal coins or AI meme coins also launched in 2023. However, beyond these less credible projects, some legitimate crypto AI infrastructure projects were also funded, with a focus on the supply side. By late 2023, people started to realize that AI agents were mainly confined to content generation, and interest in crypto x AI died down until $GOAT rekindled the spark. The story of $GOAT and Terminal of Truth (ToT) showed the potential of connecting agents and enabling them to perform actions like social media engagement. The first on-chain AI millionaire was thus made, though with a footnote—$GOAT wasn’t deployed but was only endorsed by ToT. Nevertheless, it reignited imaginations around AI’s potential. People once again began asking, “What if we allowed agents to act on-chain? What if AI agents became meme coin developers?”",
                      }),
                      i.jsx(U, {
                        src: "/blog/articles/A11/1.png",
                        alt: "Posting Image",
                      }),
                      i.jsx(v, {
                        className: "!text-center",
                        children:
                          '"Pointsfi usually evolve into a war between whales, sybils and real users"',
                      }),
                      i.jsx(D, {
                        children: "Similar toxic dynamics in NFT space",
                      }),
                      i.jsx(v, {
                        className: "!mb-2",
                        children:
                          "Similar toxic dynamic is also in the NFT allocation model. At mint, NFTs are released on a first-come, first-served basis, favoring those with sophisticated bots. In secondary markets, trading typically benefits the whales with a deep pocket. Access to NFTs is predominantly governed by speed and financial capacity—impersonal and transactional criteria that neglect the essential aspect of cultural alignment. This allocation model leads to a dilution of community spirit and cohesion and starkly contrasts with traditional community-building practices, where cultural gatekeeping preserves a community’s ethos by ensuring members share common values and goals.",
                      }),
                      i.jsx(U, {
                        src: "/blog/articles/A11/2.png",
                        alt: "Posting Image",
                      }),
                      i.jsx(v, {
                        className: "!text-center",
                        children:
                          '"(Right) Buck Bronco, fastest shooter in the mempool, who mints faster than anybody else. (Left) Bartholomew T. Moneybags, the whalest whale who will buy your entire collection."',
                      }),
                      i.jsx(D, {
                        children: "Both are macro-sequencing problems",
                      }),
                      i.jsx(v, {
                        children:
                          "On a meta level, both airdrop allocation and NFT minting are sequencing problem, just like front-running/back-running a swap or liquidation. All of those activities are sequencing problem because there is a scarce resource to be allocated, whether the scarce resource is blockspace, ownership in NFT, or airdrop allocation. The difference is that airdrop allocation and NFT minting are macro sequencing problems, where the ordering happens on non-sub-block level, and front-running/back-running are micro sequencing problems, where the ordering happens on sub-block level. But the commonality between those sequencing problems is that they all affects dApp users, and we must solve those sequencing problems to improve dApp user experience.",
                      }),
                      i.jsx(v, {
                        children:
                          "Semantic AI’s goal is to maximally empower the dApp developers to use whatever sequencing mechanism they prefer, and this includes the proof-of-soul mechanism used here in Grug Bay:",
                      }),
                      i.jsx(D, { children: "Introducing Proof-of-Soul" }),
                      i.jsx(v, {
                        className: "!mb-2",
                        children:
                          "Proof-of-soul is our solution for macro sequencing problem (and [REDACTED] is Semantic AI’s solution for micro sequencing problem). Unlike aforementioned allocation methods that favor the quickest or wealthiest participants, Proof-of-soul uses AI agents to assess cultural fit of its prospective users and allocate NFT mints/airdrops accordingly, based on the individual's understanding, appreciation, and alignment with the community's cultural values. Only those who genuinely align with the community’s ethos and successfully pass this proof-of-soul test are granted the privilege to purchase or mint NFTs.",
                      }),
                      i.jsx(U, {
                        src: "/blog/articles/A11/3.png",
                        alt: "Posting Image",
                      }),
                      i.jsx(v, {
                        className: "!text-center",
                        children: '"Defend your community with Proof of Soul"',
                      }),
                      i.jsx(v, {
                        children:
                          "With Proof-of-soul, we are realigning the interest between developers and genuine users and make those two groups working together on the same side for the same goal, which is to drive adoption for their community and technology. Proof-of-soul provides a practical and scalable way to implement cultural gatekeeping within communities. By ensuring new members are culturally aligned, proof-of-soul helps maintain the community's integrity and fosters a more cohesive group. Using Proof-of-soul to gatekeep NFT minting is only the start. As we build Grug Bay, developers are able to use Proof-of-soul to do much more, and the ultimate goal of Grug Bay is go beyond just “a silly NFT x AI experiment”, but to enable fully automated capitalism on-chain.",
                      }),
                      i.jsx(D, {
                        children: "IQ50 Collection: testing Proof-of-soul",
                      }),
                      i.jsx(v, {
                        className: "!mb-2",
                        children:
                          "To put proof-of-soul into test, we are launching the IQ50 Club collection, gate kept by the PoS mechanism. Unlike traditional NFT minting processes where speed or financial power dominate, gaining membership into the IQ50 Club requires users to converse with Grug, the on-chain AI agent, and convince Grug that they understand what it means to stay off the mid-curve. You have to be either on the left side of the curve, or on the right side of the curve (so you can successfully pretend that you are a true degen) to gain membership into the IQ50 Club.",
                      }),
                      i.jsx(U, {
                        src: "/blog/articles/A11/4.png",
                        alt: "Posting Image",
                      }),
                      i.jsx(v, {
                        className: "!text-center",
                        children:
                          '"Unironically it takes IQ 150 to pretend your are IQ 50"',
                      }),
                      i.jsx(v, {
                        children:
                          "Your conversation with Grug is open and recorded on-chain, ensuring transparency. Thus everyone can see how certain conversations or tactics can lead to a successful mint. However, you can't simply copy others' responses. Grug Bay is powered by Ritual, and model inference is handled by a decentralized Ritual network. Grug's interactions are non-deterministic, meaning the responses and questions vary, making it difficult to cheat. The threshold to prove your IQ50-ness fluctuates based on how many participants succeed in genuinely or convincingly portraying themselves as IQ50 members.",
                      }),
                      i.jsxs(v, {
                        children: [
                          "To prevent spam, you would need to deposit a small amount of ETH into the Grug Bay contract, and everyday you will earn Grug points, which can be spent to message Grug. You can also earn additional points by participating in our Galxe quests (coming soon) and daily tasks for additional opportunities to chat with Grug. More details will be released soon, and the easiest way to stay on top of everything is to follow @SemanticLayer on Twitter and join our discord:",
                          " ",
                          i.jsx(b, {
                            children: i.jsx("a", {
                              href: "https://discord.gg/semanticlayer",
                              children: "https://discord.gg/semanticlayer",
                            }),
                          }),
                        ],
                      }),
                      i.jsx(D, { children: "Available on Berachain" }),
                      i.jsx(v, {
                        children:
                          "Grug Bay is a bold experiment on crypto X AI, and we are glad to collaborate with an innovating community like Berachain. We have known the Berachain team for quite a while, and we are impressed by the level of innovativation and adverntruing spirit of the community. We see Berachain as the perfect place to experiment novel ideas such as Proof-of-Soul and [REDACTED], and we look forward to launch Grug Bay on Berachain later this year.",
                      }),
                      i.jsx(D, { children: "About Semantic AI" }),
                      i.jsx(v, {
                        children:
                          "Semantic AI is dedicated to creating a decentralized transaction sequencing platform that empowers applications with sequencing sovereignty. Our MAGA TX standard allows dApp developers to customize transaction execution and routing, enhancing user experiences and driving sustainable revenue. By enabling applications to implement tailored MEV policies and leverage advanced features, Semantic AI is transforming the transaction supply chain and promoting more equitable utilization of the blockspace.",
                      }),
                    ],
                  }),
                  i.jsx("div", {
                    className: "flex justify-center",
                    children: i.jsxs(et, {
                      children: [
                        i.jsx(Ht, {
                          to: "/Blog",
                          children: i.jsx(tt, { children: "Back" }),
                        }),
                        i.jsx(Gt, {}),
                      ],
                    }),
                  }),
                ],
              }),
              i.jsx(Ft, {}),
            ],
          }),
          i.jsxs(Xt, {
            children: [
              i.jsx(Qt, { children: "You might also be interested ..." }),
              i.jsxs(Yt, {
                children: [i.jsx(Pu, {}), i.jsx(dg, {}), i.jsx(Ti, {})],
              }),
            ],
          }),
        ],
      }),
      i.jsx(be, {}),
      i.jsx(je, {}),
    ],
  });
}
const sS = w.div.withConfig({ displayName: "HomeContainer" })([
  'display:flex;flex-direction:column;justify-content:center;align-items:center;background-color:#1930c7;background-image:url("/stars.png");',
]);
function aS() {
  return i.jsxs(sS, {
    children: [
      i.jsx(we, {}),
      i.jsx(ug, { title: "404", description: "Page not found" }),
      i.jsx(be, {}),
      i.jsx(je, {}),
    ],
  });
}
const lS = () => {
  const { pathname: e } = Ro();
  return (
    y.useEffect(() => {
      window.scrollTo(0, 0);
    }, [e]),
    null
  );
};
function cS() {
  return i.jsxs(B0, {
    children: [
      i.jsx(lS, {}),
      " ",
      i.jsxs(R0, {
        children: [
          i.jsx(fe, { path: "/", element: i.jsx(lb, {}) }),
          i.jsx(fe, { path: "/docs", element: i.jsx(wb, {}) }),
          i.jsx(fe, { path: "/blog", element: i.jsx(Bb, {}) }),
          i.jsx(fe, { path: "/jobs", element: i.jsx(nk, {}) }),
          i.jsx(fe, { path: "/dashboard", element: i.jsx(fk, {}) }),
          i.jsx(fe, { path: "/privacy", element: i.jsx(Rk, {}) }),
          i.jsx(fe, { path: "/tos", element: i.jsx(Xk, {}) }),
          i.jsx(fe, { path: "/blog/1", element: i.jsx(Qk, {}) }),
          i.jsx(fe, { path: "/blog/2", element: i.jsx(Yk, {}) }),
          i.jsx(fe, { path: "/blog/3", element: i.jsx(Kk, {}) }),
          i.jsx(fe, { path: "/blog/4", element: i.jsx(Jk, {}) }),
          i.jsx(fe, { path: "/blog/5", element: i.jsx(Zk, {}) }),
          i.jsx(fe, { path: "/blog/6", element: i.jsx(eS, {}) }),
          i.jsx(fe, { path: "/blog/7", element: i.jsx(tS, {}) }),
          i.jsx(fe, { path: "/blog/8", element: i.jsx(nS, {}) }),
          i.jsx(fe, { path: "/blog/9", element: i.jsx(iS, {}) }),
          i.jsx(fe, { path: "/blog/10", element: i.jsx(rS, {}) }),
          i.jsx(fe, { path: "/blog/11", element: i.jsx(oS, {}) }),
          i.jsx(fe, { path: "*", element: i.jsx(aS, {}) }),
        ],
      }),
    ],
  });
}
xl.createRoot(document.getElementById("root")).render(
  i.jsx(bn.StrictMode, { children: i.jsx(cS, {}) })
);
