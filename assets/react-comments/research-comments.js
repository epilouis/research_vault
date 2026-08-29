function I_(j) {
  return j && j.__esModule && Object.prototype.hasOwnProperty.call(j, "default") ? j.default : j;
}
var cE = { exports: {} }, ft = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var WT;
function Q_() {
  if (WT) return ft;
  WT = 1;
  var j = Symbol.for("react.element"), G = Symbol.for("react.portal"), U = Symbol.for("react.fragment"), dt = Symbol.for("react.strict_mode"), Ke = Symbol.for("react.profiler"), qe = Symbol.for("react.provider"), S = Symbol.for("react.context"), Ct = Symbol.for("react.forward_ref"), ye = Symbol.for("react.suspense"), J = Symbol.for("react.memo"), pt = Symbol.for("react.lazy"), ee = Symbol.iterator;
  function se(b) {
    return b === null || typeof b != "object" ? null : (b = ee && b[ee] || b["@@iterator"], typeof b == "function" ? b : null);
  }
  var te = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, Ue = Object.assign, Je = {};
  function rt(b, P, $e) {
    this.props = b, this.context = P, this.refs = Je, this.updater = $e || te;
  }
  rt.prototype.isReactComponent = {}, rt.prototype.setState = function(b, P) {
    if (typeof b != "object" && typeof b != "function" && b != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, b, P, "setState");
  }, rt.prototype.forceUpdate = function(b) {
    this.updater.enqueueForceUpdate(this, b, "forceUpdate");
  };
  function bn() {
  }
  bn.prototype = rt.prototype;
  function Yt(b, P, $e) {
    this.props = b, this.context = P, this.refs = Je, this.updater = $e || te;
  }
  var ze = Yt.prototype = new bn();
  ze.constructor = Yt, Ue(ze, rt.prototype), ze.isPureReactComponent = !0;
  var We = Array.isArray, Te = Object.prototype.hasOwnProperty, et = { current: null }, Fe = { key: !0, ref: !0, __self: !0, __source: !0 };
  function Pt(b, P, $e) {
    var je, at = {}, ut = null, it = null;
    if (P != null) for (je in P.ref !== void 0 && (it = P.ref), P.key !== void 0 && (ut = "" + P.key), P) Te.call(P, je) && !Fe.hasOwnProperty(je) && (at[je] = P[je]);
    var st = arguments.length - 2;
    if (st === 1) at.children = $e;
    else if (1 < st) {
      for (var ct = Array(st), Gt = 0; Gt < st; Gt++) ct[Gt] = arguments[Gt + 2];
      at.children = ct;
    }
    if (b && b.defaultProps) for (je in st = b.defaultProps, st) at[je] === void 0 && (at[je] = st[je]);
    return { $$typeof: j, type: b, key: ut, ref: it, props: at, _owner: et.current };
  }
  function Ae(b, P) {
    return { $$typeof: j, type: b.type, key: P, ref: b.ref, props: b.props, _owner: b._owner };
  }
  function Oe(b) {
    return typeof b == "object" && b !== null && b.$$typeof === j;
  }
  function De(b) {
    var P = { "=": "=0", ":": "=2" };
    return "$" + b.replace(/[=:]/g, function($e) {
      return P[$e];
    });
  }
  var Ge = /\/+/g;
  function Le(b, P) {
    return typeof b == "object" && b !== null && b.key != null ? De("" + b.key) : P.toString(36);
  }
  function Zt(b, P, $e, je, at) {
    var ut = typeof b;
    (ut === "undefined" || ut === "boolean") && (b = null);
    var it = !1;
    if (b === null) it = !0;
    else switch (ut) {
      case "string":
      case "number":
        it = !0;
        break;
      case "object":
        switch (b.$$typeof) {
          case j:
          case G:
            it = !0;
        }
    }
    if (it) return it = b, at = at(it), b = je === "" ? "." + Le(it, 0) : je, We(at) ? ($e = "", b != null && ($e = b.replace(Ge, "$&/") + "/"), Zt(at, P, $e, "", function(Gt) {
      return Gt;
    })) : at != null && (Oe(at) && (at = Ae(at, $e + (!at.key || it && it.key === at.key ? "" : ("" + at.key).replace(Ge, "$&/") + "/") + b)), P.push(at)), 1;
    if (it = 0, je = je === "" ? "." : je + ":", We(b)) for (var st = 0; st < b.length; st++) {
      ut = b[st];
      var ct = je + Le(ut, st);
      it += Zt(ut, P, $e, ct, at);
    }
    else if (ct = se(b), typeof ct == "function") for (b = ct.call(b), st = 0; !(ut = b.next()).done; ) ut = ut.value, ct = je + Le(ut, st++), it += Zt(ut, P, $e, ct, at);
    else if (ut === "object") throw P = String(b), Error("Objects are not valid as a React child (found: " + (P === "[object Object]" ? "object with keys {" + Object.keys(b).join(", ") + "}" : P) + "). If you meant to render a collection of children, use an array instead.");
    return it;
  }
  function jt(b, P, $e) {
    if (b == null) return b;
    var je = [], at = 0;
    return Zt(b, je, "", "", function(ut) {
      return P.call($e, ut, at++);
    }), je;
  }
  function Ot(b) {
    if (b._status === -1) {
      var P = b._result;
      P = P(), P.then(function($e) {
        (b._status === 0 || b._status === -1) && (b._status = 1, b._result = $e);
      }, function($e) {
        (b._status === 0 || b._status === -1) && (b._status = 2, b._result = $e);
      }), b._status === -1 && (b._status = 0, b._result = P);
    }
    if (b._status === 1) return b._result.default;
    throw b._result;
  }
  var Se = { current: null }, X = { transition: null }, Re = { ReactCurrentDispatcher: Se, ReactCurrentBatchConfig: X, ReactCurrentOwner: et };
  function re() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return ft.Children = { map: jt, forEach: function(b, P, $e) {
    jt(b, function() {
      P.apply(this, arguments);
    }, $e);
  }, count: function(b) {
    var P = 0;
    return jt(b, function() {
      P++;
    }), P;
  }, toArray: function(b) {
    return jt(b, function(P) {
      return P;
    }) || [];
  }, only: function(b) {
    if (!Oe(b)) throw Error("React.Children.only expected to receive a single React element child.");
    return b;
  } }, ft.Component = rt, ft.Fragment = U, ft.Profiler = Ke, ft.PureComponent = Yt, ft.StrictMode = dt, ft.Suspense = ye, ft.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Re, ft.act = re, ft.cloneElement = function(b, P, $e) {
    if (b == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + b + ".");
    var je = Ue({}, b.props), at = b.key, ut = b.ref, it = b._owner;
    if (P != null) {
      if (P.ref !== void 0 && (ut = P.ref, it = et.current), P.key !== void 0 && (at = "" + P.key), b.type && b.type.defaultProps) var st = b.type.defaultProps;
      for (ct in P) Te.call(P, ct) && !Fe.hasOwnProperty(ct) && (je[ct] = P[ct] === void 0 && st !== void 0 ? st[ct] : P[ct]);
    }
    var ct = arguments.length - 2;
    if (ct === 1) je.children = $e;
    else if (1 < ct) {
      st = Array(ct);
      for (var Gt = 0; Gt < ct; Gt++) st[Gt] = arguments[Gt + 2];
      je.children = st;
    }
    return { $$typeof: j, type: b.type, key: at, ref: ut, props: je, _owner: it };
  }, ft.createContext = function(b) {
    return b = { $$typeof: S, _currentValue: b, _currentValue2: b, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, b.Provider = { $$typeof: qe, _context: b }, b.Consumer = b;
  }, ft.createElement = Pt, ft.createFactory = function(b) {
    var P = Pt.bind(null, b);
    return P.type = b, P;
  }, ft.createRef = function() {
    return { current: null };
  }, ft.forwardRef = function(b) {
    return { $$typeof: Ct, render: b };
  }, ft.isValidElement = Oe, ft.lazy = function(b) {
    return { $$typeof: pt, _payload: { _status: -1, _result: b }, _init: Ot };
  }, ft.memo = function(b, P) {
    return { $$typeof: J, type: b, compare: P === void 0 ? null : P };
  }, ft.startTransition = function(b) {
    var P = X.transition;
    X.transition = {};
    try {
      b();
    } finally {
      X.transition = P;
    }
  }, ft.unstable_act = re, ft.useCallback = function(b, P) {
    return Se.current.useCallback(b, P);
  }, ft.useContext = function(b) {
    return Se.current.useContext(b);
  }, ft.useDebugValue = function() {
  }, ft.useDeferredValue = function(b) {
    return Se.current.useDeferredValue(b);
  }, ft.useEffect = function(b, P) {
    return Se.current.useEffect(b, P);
  }, ft.useId = function() {
    return Se.current.useId();
  }, ft.useImperativeHandle = function(b, P, $e) {
    return Se.current.useImperativeHandle(b, P, $e);
  }, ft.useInsertionEffect = function(b, P) {
    return Se.current.useInsertionEffect(b, P);
  }, ft.useLayoutEffect = function(b, P) {
    return Se.current.useLayoutEffect(b, P);
  }, ft.useMemo = function(b, P) {
    return Se.current.useMemo(b, P);
  }, ft.useReducer = function(b, P, $e) {
    return Se.current.useReducer(b, P, $e);
  }, ft.useRef = function(b) {
    return Se.current.useRef(b);
  }, ft.useState = function(b) {
    return Se.current.useState(b);
  }, ft.useSyncExternalStore = function(b, P, $e) {
    return Se.current.useSyncExternalStore(b, P, $e);
  }, ft.useTransition = function() {
    return Se.current.useTransition();
  }, ft.version = "18.3.1", ft;
}
var Zp = { exports: {} };
/**
 * @license React
 * react.development.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
Zp.exports;
var GT;
function W_() {
  return GT || (GT = 1, function(j, G) {
    process.env.NODE_ENV !== "production" && function() {
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(new Error());
      var U = "18.3.1", dt = Symbol.for("react.element"), Ke = Symbol.for("react.portal"), qe = Symbol.for("react.fragment"), S = Symbol.for("react.strict_mode"), Ct = Symbol.for("react.profiler"), ye = Symbol.for("react.provider"), J = Symbol.for("react.context"), pt = Symbol.for("react.forward_ref"), ee = Symbol.for("react.suspense"), se = Symbol.for("react.suspense_list"), te = Symbol.for("react.memo"), Ue = Symbol.for("react.lazy"), Je = Symbol.for("react.offscreen"), rt = Symbol.iterator, bn = "@@iterator";
      function Yt(h) {
        if (h === null || typeof h != "object")
          return null;
        var C = rt && h[rt] || h[bn];
        return typeof C == "function" ? C : null;
      }
      var ze = {
        /**
         * @internal
         * @type {ReactComponent}
         */
        current: null
      }, We = {
        transition: null
      }, Te = {
        current: null,
        // Used to reproduce behavior of `batchedUpdates` in legacy mode.
        isBatchingLegacy: !1,
        didScheduleLegacyUpdate: !1
      }, et = {
        /**
         * @internal
         * @type {ReactComponent}
         */
        current: null
      }, Fe = {}, Pt = null;
      function Ae(h) {
        Pt = h;
      }
      Fe.setExtraStackFrame = function(h) {
        Pt = h;
      }, Fe.getCurrentStack = null, Fe.getStackAddendum = function() {
        var h = "";
        Pt && (h += Pt);
        var C = Fe.getCurrentStack;
        return C && (h += C() || ""), h;
      };
      var Oe = !1, De = !1, Ge = !1, Le = !1, Zt = !1, jt = {
        ReactCurrentDispatcher: ze,
        ReactCurrentBatchConfig: We,
        ReactCurrentOwner: et
      };
      jt.ReactDebugCurrentFrame = Fe, jt.ReactCurrentActQueue = Te;
      function Ot(h) {
        {
          for (var C = arguments.length, N = new Array(C > 1 ? C - 1 : 0), A = 1; A < C; A++)
            N[A - 1] = arguments[A];
          X("warn", h, N);
        }
      }
      function Se(h) {
        {
          for (var C = arguments.length, N = new Array(C > 1 ? C - 1 : 0), A = 1; A < C; A++)
            N[A - 1] = arguments[A];
          X("error", h, N);
        }
      }
      function X(h, C, N) {
        {
          var A = jt.ReactDebugCurrentFrame, q = A.getStackAddendum();
          q !== "" && (C += "%s", N = N.concat([q]));
          var be = N.map(function(ne) {
            return String(ne);
          });
          be.unshift("Warning: " + C), Function.prototype.apply.call(console[h], console, be);
        }
      }
      var Re = {};
      function re(h, C) {
        {
          var N = h.constructor, A = N && (N.displayName || N.name) || "ReactClass", q = A + "." + C;
          if (Re[q])
            return;
          Se("Can't call %s on a component that is not yet mounted. This is a no-op, but it might indicate a bug in your application. Instead, assign to `this.state` directly or define a `state = {};` class property with the desired state in the %s component.", C, A), Re[q] = !0;
        }
      }
      var b = {
        /**
         * Checks whether or not this composite component is mounted.
         * @param {ReactClass} publicInstance The instance we want to test.
         * @return {boolean} True if mounted, false otherwise.
         * @protected
         * @final
         */
        isMounted: function(h) {
          return !1;
        },
        /**
         * Forces an update. This should only be invoked when it is known with
         * certainty that we are **not** in a DOM transaction.
         *
         * You may want to call this when you know that some deeper aspect of the
         * component's state has changed but `setState` was not called.
         *
         * This will not invoke `shouldComponentUpdate`, but it will invoke
         * `componentWillUpdate` and `componentDidUpdate`.
         *
         * @param {ReactClass} publicInstance The instance that should rerender.
         * @param {?function} callback Called after component is updated.
         * @param {?string} callerName name of the calling function in the public API.
         * @internal
         */
        enqueueForceUpdate: function(h, C, N) {
          re(h, "forceUpdate");
        },
        /**
         * Replaces all of the state. Always use this or `setState` to mutate state.
         * You should treat `this.state` as immutable.
         *
         * There is no guarantee that `this.state` will be immediately updated, so
         * accessing `this.state` after calling this method may return the old value.
         *
         * @param {ReactClass} publicInstance The instance that should rerender.
         * @param {object} completeState Next state.
         * @param {?function} callback Called after component is updated.
         * @param {?string} callerName name of the calling function in the public API.
         * @internal
         */
        enqueueReplaceState: function(h, C, N, A) {
          re(h, "replaceState");
        },
        /**
         * Sets a subset of the state. This only exists because _pendingState is
         * internal. This provides a merging strategy that is not available to deep
         * properties which is confusing. TODO: Expose pendingState or don't use it
         * during the merge.
         *
         * @param {ReactClass} publicInstance The instance that should rerender.
         * @param {object} partialState Next partial state to be merged with state.
         * @param {?function} callback Called after component is updated.
         * @param {?string} Name of the calling function in the public API.
         * @internal
         */
        enqueueSetState: function(h, C, N, A) {
          re(h, "setState");
        }
      }, P = Object.assign, $e = {};
      Object.freeze($e);
      function je(h, C, N) {
        this.props = h, this.context = C, this.refs = $e, this.updater = N || b;
      }
      je.prototype.isReactComponent = {}, je.prototype.setState = function(h, C) {
        if (typeof h != "object" && typeof h != "function" && h != null)
          throw new Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
        this.updater.enqueueSetState(this, h, C, "setState");
      }, je.prototype.forceUpdate = function(h) {
        this.updater.enqueueForceUpdate(this, h, "forceUpdate");
      };
      {
        var at = {
          isMounted: ["isMounted", "Instead, make sure to clean up subscriptions and pending requests in componentWillUnmount to prevent memory leaks."],
          replaceState: ["replaceState", "Refactor your code to use setState instead (see https://github.com/facebook/react/issues/3236)."]
        }, ut = function(h, C) {
          Object.defineProperty(je.prototype, h, {
            get: function() {
              Ot("%s(...) is deprecated in plain JavaScript React classes. %s", C[0], C[1]);
            }
          });
        };
        for (var it in at)
          at.hasOwnProperty(it) && ut(it, at[it]);
      }
      function st() {
      }
      st.prototype = je.prototype;
      function ct(h, C, N) {
        this.props = h, this.context = C, this.refs = $e, this.updater = N || b;
      }
      var Gt = ct.prototype = new st();
      Gt.constructor = ct, P(Gt, je.prototype), Gt.isPureReactComponent = !0;
      function zn() {
        var h = {
          current: null
        };
        return Object.seal(h), h;
      }
      var oa = Array.isArray;
      function _n(h) {
        return oa(h);
      }
      function or(h) {
        {
          var C = typeof Symbol == "function" && Symbol.toStringTag, N = C && h[Symbol.toStringTag] || h.constructor.name || "Object";
          return N;
        }
      }
      function br(h) {
        try {
          return Qr(h), !1;
        } catch {
          return !0;
        }
      }
      function Qr(h) {
        return "" + h;
      }
      function La(h) {
        if (br(h))
          return Se("The provided key is an unsupported type %s. This value must be coerced to a string before before using it here.", or(h)), Qr(h);
      }
      function Vl(h, C, N) {
        var A = h.displayName;
        if (A)
          return A;
        var q = C.displayName || C.name || "";
        return q !== "" ? N + "(" + q + ")" : N;
      }
      function Ki(h) {
        return h.displayName || "Context";
      }
      function tr(h) {
        if (h == null)
          return null;
        if (typeof h.tag == "number" && Se("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), typeof h == "function")
          return h.displayName || h.name || null;
        if (typeof h == "string")
          return h;
        switch (h) {
          case qe:
            return "Fragment";
          case Ke:
            return "Portal";
          case Ct:
            return "Profiler";
          case S:
            return "StrictMode";
          case ee:
            return "Suspense";
          case se:
            return "SuspenseList";
        }
        if (typeof h == "object")
          switch (h.$$typeof) {
            case J:
              var C = h;
              return Ki(C) + ".Consumer";
            case ye:
              var N = h;
              return Ki(N._context) + ".Provider";
            case pt:
              return Vl(h, h.render, "ForwardRef");
            case te:
              var A = h.displayName || null;
              return A !== null ? A : tr(h.type) || "Memo";
            case Ue: {
              var q = h, be = q._payload, ne = q._init;
              try {
                return tr(ne(be));
              } catch {
                return null;
              }
            }
          }
        return null;
      }
      var Dn = Object.prototype.hasOwnProperty, sr = {
        key: !0,
        ref: !0,
        __self: !0,
        __source: !0
      }, _r, yi, Pn;
      Pn = {};
      function Wr(h) {
        if (Dn.call(h, "ref")) {
          var C = Object.getOwnPropertyDescriptor(h, "ref").get;
          if (C && C.isReactWarning)
            return !1;
        }
        return h.ref !== void 0;
      }
      function Ia(h) {
        if (Dn.call(h, "key")) {
          var C = Object.getOwnPropertyDescriptor(h, "key").get;
          if (C && C.isReactWarning)
            return !1;
        }
        return h.key !== void 0;
      }
      function gi(h, C) {
        var N = function() {
          _r || (_r = !0, Se("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", C));
        };
        N.isReactWarning = !0, Object.defineProperty(h, "key", {
          get: N,
          configurable: !0
        });
      }
      function Pl(h, C) {
        var N = function() {
          yi || (yi = !0, Se("%s: `ref` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", C));
        };
        N.isReactWarning = !0, Object.defineProperty(h, "ref", {
          get: N,
          configurable: !0
        });
      }
      function K(h) {
        if (typeof h.ref == "string" && et.current && h.__self && et.current.stateNode !== h.__self) {
          var C = tr(et.current.type);
          Pn[C] || (Se('Component "%s" contains the string ref "%s". Support for string refs will be removed in a future major release. This case cannot be automatically converted to an arrow function. We ask you to manually fix this case by using useRef() or createRef() instead. Learn more about using refs safely here: https://reactjs.org/link/strict-mode-string-ref', C, h.ref), Pn[C] = !0);
        }
      }
      var Ce = function(h, C, N, A, q, be, ne) {
        var Ne = {
          // This tag allows us to uniquely identify this as a React Element
          $$typeof: dt,
          // Built-in properties that belong on the element
          type: h,
          key: C,
          ref: N,
          props: ne,
          // Record the component responsible for creating this element.
          _owner: be
        };
        return Ne._store = {}, Object.defineProperty(Ne._store, "validated", {
          configurable: !1,
          enumerable: !1,
          writable: !0,
          value: !1
        }), Object.defineProperty(Ne, "_self", {
          configurable: !1,
          enumerable: !1,
          writable: !1,
          value: A
        }), Object.defineProperty(Ne, "_source", {
          configurable: !1,
          enumerable: !1,
          writable: !1,
          value: q
        }), Object.freeze && (Object.freeze(Ne.props), Object.freeze(Ne)), Ne;
      };
      function tt(h, C, N) {
        var A, q = {}, be = null, ne = null, Ne = null, nt = null;
        if (C != null) {
          Wr(C) && (ne = C.ref, K(C)), Ia(C) && (La(C.key), be = "" + C.key), Ne = C.__self === void 0 ? null : C.__self, nt = C.__source === void 0 ? null : C.__source;
          for (A in C)
            Dn.call(C, A) && !sr.hasOwnProperty(A) && (q[A] = C[A]);
        }
        var St = arguments.length - 2;
        if (St === 1)
          q.children = N;
        else if (St > 1) {
          for (var Bt = Array(St), zt = 0; zt < St; zt++)
            Bt[zt] = arguments[zt + 2];
          Object.freeze && Object.freeze(Bt), q.children = Bt;
        }
        if (h && h.defaultProps) {
          var Xe = h.defaultProps;
          for (A in Xe)
            q[A] === void 0 && (q[A] = Xe[A]);
        }
        if (be || ne) {
          var Ut = typeof h == "function" ? h.displayName || h.name || "Unknown" : h;
          be && gi(q, Ut), ne && Pl(q, Ut);
        }
        return Ce(h, be, ne, Ne, nt, et.current, q);
      }
      function Lt(h, C) {
        var N = Ce(h.type, C, h.ref, h._self, h._source, h._owner, h.props);
        return N;
      }
      function qt(h, C, N) {
        if (h == null)
          throw new Error("React.cloneElement(...): The argument must be a React element, but you passed " + h + ".");
        var A, q = P({}, h.props), be = h.key, ne = h.ref, Ne = h._self, nt = h._source, St = h._owner;
        if (C != null) {
          Wr(C) && (ne = C.ref, St = et.current), Ia(C) && (La(C.key), be = "" + C.key);
          var Bt;
          h.type && h.type.defaultProps && (Bt = h.type.defaultProps);
          for (A in C)
            Dn.call(C, A) && !sr.hasOwnProperty(A) && (C[A] === void 0 && Bt !== void 0 ? q[A] = Bt[A] : q[A] = C[A]);
        }
        var zt = arguments.length - 2;
        if (zt === 1)
          q.children = N;
        else if (zt > 1) {
          for (var Xe = Array(zt), Ut = 0; Ut < zt; Ut++)
            Xe[Ut] = arguments[Ut + 2];
          q.children = Xe;
        }
        return Ce(h.type, be, ne, Ne, nt, St, q);
      }
      function on(h) {
        return typeof h == "object" && h !== null && h.$$typeof === dt;
      }
      var Jt = ".", nr = ":";
      function ln(h) {
        var C = /[=:]/g, N = {
          "=": "=0",
          ":": "=2"
        }, A = h.replace(C, function(q) {
          return N[q];
        });
        return "$" + A;
      }
      var It = !1, sn = /\/+/g;
      function Si(h) {
        return h.replace(sn, "$&/");
      }
      function sa(h, C) {
        return typeof h == "object" && h !== null && h.key != null ? (La(h.key), ln("" + h.key)) : C.toString(36);
      }
      function Ei(h, C, N, A, q) {
        var be = typeof h;
        (be === "undefined" || be === "boolean") && (h = null);
        var ne = !1;
        if (h === null)
          ne = !0;
        else
          switch (be) {
            case "string":
            case "number":
              ne = !0;
              break;
            case "object":
              switch (h.$$typeof) {
                case dt:
                case Ke:
                  ne = !0;
              }
          }
        if (ne) {
          var Ne = h, nt = q(Ne), St = A === "" ? Jt + sa(Ne, 0) : A;
          if (_n(nt)) {
            var Bt = "";
            St != null && (Bt = Si(St) + "/"), Ei(nt, C, Bt, "", function(Xf) {
              return Xf;
            });
          } else nt != null && (on(nt) && (nt.key && (!Ne || Ne.key !== nt.key) && La(nt.key), nt = Lt(
            nt,
            // Keep both the (mapped) and old keys if they differ, just as
            // traverseAllChildren used to do for objects as children
            N + // $FlowFixMe Flow incorrectly thinks React.Portal doesn't have a key
            (nt.key && (!Ne || Ne.key !== nt.key) ? (
              // $FlowFixMe Flow incorrectly thinks existing element's key can be a number
              // eslint-disable-next-line react-internal/safe-string-coercion
              Si("" + nt.key) + "/"
            ) : "") + St
          )), C.push(nt));
          return 1;
        }
        var zt, Xe, Ut = 0, en = A === "" ? Jt : A + nr;
        if (_n(h))
          for (var sl = 0; sl < h.length; sl++)
            zt = h[sl], Xe = en + sa(zt, sl), Ut += Ei(zt, C, N, Xe, q);
        else {
          var Bo = Yt(h);
          if (typeof Bo == "function") {
            var bi = h;
            Bo === bi.entries && (It || Ot("Using Maps as children is not supported. Use an array of keyed ReactElements instead."), It = !0);
            for (var $o = Bo.call(bi), Gl, qf = 0; !(Gl = $o.next()).done; )
              zt = Gl.value, Xe = en + sa(zt, qf++), Ut += Ei(zt, C, N, Xe, q);
          } else if (be === "object") {
            var uc = String(h);
            throw new Error("Objects are not valid as a React child (found: " + (uc === "[object Object]" ? "object with keys {" + Object.keys(h).join(", ") + "}" : uc) + "). If you meant to render a collection of children, use an array instead.");
          }
        }
        return Ut;
      }
      function Bl(h, C, N) {
        if (h == null)
          return h;
        var A = [], q = 0;
        return Ei(h, A, "", "", function(be) {
          return C.call(N, be, q++);
        }), A;
      }
      function Js(h) {
        var C = 0;
        return Bl(h, function() {
          C++;
        }), C;
      }
      function No(h, C, N) {
        Bl(h, function() {
          C.apply(this, arguments);
        }, N);
      }
      function Mo(h) {
        return Bl(h, function(C) {
          return C;
        }) || [];
      }
      function zo(h) {
        if (!on(h))
          throw new Error("React.Children.only expected to receive a single React element child.");
        return h;
      }
      function Uo(h) {
        var C = {
          $$typeof: J,
          // As a workaround to support multiple concurrent renderers, we categorize
          // some renderers as primary and others as secondary. We only expect
          // there to be two concurrent renderers at most: React Native (primary) and
          // Fabric (secondary); React DOM (primary) and React ART (secondary).
          // Secondary renderers store their context values on separate fields.
          _currentValue: h,
          _currentValue2: h,
          // Used to track how many concurrent renderers this context currently
          // supports within in a single renderer. Such as parallel server rendering.
          _threadCount: 0,
          // These are circular
          Provider: null,
          Consumer: null,
          // Add these to use same hidden class in VM as ServerContext
          _defaultValue: null,
          _globalName: null
        };
        C.Provider = {
          $$typeof: ye,
          _context: C
        };
        var N = !1, A = !1, q = !1;
        {
          var be = {
            $$typeof: J,
            _context: C
          };
          Object.defineProperties(be, {
            Provider: {
              get: function() {
                return A || (A = !0, Se("Rendering <Context.Consumer.Provider> is not supported and will be removed in a future major release. Did you mean to render <Context.Provider> instead?")), C.Provider;
              },
              set: function(ne) {
                C.Provider = ne;
              }
            },
            _currentValue: {
              get: function() {
                return C._currentValue;
              },
              set: function(ne) {
                C._currentValue = ne;
              }
            },
            _currentValue2: {
              get: function() {
                return C._currentValue2;
              },
              set: function(ne) {
                C._currentValue2 = ne;
              }
            },
            _threadCount: {
              get: function() {
                return C._threadCount;
              },
              set: function(ne) {
                C._threadCount = ne;
              }
            },
            Consumer: {
              get: function() {
                return N || (N = !0, Se("Rendering <Context.Consumer.Consumer> is not supported and will be removed in a future major release. Did you mean to render <Context.Consumer> instead?")), C.Consumer;
              }
            },
            displayName: {
              get: function() {
                return C.displayName;
              },
              set: function(ne) {
                q || (Ot("Setting `displayName` on Context.Consumer has no effect. You should set it directly on the context with Context.displayName = '%s'.", ne), q = !0);
              }
            }
          }), C.Consumer = be;
        }
        return C._currentRenderer = null, C._currentRenderer2 = null, C;
      }
      var Gr = -1, ca = 0, Dr = 1, Zi = 2;
      function Ci(h) {
        if (h._status === Gr) {
          var C = h._result, N = C();
          if (N.then(function(be) {
            if (h._status === ca || h._status === Gr) {
              var ne = h;
              ne._status = Dr, ne._result = be;
            }
          }, function(be) {
            if (h._status === ca || h._status === Gr) {
              var ne = h;
              ne._status = Zi, ne._result = be;
            }
          }), h._status === Gr) {
            var A = h;
            A._status = ca, A._result = N;
          }
        }
        if (h._status === Dr) {
          var q = h._result;
          return q === void 0 && Se(`lazy: Expected the result of a dynamic import() call. Instead received: %s

Your code should look like: 
  const MyComponent = lazy(() => import('./MyComponent'))

Did you accidentally put curly braces around the import?`, q), "default" in q || Se(`lazy: Expected the result of a dynamic import() call. Instead received: %s

Your code should look like: 
  const MyComponent = lazy(() => import('./MyComponent'))`, q), q.default;
        } else
          throw h._result;
      }
      function Ji(h) {
        var C = {
          // We use these fields to store the result.
          _status: Gr,
          _result: h
        }, N = {
          $$typeof: Ue,
          _payload: C,
          _init: Ci
        };
        {
          var A, q;
          Object.defineProperties(N, {
            defaultProps: {
              configurable: !0,
              get: function() {
                return A;
              },
              set: function(be) {
                Se("React.lazy(...): It is not supported to assign `defaultProps` to a lazy component import. Either specify them where the component is defined, or create a wrapping component around it."), A = be, Object.defineProperty(N, "defaultProps", {
                  enumerable: !0
                });
              }
            },
            propTypes: {
              configurable: !0,
              get: function() {
                return q;
              },
              set: function(be) {
                Se("React.lazy(...): It is not supported to assign `propTypes` to a lazy component import. Either specify them where the component is defined, or create a wrapping component around it."), q = be, Object.defineProperty(N, "propTypes", {
                  enumerable: !0
                });
              }
            }
          });
        }
        return N;
      }
      function el(h) {
        h != null && h.$$typeof === te ? Se("forwardRef requires a render function but received a `memo` component. Instead of forwardRef(memo(...)), use memo(forwardRef(...)).") : typeof h != "function" ? Se("forwardRef requires a render function but was given %s.", h === null ? "null" : typeof h) : h.length !== 0 && h.length !== 2 && Se("forwardRef render functions accept exactly two parameters: props and ref. %s", h.length === 1 ? "Did you forget to use the ref parameter?" : "Any additional parameter will be undefined."), h != null && (h.defaultProps != null || h.propTypes != null) && Se("forwardRef render functions do not support propTypes or defaultProps. Did you accidentally pass a React component?");
        var C = {
          $$typeof: pt,
          render: h
        };
        {
          var N;
          Object.defineProperty(C, "displayName", {
            enumerable: !1,
            configurable: !0,
            get: function() {
              return N;
            },
            set: function(A) {
              N = A, !h.name && !h.displayName && (h.displayName = A);
            }
          });
        }
        return C;
      }
      var tl;
      tl = Symbol.for("react.module.reference");
      function Ti(h) {
        return !!(typeof h == "string" || typeof h == "function" || h === qe || h === Ct || Zt || h === S || h === ee || h === se || Le || h === Je || Oe || De || Ge || typeof h == "object" && h !== null && (h.$$typeof === Ue || h.$$typeof === te || h.$$typeof === ye || h.$$typeof === J || h.$$typeof === pt || // This needs to include all possible module reference object
        // types supported by any Flight configuration anywhere since
        // we don't know which Flight build this will end up being used
        // with.
        h.$$typeof === tl || h.getModuleId !== void 0));
      }
      function Mu(h, C) {
        Ti(h) || Se("memo: The first argument must be a component. Instead received: %s", h === null ? "null" : typeof h);
        var N = {
          $$typeof: te,
          type: h,
          compare: C === void 0 ? null : C
        };
        {
          var A;
          Object.defineProperty(N, "displayName", {
            enumerable: !1,
            configurable: !0,
            get: function() {
              return A;
            },
            set: function(q) {
              A = q, !h.name && !h.displayName && (h.displayName = q);
            }
          });
        }
        return N;
      }
      function mn() {
        var h = ze.current;
        return h === null && Se(`Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:
1. You might have mismatching versions of React and the renderer (such as React DOM)
2. You might be breaking the Rules of Hooks
3. You might have more than one copy of React in the same app
See https://reactjs.org/link/invalid-hook-call for tips about how to debug and fix this problem.`), h;
      }
      function qr(h) {
        var C = mn();
        if (h._context !== void 0) {
          var N = h._context;
          N.Consumer === h ? Se("Calling useContext(Context.Consumer) is not supported, may cause bugs, and will be removed in a future major release. Did you mean to call useContext(Context) instead?") : N.Provider === h && Se("Calling useContext(Context.Provider) is not supported. Did you mean to call useContext(Context) instead?");
        }
        return C.useContext(h);
      }
      function Un(h) {
        var C = mn();
        return C.useState(h);
      }
      function ec(h, C, N) {
        var A = mn();
        return A.useReducer(h, C, N);
      }
      function If(h) {
        var C = mn();
        return C.useRef(h);
      }
      function Ao(h, C) {
        var N = mn();
        return N.useEffect(h, C);
      }
      function tc(h, C) {
        var N = mn();
        return N.useInsertionEffect(h, C);
      }
      function nc(h, C) {
        var N = mn();
        return N.useLayoutEffect(h, C);
      }
      function rc(h, C) {
        var N = mn();
        return N.useCallback(h, C);
      }
      function ac(h, C) {
        var N = mn();
        return N.useMemo(h, C);
      }
      function Qf(h, C, N) {
        var A = mn();
        return A.useImperativeHandle(h, C, N);
      }
      function Nt(h, C) {
        {
          var N = mn();
          return N.useDebugValue(h, C);
        }
      }
      function lt() {
        var h = mn();
        return h.useTransition();
      }
      function Ri(h) {
        var C = mn();
        return C.useDeferredValue(h);
      }
      function Ho() {
        var h = mn();
        return h.useId();
      }
      function $l(h, C, N) {
        var A = mn();
        return A.useSyncExternalStore(h, C, N);
      }
      var nl = 0, zu, rl, kr, Fo, cr, ic, lc;
      function Uu() {
      }
      Uu.__reactDisabledLog = !0;
      function al() {
        {
          if (nl === 0) {
            zu = console.log, rl = console.info, kr = console.warn, Fo = console.error, cr = console.group, ic = console.groupCollapsed, lc = console.groupEnd;
            var h = {
              configurable: !0,
              enumerable: !0,
              value: Uu,
              writable: !0
            };
            Object.defineProperties(console, {
              info: h,
              log: h,
              warn: h,
              error: h,
              group: h,
              groupCollapsed: h,
              groupEnd: h
            });
          }
          nl++;
        }
      }
      function Xr() {
        {
          if (nl--, nl === 0) {
            var h = {
              configurable: !0,
              enumerable: !0,
              writable: !0
            };
            Object.defineProperties(console, {
              log: P({}, h, {
                value: zu
              }),
              info: P({}, h, {
                value: rl
              }),
              warn: P({}, h, {
                value: kr
              }),
              error: P({}, h, {
                value: Fo
              }),
              group: P({}, h, {
                value: cr
              }),
              groupCollapsed: P({}, h, {
                value: ic
              }),
              groupEnd: P({}, h, {
                value: lc
              })
            });
          }
          nl < 0 && Se("disabledDepth fell below zero. This is a bug in React. Please file an issue.");
        }
      }
      var Na = jt.ReactCurrentDispatcher, Ma;
      function Au(h, C, N) {
        {
          if (Ma === void 0)
            try {
              throw Error();
            } catch (q) {
              var A = q.stack.trim().match(/\n( *(at )?)/);
              Ma = A && A[1] || "";
            }
          return `
` + Ma + h;
        }
      }
      var Yl = !1, il;
      {
        var Hu = typeof WeakMap == "function" ? WeakMap : Map;
        il = new Hu();
      }
      function Fu(h, C) {
        if (!h || Yl)
          return "";
        {
          var N = il.get(h);
          if (N !== void 0)
            return N;
        }
        var A;
        Yl = !0;
        var q = Error.prepareStackTrace;
        Error.prepareStackTrace = void 0;
        var be;
        be = Na.current, Na.current = null, al();
        try {
          if (C) {
            var ne = function() {
              throw Error();
            };
            if (Object.defineProperty(ne.prototype, "props", {
              set: function() {
                throw Error();
              }
            }), typeof Reflect == "object" && Reflect.construct) {
              try {
                Reflect.construct(ne, []);
              } catch (en) {
                A = en;
              }
              Reflect.construct(h, [], ne);
            } else {
              try {
                ne.call();
              } catch (en) {
                A = en;
              }
              h.call(ne.prototype);
            }
          } else {
            try {
              throw Error();
            } catch (en) {
              A = en;
            }
            h();
          }
        } catch (en) {
          if (en && A && typeof en.stack == "string") {
            for (var Ne = en.stack.split(`
`), nt = A.stack.split(`
`), St = Ne.length - 1, Bt = nt.length - 1; St >= 1 && Bt >= 0 && Ne[St] !== nt[Bt]; )
              Bt--;
            for (; St >= 1 && Bt >= 0; St--, Bt--)
              if (Ne[St] !== nt[Bt]) {
                if (St !== 1 || Bt !== 1)
                  do
                    if (St--, Bt--, Bt < 0 || Ne[St] !== nt[Bt]) {
                      var zt = `
` + Ne[St].replace(" at new ", " at ");
                      return h.displayName && zt.includes("<anonymous>") && (zt = zt.replace("<anonymous>", h.displayName)), typeof h == "function" && il.set(h, zt), zt;
                    }
                  while (St >= 1 && Bt >= 0);
                break;
              }
          }
        } finally {
          Yl = !1, Na.current = be, Xr(), Error.prepareStackTrace = q;
        }
        var Xe = h ? h.displayName || h.name : "", Ut = Xe ? Au(Xe) : "";
        return typeof h == "function" && il.set(h, Ut), Ut;
      }
      function wi(h, C, N) {
        return Fu(h, !1);
      }
      function Wf(h) {
        var C = h.prototype;
        return !!(C && C.isReactComponent);
      }
      function xi(h, C, N) {
        if (h == null)
          return "";
        if (typeof h == "function")
          return Fu(h, Wf(h));
        if (typeof h == "string")
          return Au(h);
        switch (h) {
          case ee:
            return Au("Suspense");
          case se:
            return Au("SuspenseList");
        }
        if (typeof h == "object")
          switch (h.$$typeof) {
            case pt:
              return wi(h.render);
            case te:
              return xi(h.type, C, N);
            case Ue: {
              var A = h, q = A._payload, be = A._init;
              try {
                return xi(be(q), C, N);
              } catch {
              }
            }
          }
        return "";
      }
      var Tt = {}, ju = jt.ReactDebugCurrentFrame;
      function gt(h) {
        if (h) {
          var C = h._owner, N = xi(h.type, h._source, C ? C.type : null);
          ju.setExtraStackFrame(N);
        } else
          ju.setExtraStackFrame(null);
      }
      function jo(h, C, N, A, q) {
        {
          var be = Function.call.bind(Dn);
          for (var ne in h)
            if (be(h, ne)) {
              var Ne = void 0;
              try {
                if (typeof h[ne] != "function") {
                  var nt = Error((A || "React class") + ": " + N + " type `" + ne + "` is invalid; it must be a function, usually from the `prop-types` package, but received `" + typeof h[ne] + "`.This often happens because of typos such as `PropTypes.function` instead of `PropTypes.func`.");
                  throw nt.name = "Invariant Violation", nt;
                }
                Ne = h[ne](C, ne, A, N, null, "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED");
              } catch (St) {
                Ne = St;
              }
              Ne && !(Ne instanceof Error) && (gt(q), Se("%s: type specification of %s `%s` is invalid; the type checker function must return `null` or an `Error` but returned a %s. You may have forgotten to pass an argument to the type checker creator (arrayOf, instanceOf, objectOf, oneOf, oneOfType, and shape all require an argument).", A || "React class", N, ne, typeof Ne), gt(null)), Ne instanceof Error && !(Ne.message in Tt) && (Tt[Ne.message] = !0, gt(q), Se("Failed %s type: %s", N, Ne.message), gt(null));
            }
        }
      }
      function Qa(h) {
        if (h) {
          var C = h._owner, N = xi(h.type, h._source, C ? C.type : null);
          Ae(N);
        } else
          Ae(null);
      }
      var Be;
      Be = !1;
      function Vu() {
        if (et.current) {
          var h = tr(et.current.type);
          if (h)
            return `

Check the render method of \`` + h + "`.";
        }
        return "";
      }
      function Bn(h) {
        if (h !== void 0) {
          var C = h.fileName.replace(/^.*[\\\/]/, ""), N = h.lineNumber;
          return `

Check your code at ` + C + ":" + N + ".";
        }
        return "";
      }
      function Wa(h) {
        return h != null ? Bn(h.__source) : "";
      }
      var fr = {};
      function Ga(h) {
        var C = Vu();
        if (!C) {
          var N = typeof h == "string" ? h : h.displayName || h.name;
          N && (C = `

Check the top-level render call using <` + N + ">.");
        }
        return C;
      }
      function Qt(h, C) {
        if (!(!h._store || h._store.validated || h.key != null)) {
          h._store.validated = !0;
          var N = Ga(C);
          if (!fr[N]) {
            fr[N] = !0;
            var A = "";
            h && h._owner && h._owner !== et.current && (A = " It was passed a child from " + tr(h._owner.type) + "."), Qa(h), Se('Each child in a list should have a unique "key" prop.%s%s See https://reactjs.org/link/warning-keys for more information.', N, A), Qa(null);
          }
        }
      }
      function Mt(h, C) {
        if (typeof h == "object") {
          if (_n(h))
            for (var N = 0; N < h.length; N++) {
              var A = h[N];
              on(A) && Qt(A, C);
            }
          else if (on(h))
            h._store && (h._store.validated = !0);
          else if (h) {
            var q = Yt(h);
            if (typeof q == "function" && q !== h.entries)
              for (var be = q.call(h), ne; !(ne = be.next()).done; )
                on(ne.value) && Qt(ne.value, C);
          }
        }
      }
      function ll(h) {
        {
          var C = h.type;
          if (C == null || typeof C == "string")
            return;
          var N;
          if (typeof C == "function")
            N = C.propTypes;
          else if (typeof C == "object" && (C.$$typeof === pt || // Note: Memo only checks outer props here.
          // Inner props are checked in the reconciler.
          C.$$typeof === te))
            N = C.propTypes;
          else
            return;
          if (N) {
            var A = tr(C);
            jo(N, h.props, "prop", A, h);
          } else if (C.PropTypes !== void 0 && !Be) {
            Be = !0;
            var q = tr(C);
            Se("Component %s declared `PropTypes` instead of `propTypes`. Did you misspell the property assignment?", q || "Unknown");
          }
          typeof C.getDefaultProps == "function" && !C.getDefaultProps.isReactClassApproved && Se("getDefaultProps is only used on classic React.createClass definitions. Use a static property named `defaultProps` instead.");
        }
      }
      function kn(h) {
        {
          for (var C = Object.keys(h.props), N = 0; N < C.length; N++) {
            var A = C[N];
            if (A !== "children" && A !== "key") {
              Qa(h), Se("Invalid prop `%s` supplied to `React.Fragment`. React.Fragment can only have `key` and `children` props.", A), Qa(null);
              break;
            }
          }
          h.ref !== null && (Qa(h), Se("Invalid attribute `ref` supplied to `React.Fragment`."), Qa(null));
        }
      }
      function dr(h, C, N) {
        var A = Ti(h);
        if (!A) {
          var q = "";
          (h === void 0 || typeof h == "object" && h !== null && Object.keys(h).length === 0) && (q += " You likely forgot to export your component from the file it's defined in, or you might have mixed up default and named imports.");
          var be = Wa(C);
          be ? q += be : q += Vu();
          var ne;
          h === null ? ne = "null" : _n(h) ? ne = "array" : h !== void 0 && h.$$typeof === dt ? (ne = "<" + (tr(h.type) || "Unknown") + " />", q = " Did you accidentally export a JSX literal instead of a component?") : ne = typeof h, Se("React.createElement: type is invalid -- expected a string (for built-in components) or a class/function (for composite components) but got: %s.%s", ne, q);
        }
        var Ne = tt.apply(this, arguments);
        if (Ne == null)
          return Ne;
        if (A)
          for (var nt = 2; nt < arguments.length; nt++)
            Mt(arguments[nt], h);
        return h === qe ? kn(Ne) : ll(Ne), Ne;
      }
      var fa = !1;
      function Il(h) {
        var C = dr.bind(null, h);
        return C.type = h, fa || (fa = !0, Ot("React.createFactory() is deprecated and will be removed in a future major release. Consider using JSX or use React.createElement() directly instead.")), Object.defineProperty(C, "type", {
          enumerable: !1,
          get: function() {
            return Ot("Factory.type is deprecated. Access the class directly before passing it to createFactory."), Object.defineProperty(this, "type", {
              value: h
            }), h;
          }
        }), C;
      }
      function Vo(h, C, N) {
        for (var A = qt.apply(this, arguments), q = 2; q < arguments.length; q++)
          Mt(arguments[q], A.type);
        return ll(A), A;
      }
      function Po(h, C) {
        var N = We.transition;
        We.transition = {};
        var A = We.transition;
        We.transition._updatedFibers = /* @__PURE__ */ new Set();
        try {
          h();
        } finally {
          if (We.transition = N, N === null && A._updatedFibers) {
            var q = A._updatedFibers.size;
            q > 10 && Ot("Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table."), A._updatedFibers.clear();
          }
        }
      }
      var ul = !1, Ql = null;
      function Gf(h) {
        if (Ql === null)
          try {
            var C = ("require" + Math.random()).slice(0, 7), N = j && j[C];
            Ql = N.call(j, "timers").setImmediate;
          } catch {
            Ql = function(q) {
              ul === !1 && (ul = !0, typeof MessageChannel > "u" && Se("This browser does not have a MessageChannel implementation, so enqueuing tasks via await act(async () => ...) will fail. Please file an issue at https://github.com/facebook/react/issues if you encounter this warning."));
              var be = new MessageChannel();
              be.port1.onmessage = q, be.port2.postMessage(void 0);
            };
          }
        return Ql(h);
      }
      var da = 0, za = !1;
      function qa(h) {
        {
          var C = da;
          da++, Te.current === null && (Te.current = []);
          var N = Te.isBatchingLegacy, A;
          try {
            if (Te.isBatchingLegacy = !0, A = h(), !N && Te.didScheduleLegacyUpdate) {
              var q = Te.current;
              q !== null && (Te.didScheduleLegacyUpdate = !1, ol(q));
            }
          } catch (Xe) {
            throw pa(C), Xe;
          } finally {
            Te.isBatchingLegacy = N;
          }
          if (A !== null && typeof A == "object" && typeof A.then == "function") {
            var be = A, ne = !1, Ne = {
              then: function(Xe, Ut) {
                ne = !0, be.then(function(en) {
                  pa(C), da === 0 ? Pu(en, Xe, Ut) : Xe(en);
                }, function(en) {
                  pa(C), Ut(en);
                });
              }
            };
            return !za && typeof Promise < "u" && Promise.resolve().then(function() {
            }).then(function() {
              ne || (za = !0, Se("You called act(async () => ...) without await. This could lead to unexpected testing behaviour, interleaving multiple act calls and mixing their scopes. You should - await act(async () => ...);"));
            }), Ne;
          } else {
            var nt = A;
            if (pa(C), da === 0) {
              var St = Te.current;
              St !== null && (ol(St), Te.current = null);
              var Bt = {
                then: function(Xe, Ut) {
                  Te.current === null ? (Te.current = [], Pu(nt, Xe, Ut)) : Xe(nt);
                }
              };
              return Bt;
            } else {
              var zt = {
                then: function(Xe, Ut) {
                  Xe(nt);
                }
              };
              return zt;
            }
          }
        }
      }
      function pa(h) {
        h !== da - 1 && Se("You seem to have overlapping act() calls, this is not supported. Be sure to await previous act() calls before making a new one. "), da = h;
      }
      function Pu(h, C, N) {
        {
          var A = Te.current;
          if (A !== null)
            try {
              ol(A), Gf(function() {
                A.length === 0 ? (Te.current = null, C(h)) : Pu(h, C, N);
              });
            } catch (q) {
              N(q);
            }
          else
            C(h);
        }
      }
      var Bu = !1;
      function ol(h) {
        if (!Bu) {
          Bu = !0;
          var C = 0;
          try {
            for (; C < h.length; C++) {
              var N = h[C];
              do
                N = N(!0);
              while (N !== null);
            }
            h.length = 0;
          } catch (A) {
            throw h = h.slice(C + 1), A;
          } finally {
            Bu = !1;
          }
        }
      }
      var Wl = dr, $u = Vo, Yu = Il, Ua = {
        map: Bl,
        forEach: No,
        count: Js,
        toArray: Mo,
        only: zo
      };
      G.Children = Ua, G.Component = je, G.Fragment = qe, G.Profiler = Ct, G.PureComponent = ct, G.StrictMode = S, G.Suspense = ee, G.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = jt, G.act = qa, G.cloneElement = $u, G.createContext = Uo, G.createElement = Wl, G.createFactory = Yu, G.createRef = zn, G.forwardRef = el, G.isValidElement = on, G.lazy = Ji, G.memo = Mu, G.startTransition = Po, G.unstable_act = qa, G.useCallback = rc, G.useContext = qr, G.useDebugValue = Nt, G.useDeferredValue = Ri, G.useEffect = Ao, G.useId = Ho, G.useImperativeHandle = Qf, G.useInsertionEffect = tc, G.useLayoutEffect = nc, G.useMemo = ac, G.useReducer = ec, G.useRef = If, G.useState = Un, G.useSyncExternalStore = $l, G.useTransition = lt, G.version = U, typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(new Error());
    }();
  }(Zp, Zp.exports)), Zp.exports;
}
process.env.NODE_ENV === "production" ? cE.exports = Q_() : cE.exports = W_();
var ur = cE.exports;
const fe = /* @__PURE__ */ I_(ur);
var fE = { exports: {} }, ka = {}, Ym = { exports: {} }, oE = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var qT;
function G_() {
  return qT || (qT = 1, function(j) {
    function G(X, Re) {
      var re = X.length;
      X.push(Re);
      e: for (; 0 < re; ) {
        var b = re - 1 >>> 1, P = X[b];
        if (0 < Ke(P, Re)) X[b] = Re, X[re] = P, re = b;
        else break e;
      }
    }
    function U(X) {
      return X.length === 0 ? null : X[0];
    }
    function dt(X) {
      if (X.length === 0) return null;
      var Re = X[0], re = X.pop();
      if (re !== Re) {
        X[0] = re;
        e: for (var b = 0, P = X.length, $e = P >>> 1; b < $e; ) {
          var je = 2 * (b + 1) - 1, at = X[je], ut = je + 1, it = X[ut];
          if (0 > Ke(at, re)) ut < P && 0 > Ke(it, at) ? (X[b] = it, X[ut] = re, b = ut) : (X[b] = at, X[je] = re, b = je);
          else if (ut < P && 0 > Ke(it, re)) X[b] = it, X[ut] = re, b = ut;
          else break e;
        }
      }
      return Re;
    }
    function Ke(X, Re) {
      var re = X.sortIndex - Re.sortIndex;
      return re !== 0 ? re : X.id - Re.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var qe = performance;
      j.unstable_now = function() {
        return qe.now();
      };
    } else {
      var S = Date, Ct = S.now();
      j.unstable_now = function() {
        return S.now() - Ct;
      };
    }
    var ye = [], J = [], pt = 1, ee = null, se = 3, te = !1, Ue = !1, Je = !1, rt = typeof setTimeout == "function" ? setTimeout : null, bn = typeof clearTimeout == "function" ? clearTimeout : null, Yt = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function ze(X) {
      for (var Re = U(J); Re !== null; ) {
        if (Re.callback === null) dt(J);
        else if (Re.startTime <= X) dt(J), Re.sortIndex = Re.expirationTime, G(ye, Re);
        else break;
        Re = U(J);
      }
    }
    function We(X) {
      if (Je = !1, ze(X), !Ue) if (U(ye) !== null) Ue = !0, Ot(Te);
      else {
        var Re = U(J);
        Re !== null && Se(We, Re.startTime - X);
      }
    }
    function Te(X, Re) {
      Ue = !1, Je && (Je = !1, bn(Pt), Pt = -1), te = !0;
      var re = se;
      try {
        for (ze(Re), ee = U(ye); ee !== null && (!(ee.expirationTime > Re) || X && !De()); ) {
          var b = ee.callback;
          if (typeof b == "function") {
            ee.callback = null, se = ee.priorityLevel;
            var P = b(ee.expirationTime <= Re);
            Re = j.unstable_now(), typeof P == "function" ? ee.callback = P : ee === U(ye) && dt(ye), ze(Re);
          } else dt(ye);
          ee = U(ye);
        }
        if (ee !== null) var $e = !0;
        else {
          var je = U(J);
          je !== null && Se(We, je.startTime - Re), $e = !1;
        }
        return $e;
      } finally {
        ee = null, se = re, te = !1;
      }
    }
    var et = !1, Fe = null, Pt = -1, Ae = 5, Oe = -1;
    function De() {
      return !(j.unstable_now() - Oe < Ae);
    }
    function Ge() {
      if (Fe !== null) {
        var X = j.unstable_now();
        Oe = X;
        var Re = !0;
        try {
          Re = Fe(!0, X);
        } finally {
          Re ? Le() : (et = !1, Fe = null);
        }
      } else et = !1;
    }
    var Le;
    if (typeof Yt == "function") Le = function() {
      Yt(Ge);
    };
    else if (typeof MessageChannel < "u") {
      var Zt = new MessageChannel(), jt = Zt.port2;
      Zt.port1.onmessage = Ge, Le = function() {
        jt.postMessage(null);
      };
    } else Le = function() {
      rt(Ge, 0);
    };
    function Ot(X) {
      Fe = X, et || (et = !0, Le());
    }
    function Se(X, Re) {
      Pt = rt(function() {
        X(j.unstable_now());
      }, Re);
    }
    j.unstable_IdlePriority = 5, j.unstable_ImmediatePriority = 1, j.unstable_LowPriority = 4, j.unstable_NormalPriority = 3, j.unstable_Profiling = null, j.unstable_UserBlockingPriority = 2, j.unstable_cancelCallback = function(X) {
      X.callback = null;
    }, j.unstable_continueExecution = function() {
      Ue || te || (Ue = !0, Ot(Te));
    }, j.unstable_forceFrameRate = function(X) {
      0 > X || 125 < X ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : Ae = 0 < X ? Math.floor(1e3 / X) : 5;
    }, j.unstable_getCurrentPriorityLevel = function() {
      return se;
    }, j.unstable_getFirstCallbackNode = function() {
      return U(ye);
    }, j.unstable_next = function(X) {
      switch (se) {
        case 1:
        case 2:
        case 3:
          var Re = 3;
          break;
        default:
          Re = se;
      }
      var re = se;
      se = Re;
      try {
        return X();
      } finally {
        se = re;
      }
    }, j.unstable_pauseExecution = function() {
    }, j.unstable_requestPaint = function() {
    }, j.unstable_runWithPriority = function(X, Re) {
      switch (X) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          X = 3;
      }
      var re = se;
      se = X;
      try {
        return Re();
      } finally {
        se = re;
      }
    }, j.unstable_scheduleCallback = function(X, Re, re) {
      var b = j.unstable_now();
      switch (typeof re == "object" && re !== null ? (re = re.delay, re = typeof re == "number" && 0 < re ? b + re : b) : re = b, X) {
        case 1:
          var P = -1;
          break;
        case 2:
          P = 250;
          break;
        case 5:
          P = 1073741823;
          break;
        case 4:
          P = 1e4;
          break;
        default:
          P = 5e3;
      }
      return P = re + P, X = { id: pt++, callback: Re, priorityLevel: X, startTime: re, expirationTime: P, sortIndex: -1 }, re > b ? (X.sortIndex = re, G(J, X), U(ye) === null && X === U(J) && (Je ? (bn(Pt), Pt = -1) : Je = !0, Se(We, re - b))) : (X.sortIndex = P, G(ye, X), Ue || te || (Ue = !0, Ot(Te))), X;
    }, j.unstable_shouldYield = De, j.unstable_wrapCallback = function(X) {
      var Re = se;
      return function() {
        var re = se;
        se = Re;
        try {
          return X.apply(this, arguments);
        } finally {
          se = re;
        }
      };
    };
  }(oE)), oE;
}
var sE = {};
/**
 * @license React
 * scheduler.development.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var XT;
function q_() {
  return XT || (XT = 1, function(j) {
    process.env.NODE_ENV !== "production" && function() {
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(new Error());
      var G = !1, U = 5;
      function dt(K, Ce) {
        var tt = K.length;
        K.push(Ce), S(K, Ce, tt);
      }
      function Ke(K) {
        return K.length === 0 ? null : K[0];
      }
      function qe(K) {
        if (K.length === 0)
          return null;
        var Ce = K[0], tt = K.pop();
        return tt !== Ce && (K[0] = tt, Ct(K, tt, 0)), Ce;
      }
      function S(K, Ce, tt) {
        for (var Lt = tt; Lt > 0; ) {
          var qt = Lt - 1 >>> 1, on = K[qt];
          if (ye(on, Ce) > 0)
            K[qt] = Ce, K[Lt] = on, Lt = qt;
          else
            return;
        }
      }
      function Ct(K, Ce, tt) {
        for (var Lt = tt, qt = K.length, on = qt >>> 1; Lt < on; ) {
          var Jt = (Lt + 1) * 2 - 1, nr = K[Jt], ln = Jt + 1, It = K[ln];
          if (ye(nr, Ce) < 0)
            ln < qt && ye(It, nr) < 0 ? (K[Lt] = It, K[ln] = Ce, Lt = ln) : (K[Lt] = nr, K[Jt] = Ce, Lt = Jt);
          else if (ln < qt && ye(It, Ce) < 0)
            K[Lt] = It, K[ln] = Ce, Lt = ln;
          else
            return;
        }
      }
      function ye(K, Ce) {
        var tt = K.sortIndex - Ce.sortIndex;
        return tt !== 0 ? tt : K.id - Ce.id;
      }
      var J = 1, pt = 2, ee = 3, se = 4, te = 5;
      function Ue(K, Ce) {
      }
      var Je = typeof performance == "object" && typeof performance.now == "function";
      if (Je) {
        var rt = performance;
        j.unstable_now = function() {
          return rt.now();
        };
      } else {
        var bn = Date, Yt = bn.now();
        j.unstable_now = function() {
          return bn.now() - Yt;
        };
      }
      var ze = 1073741823, We = -1, Te = 250, et = 5e3, Fe = 1e4, Pt = ze, Ae = [], Oe = [], De = 1, Ge = null, Le = ee, Zt = !1, jt = !1, Ot = !1, Se = typeof setTimeout == "function" ? setTimeout : null, X = typeof clearTimeout == "function" ? clearTimeout : null, Re = typeof setImmediate < "u" ? setImmediate : null;
      typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
      function re(K) {
        for (var Ce = Ke(Oe); Ce !== null; ) {
          if (Ce.callback === null)
            qe(Oe);
          else if (Ce.startTime <= K)
            qe(Oe), Ce.sortIndex = Ce.expirationTime, dt(Ae, Ce);
          else
            return;
          Ce = Ke(Oe);
        }
      }
      function b(K) {
        if (Ot = !1, re(K), !jt)
          if (Ke(Ae) !== null)
            jt = !0, Pn(P);
          else {
            var Ce = Ke(Oe);
            Ce !== null && Wr(b, Ce.startTime - K);
          }
      }
      function P(K, Ce) {
        jt = !1, Ot && (Ot = !1, Ia()), Zt = !0;
        var tt = Le;
        try {
          var Lt;
          if (!G) return $e(K, Ce);
        } finally {
          Ge = null, Le = tt, Zt = !1;
        }
      }
      function $e(K, Ce) {
        var tt = Ce;
        for (re(tt), Ge = Ke(Ae); Ge !== null && !(Ge.expirationTime > tt && (!K || Vl())); ) {
          var Lt = Ge.callback;
          if (typeof Lt == "function") {
            Ge.callback = null, Le = Ge.priorityLevel;
            var qt = Ge.expirationTime <= tt, on = Lt(qt);
            tt = j.unstable_now(), typeof on == "function" ? Ge.callback = on : Ge === Ke(Ae) && qe(Ae), re(tt);
          } else
            qe(Ae);
          Ge = Ke(Ae);
        }
        if (Ge !== null)
          return !0;
        var Jt = Ke(Oe);
        return Jt !== null && Wr(b, Jt.startTime - tt), !1;
      }
      function je(K, Ce) {
        switch (K) {
          case J:
          case pt:
          case ee:
          case se:
          case te:
            break;
          default:
            K = ee;
        }
        var tt = Le;
        Le = K;
        try {
          return Ce();
        } finally {
          Le = tt;
        }
      }
      function at(K) {
        var Ce;
        switch (Le) {
          case J:
          case pt:
          case ee:
            Ce = ee;
            break;
          default:
            Ce = Le;
            break;
        }
        var tt = Le;
        Le = Ce;
        try {
          return K();
        } finally {
          Le = tt;
        }
      }
      function ut(K) {
        var Ce = Le;
        return function() {
          var tt = Le;
          Le = Ce;
          try {
            return K.apply(this, arguments);
          } finally {
            Le = tt;
          }
        };
      }
      function it(K, Ce, tt) {
        var Lt = j.unstable_now(), qt;
        if (typeof tt == "object" && tt !== null) {
          var on = tt.delay;
          typeof on == "number" && on > 0 ? qt = Lt + on : qt = Lt;
        } else
          qt = Lt;
        var Jt;
        switch (K) {
          case J:
            Jt = We;
            break;
          case pt:
            Jt = Te;
            break;
          case te:
            Jt = Pt;
            break;
          case se:
            Jt = Fe;
            break;
          case ee:
          default:
            Jt = et;
            break;
        }
        var nr = qt + Jt, ln = {
          id: De++,
          callback: Ce,
          priorityLevel: K,
          startTime: qt,
          expirationTime: nr,
          sortIndex: -1
        };
        return qt > Lt ? (ln.sortIndex = qt, dt(Oe, ln), Ke(Ae) === null && ln === Ke(Oe) && (Ot ? Ia() : Ot = !0, Wr(b, qt - Lt))) : (ln.sortIndex = nr, dt(Ae, ln), !jt && !Zt && (jt = !0, Pn(P))), ln;
      }
      function st() {
      }
      function ct() {
        !jt && !Zt && (jt = !0, Pn(P));
      }
      function Gt() {
        return Ke(Ae);
      }
      function zn(K) {
        K.callback = null;
      }
      function oa() {
        return Le;
      }
      var _n = !1, or = null, br = -1, Qr = U, La = -1;
      function Vl() {
        var K = j.unstable_now() - La;
        return !(K < Qr);
      }
      function Ki() {
      }
      function tr(K) {
        if (K < 0 || K > 125) {
          console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported");
          return;
        }
        K > 0 ? Qr = Math.floor(1e3 / K) : Qr = U;
      }
      var Dn = function() {
        if (or !== null) {
          var K = j.unstable_now();
          La = K;
          var Ce = !0, tt = !0;
          try {
            tt = or(Ce, K);
          } finally {
            tt ? sr() : (_n = !1, or = null);
          }
        } else
          _n = !1;
      }, sr;
      if (typeof Re == "function")
        sr = function() {
          Re(Dn);
        };
      else if (typeof MessageChannel < "u") {
        var _r = new MessageChannel(), yi = _r.port2;
        _r.port1.onmessage = Dn, sr = function() {
          yi.postMessage(null);
        };
      } else
        sr = function() {
          Se(Dn, 0);
        };
      function Pn(K) {
        or = K, _n || (_n = !0, sr());
      }
      function Wr(K, Ce) {
        br = Se(function() {
          K(j.unstable_now());
        }, Ce);
      }
      function Ia() {
        X(br), br = -1;
      }
      var gi = Ki, Pl = null;
      j.unstable_IdlePriority = te, j.unstable_ImmediatePriority = J, j.unstable_LowPriority = se, j.unstable_NormalPriority = ee, j.unstable_Profiling = Pl, j.unstable_UserBlockingPriority = pt, j.unstable_cancelCallback = zn, j.unstable_continueExecution = ct, j.unstable_forceFrameRate = tr, j.unstable_getCurrentPriorityLevel = oa, j.unstable_getFirstCallbackNode = Gt, j.unstable_next = at, j.unstable_pauseExecution = st, j.unstable_requestPaint = gi, j.unstable_runWithPriority = je, j.unstable_scheduleCallback = it, j.unstable_shouldYield = Vl, j.unstable_wrapCallback = ut, typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(new Error());
    }();
  }(sE)), sE;
}
var KT;
function tR() {
  return KT || (KT = 1, process.env.NODE_ENV === "production" ? Ym.exports = G_() : Ym.exports = q_()), Ym.exports;
}
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ZT;
function X_() {
  if (ZT) return ka;
  ZT = 1;
  var j = ur, G = tR();
  function U(n) {
    for (var r = "https://reactjs.org/docs/error-decoder.html?invariant=" + n, l = 1; l < arguments.length; l++) r += "&args[]=" + encodeURIComponent(arguments[l]);
    return "Minified React error #" + n + "; visit " + r + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var dt = /* @__PURE__ */ new Set(), Ke = {};
  function qe(n, r) {
    S(n, r), S(n + "Capture", r);
  }
  function S(n, r) {
    for (Ke[n] = r, n = 0; n < r.length; n++) dt.add(r[n]);
  }
  var Ct = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), ye = Object.prototype.hasOwnProperty, J = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, pt = {}, ee = {};
  function se(n) {
    return ye.call(ee, n) ? !0 : ye.call(pt, n) ? !1 : J.test(n) ? ee[n] = !0 : (pt[n] = !0, !1);
  }
  function te(n, r, l, o) {
    if (l !== null && l.type === 0) return !1;
    switch (typeof r) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return o ? !1 : l !== null ? !l.acceptsBooleans : (n = n.toLowerCase().slice(0, 5), n !== "data-" && n !== "aria-");
      default:
        return !1;
    }
  }
  function Ue(n, r, l, o) {
    if (r === null || typeof r > "u" || te(n, r, l, o)) return !0;
    if (o) return !1;
    if (l !== null) switch (l.type) {
      case 3:
        return !r;
      case 4:
        return r === !1;
      case 5:
        return isNaN(r);
      case 6:
        return isNaN(r) || 1 > r;
    }
    return !1;
  }
  function Je(n, r, l, o, c, d, m) {
    this.acceptsBooleans = r === 2 || r === 3 || r === 4, this.attributeName = o, this.attributeNamespace = c, this.mustUseProperty = l, this.propertyName = n, this.type = r, this.sanitizeURL = d, this.removeEmptyString = m;
  }
  var rt = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n) {
    rt[n] = new Je(n, 0, !1, n, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(n) {
    var r = n[0];
    rt[r] = new Je(r, 1, !1, n[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(n) {
    rt[n] = new Je(n, 2, !1, n.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(n) {
    rt[n] = new Je(n, 2, !1, n, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n) {
    rt[n] = new Je(n, 3, !1, n.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(n) {
    rt[n] = new Je(n, 3, !0, n, null, !1, !1);
  }), ["capture", "download"].forEach(function(n) {
    rt[n] = new Je(n, 4, !1, n, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(n) {
    rt[n] = new Je(n, 6, !1, n, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(n) {
    rt[n] = new Je(n, 5, !1, n.toLowerCase(), null, !1, !1);
  });
  var bn = /[\-:]([a-z])/g;
  function Yt(n) {
    return n[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n) {
    var r = n.replace(
      bn,
      Yt
    );
    rt[r] = new Je(r, 1, !1, n, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n) {
    var r = n.replace(bn, Yt);
    rt[r] = new Je(r, 1, !1, n, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(n) {
    var r = n.replace(bn, Yt);
    rt[r] = new Je(r, 1, !1, n, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(n) {
    rt[n] = new Je(n, 1, !1, n.toLowerCase(), null, !1, !1);
  }), rt.xlinkHref = new Je("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(n) {
    rt[n] = new Je(n, 1, !1, n.toLowerCase(), null, !0, !0);
  });
  function ze(n, r, l, o) {
    var c = rt.hasOwnProperty(r) ? rt[r] : null;
    (c !== null ? c.type !== 0 : o || !(2 < r.length) || r[0] !== "o" && r[0] !== "O" || r[1] !== "n" && r[1] !== "N") && (Ue(r, l, c, o) && (l = null), o || c === null ? se(r) && (l === null ? n.removeAttribute(r) : n.setAttribute(r, "" + l)) : c.mustUseProperty ? n[c.propertyName] = l === null ? c.type === 3 ? !1 : "" : l : (r = c.attributeName, o = c.attributeNamespace, l === null ? n.removeAttribute(r) : (c = c.type, l = c === 3 || c === 4 && l === !0 ? "" : "" + l, o ? n.setAttributeNS(o, r, l) : n.setAttribute(r, l))));
  }
  var We = j.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, Te = Symbol.for("react.element"), et = Symbol.for("react.portal"), Fe = Symbol.for("react.fragment"), Pt = Symbol.for("react.strict_mode"), Ae = Symbol.for("react.profiler"), Oe = Symbol.for("react.provider"), De = Symbol.for("react.context"), Ge = Symbol.for("react.forward_ref"), Le = Symbol.for("react.suspense"), Zt = Symbol.for("react.suspense_list"), jt = Symbol.for("react.memo"), Ot = Symbol.for("react.lazy"), Se = Symbol.for("react.offscreen"), X = Symbol.iterator;
  function Re(n) {
    return n === null || typeof n != "object" ? null : (n = X && n[X] || n["@@iterator"], typeof n == "function" ? n : null);
  }
  var re = Object.assign, b;
  function P(n) {
    if (b === void 0) try {
      throw Error();
    } catch (l) {
      var r = l.stack.trim().match(/\n( *(at )?)/);
      b = r && r[1] || "";
    }
    return `
` + b + n;
  }
  var $e = !1;
  function je(n, r) {
    if (!n || $e) return "";
    $e = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (r) if (r = function() {
        throw Error();
      }, Object.defineProperty(r.prototype, "props", { set: function() {
        throw Error();
      } }), typeof Reflect == "object" && Reflect.construct) {
        try {
          Reflect.construct(r, []);
        } catch (M) {
          var o = M;
        }
        Reflect.construct(n, [], r);
      } else {
        try {
          r.call();
        } catch (M) {
          o = M;
        }
        n.call(r.prototype);
      }
      else {
        try {
          throw Error();
        } catch (M) {
          o = M;
        }
        n();
      }
    } catch (M) {
      if (M && o && typeof M.stack == "string") {
        for (var c = M.stack.split(`
`), d = o.stack.split(`
`), m = c.length - 1, E = d.length - 1; 1 <= m && 0 <= E && c[m] !== d[E]; ) E--;
        for (; 1 <= m && 0 <= E; m--, E--) if (c[m] !== d[E]) {
          if (m !== 1 || E !== 1)
            do
              if (m--, E--, 0 > E || c[m] !== d[E]) {
                var T = `
` + c[m].replace(" at new ", " at ");
                return n.displayName && T.includes("<anonymous>") && (T = T.replace("<anonymous>", n.displayName)), T;
              }
            while (1 <= m && 0 <= E);
          break;
        }
      }
    } finally {
      $e = !1, Error.prepareStackTrace = l;
    }
    return (n = n ? n.displayName || n.name : "") ? P(n) : "";
  }
  function at(n) {
    switch (n.tag) {
      case 5:
        return P(n.type);
      case 16:
        return P("Lazy");
      case 13:
        return P("Suspense");
      case 19:
        return P("SuspenseList");
      case 0:
      case 2:
      case 15:
        return n = je(n.type, !1), n;
      case 11:
        return n = je(n.type.render, !1), n;
      case 1:
        return n = je(n.type, !0), n;
      default:
        return "";
    }
  }
  function ut(n) {
    if (n == null) return null;
    if (typeof n == "function") return n.displayName || n.name || null;
    if (typeof n == "string") return n;
    switch (n) {
      case Fe:
        return "Fragment";
      case et:
        return "Portal";
      case Ae:
        return "Profiler";
      case Pt:
        return "StrictMode";
      case Le:
        return "Suspense";
      case Zt:
        return "SuspenseList";
    }
    if (typeof n == "object") switch (n.$$typeof) {
      case De:
        return (n.displayName || "Context") + ".Consumer";
      case Oe:
        return (n._context.displayName || "Context") + ".Provider";
      case Ge:
        var r = n.render;
        return n = n.displayName, n || (n = r.displayName || r.name || "", n = n !== "" ? "ForwardRef(" + n + ")" : "ForwardRef"), n;
      case jt:
        return r = n.displayName || null, r !== null ? r : ut(n.type) || "Memo";
      case Ot:
        r = n._payload, n = n._init;
        try {
          return ut(n(r));
        } catch {
        }
    }
    return null;
  }
  function it(n) {
    var r = n.type;
    switch (n.tag) {
      case 24:
        return "Cache";
      case 9:
        return (r.displayName || "Context") + ".Consumer";
      case 10:
        return (r._context.displayName || "Context") + ".Provider";
      case 18:
        return "DehydratedFragment";
      case 11:
        return n = r.render, n = n.displayName || n.name || "", r.displayName || (n !== "" ? "ForwardRef(" + n + ")" : "ForwardRef");
      case 7:
        return "Fragment";
      case 5:
        return r;
      case 4:
        return "Portal";
      case 3:
        return "Root";
      case 6:
        return "Text";
      case 16:
        return ut(r);
      case 8:
        return r === Pt ? "StrictMode" : "Mode";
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
        if (typeof r == "function") return r.displayName || r.name || null;
        if (typeof r == "string") return r;
    }
    return null;
  }
  function st(n) {
    switch (typeof n) {
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return n;
      case "object":
        return n;
      default:
        return "";
    }
  }
  function ct(n) {
    var r = n.type;
    return (n = n.nodeName) && n.toLowerCase() === "input" && (r === "checkbox" || r === "radio");
  }
  function Gt(n) {
    var r = ct(n) ? "checked" : "value", l = Object.getOwnPropertyDescriptor(n.constructor.prototype, r), o = "" + n[r];
    if (!n.hasOwnProperty(r) && typeof l < "u" && typeof l.get == "function" && typeof l.set == "function") {
      var c = l.get, d = l.set;
      return Object.defineProperty(n, r, { configurable: !0, get: function() {
        return c.call(this);
      }, set: function(m) {
        o = "" + m, d.call(this, m);
      } }), Object.defineProperty(n, r, { enumerable: l.enumerable }), { getValue: function() {
        return o;
      }, setValue: function(m) {
        o = "" + m;
      }, stopTracking: function() {
        n._valueTracker = null, delete n[r];
      } };
    }
  }
  function zn(n) {
    n._valueTracker || (n._valueTracker = Gt(n));
  }
  function oa(n) {
    if (!n) return !1;
    var r = n._valueTracker;
    if (!r) return !0;
    var l = r.getValue(), o = "";
    return n && (o = ct(n) ? n.checked ? "true" : "false" : n.value), n = o, n !== l ? (r.setValue(n), !0) : !1;
  }
  function _n(n) {
    if (n = n || (typeof document < "u" ? document : void 0), typeof n > "u") return null;
    try {
      return n.activeElement || n.body;
    } catch {
      return n.body;
    }
  }
  function or(n, r) {
    var l = r.checked;
    return re({}, r, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: l ?? n._wrapperState.initialChecked });
  }
  function br(n, r) {
    var l = r.defaultValue == null ? "" : r.defaultValue, o = r.checked != null ? r.checked : r.defaultChecked;
    l = st(r.value != null ? r.value : l), n._wrapperState = { initialChecked: o, initialValue: l, controlled: r.type === "checkbox" || r.type === "radio" ? r.checked != null : r.value != null };
  }
  function Qr(n, r) {
    r = r.checked, r != null && ze(n, "checked", r, !1);
  }
  function La(n, r) {
    Qr(n, r);
    var l = st(r.value), o = r.type;
    if (l != null) o === "number" ? (l === 0 && n.value === "" || n.value != l) && (n.value = "" + l) : n.value !== "" + l && (n.value = "" + l);
    else if (o === "submit" || o === "reset") {
      n.removeAttribute("value");
      return;
    }
    r.hasOwnProperty("value") ? Ki(n, r.type, l) : r.hasOwnProperty("defaultValue") && Ki(n, r.type, st(r.defaultValue)), r.checked == null && r.defaultChecked != null && (n.defaultChecked = !!r.defaultChecked);
  }
  function Vl(n, r, l) {
    if (r.hasOwnProperty("value") || r.hasOwnProperty("defaultValue")) {
      var o = r.type;
      if (!(o !== "submit" && o !== "reset" || r.value !== void 0 && r.value !== null)) return;
      r = "" + n._wrapperState.initialValue, l || r === n.value || (n.value = r), n.defaultValue = r;
    }
    l = n.name, l !== "" && (n.name = ""), n.defaultChecked = !!n._wrapperState.initialChecked, l !== "" && (n.name = l);
  }
  function Ki(n, r, l) {
    (r !== "number" || _n(n.ownerDocument) !== n) && (l == null ? n.defaultValue = "" + n._wrapperState.initialValue : n.defaultValue !== "" + l && (n.defaultValue = "" + l));
  }
  var tr = Array.isArray;
  function Dn(n, r, l, o) {
    if (n = n.options, r) {
      r = {};
      for (var c = 0; c < l.length; c++) r["$" + l[c]] = !0;
      for (l = 0; l < n.length; l++) c = r.hasOwnProperty("$" + n[l].value), n[l].selected !== c && (n[l].selected = c), c && o && (n[l].defaultSelected = !0);
    } else {
      for (l = "" + st(l), r = null, c = 0; c < n.length; c++) {
        if (n[c].value === l) {
          n[c].selected = !0, o && (n[c].defaultSelected = !0);
          return;
        }
        r !== null || n[c].disabled || (r = n[c]);
      }
      r !== null && (r.selected = !0);
    }
  }
  function sr(n, r) {
    if (r.dangerouslySetInnerHTML != null) throw Error(U(91));
    return re({}, r, { value: void 0, defaultValue: void 0, children: "" + n._wrapperState.initialValue });
  }
  function _r(n, r) {
    var l = r.value;
    if (l == null) {
      if (l = r.children, r = r.defaultValue, l != null) {
        if (r != null) throw Error(U(92));
        if (tr(l)) {
          if (1 < l.length) throw Error(U(93));
          l = l[0];
        }
        r = l;
      }
      r == null && (r = ""), l = r;
    }
    n._wrapperState = { initialValue: st(l) };
  }
  function yi(n, r) {
    var l = st(r.value), o = st(r.defaultValue);
    l != null && (l = "" + l, l !== n.value && (n.value = l), r.defaultValue == null && n.defaultValue !== l && (n.defaultValue = l)), o != null && (n.defaultValue = "" + o);
  }
  function Pn(n) {
    var r = n.textContent;
    r === n._wrapperState.initialValue && r !== "" && r !== null && (n.value = r);
  }
  function Wr(n) {
    switch (n) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function Ia(n, r) {
    return n == null || n === "http://www.w3.org/1999/xhtml" ? Wr(r) : n === "http://www.w3.org/2000/svg" && r === "foreignObject" ? "http://www.w3.org/1999/xhtml" : n;
  }
  var gi, Pl = function(n) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(r, l, o, c) {
      MSApp.execUnsafeLocalFunction(function() {
        return n(r, l, o, c);
      });
    } : n;
  }(function(n, r) {
    if (n.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in n) n.innerHTML = r;
    else {
      for (gi = gi || document.createElement("div"), gi.innerHTML = "<svg>" + r.valueOf().toString() + "</svg>", r = gi.firstChild; n.firstChild; ) n.removeChild(n.firstChild);
      for (; r.firstChild; ) n.appendChild(r.firstChild);
    }
  });
  function K(n, r) {
    if (r) {
      var l = n.firstChild;
      if (l && l === n.lastChild && l.nodeType === 3) {
        l.nodeValue = r;
        return;
      }
    }
    n.textContent = r;
  }
  var Ce = {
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
    strokeWidth: !0
  }, tt = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Ce).forEach(function(n) {
    tt.forEach(function(r) {
      r = r + n.charAt(0).toUpperCase() + n.substring(1), Ce[r] = Ce[n];
    });
  });
  function Lt(n, r, l) {
    return r == null || typeof r == "boolean" || r === "" ? "" : l || typeof r != "number" || r === 0 || Ce.hasOwnProperty(n) && Ce[n] ? ("" + r).trim() : r + "px";
  }
  function qt(n, r) {
    n = n.style;
    for (var l in r) if (r.hasOwnProperty(l)) {
      var o = l.indexOf("--") === 0, c = Lt(l, r[l], o);
      l === "float" && (l = "cssFloat"), o ? n.setProperty(l, c) : n[l] = c;
    }
  }
  var on = re({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function Jt(n, r) {
    if (r) {
      if (on[n] && (r.children != null || r.dangerouslySetInnerHTML != null)) throw Error(U(137, n));
      if (r.dangerouslySetInnerHTML != null) {
        if (r.children != null) throw Error(U(60));
        if (typeof r.dangerouslySetInnerHTML != "object" || !("__html" in r.dangerouslySetInnerHTML)) throw Error(U(61));
      }
      if (r.style != null && typeof r.style != "object") throw Error(U(62));
    }
  }
  function nr(n, r) {
    if (n.indexOf("-") === -1) return typeof r.is == "string";
    switch (n) {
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
  var ln = null;
  function It(n) {
    return n = n.target || n.srcElement || window, n.correspondingUseElement && (n = n.correspondingUseElement), n.nodeType === 3 ? n.parentNode : n;
  }
  var sn = null, Si = null, sa = null;
  function Ei(n) {
    if (n = we(n)) {
      if (typeof sn != "function") throw Error(U(280));
      var r = n.stateNode;
      r && (r = tn(r), sn(n.stateNode, n.type, r));
    }
  }
  function Bl(n) {
    Si ? sa ? sa.push(n) : sa = [n] : Si = n;
  }
  function Js() {
    if (Si) {
      var n = Si, r = sa;
      if (sa = Si = null, Ei(n), r) for (n = 0; n < r.length; n++) Ei(r[n]);
    }
  }
  function No(n, r) {
    return n(r);
  }
  function Mo() {
  }
  var zo = !1;
  function Uo(n, r, l) {
    if (zo) return n(r, l);
    zo = !0;
    try {
      return No(n, r, l);
    } finally {
      zo = !1, (Si !== null || sa !== null) && (Mo(), Js());
    }
  }
  function Gr(n, r) {
    var l = n.stateNode;
    if (l === null) return null;
    var o = tn(l);
    if (o === null) return null;
    l = o[r];
    e: switch (r) {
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
        (o = !o.disabled) || (n = n.type, o = !(n === "button" || n === "input" || n === "select" || n === "textarea")), n = !o;
        break e;
      default:
        n = !1;
    }
    if (n) return null;
    if (l && typeof l != "function") throw Error(U(231, r, typeof l));
    return l;
  }
  var ca = !1;
  if (Ct) try {
    var Dr = {};
    Object.defineProperty(Dr, "passive", { get: function() {
      ca = !0;
    } }), window.addEventListener("test", Dr, Dr), window.removeEventListener("test", Dr, Dr);
  } catch {
    ca = !1;
  }
  function Zi(n, r, l, o, c, d, m, E, T) {
    var M = Array.prototype.slice.call(arguments, 3);
    try {
      r.apply(l, M);
    } catch (Y) {
      this.onError(Y);
    }
  }
  var Ci = !1, Ji = null, el = !1, tl = null, Ti = { onError: function(n) {
    Ci = !0, Ji = n;
  } };
  function Mu(n, r, l, o, c, d, m, E, T) {
    Ci = !1, Ji = null, Zi.apply(Ti, arguments);
  }
  function mn(n, r, l, o, c, d, m, E, T) {
    if (Mu.apply(this, arguments), Ci) {
      if (Ci) {
        var M = Ji;
        Ci = !1, Ji = null;
      } else throw Error(U(198));
      el || (el = !0, tl = M);
    }
  }
  function qr(n) {
    var r = n, l = n;
    if (n.alternate) for (; r.return; ) r = r.return;
    else {
      n = r;
      do
        r = n, r.flags & 4098 && (l = r.return), n = r.return;
      while (n);
    }
    return r.tag === 3 ? l : null;
  }
  function Un(n) {
    if (n.tag === 13) {
      var r = n.memoizedState;
      if (r === null && (n = n.alternate, n !== null && (r = n.memoizedState)), r !== null) return r.dehydrated;
    }
    return null;
  }
  function ec(n) {
    if (qr(n) !== n) throw Error(U(188));
  }
  function If(n) {
    var r = n.alternate;
    if (!r) {
      if (r = qr(n), r === null) throw Error(U(188));
      return r !== n ? null : n;
    }
    for (var l = n, o = r; ; ) {
      var c = l.return;
      if (c === null) break;
      var d = c.alternate;
      if (d === null) {
        if (o = c.return, o !== null) {
          l = o;
          continue;
        }
        break;
      }
      if (c.child === d.child) {
        for (d = c.child; d; ) {
          if (d === l) return ec(c), n;
          if (d === o) return ec(c), r;
          d = d.sibling;
        }
        throw Error(U(188));
      }
      if (l.return !== o.return) l = c, o = d;
      else {
        for (var m = !1, E = c.child; E; ) {
          if (E === l) {
            m = !0, l = c, o = d;
            break;
          }
          if (E === o) {
            m = !0, o = c, l = d;
            break;
          }
          E = E.sibling;
        }
        if (!m) {
          for (E = d.child; E; ) {
            if (E === l) {
              m = !0, l = d, o = c;
              break;
            }
            if (E === o) {
              m = !0, o = d, l = c;
              break;
            }
            E = E.sibling;
          }
          if (!m) throw Error(U(189));
        }
      }
      if (l.alternate !== o) throw Error(U(190));
    }
    if (l.tag !== 3) throw Error(U(188));
    return l.stateNode.current === l ? n : r;
  }
  function Ao(n) {
    return n = If(n), n !== null ? tc(n) : null;
  }
  function tc(n) {
    if (n.tag === 5 || n.tag === 6) return n;
    for (n = n.child; n !== null; ) {
      var r = tc(n);
      if (r !== null) return r;
      n = n.sibling;
    }
    return null;
  }
  var nc = G.unstable_scheduleCallback, rc = G.unstable_cancelCallback, ac = G.unstable_shouldYield, Qf = G.unstable_requestPaint, Nt = G.unstable_now, lt = G.unstable_getCurrentPriorityLevel, Ri = G.unstable_ImmediatePriority, Ho = G.unstable_UserBlockingPriority, $l = G.unstable_NormalPriority, nl = G.unstable_LowPriority, zu = G.unstable_IdlePriority, rl = null, kr = null;
  function Fo(n) {
    if (kr && typeof kr.onCommitFiberRoot == "function") try {
      kr.onCommitFiberRoot(rl, n, void 0, (n.current.flags & 128) === 128);
    } catch {
    }
  }
  var cr = Math.clz32 ? Math.clz32 : Uu, ic = Math.log, lc = Math.LN2;
  function Uu(n) {
    return n >>>= 0, n === 0 ? 32 : 31 - (ic(n) / lc | 0) | 0;
  }
  var al = 64, Xr = 4194304;
  function Na(n) {
    switch (n & -n) {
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
        return n & 4194240;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return n & 130023424;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 1073741824;
      default:
        return n;
    }
  }
  function Ma(n, r) {
    var l = n.pendingLanes;
    if (l === 0) return 0;
    var o = 0, c = n.suspendedLanes, d = n.pingedLanes, m = l & 268435455;
    if (m !== 0) {
      var E = m & ~c;
      E !== 0 ? o = Na(E) : (d &= m, d !== 0 && (o = Na(d)));
    } else m = l & ~c, m !== 0 ? o = Na(m) : d !== 0 && (o = Na(d));
    if (o === 0) return 0;
    if (r !== 0 && r !== o && !(r & c) && (c = o & -o, d = r & -r, c >= d || c === 16 && (d & 4194240) !== 0)) return r;
    if (o & 4 && (o |= l & 16), r = n.entangledLanes, r !== 0) for (n = n.entanglements, r &= o; 0 < r; ) l = 31 - cr(r), c = 1 << l, o |= n[l], r &= ~c;
    return o;
  }
  function Au(n, r) {
    switch (n) {
      case 1:
      case 2:
      case 4:
        return r + 250;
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
        return r + 5e3;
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
  function Yl(n, r) {
    for (var l = n.suspendedLanes, o = n.pingedLanes, c = n.expirationTimes, d = n.pendingLanes; 0 < d; ) {
      var m = 31 - cr(d), E = 1 << m, T = c[m];
      T === -1 ? (!(E & l) || E & o) && (c[m] = Au(E, r)) : T <= r && (n.expiredLanes |= E), d &= ~E;
    }
  }
  function il(n) {
    return n = n.pendingLanes & -1073741825, n !== 0 ? n : n & 1073741824 ? 1073741824 : 0;
  }
  function Hu() {
    var n = al;
    return al <<= 1, !(al & 4194240) && (al = 64), n;
  }
  function Fu(n) {
    for (var r = [], l = 0; 31 > l; l++) r.push(n);
    return r;
  }
  function wi(n, r, l) {
    n.pendingLanes |= r, r !== 536870912 && (n.suspendedLanes = 0, n.pingedLanes = 0), n = n.eventTimes, r = 31 - cr(r), n[r] = l;
  }
  function Wf(n, r) {
    var l = n.pendingLanes & ~r;
    n.pendingLanes = r, n.suspendedLanes = 0, n.pingedLanes = 0, n.expiredLanes &= r, n.mutableReadLanes &= r, n.entangledLanes &= r, r = n.entanglements;
    var o = n.eventTimes;
    for (n = n.expirationTimes; 0 < l; ) {
      var c = 31 - cr(l), d = 1 << c;
      r[c] = 0, o[c] = -1, n[c] = -1, l &= ~d;
    }
  }
  function xi(n, r) {
    var l = n.entangledLanes |= r;
    for (n = n.entanglements; l; ) {
      var o = 31 - cr(l), c = 1 << o;
      c & r | n[o] & r && (n[o] |= r), l &= ~c;
    }
  }
  var Tt = 0;
  function ju(n) {
    return n &= -n, 1 < n ? 4 < n ? n & 268435455 ? 16 : 536870912 : 4 : 1;
  }
  var gt, jo, Qa, Be, Vu, Bn = !1, Wa = [], fr = null, Ga = null, Qt = null, Mt = /* @__PURE__ */ new Map(), ll = /* @__PURE__ */ new Map(), kn = [], dr = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function fa(n, r) {
    switch (n) {
      case "focusin":
      case "focusout":
        fr = null;
        break;
      case "dragenter":
      case "dragleave":
        Ga = null;
        break;
      case "mouseover":
      case "mouseout":
        Qt = null;
        break;
      case "pointerover":
      case "pointerout":
        Mt.delete(r.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        ll.delete(r.pointerId);
    }
  }
  function Il(n, r, l, o, c, d) {
    return n === null || n.nativeEvent !== d ? (n = { blockedOn: r, domEventName: l, eventSystemFlags: o, nativeEvent: d, targetContainers: [c] }, r !== null && (r = we(r), r !== null && jo(r)), n) : (n.eventSystemFlags |= o, r = n.targetContainers, c !== null && r.indexOf(c) === -1 && r.push(c), n);
  }
  function Vo(n, r, l, o, c) {
    switch (r) {
      case "focusin":
        return fr = Il(fr, n, r, l, o, c), !0;
      case "dragenter":
        return Ga = Il(Ga, n, r, l, o, c), !0;
      case "mouseover":
        return Qt = Il(Qt, n, r, l, o, c), !0;
      case "pointerover":
        var d = c.pointerId;
        return Mt.set(d, Il(Mt.get(d) || null, n, r, l, o, c)), !0;
      case "gotpointercapture":
        return d = c.pointerId, ll.set(d, Il(ll.get(d) || null, n, r, l, o, c)), !0;
    }
    return !1;
  }
  function Po(n) {
    var r = eu(n.target);
    if (r !== null) {
      var l = qr(r);
      if (l !== null) {
        if (r = l.tag, r === 13) {
          if (r = Un(l), r !== null) {
            n.blockedOn = r, Vu(n.priority, function() {
              Qa(l);
            });
            return;
          }
        } else if (r === 3 && l.stateNode.current.memoizedState.isDehydrated) {
          n.blockedOn = l.tag === 3 ? l.stateNode.containerInfo : null;
          return;
        }
      }
    }
    n.blockedOn = null;
  }
  function ul(n) {
    if (n.blockedOn !== null) return !1;
    for (var r = n.targetContainers; 0 < r.length; ) {
      var l = $u(n.domEventName, n.eventSystemFlags, r[0], n.nativeEvent);
      if (l === null) {
        l = n.nativeEvent;
        var o = new l.constructor(l.type, l);
        ln = o, l.target.dispatchEvent(o), ln = null;
      } else return r = we(l), r !== null && jo(r), n.blockedOn = l, !1;
      r.shift();
    }
    return !0;
  }
  function Ql(n, r, l) {
    ul(n) && l.delete(r);
  }
  function Gf() {
    Bn = !1, fr !== null && ul(fr) && (fr = null), Ga !== null && ul(Ga) && (Ga = null), Qt !== null && ul(Qt) && (Qt = null), Mt.forEach(Ql), ll.forEach(Ql);
  }
  function da(n, r) {
    n.blockedOn === r && (n.blockedOn = null, Bn || (Bn = !0, G.unstable_scheduleCallback(G.unstable_NormalPriority, Gf)));
  }
  function za(n) {
    function r(c) {
      return da(c, n);
    }
    if (0 < Wa.length) {
      da(Wa[0], n);
      for (var l = 1; l < Wa.length; l++) {
        var o = Wa[l];
        o.blockedOn === n && (o.blockedOn = null);
      }
    }
    for (fr !== null && da(fr, n), Ga !== null && da(Ga, n), Qt !== null && da(Qt, n), Mt.forEach(r), ll.forEach(r), l = 0; l < kn.length; l++) o = kn[l], o.blockedOn === n && (o.blockedOn = null);
    for (; 0 < kn.length && (l = kn[0], l.blockedOn === null); ) Po(l), l.blockedOn === null && kn.shift();
  }
  var qa = We.ReactCurrentBatchConfig, pa = !0;
  function Pu(n, r, l, o) {
    var c = Tt, d = qa.transition;
    qa.transition = null;
    try {
      Tt = 1, ol(n, r, l, o);
    } finally {
      Tt = c, qa.transition = d;
    }
  }
  function Bu(n, r, l, o) {
    var c = Tt, d = qa.transition;
    qa.transition = null;
    try {
      Tt = 4, ol(n, r, l, o);
    } finally {
      Tt = c, qa.transition = d;
    }
  }
  function ol(n, r, l, o) {
    if (pa) {
      var c = $u(n, r, l, o);
      if (c === null) gc(n, r, o, Wl, l), fa(n, o);
      else if (Vo(c, n, r, l, o)) o.stopPropagation();
      else if (fa(n, o), r & 4 && -1 < dr.indexOf(n)) {
        for (; c !== null; ) {
          var d = we(c);
          if (d !== null && gt(d), d = $u(n, r, l, o), d === null && gc(n, r, o, Wl, l), d === c) break;
          c = d;
        }
        c !== null && o.stopPropagation();
      } else gc(n, r, o, null, l);
    }
  }
  var Wl = null;
  function $u(n, r, l, o) {
    if (Wl = null, n = It(o), n = eu(n), n !== null) if (r = qr(n), r === null) n = null;
    else if (l = r.tag, l === 13) {
      if (n = Un(r), n !== null) return n;
      n = null;
    } else if (l === 3) {
      if (r.stateNode.current.memoizedState.isDehydrated) return r.tag === 3 ? r.stateNode.containerInfo : null;
      n = null;
    } else r !== n && (n = null);
    return Wl = n, null;
  }
  function Yu(n) {
    switch (n) {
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
        switch (lt()) {
          case Ri:
            return 1;
          case Ho:
            return 4;
          case $l:
          case nl:
            return 16;
          case zu:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Ua = null, h = null, C = null;
  function N() {
    if (C) return C;
    var n, r = h, l = r.length, o, c = "value" in Ua ? Ua.value : Ua.textContent, d = c.length;
    for (n = 0; n < l && r[n] === c[n]; n++) ;
    var m = l - n;
    for (o = 1; o <= m && r[l - o] === c[d - o]; o++) ;
    return C = c.slice(n, 1 < o ? 1 - o : void 0);
  }
  function A(n) {
    var r = n.keyCode;
    return "charCode" in n ? (n = n.charCode, n === 0 && r === 13 && (n = 13)) : n = r, n === 10 && (n = 13), 32 <= n || n === 13 ? n : 0;
  }
  function q() {
    return !0;
  }
  function be() {
    return !1;
  }
  function ne(n) {
    function r(l, o, c, d, m) {
      this._reactName = l, this._targetInst = c, this.type = o, this.nativeEvent = d, this.target = m, this.currentTarget = null;
      for (var E in n) n.hasOwnProperty(E) && (l = n[E], this[E] = l ? l(d) : d[E]);
      return this.isDefaultPrevented = (d.defaultPrevented != null ? d.defaultPrevented : d.returnValue === !1) ? q : be, this.isPropagationStopped = be, this;
    }
    return re(r.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var l = this.nativeEvent;
      l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = q);
    }, stopPropagation: function() {
      var l = this.nativeEvent;
      l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = q);
    }, persist: function() {
    }, isPersistent: q }), r;
  }
  var Ne = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(n) {
    return n.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, nt = ne(Ne), St = re({}, Ne, { view: 0, detail: 0 }), Bt = ne(St), zt, Xe, Ut, en = re({}, St, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Jf, button: 0, buttons: 0, relatedTarget: function(n) {
    return n.relatedTarget === void 0 ? n.fromElement === n.srcElement ? n.toElement : n.fromElement : n.relatedTarget;
  }, movementX: function(n) {
    return "movementX" in n ? n.movementX : (n !== Ut && (Ut && n.type === "mousemove" ? (zt = n.screenX - Ut.screenX, Xe = n.screenY - Ut.screenY) : Xe = zt = 0, Ut = n), zt);
  }, movementY: function(n) {
    return "movementY" in n ? n.movementY : Xe;
  } }), sl = ne(en), Bo = re({}, en, { dataTransfer: 0 }), bi = ne(Bo), $o = re({}, St, { relatedTarget: 0 }), Gl = ne($o), qf = re({}, Ne, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), uc = ne(qf), Xf = re({}, Ne, { clipboardData: function(n) {
    return "clipboardData" in n ? n.clipboardData : window.clipboardData;
  } }), Jp = ne(Xf), Kf = re({}, Ne, { data: 0 }), Zf = ne(Kf), ev = {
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
    MozPrintableKey: "Unidentified"
  }, tv = {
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
    224: "Meta"
  }, Qm = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function _i(n) {
    var r = this.nativeEvent;
    return r.getModifierState ? r.getModifierState(n) : (n = Qm[n]) ? !!r[n] : !1;
  }
  function Jf() {
    return _i;
  }
  var ed = re({}, St, { key: function(n) {
    if (n.key) {
      var r = ev[n.key] || n.key;
      if (r !== "Unidentified") return r;
    }
    return n.type === "keypress" ? (n = A(n), n === 13 ? "Enter" : String.fromCharCode(n)) : n.type === "keydown" || n.type === "keyup" ? tv[n.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Jf, charCode: function(n) {
    return n.type === "keypress" ? A(n) : 0;
  }, keyCode: function(n) {
    return n.type === "keydown" || n.type === "keyup" ? n.keyCode : 0;
  }, which: function(n) {
    return n.type === "keypress" ? A(n) : n.type === "keydown" || n.type === "keyup" ? n.keyCode : 0;
  } }), td = ne(ed), nd = re({}, en, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), nv = ne(nd), oc = re({}, St, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Jf }), rv = ne(oc), Or = re({}, Ne, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Di = ne(Or), yn = re({}, en, {
    deltaX: function(n) {
      return "deltaX" in n ? n.deltaX : "wheelDeltaX" in n ? -n.wheelDeltaX : 0;
    },
    deltaY: function(n) {
      return "deltaY" in n ? n.deltaY : "wheelDeltaY" in n ? -n.wheelDeltaY : "wheelDelta" in n ? -n.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), ki = ne(yn), rd = [9, 13, 27, 32], Iu = Ct && "CompositionEvent" in window, Yo = null;
  Ct && "documentMode" in document && (Yo = document.documentMode);
  var Io = Ct && "TextEvent" in window && !Yo, av = Ct && (!Iu || Yo && 8 < Yo && 11 >= Yo), iv = " ", sc = !1;
  function lv(n, r) {
    switch (n) {
      case "keyup":
        return rd.indexOf(r.keyCode) !== -1;
      case "keydown":
        return r.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function uv(n) {
    return n = n.detail, typeof n == "object" && "data" in n ? n.data : null;
  }
  var Qu = !1;
  function ov(n, r) {
    switch (n) {
      case "compositionend":
        return uv(r);
      case "keypress":
        return r.which !== 32 ? null : (sc = !0, iv);
      case "textInput":
        return n = r.data, n === iv && sc ? null : n;
      default:
        return null;
    }
  }
  function Wm(n, r) {
    if (Qu) return n === "compositionend" || !Iu && lv(n, r) ? (n = N(), C = h = Ua = null, Qu = !1, n) : null;
    switch (n) {
      case "paste":
        return null;
      case "keypress":
        if (!(r.ctrlKey || r.altKey || r.metaKey) || r.ctrlKey && r.altKey) {
          if (r.char && 1 < r.char.length) return r.char;
          if (r.which) return String.fromCharCode(r.which);
        }
        return null;
      case "compositionend":
        return av && r.locale !== "ko" ? null : r.data;
      default:
        return null;
    }
  }
  var Gm = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function sv(n) {
    var r = n && n.nodeName && n.nodeName.toLowerCase();
    return r === "input" ? !!Gm[n.type] : r === "textarea";
  }
  function ad(n, r, l, o) {
    Bl(o), r = Ko(r, "onChange"), 0 < r.length && (l = new nt("onChange", "change", null, l, o), n.push({ event: l, listeners: r }));
  }
  var Xa = null, ql = null;
  function cv(n) {
    Zl(n, 0);
  }
  function Qo(n) {
    var r = Ha(n);
    if (oa(r)) return n;
  }
  function qm(n, r) {
    if (n === "change") return r;
  }
  var fv = !1;
  if (Ct) {
    var id;
    if (Ct) {
      var ld = "oninput" in document;
      if (!ld) {
        var dv = document.createElement("div");
        dv.setAttribute("oninput", "return;"), ld = typeof dv.oninput == "function";
      }
      id = ld;
    } else id = !1;
    fv = id && (!document.documentMode || 9 < document.documentMode);
  }
  function pv() {
    Xa && (Xa.detachEvent("onpropertychange", vv), ql = Xa = null);
  }
  function vv(n) {
    if (n.propertyName === "value" && Qo(ql)) {
      var r = [];
      ad(r, ql, n, It(n)), Uo(cv, r);
    }
  }
  function Xm(n, r, l) {
    n === "focusin" ? (pv(), Xa = r, ql = l, Xa.attachEvent("onpropertychange", vv)) : n === "focusout" && pv();
  }
  function hv(n) {
    if (n === "selectionchange" || n === "keyup" || n === "keydown") return Qo(ql);
  }
  function Km(n, r) {
    if (n === "click") return Qo(r);
  }
  function mv(n, r) {
    if (n === "input" || n === "change") return Qo(r);
  }
  function Zm(n, r) {
    return n === r && (n !== 0 || 1 / n === 1 / r) || n !== n && r !== r;
  }
  var Aa = typeof Object.is == "function" ? Object.is : Zm;
  function Wo(n, r) {
    if (Aa(n, r)) return !0;
    if (typeof n != "object" || n === null || typeof r != "object" || r === null) return !1;
    var l = Object.keys(n), o = Object.keys(r);
    if (l.length !== o.length) return !1;
    for (o = 0; o < l.length; o++) {
      var c = l[o];
      if (!ye.call(r, c) || !Aa(n[c], r[c])) return !1;
    }
    return !0;
  }
  function yv(n) {
    for (; n && n.firstChild; ) n = n.firstChild;
    return n;
  }
  function cc(n, r) {
    var l = yv(n);
    n = 0;
    for (var o; l; ) {
      if (l.nodeType === 3) {
        if (o = n + l.textContent.length, n <= r && o >= r) return { node: l, offset: r - n };
        n = o;
      }
      e: {
        for (; l; ) {
          if (l.nextSibling) {
            l = l.nextSibling;
            break e;
          }
          l = l.parentNode;
        }
        l = void 0;
      }
      l = yv(l);
    }
  }
  function cl(n, r) {
    return n && r ? n === r ? !0 : n && n.nodeType === 3 ? !1 : r && r.nodeType === 3 ? cl(n, r.parentNode) : "contains" in n ? n.contains(r) : n.compareDocumentPosition ? !!(n.compareDocumentPosition(r) & 16) : !1 : !1;
  }
  function Go() {
    for (var n = window, r = _n(); r instanceof n.HTMLIFrameElement; ) {
      try {
        var l = typeof r.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) n = r.contentWindow;
      else break;
      r = _n(n.document);
    }
    return r;
  }
  function fc(n) {
    var r = n && n.nodeName && n.nodeName.toLowerCase();
    return r && (r === "input" && (n.type === "text" || n.type === "search" || n.type === "tel" || n.type === "url" || n.type === "password") || r === "textarea" || n.contentEditable === "true");
  }
  function Wu(n) {
    var r = Go(), l = n.focusedElem, o = n.selectionRange;
    if (r !== l && l && l.ownerDocument && cl(l.ownerDocument.documentElement, l)) {
      if (o !== null && fc(l)) {
        if (r = o.start, n = o.end, n === void 0 && (n = r), "selectionStart" in l) l.selectionStart = r, l.selectionEnd = Math.min(n, l.value.length);
        else if (n = (r = l.ownerDocument || document) && r.defaultView || window, n.getSelection) {
          n = n.getSelection();
          var c = l.textContent.length, d = Math.min(o.start, c);
          o = o.end === void 0 ? d : Math.min(o.end, c), !n.extend && d > o && (c = o, o = d, d = c), c = cc(l, d);
          var m = cc(
            l,
            o
          );
          c && m && (n.rangeCount !== 1 || n.anchorNode !== c.node || n.anchorOffset !== c.offset || n.focusNode !== m.node || n.focusOffset !== m.offset) && (r = r.createRange(), r.setStart(c.node, c.offset), n.removeAllRanges(), d > o ? (n.addRange(r), n.extend(m.node, m.offset)) : (r.setEnd(m.node, m.offset), n.addRange(r)));
        }
      }
      for (r = [], n = l; n = n.parentNode; ) n.nodeType === 1 && r.push({ element: n, left: n.scrollLeft, top: n.scrollTop });
      for (typeof l.focus == "function" && l.focus(), l = 0; l < r.length; l++) n = r[l], n.element.scrollLeft = n.left, n.element.scrollTop = n.top;
    }
  }
  var Jm = Ct && "documentMode" in document && 11 >= document.documentMode, Gu = null, ud = null, qo = null, od = !1;
  function sd(n, r, l) {
    var o = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    od || Gu == null || Gu !== _n(o) || (o = Gu, "selectionStart" in o && fc(o) ? o = { start: o.selectionStart, end: o.selectionEnd } : (o = (o.ownerDocument && o.ownerDocument.defaultView || window).getSelection(), o = { anchorNode: o.anchorNode, anchorOffset: o.anchorOffset, focusNode: o.focusNode, focusOffset: o.focusOffset }), qo && Wo(qo, o) || (qo = o, o = Ko(ud, "onSelect"), 0 < o.length && (r = new nt("onSelect", "select", null, r, l), n.push({ event: r, listeners: o }), r.target = Gu)));
  }
  function dc(n, r) {
    var l = {};
    return l[n.toLowerCase()] = r.toLowerCase(), l["Webkit" + n] = "webkit" + r, l["Moz" + n] = "moz" + r, l;
  }
  var Xl = { animationend: dc("Animation", "AnimationEnd"), animationiteration: dc("Animation", "AnimationIteration"), animationstart: dc("Animation", "AnimationStart"), transitionend: dc("Transition", "TransitionEnd") }, $n = {}, cd = {};
  Ct && (cd = document.createElement("div").style, "AnimationEvent" in window || (delete Xl.animationend.animation, delete Xl.animationiteration.animation, delete Xl.animationstart.animation), "TransitionEvent" in window || delete Xl.transitionend.transition);
  function pc(n) {
    if ($n[n]) return $n[n];
    if (!Xl[n]) return n;
    var r = Xl[n], l;
    for (l in r) if (r.hasOwnProperty(l) && l in cd) return $n[n] = r[l];
    return n;
  }
  var gv = pc("animationend"), Sv = pc("animationiteration"), Ev = pc("animationstart"), Cv = pc("transitionend"), fd = /* @__PURE__ */ new Map(), vc = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function va(n, r) {
    fd.set(n, r), qe(r, [n]);
  }
  for (var dd = 0; dd < vc.length; dd++) {
    var Kl = vc[dd], ey = Kl.toLowerCase(), ty = Kl[0].toUpperCase() + Kl.slice(1);
    va(ey, "on" + ty);
  }
  va(gv, "onAnimationEnd"), va(Sv, "onAnimationIteration"), va(Ev, "onAnimationStart"), va("dblclick", "onDoubleClick"), va("focusin", "onFocus"), va("focusout", "onBlur"), va(Cv, "onTransitionEnd"), S("onMouseEnter", ["mouseout", "mouseover"]), S("onMouseLeave", ["mouseout", "mouseover"]), S("onPointerEnter", ["pointerout", "pointerover"]), S("onPointerLeave", ["pointerout", "pointerover"]), qe("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), qe("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), qe("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), qe("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), qe("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), qe("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var Xo = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), pd = new Set("cancel close invalid load scroll toggle".split(" ").concat(Xo));
  function hc(n, r, l) {
    var o = n.type || "unknown-event";
    n.currentTarget = l, mn(o, r, void 0, n), n.currentTarget = null;
  }
  function Zl(n, r) {
    r = (r & 4) !== 0;
    for (var l = 0; l < n.length; l++) {
      var o = n[l], c = o.event;
      o = o.listeners;
      e: {
        var d = void 0;
        if (r) for (var m = o.length - 1; 0 <= m; m--) {
          var E = o[m], T = E.instance, M = E.currentTarget;
          if (E = E.listener, T !== d && c.isPropagationStopped()) break e;
          hc(c, E, M), d = T;
        }
        else for (m = 0; m < o.length; m++) {
          if (E = o[m], T = E.instance, M = E.currentTarget, E = E.listener, T !== d && c.isPropagationStopped()) break e;
          hc(c, E, M), d = T;
        }
      }
    }
    if (el) throw n = tl, el = !1, tl = null, n;
  }
  function Dt(n, r) {
    var l = r[es];
    l === void 0 && (l = r[es] = /* @__PURE__ */ new Set());
    var o = n + "__bubble";
    l.has(o) || (Tv(r, n, 2, !1), l.add(o));
  }
  function mc(n, r, l) {
    var o = 0;
    r && (o |= 4), Tv(l, n, o, r);
  }
  var yc = "_reactListening" + Math.random().toString(36).slice(2);
  function qu(n) {
    if (!n[yc]) {
      n[yc] = !0, dt.forEach(function(l) {
        l !== "selectionchange" && (pd.has(l) || mc(l, !1, n), mc(l, !0, n));
      });
      var r = n.nodeType === 9 ? n : n.ownerDocument;
      r === null || r[yc] || (r[yc] = !0, mc("selectionchange", !1, r));
    }
  }
  function Tv(n, r, l, o) {
    switch (Yu(r)) {
      case 1:
        var c = Pu;
        break;
      case 4:
        c = Bu;
        break;
      default:
        c = ol;
    }
    l = c.bind(null, r, l, n), c = void 0, !ca || r !== "touchstart" && r !== "touchmove" && r !== "wheel" || (c = !0), o ? c !== void 0 ? n.addEventListener(r, l, { capture: !0, passive: c }) : n.addEventListener(r, l, !0) : c !== void 0 ? n.addEventListener(r, l, { passive: c }) : n.addEventListener(r, l, !1);
  }
  function gc(n, r, l, o, c) {
    var d = o;
    if (!(r & 1) && !(r & 2) && o !== null) e: for (; ; ) {
      if (o === null) return;
      var m = o.tag;
      if (m === 3 || m === 4) {
        var E = o.stateNode.containerInfo;
        if (E === c || E.nodeType === 8 && E.parentNode === c) break;
        if (m === 4) for (m = o.return; m !== null; ) {
          var T = m.tag;
          if ((T === 3 || T === 4) && (T = m.stateNode.containerInfo, T === c || T.nodeType === 8 && T.parentNode === c)) return;
          m = m.return;
        }
        for (; E !== null; ) {
          if (m = eu(E), m === null) return;
          if (T = m.tag, T === 5 || T === 6) {
            o = d = m;
            continue e;
          }
          E = E.parentNode;
        }
      }
      o = o.return;
    }
    Uo(function() {
      var M = d, Y = It(l), Q = [];
      e: {
        var $ = fd.get(n);
        if ($ !== void 0) {
          var ue = nt, pe = n;
          switch (n) {
            case "keypress":
              if (A(l) === 0) break e;
            case "keydown":
            case "keyup":
              ue = td;
              break;
            case "focusin":
              pe = "focus", ue = Gl;
              break;
            case "focusout":
              pe = "blur", ue = Gl;
              break;
            case "beforeblur":
            case "afterblur":
              ue = Gl;
              break;
            case "click":
              if (l.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              ue = sl;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              ue = bi;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              ue = rv;
              break;
            case gv:
            case Sv:
            case Ev:
              ue = uc;
              break;
            case Cv:
              ue = Di;
              break;
            case "scroll":
              ue = Bt;
              break;
            case "wheel":
              ue = ki;
              break;
            case "copy":
            case "cut":
            case "paste":
              ue = Jp;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              ue = nv;
          }
          var me = (r & 4) !== 0, vn = !me && n === "scroll", _ = me ? $ !== null ? $ + "Capture" : null : $;
          me = [];
          for (var w = M, O; w !== null; ) {
            O = w;
            var I = O.stateNode;
            if (O.tag === 5 && I !== null && (O = I, _ !== null && (I = Gr(w, _), I != null && me.push(Xu(w, I, O)))), vn) break;
            w = w.return;
          }
          0 < me.length && ($ = new ue($, pe, null, l, Y), Q.push({ event: $, listeners: me }));
        }
      }
      if (!(r & 7)) {
        e: {
          if ($ = n === "mouseover" || n === "pointerover", ue = n === "mouseout" || n === "pointerout", $ && l !== ln && (pe = l.relatedTarget || l.fromElement) && (eu(pe) || pe[Oi])) break e;
          if ((ue || $) && ($ = Y.window === Y ? Y : ($ = Y.ownerDocument) ? $.defaultView || $.parentWindow : window, ue ? (pe = l.relatedTarget || l.toElement, ue = M, pe = pe ? eu(pe) : null, pe !== null && (vn = qr(pe), pe !== vn || pe.tag !== 5 && pe.tag !== 6) && (pe = null)) : (ue = null, pe = M), ue !== pe)) {
            if (me = sl, I = "onMouseLeave", _ = "onMouseEnter", w = "mouse", (n === "pointerout" || n === "pointerover") && (me = nv, I = "onPointerLeave", _ = "onPointerEnter", w = "pointer"), vn = ue == null ? $ : Ha(ue), O = pe == null ? $ : Ha(pe), $ = new me(I, w + "leave", ue, l, Y), $.target = vn, $.relatedTarget = O, I = null, eu(Y) === M && (me = new me(_, w + "enter", pe, l, Y), me.target = O, me.relatedTarget = vn, I = me), vn = I, ue && pe) t: {
              for (me = ue, _ = pe, w = 0, O = me; O; O = fl(O)) w++;
              for (O = 0, I = _; I; I = fl(I)) O++;
              for (; 0 < w - O; ) me = fl(me), w--;
              for (; 0 < O - w; ) _ = fl(_), O--;
              for (; w--; ) {
                if (me === _ || _ !== null && me === _.alternate) break t;
                me = fl(me), _ = fl(_);
              }
              me = null;
            }
            else me = null;
            ue !== null && Rv(Q, $, ue, me, !1), pe !== null && vn !== null && Rv(Q, vn, pe, me, !0);
          }
        }
        e: {
          if ($ = M ? Ha(M) : window, ue = $.nodeName && $.nodeName.toLowerCase(), ue === "select" || ue === "input" && $.type === "file") var ve = qm;
          else if (sv($)) if (fv) ve = mv;
          else {
            ve = hv;
            var ke = Xm;
          }
          else (ue = $.nodeName) && ue.toLowerCase() === "input" && ($.type === "checkbox" || $.type === "radio") && (ve = Km);
          if (ve && (ve = ve(n, M))) {
            ad(Q, ve, l, Y);
            break e;
          }
          ke && ke(n, $, M), n === "focusout" && (ke = $._wrapperState) && ke.controlled && $.type === "number" && Ki($, "number", $.value);
        }
        switch (ke = M ? Ha(M) : window, n) {
          case "focusin":
            (sv(ke) || ke.contentEditable === "true") && (Gu = ke, ud = M, qo = null);
            break;
          case "focusout":
            qo = ud = Gu = null;
            break;
          case "mousedown":
            od = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            od = !1, sd(Q, l, Y);
            break;
          case "selectionchange":
            if (Jm) break;
          case "keydown":
          case "keyup":
            sd(Q, l, Y);
        }
        var Me;
        if (Iu) e: {
          switch (n) {
            case "compositionstart":
              var Pe = "onCompositionStart";
              break e;
            case "compositionend":
              Pe = "onCompositionEnd";
              break e;
            case "compositionupdate":
              Pe = "onCompositionUpdate";
              break e;
          }
          Pe = void 0;
        }
        else Qu ? lv(n, l) && (Pe = "onCompositionEnd") : n === "keydown" && l.keyCode === 229 && (Pe = "onCompositionStart");
        Pe && (av && l.locale !== "ko" && (Qu || Pe !== "onCompositionStart" ? Pe === "onCompositionEnd" && Qu && (Me = N()) : (Ua = Y, h = "value" in Ua ? Ua.value : Ua.textContent, Qu = !0)), ke = Ko(M, Pe), 0 < ke.length && (Pe = new Zf(Pe, n, null, l, Y), Q.push({ event: Pe, listeners: ke }), Me ? Pe.data = Me : (Me = uv(l), Me !== null && (Pe.data = Me)))), (Me = Io ? ov(n, l) : Wm(n, l)) && (M = Ko(M, "onBeforeInput"), 0 < M.length && (Y = new Zf("onBeforeInput", "beforeinput", null, l, Y), Q.push({ event: Y, listeners: M }), Y.data = Me));
      }
      Zl(Q, r);
    });
  }
  function Xu(n, r, l) {
    return { instance: n, listener: r, currentTarget: l };
  }
  function Ko(n, r) {
    for (var l = r + "Capture", o = []; n !== null; ) {
      var c = n, d = c.stateNode;
      c.tag === 5 && d !== null && (c = d, d = Gr(n, l), d != null && o.unshift(Xu(n, d, c)), d = Gr(n, r), d != null && o.push(Xu(n, d, c))), n = n.return;
    }
    return o;
  }
  function fl(n) {
    if (n === null) return null;
    do
      n = n.return;
    while (n && n.tag !== 5);
    return n || null;
  }
  function Rv(n, r, l, o, c) {
    for (var d = r._reactName, m = []; l !== null && l !== o; ) {
      var E = l, T = E.alternate, M = E.stateNode;
      if (T !== null && T === o) break;
      E.tag === 5 && M !== null && (E = M, c ? (T = Gr(l, d), T != null && m.unshift(Xu(l, T, E))) : c || (T = Gr(l, d), T != null && m.push(Xu(l, T, E)))), l = l.return;
    }
    m.length !== 0 && n.push({ event: r, listeners: m });
  }
  var wv = /\r\n?/g, ny = /\u0000|\uFFFD/g;
  function xv(n) {
    return (typeof n == "string" ? n : "" + n).replace(wv, `
`).replace(ny, "");
  }
  function Sc(n, r, l) {
    if (r = xv(r), xv(n) !== r && l) throw Error(U(425));
  }
  function dl() {
  }
  var Zo = null, Jl = null;
  function Ec(n, r) {
    return n === "textarea" || n === "noscript" || typeof r.children == "string" || typeof r.children == "number" || typeof r.dangerouslySetInnerHTML == "object" && r.dangerouslySetInnerHTML !== null && r.dangerouslySetInnerHTML.__html != null;
  }
  var Cc = typeof setTimeout == "function" ? setTimeout : void 0, vd = typeof clearTimeout == "function" ? clearTimeout : void 0, bv = typeof Promise == "function" ? Promise : void 0, Ku = typeof queueMicrotask == "function" ? queueMicrotask : typeof bv < "u" ? function(n) {
    return bv.resolve(null).then(n).catch(Tc);
  } : Cc;
  function Tc(n) {
    setTimeout(function() {
      throw n;
    });
  }
  function Zu(n, r) {
    var l = r, o = 0;
    do {
      var c = l.nextSibling;
      if (n.removeChild(l), c && c.nodeType === 8) if (l = c.data, l === "/$") {
        if (o === 0) {
          n.removeChild(c), za(r);
          return;
        }
        o--;
      } else l !== "$" && l !== "$?" && l !== "$!" || o++;
      l = c;
    } while (l);
    za(r);
  }
  function Ka(n) {
    for (; n != null; n = n.nextSibling) {
      var r = n.nodeType;
      if (r === 1 || r === 3) break;
      if (r === 8) {
        if (r = n.data, r === "$" || r === "$!" || r === "$?") break;
        if (r === "/$") return null;
      }
    }
    return n;
  }
  function _v(n) {
    n = n.previousSibling;
    for (var r = 0; n; ) {
      if (n.nodeType === 8) {
        var l = n.data;
        if (l === "$" || l === "$!" || l === "$?") {
          if (r === 0) return n;
          r--;
        } else l === "/$" && r++;
      }
      n = n.previousSibling;
    }
    return null;
  }
  var pl = Math.random().toString(36).slice(2), Za = "__reactFiber$" + pl, Jo = "__reactProps$" + pl, Oi = "__reactContainer$" + pl, es = "__reactEvents$" + pl, Ju = "__reactListeners$" + pl, ry = "__reactHandles$" + pl;
  function eu(n) {
    var r = n[Za];
    if (r) return r;
    for (var l = n.parentNode; l; ) {
      if (r = l[Oi] || l[Za]) {
        if (l = r.alternate, r.child !== null || l !== null && l.child !== null) for (n = _v(n); n !== null; ) {
          if (l = n[Za]) return l;
          n = _v(n);
        }
        return r;
      }
      n = l, l = n.parentNode;
    }
    return null;
  }
  function we(n) {
    return n = n[Za] || n[Oi], !n || n.tag !== 5 && n.tag !== 6 && n.tag !== 13 && n.tag !== 3 ? null : n;
  }
  function Ha(n) {
    if (n.tag === 5 || n.tag === 6) return n.stateNode;
    throw Error(U(33));
  }
  function tn(n) {
    return n[Jo] || null;
  }
  var vt = [], ha = -1;
  function ma(n) {
    return { current: n };
  }
  function $t(n) {
    0 > ha || (n.current = vt[ha], vt[ha] = null, ha--);
  }
  function Ee(n, r) {
    ha++, vt[ha] = n.current, n.current = r;
  }
  var rr = {}, un = ma(rr), On = ma(!1), Lr = rr;
  function Nr(n, r) {
    var l = n.type.contextTypes;
    if (!l) return rr;
    var o = n.stateNode;
    if (o && o.__reactInternalMemoizedUnmaskedChildContext === r) return o.__reactInternalMemoizedMaskedChildContext;
    var c = {}, d;
    for (d in l) c[d] = r[d];
    return o && (n = n.stateNode, n.__reactInternalMemoizedUnmaskedChildContext = r, n.__reactInternalMemoizedMaskedChildContext = c), c;
  }
  function gn(n) {
    return n = n.childContextTypes, n != null;
  }
  function eo() {
    $t(On), $t(un);
  }
  function Dv(n, r, l) {
    if (un.current !== rr) throw Error(U(168));
    Ee(un, r), Ee(On, l);
  }
  function ts(n, r, l) {
    var o = n.stateNode;
    if (r = r.childContextTypes, typeof o.getChildContext != "function") return l;
    o = o.getChildContext();
    for (var c in o) if (!(c in r)) throw Error(U(108, it(n) || "Unknown", c));
    return re({}, l, o);
  }
  function An(n) {
    return n = (n = n.stateNode) && n.__reactInternalMemoizedMergedChildContext || rr, Lr = un.current, Ee(un, n), Ee(On, On.current), !0;
  }
  function Rc(n, r, l) {
    var o = n.stateNode;
    if (!o) throw Error(U(169));
    l ? (n = ts(n, r, Lr), o.__reactInternalMemoizedMergedChildContext = n, $t(On), $t(un), Ee(un, n)) : $t(On), Ee(On, l);
  }
  var Ja = null, to = !1, Li = !1;
  function wc(n) {
    Ja === null ? Ja = [n] : Ja.push(n);
  }
  function vl(n) {
    to = !0, wc(n);
  }
  function ei() {
    if (!Li && Ja !== null) {
      Li = !0;
      var n = 0, r = Tt;
      try {
        var l = Ja;
        for (Tt = 1; n < l.length; n++) {
          var o = l[n];
          do
            o = o(!0);
          while (o !== null);
        }
        Ja = null, to = !1;
      } catch (c) {
        throw Ja !== null && (Ja = Ja.slice(n + 1)), nc(Ri, ei), c;
      } finally {
        Tt = r, Li = !1;
      }
    }
    return null;
  }
  var hl = [], ml = 0, yl = null, Ni = 0, Sn = [], ya = 0, Kr = null, ti = 1, ni = "";
  function tu(n, r) {
    hl[ml++] = Ni, hl[ml++] = yl, yl = n, Ni = r;
  }
  function kv(n, r, l) {
    Sn[ya++] = ti, Sn[ya++] = ni, Sn[ya++] = Kr, Kr = n;
    var o = ti;
    n = ni;
    var c = 32 - cr(o) - 1;
    o &= ~(1 << c), l += 1;
    var d = 32 - cr(r) + c;
    if (30 < d) {
      var m = c - c % 5;
      d = (o & (1 << m) - 1).toString(32), o >>= m, c -= m, ti = 1 << 32 - cr(r) + c | l << c | o, ni = d + n;
    } else ti = 1 << d | l << c | o, ni = n;
  }
  function xc(n) {
    n.return !== null && (tu(n, 1), kv(n, 1, 0));
  }
  function bc(n) {
    for (; n === yl; ) yl = hl[--ml], hl[ml] = null, Ni = hl[--ml], hl[ml] = null;
    for (; n === Kr; ) Kr = Sn[--ya], Sn[ya] = null, ni = Sn[--ya], Sn[ya] = null, ti = Sn[--ya], Sn[ya] = null;
  }
  var Mr = null, zr = null, Xt = !1, ga = null;
  function hd(n, r) {
    var l = Ra(5, null, null, 0);
    l.elementType = "DELETED", l.stateNode = r, l.return = n, r = n.deletions, r === null ? (n.deletions = [l], n.flags |= 16) : r.push(l);
  }
  function Ov(n, r) {
    switch (n.tag) {
      case 5:
        var l = n.type;
        return r = r.nodeType !== 1 || l.toLowerCase() !== r.nodeName.toLowerCase() ? null : r, r !== null ? (n.stateNode = r, Mr = n, zr = Ka(r.firstChild), !0) : !1;
      case 6:
        return r = n.pendingProps === "" || r.nodeType !== 3 ? null : r, r !== null ? (n.stateNode = r, Mr = n, zr = null, !0) : !1;
      case 13:
        return r = r.nodeType !== 8 ? null : r, r !== null ? (l = Kr !== null ? { id: ti, overflow: ni } : null, n.memoizedState = { dehydrated: r, treeContext: l, retryLane: 1073741824 }, l = Ra(18, null, null, 0), l.stateNode = r, l.return = n, n.child = l, Mr = n, zr = null, !0) : !1;
      default:
        return !1;
    }
  }
  function md(n) {
    return (n.mode & 1) !== 0 && (n.flags & 128) === 0;
  }
  function yd(n) {
    if (Xt) {
      var r = zr;
      if (r) {
        var l = r;
        if (!Ov(n, r)) {
          if (md(n)) throw Error(U(418));
          r = Ka(l.nextSibling);
          var o = Mr;
          r && Ov(n, r) ? hd(o, l) : (n.flags = n.flags & -4097 | 2, Xt = !1, Mr = n);
        }
      } else {
        if (md(n)) throw Error(U(418));
        n.flags = n.flags & -4097 | 2, Xt = !1, Mr = n;
      }
    }
  }
  function Ln(n) {
    for (n = n.return; n !== null && n.tag !== 5 && n.tag !== 3 && n.tag !== 13; ) n = n.return;
    Mr = n;
  }
  function _c(n) {
    if (n !== Mr) return !1;
    if (!Xt) return Ln(n), Xt = !0, !1;
    var r;
    if ((r = n.tag !== 3) && !(r = n.tag !== 5) && (r = n.type, r = r !== "head" && r !== "body" && !Ec(n.type, n.memoizedProps)), r && (r = zr)) {
      if (md(n)) throw ns(), Error(U(418));
      for (; r; ) hd(n, r), r = Ka(r.nextSibling);
    }
    if (Ln(n), n.tag === 13) {
      if (n = n.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(U(317));
      e: {
        for (n = n.nextSibling, r = 0; n; ) {
          if (n.nodeType === 8) {
            var l = n.data;
            if (l === "/$") {
              if (r === 0) {
                zr = Ka(n.nextSibling);
                break e;
              }
              r--;
            } else l !== "$" && l !== "$!" && l !== "$?" || r++;
          }
          n = n.nextSibling;
        }
        zr = null;
      }
    } else zr = Mr ? Ka(n.stateNode.nextSibling) : null;
    return !0;
  }
  function ns() {
    for (var n = zr; n; ) n = Ka(n.nextSibling);
  }
  function gl() {
    zr = Mr = null, Xt = !1;
  }
  function Mi(n) {
    ga === null ? ga = [n] : ga.push(n);
  }
  var ay = We.ReactCurrentBatchConfig;
  function nu(n, r, l) {
    if (n = l.ref, n !== null && typeof n != "function" && typeof n != "object") {
      if (l._owner) {
        if (l = l._owner, l) {
          if (l.tag !== 1) throw Error(U(309));
          var o = l.stateNode;
        }
        if (!o) throw Error(U(147, n));
        var c = o, d = "" + n;
        return r !== null && r.ref !== null && typeof r.ref == "function" && r.ref._stringRef === d ? r.ref : (r = function(m) {
          var E = c.refs;
          m === null ? delete E[d] : E[d] = m;
        }, r._stringRef = d, r);
      }
      if (typeof n != "string") throw Error(U(284));
      if (!l._owner) throw Error(U(290, n));
    }
    return n;
  }
  function Dc(n, r) {
    throw n = Object.prototype.toString.call(r), Error(U(31, n === "[object Object]" ? "object with keys {" + Object.keys(r).join(", ") + "}" : n));
  }
  function Lv(n) {
    var r = n._init;
    return r(n._payload);
  }
  function ru(n) {
    function r(_, w) {
      if (n) {
        var O = _.deletions;
        O === null ? (_.deletions = [w], _.flags |= 16) : O.push(w);
      }
    }
    function l(_, w) {
      if (!n) return null;
      for (; w !== null; ) r(_, w), w = w.sibling;
      return null;
    }
    function o(_, w) {
      for (_ = /* @__PURE__ */ new Map(); w !== null; ) w.key !== null ? _.set(w.key, w) : _.set(w.index, w), w = w.sibling;
      return _;
    }
    function c(_, w) {
      return _ = bl(_, w), _.index = 0, _.sibling = null, _;
    }
    function d(_, w, O) {
      return _.index = O, n ? (O = _.alternate, O !== null ? (O = O.index, O < w ? (_.flags |= 2, w) : O) : (_.flags |= 2, w)) : (_.flags |= 1048576, w);
    }
    function m(_) {
      return n && _.alternate === null && (_.flags |= 2), _;
    }
    function E(_, w, O, I) {
      return w === null || w.tag !== 6 ? (w = Gd(O, _.mode, I), w.return = _, w) : (w = c(w, O), w.return = _, w);
    }
    function T(_, w, O, I) {
      var ve = O.type;
      return ve === Fe ? Y(_, w, O.props.children, I, O.key) : w !== null && (w.elementType === ve || typeof ve == "object" && ve !== null && ve.$$typeof === Ot && Lv(ve) === w.type) ? (I = c(w, O.props), I.ref = nu(_, w, O), I.return = _, I) : (I = Ns(O.type, O.key, O.props, null, _.mode, I), I.ref = nu(_, w, O), I.return = _, I);
    }
    function M(_, w, O, I) {
      return w === null || w.tag !== 4 || w.stateNode.containerInfo !== O.containerInfo || w.stateNode.implementation !== O.implementation ? (w = of(O, _.mode, I), w.return = _, w) : (w = c(w, O.children || []), w.return = _, w);
    }
    function Y(_, w, O, I, ve) {
      return w === null || w.tag !== 7 ? (w = ji(O, _.mode, I, ve), w.return = _, w) : (w = c(w, O), w.return = _, w);
    }
    function Q(_, w, O) {
      if (typeof w == "string" && w !== "" || typeof w == "number") return w = Gd("" + w, _.mode, O), w.return = _, w;
      if (typeof w == "object" && w !== null) {
        switch (w.$$typeof) {
          case Te:
            return O = Ns(w.type, w.key, w.props, null, _.mode, O), O.ref = nu(_, null, w), O.return = _, O;
          case et:
            return w = of(w, _.mode, O), w.return = _, w;
          case Ot:
            var I = w._init;
            return Q(_, I(w._payload), O);
        }
        if (tr(w) || Re(w)) return w = ji(w, _.mode, O, null), w.return = _, w;
        Dc(_, w);
      }
      return null;
    }
    function $(_, w, O, I) {
      var ve = w !== null ? w.key : null;
      if (typeof O == "string" && O !== "" || typeof O == "number") return ve !== null ? null : E(_, w, "" + O, I);
      if (typeof O == "object" && O !== null) {
        switch (O.$$typeof) {
          case Te:
            return O.key === ve ? T(_, w, O, I) : null;
          case et:
            return O.key === ve ? M(_, w, O, I) : null;
          case Ot:
            return ve = O._init, $(
              _,
              w,
              ve(O._payload),
              I
            );
        }
        if (tr(O) || Re(O)) return ve !== null ? null : Y(_, w, O, I, null);
        Dc(_, O);
      }
      return null;
    }
    function ue(_, w, O, I, ve) {
      if (typeof I == "string" && I !== "" || typeof I == "number") return _ = _.get(O) || null, E(w, _, "" + I, ve);
      if (typeof I == "object" && I !== null) {
        switch (I.$$typeof) {
          case Te:
            return _ = _.get(I.key === null ? O : I.key) || null, T(w, _, I, ve);
          case et:
            return _ = _.get(I.key === null ? O : I.key) || null, M(w, _, I, ve);
          case Ot:
            var ke = I._init;
            return ue(_, w, O, ke(I._payload), ve);
        }
        if (tr(I) || Re(I)) return _ = _.get(O) || null, Y(w, _, I, ve, null);
        Dc(w, I);
      }
      return null;
    }
    function pe(_, w, O, I) {
      for (var ve = null, ke = null, Me = w, Pe = w = 0, jn = null; Me !== null && Pe < O.length; Pe++) {
        Me.index > Pe ? (jn = Me, Me = null) : jn = Me.sibling;
        var xt = $(_, Me, O[Pe], I);
        if (xt === null) {
          Me === null && (Me = jn);
          break;
        }
        n && Me && xt.alternate === null && r(_, Me), w = d(xt, w, Pe), ke === null ? ve = xt : ke.sibling = xt, ke = xt, Me = jn;
      }
      if (Pe === O.length) return l(_, Me), Xt && tu(_, Pe), ve;
      if (Me === null) {
        for (; Pe < O.length; Pe++) Me = Q(_, O[Pe], I), Me !== null && (w = d(Me, w, Pe), ke === null ? ve = Me : ke.sibling = Me, ke = Me);
        return Xt && tu(_, Pe), ve;
      }
      for (Me = o(_, Me); Pe < O.length; Pe++) jn = ue(Me, _, Pe, O[Pe], I), jn !== null && (n && jn.alternate !== null && Me.delete(jn.key === null ? Pe : jn.key), w = d(jn, w, Pe), ke === null ? ve = jn : ke.sibling = jn, ke = jn);
      return n && Me.forEach(function(kl) {
        return r(_, kl);
      }), Xt && tu(_, Pe), ve;
    }
    function me(_, w, O, I) {
      var ve = Re(O);
      if (typeof ve != "function") throw Error(U(150));
      if (O = ve.call(O), O == null) throw Error(U(151));
      for (var ke = ve = null, Me = w, Pe = w = 0, jn = null, xt = O.next(); Me !== null && !xt.done; Pe++, xt = O.next()) {
        Me.index > Pe ? (jn = Me, Me = null) : jn = Me.sibling;
        var kl = $(_, Me, xt.value, I);
        if (kl === null) {
          Me === null && (Me = jn);
          break;
        }
        n && Me && kl.alternate === null && r(_, Me), w = d(kl, w, Pe), ke === null ? ve = kl : ke.sibling = kl, ke = kl, Me = jn;
      }
      if (xt.done) return l(
        _,
        Me
      ), Xt && tu(_, Pe), ve;
      if (Me === null) {
        for (; !xt.done; Pe++, xt = O.next()) xt = Q(_, xt.value, I), xt !== null && (w = d(xt, w, Pe), ke === null ? ve = xt : ke.sibling = xt, ke = xt);
        return Xt && tu(_, Pe), ve;
      }
      for (Me = o(_, Me); !xt.done; Pe++, xt = O.next()) xt = ue(Me, _, Pe, xt.value, I), xt !== null && (n && xt.alternate !== null && Me.delete(xt.key === null ? Pe : xt.key), w = d(xt, w, Pe), ke === null ? ve = xt : ke.sibling = xt, ke = xt);
      return n && Me.forEach(function(ph) {
        return r(_, ph);
      }), Xt && tu(_, Pe), ve;
    }
    function vn(_, w, O, I) {
      if (typeof O == "object" && O !== null && O.type === Fe && O.key === null && (O = O.props.children), typeof O == "object" && O !== null) {
        switch (O.$$typeof) {
          case Te:
            e: {
              for (var ve = O.key, ke = w; ke !== null; ) {
                if (ke.key === ve) {
                  if (ve = O.type, ve === Fe) {
                    if (ke.tag === 7) {
                      l(_, ke.sibling), w = c(ke, O.props.children), w.return = _, _ = w;
                      break e;
                    }
                  } else if (ke.elementType === ve || typeof ve == "object" && ve !== null && ve.$$typeof === Ot && Lv(ve) === ke.type) {
                    l(_, ke.sibling), w = c(ke, O.props), w.ref = nu(_, ke, O), w.return = _, _ = w;
                    break e;
                  }
                  l(_, ke);
                  break;
                } else r(_, ke);
                ke = ke.sibling;
              }
              O.type === Fe ? (w = ji(O.props.children, _.mode, I, O.key), w.return = _, _ = w) : (I = Ns(O.type, O.key, O.props, null, _.mode, I), I.ref = nu(_, w, O), I.return = _, _ = I);
            }
            return m(_);
          case et:
            e: {
              for (ke = O.key; w !== null; ) {
                if (w.key === ke) if (w.tag === 4 && w.stateNode.containerInfo === O.containerInfo && w.stateNode.implementation === O.implementation) {
                  l(_, w.sibling), w = c(w, O.children || []), w.return = _, _ = w;
                  break e;
                } else {
                  l(_, w);
                  break;
                }
                else r(_, w);
                w = w.sibling;
              }
              w = of(O, _.mode, I), w.return = _, _ = w;
            }
            return m(_);
          case Ot:
            return ke = O._init, vn(_, w, ke(O._payload), I);
        }
        if (tr(O)) return pe(_, w, O, I);
        if (Re(O)) return me(_, w, O, I);
        Dc(_, O);
      }
      return typeof O == "string" && O !== "" || typeof O == "number" ? (O = "" + O, w !== null && w.tag === 6 ? (l(_, w.sibling), w = c(w, O), w.return = _, _ = w) : (l(_, w), w = Gd(O, _.mode, I), w.return = _, _ = w), m(_)) : l(_, w);
    }
    return vn;
  }
  var cn = ru(!0), ae = ru(!1), Zr = ma(null), Ur = null, no = null, gd = null;
  function Sd() {
    gd = no = Ur = null;
  }
  function Ed(n) {
    var r = Zr.current;
    $t(Zr), n._currentValue = r;
  }
  function Cd(n, r, l) {
    for (; n !== null; ) {
      var o = n.alternate;
      if ((n.childLanes & r) !== r ? (n.childLanes |= r, o !== null && (o.childLanes |= r)) : o !== null && (o.childLanes & r) !== r && (o.childLanes |= r), n === l) break;
      n = n.return;
    }
  }
  function nn(n, r) {
    Ur = n, gd = no = null, n = n.dependencies, n !== null && n.firstContext !== null && (n.lanes & r && (Cn = !0), n.firstContext = null);
  }
  function Sa(n) {
    var r = n._currentValue;
    if (gd !== n) if (n = { context: n, memoizedValue: r, next: null }, no === null) {
      if (Ur === null) throw Error(U(308));
      no = n, Ur.dependencies = { lanes: 0, firstContext: n };
    } else no = no.next = n;
    return r;
  }
  var au = null;
  function Td(n) {
    au === null ? au = [n] : au.push(n);
  }
  function Rd(n, r, l, o) {
    var c = r.interleaved;
    return c === null ? (l.next = l, Td(r)) : (l.next = c.next, c.next = l), r.interleaved = l, Jr(n, o);
  }
  function Jr(n, r) {
    n.lanes |= r;
    var l = n.alternate;
    for (l !== null && (l.lanes |= r), l = n, n = n.return; n !== null; ) n.childLanes |= r, l = n.alternate, l !== null && (l.childLanes |= r), l = n, n = n.return;
    return l.tag === 3 ? l.stateNode : null;
  }
  var ea = !1;
  function wd(n) {
    n.updateQueue = { baseState: n.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function Nv(n, r) {
    n = n.updateQueue, r.updateQueue === n && (r.updateQueue = { baseState: n.baseState, firstBaseUpdate: n.firstBaseUpdate, lastBaseUpdate: n.lastBaseUpdate, shared: n.shared, effects: n.effects });
  }
  function zi(n, r) {
    return { eventTime: n, lane: r, tag: 0, payload: null, callback: null, next: null };
  }
  function Sl(n, r, l) {
    var o = n.updateQueue;
    if (o === null) return null;
    if (o = o.shared, ht & 2) {
      var c = o.pending;
      return c === null ? r.next = r : (r.next = c.next, c.next = r), o.pending = r, Jr(n, l);
    }
    return c = o.interleaved, c === null ? (r.next = r, Td(o)) : (r.next = c.next, c.next = r), o.interleaved = r, Jr(n, l);
  }
  function kc(n, r, l) {
    if (r = r.updateQueue, r !== null && (r = r.shared, (l & 4194240) !== 0)) {
      var o = r.lanes;
      o &= n.pendingLanes, l |= o, r.lanes = l, xi(n, l);
    }
  }
  function Mv(n, r) {
    var l = n.updateQueue, o = n.alternate;
    if (o !== null && (o = o.updateQueue, l === o)) {
      var c = null, d = null;
      if (l = l.firstBaseUpdate, l !== null) {
        do {
          var m = { eventTime: l.eventTime, lane: l.lane, tag: l.tag, payload: l.payload, callback: l.callback, next: null };
          d === null ? c = d = m : d = d.next = m, l = l.next;
        } while (l !== null);
        d === null ? c = d = r : d = d.next = r;
      } else c = d = r;
      l = { baseState: o.baseState, firstBaseUpdate: c, lastBaseUpdate: d, shared: o.shared, effects: o.effects }, n.updateQueue = l;
      return;
    }
    n = l.lastBaseUpdate, n === null ? l.firstBaseUpdate = r : n.next = r, l.lastBaseUpdate = r;
  }
  function rs(n, r, l, o) {
    var c = n.updateQueue;
    ea = !1;
    var d = c.firstBaseUpdate, m = c.lastBaseUpdate, E = c.shared.pending;
    if (E !== null) {
      c.shared.pending = null;
      var T = E, M = T.next;
      T.next = null, m === null ? d = M : m.next = M, m = T;
      var Y = n.alternate;
      Y !== null && (Y = Y.updateQueue, E = Y.lastBaseUpdate, E !== m && (E === null ? Y.firstBaseUpdate = M : E.next = M, Y.lastBaseUpdate = T));
    }
    if (d !== null) {
      var Q = c.baseState;
      m = 0, Y = M = T = null, E = d;
      do {
        var $ = E.lane, ue = E.eventTime;
        if ((o & $) === $) {
          Y !== null && (Y = Y.next = {
            eventTime: ue,
            lane: 0,
            tag: E.tag,
            payload: E.payload,
            callback: E.callback,
            next: null
          });
          e: {
            var pe = n, me = E;
            switch ($ = r, ue = l, me.tag) {
              case 1:
                if (pe = me.payload, typeof pe == "function") {
                  Q = pe.call(ue, Q, $);
                  break e;
                }
                Q = pe;
                break e;
              case 3:
                pe.flags = pe.flags & -65537 | 128;
              case 0:
                if (pe = me.payload, $ = typeof pe == "function" ? pe.call(ue, Q, $) : pe, $ == null) break e;
                Q = re({}, Q, $);
                break e;
              case 2:
                ea = !0;
            }
          }
          E.callback !== null && E.lane !== 0 && (n.flags |= 64, $ = c.effects, $ === null ? c.effects = [E] : $.push(E));
        } else ue = { eventTime: ue, lane: $, tag: E.tag, payload: E.payload, callback: E.callback, next: null }, Y === null ? (M = Y = ue, T = Q) : Y = Y.next = ue, m |= $;
        if (E = E.next, E === null) {
          if (E = c.shared.pending, E === null) break;
          $ = E, E = $.next, $.next = null, c.lastBaseUpdate = $, c.shared.pending = null;
        }
      } while (!0);
      if (Y === null && (T = Q), c.baseState = T, c.firstBaseUpdate = M, c.lastBaseUpdate = Y, r = c.shared.interleaved, r !== null) {
        c = r;
        do
          m |= c.lane, c = c.next;
        while (c !== r);
      } else d === null && (c.shared.lanes = 0);
      ui |= m, n.lanes = m, n.memoizedState = Q;
    }
  }
  function xd(n, r, l) {
    if (n = r.effects, r.effects = null, n !== null) for (r = 0; r < n.length; r++) {
      var o = n[r], c = o.callback;
      if (c !== null) {
        if (o.callback = null, o = l, typeof c != "function") throw Error(U(191, c));
        c.call(o);
      }
    }
  }
  var as = {}, ri = ma(as), is = ma(as), ls = ma(as);
  function iu(n) {
    if (n === as) throw Error(U(174));
    return n;
  }
  function bd(n, r) {
    switch (Ee(ls, r), Ee(is, n), Ee(ri, as), n = r.nodeType, n) {
      case 9:
      case 11:
        r = (r = r.documentElement) ? r.namespaceURI : Ia(null, "");
        break;
      default:
        n = n === 8 ? r.parentNode : r, r = n.namespaceURI || null, n = n.tagName, r = Ia(r, n);
    }
    $t(ri), Ee(ri, r);
  }
  function lu() {
    $t(ri), $t(is), $t(ls);
  }
  function zv(n) {
    iu(ls.current);
    var r = iu(ri.current), l = Ia(r, n.type);
    r !== l && (Ee(is, n), Ee(ri, l));
  }
  function Oc(n) {
    is.current === n && ($t(ri), $t(is));
  }
  var rn = ma(0);
  function Lc(n) {
    for (var r = n; r !== null; ) {
      if (r.tag === 13) {
        var l = r.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || l.data === "$?" || l.data === "$!")) return r;
      } else if (r.tag === 19 && r.memoizedProps.revealOrder !== void 0) {
        if (r.flags & 128) return r;
      } else if (r.child !== null) {
        r.child.return = r, r = r.child;
        continue;
      }
      if (r === n) break;
      for (; r.sibling === null; ) {
        if (r.return === null || r.return === n) return null;
        r = r.return;
      }
      r.sibling.return = r.return, r = r.sibling;
    }
    return null;
  }
  var us = [];
  function xe() {
    for (var n = 0; n < us.length; n++) us[n]._workInProgressVersionPrimary = null;
    us.length = 0;
  }
  var Ze = We.ReactCurrentDispatcher, Rt = We.ReactCurrentBatchConfig, At = 0, wt = null, En = null, Hn = null, Nc = !1, os = !1, uu = 0, B = 0;
  function Et() {
    throw Error(U(321));
  }
  function He(n, r) {
    if (r === null) return !1;
    for (var l = 0; l < r.length && l < n.length; l++) if (!Aa(n[l], r[l])) return !1;
    return !0;
  }
  function El(n, r, l, o, c, d) {
    if (At = d, wt = r, r.memoizedState = null, r.updateQueue = null, r.lanes = 0, Ze.current = n === null || n.memoizedState === null ? Wc : vs, n = l(o, c), os) {
      d = 0;
      do {
        if (os = !1, uu = 0, 25 <= d) throw Error(U(301));
        d += 1, Hn = En = null, r.updateQueue = null, Ze.current = Gc, n = l(o, c);
      } while (os);
    }
    if (Ze.current = du, r = En !== null && En.next !== null, At = 0, Hn = En = wt = null, Nc = !1, r) throw Error(U(300));
    return n;
  }
  function Fa() {
    var n = uu !== 0;
    return uu = 0, n;
  }
  function ar() {
    var n = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return Hn === null ? wt.memoizedState = Hn = n : Hn = Hn.next = n, Hn;
  }
  function fn() {
    if (En === null) {
      var n = wt.alternate;
      n = n !== null ? n.memoizedState : null;
    } else n = En.next;
    var r = Hn === null ? wt.memoizedState : Hn.next;
    if (r !== null) Hn = r, En = n;
    else {
      if (n === null) throw Error(U(310));
      En = n, n = { memoizedState: En.memoizedState, baseState: En.baseState, baseQueue: En.baseQueue, queue: En.queue, next: null }, Hn === null ? wt.memoizedState = Hn = n : Hn = Hn.next = n;
    }
    return Hn;
  }
  function Ui(n, r) {
    return typeof r == "function" ? r(n) : r;
  }
  function Cl(n) {
    var r = fn(), l = r.queue;
    if (l === null) throw Error(U(311));
    l.lastRenderedReducer = n;
    var o = En, c = o.baseQueue, d = l.pending;
    if (d !== null) {
      if (c !== null) {
        var m = c.next;
        c.next = d.next, d.next = m;
      }
      o.baseQueue = c = d, l.pending = null;
    }
    if (c !== null) {
      d = c.next, o = o.baseState;
      var E = m = null, T = null, M = d;
      do {
        var Y = M.lane;
        if ((At & Y) === Y) T !== null && (T = T.next = { lane: 0, action: M.action, hasEagerState: M.hasEagerState, eagerState: M.eagerState, next: null }), o = M.hasEagerState ? M.eagerState : n(o, M.action);
        else {
          var Q = {
            lane: Y,
            action: M.action,
            hasEagerState: M.hasEagerState,
            eagerState: M.eagerState,
            next: null
          };
          T === null ? (E = T = Q, m = o) : T = T.next = Q, wt.lanes |= Y, ui |= Y;
        }
        M = M.next;
      } while (M !== null && M !== d);
      T === null ? m = o : T.next = E, Aa(o, r.memoizedState) || (Cn = !0), r.memoizedState = o, r.baseState = m, r.baseQueue = T, l.lastRenderedState = o;
    }
    if (n = l.interleaved, n !== null) {
      c = n;
      do
        d = c.lane, wt.lanes |= d, ui |= d, c = c.next;
      while (c !== n);
    } else c === null && (l.lanes = 0);
    return [r.memoizedState, l.dispatch];
  }
  function ou(n) {
    var r = fn(), l = r.queue;
    if (l === null) throw Error(U(311));
    l.lastRenderedReducer = n;
    var o = l.dispatch, c = l.pending, d = r.memoizedState;
    if (c !== null) {
      l.pending = null;
      var m = c = c.next;
      do
        d = n(d, m.action), m = m.next;
      while (m !== c);
      Aa(d, r.memoizedState) || (Cn = !0), r.memoizedState = d, r.baseQueue === null && (r.baseState = d), l.lastRenderedState = d;
    }
    return [d, o];
  }
  function Mc() {
  }
  function zc(n, r) {
    var l = wt, o = fn(), c = r(), d = !Aa(o.memoizedState, c);
    if (d && (o.memoizedState = c, Cn = !0), o = o.queue, ss(Hc.bind(null, l, o, n), [n]), o.getSnapshot !== r || d || Hn !== null && Hn.memoizedState.tag & 1) {
      if (l.flags |= 2048, su(9, Ac.bind(null, l, o, c, r), void 0, null), Nn === null) throw Error(U(349));
      At & 30 || Uc(l, r, c);
    }
    return c;
  }
  function Uc(n, r, l) {
    n.flags |= 16384, n = { getSnapshot: r, value: l }, r = wt.updateQueue, r === null ? (r = { lastEffect: null, stores: null }, wt.updateQueue = r, r.stores = [n]) : (l = r.stores, l === null ? r.stores = [n] : l.push(n));
  }
  function Ac(n, r, l, o) {
    r.value = l, r.getSnapshot = o, Fc(r) && jc(n);
  }
  function Hc(n, r, l) {
    return l(function() {
      Fc(r) && jc(n);
    });
  }
  function Fc(n) {
    var r = n.getSnapshot;
    n = n.value;
    try {
      var l = r();
      return !Aa(n, l);
    } catch {
      return !0;
    }
  }
  function jc(n) {
    var r = Jr(n, 1);
    r !== null && mr(r, n, 1, -1);
  }
  function Vc(n) {
    var r = ar();
    return typeof n == "function" && (n = n()), r.memoizedState = r.baseState = n, n = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Ui, lastRenderedState: n }, r.queue = n, n = n.dispatch = fu.bind(null, wt, n), [r.memoizedState, n];
  }
  function su(n, r, l, o) {
    return n = { tag: n, create: r, destroy: l, deps: o, next: null }, r = wt.updateQueue, r === null ? (r = { lastEffect: null, stores: null }, wt.updateQueue = r, r.lastEffect = n.next = n) : (l = r.lastEffect, l === null ? r.lastEffect = n.next = n : (o = l.next, l.next = n, n.next = o, r.lastEffect = n)), n;
  }
  function Pc() {
    return fn().memoizedState;
  }
  function ro(n, r, l, o) {
    var c = ar();
    wt.flags |= n, c.memoizedState = su(1 | r, l, void 0, o === void 0 ? null : o);
  }
  function ao(n, r, l, o) {
    var c = fn();
    o = o === void 0 ? null : o;
    var d = void 0;
    if (En !== null) {
      var m = En.memoizedState;
      if (d = m.destroy, o !== null && He(o, m.deps)) {
        c.memoizedState = su(r, l, d, o);
        return;
      }
    }
    wt.flags |= n, c.memoizedState = su(1 | r, l, d, o);
  }
  function Bc(n, r) {
    return ro(8390656, 8, n, r);
  }
  function ss(n, r) {
    return ao(2048, 8, n, r);
  }
  function $c(n, r) {
    return ao(4, 2, n, r);
  }
  function cs(n, r) {
    return ao(4, 4, n, r);
  }
  function cu(n, r) {
    if (typeof r == "function") return n = n(), r(n), function() {
      r(null);
    };
    if (r != null) return n = n(), r.current = n, function() {
      r.current = null;
    };
  }
  function Yc(n, r, l) {
    return l = l != null ? l.concat([n]) : null, ao(4, 4, cu.bind(null, r, n), l);
  }
  function fs() {
  }
  function Ic(n, r) {
    var l = fn();
    r = r === void 0 ? null : r;
    var o = l.memoizedState;
    return o !== null && r !== null && He(r, o[1]) ? o[0] : (l.memoizedState = [n, r], n);
  }
  function Qc(n, r) {
    var l = fn();
    r = r === void 0 ? null : r;
    var o = l.memoizedState;
    return o !== null && r !== null && He(r, o[1]) ? o[0] : (n = n(), l.memoizedState = [n, r], n);
  }
  function _d(n, r, l) {
    return At & 21 ? (Aa(l, r) || (l = Hu(), wt.lanes |= l, ui |= l, n.baseState = !0), r) : (n.baseState && (n.baseState = !1, Cn = !0), n.memoizedState = l);
  }
  function ds(n, r) {
    var l = Tt;
    Tt = l !== 0 && 4 > l ? l : 4, n(!0);
    var o = Rt.transition;
    Rt.transition = {};
    try {
      n(!1), r();
    } finally {
      Tt = l, Rt.transition = o;
    }
  }
  function Dd() {
    return fn().memoizedState;
  }
  function ps(n, r, l) {
    var o = oi(n);
    if (l = { lane: o, action: l, hasEagerState: !1, eagerState: null, next: null }, Ar(n)) Uv(r, l);
    else if (l = Rd(n, r, l, o), l !== null) {
      var c = wn();
      mr(l, n, o, c), Vt(l, r, o);
    }
  }
  function fu(n, r, l) {
    var o = oi(n), c = { lane: o, action: l, hasEagerState: !1, eagerState: null, next: null };
    if (Ar(n)) Uv(r, c);
    else {
      var d = n.alternate;
      if (n.lanes === 0 && (d === null || d.lanes === 0) && (d = r.lastRenderedReducer, d !== null)) try {
        var m = r.lastRenderedState, E = d(m, l);
        if (c.hasEagerState = !0, c.eagerState = E, Aa(E, m)) {
          var T = r.interleaved;
          T === null ? (c.next = c, Td(r)) : (c.next = T.next, T.next = c), r.interleaved = c;
          return;
        }
      } catch {
      } finally {
      }
      l = Rd(n, r, c, o), l !== null && (c = wn(), mr(l, n, o, c), Vt(l, r, o));
    }
  }
  function Ar(n) {
    var r = n.alternate;
    return n === wt || r !== null && r === wt;
  }
  function Uv(n, r) {
    os = Nc = !0;
    var l = n.pending;
    l === null ? r.next = r : (r.next = l.next, l.next = r), n.pending = r;
  }
  function Vt(n, r, l) {
    if (l & 4194240) {
      var o = r.lanes;
      o &= n.pendingLanes, l |= o, r.lanes = l, xi(n, l);
    }
  }
  var du = { readContext: Sa, useCallback: Et, useContext: Et, useEffect: Et, useImperativeHandle: Et, useInsertionEffect: Et, useLayoutEffect: Et, useMemo: Et, useReducer: Et, useRef: Et, useState: Et, useDebugValue: Et, useDeferredValue: Et, useTransition: Et, useMutableSource: Et, useSyncExternalStore: Et, useId: Et, unstable_isNewReconciler: !1 }, Wc = { readContext: Sa, useCallback: function(n, r) {
    return ar().memoizedState = [n, r === void 0 ? null : r], n;
  }, useContext: Sa, useEffect: Bc, useImperativeHandle: function(n, r, l) {
    return l = l != null ? l.concat([n]) : null, ro(
      4194308,
      4,
      cu.bind(null, r, n),
      l
    );
  }, useLayoutEffect: function(n, r) {
    return ro(4194308, 4, n, r);
  }, useInsertionEffect: function(n, r) {
    return ro(4, 2, n, r);
  }, useMemo: function(n, r) {
    var l = ar();
    return r = r === void 0 ? null : r, n = n(), l.memoizedState = [n, r], n;
  }, useReducer: function(n, r, l) {
    var o = ar();
    return r = l !== void 0 ? l(r) : r, o.memoizedState = o.baseState = r, n = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: n, lastRenderedState: r }, o.queue = n, n = n.dispatch = ps.bind(null, wt, n), [o.memoizedState, n];
  }, useRef: function(n) {
    var r = ar();
    return n = { current: n }, r.memoizedState = n;
  }, useState: Vc, useDebugValue: fs, useDeferredValue: function(n) {
    return ar().memoizedState = n;
  }, useTransition: function() {
    var n = Vc(!1), r = n[0];
    return n = ds.bind(null, n[1]), ar().memoizedState = n, [r, n];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(n, r, l) {
    var o = wt, c = ar();
    if (Xt) {
      if (l === void 0) throw Error(U(407));
      l = l();
    } else {
      if (l = r(), Nn === null) throw Error(U(349));
      At & 30 || Uc(o, r, l);
    }
    c.memoizedState = l;
    var d = { value: l, getSnapshot: r };
    return c.queue = d, Bc(Hc.bind(
      null,
      o,
      d,
      n
    ), [n]), o.flags |= 2048, su(9, Ac.bind(null, o, d, l, r), void 0, null), l;
  }, useId: function() {
    var n = ar(), r = Nn.identifierPrefix;
    if (Xt) {
      var l = ni, o = ti;
      l = (o & ~(1 << 32 - cr(o) - 1)).toString(32) + l, r = ":" + r + "R" + l, l = uu++, 0 < l && (r += "H" + l.toString(32)), r += ":";
    } else l = B++, r = ":" + r + "r" + l.toString(32) + ":";
    return n.memoizedState = r;
  }, unstable_isNewReconciler: !1 }, vs = {
    readContext: Sa,
    useCallback: Ic,
    useContext: Sa,
    useEffect: ss,
    useImperativeHandle: Yc,
    useInsertionEffect: $c,
    useLayoutEffect: cs,
    useMemo: Qc,
    useReducer: Cl,
    useRef: Pc,
    useState: function() {
      return Cl(Ui);
    },
    useDebugValue: fs,
    useDeferredValue: function(n) {
      var r = fn();
      return _d(r, En.memoizedState, n);
    },
    useTransition: function() {
      var n = Cl(Ui)[0], r = fn().memoizedState;
      return [n, r];
    },
    useMutableSource: Mc,
    useSyncExternalStore: zc,
    useId: Dd,
    unstable_isNewReconciler: !1
  }, Gc = { readContext: Sa, useCallback: Ic, useContext: Sa, useEffect: ss, useImperativeHandle: Yc, useInsertionEffect: $c, useLayoutEffect: cs, useMemo: Qc, useReducer: ou, useRef: Pc, useState: function() {
    return ou(Ui);
  }, useDebugValue: fs, useDeferredValue: function(n) {
    var r = fn();
    return En === null ? r.memoizedState = n : _d(r, En.memoizedState, n);
  }, useTransition: function() {
    var n = ou(Ui)[0], r = fn().memoizedState;
    return [n, r];
  }, useMutableSource: Mc, useSyncExternalStore: zc, useId: Dd, unstable_isNewReconciler: !1 };
  function ja(n, r) {
    if (n && n.defaultProps) {
      r = re({}, r), n = n.defaultProps;
      for (var l in n) r[l] === void 0 && (r[l] = n[l]);
      return r;
    }
    return r;
  }
  function kd(n, r, l, o) {
    r = n.memoizedState, l = l(o, r), l = l == null ? r : re({}, r, l), n.memoizedState = l, n.lanes === 0 && (n.updateQueue.baseState = l);
  }
  var qc = { isMounted: function(n) {
    return (n = n._reactInternals) ? qr(n) === n : !1;
  }, enqueueSetState: function(n, r, l) {
    n = n._reactInternals;
    var o = wn(), c = oi(n), d = zi(o, c);
    d.payload = r, l != null && (d.callback = l), r = Sl(n, d, c), r !== null && (mr(r, n, c, o), kc(r, n, c));
  }, enqueueReplaceState: function(n, r, l) {
    n = n._reactInternals;
    var o = wn(), c = oi(n), d = zi(o, c);
    d.tag = 1, d.payload = r, l != null && (d.callback = l), r = Sl(n, d, c), r !== null && (mr(r, n, c, o), kc(r, n, c));
  }, enqueueForceUpdate: function(n, r) {
    n = n._reactInternals;
    var l = wn(), o = oi(n), c = zi(l, o);
    c.tag = 2, r != null && (c.callback = r), r = Sl(n, c, o), r !== null && (mr(r, n, o, l), kc(r, n, o));
  } };
  function Av(n, r, l, o, c, d, m) {
    return n = n.stateNode, typeof n.shouldComponentUpdate == "function" ? n.shouldComponentUpdate(o, d, m) : r.prototype && r.prototype.isPureReactComponent ? !Wo(l, o) || !Wo(c, d) : !0;
  }
  function Xc(n, r, l) {
    var o = !1, c = rr, d = r.contextType;
    return typeof d == "object" && d !== null ? d = Sa(d) : (c = gn(r) ? Lr : un.current, o = r.contextTypes, d = (o = o != null) ? Nr(n, c) : rr), r = new r(l, d), n.memoizedState = r.state !== null && r.state !== void 0 ? r.state : null, r.updater = qc, n.stateNode = r, r._reactInternals = n, o && (n = n.stateNode, n.__reactInternalMemoizedUnmaskedChildContext = c, n.__reactInternalMemoizedMaskedChildContext = d), r;
  }
  function Hv(n, r, l, o) {
    n = r.state, typeof r.componentWillReceiveProps == "function" && r.componentWillReceiveProps(l, o), typeof r.UNSAFE_componentWillReceiveProps == "function" && r.UNSAFE_componentWillReceiveProps(l, o), r.state !== n && qc.enqueueReplaceState(r, r.state, null);
  }
  function hs(n, r, l, o) {
    var c = n.stateNode;
    c.props = l, c.state = n.memoizedState, c.refs = {}, wd(n);
    var d = r.contextType;
    typeof d == "object" && d !== null ? c.context = Sa(d) : (d = gn(r) ? Lr : un.current, c.context = Nr(n, d)), c.state = n.memoizedState, d = r.getDerivedStateFromProps, typeof d == "function" && (kd(n, r, d, l), c.state = n.memoizedState), typeof r.getDerivedStateFromProps == "function" || typeof c.getSnapshotBeforeUpdate == "function" || typeof c.UNSAFE_componentWillMount != "function" && typeof c.componentWillMount != "function" || (r = c.state, typeof c.componentWillMount == "function" && c.componentWillMount(), typeof c.UNSAFE_componentWillMount == "function" && c.UNSAFE_componentWillMount(), r !== c.state && qc.enqueueReplaceState(c, c.state, null), rs(n, l, c, o), c.state = n.memoizedState), typeof c.componentDidMount == "function" && (n.flags |= 4194308);
  }
  function pu(n, r) {
    try {
      var l = "", o = r;
      do
        l += at(o), o = o.return;
      while (o);
      var c = l;
    } catch (d) {
      c = `
Error generating stack: ` + d.message + `
` + d.stack;
    }
    return { value: n, source: r, stack: c, digest: null };
  }
  function Od(n, r, l) {
    return { value: n, source: null, stack: l ?? null, digest: r ?? null };
  }
  function Ld(n, r) {
    try {
      console.error(r.value);
    } catch (l) {
      setTimeout(function() {
        throw l;
      });
    }
  }
  var Kc = typeof WeakMap == "function" ? WeakMap : Map;
  function Fv(n, r, l) {
    l = zi(-1, l), l.tag = 3, l.payload = { element: null };
    var o = r.value;
    return l.callback = function() {
      co || (co = !0, mu = o), Ld(n, r);
    }, l;
  }
  function Nd(n, r, l) {
    l = zi(-1, l), l.tag = 3;
    var o = n.type.getDerivedStateFromError;
    if (typeof o == "function") {
      var c = r.value;
      l.payload = function() {
        return o(c);
      }, l.callback = function() {
        Ld(n, r);
      };
    }
    var d = n.stateNode;
    return d !== null && typeof d.componentDidCatch == "function" && (l.callback = function() {
      Ld(n, r), typeof o != "function" && (wl === null ? wl = /* @__PURE__ */ new Set([this]) : wl.add(this));
      var m = r.stack;
      this.componentDidCatch(r.value, { componentStack: m !== null ? m : "" });
    }), l;
  }
  function Md(n, r, l) {
    var o = n.pingCache;
    if (o === null) {
      o = n.pingCache = new Kc();
      var c = /* @__PURE__ */ new Set();
      o.set(r, c);
    } else c = o.get(r), c === void 0 && (c = /* @__PURE__ */ new Set(), o.set(r, c));
    c.has(l) || (c.add(l), n = fy.bind(null, n, r, l), r.then(n, n));
  }
  function jv(n) {
    do {
      var r;
      if ((r = n.tag === 13) && (r = n.memoizedState, r = r !== null ? r.dehydrated !== null : !0), r) return n;
      n = n.return;
    } while (n !== null);
    return null;
  }
  function Tl(n, r, l, o, c) {
    return n.mode & 1 ? (n.flags |= 65536, n.lanes = c, n) : (n === r ? n.flags |= 65536 : (n.flags |= 128, l.flags |= 131072, l.flags &= -52805, l.tag === 1 && (l.alternate === null ? l.tag = 17 : (r = zi(-1, 1), r.tag = 2, Sl(l, r, 1))), l.lanes |= 1), n);
  }
  var ms = We.ReactCurrentOwner, Cn = !1;
  function Yn(n, r, l, o) {
    r.child = n === null ? ae(r, null, l, o) : cn(r, n.child, l, o);
  }
  function Hr(n, r, l, o, c) {
    l = l.render;
    var d = r.ref;
    return nn(r, c), o = El(n, r, l, o, d, c), l = Fa(), n !== null && !Cn ? (r.updateQueue = n.updateQueue, r.flags &= -2053, n.lanes &= ~c, Ca(n, r, c)) : (Xt && l && xc(r), r.flags |= 1, Yn(n, r, o, c), r.child);
  }
  function vu(n, r, l, o, c) {
    if (n === null) {
      var d = l.type;
      return typeof d == "function" && !Wd(d) && d.defaultProps === void 0 && l.compare === null && l.defaultProps === void 0 ? (r.tag = 15, r.type = d, Qe(n, r, d, o, c)) : (n = Ns(l.type, null, o, r, r.mode, c), n.ref = r.ref, n.return = r, r.child = n);
    }
    if (d = n.child, !(n.lanes & c)) {
      var m = d.memoizedProps;
      if (l = l.compare, l = l !== null ? l : Wo, l(m, o) && n.ref === r.ref) return Ca(n, r, c);
    }
    return r.flags |= 1, n = bl(d, o), n.ref = r.ref, n.return = r, r.child = n;
  }
  function Qe(n, r, l, o, c) {
    if (n !== null) {
      var d = n.memoizedProps;
      if (Wo(d, o) && n.ref === r.ref) if (Cn = !1, r.pendingProps = o = d, (n.lanes & c) !== 0) n.flags & 131072 && (Cn = !0);
      else return r.lanes = n.lanes, Ca(n, r, c);
    }
    return Vv(n, r, l, o, c);
  }
  function ys(n, r, l) {
    var o = r.pendingProps, c = o.children, d = n !== null ? n.memoizedState : null;
    if (o.mode === "hidden") if (!(r.mode & 1)) r.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, Ee(uo, ta), ta |= l;
    else {
      if (!(l & 1073741824)) return n = d !== null ? d.baseLanes | l : l, r.lanes = r.childLanes = 1073741824, r.memoizedState = { baseLanes: n, cachePool: null, transitions: null }, r.updateQueue = null, Ee(uo, ta), ta |= n, null;
      r.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, o = d !== null ? d.baseLanes : l, Ee(uo, ta), ta |= o;
    }
    else d !== null ? (o = d.baseLanes | l, r.memoizedState = null) : o = l, Ee(uo, ta), ta |= o;
    return Yn(n, r, c, l), r.child;
  }
  function zd(n, r) {
    var l = r.ref;
    (n === null && l !== null || n !== null && n.ref !== l) && (r.flags |= 512, r.flags |= 2097152);
  }
  function Vv(n, r, l, o, c) {
    var d = gn(l) ? Lr : un.current;
    return d = Nr(r, d), nn(r, c), l = El(n, r, l, o, d, c), o = Fa(), n !== null && !Cn ? (r.updateQueue = n.updateQueue, r.flags &= -2053, n.lanes &= ~c, Ca(n, r, c)) : (Xt && o && xc(r), r.flags |= 1, Yn(n, r, l, c), r.child);
  }
  function Pv(n, r, l, o, c) {
    if (gn(l)) {
      var d = !0;
      An(r);
    } else d = !1;
    if (nn(r, c), r.stateNode === null) Ea(n, r), Xc(r, l, o), hs(r, l, o, c), o = !0;
    else if (n === null) {
      var m = r.stateNode, E = r.memoizedProps;
      m.props = E;
      var T = m.context, M = l.contextType;
      typeof M == "object" && M !== null ? M = Sa(M) : (M = gn(l) ? Lr : un.current, M = Nr(r, M));
      var Y = l.getDerivedStateFromProps, Q = typeof Y == "function" || typeof m.getSnapshotBeforeUpdate == "function";
      Q || typeof m.UNSAFE_componentWillReceiveProps != "function" && typeof m.componentWillReceiveProps != "function" || (E !== o || T !== M) && Hv(r, m, o, M), ea = !1;
      var $ = r.memoizedState;
      m.state = $, rs(r, o, m, c), T = r.memoizedState, E !== o || $ !== T || On.current || ea ? (typeof Y == "function" && (kd(r, l, Y, o), T = r.memoizedState), (E = ea || Av(r, l, E, o, $, T, M)) ? (Q || typeof m.UNSAFE_componentWillMount != "function" && typeof m.componentWillMount != "function" || (typeof m.componentWillMount == "function" && m.componentWillMount(), typeof m.UNSAFE_componentWillMount == "function" && m.UNSAFE_componentWillMount()), typeof m.componentDidMount == "function" && (r.flags |= 4194308)) : (typeof m.componentDidMount == "function" && (r.flags |= 4194308), r.memoizedProps = o, r.memoizedState = T), m.props = o, m.state = T, m.context = M, o = E) : (typeof m.componentDidMount == "function" && (r.flags |= 4194308), o = !1);
    } else {
      m = r.stateNode, Nv(n, r), E = r.memoizedProps, M = r.type === r.elementType ? E : ja(r.type, E), m.props = M, Q = r.pendingProps, $ = m.context, T = l.contextType, typeof T == "object" && T !== null ? T = Sa(T) : (T = gn(l) ? Lr : un.current, T = Nr(r, T));
      var ue = l.getDerivedStateFromProps;
      (Y = typeof ue == "function" || typeof m.getSnapshotBeforeUpdate == "function") || typeof m.UNSAFE_componentWillReceiveProps != "function" && typeof m.componentWillReceiveProps != "function" || (E !== Q || $ !== T) && Hv(r, m, o, T), ea = !1, $ = r.memoizedState, m.state = $, rs(r, o, m, c);
      var pe = r.memoizedState;
      E !== Q || $ !== pe || On.current || ea ? (typeof ue == "function" && (kd(r, l, ue, o), pe = r.memoizedState), (M = ea || Av(r, l, M, o, $, pe, T) || !1) ? (Y || typeof m.UNSAFE_componentWillUpdate != "function" && typeof m.componentWillUpdate != "function" || (typeof m.componentWillUpdate == "function" && m.componentWillUpdate(o, pe, T), typeof m.UNSAFE_componentWillUpdate == "function" && m.UNSAFE_componentWillUpdate(o, pe, T)), typeof m.componentDidUpdate == "function" && (r.flags |= 4), typeof m.getSnapshotBeforeUpdate == "function" && (r.flags |= 1024)) : (typeof m.componentDidUpdate != "function" || E === n.memoizedProps && $ === n.memoizedState || (r.flags |= 4), typeof m.getSnapshotBeforeUpdate != "function" || E === n.memoizedProps && $ === n.memoizedState || (r.flags |= 1024), r.memoizedProps = o, r.memoizedState = pe), m.props = o, m.state = pe, m.context = T, o = M) : (typeof m.componentDidUpdate != "function" || E === n.memoizedProps && $ === n.memoizedState || (r.flags |= 4), typeof m.getSnapshotBeforeUpdate != "function" || E === n.memoizedProps && $ === n.memoizedState || (r.flags |= 1024), o = !1);
    }
    return gs(n, r, l, o, d, c);
  }
  function gs(n, r, l, o, c, d) {
    zd(n, r);
    var m = (r.flags & 128) !== 0;
    if (!o && !m) return c && Rc(r, l, !1), Ca(n, r, d);
    o = r.stateNode, ms.current = r;
    var E = m && typeof l.getDerivedStateFromError != "function" ? null : o.render();
    return r.flags |= 1, n !== null && m ? (r.child = cn(r, n.child, null, d), r.child = cn(r, null, E, d)) : Yn(n, r, E, d), r.memoizedState = o.state, c && Rc(r, l, !0), r.child;
  }
  function io(n) {
    var r = n.stateNode;
    r.pendingContext ? Dv(n, r.pendingContext, r.pendingContext !== r.context) : r.context && Dv(n, r.context, !1), bd(n, r.containerInfo);
  }
  function Bv(n, r, l, o, c) {
    return gl(), Mi(c), r.flags |= 256, Yn(n, r, l, o), r.child;
  }
  var Zc = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Ud(n) {
    return { baseLanes: n, cachePool: null, transitions: null };
  }
  function Jc(n, r, l) {
    var o = r.pendingProps, c = rn.current, d = !1, m = (r.flags & 128) !== 0, E;
    if ((E = m) || (E = n !== null && n.memoizedState === null ? !1 : (c & 2) !== 0), E ? (d = !0, r.flags &= -129) : (n === null || n.memoizedState !== null) && (c |= 1), Ee(rn, c & 1), n === null)
      return yd(r), n = r.memoizedState, n !== null && (n = n.dehydrated, n !== null) ? (r.mode & 1 ? n.data === "$!" ? r.lanes = 8 : r.lanes = 1073741824 : r.lanes = 1, null) : (m = o.children, n = o.fallback, d ? (o = r.mode, d = r.child, m = { mode: "hidden", children: m }, !(o & 1) && d !== null ? (d.childLanes = 0, d.pendingProps = m) : d = _l(m, o, 0, null), n = ji(n, o, l, null), d.return = r, n.return = r, d.sibling = n, r.child = d, r.child.memoizedState = Ud(l), r.memoizedState = Zc, n) : Ad(r, m));
    if (c = n.memoizedState, c !== null && (E = c.dehydrated, E !== null)) return $v(n, r, m, o, E, c, l);
    if (d) {
      d = o.fallback, m = r.mode, c = n.child, E = c.sibling;
      var T = { mode: "hidden", children: o.children };
      return !(m & 1) && r.child !== c ? (o = r.child, o.childLanes = 0, o.pendingProps = T, r.deletions = null) : (o = bl(c, T), o.subtreeFlags = c.subtreeFlags & 14680064), E !== null ? d = bl(E, d) : (d = ji(d, m, l, null), d.flags |= 2), d.return = r, o.return = r, o.sibling = d, r.child = o, o = d, d = r.child, m = n.child.memoizedState, m = m === null ? Ud(l) : { baseLanes: m.baseLanes | l, cachePool: null, transitions: m.transitions }, d.memoizedState = m, d.childLanes = n.childLanes & ~l, r.memoizedState = Zc, o;
    }
    return d = n.child, n = d.sibling, o = bl(d, { mode: "visible", children: o.children }), !(r.mode & 1) && (o.lanes = l), o.return = r, o.sibling = null, n !== null && (l = r.deletions, l === null ? (r.deletions = [n], r.flags |= 16) : l.push(n)), r.child = o, r.memoizedState = null, o;
  }
  function Ad(n, r) {
    return r = _l({ mode: "visible", children: r }, n.mode, 0, null), r.return = n, n.child = r;
  }
  function Ss(n, r, l, o) {
    return o !== null && Mi(o), cn(r, n.child, null, l), n = Ad(r, r.pendingProps.children), n.flags |= 2, r.memoizedState = null, n;
  }
  function $v(n, r, l, o, c, d, m) {
    if (l)
      return r.flags & 256 ? (r.flags &= -257, o = Od(Error(U(422))), Ss(n, r, m, o)) : r.memoizedState !== null ? (r.child = n.child, r.flags |= 128, null) : (d = o.fallback, c = r.mode, o = _l({ mode: "visible", children: o.children }, c, 0, null), d = ji(d, c, m, null), d.flags |= 2, o.return = r, d.return = r, o.sibling = d, r.child = o, r.mode & 1 && cn(r, n.child, null, m), r.child.memoizedState = Ud(m), r.memoizedState = Zc, d);
    if (!(r.mode & 1)) return Ss(n, r, m, null);
    if (c.data === "$!") {
      if (o = c.nextSibling && c.nextSibling.dataset, o) var E = o.dgst;
      return o = E, d = Error(U(419)), o = Od(d, o, void 0), Ss(n, r, m, o);
    }
    if (E = (m & n.childLanes) !== 0, Cn || E) {
      if (o = Nn, o !== null) {
        switch (m & -m) {
          case 4:
            c = 2;
            break;
          case 16:
            c = 8;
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
            c = 32;
            break;
          case 536870912:
            c = 268435456;
            break;
          default:
            c = 0;
        }
        c = c & (o.suspendedLanes | m) ? 0 : c, c !== 0 && c !== d.retryLane && (d.retryLane = c, Jr(n, c), mr(o, n, c, -1));
      }
      return Qd(), o = Od(Error(U(421))), Ss(n, r, m, o);
    }
    return c.data === "$?" ? (r.flags |= 128, r.child = n.child, r = dy.bind(null, n), c._reactRetry = r, null) : (n = d.treeContext, zr = Ka(c.nextSibling), Mr = r, Xt = !0, ga = null, n !== null && (Sn[ya++] = ti, Sn[ya++] = ni, Sn[ya++] = Kr, ti = n.id, ni = n.overflow, Kr = r), r = Ad(r, o.children), r.flags |= 4096, r);
  }
  function Hd(n, r, l) {
    n.lanes |= r;
    var o = n.alternate;
    o !== null && (o.lanes |= r), Cd(n.return, r, l);
  }
  function pr(n, r, l, o, c) {
    var d = n.memoizedState;
    d === null ? n.memoizedState = { isBackwards: r, rendering: null, renderingStartTime: 0, last: o, tail: l, tailMode: c } : (d.isBackwards = r, d.rendering = null, d.renderingStartTime = 0, d.last = o, d.tail = l, d.tailMode = c);
  }
  function ai(n, r, l) {
    var o = r.pendingProps, c = o.revealOrder, d = o.tail;
    if (Yn(n, r, o.children, l), o = rn.current, o & 2) o = o & 1 | 2, r.flags |= 128;
    else {
      if (n !== null && n.flags & 128) e: for (n = r.child; n !== null; ) {
        if (n.tag === 13) n.memoizedState !== null && Hd(n, l, r);
        else if (n.tag === 19) Hd(n, l, r);
        else if (n.child !== null) {
          n.child.return = n, n = n.child;
          continue;
        }
        if (n === r) break e;
        for (; n.sibling === null; ) {
          if (n.return === null || n.return === r) break e;
          n = n.return;
        }
        n.sibling.return = n.return, n = n.sibling;
      }
      o &= 1;
    }
    if (Ee(rn, o), !(r.mode & 1)) r.memoizedState = null;
    else switch (c) {
      case "forwards":
        for (l = r.child, c = null; l !== null; ) n = l.alternate, n !== null && Lc(n) === null && (c = l), l = l.sibling;
        l = c, l === null ? (c = r.child, r.child = null) : (c = l.sibling, l.sibling = null), pr(r, !1, c, l, d);
        break;
      case "backwards":
        for (l = null, c = r.child, r.child = null; c !== null; ) {
          if (n = c.alternate, n !== null && Lc(n) === null) {
            r.child = c;
            break;
          }
          n = c.sibling, c.sibling = l, l = c, c = n;
        }
        pr(r, !0, l, null, d);
        break;
      case "together":
        pr(r, !1, null, null, void 0);
        break;
      default:
        r.memoizedState = null;
    }
    return r.child;
  }
  function Ea(n, r) {
    !(r.mode & 1) && n !== null && (n.alternate = null, r.alternate = null, r.flags |= 2);
  }
  function Ca(n, r, l) {
    if (n !== null && (r.dependencies = n.dependencies), ui |= r.lanes, !(l & r.childLanes)) return null;
    if (n !== null && r.child !== n.child) throw Error(U(153));
    if (r.child !== null) {
      for (n = r.child, l = bl(n, n.pendingProps), r.child = l, l.return = r; n.sibling !== null; ) n = n.sibling, l = l.sibling = bl(n, n.pendingProps), l.return = r;
      l.sibling = null;
    }
    return r.child;
  }
  function Es(n, r, l) {
    switch (r.tag) {
      case 3:
        io(r), gl();
        break;
      case 5:
        zv(r);
        break;
      case 1:
        gn(r.type) && An(r);
        break;
      case 4:
        bd(r, r.stateNode.containerInfo);
        break;
      case 10:
        var o = r.type._context, c = r.memoizedProps.value;
        Ee(Zr, o._currentValue), o._currentValue = c;
        break;
      case 13:
        if (o = r.memoizedState, o !== null)
          return o.dehydrated !== null ? (Ee(rn, rn.current & 1), r.flags |= 128, null) : l & r.child.childLanes ? Jc(n, r, l) : (Ee(rn, rn.current & 1), n = Ca(n, r, l), n !== null ? n.sibling : null);
        Ee(rn, rn.current & 1);
        break;
      case 19:
        if (o = (l & r.childLanes) !== 0, n.flags & 128) {
          if (o) return ai(n, r, l);
          r.flags |= 128;
        }
        if (c = r.memoizedState, c !== null && (c.rendering = null, c.tail = null, c.lastEffect = null), Ee(rn, rn.current), o) break;
        return null;
      case 22:
      case 23:
        return r.lanes = 0, ys(n, r, l);
    }
    return Ca(n, r, l);
  }
  var Ta, Tn, Yv, Iv;
  Ta = function(n, r) {
    for (var l = r.child; l !== null; ) {
      if (l.tag === 5 || l.tag === 6) n.appendChild(l.stateNode);
      else if (l.tag !== 4 && l.child !== null) {
        l.child.return = l, l = l.child;
        continue;
      }
      if (l === r) break;
      for (; l.sibling === null; ) {
        if (l.return === null || l.return === r) return;
        l = l.return;
      }
      l.sibling.return = l.return, l = l.sibling;
    }
  }, Tn = function() {
  }, Yv = function(n, r, l, o) {
    var c = n.memoizedProps;
    if (c !== o) {
      n = r.stateNode, iu(ri.current);
      var d = null;
      switch (l) {
        case "input":
          c = or(n, c), o = or(n, o), d = [];
          break;
        case "select":
          c = re({}, c, { value: void 0 }), o = re({}, o, { value: void 0 }), d = [];
          break;
        case "textarea":
          c = sr(n, c), o = sr(n, o), d = [];
          break;
        default:
          typeof c.onClick != "function" && typeof o.onClick == "function" && (n.onclick = dl);
      }
      Jt(l, o);
      var m;
      l = null;
      for (M in c) if (!o.hasOwnProperty(M) && c.hasOwnProperty(M) && c[M] != null) if (M === "style") {
        var E = c[M];
        for (m in E) E.hasOwnProperty(m) && (l || (l = {}), l[m] = "");
      } else M !== "dangerouslySetInnerHTML" && M !== "children" && M !== "suppressContentEditableWarning" && M !== "suppressHydrationWarning" && M !== "autoFocus" && (Ke.hasOwnProperty(M) ? d || (d = []) : (d = d || []).push(M, null));
      for (M in o) {
        var T = o[M];
        if (E = c != null ? c[M] : void 0, o.hasOwnProperty(M) && T !== E && (T != null || E != null)) if (M === "style") if (E) {
          for (m in E) !E.hasOwnProperty(m) || T && T.hasOwnProperty(m) || (l || (l = {}), l[m] = "");
          for (m in T) T.hasOwnProperty(m) && E[m] !== T[m] && (l || (l = {}), l[m] = T[m]);
        } else l || (d || (d = []), d.push(
          M,
          l
        )), l = T;
        else M === "dangerouslySetInnerHTML" ? (T = T ? T.__html : void 0, E = E ? E.__html : void 0, T != null && E !== T && (d = d || []).push(M, T)) : M === "children" ? typeof T != "string" && typeof T != "number" || (d = d || []).push(M, "" + T) : M !== "suppressContentEditableWarning" && M !== "suppressHydrationWarning" && (Ke.hasOwnProperty(M) ? (T != null && M === "onScroll" && Dt("scroll", n), d || E === T || (d = [])) : (d = d || []).push(M, T));
      }
      l && (d = d || []).push("style", l);
      var M = d;
      (r.updateQueue = M) && (r.flags |= 4);
    }
  }, Iv = function(n, r, l, o) {
    l !== o && (r.flags |= 4);
  };
  function Cs(n, r) {
    if (!Xt) switch (n.tailMode) {
      case "hidden":
        r = n.tail;
        for (var l = null; r !== null; ) r.alternate !== null && (l = r), r = r.sibling;
        l === null ? n.tail = null : l.sibling = null;
        break;
      case "collapsed":
        l = n.tail;
        for (var o = null; l !== null; ) l.alternate !== null && (o = l), l = l.sibling;
        o === null ? r || n.tail === null ? n.tail = null : n.tail.sibling = null : o.sibling = null;
    }
  }
  function Fn(n) {
    var r = n.alternate !== null && n.alternate.child === n.child, l = 0, o = 0;
    if (r) for (var c = n.child; c !== null; ) l |= c.lanes | c.childLanes, o |= c.subtreeFlags & 14680064, o |= c.flags & 14680064, c.return = n, c = c.sibling;
    else for (c = n.child; c !== null; ) l |= c.lanes | c.childLanes, o |= c.subtreeFlags, o |= c.flags, c.return = n, c = c.sibling;
    return n.subtreeFlags |= o, n.childLanes = l, r;
  }
  function Qv(n, r, l) {
    var o = r.pendingProps;
    switch (bc(r), r.tag) {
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
        return Fn(r), null;
      case 1:
        return gn(r.type) && eo(), Fn(r), null;
      case 3:
        return o = r.stateNode, lu(), $t(On), $t(un), xe(), o.pendingContext && (o.context = o.pendingContext, o.pendingContext = null), (n === null || n.child === null) && (_c(r) ? r.flags |= 4 : n === null || n.memoizedState.isDehydrated && !(r.flags & 256) || (r.flags |= 1024, ga !== null && (yu(ga), ga = null))), Tn(n, r), Fn(r), null;
      case 5:
        Oc(r);
        var c = iu(ls.current);
        if (l = r.type, n !== null && r.stateNode != null) Yv(n, r, l, o, c), n.ref !== r.ref && (r.flags |= 512, r.flags |= 2097152);
        else {
          if (!o) {
            if (r.stateNode === null) throw Error(U(166));
            return Fn(r), null;
          }
          if (n = iu(ri.current), _c(r)) {
            o = r.stateNode, l = r.type;
            var d = r.memoizedProps;
            switch (o[Za] = r, o[Jo] = d, n = (r.mode & 1) !== 0, l) {
              case "dialog":
                Dt("cancel", o), Dt("close", o);
                break;
              case "iframe":
              case "object":
              case "embed":
                Dt("load", o);
                break;
              case "video":
              case "audio":
                for (c = 0; c < Xo.length; c++) Dt(Xo[c], o);
                break;
              case "source":
                Dt("error", o);
                break;
              case "img":
              case "image":
              case "link":
                Dt(
                  "error",
                  o
                ), Dt("load", o);
                break;
              case "details":
                Dt("toggle", o);
                break;
              case "input":
                br(o, d), Dt("invalid", o);
                break;
              case "select":
                o._wrapperState = { wasMultiple: !!d.multiple }, Dt("invalid", o);
                break;
              case "textarea":
                _r(o, d), Dt("invalid", o);
            }
            Jt(l, d), c = null;
            for (var m in d) if (d.hasOwnProperty(m)) {
              var E = d[m];
              m === "children" ? typeof E == "string" ? o.textContent !== E && (d.suppressHydrationWarning !== !0 && Sc(o.textContent, E, n), c = ["children", E]) : typeof E == "number" && o.textContent !== "" + E && (d.suppressHydrationWarning !== !0 && Sc(
                o.textContent,
                E,
                n
              ), c = ["children", "" + E]) : Ke.hasOwnProperty(m) && E != null && m === "onScroll" && Dt("scroll", o);
            }
            switch (l) {
              case "input":
                zn(o), Vl(o, d, !0);
                break;
              case "textarea":
                zn(o), Pn(o);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof d.onClick == "function" && (o.onclick = dl);
            }
            o = c, r.updateQueue = o, o !== null && (r.flags |= 4);
          } else {
            m = c.nodeType === 9 ? c : c.ownerDocument, n === "http://www.w3.org/1999/xhtml" && (n = Wr(l)), n === "http://www.w3.org/1999/xhtml" ? l === "script" ? (n = m.createElement("div"), n.innerHTML = "<script><\/script>", n = n.removeChild(n.firstChild)) : typeof o.is == "string" ? n = m.createElement(l, { is: o.is }) : (n = m.createElement(l), l === "select" && (m = n, o.multiple ? m.multiple = !0 : o.size && (m.size = o.size))) : n = m.createElementNS(n, l), n[Za] = r, n[Jo] = o, Ta(n, r, !1, !1), r.stateNode = n;
            e: {
              switch (m = nr(l, o), l) {
                case "dialog":
                  Dt("cancel", n), Dt("close", n), c = o;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  Dt("load", n), c = o;
                  break;
                case "video":
                case "audio":
                  for (c = 0; c < Xo.length; c++) Dt(Xo[c], n);
                  c = o;
                  break;
                case "source":
                  Dt("error", n), c = o;
                  break;
                case "img":
                case "image":
                case "link":
                  Dt(
                    "error",
                    n
                  ), Dt("load", n), c = o;
                  break;
                case "details":
                  Dt("toggle", n), c = o;
                  break;
                case "input":
                  br(n, o), c = or(n, o), Dt("invalid", n);
                  break;
                case "option":
                  c = o;
                  break;
                case "select":
                  n._wrapperState = { wasMultiple: !!o.multiple }, c = re({}, o, { value: void 0 }), Dt("invalid", n);
                  break;
                case "textarea":
                  _r(n, o), c = sr(n, o), Dt("invalid", n);
                  break;
                default:
                  c = o;
              }
              Jt(l, c), E = c;
              for (d in E) if (E.hasOwnProperty(d)) {
                var T = E[d];
                d === "style" ? qt(n, T) : d === "dangerouslySetInnerHTML" ? (T = T ? T.__html : void 0, T != null && Pl(n, T)) : d === "children" ? typeof T == "string" ? (l !== "textarea" || T !== "") && K(n, T) : typeof T == "number" && K(n, "" + T) : d !== "suppressContentEditableWarning" && d !== "suppressHydrationWarning" && d !== "autoFocus" && (Ke.hasOwnProperty(d) ? T != null && d === "onScroll" && Dt("scroll", n) : T != null && ze(n, d, T, m));
              }
              switch (l) {
                case "input":
                  zn(n), Vl(n, o, !1);
                  break;
                case "textarea":
                  zn(n), Pn(n);
                  break;
                case "option":
                  o.value != null && n.setAttribute("value", "" + st(o.value));
                  break;
                case "select":
                  n.multiple = !!o.multiple, d = o.value, d != null ? Dn(n, !!o.multiple, d, !1) : o.defaultValue != null && Dn(
                    n,
                    !!o.multiple,
                    o.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof c.onClick == "function" && (n.onclick = dl);
              }
              switch (l) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  o = !!o.autoFocus;
                  break e;
                case "img":
                  o = !0;
                  break e;
                default:
                  o = !1;
              }
            }
            o && (r.flags |= 4);
          }
          r.ref !== null && (r.flags |= 512, r.flags |= 2097152);
        }
        return Fn(r), null;
      case 6:
        if (n && r.stateNode != null) Iv(n, r, n.memoizedProps, o);
        else {
          if (typeof o != "string" && r.stateNode === null) throw Error(U(166));
          if (l = iu(ls.current), iu(ri.current), _c(r)) {
            if (o = r.stateNode, l = r.memoizedProps, o[Za] = r, (d = o.nodeValue !== l) && (n = Mr, n !== null)) switch (n.tag) {
              case 3:
                Sc(o.nodeValue, l, (n.mode & 1) !== 0);
                break;
              case 5:
                n.memoizedProps.suppressHydrationWarning !== !0 && Sc(o.nodeValue, l, (n.mode & 1) !== 0);
            }
            d && (r.flags |= 4);
          } else o = (l.nodeType === 9 ? l : l.ownerDocument).createTextNode(o), o[Za] = r, r.stateNode = o;
        }
        return Fn(r), null;
      case 13:
        if ($t(rn), o = r.memoizedState, n === null || n.memoizedState !== null && n.memoizedState.dehydrated !== null) {
          if (Xt && zr !== null && r.mode & 1 && !(r.flags & 128)) ns(), gl(), r.flags |= 98560, d = !1;
          else if (d = _c(r), o !== null && o.dehydrated !== null) {
            if (n === null) {
              if (!d) throw Error(U(318));
              if (d = r.memoizedState, d = d !== null ? d.dehydrated : null, !d) throw Error(U(317));
              d[Za] = r;
            } else gl(), !(r.flags & 128) && (r.memoizedState = null), r.flags |= 4;
            Fn(r), d = !1;
          } else ga !== null && (yu(ga), ga = null), d = !0;
          if (!d) return r.flags & 65536 ? r : null;
        }
        return r.flags & 128 ? (r.lanes = l, r) : (o = o !== null, o !== (n !== null && n.memoizedState !== null) && o && (r.child.flags |= 8192, r.mode & 1 && (n === null || rn.current & 1 ? pn === 0 && (pn = 3) : Qd())), r.updateQueue !== null && (r.flags |= 4), Fn(r), null);
      case 4:
        return lu(), Tn(n, r), n === null && qu(r.stateNode.containerInfo), Fn(r), null;
      case 10:
        return Ed(r.type._context), Fn(r), null;
      case 17:
        return gn(r.type) && eo(), Fn(r), null;
      case 19:
        if ($t(rn), d = r.memoizedState, d === null) return Fn(r), null;
        if (o = (r.flags & 128) !== 0, m = d.rendering, m === null) if (o) Cs(d, !1);
        else {
          if (pn !== 0 || n !== null && n.flags & 128) for (n = r.child; n !== null; ) {
            if (m = Lc(n), m !== null) {
              for (r.flags |= 128, Cs(d, !1), o = m.updateQueue, o !== null && (r.updateQueue = o, r.flags |= 4), r.subtreeFlags = 0, o = l, l = r.child; l !== null; ) d = l, n = o, d.flags &= 14680066, m = d.alternate, m === null ? (d.childLanes = 0, d.lanes = n, d.child = null, d.subtreeFlags = 0, d.memoizedProps = null, d.memoizedState = null, d.updateQueue = null, d.dependencies = null, d.stateNode = null) : (d.childLanes = m.childLanes, d.lanes = m.lanes, d.child = m.child, d.subtreeFlags = 0, d.deletions = null, d.memoizedProps = m.memoizedProps, d.memoizedState = m.memoizedState, d.updateQueue = m.updateQueue, d.type = m.type, n = m.dependencies, d.dependencies = n === null ? null : { lanes: n.lanes, firstContext: n.firstContext }), l = l.sibling;
              return Ee(rn, rn.current & 1 | 2), r.child;
            }
            n = n.sibling;
          }
          d.tail !== null && Nt() > so && (r.flags |= 128, o = !0, Cs(d, !1), r.lanes = 4194304);
        }
        else {
          if (!o) if (n = Lc(m), n !== null) {
            if (r.flags |= 128, o = !0, l = n.updateQueue, l !== null && (r.updateQueue = l, r.flags |= 4), Cs(d, !0), d.tail === null && d.tailMode === "hidden" && !m.alternate && !Xt) return Fn(r), null;
          } else 2 * Nt() - d.renderingStartTime > so && l !== 1073741824 && (r.flags |= 128, o = !0, Cs(d, !1), r.lanes = 4194304);
          d.isBackwards ? (m.sibling = r.child, r.child = m) : (l = d.last, l !== null ? l.sibling = m : r.child = m, d.last = m);
        }
        return d.tail !== null ? (r = d.tail, d.rendering = r, d.tail = r.sibling, d.renderingStartTime = Nt(), r.sibling = null, l = rn.current, Ee(rn, o ? l & 1 | 2 : l & 1), r) : (Fn(r), null);
      case 22:
      case 23:
        return Id(), o = r.memoizedState !== null, n !== null && n.memoizedState !== null !== o && (r.flags |= 8192), o && r.mode & 1 ? ta & 1073741824 && (Fn(r), r.subtreeFlags & 6 && (r.flags |= 8192)) : Fn(r), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(U(156, r.tag));
  }
  function ef(n, r) {
    switch (bc(r), r.tag) {
      case 1:
        return gn(r.type) && eo(), n = r.flags, n & 65536 ? (r.flags = n & -65537 | 128, r) : null;
      case 3:
        return lu(), $t(On), $t(un), xe(), n = r.flags, n & 65536 && !(n & 128) ? (r.flags = n & -65537 | 128, r) : null;
      case 5:
        return Oc(r), null;
      case 13:
        if ($t(rn), n = r.memoizedState, n !== null && n.dehydrated !== null) {
          if (r.alternate === null) throw Error(U(340));
          gl();
        }
        return n = r.flags, n & 65536 ? (r.flags = n & -65537 | 128, r) : null;
      case 19:
        return $t(rn), null;
      case 4:
        return lu(), null;
      case 10:
        return Ed(r.type._context), null;
      case 22:
      case 23:
        return Id(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var Ts = !1, ir = !1, iy = typeof WeakSet == "function" ? WeakSet : Set, de = null;
  function lo(n, r) {
    var l = n.ref;
    if (l !== null) if (typeof l == "function") try {
      l(null);
    } catch (o) {
      Kt(n, r, o);
    }
    else l.current = null;
  }
  function tf(n, r, l) {
    try {
      l();
    } catch (o) {
      Kt(n, r, o);
    }
  }
  var Wv = !1;
  function Gv(n, r) {
    if (Zo = pa, n = Go(), fc(n)) {
      if ("selectionStart" in n) var l = { start: n.selectionStart, end: n.selectionEnd };
      else e: {
        l = (l = n.ownerDocument) && l.defaultView || window;
        var o = l.getSelection && l.getSelection();
        if (o && o.rangeCount !== 0) {
          l = o.anchorNode;
          var c = o.anchorOffset, d = o.focusNode;
          o = o.focusOffset;
          try {
            l.nodeType, d.nodeType;
          } catch {
            l = null;
            break e;
          }
          var m = 0, E = -1, T = -1, M = 0, Y = 0, Q = n, $ = null;
          t: for (; ; ) {
            for (var ue; Q !== l || c !== 0 && Q.nodeType !== 3 || (E = m + c), Q !== d || o !== 0 && Q.nodeType !== 3 || (T = m + o), Q.nodeType === 3 && (m += Q.nodeValue.length), (ue = Q.firstChild) !== null; )
              $ = Q, Q = ue;
            for (; ; ) {
              if (Q === n) break t;
              if ($ === l && ++M === c && (E = m), $ === d && ++Y === o && (T = m), (ue = Q.nextSibling) !== null) break;
              Q = $, $ = Q.parentNode;
            }
            Q = ue;
          }
          l = E === -1 || T === -1 ? null : { start: E, end: T };
        } else l = null;
      }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (Jl = { focusedElem: n, selectionRange: l }, pa = !1, de = r; de !== null; ) if (r = de, n = r.child, (r.subtreeFlags & 1028) !== 0 && n !== null) n.return = r, de = n;
    else for (; de !== null; ) {
      r = de;
      try {
        var pe = r.alternate;
        if (r.flags & 1024) switch (r.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (pe !== null) {
              var me = pe.memoizedProps, vn = pe.memoizedState, _ = r.stateNode, w = _.getSnapshotBeforeUpdate(r.elementType === r.type ? me : ja(r.type, me), vn);
              _.__reactInternalSnapshotBeforeUpdate = w;
            }
            break;
          case 3:
            var O = r.stateNode.containerInfo;
            O.nodeType === 1 ? O.textContent = "" : O.nodeType === 9 && O.documentElement && O.removeChild(O.documentElement);
            break;
          case 5:
          case 6:
          case 4:
          case 17:
            break;
          default:
            throw Error(U(163));
        }
      } catch (I) {
        Kt(r, r.return, I);
      }
      if (n = r.sibling, n !== null) {
        n.return = r.return, de = n;
        break;
      }
      de = r.return;
    }
    return pe = Wv, Wv = !1, pe;
  }
  function Rs(n, r, l) {
    var o = r.updateQueue;
    if (o = o !== null ? o.lastEffect : null, o !== null) {
      var c = o = o.next;
      do {
        if ((c.tag & n) === n) {
          var d = c.destroy;
          c.destroy = void 0, d !== void 0 && tf(r, l, d);
        }
        c = c.next;
      } while (c !== o);
    }
  }
  function ws(n, r) {
    if (r = r.updateQueue, r = r !== null ? r.lastEffect : null, r !== null) {
      var l = r = r.next;
      do {
        if ((l.tag & n) === n) {
          var o = l.create;
          l.destroy = o();
        }
        l = l.next;
      } while (l !== r);
    }
  }
  function Fd(n) {
    var r = n.ref;
    if (r !== null) {
      var l = n.stateNode;
      switch (n.tag) {
        case 5:
          n = l;
          break;
        default:
          n = l;
      }
      typeof r == "function" ? r(n) : r.current = n;
    }
  }
  function nf(n) {
    var r = n.alternate;
    r !== null && (n.alternate = null, nf(r)), n.child = null, n.deletions = null, n.sibling = null, n.tag === 5 && (r = n.stateNode, r !== null && (delete r[Za], delete r[Jo], delete r[es], delete r[Ju], delete r[ry])), n.stateNode = null, n.return = null, n.dependencies = null, n.memoizedProps = null, n.memoizedState = null, n.pendingProps = null, n.stateNode = null, n.updateQueue = null;
  }
  function xs(n) {
    return n.tag === 5 || n.tag === 3 || n.tag === 4;
  }
  function Ai(n) {
    e: for (; ; ) {
      for (; n.sibling === null; ) {
        if (n.return === null || xs(n.return)) return null;
        n = n.return;
      }
      for (n.sibling.return = n.return, n = n.sibling; n.tag !== 5 && n.tag !== 6 && n.tag !== 18; ) {
        if (n.flags & 2 || n.child === null || n.tag === 4) continue e;
        n.child.return = n, n = n.child;
      }
      if (!(n.flags & 2)) return n.stateNode;
    }
  }
  function ii(n, r, l) {
    var o = n.tag;
    if (o === 5 || o === 6) n = n.stateNode, r ? l.nodeType === 8 ? l.parentNode.insertBefore(n, r) : l.insertBefore(n, r) : (l.nodeType === 8 ? (r = l.parentNode, r.insertBefore(n, l)) : (r = l, r.appendChild(n)), l = l._reactRootContainer, l != null || r.onclick !== null || (r.onclick = dl));
    else if (o !== 4 && (n = n.child, n !== null)) for (ii(n, r, l), n = n.sibling; n !== null; ) ii(n, r, l), n = n.sibling;
  }
  function li(n, r, l) {
    var o = n.tag;
    if (o === 5 || o === 6) n = n.stateNode, r ? l.insertBefore(n, r) : l.appendChild(n);
    else if (o !== 4 && (n = n.child, n !== null)) for (li(n, r, l), n = n.sibling; n !== null; ) li(n, r, l), n = n.sibling;
  }
  var dn = null, vr = !1;
  function hr(n, r, l) {
    for (l = l.child; l !== null; ) qv(n, r, l), l = l.sibling;
  }
  function qv(n, r, l) {
    if (kr && typeof kr.onCommitFiberUnmount == "function") try {
      kr.onCommitFiberUnmount(rl, l);
    } catch {
    }
    switch (l.tag) {
      case 5:
        ir || lo(l, r);
      case 6:
        var o = dn, c = vr;
        dn = null, hr(n, r, l), dn = o, vr = c, dn !== null && (vr ? (n = dn, l = l.stateNode, n.nodeType === 8 ? n.parentNode.removeChild(l) : n.removeChild(l)) : dn.removeChild(l.stateNode));
        break;
      case 18:
        dn !== null && (vr ? (n = dn, l = l.stateNode, n.nodeType === 8 ? Zu(n.parentNode, l) : n.nodeType === 1 && Zu(n, l), za(n)) : Zu(dn, l.stateNode));
        break;
      case 4:
        o = dn, c = vr, dn = l.stateNode.containerInfo, vr = !0, hr(n, r, l), dn = o, vr = c;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!ir && (o = l.updateQueue, o !== null && (o = o.lastEffect, o !== null))) {
          c = o = o.next;
          do {
            var d = c, m = d.destroy;
            d = d.tag, m !== void 0 && (d & 2 || d & 4) && tf(l, r, m), c = c.next;
          } while (c !== o);
        }
        hr(n, r, l);
        break;
      case 1:
        if (!ir && (lo(l, r), o = l.stateNode, typeof o.componentWillUnmount == "function")) try {
          o.props = l.memoizedProps, o.state = l.memoizedState, o.componentWillUnmount();
        } catch (E) {
          Kt(l, r, E);
        }
        hr(n, r, l);
        break;
      case 21:
        hr(n, r, l);
        break;
      case 22:
        l.mode & 1 ? (ir = (o = ir) || l.memoizedState !== null, hr(n, r, l), ir = o) : hr(n, r, l);
        break;
      default:
        hr(n, r, l);
    }
  }
  function Xv(n) {
    var r = n.updateQueue;
    if (r !== null) {
      n.updateQueue = null;
      var l = n.stateNode;
      l === null && (l = n.stateNode = new iy()), r.forEach(function(o) {
        var c = ih.bind(null, n, o);
        l.has(o) || (l.add(o), o.then(c, c));
      });
    }
  }
  function Va(n, r) {
    var l = r.deletions;
    if (l !== null) for (var o = 0; o < l.length; o++) {
      var c = l[o];
      try {
        var d = n, m = r, E = m;
        e: for (; E !== null; ) {
          switch (E.tag) {
            case 5:
              dn = E.stateNode, vr = !1;
              break e;
            case 3:
              dn = E.stateNode.containerInfo, vr = !0;
              break e;
            case 4:
              dn = E.stateNode.containerInfo, vr = !0;
              break e;
          }
          E = E.return;
        }
        if (dn === null) throw Error(U(160));
        qv(d, m, c), dn = null, vr = !1;
        var T = c.alternate;
        T !== null && (T.return = null), c.return = null;
      } catch (M) {
        Kt(c, r, M);
      }
    }
    if (r.subtreeFlags & 12854) for (r = r.child; r !== null; ) jd(r, n), r = r.sibling;
  }
  function jd(n, r) {
    var l = n.alternate, o = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (Va(r, n), Fr(n), o & 4) {
          try {
            Rs(3, n, n.return), ws(3, n);
          } catch (me) {
            Kt(n, n.return, me);
          }
          try {
            Rs(5, n, n.return);
          } catch (me) {
            Kt(n, n.return, me);
          }
        }
        break;
      case 1:
        Va(r, n), Fr(n), o & 512 && l !== null && lo(l, l.return);
        break;
      case 5:
        if (Va(r, n), Fr(n), o & 512 && l !== null && lo(l, l.return), n.flags & 32) {
          var c = n.stateNode;
          try {
            K(c, "");
          } catch (me) {
            Kt(n, n.return, me);
          }
        }
        if (o & 4 && (c = n.stateNode, c != null)) {
          var d = n.memoizedProps, m = l !== null ? l.memoizedProps : d, E = n.type, T = n.updateQueue;
          if (n.updateQueue = null, T !== null) try {
            E === "input" && d.type === "radio" && d.name != null && Qr(c, d), nr(E, m);
            var M = nr(E, d);
            for (m = 0; m < T.length; m += 2) {
              var Y = T[m], Q = T[m + 1];
              Y === "style" ? qt(c, Q) : Y === "dangerouslySetInnerHTML" ? Pl(c, Q) : Y === "children" ? K(c, Q) : ze(c, Y, Q, M);
            }
            switch (E) {
              case "input":
                La(c, d);
                break;
              case "textarea":
                yi(c, d);
                break;
              case "select":
                var $ = c._wrapperState.wasMultiple;
                c._wrapperState.wasMultiple = !!d.multiple;
                var ue = d.value;
                ue != null ? Dn(c, !!d.multiple, ue, !1) : $ !== !!d.multiple && (d.defaultValue != null ? Dn(
                  c,
                  !!d.multiple,
                  d.defaultValue,
                  !0
                ) : Dn(c, !!d.multiple, d.multiple ? [] : "", !1));
            }
            c[Jo] = d;
          } catch (me) {
            Kt(n, n.return, me);
          }
        }
        break;
      case 6:
        if (Va(r, n), Fr(n), o & 4) {
          if (n.stateNode === null) throw Error(U(162));
          c = n.stateNode, d = n.memoizedProps;
          try {
            c.nodeValue = d;
          } catch (me) {
            Kt(n, n.return, me);
          }
        }
        break;
      case 3:
        if (Va(r, n), Fr(n), o & 4 && l !== null && l.memoizedState.isDehydrated) try {
          za(r.containerInfo);
        } catch (me) {
          Kt(n, n.return, me);
        }
        break;
      case 4:
        Va(r, n), Fr(n);
        break;
      case 13:
        Va(r, n), Fr(n), c = n.child, c.flags & 8192 && (d = c.memoizedState !== null, c.stateNode.isHidden = d, !d || c.alternate !== null && c.alternate.memoizedState !== null || (Bd = Nt())), o & 4 && Xv(n);
        break;
      case 22:
        if (Y = l !== null && l.memoizedState !== null, n.mode & 1 ? (ir = (M = ir) || Y, Va(r, n), ir = M) : Va(r, n), Fr(n), o & 8192) {
          if (M = n.memoizedState !== null, (n.stateNode.isHidden = M) && !Y && n.mode & 1) for (de = n, Y = n.child; Y !== null; ) {
            for (Q = de = Y; de !== null; ) {
              switch ($ = de, ue = $.child, $.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Rs(4, $, $.return);
                  break;
                case 1:
                  lo($, $.return);
                  var pe = $.stateNode;
                  if (typeof pe.componentWillUnmount == "function") {
                    o = $, l = $.return;
                    try {
                      r = o, pe.props = r.memoizedProps, pe.state = r.memoizedState, pe.componentWillUnmount();
                    } catch (me) {
                      Kt(o, l, me);
                    }
                  }
                  break;
                case 5:
                  lo($, $.return);
                  break;
                case 22:
                  if ($.memoizedState !== null) {
                    bs(Q);
                    continue;
                  }
              }
              ue !== null ? (ue.return = $, de = ue) : bs(Q);
            }
            Y = Y.sibling;
          }
          e: for (Y = null, Q = n; ; ) {
            if (Q.tag === 5) {
              if (Y === null) {
                Y = Q;
                try {
                  c = Q.stateNode, M ? (d = c.style, typeof d.setProperty == "function" ? d.setProperty("display", "none", "important") : d.display = "none") : (E = Q.stateNode, T = Q.memoizedProps.style, m = T != null && T.hasOwnProperty("display") ? T.display : null, E.style.display = Lt("display", m));
                } catch (me) {
                  Kt(n, n.return, me);
                }
              }
            } else if (Q.tag === 6) {
              if (Y === null) try {
                Q.stateNode.nodeValue = M ? "" : Q.memoizedProps;
              } catch (me) {
                Kt(n, n.return, me);
              }
            } else if ((Q.tag !== 22 && Q.tag !== 23 || Q.memoizedState === null || Q === n) && Q.child !== null) {
              Q.child.return = Q, Q = Q.child;
              continue;
            }
            if (Q === n) break e;
            for (; Q.sibling === null; ) {
              if (Q.return === null || Q.return === n) break e;
              Y === Q && (Y = null), Q = Q.return;
            }
            Y === Q && (Y = null), Q.sibling.return = Q.return, Q = Q.sibling;
          }
        }
        break;
      case 19:
        Va(r, n), Fr(n), o & 4 && Xv(n);
        break;
      case 21:
        break;
      default:
        Va(
          r,
          n
        ), Fr(n);
    }
  }
  function Fr(n) {
    var r = n.flags;
    if (r & 2) {
      try {
        e: {
          for (var l = n.return; l !== null; ) {
            if (xs(l)) {
              var o = l;
              break e;
            }
            l = l.return;
          }
          throw Error(U(160));
        }
        switch (o.tag) {
          case 5:
            var c = o.stateNode;
            o.flags & 32 && (K(c, ""), o.flags &= -33);
            var d = Ai(n);
            li(n, d, c);
            break;
          case 3:
          case 4:
            var m = o.stateNode.containerInfo, E = Ai(n);
            ii(n, E, m);
            break;
          default:
            throw Error(U(161));
        }
      } catch (T) {
        Kt(n, n.return, T);
      }
      n.flags &= -3;
    }
    r & 4096 && (n.flags &= -4097);
  }
  function ly(n, r, l) {
    de = n, Vd(n);
  }
  function Vd(n, r, l) {
    for (var o = (n.mode & 1) !== 0; de !== null; ) {
      var c = de, d = c.child;
      if (c.tag === 22 && o) {
        var m = c.memoizedState !== null || Ts;
        if (!m) {
          var E = c.alternate, T = E !== null && E.memoizedState !== null || ir;
          E = Ts;
          var M = ir;
          if (Ts = m, (ir = T) && !M) for (de = c; de !== null; ) m = de, T = m.child, m.tag === 22 && m.memoizedState !== null ? Pd(c) : T !== null ? (T.return = m, de = T) : Pd(c);
          for (; d !== null; ) de = d, Vd(d), d = d.sibling;
          de = c, Ts = E, ir = M;
        }
        Kv(n);
      } else c.subtreeFlags & 8772 && d !== null ? (d.return = c, de = d) : Kv(n);
    }
  }
  function Kv(n) {
    for (; de !== null; ) {
      var r = de;
      if (r.flags & 8772) {
        var l = r.alternate;
        try {
          if (r.flags & 8772) switch (r.tag) {
            case 0:
            case 11:
            case 15:
              ir || ws(5, r);
              break;
            case 1:
              var o = r.stateNode;
              if (r.flags & 4 && !ir) if (l === null) o.componentDidMount();
              else {
                var c = r.elementType === r.type ? l.memoizedProps : ja(r.type, l.memoizedProps);
                o.componentDidUpdate(c, l.memoizedState, o.__reactInternalSnapshotBeforeUpdate);
              }
              var d = r.updateQueue;
              d !== null && xd(r, d, o);
              break;
            case 3:
              var m = r.updateQueue;
              if (m !== null) {
                if (l = null, r.child !== null) switch (r.child.tag) {
                  case 5:
                    l = r.child.stateNode;
                    break;
                  case 1:
                    l = r.child.stateNode;
                }
                xd(r, m, l);
              }
              break;
            case 5:
              var E = r.stateNode;
              if (l === null && r.flags & 4) {
                l = E;
                var T = r.memoizedProps;
                switch (r.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    T.autoFocus && l.focus();
                    break;
                  case "img":
                    T.src && (l.src = T.src);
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
              if (r.memoizedState === null) {
                var M = r.alternate;
                if (M !== null) {
                  var Y = M.memoizedState;
                  if (Y !== null) {
                    var Q = Y.dehydrated;
                    Q !== null && za(Q);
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
              throw Error(U(163));
          }
          ir || r.flags & 512 && Fd(r);
        } catch ($) {
          Kt(r, r.return, $);
        }
      }
      if (r === n) {
        de = null;
        break;
      }
      if (l = r.sibling, l !== null) {
        l.return = r.return, de = l;
        break;
      }
      de = r.return;
    }
  }
  function bs(n) {
    for (; de !== null; ) {
      var r = de;
      if (r === n) {
        de = null;
        break;
      }
      var l = r.sibling;
      if (l !== null) {
        l.return = r.return, de = l;
        break;
      }
      de = r.return;
    }
  }
  function Pd(n) {
    for (; de !== null; ) {
      var r = de;
      try {
        switch (r.tag) {
          case 0:
          case 11:
          case 15:
            var l = r.return;
            try {
              ws(4, r);
            } catch (T) {
              Kt(r, l, T);
            }
            break;
          case 1:
            var o = r.stateNode;
            if (typeof o.componentDidMount == "function") {
              var c = r.return;
              try {
                o.componentDidMount();
              } catch (T) {
                Kt(r, c, T);
              }
            }
            var d = r.return;
            try {
              Fd(r);
            } catch (T) {
              Kt(r, d, T);
            }
            break;
          case 5:
            var m = r.return;
            try {
              Fd(r);
            } catch (T) {
              Kt(r, m, T);
            }
        }
      } catch (T) {
        Kt(r, r.return, T);
      }
      if (r === n) {
        de = null;
        break;
      }
      var E = r.sibling;
      if (E !== null) {
        E.return = r.return, de = E;
        break;
      }
      de = r.return;
    }
  }
  var uy = Math.ceil, Rl = We.ReactCurrentDispatcher, hu = We.ReactCurrentOwner, In = We.ReactCurrentBatchConfig, ht = 0, Nn = null, Rn = null, Qn = 0, ta = 0, uo = ma(0), pn = 0, _s = null, ui = 0, oo = 0, rf = 0, Ds = null, jr = null, Bd = 0, so = 1 / 0, na = null, co = !1, mu = null, wl = null, af = !1, Hi = null, ks = 0, xl = 0, fo = null, Os = -1, lr = 0;
  function wn() {
    return ht & 6 ? Nt() : Os !== -1 ? Os : Os = Nt();
  }
  function oi(n) {
    return n.mode & 1 ? ht & 2 && Qn !== 0 ? Qn & -Qn : ay.transition !== null ? (lr === 0 && (lr = Hu()), lr) : (n = Tt, n !== 0 || (n = window.event, n = n === void 0 ? 16 : Yu(n.type)), n) : 1;
  }
  function mr(n, r, l, o) {
    if (50 < xl) throw xl = 0, fo = null, Error(U(185));
    wi(n, l, o), (!(ht & 2) || n !== Nn) && (n === Nn && (!(ht & 2) && (oo |= l), pn === 4 && Pa(n, Qn)), Vr(n, o), l === 1 && ht === 0 && !(r.mode & 1) && (so = Nt() + 500, to && ei()));
  }
  function Vr(n, r) {
    var l = n.callbackNode;
    Yl(n, r);
    var o = Ma(n, n === Nn ? Qn : 0);
    if (o === 0) l !== null && rc(l), n.callbackNode = null, n.callbackPriority = 0;
    else if (r = o & -o, n.callbackPriority !== r) {
      if (l != null && rc(l), r === 1) n.tag === 0 ? vl($d.bind(null, n)) : wc($d.bind(null, n)), Ku(function() {
        !(ht & 6) && ei();
      }), l = null;
      else {
        switch (ju(o)) {
          case 1:
            l = Ri;
            break;
          case 4:
            l = Ho;
            break;
          case 16:
            l = $l;
            break;
          case 536870912:
            l = zu;
            break;
          default:
            l = $l;
        }
        l = uh(l, lf.bind(null, n));
      }
      n.callbackPriority = r, n.callbackNode = l;
    }
  }
  function lf(n, r) {
    if (Os = -1, lr = 0, ht & 6) throw Error(U(327));
    var l = n.callbackNode;
    if (po() && n.callbackNode !== l) return null;
    var o = Ma(n, n === Nn ? Qn : 0);
    if (o === 0) return null;
    if (o & 30 || o & n.expiredLanes || r) r = uf(n, o);
    else {
      r = o;
      var c = ht;
      ht |= 2;
      var d = Jv();
      (Nn !== n || Qn !== r) && (na = null, so = Nt() + 500, Fi(n, r));
      do
        try {
          eh();
          break;
        } catch (E) {
          Zv(n, E);
        }
      while (!0);
      Sd(), Rl.current = d, ht = c, Rn !== null ? r = 0 : (Nn = null, Qn = 0, r = pn);
    }
    if (r !== 0) {
      if (r === 2 && (c = il(n), c !== 0 && (o = c, r = Ls(n, c))), r === 1) throw l = _s, Fi(n, 0), Pa(n, o), Vr(n, Nt()), l;
      if (r === 6) Pa(n, o);
      else {
        if (c = n.current.alternate, !(o & 30) && !oy(c) && (r = uf(n, o), r === 2 && (d = il(n), d !== 0 && (o = d, r = Ls(n, d))), r === 1)) throw l = _s, Fi(n, 0), Pa(n, o), Vr(n, Nt()), l;
        switch (n.finishedWork = c, n.finishedLanes = o, r) {
          case 0:
          case 1:
            throw Error(U(345));
          case 2:
            Su(n, jr, na);
            break;
          case 3:
            if (Pa(n, o), (o & 130023424) === o && (r = Bd + 500 - Nt(), 10 < r)) {
              if (Ma(n, 0) !== 0) break;
              if (c = n.suspendedLanes, (c & o) !== o) {
                wn(), n.pingedLanes |= n.suspendedLanes & c;
                break;
              }
              n.timeoutHandle = Cc(Su.bind(null, n, jr, na), r);
              break;
            }
            Su(n, jr, na);
            break;
          case 4:
            if (Pa(n, o), (o & 4194240) === o) break;
            for (r = n.eventTimes, c = -1; 0 < o; ) {
              var m = 31 - cr(o);
              d = 1 << m, m = r[m], m > c && (c = m), o &= ~d;
            }
            if (o = c, o = Nt() - o, o = (120 > o ? 120 : 480 > o ? 480 : 1080 > o ? 1080 : 1920 > o ? 1920 : 3e3 > o ? 3e3 : 4320 > o ? 4320 : 1960 * uy(o / 1960)) - o, 10 < o) {
              n.timeoutHandle = Cc(Su.bind(null, n, jr, na), o);
              break;
            }
            Su(n, jr, na);
            break;
          case 5:
            Su(n, jr, na);
            break;
          default:
            throw Error(U(329));
        }
      }
    }
    return Vr(n, Nt()), n.callbackNode === l ? lf.bind(null, n) : null;
  }
  function Ls(n, r) {
    var l = Ds;
    return n.current.memoizedState.isDehydrated && (Fi(n, r).flags |= 256), n = uf(n, r), n !== 2 && (r = jr, jr = l, r !== null && yu(r)), n;
  }
  function yu(n) {
    jr === null ? jr = n : jr.push.apply(jr, n);
  }
  function oy(n) {
    for (var r = n; ; ) {
      if (r.flags & 16384) {
        var l = r.updateQueue;
        if (l !== null && (l = l.stores, l !== null)) for (var o = 0; o < l.length; o++) {
          var c = l[o], d = c.getSnapshot;
          c = c.value;
          try {
            if (!Aa(d(), c)) return !1;
          } catch {
            return !1;
          }
        }
      }
      if (l = r.child, r.subtreeFlags & 16384 && l !== null) l.return = r, r = l;
      else {
        if (r === n) break;
        for (; r.sibling === null; ) {
          if (r.return === null || r.return === n) return !0;
          r = r.return;
        }
        r.sibling.return = r.return, r = r.sibling;
      }
    }
    return !0;
  }
  function Pa(n, r) {
    for (r &= ~rf, r &= ~oo, n.suspendedLanes |= r, n.pingedLanes &= ~r, n = n.expirationTimes; 0 < r; ) {
      var l = 31 - cr(r), o = 1 << l;
      n[l] = -1, r &= ~o;
    }
  }
  function $d(n) {
    if (ht & 6) throw Error(U(327));
    po();
    var r = Ma(n, 0);
    if (!(r & 1)) return Vr(n, Nt()), null;
    var l = uf(n, r);
    if (n.tag !== 0 && l === 2) {
      var o = il(n);
      o !== 0 && (r = o, l = Ls(n, o));
    }
    if (l === 1) throw l = _s, Fi(n, 0), Pa(n, r), Vr(n, Nt()), l;
    if (l === 6) throw Error(U(345));
    return n.finishedWork = n.current.alternate, n.finishedLanes = r, Su(n, jr, na), Vr(n, Nt()), null;
  }
  function Yd(n, r) {
    var l = ht;
    ht |= 1;
    try {
      return n(r);
    } finally {
      ht = l, ht === 0 && (so = Nt() + 500, to && ei());
    }
  }
  function gu(n) {
    Hi !== null && Hi.tag === 0 && !(ht & 6) && po();
    var r = ht;
    ht |= 1;
    var l = In.transition, o = Tt;
    try {
      if (In.transition = null, Tt = 1, n) return n();
    } finally {
      Tt = o, In.transition = l, ht = r, !(ht & 6) && ei();
    }
  }
  function Id() {
    ta = uo.current, $t(uo);
  }
  function Fi(n, r) {
    n.finishedWork = null, n.finishedLanes = 0;
    var l = n.timeoutHandle;
    if (l !== -1 && (n.timeoutHandle = -1, vd(l)), Rn !== null) for (l = Rn.return; l !== null; ) {
      var o = l;
      switch (bc(o), o.tag) {
        case 1:
          o = o.type.childContextTypes, o != null && eo();
          break;
        case 3:
          lu(), $t(On), $t(un), xe();
          break;
        case 5:
          Oc(o);
          break;
        case 4:
          lu();
          break;
        case 13:
          $t(rn);
          break;
        case 19:
          $t(rn);
          break;
        case 10:
          Ed(o.type._context);
          break;
        case 22:
        case 23:
          Id();
      }
      l = l.return;
    }
    if (Nn = n, Rn = n = bl(n.current, null), Qn = ta = r, pn = 0, _s = null, rf = oo = ui = 0, jr = Ds = null, au !== null) {
      for (r = 0; r < au.length; r++) if (l = au[r], o = l.interleaved, o !== null) {
        l.interleaved = null;
        var c = o.next, d = l.pending;
        if (d !== null) {
          var m = d.next;
          d.next = c, o.next = m;
        }
        l.pending = o;
      }
      au = null;
    }
    return n;
  }
  function Zv(n, r) {
    do {
      var l = Rn;
      try {
        if (Sd(), Ze.current = du, Nc) {
          for (var o = wt.memoizedState; o !== null; ) {
            var c = o.queue;
            c !== null && (c.pending = null), o = o.next;
          }
          Nc = !1;
        }
        if (At = 0, Hn = En = wt = null, os = !1, uu = 0, hu.current = null, l === null || l.return === null) {
          pn = 1, _s = r, Rn = null;
          break;
        }
        e: {
          var d = n, m = l.return, E = l, T = r;
          if (r = Qn, E.flags |= 32768, T !== null && typeof T == "object" && typeof T.then == "function") {
            var M = T, Y = E, Q = Y.tag;
            if (!(Y.mode & 1) && (Q === 0 || Q === 11 || Q === 15)) {
              var $ = Y.alternate;
              $ ? (Y.updateQueue = $.updateQueue, Y.memoizedState = $.memoizedState, Y.lanes = $.lanes) : (Y.updateQueue = null, Y.memoizedState = null);
            }
            var ue = jv(m);
            if (ue !== null) {
              ue.flags &= -257, Tl(ue, m, E, d, r), ue.mode & 1 && Md(d, M, r), r = ue, T = M;
              var pe = r.updateQueue;
              if (pe === null) {
                var me = /* @__PURE__ */ new Set();
                me.add(T), r.updateQueue = me;
              } else pe.add(T);
              break e;
            } else {
              if (!(r & 1)) {
                Md(d, M, r), Qd();
                break e;
              }
              T = Error(U(426));
            }
          } else if (Xt && E.mode & 1) {
            var vn = jv(m);
            if (vn !== null) {
              !(vn.flags & 65536) && (vn.flags |= 256), Tl(vn, m, E, d, r), Mi(pu(T, E));
              break e;
            }
          }
          d = T = pu(T, E), pn !== 4 && (pn = 2), Ds === null ? Ds = [d] : Ds.push(d), d = m;
          do {
            switch (d.tag) {
              case 3:
                d.flags |= 65536, r &= -r, d.lanes |= r;
                var _ = Fv(d, T, r);
                Mv(d, _);
                break e;
              case 1:
                E = T;
                var w = d.type, O = d.stateNode;
                if (!(d.flags & 128) && (typeof w.getDerivedStateFromError == "function" || O !== null && typeof O.componentDidCatch == "function" && (wl === null || !wl.has(O)))) {
                  d.flags |= 65536, r &= -r, d.lanes |= r;
                  var I = Nd(d, E, r);
                  Mv(d, I);
                  break e;
                }
            }
            d = d.return;
          } while (d !== null);
        }
        nh(l);
      } catch (ve) {
        r = ve, Rn === l && l !== null && (Rn = l = l.return);
        continue;
      }
      break;
    } while (!0);
  }
  function Jv() {
    var n = Rl.current;
    return Rl.current = du, n === null ? du : n;
  }
  function Qd() {
    (pn === 0 || pn === 3 || pn === 2) && (pn = 4), Nn === null || !(ui & 268435455) && !(oo & 268435455) || Pa(Nn, Qn);
  }
  function uf(n, r) {
    var l = ht;
    ht |= 2;
    var o = Jv();
    (Nn !== n || Qn !== r) && (na = null, Fi(n, r));
    do
      try {
        sy();
        break;
      } catch (c) {
        Zv(n, c);
      }
    while (!0);
    if (Sd(), ht = l, Rl.current = o, Rn !== null) throw Error(U(261));
    return Nn = null, Qn = 0, pn;
  }
  function sy() {
    for (; Rn !== null; ) th(Rn);
  }
  function eh() {
    for (; Rn !== null && !ac(); ) th(Rn);
  }
  function th(n) {
    var r = lh(n.alternate, n, ta);
    n.memoizedProps = n.pendingProps, r === null ? nh(n) : Rn = r, hu.current = null;
  }
  function nh(n) {
    var r = n;
    do {
      var l = r.alternate;
      if (n = r.return, r.flags & 32768) {
        if (l = ef(l, r), l !== null) {
          l.flags &= 32767, Rn = l;
          return;
        }
        if (n !== null) n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null;
        else {
          pn = 6, Rn = null;
          return;
        }
      } else if (l = Qv(l, r, ta), l !== null) {
        Rn = l;
        return;
      }
      if (r = r.sibling, r !== null) {
        Rn = r;
        return;
      }
      Rn = r = n;
    } while (r !== null);
    pn === 0 && (pn = 5);
  }
  function Su(n, r, l) {
    var o = Tt, c = In.transition;
    try {
      In.transition = null, Tt = 1, cy(n, r, l, o);
    } finally {
      In.transition = c, Tt = o;
    }
    return null;
  }
  function cy(n, r, l, o) {
    do
      po();
    while (Hi !== null);
    if (ht & 6) throw Error(U(327));
    l = n.finishedWork;
    var c = n.finishedLanes;
    if (l === null) return null;
    if (n.finishedWork = null, n.finishedLanes = 0, l === n.current) throw Error(U(177));
    n.callbackNode = null, n.callbackPriority = 0;
    var d = l.lanes | l.childLanes;
    if (Wf(n, d), n === Nn && (Rn = Nn = null, Qn = 0), !(l.subtreeFlags & 2064) && !(l.flags & 2064) || af || (af = !0, uh($l, function() {
      return po(), null;
    })), d = (l.flags & 15990) !== 0, l.subtreeFlags & 15990 || d) {
      d = In.transition, In.transition = null;
      var m = Tt;
      Tt = 1;
      var E = ht;
      ht |= 4, hu.current = null, Gv(n, l), jd(l, n), Wu(Jl), pa = !!Zo, Jl = Zo = null, n.current = l, ly(l), Qf(), ht = E, Tt = m, In.transition = d;
    } else n.current = l;
    if (af && (af = !1, Hi = n, ks = c), d = n.pendingLanes, d === 0 && (wl = null), Fo(l.stateNode), Vr(n, Nt()), r !== null) for (o = n.onRecoverableError, l = 0; l < r.length; l++) c = r[l], o(c.value, { componentStack: c.stack, digest: c.digest });
    if (co) throw co = !1, n = mu, mu = null, n;
    return ks & 1 && n.tag !== 0 && po(), d = n.pendingLanes, d & 1 ? n === fo ? xl++ : (xl = 0, fo = n) : xl = 0, ei(), null;
  }
  function po() {
    if (Hi !== null) {
      var n = ju(ks), r = In.transition, l = Tt;
      try {
        if (In.transition = null, Tt = 16 > n ? 16 : n, Hi === null) var o = !1;
        else {
          if (n = Hi, Hi = null, ks = 0, ht & 6) throw Error(U(331));
          var c = ht;
          for (ht |= 4, de = n.current; de !== null; ) {
            var d = de, m = d.child;
            if (de.flags & 16) {
              var E = d.deletions;
              if (E !== null) {
                for (var T = 0; T < E.length; T++) {
                  var M = E[T];
                  for (de = M; de !== null; ) {
                    var Y = de;
                    switch (Y.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Rs(8, Y, d);
                    }
                    var Q = Y.child;
                    if (Q !== null) Q.return = Y, de = Q;
                    else for (; de !== null; ) {
                      Y = de;
                      var $ = Y.sibling, ue = Y.return;
                      if (nf(Y), Y === M) {
                        de = null;
                        break;
                      }
                      if ($ !== null) {
                        $.return = ue, de = $;
                        break;
                      }
                      de = ue;
                    }
                  }
                }
                var pe = d.alternate;
                if (pe !== null) {
                  var me = pe.child;
                  if (me !== null) {
                    pe.child = null;
                    do {
                      var vn = me.sibling;
                      me.sibling = null, me = vn;
                    } while (me !== null);
                  }
                }
                de = d;
              }
            }
            if (d.subtreeFlags & 2064 && m !== null) m.return = d, de = m;
            else e: for (; de !== null; ) {
              if (d = de, d.flags & 2048) switch (d.tag) {
                case 0:
                case 11:
                case 15:
                  Rs(9, d, d.return);
              }
              var _ = d.sibling;
              if (_ !== null) {
                _.return = d.return, de = _;
                break e;
              }
              de = d.return;
            }
          }
          var w = n.current;
          for (de = w; de !== null; ) {
            m = de;
            var O = m.child;
            if (m.subtreeFlags & 2064 && O !== null) O.return = m, de = O;
            else e: for (m = w; de !== null; ) {
              if (E = de, E.flags & 2048) try {
                switch (E.tag) {
                  case 0:
                  case 11:
                  case 15:
                    ws(9, E);
                }
              } catch (ve) {
                Kt(E, E.return, ve);
              }
              if (E === m) {
                de = null;
                break e;
              }
              var I = E.sibling;
              if (I !== null) {
                I.return = E.return, de = I;
                break e;
              }
              de = E.return;
            }
          }
          if (ht = c, ei(), kr && typeof kr.onPostCommitFiberRoot == "function") try {
            kr.onPostCommitFiberRoot(rl, n);
          } catch {
          }
          o = !0;
        }
        return o;
      } finally {
        Tt = l, In.transition = r;
      }
    }
    return !1;
  }
  function rh(n, r, l) {
    r = pu(l, r), r = Fv(n, r, 1), n = Sl(n, r, 1), r = wn(), n !== null && (wi(n, 1, r), Vr(n, r));
  }
  function Kt(n, r, l) {
    if (n.tag === 3) rh(n, n, l);
    else for (; r !== null; ) {
      if (r.tag === 3) {
        rh(r, n, l);
        break;
      } else if (r.tag === 1) {
        var o = r.stateNode;
        if (typeof r.type.getDerivedStateFromError == "function" || typeof o.componentDidCatch == "function" && (wl === null || !wl.has(o))) {
          n = pu(l, n), n = Nd(r, n, 1), r = Sl(r, n, 1), n = wn(), r !== null && (wi(r, 1, n), Vr(r, n));
          break;
        }
      }
      r = r.return;
    }
  }
  function fy(n, r, l) {
    var o = n.pingCache;
    o !== null && o.delete(r), r = wn(), n.pingedLanes |= n.suspendedLanes & l, Nn === n && (Qn & l) === l && (pn === 4 || pn === 3 && (Qn & 130023424) === Qn && 500 > Nt() - Bd ? Fi(n, 0) : rf |= l), Vr(n, r);
  }
  function ah(n, r) {
    r === 0 && (n.mode & 1 ? (r = Xr, Xr <<= 1, !(Xr & 130023424) && (Xr = 4194304)) : r = 1);
    var l = wn();
    n = Jr(n, r), n !== null && (wi(n, r, l), Vr(n, l));
  }
  function dy(n) {
    var r = n.memoizedState, l = 0;
    r !== null && (l = r.retryLane), ah(n, l);
  }
  function ih(n, r) {
    var l = 0;
    switch (n.tag) {
      case 13:
        var o = n.stateNode, c = n.memoizedState;
        c !== null && (l = c.retryLane);
        break;
      case 19:
        o = n.stateNode;
        break;
      default:
        throw Error(U(314));
    }
    o !== null && o.delete(r), ah(n, l);
  }
  var lh;
  lh = function(n, r, l) {
    if (n !== null) if (n.memoizedProps !== r.pendingProps || On.current) Cn = !0;
    else {
      if (!(n.lanes & l) && !(r.flags & 128)) return Cn = !1, Es(n, r, l);
      Cn = !!(n.flags & 131072);
    }
    else Cn = !1, Xt && r.flags & 1048576 && kv(r, Ni, r.index);
    switch (r.lanes = 0, r.tag) {
      case 2:
        var o = r.type;
        Ea(n, r), n = r.pendingProps;
        var c = Nr(r, un.current);
        nn(r, l), c = El(null, r, o, n, c, l);
        var d = Fa();
        return r.flags |= 1, typeof c == "object" && c !== null && typeof c.render == "function" && c.$$typeof === void 0 ? (r.tag = 1, r.memoizedState = null, r.updateQueue = null, gn(o) ? (d = !0, An(r)) : d = !1, r.memoizedState = c.state !== null && c.state !== void 0 ? c.state : null, wd(r), c.updater = qc, r.stateNode = c, c._reactInternals = r, hs(r, o, n, l), r = gs(null, r, o, !0, d, l)) : (r.tag = 0, Xt && d && xc(r), Yn(null, r, c, l), r = r.child), r;
      case 16:
        o = r.elementType;
        e: {
          switch (Ea(n, r), n = r.pendingProps, c = o._init, o = c(o._payload), r.type = o, c = r.tag = vy(o), n = ja(o, n), c) {
            case 0:
              r = Vv(null, r, o, n, l);
              break e;
            case 1:
              r = Pv(null, r, o, n, l);
              break e;
            case 11:
              r = Hr(null, r, o, n, l);
              break e;
            case 14:
              r = vu(null, r, o, ja(o.type, n), l);
              break e;
          }
          throw Error(U(
            306,
            o,
            ""
          ));
        }
        return r;
      case 0:
        return o = r.type, c = r.pendingProps, c = r.elementType === o ? c : ja(o, c), Vv(n, r, o, c, l);
      case 1:
        return o = r.type, c = r.pendingProps, c = r.elementType === o ? c : ja(o, c), Pv(n, r, o, c, l);
      case 3:
        e: {
          if (io(r), n === null) throw Error(U(387));
          o = r.pendingProps, d = r.memoizedState, c = d.element, Nv(n, r), rs(r, o, null, l);
          var m = r.memoizedState;
          if (o = m.element, d.isDehydrated) if (d = { element: o, isDehydrated: !1, cache: m.cache, pendingSuspenseBoundaries: m.pendingSuspenseBoundaries, transitions: m.transitions }, r.updateQueue.baseState = d, r.memoizedState = d, r.flags & 256) {
            c = pu(Error(U(423)), r), r = Bv(n, r, o, l, c);
            break e;
          } else if (o !== c) {
            c = pu(Error(U(424)), r), r = Bv(n, r, o, l, c);
            break e;
          } else for (zr = Ka(r.stateNode.containerInfo.firstChild), Mr = r, Xt = !0, ga = null, l = ae(r, null, o, l), r.child = l; l; ) l.flags = l.flags & -3 | 4096, l = l.sibling;
          else {
            if (gl(), o === c) {
              r = Ca(n, r, l);
              break e;
            }
            Yn(n, r, o, l);
          }
          r = r.child;
        }
        return r;
      case 5:
        return zv(r), n === null && yd(r), o = r.type, c = r.pendingProps, d = n !== null ? n.memoizedProps : null, m = c.children, Ec(o, c) ? m = null : d !== null && Ec(o, d) && (r.flags |= 32), zd(n, r), Yn(n, r, m, l), r.child;
      case 6:
        return n === null && yd(r), null;
      case 13:
        return Jc(n, r, l);
      case 4:
        return bd(r, r.stateNode.containerInfo), o = r.pendingProps, n === null ? r.child = cn(r, null, o, l) : Yn(n, r, o, l), r.child;
      case 11:
        return o = r.type, c = r.pendingProps, c = r.elementType === o ? c : ja(o, c), Hr(n, r, o, c, l);
      case 7:
        return Yn(n, r, r.pendingProps, l), r.child;
      case 8:
        return Yn(n, r, r.pendingProps.children, l), r.child;
      case 12:
        return Yn(n, r, r.pendingProps.children, l), r.child;
      case 10:
        e: {
          if (o = r.type._context, c = r.pendingProps, d = r.memoizedProps, m = c.value, Ee(Zr, o._currentValue), o._currentValue = m, d !== null) if (Aa(d.value, m)) {
            if (d.children === c.children && !On.current) {
              r = Ca(n, r, l);
              break e;
            }
          } else for (d = r.child, d !== null && (d.return = r); d !== null; ) {
            var E = d.dependencies;
            if (E !== null) {
              m = d.child;
              for (var T = E.firstContext; T !== null; ) {
                if (T.context === o) {
                  if (d.tag === 1) {
                    T = zi(-1, l & -l), T.tag = 2;
                    var M = d.updateQueue;
                    if (M !== null) {
                      M = M.shared;
                      var Y = M.pending;
                      Y === null ? T.next = T : (T.next = Y.next, Y.next = T), M.pending = T;
                    }
                  }
                  d.lanes |= l, T = d.alternate, T !== null && (T.lanes |= l), Cd(
                    d.return,
                    l,
                    r
                  ), E.lanes |= l;
                  break;
                }
                T = T.next;
              }
            } else if (d.tag === 10) m = d.type === r.type ? null : d.child;
            else if (d.tag === 18) {
              if (m = d.return, m === null) throw Error(U(341));
              m.lanes |= l, E = m.alternate, E !== null && (E.lanes |= l), Cd(m, l, r), m = d.sibling;
            } else m = d.child;
            if (m !== null) m.return = d;
            else for (m = d; m !== null; ) {
              if (m === r) {
                m = null;
                break;
              }
              if (d = m.sibling, d !== null) {
                d.return = m.return, m = d;
                break;
              }
              m = m.return;
            }
            d = m;
          }
          Yn(n, r, c.children, l), r = r.child;
        }
        return r;
      case 9:
        return c = r.type, o = r.pendingProps.children, nn(r, l), c = Sa(c), o = o(c), r.flags |= 1, Yn(n, r, o, l), r.child;
      case 14:
        return o = r.type, c = ja(o, r.pendingProps), c = ja(o.type, c), vu(n, r, o, c, l);
      case 15:
        return Qe(n, r, r.type, r.pendingProps, l);
      case 17:
        return o = r.type, c = r.pendingProps, c = r.elementType === o ? c : ja(o, c), Ea(n, r), r.tag = 1, gn(o) ? (n = !0, An(r)) : n = !1, nn(r, l), Xc(r, o, c), hs(r, o, c, l), gs(null, r, o, !0, n, l);
      case 19:
        return ai(n, r, l);
      case 22:
        return ys(n, r, l);
    }
    throw Error(U(156, r.tag));
  };
  function uh(n, r) {
    return nc(n, r);
  }
  function py(n, r, l, o) {
    this.tag = n, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = r, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = o, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Ra(n, r, l, o) {
    return new py(n, r, l, o);
  }
  function Wd(n) {
    return n = n.prototype, !(!n || !n.isReactComponent);
  }
  function vy(n) {
    if (typeof n == "function") return Wd(n) ? 1 : 0;
    if (n != null) {
      if (n = n.$$typeof, n === Ge) return 11;
      if (n === jt) return 14;
    }
    return 2;
  }
  function bl(n, r) {
    var l = n.alternate;
    return l === null ? (l = Ra(n.tag, r, n.key, n.mode), l.elementType = n.elementType, l.type = n.type, l.stateNode = n.stateNode, l.alternate = n, n.alternate = l) : (l.pendingProps = r, l.type = n.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = n.flags & 14680064, l.childLanes = n.childLanes, l.lanes = n.lanes, l.child = n.child, l.memoizedProps = n.memoizedProps, l.memoizedState = n.memoizedState, l.updateQueue = n.updateQueue, r = n.dependencies, l.dependencies = r === null ? null : { lanes: r.lanes, firstContext: r.firstContext }, l.sibling = n.sibling, l.index = n.index, l.ref = n.ref, l;
  }
  function Ns(n, r, l, o, c, d) {
    var m = 2;
    if (o = n, typeof n == "function") Wd(n) && (m = 1);
    else if (typeof n == "string") m = 5;
    else e: switch (n) {
      case Fe:
        return ji(l.children, c, d, r);
      case Pt:
        m = 8, c |= 8;
        break;
      case Ae:
        return n = Ra(12, l, r, c | 2), n.elementType = Ae, n.lanes = d, n;
      case Le:
        return n = Ra(13, l, r, c), n.elementType = Le, n.lanes = d, n;
      case Zt:
        return n = Ra(19, l, r, c), n.elementType = Zt, n.lanes = d, n;
      case Se:
        return _l(l, c, d, r);
      default:
        if (typeof n == "object" && n !== null) switch (n.$$typeof) {
          case Oe:
            m = 10;
            break e;
          case De:
            m = 9;
            break e;
          case Ge:
            m = 11;
            break e;
          case jt:
            m = 14;
            break e;
          case Ot:
            m = 16, o = null;
            break e;
        }
        throw Error(U(130, n == null ? n : typeof n, ""));
    }
    return r = Ra(m, l, r, c), r.elementType = n, r.type = o, r.lanes = d, r;
  }
  function ji(n, r, l, o) {
    return n = Ra(7, n, o, r), n.lanes = l, n;
  }
  function _l(n, r, l, o) {
    return n = Ra(22, n, o, r), n.elementType = Se, n.lanes = l, n.stateNode = { isHidden: !1 }, n;
  }
  function Gd(n, r, l) {
    return n = Ra(6, n, null, r), n.lanes = l, n;
  }
  function of(n, r, l) {
    return r = Ra(4, n.children !== null ? n.children : [], n.key, r), r.lanes = l, r.stateNode = { containerInfo: n.containerInfo, pendingChildren: null, implementation: n.implementation }, r;
  }
  function oh(n, r, l, o, c) {
    this.tag = r, this.containerInfo = n, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Fu(0), this.expirationTimes = Fu(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Fu(0), this.identifierPrefix = o, this.onRecoverableError = c, this.mutableSourceEagerHydrationData = null;
  }
  function sf(n, r, l, o, c, d, m, E, T) {
    return n = new oh(n, r, l, E, T), r === 1 ? (r = 1, d === !0 && (r |= 8)) : r = 0, d = Ra(3, null, null, r), n.current = d, d.stateNode = n, d.memoizedState = { element: o, isDehydrated: l, cache: null, transitions: null, pendingSuspenseBoundaries: null }, wd(d), n;
  }
  function hy(n, r, l) {
    var o = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: et, key: o == null ? null : "" + o, children: n, containerInfo: r, implementation: l };
  }
  function qd(n) {
    if (!n) return rr;
    n = n._reactInternals;
    e: {
      if (qr(n) !== n || n.tag !== 1) throw Error(U(170));
      var r = n;
      do {
        switch (r.tag) {
          case 3:
            r = r.stateNode.context;
            break e;
          case 1:
            if (gn(r.type)) {
              r = r.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        r = r.return;
      } while (r !== null);
      throw Error(U(171));
    }
    if (n.tag === 1) {
      var l = n.type;
      if (gn(l)) return ts(n, l, r);
    }
    return r;
  }
  function sh(n, r, l, o, c, d, m, E, T) {
    return n = sf(l, o, !0, n, c, d, m, E, T), n.context = qd(null), l = n.current, o = wn(), c = oi(l), d = zi(o, c), d.callback = r ?? null, Sl(l, d, c), n.current.lanes = c, wi(n, c, o), Vr(n, o), n;
  }
  function cf(n, r, l, o) {
    var c = r.current, d = wn(), m = oi(c);
    return l = qd(l), r.context === null ? r.context = l : r.pendingContext = l, r = zi(d, m), r.payload = { element: n }, o = o === void 0 ? null : o, o !== null && (r.callback = o), n = Sl(c, r, m), n !== null && (mr(n, c, m, d), kc(n, c, m)), m;
  }
  function ff(n) {
    if (n = n.current, !n.child) return null;
    switch (n.child.tag) {
      case 5:
        return n.child.stateNode;
      default:
        return n.child.stateNode;
    }
  }
  function Xd(n, r) {
    if (n = n.memoizedState, n !== null && n.dehydrated !== null) {
      var l = n.retryLane;
      n.retryLane = l !== 0 && l < r ? l : r;
    }
  }
  function df(n, r) {
    Xd(n, r), (n = n.alternate) && Xd(n, r);
  }
  function ch() {
    return null;
  }
  var Eu = typeof reportError == "function" ? reportError : function(n) {
    console.error(n);
  };
  function Kd(n) {
    this._internalRoot = n;
  }
  pf.prototype.render = Kd.prototype.render = function(n) {
    var r = this._internalRoot;
    if (r === null) throw Error(U(409));
    cf(n, r, null, null);
  }, pf.prototype.unmount = Kd.prototype.unmount = function() {
    var n = this._internalRoot;
    if (n !== null) {
      this._internalRoot = null;
      var r = n.containerInfo;
      gu(function() {
        cf(null, n, null, null);
      }), r[Oi] = null;
    }
  };
  function pf(n) {
    this._internalRoot = n;
  }
  pf.prototype.unstable_scheduleHydration = function(n) {
    if (n) {
      var r = Be();
      n = { blockedOn: null, target: n, priority: r };
      for (var l = 0; l < kn.length && r !== 0 && r < kn[l].priority; l++) ;
      kn.splice(l, 0, n), l === 0 && Po(n);
    }
  };
  function Zd(n) {
    return !(!n || n.nodeType !== 1 && n.nodeType !== 9 && n.nodeType !== 11);
  }
  function vf(n) {
    return !(!n || n.nodeType !== 1 && n.nodeType !== 9 && n.nodeType !== 11 && (n.nodeType !== 8 || n.nodeValue !== " react-mount-point-unstable "));
  }
  function fh() {
  }
  function my(n, r, l, o, c) {
    if (c) {
      if (typeof o == "function") {
        var d = o;
        o = function() {
          var M = ff(m);
          d.call(M);
        };
      }
      var m = sh(r, o, n, 0, null, !1, !1, "", fh);
      return n._reactRootContainer = m, n[Oi] = m.current, qu(n.nodeType === 8 ? n.parentNode : n), gu(), m;
    }
    for (; c = n.lastChild; ) n.removeChild(c);
    if (typeof o == "function") {
      var E = o;
      o = function() {
        var M = ff(T);
        E.call(M);
      };
    }
    var T = sf(n, 0, !1, null, null, !1, !1, "", fh);
    return n._reactRootContainer = T, n[Oi] = T.current, qu(n.nodeType === 8 ? n.parentNode : n), gu(function() {
      cf(r, T, l, o);
    }), T;
  }
  function Ms(n, r, l, o, c) {
    var d = l._reactRootContainer;
    if (d) {
      var m = d;
      if (typeof c == "function") {
        var E = c;
        c = function() {
          var T = ff(m);
          E.call(T);
        };
      }
      cf(r, m, n, c);
    } else m = my(l, r, n, c, o);
    return ff(m);
  }
  gt = function(n) {
    switch (n.tag) {
      case 3:
        var r = n.stateNode;
        if (r.current.memoizedState.isDehydrated) {
          var l = Na(r.pendingLanes);
          l !== 0 && (xi(r, l | 1), Vr(r, Nt()), !(ht & 6) && (so = Nt() + 500, ei()));
        }
        break;
      case 13:
        gu(function() {
          var o = Jr(n, 1);
          if (o !== null) {
            var c = wn();
            mr(o, n, 1, c);
          }
        }), df(n, 1);
    }
  }, jo = function(n) {
    if (n.tag === 13) {
      var r = Jr(n, 134217728);
      if (r !== null) {
        var l = wn();
        mr(r, n, 134217728, l);
      }
      df(n, 134217728);
    }
  }, Qa = function(n) {
    if (n.tag === 13) {
      var r = oi(n), l = Jr(n, r);
      if (l !== null) {
        var o = wn();
        mr(l, n, r, o);
      }
      df(n, r);
    }
  }, Be = function() {
    return Tt;
  }, Vu = function(n, r) {
    var l = Tt;
    try {
      return Tt = n, r();
    } finally {
      Tt = l;
    }
  }, sn = function(n, r, l) {
    switch (r) {
      case "input":
        if (La(n, l), r = l.name, l.type === "radio" && r != null) {
          for (l = n; l.parentNode; ) l = l.parentNode;
          for (l = l.querySelectorAll("input[name=" + JSON.stringify("" + r) + '][type="radio"]'), r = 0; r < l.length; r++) {
            var o = l[r];
            if (o !== n && o.form === n.form) {
              var c = tn(o);
              if (!c) throw Error(U(90));
              oa(o), La(o, c);
            }
          }
        }
        break;
      case "textarea":
        yi(n, l);
        break;
      case "select":
        r = l.value, r != null && Dn(n, !!l.multiple, r, !1);
    }
  }, No = Yd, Mo = gu;
  var yy = { usingClientEntryPoint: !1, Events: [we, Ha, tn, Bl, Js, Yd] }, zs = { findFiberByHostInstance: eu, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, dh = { bundleType: zs.bundleType, version: zs.version, rendererPackageName: zs.rendererPackageName, rendererConfig: zs.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: We.ReactCurrentDispatcher, findHostInstanceByFiber: function(n) {
    return n = Ao(n), n === null ? null : n.stateNode;
  }, findFiberByHostInstance: zs.findFiberByHostInstance || ch, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Dl = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Dl.isDisabled && Dl.supportsFiber) try {
      rl = Dl.inject(dh), kr = Dl;
    } catch {
    }
  }
  return ka.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = yy, ka.createPortal = function(n, r) {
    var l = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Zd(r)) throw Error(U(200));
    return hy(n, r, null, l);
  }, ka.createRoot = function(n, r) {
    if (!Zd(n)) throw Error(U(299));
    var l = !1, o = "", c = Eu;
    return r != null && (r.unstable_strictMode === !0 && (l = !0), r.identifierPrefix !== void 0 && (o = r.identifierPrefix), r.onRecoverableError !== void 0 && (c = r.onRecoverableError)), r = sf(n, 1, !1, null, null, l, !1, o, c), n[Oi] = r.current, qu(n.nodeType === 8 ? n.parentNode : n), new Kd(r);
  }, ka.findDOMNode = function(n) {
    if (n == null) return null;
    if (n.nodeType === 1) return n;
    var r = n._reactInternals;
    if (r === void 0)
      throw typeof n.render == "function" ? Error(U(188)) : (n = Object.keys(n).join(","), Error(U(268, n)));
    return n = Ao(r), n = n === null ? null : n.stateNode, n;
  }, ka.flushSync = function(n) {
    return gu(n);
  }, ka.hydrate = function(n, r, l) {
    if (!vf(r)) throw Error(U(200));
    return Ms(null, n, r, !0, l);
  }, ka.hydrateRoot = function(n, r, l) {
    if (!Zd(n)) throw Error(U(405));
    var o = l != null && l.hydratedSources || null, c = !1, d = "", m = Eu;
    if (l != null && (l.unstable_strictMode === !0 && (c = !0), l.identifierPrefix !== void 0 && (d = l.identifierPrefix), l.onRecoverableError !== void 0 && (m = l.onRecoverableError)), r = sh(r, null, n, 1, l ?? null, c, !1, d, m), n[Oi] = r.current, qu(n), o) for (n = 0; n < o.length; n++) l = o[n], c = l._getVersion, c = c(l._source), r.mutableSourceEagerHydrationData == null ? r.mutableSourceEagerHydrationData = [l, c] : r.mutableSourceEagerHydrationData.push(
      l,
      c
    );
    return new pf(r);
  }, ka.render = function(n, r, l) {
    if (!vf(r)) throw Error(U(200));
    return Ms(null, n, r, !1, l);
  }, ka.unmountComponentAtNode = function(n) {
    if (!vf(n)) throw Error(U(40));
    return n._reactRootContainer ? (gu(function() {
      Ms(null, null, n, !1, function() {
        n._reactRootContainer = null, n[Oi] = null;
      });
    }), !0) : !1;
  }, ka.unstable_batchedUpdates = Yd, ka.unstable_renderSubtreeIntoContainer = function(n, r, l, o) {
    if (!vf(l)) throw Error(U(200));
    if (n == null || n._reactInternals === void 0) throw Error(U(38));
    return Ms(n, r, l, !1, o);
  }, ka.version = "18.3.1-next-f1338f8080-20240426", ka;
}
var Oa = {};
/**
 * @license React
 * react-dom.development.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var JT;
function K_() {
  return JT || (JT = 1, process.env.NODE_ENV !== "production" && function() {
    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(new Error());
    var j = ur, G = tR(), U = j.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, dt = !1;
    function Ke(e) {
      dt = e;
    }
    function qe(e) {
      if (!dt) {
        for (var t = arguments.length, a = new Array(t > 1 ? t - 1 : 0), i = 1; i < t; i++)
          a[i - 1] = arguments[i];
        Ct("warn", e, a);
      }
    }
    function S(e) {
      if (!dt) {
        for (var t = arguments.length, a = new Array(t > 1 ? t - 1 : 0), i = 1; i < t; i++)
          a[i - 1] = arguments[i];
        Ct("error", e, a);
      }
    }
    function Ct(e, t, a) {
      {
        var i = U.ReactDebugCurrentFrame, u = i.getStackAddendum();
        u !== "" && (t += "%s", a = a.concat([u]));
        var s = a.map(function(f) {
          return String(f);
        });
        s.unshift("Warning: " + t), Function.prototype.apply.call(console[e], console, s);
      }
    }
    var ye = 0, J = 1, pt = 2, ee = 3, se = 4, te = 5, Ue = 6, Je = 7, rt = 8, bn = 9, Yt = 10, ze = 11, We = 12, Te = 13, et = 14, Fe = 15, Pt = 16, Ae = 17, Oe = 18, De = 19, Ge = 21, Le = 22, Zt = 23, jt = 24, Ot = 25, Se = !0, X = !1, Re = !1, re = !1, b = !1, P = !0, $e = !0, je = !0, at = !0, ut = /* @__PURE__ */ new Set(), it = {}, st = {};
    function ct(e, t) {
      Gt(e, t), Gt(e + "Capture", t);
    }
    function Gt(e, t) {
      it[e] && S("EventRegistry: More than one plugin attempted to publish the same registration name, `%s`.", e), it[e] = t;
      {
        var a = e.toLowerCase();
        st[a] = e, e === "onDoubleClick" && (st.ondblclick = e);
      }
      for (var i = 0; i < t.length; i++)
        ut.add(t[i]);
    }
    var zn = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u", oa = Object.prototype.hasOwnProperty;
    function _n(e) {
      {
        var t = typeof Symbol == "function" && Symbol.toStringTag, a = t && e[Symbol.toStringTag] || e.constructor.name || "Object";
        return a;
      }
    }
    function or(e) {
      try {
        return br(e), !1;
      } catch {
        return !0;
      }
    }
    function br(e) {
      return "" + e;
    }
    function Qr(e, t) {
      if (or(e))
        return S("The provided `%s` attribute is an unsupported type %s. This value must be coerced to a string before before using it here.", t, _n(e)), br(e);
    }
    function La(e) {
      if (or(e))
        return S("The provided key is an unsupported type %s. This value must be coerced to a string before before using it here.", _n(e)), br(e);
    }
    function Vl(e, t) {
      if (or(e))
        return S("The provided `%s` prop is an unsupported type %s. This value must be coerced to a string before before using it here.", t, _n(e)), br(e);
    }
    function Ki(e, t) {
      if (or(e))
        return S("The provided `%s` CSS property is an unsupported type %s. This value must be coerced to a string before before using it here.", t, _n(e)), br(e);
    }
    function tr(e) {
      if (or(e))
        return S("The provided HTML markup uses a value of unsupported type %s. This value must be coerced to a string before before using it here.", _n(e)), br(e);
    }
    function Dn(e) {
      if (or(e))
        return S("Form field values (value, checked, defaultValue, or defaultChecked props) must be strings, not %s. This value must be coerced to a string before before using it here.", _n(e)), br(e);
    }
    var sr = 0, _r = 1, yi = 2, Pn = 3, Wr = 4, Ia = 5, gi = 6, Pl = ":A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD", K = Pl + "\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040", Ce = new RegExp("^[" + Pl + "][" + K + "]*$"), tt = {}, Lt = {};
    function qt(e) {
      return oa.call(Lt, e) ? !0 : oa.call(tt, e) ? !1 : Ce.test(e) ? (Lt[e] = !0, !0) : (tt[e] = !0, S("Invalid attribute name: `%s`", e), !1);
    }
    function on(e, t, a) {
      return t !== null ? t.type === sr : a ? !1 : e.length > 2 && (e[0] === "o" || e[0] === "O") && (e[1] === "n" || e[1] === "N");
    }
    function Jt(e, t, a, i) {
      if (a !== null && a.type === sr)
        return !1;
      switch (typeof t) {
        case "function":
        case "symbol":
          return !0;
        case "boolean": {
          if (i)
            return !1;
          if (a !== null)
            return !a.acceptsBooleans;
          var u = e.toLowerCase().slice(0, 5);
          return u !== "data-" && u !== "aria-";
        }
        default:
          return !1;
      }
    }
    function nr(e, t, a, i) {
      if (t === null || typeof t > "u" || Jt(e, t, a, i))
        return !0;
      if (i)
        return !1;
      if (a !== null)
        switch (a.type) {
          case Pn:
            return !t;
          case Wr:
            return t === !1;
          case Ia:
            return isNaN(t);
          case gi:
            return isNaN(t) || t < 1;
        }
      return !1;
    }
    function ln(e) {
      return sn.hasOwnProperty(e) ? sn[e] : null;
    }
    function It(e, t, a, i, u, s, f) {
      this.acceptsBooleans = t === yi || t === Pn || t === Wr, this.attributeName = i, this.attributeNamespace = u, this.mustUseProperty = a, this.propertyName = e, this.type = t, this.sanitizeURL = s, this.removeEmptyString = f;
    }
    var sn = {}, Si = [
      "children",
      "dangerouslySetInnerHTML",
      // TODO: This prevents the assignment of defaultValue to regular
      // elements (not just inputs). Now that ReactDOMInput assigns to the
      // defaultValue property -- do we need this?
      "defaultValue",
      "defaultChecked",
      "innerHTML",
      "suppressContentEditableWarning",
      "suppressHydrationWarning",
      "style"
    ];
    Si.forEach(function(e) {
      sn[e] = new It(
        e,
        sr,
        !1,
        // mustUseProperty
        e,
        // attributeName
        null,
        // attributeNamespace
        !1,
        // sanitizeURL
        !1
      );
    }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
      var t = e[0], a = e[1];
      sn[t] = new It(
        t,
        _r,
        !1,
        // mustUseProperty
        a,
        // attributeName
        null,
        // attributeNamespace
        !1,
        // sanitizeURL
        !1
      );
    }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
      sn[e] = new It(
        e,
        yi,
        !1,
        // mustUseProperty
        e.toLowerCase(),
        // attributeName
        null,
        // attributeNamespace
        !1,
        // sanitizeURL
        !1
      );
    }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
      sn[e] = new It(
        e,
        yi,
        !1,
        // mustUseProperty
        e,
        // attributeName
        null,
        // attributeNamespace
        !1,
        // sanitizeURL
        !1
      );
    }), [
      "allowFullScreen",
      "async",
      // Note: there is a special case that prevents it from being written to the DOM
      // on the client side because the browsers are inconsistent. Instead we call focus().
      "autoFocus",
      "autoPlay",
      "controls",
      "default",
      "defer",
      "disabled",
      "disablePictureInPicture",
      "disableRemotePlayback",
      "formNoValidate",
      "hidden",
      "loop",
      "noModule",
      "noValidate",
      "open",
      "playsInline",
      "readOnly",
      "required",
      "reversed",
      "scoped",
      "seamless",
      // Microdata
      "itemScope"
    ].forEach(function(e) {
      sn[e] = new It(
        e,
        Pn,
        !1,
        // mustUseProperty
        e.toLowerCase(),
        // attributeName
        null,
        // attributeNamespace
        !1,
        // sanitizeURL
        !1
      );
    }), [
      "checked",
      // Note: `option.selected` is not updated if `select.multiple` is
      // disabled with `removeAttribute`. We have special logic for handling this.
      "multiple",
      "muted",
      "selected"
      // NOTE: if you add a camelCased prop to this list,
      // you'll need to set attributeName to name.toLowerCase()
      // instead in the assignment below.
    ].forEach(function(e) {
      sn[e] = new It(
        e,
        Pn,
        !0,
        // mustUseProperty
        e,
        // attributeName
        null,
        // attributeNamespace
        !1,
        // sanitizeURL
        !1
      );
    }), [
      "capture",
      "download"
      // NOTE: if you add a camelCased prop to this list,
      // you'll need to set attributeName to name.toLowerCase()
      // instead in the assignment below.
    ].forEach(function(e) {
      sn[e] = new It(
        e,
        Wr,
        !1,
        // mustUseProperty
        e,
        // attributeName
        null,
        // attributeNamespace
        !1,
        // sanitizeURL
        !1
      );
    }), [
      "cols",
      "rows",
      "size",
      "span"
      // NOTE: if you add a camelCased prop to this list,
      // you'll need to set attributeName to name.toLowerCase()
      // instead in the assignment below.
    ].forEach(function(e) {
      sn[e] = new It(
        e,
        gi,
        !1,
        // mustUseProperty
        e,
        // attributeName
        null,
        // attributeNamespace
        !1,
        // sanitizeURL
        !1
      );
    }), ["rowSpan", "start"].forEach(function(e) {
      sn[e] = new It(
        e,
        Ia,
        !1,
        // mustUseProperty
        e.toLowerCase(),
        // attributeName
        null,
        // attributeNamespace
        !1,
        // sanitizeURL
        !1
      );
    });
    var sa = /[\-\:]([a-z])/g, Ei = function(e) {
      return e[1].toUpperCase();
    };
    [
      "accent-height",
      "alignment-baseline",
      "arabic-form",
      "baseline-shift",
      "cap-height",
      "clip-path",
      "clip-rule",
      "color-interpolation",
      "color-interpolation-filters",
      "color-profile",
      "color-rendering",
      "dominant-baseline",
      "enable-background",
      "fill-opacity",
      "fill-rule",
      "flood-color",
      "flood-opacity",
      "font-family",
      "font-size",
      "font-size-adjust",
      "font-stretch",
      "font-style",
      "font-variant",
      "font-weight",
      "glyph-name",
      "glyph-orientation-horizontal",
      "glyph-orientation-vertical",
      "horiz-adv-x",
      "horiz-origin-x",
      "image-rendering",
      "letter-spacing",
      "lighting-color",
      "marker-end",
      "marker-mid",
      "marker-start",
      "overline-position",
      "overline-thickness",
      "paint-order",
      "panose-1",
      "pointer-events",
      "rendering-intent",
      "shape-rendering",
      "stop-color",
      "stop-opacity",
      "strikethrough-position",
      "strikethrough-thickness",
      "stroke-dasharray",
      "stroke-dashoffset",
      "stroke-linecap",
      "stroke-linejoin",
      "stroke-miterlimit",
      "stroke-opacity",
      "stroke-width",
      "text-anchor",
      "text-decoration",
      "text-rendering",
      "underline-position",
      "underline-thickness",
      "unicode-bidi",
      "unicode-range",
      "units-per-em",
      "v-alphabetic",
      "v-hanging",
      "v-ideographic",
      "v-mathematical",
      "vector-effect",
      "vert-adv-y",
      "vert-origin-x",
      "vert-origin-y",
      "word-spacing",
      "writing-mode",
      "xmlns:xlink",
      "x-height"
      // NOTE: if you add a camelCased prop to this list,
      // you'll need to set attributeName to name.toLowerCase()
      // instead in the assignment below.
    ].forEach(function(e) {
      var t = e.replace(sa, Ei);
      sn[t] = new It(
        t,
        _r,
        !1,
        // mustUseProperty
        e,
        null,
        // attributeNamespace
        !1,
        // sanitizeURL
        !1
      );
    }), [
      "xlink:actuate",
      "xlink:arcrole",
      "xlink:role",
      "xlink:show",
      "xlink:title",
      "xlink:type"
      // NOTE: if you add a camelCased prop to this list,
      // you'll need to set attributeName to name.toLowerCase()
      // instead in the assignment below.
    ].forEach(function(e) {
      var t = e.replace(sa, Ei);
      sn[t] = new It(
        t,
        _r,
        !1,
        // mustUseProperty
        e,
        "http://www.w3.org/1999/xlink",
        !1,
        // sanitizeURL
        !1
      );
    }), [
      "xml:base",
      "xml:lang",
      "xml:space"
      // NOTE: if you add a camelCased prop to this list,
      // you'll need to set attributeName to name.toLowerCase()
      // instead in the assignment below.
    ].forEach(function(e) {
      var t = e.replace(sa, Ei);
      sn[t] = new It(
        t,
        _r,
        !1,
        // mustUseProperty
        e,
        "http://www.w3.org/XML/1998/namespace",
        !1,
        // sanitizeURL
        !1
      );
    }), ["tabIndex", "crossOrigin"].forEach(function(e) {
      sn[e] = new It(
        e,
        _r,
        !1,
        // mustUseProperty
        e.toLowerCase(),
        // attributeName
        null,
        // attributeNamespace
        !1,
        // sanitizeURL
        !1
      );
    });
    var Bl = "xlinkHref";
    sn[Bl] = new It(
      "xlinkHref",
      _r,
      !1,
      // mustUseProperty
      "xlink:href",
      "http://www.w3.org/1999/xlink",
      !0,
      // sanitizeURL
      !1
    ), ["src", "href", "action", "formAction"].forEach(function(e) {
      sn[e] = new It(
        e,
        _r,
        !1,
        // mustUseProperty
        e.toLowerCase(),
        // attributeName
        null,
        // attributeNamespace
        !0,
        // sanitizeURL
        !0
      );
    });
    var Js = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*\:/i, No = !1;
    function Mo(e) {
      !No && Js.test(e) && (No = !0, S("A future version of React will block javascript: URLs as a security precaution. Use event handlers instead if you can. If you need to generate unsafe HTML try using dangerouslySetInnerHTML instead. React was passed %s.", JSON.stringify(e)));
    }
    function zo(e, t, a, i) {
      if (i.mustUseProperty) {
        var u = i.propertyName;
        return e[u];
      } else {
        Qr(a, t), i.sanitizeURL && Mo("" + a);
        var s = i.attributeName, f = null;
        if (i.type === Wr) {
          if (e.hasAttribute(s)) {
            var p = e.getAttribute(s);
            return p === "" ? !0 : nr(t, a, i, !1) ? p : p === "" + a ? a : p;
          }
        } else if (e.hasAttribute(s)) {
          if (nr(t, a, i, !1))
            return e.getAttribute(s);
          if (i.type === Pn)
            return a;
          f = e.getAttribute(s);
        }
        return nr(t, a, i, !1) ? f === null ? a : f : f === "" + a ? a : f;
      }
    }
    function Uo(e, t, a, i) {
      {
        if (!qt(t))
          return;
        if (!e.hasAttribute(t))
          return a === void 0 ? void 0 : null;
        var u = e.getAttribute(t);
        return Qr(a, t), u === "" + a ? a : u;
      }
    }
    function Gr(e, t, a, i) {
      var u = ln(t);
      if (!on(t, u, i)) {
        if (nr(t, a, u, i) && (a = null), i || u === null) {
          if (qt(t)) {
            var s = t;
            a === null ? e.removeAttribute(s) : (Qr(a, t), e.setAttribute(s, "" + a));
          }
          return;
        }
        var f = u.mustUseProperty;
        if (f) {
          var p = u.propertyName;
          if (a === null) {
            var v = u.type;
            e[p] = v === Pn ? !1 : "";
          } else
            e[p] = a;
          return;
        }
        var y = u.attributeName, g = u.attributeNamespace;
        if (a === null)
          e.removeAttribute(y);
        else {
          var x = u.type, R;
          x === Pn || x === Wr && a === !0 ? R = "" : (Qr(a, y), R = "" + a, u.sanitizeURL && Mo(R.toString())), g ? e.setAttributeNS(g, y, R) : e.setAttribute(y, R);
        }
      }
    }
    var ca = Symbol.for("react.element"), Dr = Symbol.for("react.portal"), Zi = Symbol.for("react.fragment"), Ci = Symbol.for("react.strict_mode"), Ji = Symbol.for("react.profiler"), el = Symbol.for("react.provider"), tl = Symbol.for("react.context"), Ti = Symbol.for("react.forward_ref"), Mu = Symbol.for("react.suspense"), mn = Symbol.for("react.suspense_list"), qr = Symbol.for("react.memo"), Un = Symbol.for("react.lazy"), ec = Symbol.for("react.scope"), If = Symbol.for("react.debug_trace_mode"), Ao = Symbol.for("react.offscreen"), tc = Symbol.for("react.legacy_hidden"), nc = Symbol.for("react.cache"), rc = Symbol.for("react.tracing_marker"), ac = Symbol.iterator, Qf = "@@iterator";
    function Nt(e) {
      if (e === null || typeof e != "object")
        return null;
      var t = ac && e[ac] || e[Qf];
      return typeof t == "function" ? t : null;
    }
    var lt = Object.assign, Ri = 0, Ho, $l, nl, zu, rl, kr, Fo;
    function cr() {
    }
    cr.__reactDisabledLog = !0;
    function ic() {
      {
        if (Ri === 0) {
          Ho = console.log, $l = console.info, nl = console.warn, zu = console.error, rl = console.group, kr = console.groupCollapsed, Fo = console.groupEnd;
          var e = {
            configurable: !0,
            enumerable: !0,
            value: cr,
            writable: !0
          };
          Object.defineProperties(console, {
            info: e,
            log: e,
            warn: e,
            error: e,
            group: e,
            groupCollapsed: e,
            groupEnd: e
          });
        }
        Ri++;
      }
    }
    function lc() {
      {
        if (Ri--, Ri === 0) {
          var e = {
            configurable: !0,
            enumerable: !0,
            writable: !0
          };
          Object.defineProperties(console, {
            log: lt({}, e, {
              value: Ho
            }),
            info: lt({}, e, {
              value: $l
            }),
            warn: lt({}, e, {
              value: nl
            }),
            error: lt({}, e, {
              value: zu
            }),
            group: lt({}, e, {
              value: rl
            }),
            groupCollapsed: lt({}, e, {
              value: kr
            }),
            groupEnd: lt({}, e, {
              value: Fo
            })
          });
        }
        Ri < 0 && S("disabledDepth fell below zero. This is a bug in React. Please file an issue.");
      }
    }
    var Uu = U.ReactCurrentDispatcher, al;
    function Xr(e, t, a) {
      {
        if (al === void 0)
          try {
            throw Error();
          } catch (u) {
            var i = u.stack.trim().match(/\n( *(at )?)/);
            al = i && i[1] || "";
          }
        return `
` + al + e;
      }
    }
    var Na = !1, Ma;
    {
      var Au = typeof WeakMap == "function" ? WeakMap : Map;
      Ma = new Au();
    }
    function Yl(e, t) {
      if (!e || Na)
        return "";
      {
        var a = Ma.get(e);
        if (a !== void 0)
          return a;
      }
      var i;
      Na = !0;
      var u = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      var s;
      s = Uu.current, Uu.current = null, ic();
      try {
        if (t) {
          var f = function() {
            throw Error();
          };
          if (Object.defineProperty(f.prototype, "props", {
            set: function() {
              throw Error();
            }
          }), typeof Reflect == "object" && Reflect.construct) {
            try {
              Reflect.construct(f, []);
            } catch (z) {
              i = z;
            }
            Reflect.construct(e, [], f);
          } else {
            try {
              f.call();
            } catch (z) {
              i = z;
            }
            e.call(f.prototype);
          }
        } else {
          try {
            throw Error();
          } catch (z) {
            i = z;
          }
          e();
        }
      } catch (z) {
        if (z && i && typeof z.stack == "string") {
          for (var p = z.stack.split(`
`), v = i.stack.split(`
`), y = p.length - 1, g = v.length - 1; y >= 1 && g >= 0 && p[y] !== v[g]; )
            g--;
          for (; y >= 1 && g >= 0; y--, g--)
            if (p[y] !== v[g]) {
              if (y !== 1 || g !== 1)
                do
                  if (y--, g--, g < 0 || p[y] !== v[g]) {
                    var x = `
` + p[y].replace(" at new ", " at ");
                    return e.displayName && x.includes("<anonymous>") && (x = x.replace("<anonymous>", e.displayName)), typeof e == "function" && Ma.set(e, x), x;
                  }
                while (y >= 1 && g >= 0);
              break;
            }
        }
      } finally {
        Na = !1, Uu.current = s, lc(), Error.prepareStackTrace = u;
      }
      var R = e ? e.displayName || e.name : "", L = R ? Xr(R) : "";
      return typeof e == "function" && Ma.set(e, L), L;
    }
    function il(e, t, a) {
      return Yl(e, !0);
    }
    function Hu(e, t, a) {
      return Yl(e, !1);
    }
    function Fu(e) {
      var t = e.prototype;
      return !!(t && t.isReactComponent);
    }
    function wi(e, t, a) {
      if (e == null)
        return "";
      if (typeof e == "function")
        return Yl(e, Fu(e));
      if (typeof e == "string")
        return Xr(e);
      switch (e) {
        case Mu:
          return Xr("Suspense");
        case mn:
          return Xr("SuspenseList");
      }
      if (typeof e == "object")
        switch (e.$$typeof) {
          case Ti:
            return Hu(e.render);
          case qr:
            return wi(e.type, t, a);
          case Un: {
            var i = e, u = i._payload, s = i._init;
            try {
              return wi(s(u), t, a);
            } catch {
            }
          }
        }
      return "";
    }
    function Wf(e) {
      switch (e._debugOwner && e._debugOwner.type, e._debugSource, e.tag) {
        case te:
          return Xr(e.type);
        case Pt:
          return Xr("Lazy");
        case Te:
          return Xr("Suspense");
        case De:
          return Xr("SuspenseList");
        case ye:
        case pt:
        case Fe:
          return Hu(e.type);
        case ze:
          return Hu(e.type.render);
        case J:
          return il(e.type);
        default:
          return "";
      }
    }
    function xi(e) {
      try {
        var t = "", a = e;
        do
          t += Wf(a), a = a.return;
        while (a);
        return t;
      } catch (i) {
        return `
Error generating stack: ` + i.message + `
` + i.stack;
      }
    }
    function Tt(e, t, a) {
      var i = e.displayName;
      if (i)
        return i;
      var u = t.displayName || t.name || "";
      return u !== "" ? a + "(" + u + ")" : a;
    }
    function ju(e) {
      return e.displayName || "Context";
    }
    function gt(e) {
      if (e == null)
        return null;
      if (typeof e.tag == "number" && S("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), typeof e == "function")
        return e.displayName || e.name || null;
      if (typeof e == "string")
        return e;
      switch (e) {
        case Zi:
          return "Fragment";
        case Dr:
          return "Portal";
        case Ji:
          return "Profiler";
        case Ci:
          return "StrictMode";
        case Mu:
          return "Suspense";
        case mn:
          return "SuspenseList";
      }
      if (typeof e == "object")
        switch (e.$$typeof) {
          case tl:
            var t = e;
            return ju(t) + ".Consumer";
          case el:
            var a = e;
            return ju(a._context) + ".Provider";
          case Ti:
            return Tt(e, e.render, "ForwardRef");
          case qr:
            var i = e.displayName || null;
            return i !== null ? i : gt(e.type) || "Memo";
          case Un: {
            var u = e, s = u._payload, f = u._init;
            try {
              return gt(f(s));
            } catch {
              return null;
            }
          }
        }
      return null;
    }
    function jo(e, t, a) {
      var i = t.displayName || t.name || "";
      return e.displayName || (i !== "" ? a + "(" + i + ")" : a);
    }
    function Qa(e) {
      return e.displayName || "Context";
    }
    function Be(e) {
      var t = e.tag, a = e.type;
      switch (t) {
        case jt:
          return "Cache";
        case bn:
          var i = a;
          return Qa(i) + ".Consumer";
        case Yt:
          var u = a;
          return Qa(u._context) + ".Provider";
        case Oe:
          return "DehydratedFragment";
        case ze:
          return jo(a, a.render, "ForwardRef");
        case Je:
          return "Fragment";
        case te:
          return a;
        case se:
          return "Portal";
        case ee:
          return "Root";
        case Ue:
          return "Text";
        case Pt:
          return gt(a);
        case rt:
          return a === Ci ? "StrictMode" : "Mode";
        case Le:
          return "Offscreen";
        case We:
          return "Profiler";
        case Ge:
          return "Scope";
        case Te:
          return "Suspense";
        case De:
          return "SuspenseList";
        case Ot:
          return "TracingMarker";
        case J:
        case ye:
        case Ae:
        case pt:
        case et:
        case Fe:
          if (typeof a == "function")
            return a.displayName || a.name || null;
          if (typeof a == "string")
            return a;
          break;
      }
      return null;
    }
    var Vu = U.ReactDebugCurrentFrame, Bn = null, Wa = !1;
    function fr() {
      {
        if (Bn === null)
          return null;
        var e = Bn._debugOwner;
        if (e !== null && typeof e < "u")
          return Be(e);
      }
      return null;
    }
    function Ga() {
      return Bn === null ? "" : xi(Bn);
    }
    function Qt() {
      Vu.getCurrentStack = null, Bn = null, Wa = !1;
    }
    function Mt(e) {
      Vu.getCurrentStack = e === null ? null : Ga, Bn = e, Wa = !1;
    }
    function ll() {
      return Bn;
    }
    function kn(e) {
      Wa = e;
    }
    function dr(e) {
      return "" + e;
    }
    function fa(e) {
      switch (typeof e) {
        case "boolean":
        case "number":
        case "string":
        case "undefined":
          return e;
        case "object":
          return Dn(e), e;
        default:
          return "";
      }
    }
    var Il = {
      button: !0,
      checkbox: !0,
      image: !0,
      hidden: !0,
      radio: !0,
      reset: !0,
      submit: !0
    };
    function Vo(e, t) {
      Il[t.type] || t.onChange || t.onInput || t.readOnly || t.disabled || t.value == null || S("You provided a `value` prop to a form field without an `onChange` handler. This will render a read-only field. If the field should be mutable use `defaultValue`. Otherwise, set either `onChange` or `readOnly`."), t.onChange || t.readOnly || t.disabled || t.checked == null || S("You provided a `checked` prop to a form field without an `onChange` handler. This will render a read-only field. If the field should be mutable use `defaultChecked`. Otherwise, set either `onChange` or `readOnly`.");
    }
    function Po(e) {
      var t = e.type, a = e.nodeName;
      return a && a.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
    }
    function ul(e) {
      return e._valueTracker;
    }
    function Ql(e) {
      e._valueTracker = null;
    }
    function Gf(e) {
      var t = "";
      return e && (Po(e) ? t = e.checked ? "true" : "false" : t = e.value), t;
    }
    function da(e) {
      var t = Po(e) ? "checked" : "value", a = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
      Dn(e[t]);
      var i = "" + e[t];
      if (!(e.hasOwnProperty(t) || typeof a > "u" || typeof a.get != "function" || typeof a.set != "function")) {
        var u = a.get, s = a.set;
        Object.defineProperty(e, t, {
          configurable: !0,
          get: function() {
            return u.call(this);
          },
          set: function(p) {
            Dn(p), i = "" + p, s.call(this, p);
          }
        }), Object.defineProperty(e, t, {
          enumerable: a.enumerable
        });
        var f = {
          getValue: function() {
            return i;
          },
          setValue: function(p) {
            Dn(p), i = "" + p;
          },
          stopTracking: function() {
            Ql(e), delete e[t];
          }
        };
        return f;
      }
    }
    function za(e) {
      ul(e) || (e._valueTracker = da(e));
    }
    function qa(e) {
      if (!e)
        return !1;
      var t = ul(e);
      if (!t)
        return !0;
      var a = t.getValue(), i = Gf(e);
      return i !== a ? (t.setValue(i), !0) : !1;
    }
    function pa(e) {
      if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u")
        return null;
      try {
        return e.activeElement || e.body;
      } catch {
        return e.body;
      }
    }
    var Pu = !1, Bu = !1, ol = !1, Wl = !1;
    function $u(e) {
      var t = e.type === "checkbox" || e.type === "radio";
      return t ? e.checked != null : e.value != null;
    }
    function Yu(e, t) {
      var a = e, i = t.checked, u = lt({}, t, {
        defaultChecked: void 0,
        defaultValue: void 0,
        value: void 0,
        checked: i ?? a._wrapperState.initialChecked
      });
      return u;
    }
    function Ua(e, t) {
      Vo("input", t), t.checked !== void 0 && t.defaultChecked !== void 0 && !Bu && (S("%s contains an input of type %s with both checked and defaultChecked props. Input elements must be either controlled or uncontrolled (specify either the checked prop, or the defaultChecked prop, but not both). Decide between using a controlled or uncontrolled input element and remove one of these props. More info: https://reactjs.org/link/controlled-components", fr() || "A component", t.type), Bu = !0), t.value !== void 0 && t.defaultValue !== void 0 && !Pu && (S("%s contains an input of type %s with both value and defaultValue props. Input elements must be either controlled or uncontrolled (specify either the value prop, or the defaultValue prop, but not both). Decide between using a controlled or uncontrolled input element and remove one of these props. More info: https://reactjs.org/link/controlled-components", fr() || "A component", t.type), Pu = !0);
      var a = e, i = t.defaultValue == null ? "" : t.defaultValue;
      a._wrapperState = {
        initialChecked: t.checked != null ? t.checked : t.defaultChecked,
        initialValue: fa(t.value != null ? t.value : i),
        controlled: $u(t)
      };
    }
    function h(e, t) {
      var a = e, i = t.checked;
      i != null && Gr(a, "checked", i, !1);
    }
    function C(e, t) {
      var a = e;
      {
        var i = $u(t);
        !a._wrapperState.controlled && i && !Wl && (S("A component is changing an uncontrolled input to be controlled. This is likely caused by the value changing from undefined to a defined value, which should not happen. Decide between using a controlled or uncontrolled input element for the lifetime of the component. More info: https://reactjs.org/link/controlled-components"), Wl = !0), a._wrapperState.controlled && !i && !ol && (S("A component is changing a controlled input to be uncontrolled. This is likely caused by the value changing from a defined to undefined, which should not happen. Decide between using a controlled or uncontrolled input element for the lifetime of the component. More info: https://reactjs.org/link/controlled-components"), ol = !0);
      }
      h(e, t);
      var u = fa(t.value), s = t.type;
      if (u != null)
        s === "number" ? (u === 0 && a.value === "" || // We explicitly want to coerce to number here if possible.
        // eslint-disable-next-line
        a.value != u) && (a.value = dr(u)) : a.value !== dr(u) && (a.value = dr(u));
      else if (s === "submit" || s === "reset") {
        a.removeAttribute("value");
        return;
      }
      t.hasOwnProperty("value") ? be(a, t.type, u) : t.hasOwnProperty("defaultValue") && be(a, t.type, fa(t.defaultValue)), t.checked == null && t.defaultChecked != null && (a.defaultChecked = !!t.defaultChecked);
    }
    function N(e, t, a) {
      var i = e;
      if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
        var u = t.type, s = u === "submit" || u === "reset";
        if (s && (t.value === void 0 || t.value === null))
          return;
        var f = dr(i._wrapperState.initialValue);
        a || f !== i.value && (i.value = f), i.defaultValue = f;
      }
      var p = i.name;
      p !== "" && (i.name = ""), i.defaultChecked = !i.defaultChecked, i.defaultChecked = !!i._wrapperState.initialChecked, p !== "" && (i.name = p);
    }
    function A(e, t) {
      var a = e;
      C(a, t), q(a, t);
    }
    function q(e, t) {
      var a = t.name;
      if (t.type === "radio" && a != null) {
        for (var i = e; i.parentNode; )
          i = i.parentNode;
        Qr(a, "name");
        for (var u = i.querySelectorAll("input[name=" + JSON.stringify("" + a) + '][type="radio"]'), s = 0; s < u.length; s++) {
          var f = u[s];
          if (!(f === e || f.form !== e.form)) {
            var p = Oh(f);
            if (!p)
              throw new Error("ReactDOMInput: Mixing React and non-React radio inputs with the same `name` is not supported.");
            qa(f), C(f, p);
          }
        }
      }
    }
    function be(e, t, a) {
      // Focused number inputs synchronize on blur. See ChangeEventPlugin.js
      (t !== "number" || pa(e.ownerDocument) !== e) && (a == null ? e.defaultValue = dr(e._wrapperState.initialValue) : e.defaultValue !== dr(a) && (e.defaultValue = dr(a)));
    }
    var ne = !1, Ne = !1, nt = !1;
    function St(e, t) {
      t.value == null && (typeof t.children == "object" && t.children !== null ? j.Children.forEach(t.children, function(a) {
        a != null && (typeof a == "string" || typeof a == "number" || Ne || (Ne = !0, S("Cannot infer the option value of complex children. Pass a `value` prop or use a plain string as children to <option>.")));
      }) : t.dangerouslySetInnerHTML != null && (nt || (nt = !0, S("Pass a `value` prop if you set dangerouslyInnerHTML so React knows which value should be selected.")))), t.selected != null && !ne && (S("Use the `defaultValue` or `value` props on <select> instead of setting `selected` on <option>."), ne = !0);
    }
    function Bt(e, t) {
      t.value != null && e.setAttribute("value", dr(fa(t.value)));
    }
    var zt = Array.isArray;
    function Xe(e) {
      return zt(e);
    }
    var Ut;
    Ut = !1;
    function en() {
      var e = fr();
      return e ? `

Check the render method of \`` + e + "`." : "";
    }
    var sl = ["value", "defaultValue"];
    function Bo(e) {
      {
        Vo("select", e);
        for (var t = 0; t < sl.length; t++) {
          var a = sl[t];
          if (e[a] != null) {
            var i = Xe(e[a]);
            e.multiple && !i ? S("The `%s` prop supplied to <select> must be an array if `multiple` is true.%s", a, en()) : !e.multiple && i && S("The `%s` prop supplied to <select> must be a scalar value if `multiple` is false.%s", a, en());
          }
        }
      }
    }
    function bi(e, t, a, i) {
      var u = e.options;
      if (t) {
        for (var s = a, f = {}, p = 0; p < s.length; p++)
          f["$" + s[p]] = !0;
        for (var v = 0; v < u.length; v++) {
          var y = f.hasOwnProperty("$" + u[v].value);
          u[v].selected !== y && (u[v].selected = y), y && i && (u[v].defaultSelected = !0);
        }
      } else {
        for (var g = dr(fa(a)), x = null, R = 0; R < u.length; R++) {
          if (u[R].value === g) {
            u[R].selected = !0, i && (u[R].defaultSelected = !0);
            return;
          }
          x === null && !u[R].disabled && (x = u[R]);
        }
        x !== null && (x.selected = !0);
      }
    }
    function $o(e, t) {
      return lt({}, t, {
        value: void 0
      });
    }
    function Gl(e, t) {
      var a = e;
      Bo(t), a._wrapperState = {
        wasMultiple: !!t.multiple
      }, t.value !== void 0 && t.defaultValue !== void 0 && !Ut && (S("Select elements must be either controlled or uncontrolled (specify either the value prop, or the defaultValue prop, but not both). Decide between using a controlled or uncontrolled select element and remove one of these props. More info: https://reactjs.org/link/controlled-components"), Ut = !0);
    }
    function qf(e, t) {
      var a = e;
      a.multiple = !!t.multiple;
      var i = t.value;
      i != null ? bi(a, !!t.multiple, i, !1) : t.defaultValue != null && bi(a, !!t.multiple, t.defaultValue, !0);
    }
    function uc(e, t) {
      var a = e, i = a._wrapperState.wasMultiple;
      a._wrapperState.wasMultiple = !!t.multiple;
      var u = t.value;
      u != null ? bi(a, !!t.multiple, u, !1) : i !== !!t.multiple && (t.defaultValue != null ? bi(a, !!t.multiple, t.defaultValue, !0) : bi(a, !!t.multiple, t.multiple ? [] : "", !1));
    }
    function Xf(e, t) {
      var a = e, i = t.value;
      i != null && bi(a, !!t.multiple, i, !1);
    }
    var Jp = !1;
    function Kf(e, t) {
      var a = e;
      if (t.dangerouslySetInnerHTML != null)
        throw new Error("`dangerouslySetInnerHTML` does not make sense on <textarea>.");
      var i = lt({}, t, {
        value: void 0,
        defaultValue: void 0,
        children: dr(a._wrapperState.initialValue)
      });
      return i;
    }
    function Zf(e, t) {
      var a = e;
      Vo("textarea", t), t.value !== void 0 && t.defaultValue !== void 0 && !Jp && (S("%s contains a textarea with both value and defaultValue props. Textarea elements must be either controlled or uncontrolled (specify either the value prop, or the defaultValue prop, but not both). Decide between using a controlled or uncontrolled textarea and remove one of these props. More info: https://reactjs.org/link/controlled-components", fr() || "A component"), Jp = !0);
      var i = t.value;
      if (i == null) {
        var u = t.children, s = t.defaultValue;
        if (u != null) {
          S("Use the `defaultValue` or `value` props instead of setting children on <textarea>.");
          {
            if (s != null)
              throw new Error("If you supply `defaultValue` on a <textarea>, do not pass children.");
            if (Xe(u)) {
              if (u.length > 1)
                throw new Error("<textarea> can only have at most one child.");
              u = u[0];
            }
            s = u;
          }
        }
        s == null && (s = ""), i = s;
      }
      a._wrapperState = {
        initialValue: fa(i)
      };
    }
    function ev(e, t) {
      var a = e, i = fa(t.value), u = fa(t.defaultValue);
      if (i != null) {
        var s = dr(i);
        s !== a.value && (a.value = s), t.defaultValue == null && a.defaultValue !== s && (a.defaultValue = s);
      }
      u != null && (a.defaultValue = dr(u));
    }
    function tv(e, t) {
      var a = e, i = a.textContent;
      i === a._wrapperState.initialValue && i !== "" && i !== null && (a.value = i);
    }
    function Qm(e, t) {
      ev(e, t);
    }
    var _i = "http://www.w3.org/1999/xhtml", Jf = "http://www.w3.org/1998/Math/MathML", ed = "http://www.w3.org/2000/svg";
    function td(e) {
      switch (e) {
        case "svg":
          return ed;
        case "math":
          return Jf;
        default:
          return _i;
      }
    }
    function nd(e, t) {
      return e == null || e === _i ? td(t) : e === ed && t === "foreignObject" ? _i : e;
    }
    var nv = function(e) {
      return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, a, i, u) {
        MSApp.execUnsafeLocalFunction(function() {
          return e(t, a, i, u);
        });
      } : e;
    }, oc, rv = nv(function(e, t) {
      if (e.namespaceURI === ed && !("innerHTML" in e)) {
        oc = oc || document.createElement("div"), oc.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>";
        for (var a = oc.firstChild; e.firstChild; )
          e.removeChild(e.firstChild);
        for (; a.firstChild; )
          e.appendChild(a.firstChild);
        return;
      }
      e.innerHTML = t;
    }), Or = 1, Di = 3, yn = 8, ki = 9, rd = 11, Iu = function(e, t) {
      if (t) {
        var a = e.firstChild;
        if (a && a === e.lastChild && a.nodeType === Di) {
          a.nodeValue = t;
          return;
        }
      }
      e.textContent = t;
    }, Yo = {
      animation: ["animationDelay", "animationDirection", "animationDuration", "animationFillMode", "animationIterationCount", "animationName", "animationPlayState", "animationTimingFunction"],
      background: ["backgroundAttachment", "backgroundClip", "backgroundColor", "backgroundImage", "backgroundOrigin", "backgroundPositionX", "backgroundPositionY", "backgroundRepeat", "backgroundSize"],
      backgroundPosition: ["backgroundPositionX", "backgroundPositionY"],
      border: ["borderBottomColor", "borderBottomStyle", "borderBottomWidth", "borderImageOutset", "borderImageRepeat", "borderImageSlice", "borderImageSource", "borderImageWidth", "borderLeftColor", "borderLeftStyle", "borderLeftWidth", "borderRightColor", "borderRightStyle", "borderRightWidth", "borderTopColor", "borderTopStyle", "borderTopWidth"],
      borderBlockEnd: ["borderBlockEndColor", "borderBlockEndStyle", "borderBlockEndWidth"],
      borderBlockStart: ["borderBlockStartColor", "borderBlockStartStyle", "borderBlockStartWidth"],
      borderBottom: ["borderBottomColor", "borderBottomStyle", "borderBottomWidth"],
      borderColor: ["borderBottomColor", "borderLeftColor", "borderRightColor", "borderTopColor"],
      borderImage: ["borderImageOutset", "borderImageRepeat", "borderImageSlice", "borderImageSource", "borderImageWidth"],
      borderInlineEnd: ["borderInlineEndColor", "borderInlineEndStyle", "borderInlineEndWidth"],
      borderInlineStart: ["borderInlineStartColor", "borderInlineStartStyle", "borderInlineStartWidth"],
      borderLeft: ["borderLeftColor", "borderLeftStyle", "borderLeftWidth"],
      borderRadius: ["borderBottomLeftRadius", "borderBottomRightRadius", "borderTopLeftRadius", "borderTopRightRadius"],
      borderRight: ["borderRightColor", "borderRightStyle", "borderRightWidth"],
      borderStyle: ["borderBottomStyle", "borderLeftStyle", "borderRightStyle", "borderTopStyle"],
      borderTop: ["borderTopColor", "borderTopStyle", "borderTopWidth"],
      borderWidth: ["borderBottomWidth", "borderLeftWidth", "borderRightWidth", "borderTopWidth"],
      columnRule: ["columnRuleColor", "columnRuleStyle", "columnRuleWidth"],
      columns: ["columnCount", "columnWidth"],
      flex: ["flexBasis", "flexGrow", "flexShrink"],
      flexFlow: ["flexDirection", "flexWrap"],
      font: ["fontFamily", "fontFeatureSettings", "fontKerning", "fontLanguageOverride", "fontSize", "fontSizeAdjust", "fontStretch", "fontStyle", "fontVariant", "fontVariantAlternates", "fontVariantCaps", "fontVariantEastAsian", "fontVariantLigatures", "fontVariantNumeric", "fontVariantPosition", "fontWeight", "lineHeight"],
      fontVariant: ["fontVariantAlternates", "fontVariantCaps", "fontVariantEastAsian", "fontVariantLigatures", "fontVariantNumeric", "fontVariantPosition"],
      gap: ["columnGap", "rowGap"],
      grid: ["gridAutoColumns", "gridAutoFlow", "gridAutoRows", "gridTemplateAreas", "gridTemplateColumns", "gridTemplateRows"],
      gridArea: ["gridColumnEnd", "gridColumnStart", "gridRowEnd", "gridRowStart"],
      gridColumn: ["gridColumnEnd", "gridColumnStart"],
      gridColumnGap: ["columnGap"],
      gridGap: ["columnGap", "rowGap"],
      gridRow: ["gridRowEnd", "gridRowStart"],
      gridRowGap: ["rowGap"],
      gridTemplate: ["gridTemplateAreas", "gridTemplateColumns", "gridTemplateRows"],
      listStyle: ["listStyleImage", "listStylePosition", "listStyleType"],
      margin: ["marginBottom", "marginLeft", "marginRight", "marginTop"],
      marker: ["markerEnd", "markerMid", "markerStart"],
      mask: ["maskClip", "maskComposite", "maskImage", "maskMode", "maskOrigin", "maskPositionX", "maskPositionY", "maskRepeat", "maskSize"],
      maskPosition: ["maskPositionX", "maskPositionY"],
      outline: ["outlineColor", "outlineStyle", "outlineWidth"],
      overflow: ["overflowX", "overflowY"],
      padding: ["paddingBottom", "paddingLeft", "paddingRight", "paddingTop"],
      placeContent: ["alignContent", "justifyContent"],
      placeItems: ["alignItems", "justifyItems"],
      placeSelf: ["alignSelf", "justifySelf"],
      textDecoration: ["textDecorationColor", "textDecorationLine", "textDecorationStyle"],
      textEmphasis: ["textEmphasisColor", "textEmphasisStyle"],
      transition: ["transitionDelay", "transitionDuration", "transitionProperty", "transitionTimingFunction"],
      wordWrap: ["overflowWrap"]
    }, Io = {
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
      // SVG-related properties
      fillOpacity: !0,
      floodOpacity: !0,
      stopOpacity: !0,
      strokeDasharray: !0,
      strokeDashoffset: !0,
      strokeMiterlimit: !0,
      strokeOpacity: !0,
      strokeWidth: !0
    };
    function av(e, t) {
      return e + t.charAt(0).toUpperCase() + t.substring(1);
    }
    var iv = ["Webkit", "ms", "Moz", "O"];
    Object.keys(Io).forEach(function(e) {
      iv.forEach(function(t) {
        Io[av(t, e)] = Io[e];
      });
    });
    function sc(e, t, a) {
      var i = t == null || typeof t == "boolean" || t === "";
      return i ? "" : !a && typeof t == "number" && t !== 0 && !(Io.hasOwnProperty(e) && Io[e]) ? t + "px" : (Ki(t, e), ("" + t).trim());
    }
    var lv = /([A-Z])/g, uv = /^ms-/;
    function Qu(e) {
      return e.replace(lv, "-$1").toLowerCase().replace(uv, "-ms-");
    }
    var ov = function() {
    };
    {
      var Wm = /^(?:webkit|moz|o)[A-Z]/, Gm = /^-ms-/, sv = /-(.)/g, ad = /;\s*$/, Xa = {}, ql = {}, cv = !1, Qo = !1, qm = function(e) {
        return e.replace(sv, function(t, a) {
          return a.toUpperCase();
        });
      }, fv = function(e) {
        Xa.hasOwnProperty(e) && Xa[e] || (Xa[e] = !0, S(
          "Unsupported style property %s. Did you mean %s?",
          e,
          // As Andi Smith suggests
          // (http://www.andismith.com/blog/2012/02/modernizr-prefixed/), an `-ms` prefix
          // is converted to lowercase `ms`.
          qm(e.replace(Gm, "ms-"))
        ));
      }, id = function(e) {
        Xa.hasOwnProperty(e) && Xa[e] || (Xa[e] = !0, S("Unsupported vendor-prefixed style property %s. Did you mean %s?", e, e.charAt(0).toUpperCase() + e.slice(1)));
      }, ld = function(e, t) {
        ql.hasOwnProperty(t) && ql[t] || (ql[t] = !0, S(`Style property values shouldn't contain a semicolon. Try "%s: %s" instead.`, e, t.replace(ad, "")));
      }, dv = function(e, t) {
        cv || (cv = !0, S("`NaN` is an invalid value for the `%s` css style property.", e));
      }, pv = function(e, t) {
        Qo || (Qo = !0, S("`Infinity` is an invalid value for the `%s` css style property.", e));
      };
      ov = function(e, t) {
        e.indexOf("-") > -1 ? fv(e) : Wm.test(e) ? id(e) : ad.test(t) && ld(e, t), typeof t == "number" && (isNaN(t) ? dv(e, t) : isFinite(t) || pv(e, t));
      };
    }
    var vv = ov;
    function Xm(e) {
      {
        var t = "", a = "";
        for (var i in e)
          if (e.hasOwnProperty(i)) {
            var u = e[i];
            if (u != null) {
              var s = i.indexOf("--") === 0;
              t += a + (s ? i : Qu(i)) + ":", t += sc(i, u, s), a = ";";
            }
          }
        return t || null;
      }
    }
    function hv(e, t) {
      var a = e.style;
      for (var i in t)
        if (t.hasOwnProperty(i)) {
          var u = i.indexOf("--") === 0;
          u || vv(i, t[i]);
          var s = sc(i, t[i], u);
          i === "float" && (i = "cssFloat"), u ? a.setProperty(i, s) : a[i] = s;
        }
    }
    function Km(e) {
      return e == null || typeof e == "boolean" || e === "";
    }
    function mv(e) {
      var t = {};
      for (var a in e)
        for (var i = Yo[a] || [a], u = 0; u < i.length; u++)
          t[i[u]] = a;
      return t;
    }
    function Zm(e, t) {
      {
        if (!t)
          return;
        var a = mv(e), i = mv(t), u = {};
        for (var s in a) {
          var f = a[s], p = i[s];
          if (p && f !== p) {
            var v = f + "," + p;
            if (u[v])
              continue;
            u[v] = !0, S("%s a style property during rerender (%s) when a conflicting property is set (%s) can lead to styling bugs. To avoid this, don't mix shorthand and non-shorthand properties for the same value; instead, replace the shorthand with separate values.", Km(e[f]) ? "Removing" : "Updating", f, p);
          }
        }
      }
    }
    var Aa = {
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
      wbr: !0
      // NOTE: menuitem's close tag should be omitted, but that causes problems.
    }, Wo = lt({
      menuitem: !0
    }, Aa), yv = "__html";
    function cc(e, t) {
      if (t) {
        if (Wo[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
          throw new Error(e + " is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");
        if (t.dangerouslySetInnerHTML != null) {
          if (t.children != null)
            throw new Error("Can only set one of `children` or `props.dangerouslySetInnerHTML`.");
          if (typeof t.dangerouslySetInnerHTML != "object" || !(yv in t.dangerouslySetInnerHTML))
            throw new Error("`props.dangerouslySetInnerHTML` must be in the form `{__html: ...}`. Please visit https://reactjs.org/link/dangerously-set-inner-html for more information.");
        }
        if (!t.suppressContentEditableWarning && t.contentEditable && t.children != null && S("A component is `contentEditable` and contains `children` managed by React. It is now your responsibility to guarantee that none of those nodes are unexpectedly modified or duplicated. This is probably not intentional."), t.style != null && typeof t.style != "object")
          throw new Error("The `style` prop expects a mapping from style properties to values, not a string. For example, style={{marginRight: spacing + 'em'}} when using JSX.");
      }
    }
    function cl(e, t) {
      if (e.indexOf("-") === -1)
        return typeof t.is == "string";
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
    var Go = {
      // HTML
      accept: "accept",
      acceptcharset: "acceptCharset",
      "accept-charset": "acceptCharset",
      accesskey: "accessKey",
      action: "action",
      allowfullscreen: "allowFullScreen",
      alt: "alt",
      as: "as",
      async: "async",
      autocapitalize: "autoCapitalize",
      autocomplete: "autoComplete",
      autocorrect: "autoCorrect",
      autofocus: "autoFocus",
      autoplay: "autoPlay",
      autosave: "autoSave",
      capture: "capture",
      cellpadding: "cellPadding",
      cellspacing: "cellSpacing",
      challenge: "challenge",
      charset: "charSet",
      checked: "checked",
      children: "children",
      cite: "cite",
      class: "className",
      classid: "classID",
      classname: "className",
      cols: "cols",
      colspan: "colSpan",
      content: "content",
      contenteditable: "contentEditable",
      contextmenu: "contextMenu",
      controls: "controls",
      controlslist: "controlsList",
      coords: "coords",
      crossorigin: "crossOrigin",
      dangerouslysetinnerhtml: "dangerouslySetInnerHTML",
      data: "data",
      datetime: "dateTime",
      default: "default",
      defaultchecked: "defaultChecked",
      defaultvalue: "defaultValue",
      defer: "defer",
      dir: "dir",
      disabled: "disabled",
      disablepictureinpicture: "disablePictureInPicture",
      disableremoteplayback: "disableRemotePlayback",
      download: "download",
      draggable: "draggable",
      enctype: "encType",
      enterkeyhint: "enterKeyHint",
      for: "htmlFor",
      form: "form",
      formmethod: "formMethod",
      formaction: "formAction",
      formenctype: "formEncType",
      formnovalidate: "formNoValidate",
      formtarget: "formTarget",
      frameborder: "frameBorder",
      headers: "headers",
      height: "height",
      hidden: "hidden",
      high: "high",
      href: "href",
      hreflang: "hrefLang",
      htmlfor: "htmlFor",
      httpequiv: "httpEquiv",
      "http-equiv": "httpEquiv",
      icon: "icon",
      id: "id",
      imagesizes: "imageSizes",
      imagesrcset: "imageSrcSet",
      innerhtml: "innerHTML",
      inputmode: "inputMode",
      integrity: "integrity",
      is: "is",
      itemid: "itemID",
      itemprop: "itemProp",
      itemref: "itemRef",
      itemscope: "itemScope",
      itemtype: "itemType",
      keyparams: "keyParams",
      keytype: "keyType",
      kind: "kind",
      label: "label",
      lang: "lang",
      list: "list",
      loop: "loop",
      low: "low",
      manifest: "manifest",
      marginwidth: "marginWidth",
      marginheight: "marginHeight",
      max: "max",
      maxlength: "maxLength",
      media: "media",
      mediagroup: "mediaGroup",
      method: "method",
      min: "min",
      minlength: "minLength",
      multiple: "multiple",
      muted: "muted",
      name: "name",
      nomodule: "noModule",
      nonce: "nonce",
      novalidate: "noValidate",
      open: "open",
      optimum: "optimum",
      pattern: "pattern",
      placeholder: "placeholder",
      playsinline: "playsInline",
      poster: "poster",
      preload: "preload",
      profile: "profile",
      radiogroup: "radioGroup",
      readonly: "readOnly",
      referrerpolicy: "referrerPolicy",
      rel: "rel",
      required: "required",
      reversed: "reversed",
      role: "role",
      rows: "rows",
      rowspan: "rowSpan",
      sandbox: "sandbox",
      scope: "scope",
      scoped: "scoped",
      scrolling: "scrolling",
      seamless: "seamless",
      selected: "selected",
      shape: "shape",
      size: "size",
      sizes: "sizes",
      span: "span",
      spellcheck: "spellCheck",
      src: "src",
      srcdoc: "srcDoc",
      srclang: "srcLang",
      srcset: "srcSet",
      start: "start",
      step: "step",
      style: "style",
      summary: "summary",
      tabindex: "tabIndex",
      target: "target",
      title: "title",
      type: "type",
      usemap: "useMap",
      value: "value",
      width: "width",
      wmode: "wmode",
      wrap: "wrap",
      // SVG
      about: "about",
      accentheight: "accentHeight",
      "accent-height": "accentHeight",
      accumulate: "accumulate",
      additive: "additive",
      alignmentbaseline: "alignmentBaseline",
      "alignment-baseline": "alignmentBaseline",
      allowreorder: "allowReorder",
      alphabetic: "alphabetic",
      amplitude: "amplitude",
      arabicform: "arabicForm",
      "arabic-form": "arabicForm",
      ascent: "ascent",
      attributename: "attributeName",
      attributetype: "attributeType",
      autoreverse: "autoReverse",
      azimuth: "azimuth",
      basefrequency: "baseFrequency",
      baselineshift: "baselineShift",
      "baseline-shift": "baselineShift",
      baseprofile: "baseProfile",
      bbox: "bbox",
      begin: "begin",
      bias: "bias",
      by: "by",
      calcmode: "calcMode",
      capheight: "capHeight",
      "cap-height": "capHeight",
      clip: "clip",
      clippath: "clipPath",
      "clip-path": "clipPath",
      clippathunits: "clipPathUnits",
      cliprule: "clipRule",
      "clip-rule": "clipRule",
      color: "color",
      colorinterpolation: "colorInterpolation",
      "color-interpolation": "colorInterpolation",
      colorinterpolationfilters: "colorInterpolationFilters",
      "color-interpolation-filters": "colorInterpolationFilters",
      colorprofile: "colorProfile",
      "color-profile": "colorProfile",
      colorrendering: "colorRendering",
      "color-rendering": "colorRendering",
      contentscripttype: "contentScriptType",
      contentstyletype: "contentStyleType",
      cursor: "cursor",
      cx: "cx",
      cy: "cy",
      d: "d",
      datatype: "datatype",
      decelerate: "decelerate",
      descent: "descent",
      diffuseconstant: "diffuseConstant",
      direction: "direction",
      display: "display",
      divisor: "divisor",
      dominantbaseline: "dominantBaseline",
      "dominant-baseline": "dominantBaseline",
      dur: "dur",
      dx: "dx",
      dy: "dy",
      edgemode: "edgeMode",
      elevation: "elevation",
      enablebackground: "enableBackground",
      "enable-background": "enableBackground",
      end: "end",
      exponent: "exponent",
      externalresourcesrequired: "externalResourcesRequired",
      fill: "fill",
      fillopacity: "fillOpacity",
      "fill-opacity": "fillOpacity",
      fillrule: "fillRule",
      "fill-rule": "fillRule",
      filter: "filter",
      filterres: "filterRes",
      filterunits: "filterUnits",
      floodopacity: "floodOpacity",
      "flood-opacity": "floodOpacity",
      floodcolor: "floodColor",
      "flood-color": "floodColor",
      focusable: "focusable",
      fontfamily: "fontFamily",
      "font-family": "fontFamily",
      fontsize: "fontSize",
      "font-size": "fontSize",
      fontsizeadjust: "fontSizeAdjust",
      "font-size-adjust": "fontSizeAdjust",
      fontstretch: "fontStretch",
      "font-stretch": "fontStretch",
      fontstyle: "fontStyle",
      "font-style": "fontStyle",
      fontvariant: "fontVariant",
      "font-variant": "fontVariant",
      fontweight: "fontWeight",
      "font-weight": "fontWeight",
      format: "format",
      from: "from",
      fx: "fx",
      fy: "fy",
      g1: "g1",
      g2: "g2",
      glyphname: "glyphName",
      "glyph-name": "glyphName",
      glyphorientationhorizontal: "glyphOrientationHorizontal",
      "glyph-orientation-horizontal": "glyphOrientationHorizontal",
      glyphorientationvertical: "glyphOrientationVertical",
      "glyph-orientation-vertical": "glyphOrientationVertical",
      glyphref: "glyphRef",
      gradienttransform: "gradientTransform",
      gradientunits: "gradientUnits",
      hanging: "hanging",
      horizadvx: "horizAdvX",
      "horiz-adv-x": "horizAdvX",
      horizoriginx: "horizOriginX",
      "horiz-origin-x": "horizOriginX",
      ideographic: "ideographic",
      imagerendering: "imageRendering",
      "image-rendering": "imageRendering",
      in2: "in2",
      in: "in",
      inlist: "inlist",
      intercept: "intercept",
      k1: "k1",
      k2: "k2",
      k3: "k3",
      k4: "k4",
      k: "k",
      kernelmatrix: "kernelMatrix",
      kernelunitlength: "kernelUnitLength",
      kerning: "kerning",
      keypoints: "keyPoints",
      keysplines: "keySplines",
      keytimes: "keyTimes",
      lengthadjust: "lengthAdjust",
      letterspacing: "letterSpacing",
      "letter-spacing": "letterSpacing",
      lightingcolor: "lightingColor",
      "lighting-color": "lightingColor",
      limitingconeangle: "limitingConeAngle",
      local: "local",
      markerend: "markerEnd",
      "marker-end": "markerEnd",
      markerheight: "markerHeight",
      markermid: "markerMid",
      "marker-mid": "markerMid",
      markerstart: "markerStart",
      "marker-start": "markerStart",
      markerunits: "markerUnits",
      markerwidth: "markerWidth",
      mask: "mask",
      maskcontentunits: "maskContentUnits",
      maskunits: "maskUnits",
      mathematical: "mathematical",
      mode: "mode",
      numoctaves: "numOctaves",
      offset: "offset",
      opacity: "opacity",
      operator: "operator",
      order: "order",
      orient: "orient",
      orientation: "orientation",
      origin: "origin",
      overflow: "overflow",
      overlineposition: "overlinePosition",
      "overline-position": "overlinePosition",
      overlinethickness: "overlineThickness",
      "overline-thickness": "overlineThickness",
      paintorder: "paintOrder",
      "paint-order": "paintOrder",
      panose1: "panose1",
      "panose-1": "panose1",
      pathlength: "pathLength",
      patterncontentunits: "patternContentUnits",
      patterntransform: "patternTransform",
      patternunits: "patternUnits",
      pointerevents: "pointerEvents",
      "pointer-events": "pointerEvents",
      points: "points",
      pointsatx: "pointsAtX",
      pointsaty: "pointsAtY",
      pointsatz: "pointsAtZ",
      prefix: "prefix",
      preservealpha: "preserveAlpha",
      preserveaspectratio: "preserveAspectRatio",
      primitiveunits: "primitiveUnits",
      property: "property",
      r: "r",
      radius: "radius",
      refx: "refX",
      refy: "refY",
      renderingintent: "renderingIntent",
      "rendering-intent": "renderingIntent",
      repeatcount: "repeatCount",
      repeatdur: "repeatDur",
      requiredextensions: "requiredExtensions",
      requiredfeatures: "requiredFeatures",
      resource: "resource",
      restart: "restart",
      result: "result",
      results: "results",
      rotate: "rotate",
      rx: "rx",
      ry: "ry",
      scale: "scale",
      security: "security",
      seed: "seed",
      shaperendering: "shapeRendering",
      "shape-rendering": "shapeRendering",
      slope: "slope",
      spacing: "spacing",
      specularconstant: "specularConstant",
      specularexponent: "specularExponent",
      speed: "speed",
      spreadmethod: "spreadMethod",
      startoffset: "startOffset",
      stddeviation: "stdDeviation",
      stemh: "stemh",
      stemv: "stemv",
      stitchtiles: "stitchTiles",
      stopcolor: "stopColor",
      "stop-color": "stopColor",
      stopopacity: "stopOpacity",
      "stop-opacity": "stopOpacity",
      strikethroughposition: "strikethroughPosition",
      "strikethrough-position": "strikethroughPosition",
      strikethroughthickness: "strikethroughThickness",
      "strikethrough-thickness": "strikethroughThickness",
      string: "string",
      stroke: "stroke",
      strokedasharray: "strokeDasharray",
      "stroke-dasharray": "strokeDasharray",
      strokedashoffset: "strokeDashoffset",
      "stroke-dashoffset": "strokeDashoffset",
      strokelinecap: "strokeLinecap",
      "stroke-linecap": "strokeLinecap",
      strokelinejoin: "strokeLinejoin",
      "stroke-linejoin": "strokeLinejoin",
      strokemiterlimit: "strokeMiterlimit",
      "stroke-miterlimit": "strokeMiterlimit",
      strokewidth: "strokeWidth",
      "stroke-width": "strokeWidth",
      strokeopacity: "strokeOpacity",
      "stroke-opacity": "strokeOpacity",
      suppresscontenteditablewarning: "suppressContentEditableWarning",
      suppresshydrationwarning: "suppressHydrationWarning",
      surfacescale: "surfaceScale",
      systemlanguage: "systemLanguage",
      tablevalues: "tableValues",
      targetx: "targetX",
      targety: "targetY",
      textanchor: "textAnchor",
      "text-anchor": "textAnchor",
      textdecoration: "textDecoration",
      "text-decoration": "textDecoration",
      textlength: "textLength",
      textrendering: "textRendering",
      "text-rendering": "textRendering",
      to: "to",
      transform: "transform",
      typeof: "typeof",
      u1: "u1",
      u2: "u2",
      underlineposition: "underlinePosition",
      "underline-position": "underlinePosition",
      underlinethickness: "underlineThickness",
      "underline-thickness": "underlineThickness",
      unicode: "unicode",
      unicodebidi: "unicodeBidi",
      "unicode-bidi": "unicodeBidi",
      unicoderange: "unicodeRange",
      "unicode-range": "unicodeRange",
      unitsperem: "unitsPerEm",
      "units-per-em": "unitsPerEm",
      unselectable: "unselectable",
      valphabetic: "vAlphabetic",
      "v-alphabetic": "vAlphabetic",
      values: "values",
      vectoreffect: "vectorEffect",
      "vector-effect": "vectorEffect",
      version: "version",
      vertadvy: "vertAdvY",
      "vert-adv-y": "vertAdvY",
      vertoriginx: "vertOriginX",
      "vert-origin-x": "vertOriginX",
      vertoriginy: "vertOriginY",
      "vert-origin-y": "vertOriginY",
      vhanging: "vHanging",
      "v-hanging": "vHanging",
      videographic: "vIdeographic",
      "v-ideographic": "vIdeographic",
      viewbox: "viewBox",
      viewtarget: "viewTarget",
      visibility: "visibility",
      vmathematical: "vMathematical",
      "v-mathematical": "vMathematical",
      vocab: "vocab",
      widths: "widths",
      wordspacing: "wordSpacing",
      "word-spacing": "wordSpacing",
      writingmode: "writingMode",
      "writing-mode": "writingMode",
      x1: "x1",
      x2: "x2",
      x: "x",
      xchannelselector: "xChannelSelector",
      xheight: "xHeight",
      "x-height": "xHeight",
      xlinkactuate: "xlinkActuate",
      "xlink:actuate": "xlinkActuate",
      xlinkarcrole: "xlinkArcrole",
      "xlink:arcrole": "xlinkArcrole",
      xlinkhref: "xlinkHref",
      "xlink:href": "xlinkHref",
      xlinkrole: "xlinkRole",
      "xlink:role": "xlinkRole",
      xlinkshow: "xlinkShow",
      "xlink:show": "xlinkShow",
      xlinktitle: "xlinkTitle",
      "xlink:title": "xlinkTitle",
      xlinktype: "xlinkType",
      "xlink:type": "xlinkType",
      xmlbase: "xmlBase",
      "xml:base": "xmlBase",
      xmllang: "xmlLang",
      "xml:lang": "xmlLang",
      xmlns: "xmlns",
      "xml:space": "xmlSpace",
      xmlnsxlink: "xmlnsXlink",
      "xmlns:xlink": "xmlnsXlink",
      xmlspace: "xmlSpace",
      y1: "y1",
      y2: "y2",
      y: "y",
      ychannelselector: "yChannelSelector",
      z: "z",
      zoomandpan: "zoomAndPan"
    }, fc = {
      "aria-current": 0,
      // state
      "aria-description": 0,
      "aria-details": 0,
      "aria-disabled": 0,
      // state
      "aria-hidden": 0,
      // state
      "aria-invalid": 0,
      // state
      "aria-keyshortcuts": 0,
      "aria-label": 0,
      "aria-roledescription": 0,
      // Widget Attributes
      "aria-autocomplete": 0,
      "aria-checked": 0,
      "aria-expanded": 0,
      "aria-haspopup": 0,
      "aria-level": 0,
      "aria-modal": 0,
      "aria-multiline": 0,
      "aria-multiselectable": 0,
      "aria-orientation": 0,
      "aria-placeholder": 0,
      "aria-pressed": 0,
      "aria-readonly": 0,
      "aria-required": 0,
      "aria-selected": 0,
      "aria-sort": 0,
      "aria-valuemax": 0,
      "aria-valuemin": 0,
      "aria-valuenow": 0,
      "aria-valuetext": 0,
      // Live Region Attributes
      "aria-atomic": 0,
      "aria-busy": 0,
      "aria-live": 0,
      "aria-relevant": 0,
      // Drag-and-Drop Attributes
      "aria-dropeffect": 0,
      "aria-grabbed": 0,
      // Relationship Attributes
      "aria-activedescendant": 0,
      "aria-colcount": 0,
      "aria-colindex": 0,
      "aria-colspan": 0,
      "aria-controls": 0,
      "aria-describedby": 0,
      "aria-errormessage": 0,
      "aria-flowto": 0,
      "aria-labelledby": 0,
      "aria-owns": 0,
      "aria-posinset": 0,
      "aria-rowcount": 0,
      "aria-rowindex": 0,
      "aria-rowspan": 0,
      "aria-setsize": 0
    }, Wu = {}, Jm = new RegExp("^(aria)-[" + K + "]*$"), Gu = new RegExp("^(aria)[A-Z][" + K + "]*$");
    function ud(e, t) {
      {
        if (oa.call(Wu, t) && Wu[t])
          return !0;
        if (Gu.test(t)) {
          var a = "aria-" + t.slice(4).toLowerCase(), i = fc.hasOwnProperty(a) ? a : null;
          if (i == null)
            return S("Invalid ARIA attribute `%s`. ARIA attributes follow the pattern aria-* and must be lowercase.", t), Wu[t] = !0, !0;
          if (t !== i)
            return S("Invalid ARIA attribute `%s`. Did you mean `%s`?", t, i), Wu[t] = !0, !0;
        }
        if (Jm.test(t)) {
          var u = t.toLowerCase(), s = fc.hasOwnProperty(u) ? u : null;
          if (s == null)
            return Wu[t] = !0, !1;
          if (t !== s)
            return S("Unknown ARIA attribute `%s`. Did you mean `%s`?", t, s), Wu[t] = !0, !0;
        }
      }
      return !0;
    }
    function qo(e, t) {
      {
        var a = [];
        for (var i in t) {
          var u = ud(e, i);
          u || a.push(i);
        }
        var s = a.map(function(f) {
          return "`" + f + "`";
        }).join(", ");
        a.length === 1 ? S("Invalid aria prop %s on <%s> tag. For details, see https://reactjs.org/link/invalid-aria-props", s, e) : a.length > 1 && S("Invalid aria props %s on <%s> tag. For details, see https://reactjs.org/link/invalid-aria-props", s, e);
      }
    }
    function od(e, t) {
      cl(e, t) || qo(e, t);
    }
    var sd = !1;
    function dc(e, t) {
      {
        if (e !== "input" && e !== "textarea" && e !== "select")
          return;
        t != null && t.value === null && !sd && (sd = !0, e === "select" && t.multiple ? S("`value` prop on `%s` should not be null. Consider using an empty array when `multiple` is set to `true` to clear the component or `undefined` for uncontrolled components.", e) : S("`value` prop on `%s` should not be null. Consider using an empty string to clear the component or `undefined` for uncontrolled components.", e));
      }
    }
    var Xl = function() {
    };
    {
      var $n = {}, cd = /^on./, pc = /^on[^A-Z]/, gv = new RegExp("^(aria)-[" + K + "]*$"), Sv = new RegExp("^(aria)[A-Z][" + K + "]*$");
      Xl = function(e, t, a, i) {
        if (oa.call($n, t) && $n[t])
          return !0;
        var u = t.toLowerCase();
        if (u === "onfocusin" || u === "onfocusout")
          return S("React uses onFocus and onBlur instead of onFocusIn and onFocusOut. All React events are normalized to bubble, so onFocusIn and onFocusOut are not needed/supported by React."), $n[t] = !0, !0;
        if (i != null) {
          var s = i.registrationNameDependencies, f = i.possibleRegistrationNames;
          if (s.hasOwnProperty(t))
            return !0;
          var p = f.hasOwnProperty(u) ? f[u] : null;
          if (p != null)
            return S("Invalid event handler property `%s`. Did you mean `%s`?", t, p), $n[t] = !0, !0;
          if (cd.test(t))
            return S("Unknown event handler property `%s`. It will be ignored.", t), $n[t] = !0, !0;
        } else if (cd.test(t))
          return pc.test(t) && S("Invalid event handler property `%s`. React events use the camelCase naming convention, for example `onClick`.", t), $n[t] = !0, !0;
        if (gv.test(t) || Sv.test(t))
          return !0;
        if (u === "innerhtml")
          return S("Directly setting property `innerHTML` is not permitted. For more information, lookup documentation on `dangerouslySetInnerHTML`."), $n[t] = !0, !0;
        if (u === "aria")
          return S("The `aria` attribute is reserved for future use in React. Pass individual `aria-` attributes instead."), $n[t] = !0, !0;
        if (u === "is" && a !== null && a !== void 0 && typeof a != "string")
          return S("Received a `%s` for a string attribute `is`. If this is expected, cast the value to a string.", typeof a), $n[t] = !0, !0;
        if (typeof a == "number" && isNaN(a))
          return S("Received NaN for the `%s` attribute. If this is expected, cast the value to a string.", t), $n[t] = !0, !0;
        var v = ln(t), y = v !== null && v.type === sr;
        if (Go.hasOwnProperty(u)) {
          var g = Go[u];
          if (g !== t)
            return S("Invalid DOM property `%s`. Did you mean `%s`?", t, g), $n[t] = !0, !0;
        } else if (!y && t !== u)
          return S("React does not recognize the `%s` prop on a DOM element. If you intentionally want it to appear in the DOM as a custom attribute, spell it as lowercase `%s` instead. If you accidentally passed it from a parent component, remove it from the DOM element.", t, u), $n[t] = !0, !0;
        return typeof a == "boolean" && Jt(t, a, v, !1) ? (a ? S('Received `%s` for a non-boolean attribute `%s`.\n\nIf you want to write it to the DOM, pass a string instead: %s="%s" or %s={value.toString()}.', a, t, t, a, t) : S('Received `%s` for a non-boolean attribute `%s`.\n\nIf you want to write it to the DOM, pass a string instead: %s="%s" or %s={value.toString()}.\n\nIf you used to conditionally omit it with %s={condition && value}, pass %s={condition ? value : undefined} instead.', a, t, t, a, t, t, t), $n[t] = !0, !0) : y ? !0 : Jt(t, a, v, !1) ? ($n[t] = !0, !1) : ((a === "false" || a === "true") && v !== null && v.type === Pn && (S("Received the string `%s` for the boolean attribute `%s`. %s Did you mean %s={%s}?", a, t, a === "false" ? "The browser will interpret it as a truthy value." : 'Although this works, it will not work as expected if you pass the string "false".', t, a), $n[t] = !0), !0);
      };
    }
    var Ev = function(e, t, a) {
      {
        var i = [];
        for (var u in t) {
          var s = Xl(e, u, t[u], a);
          s || i.push(u);
        }
        var f = i.map(function(p) {
          return "`" + p + "`";
        }).join(", ");
        i.length === 1 ? S("Invalid value for prop %s on <%s> tag. Either remove it from the element, or pass a string or number value to keep it in the DOM. For details, see https://reactjs.org/link/attribute-behavior ", f, e) : i.length > 1 && S("Invalid values for props %s on <%s> tag. Either remove them from the element, or pass a string or number value to keep them in the DOM. For details, see https://reactjs.org/link/attribute-behavior ", f, e);
      }
    };
    function Cv(e, t, a) {
      cl(e, t) || Ev(e, t, a);
    }
    var fd = 1, vc = 2, va = 4, dd = fd | vc | va, Kl = null;
    function ey(e) {
      Kl !== null && S("Expected currently replaying event to be null. This error is likely caused by a bug in React. Please file an issue."), Kl = e;
    }
    function ty() {
      Kl === null && S("Expected currently replaying event to not be null. This error is likely caused by a bug in React. Please file an issue."), Kl = null;
    }
    function Xo(e) {
      return e === Kl;
    }
    function pd(e) {
      var t = e.target || e.srcElement || window;
      return t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === Di ? t.parentNode : t;
    }
    var hc = null, Zl = null, Dt = null;
    function mc(e) {
      var t = mo(e);
      if (t) {
        if (typeof hc != "function")
          throw new Error("setRestoreImplementation() needs to be called to handle a target for controlled events. This error is likely caused by a bug in React. Please file an issue.");
        var a = t.stateNode;
        if (a) {
          var i = Oh(a);
          hc(t.stateNode, t.type, i);
        }
      }
    }
    function yc(e) {
      hc = e;
    }
    function qu(e) {
      Zl ? Dt ? Dt.push(e) : Dt = [e] : Zl = e;
    }
    function Tv() {
      return Zl !== null || Dt !== null;
    }
    function gc() {
      if (Zl) {
        var e = Zl, t = Dt;
        if (Zl = null, Dt = null, mc(e), t)
          for (var a = 0; a < t.length; a++)
            mc(t[a]);
      }
    }
    var Xu = function(e, t) {
      return e(t);
    }, Ko = function() {
    }, fl = !1;
    function Rv() {
      var e = Tv();
      e && (Ko(), gc());
    }
    function wv(e, t, a) {
      if (fl)
        return e(t, a);
      fl = !0;
      try {
        return Xu(e, t, a);
      } finally {
        fl = !1, Rv();
      }
    }
    function ny(e, t, a) {
      Xu = e, Ko = a;
    }
    function xv(e) {
      return e === "button" || e === "input" || e === "select" || e === "textarea";
    }
    function Sc(e, t, a) {
      switch (e) {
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
          return !!(a.disabled && xv(t));
        default:
          return !1;
      }
    }
    function dl(e, t) {
      var a = e.stateNode;
      if (a === null)
        return null;
      var i = Oh(a);
      if (i === null)
        return null;
      var u = i[t];
      if (Sc(t, e.type, i))
        return null;
      if (u && typeof u != "function")
        throw new Error("Expected `" + t + "` listener to be a function, instead got a value of `" + typeof u + "` type.");
      return u;
    }
    var Zo = !1;
    if (zn)
      try {
        var Jl = {};
        Object.defineProperty(Jl, "passive", {
          get: function() {
            Zo = !0;
          }
        }), window.addEventListener("test", Jl, Jl), window.removeEventListener("test", Jl, Jl);
      } catch {
        Zo = !1;
      }
    function Ec(e, t, a, i, u, s, f, p, v) {
      var y = Array.prototype.slice.call(arguments, 3);
      try {
        t.apply(a, y);
      } catch (g) {
        this.onError(g);
      }
    }
    var Cc = Ec;
    if (typeof window < "u" && typeof window.dispatchEvent == "function" && typeof document < "u" && typeof document.createEvent == "function") {
      var vd = document.createElement("react");
      Cc = function(t, a, i, u, s, f, p, v, y) {
        if (typeof document > "u" || document === null)
          throw new Error("The `document` global was defined when React was initialized, but is not defined anymore. This can happen in a test environment if a component schedules an update from an asynchronous callback, but the test has already finished running. To solve this, you can either unmount the component at the end of your test (and ensure that any asynchronous operations get canceled in `componentWillUnmount`), or you can change the test itself to be asynchronous.");
        var g = document.createEvent("Event"), x = !1, R = !0, L = window.event, z = Object.getOwnPropertyDescriptor(window, "event");
        function H() {
          vd.removeEventListener(F, _e, !1), typeof window.event < "u" && window.hasOwnProperty("event") && (window.event = L);
        }
        var ie = Array.prototype.slice.call(arguments, 3);
        function _e() {
          x = !0, H(), a.apply(i, ie), R = !1;
        }
        var ge, yt = !1, ot = !1;
        function D(k) {
          if (ge = k.error, yt = !0, ge === null && k.colno === 0 && k.lineno === 0 && (ot = !0), k.defaultPrevented && ge != null && typeof ge == "object")
            try {
              ge._suppressLogging = !0;
            } catch {
            }
        }
        var F = "react-" + (t || "invokeguardedcallback");
        if (window.addEventListener("error", D), vd.addEventListener(F, _e, !1), g.initEvent(F, !1, !1), vd.dispatchEvent(g), z && Object.defineProperty(window, "event", z), x && R && (yt ? ot && (ge = new Error("A cross-origin error was thrown. React doesn't have access to the actual error object in development. See https://reactjs.org/link/crossorigin-error for more information.")) : ge = new Error(`An error was thrown inside one of your components, but React doesn't know what it was. This is likely due to browser flakiness. React does its best to preserve the "Pause on exceptions" behavior of the DevTools, which requires some DEV-mode only tricks. It's possible that these don't work in your browser. Try triggering the error in production mode, or switching to a modern browser. If you suspect that this is actually an issue with React, please file an issue.`), this.onError(ge)), window.removeEventListener("error", D), !x)
          return H(), Ec.apply(this, arguments);
      };
    }
    var bv = Cc, Ku = !1, Tc = null, Zu = !1, Ka = null, _v = {
      onError: function(e) {
        Ku = !0, Tc = e;
      }
    };
    function pl(e, t, a, i, u, s, f, p, v) {
      Ku = !1, Tc = null, bv.apply(_v, arguments);
    }
    function Za(e, t, a, i, u, s, f, p, v) {
      if (pl.apply(this, arguments), Ku) {
        var y = es();
        Zu || (Zu = !0, Ka = y);
      }
    }
    function Jo() {
      if (Zu) {
        var e = Ka;
        throw Zu = !1, Ka = null, e;
      }
    }
    function Oi() {
      return Ku;
    }
    function es() {
      if (Ku) {
        var e = Tc;
        return Ku = !1, Tc = null, e;
      } else
        throw new Error("clearCaughtError was called but no error was captured. This error is likely caused by a bug in React. Please file an issue.");
    }
    function Ju(e) {
      return e._reactInternals;
    }
    function ry(e) {
      return e._reactInternals !== void 0;
    }
    function eu(e, t) {
      e._reactInternals = t;
    }
    var we = (
      /*                      */
      0
    ), Ha = (
      /*                */
      1
    ), tn = (
      /*                    */
      2
    ), vt = (
      /*                       */
      4
    ), ha = (
      /*                */
      16
    ), ma = (
      /*                 */
      32
    ), $t = (
      /*                     */
      64
    ), Ee = (
      /*                   */
      128
    ), rr = (
      /*            */
      256
    ), un = (
      /*                          */
      512
    ), On = (
      /*                     */
      1024
    ), Lr = (
      /*                      */
      2048
    ), Nr = (
      /*                    */
      4096
    ), gn = (
      /*                   */
      8192
    ), eo = (
      /*             */
      16384
    ), Dv = (
      /*               */
      32767
    ), ts = (
      /*                   */
      32768
    ), An = (
      /*                */
      65536
    ), Rc = (
      /* */
      131072
    ), Ja = (
      /*                       */
      1048576
    ), to = (
      /*                    */
      2097152
    ), Li = (
      /*                 */
      4194304
    ), wc = (
      /*                */
      8388608
    ), vl = (
      /*               */
      16777216
    ), ei = (
      /*              */
      33554432
    ), hl = (
      // TODO: Remove Update flag from before mutation phase by re-landing Visibility
      // flag logic (see #20043)
      vt | On | 0
    ), ml = tn | vt | ha | ma | un | Nr | gn, yl = vt | $t | un | gn, Ni = Lr | ha, Sn = Li | wc | to, ya = U.ReactCurrentOwner;
    function Kr(e) {
      var t = e, a = e;
      if (e.alternate)
        for (; t.return; )
          t = t.return;
      else {
        var i = t;
        do
          t = i, (t.flags & (tn | Nr)) !== we && (a = t.return), i = t.return;
        while (i);
      }
      return t.tag === ee ? a : null;
    }
    function ti(e) {
      if (e.tag === Te) {
        var t = e.memoizedState;
        if (t === null) {
          var a = e.alternate;
          a !== null && (t = a.memoizedState);
        }
        if (t !== null)
          return t.dehydrated;
      }
      return null;
    }
    function ni(e) {
      return e.tag === ee ? e.stateNode.containerInfo : null;
    }
    function tu(e) {
      return Kr(e) === e;
    }
    function kv(e) {
      {
        var t = ya.current;
        if (t !== null && t.tag === J) {
          var a = t, i = a.stateNode;
          i._warnedAboutRefsInRender || S("%s is accessing isMounted inside its render() function. render() should be a pure function of props and state. It should never access something that requires stale data from the previous render, such as refs. Move this logic to componentDidMount and componentDidUpdate instead.", Be(a) || "A component"), i._warnedAboutRefsInRender = !0;
        }
      }
      var u = Ju(e);
      return u ? Kr(u) === u : !1;
    }
    function xc(e) {
      if (Kr(e) !== e)
        throw new Error("Unable to find node on an unmounted component.");
    }
    function bc(e) {
      var t = e.alternate;
      if (!t) {
        var a = Kr(e);
        if (a === null)
          throw new Error("Unable to find node on an unmounted component.");
        return a !== e ? null : e;
      }
      for (var i = e, u = t; ; ) {
        var s = i.return;
        if (s === null)
          break;
        var f = s.alternate;
        if (f === null) {
          var p = s.return;
          if (p !== null) {
            i = u = p;
            continue;
          }
          break;
        }
        if (s.child === f.child) {
          for (var v = s.child; v; ) {
            if (v === i)
              return xc(s), e;
            if (v === u)
              return xc(s), t;
            v = v.sibling;
          }
          throw new Error("Unable to find node on an unmounted component.");
        }
        if (i.return !== u.return)
          i = s, u = f;
        else {
          for (var y = !1, g = s.child; g; ) {
            if (g === i) {
              y = !0, i = s, u = f;
              break;
            }
            if (g === u) {
              y = !0, u = s, i = f;
              break;
            }
            g = g.sibling;
          }
          if (!y) {
            for (g = f.child; g; ) {
              if (g === i) {
                y = !0, i = f, u = s;
                break;
              }
              if (g === u) {
                y = !0, u = f, i = s;
                break;
              }
              g = g.sibling;
            }
            if (!y)
              throw new Error("Child was not found in either parent set. This indicates a bug in React related to the return pointer. Please file an issue.");
          }
        }
        if (i.alternate !== u)
          throw new Error("Return fibers should always be each others' alternates. This error is likely caused by a bug in React. Please file an issue.");
      }
      if (i.tag !== ee)
        throw new Error("Unable to find node on an unmounted component.");
      return i.stateNode.current === i ? e : t;
    }
    function Mr(e) {
      var t = bc(e);
      return t !== null ? zr(t) : null;
    }
    function zr(e) {
      if (e.tag === te || e.tag === Ue)
        return e;
      for (var t = e.child; t !== null; ) {
        var a = zr(t);
        if (a !== null)
          return a;
        t = t.sibling;
      }
      return null;
    }
    function Xt(e) {
      var t = bc(e);
      return t !== null ? ga(t) : null;
    }
    function ga(e) {
      if (e.tag === te || e.tag === Ue)
        return e;
      for (var t = e.child; t !== null; ) {
        if (t.tag !== se) {
          var a = ga(t);
          if (a !== null)
            return a;
        }
        t = t.sibling;
      }
      return null;
    }
    var hd = G.unstable_scheduleCallback, Ov = G.unstable_cancelCallback, md = G.unstable_shouldYield, yd = G.unstable_requestPaint, Ln = G.unstable_now, _c = G.unstable_getCurrentPriorityLevel, ns = G.unstable_ImmediatePriority, gl = G.unstable_UserBlockingPriority, Mi = G.unstable_NormalPriority, ay = G.unstable_LowPriority, nu = G.unstable_IdlePriority, Dc = G.unstable_yieldValue, Lv = G.unstable_setDisableYieldValue, ru = null, cn = null, ae = null, Zr = !1, Ur = typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u";
    function no(e) {
      if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u")
        return !1;
      var t = __REACT_DEVTOOLS_GLOBAL_HOOK__;
      if (t.isDisabled)
        return !0;
      if (!t.supportsFiber)
        return S("The installed version of React DevTools is too old and will not work with the current version of React. Please update React DevTools. https://reactjs.org/link/react-devtools"), !0;
      try {
        $e && (e = lt({}, e, {
          getLaneLabelMap: au,
          injectProfilingHooks: Sa
        })), ru = t.inject(e), cn = t;
      } catch (a) {
        S("React instrumentation encountered an error: %s.", a);
      }
      return !!t.checkDCE;
    }
    function gd(e, t) {
      if (cn && typeof cn.onScheduleFiberRoot == "function")
        try {
          cn.onScheduleFiberRoot(ru, e, t);
        } catch (a) {
          Zr || (Zr = !0, S("React instrumentation encountered an error: %s", a));
        }
    }
    function Sd(e, t) {
      if (cn && typeof cn.onCommitFiberRoot == "function")
        try {
          var a = (e.current.flags & Ee) === Ee;
          if (je) {
            var i;
            switch (t) {
              case pr:
                i = ns;
                break;
              case ai:
                i = gl;
                break;
              case Ea:
                i = Mi;
                break;
              case Ca:
                i = nu;
                break;
              default:
                i = Mi;
                break;
            }
            cn.onCommitFiberRoot(ru, e, i, a);
          }
        } catch (u) {
          Zr || (Zr = !0, S("React instrumentation encountered an error: %s", u));
        }
    }
    function Ed(e) {
      if (cn && typeof cn.onPostCommitFiberRoot == "function")
        try {
          cn.onPostCommitFiberRoot(ru, e);
        } catch (t) {
          Zr || (Zr = !0, S("React instrumentation encountered an error: %s", t));
        }
    }
    function Cd(e) {
      if (cn && typeof cn.onCommitFiberUnmount == "function")
        try {
          cn.onCommitFiberUnmount(ru, e);
        } catch (t) {
          Zr || (Zr = !0, S("React instrumentation encountered an error: %s", t));
        }
    }
    function nn(e) {
      if (typeof Dc == "function" && (Lv(e), Ke(e)), cn && typeof cn.setStrictMode == "function")
        try {
          cn.setStrictMode(ru, e);
        } catch (t) {
          Zr || (Zr = !0, S("React instrumentation encountered an error: %s", t));
        }
    }
    function Sa(e) {
      ae = e;
    }
    function au() {
      {
        for (var e = /* @__PURE__ */ new Map(), t = 1, a = 0; a < uu; a++) {
          var i = Uv(t);
          e.set(t, i), t *= 2;
        }
        return e;
      }
    }
    function Td(e) {
      ae !== null && typeof ae.markCommitStarted == "function" && ae.markCommitStarted(e);
    }
    function Rd() {
      ae !== null && typeof ae.markCommitStopped == "function" && ae.markCommitStopped();
    }
    function Jr(e) {
      ae !== null && typeof ae.markComponentRenderStarted == "function" && ae.markComponentRenderStarted(e);
    }
    function ea() {
      ae !== null && typeof ae.markComponentRenderStopped == "function" && ae.markComponentRenderStopped();
    }
    function wd(e) {
      ae !== null && typeof ae.markComponentPassiveEffectMountStarted == "function" && ae.markComponentPassiveEffectMountStarted(e);
    }
    function Nv() {
      ae !== null && typeof ae.markComponentPassiveEffectMountStopped == "function" && ae.markComponentPassiveEffectMountStopped();
    }
    function zi(e) {
      ae !== null && typeof ae.markComponentPassiveEffectUnmountStarted == "function" && ae.markComponentPassiveEffectUnmountStarted(e);
    }
    function Sl() {
      ae !== null && typeof ae.markComponentPassiveEffectUnmountStopped == "function" && ae.markComponentPassiveEffectUnmountStopped();
    }
    function kc(e) {
      ae !== null && typeof ae.markComponentLayoutEffectMountStarted == "function" && ae.markComponentLayoutEffectMountStarted(e);
    }
    function Mv() {
      ae !== null && typeof ae.markComponentLayoutEffectMountStopped == "function" && ae.markComponentLayoutEffectMountStopped();
    }
    function rs(e) {
      ae !== null && typeof ae.markComponentLayoutEffectUnmountStarted == "function" && ae.markComponentLayoutEffectUnmountStarted(e);
    }
    function xd() {
      ae !== null && typeof ae.markComponentLayoutEffectUnmountStopped == "function" && ae.markComponentLayoutEffectUnmountStopped();
    }
    function as(e, t, a) {
      ae !== null && typeof ae.markComponentErrored == "function" && ae.markComponentErrored(e, t, a);
    }
    function ri(e, t, a) {
      ae !== null && typeof ae.markComponentSuspended == "function" && ae.markComponentSuspended(e, t, a);
    }
    function is(e) {
      ae !== null && typeof ae.markLayoutEffectsStarted == "function" && ae.markLayoutEffectsStarted(e);
    }
    function ls() {
      ae !== null && typeof ae.markLayoutEffectsStopped == "function" && ae.markLayoutEffectsStopped();
    }
    function iu(e) {
      ae !== null && typeof ae.markPassiveEffectsStarted == "function" && ae.markPassiveEffectsStarted(e);
    }
    function bd() {
      ae !== null && typeof ae.markPassiveEffectsStopped == "function" && ae.markPassiveEffectsStopped();
    }
    function lu(e) {
      ae !== null && typeof ae.markRenderStarted == "function" && ae.markRenderStarted(e);
    }
    function zv() {
      ae !== null && typeof ae.markRenderYielded == "function" && ae.markRenderYielded();
    }
    function Oc() {
      ae !== null && typeof ae.markRenderStopped == "function" && ae.markRenderStopped();
    }
    function rn(e) {
      ae !== null && typeof ae.markRenderScheduled == "function" && ae.markRenderScheduled(e);
    }
    function Lc(e, t) {
      ae !== null && typeof ae.markForceUpdateScheduled == "function" && ae.markForceUpdateScheduled(e, t);
    }
    function us(e, t) {
      ae !== null && typeof ae.markStateUpdateScheduled == "function" && ae.markStateUpdateScheduled(e, t);
    }
    var xe = (
      /*                         */
      0
    ), Ze = (
      /*                 */
      1
    ), Rt = (
      /*                    */
      2
    ), At = (
      /*               */
      8
    ), wt = (
      /*              */
      16
    ), En = Math.clz32 ? Math.clz32 : os, Hn = Math.log, Nc = Math.LN2;
    function os(e) {
      var t = e >>> 0;
      return t === 0 ? 32 : 31 - (Hn(t) / Nc | 0) | 0;
    }
    var uu = 31, B = (
      /*                        */
      0
    ), Et = (
      /*                          */
      0
    ), He = (
      /*                        */
      1
    ), El = (
      /*    */
      2
    ), Fa = (
      /*             */
      4
    ), ar = (
      /*            */
      8
    ), fn = (
      /*                     */
      16
    ), Ui = (
      /*                */
      32
    ), Cl = (
      /*                       */
      4194240
    ), ou = (
      /*                        */
      64
    ), Mc = (
      /*                        */
      128
    ), zc = (
      /*                        */
      256
    ), Uc = (
      /*                        */
      512
    ), Ac = (
      /*                        */
      1024
    ), Hc = (
      /*                        */
      2048
    ), Fc = (
      /*                        */
      4096
    ), jc = (
      /*                        */
      8192
    ), Vc = (
      /*                        */
      16384
    ), su = (
      /*                       */
      32768
    ), Pc = (
      /*                       */
      65536
    ), ro = (
      /*                       */
      131072
    ), ao = (
      /*                       */
      262144
    ), Bc = (
      /*                       */
      524288
    ), ss = (
      /*                       */
      1048576
    ), $c = (
      /*                       */
      2097152
    ), cs = (
      /*                            */
      130023424
    ), cu = (
      /*                             */
      4194304
    ), Yc = (
      /*                             */
      8388608
    ), fs = (
      /*                             */
      16777216
    ), Ic = (
      /*                             */
      33554432
    ), Qc = (
      /*                             */
      67108864
    ), _d = cu, ds = (
      /*          */
      134217728
    ), Dd = (
      /*                          */
      268435455
    ), ps = (
      /*               */
      268435456
    ), fu = (
      /*                        */
      536870912
    ), Ar = (
      /*                   */
      1073741824
    );
    function Uv(e) {
      {
        if (e & He)
          return "Sync";
        if (e & El)
          return "InputContinuousHydration";
        if (e & Fa)
          return "InputContinuous";
        if (e & ar)
          return "DefaultHydration";
        if (e & fn)
          return "Default";
        if (e & Ui)
          return "TransitionHydration";
        if (e & Cl)
          return "Transition";
        if (e & cs)
          return "Retry";
        if (e & ds)
          return "SelectiveHydration";
        if (e & ps)
          return "IdleHydration";
        if (e & fu)
          return "Idle";
        if (e & Ar)
          return "Offscreen";
      }
    }
    var Vt = -1, du = ou, Wc = cu;
    function vs(e) {
      switch (Tl(e)) {
        case He:
          return He;
        case El:
          return El;
        case Fa:
          return Fa;
        case ar:
          return ar;
        case fn:
          return fn;
        case Ui:
          return Ui;
        case ou:
        case Mc:
        case zc:
        case Uc:
        case Ac:
        case Hc:
        case Fc:
        case jc:
        case Vc:
        case su:
        case Pc:
        case ro:
        case ao:
        case Bc:
        case ss:
        case $c:
          return e & Cl;
        case cu:
        case Yc:
        case fs:
        case Ic:
        case Qc:
          return e & cs;
        case ds:
          return ds;
        case ps:
          return ps;
        case fu:
          return fu;
        case Ar:
          return Ar;
        default:
          return S("Should have found matching lanes. This is a bug in React."), e;
      }
    }
    function Gc(e, t) {
      var a = e.pendingLanes;
      if (a === B)
        return B;
      var i = B, u = e.suspendedLanes, s = e.pingedLanes, f = a & Dd;
      if (f !== B) {
        var p = f & ~u;
        if (p !== B)
          i = vs(p);
        else {
          var v = f & s;
          v !== B && (i = vs(v));
        }
      } else {
        var y = a & ~u;
        y !== B ? i = vs(y) : s !== B && (i = vs(s));
      }
      if (i === B)
        return B;
      if (t !== B && t !== i && // If we already suspended with a delay, then interrupting is fine. Don't
      // bother waiting until the root is complete.
      (t & u) === B) {
        var g = Tl(i), x = Tl(t);
        if (
          // Tests whether the next lane is equal or lower priority than the wip
          // one. This works because the bits decrease in priority as you go left.
          g >= x || // Default priority updates should not interrupt transition updates. The
          // only difference between default updates and transition updates is that
          // default updates do not support refresh transitions.
          g === fn && (x & Cl) !== B
        )
          return t;
      }
      (i & Fa) !== B && (i |= a & fn);
      var R = e.entangledLanes;
      if (R !== B)
        for (var L = e.entanglements, z = i & R; z > 0; ) {
          var H = Cn(z), ie = 1 << H;
          i |= L[H], z &= ~ie;
        }
      return i;
    }
    function ja(e, t) {
      for (var a = e.eventTimes, i = Vt; t > 0; ) {
        var u = Cn(t), s = 1 << u, f = a[u];
        f > i && (i = f), t &= ~s;
      }
      return i;
    }
    function kd(e, t) {
      switch (e) {
        case He:
        case El:
        case Fa:
          return t + 250;
        case ar:
        case fn:
        case Ui:
        case ou:
        case Mc:
        case zc:
        case Uc:
        case Ac:
        case Hc:
        case Fc:
        case jc:
        case Vc:
        case su:
        case Pc:
        case ro:
        case ao:
        case Bc:
        case ss:
        case $c:
          return t + 5e3;
        case cu:
        case Yc:
        case fs:
        case Ic:
        case Qc:
          return Vt;
        case ds:
        case ps:
        case fu:
        case Ar:
          return Vt;
        default:
          return S("Should have found matching lanes. This is a bug in React."), Vt;
      }
    }
    function qc(e, t) {
      for (var a = e.pendingLanes, i = e.suspendedLanes, u = e.pingedLanes, s = e.expirationTimes, f = a; f > 0; ) {
        var p = Cn(f), v = 1 << p, y = s[p];
        y === Vt ? ((v & i) === B || (v & u) !== B) && (s[p] = kd(v, t)) : y <= t && (e.expiredLanes |= v), f &= ~v;
      }
    }
    function Av(e) {
      return vs(e.pendingLanes);
    }
    function Xc(e) {
      var t = e.pendingLanes & ~Ar;
      return t !== B ? t : t & Ar ? Ar : B;
    }
    function Hv(e) {
      return (e & He) !== B;
    }
    function hs(e) {
      return (e & Dd) !== B;
    }
    function pu(e) {
      return (e & cs) === e;
    }
    function Od(e) {
      var t = He | Fa | fn;
      return (e & t) === B;
    }
    function Ld(e) {
      return (e & Cl) === e;
    }
    function Kc(e, t) {
      var a = El | Fa | ar | fn;
      return (t & a) !== B;
    }
    function Fv(e, t) {
      return (t & e.expiredLanes) !== B;
    }
    function Nd(e) {
      return (e & Cl) !== B;
    }
    function Md() {
      var e = du;
      return du <<= 1, (du & Cl) === B && (du = ou), e;
    }
    function jv() {
      var e = Wc;
      return Wc <<= 1, (Wc & cs) === B && (Wc = cu), e;
    }
    function Tl(e) {
      return e & -e;
    }
    function ms(e) {
      return Tl(e);
    }
    function Cn(e) {
      return 31 - En(e);
    }
    function Yn(e) {
      return Cn(e);
    }
    function Hr(e, t) {
      return (e & t) !== B;
    }
    function vu(e, t) {
      return (e & t) === t;
    }
    function Qe(e, t) {
      return e | t;
    }
    function ys(e, t) {
      return e & ~t;
    }
    function zd(e, t) {
      return e & t;
    }
    function Vv(e) {
      return e;
    }
    function Pv(e, t) {
      return e !== Et && e < t ? e : t;
    }
    function gs(e) {
      for (var t = [], a = 0; a < uu; a++)
        t.push(e);
      return t;
    }
    function io(e, t, a) {
      e.pendingLanes |= t, t !== fu && (e.suspendedLanes = B, e.pingedLanes = B);
      var i = e.eventTimes, u = Yn(t);
      i[u] = a;
    }
    function Bv(e, t) {
      e.suspendedLanes |= t, e.pingedLanes &= ~t;
      for (var a = e.expirationTimes, i = t; i > 0; ) {
        var u = Cn(i), s = 1 << u;
        a[u] = Vt, i &= ~s;
      }
    }
    function Zc(e, t, a) {
      e.pingedLanes |= e.suspendedLanes & t;
    }
    function Ud(e, t) {
      var a = e.pendingLanes & ~t;
      e.pendingLanes = t, e.suspendedLanes = B, e.pingedLanes = B, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t;
      for (var i = e.entanglements, u = e.eventTimes, s = e.expirationTimes, f = a; f > 0; ) {
        var p = Cn(f), v = 1 << p;
        i[p] = B, u[p] = Vt, s[p] = Vt, f &= ~v;
      }
    }
    function Jc(e, t) {
      for (var a = e.entangledLanes |= t, i = e.entanglements, u = a; u; ) {
        var s = Cn(u), f = 1 << s;
        // Is this one of the newly entangled lanes?
        f & t | // Is this lane transitively entangled with the newly entangled lanes?
        i[s] & t && (i[s] |= t), u &= ~f;
      }
    }
    function Ad(e, t) {
      var a = Tl(t), i;
      switch (a) {
        case Fa:
          i = El;
          break;
        case fn:
          i = ar;
          break;
        case ou:
        case Mc:
        case zc:
        case Uc:
        case Ac:
        case Hc:
        case Fc:
        case jc:
        case Vc:
        case su:
        case Pc:
        case ro:
        case ao:
        case Bc:
        case ss:
        case $c:
        case cu:
        case Yc:
        case fs:
        case Ic:
        case Qc:
          i = Ui;
          break;
        case fu:
          i = ps;
          break;
        default:
          i = Et;
          break;
      }
      return (i & (e.suspendedLanes | t)) !== Et ? Et : i;
    }
    function Ss(e, t, a) {
      if (Ur)
        for (var i = e.pendingUpdatersLaneMap; a > 0; ) {
          var u = Yn(a), s = 1 << u, f = i[u];
          f.add(t), a &= ~s;
        }
    }
    function $v(e, t) {
      if (Ur)
        for (var a = e.pendingUpdatersLaneMap, i = e.memoizedUpdaters; t > 0; ) {
          var u = Yn(t), s = 1 << u, f = a[u];
          f.size > 0 && (f.forEach(function(p) {
            var v = p.alternate;
            (v === null || !i.has(v)) && i.add(p);
          }), f.clear()), t &= ~s;
        }
    }
    function Hd(e, t) {
      return null;
    }
    var pr = He, ai = Fa, Ea = fn, Ca = fu, Es = Et;
    function Ta() {
      return Es;
    }
    function Tn(e) {
      Es = e;
    }
    function Yv(e, t) {
      var a = Es;
      try {
        return Es = e, t();
      } finally {
        Es = a;
      }
    }
    function Iv(e, t) {
      return e !== 0 && e < t ? e : t;
    }
    function Cs(e, t) {
      return e > t ? e : t;
    }
    function Fn(e, t) {
      return e !== 0 && e < t;
    }
    function Qv(e) {
      var t = Tl(e);
      return Fn(pr, t) ? Fn(ai, t) ? hs(t) ? Ea : Ca : ai : pr;
    }
    function ef(e) {
      var t = e.current.memoizedState;
      return t.isDehydrated;
    }
    var Ts;
    function ir(e) {
      Ts = e;
    }
    function iy(e) {
      Ts(e);
    }
    var de;
    function lo(e) {
      de = e;
    }
    var tf;
    function Wv(e) {
      tf = e;
    }
    var Gv;
    function Rs(e) {
      Gv = e;
    }
    var ws;
    function Fd(e) {
      ws = e;
    }
    var nf = !1, xs = [], Ai = null, ii = null, li = null, dn = /* @__PURE__ */ new Map(), vr = /* @__PURE__ */ new Map(), hr = [], qv = [
      "mousedown",
      "mouseup",
      "touchcancel",
      "touchend",
      "touchstart",
      "auxclick",
      "dblclick",
      "pointercancel",
      "pointerdown",
      "pointerup",
      "dragend",
      "dragstart",
      "drop",
      "compositionend",
      "compositionstart",
      "keydown",
      "keypress",
      "keyup",
      "input",
      "textInput",
      // Intentionally camelCase
      "copy",
      "cut",
      "paste",
      "click",
      "change",
      "contextmenu",
      "reset",
      "submit"
    ];
    function Xv(e) {
      return qv.indexOf(e) > -1;
    }
    function Va(e, t, a, i, u) {
      return {
        blockedOn: e,
        domEventName: t,
        eventSystemFlags: a,
        nativeEvent: u,
        targetContainers: [i]
      };
    }
    function jd(e, t) {
      switch (e) {
        case "focusin":
        case "focusout":
          Ai = null;
          break;
        case "dragenter":
        case "dragleave":
          ii = null;
          break;
        case "mouseover":
        case "mouseout":
          li = null;
          break;
        case "pointerover":
        case "pointerout": {
          var a = t.pointerId;
          dn.delete(a);
          break;
        }
        case "gotpointercapture":
        case "lostpointercapture": {
          var i = t.pointerId;
          vr.delete(i);
          break;
        }
      }
    }
    function Fr(e, t, a, i, u, s) {
      if (e === null || e.nativeEvent !== s) {
        var f = Va(t, a, i, u, s);
        if (t !== null) {
          var p = mo(t);
          p !== null && de(p);
        }
        return f;
      }
      e.eventSystemFlags |= i;
      var v = e.targetContainers;
      return u !== null && v.indexOf(u) === -1 && v.push(u), e;
    }
    function ly(e, t, a, i, u) {
      switch (t) {
        case "focusin": {
          var s = u;
          return Ai = Fr(Ai, e, t, a, i, s), !0;
        }
        case "dragenter": {
          var f = u;
          return ii = Fr(ii, e, t, a, i, f), !0;
        }
        case "mouseover": {
          var p = u;
          return li = Fr(li, e, t, a, i, p), !0;
        }
        case "pointerover": {
          var v = u, y = v.pointerId;
          return dn.set(y, Fr(dn.get(y) || null, e, t, a, i, v)), !0;
        }
        case "gotpointercapture": {
          var g = u, x = g.pointerId;
          return vr.set(x, Fr(vr.get(x) || null, e, t, a, i, g)), !0;
        }
      }
      return !1;
    }
    function Vd(e) {
      var t = Hs(e.target);
      if (t !== null) {
        var a = Kr(t);
        if (a !== null) {
          var i = a.tag;
          if (i === Te) {
            var u = ti(a);
            if (u !== null) {
              e.blockedOn = u, ws(e.priority, function() {
                tf(a);
              });
              return;
            }
          } else if (i === ee) {
            var s = a.stateNode;
            if (ef(s)) {
              e.blockedOn = ni(a);
              return;
            }
          }
        }
      }
      e.blockedOn = null;
    }
    function Kv(e) {
      for (var t = Gv(), a = {
        blockedOn: null,
        target: e,
        priority: t
      }, i = 0; i < hr.length && Fn(t, hr[i].priority); i++)
        ;
      hr.splice(i, 0, a), i === 0 && Vd(a);
    }
    function bs(e) {
      if (e.blockedOn !== null)
        return !1;
      for (var t = e.targetContainers; t.length > 0; ) {
        var a = t[0], i = oo(e.domEventName, e.eventSystemFlags, a, e.nativeEvent);
        if (i === null) {
          var u = e.nativeEvent, s = new u.constructor(u.type, u);
          ey(s), u.target.dispatchEvent(s), ty();
        } else {
          var f = mo(i);
          return f !== null && de(f), e.blockedOn = i, !1;
        }
        t.shift();
      }
      return !0;
    }
    function Pd(e, t, a) {
      bs(e) && a.delete(t);
    }
    function uy() {
      nf = !1, Ai !== null && bs(Ai) && (Ai = null), ii !== null && bs(ii) && (ii = null), li !== null && bs(li) && (li = null), dn.forEach(Pd), vr.forEach(Pd);
    }
    function Rl(e, t) {
      e.blockedOn === t && (e.blockedOn = null, nf || (nf = !0, G.unstable_scheduleCallback(G.unstable_NormalPriority, uy)));
    }
    function hu(e) {
      if (xs.length > 0) {
        Rl(xs[0], e);
        for (var t = 1; t < xs.length; t++) {
          var a = xs[t];
          a.blockedOn === e && (a.blockedOn = null);
        }
      }
      Ai !== null && Rl(Ai, e), ii !== null && Rl(ii, e), li !== null && Rl(li, e);
      var i = function(p) {
        return Rl(p, e);
      };
      dn.forEach(i), vr.forEach(i);
      for (var u = 0; u < hr.length; u++) {
        var s = hr[u];
        s.blockedOn === e && (s.blockedOn = null);
      }
      for (; hr.length > 0; ) {
        var f = hr[0];
        if (f.blockedOn !== null)
          break;
        Vd(f), f.blockedOn === null && hr.shift();
      }
    }
    var In = U.ReactCurrentBatchConfig, ht = !0;
    function Nn(e) {
      ht = !!e;
    }
    function Rn() {
      return ht;
    }
    function Qn(e, t, a) {
      var i = rf(t), u;
      switch (i) {
        case pr:
          u = ta;
          break;
        case ai:
          u = uo;
          break;
        case Ea:
        default:
          u = pn;
          break;
      }
      return u.bind(null, t, a, e);
    }
    function ta(e, t, a, i) {
      var u = Ta(), s = In.transition;
      In.transition = null;
      try {
        Tn(pr), pn(e, t, a, i);
      } finally {
        Tn(u), In.transition = s;
      }
    }
    function uo(e, t, a, i) {
      var u = Ta(), s = In.transition;
      In.transition = null;
      try {
        Tn(ai), pn(e, t, a, i);
      } finally {
        Tn(u), In.transition = s;
      }
    }
    function pn(e, t, a, i) {
      ht && _s(e, t, a, i);
    }
    function _s(e, t, a, i) {
      var u = oo(e, t, a, i);
      if (u === null) {
        wy(e, t, i, ui, a), jd(e, i);
        return;
      }
      if (ly(u, e, t, a, i)) {
        i.stopPropagation();
        return;
      }
      if (jd(e, i), t & va && Xv(e)) {
        for (; u !== null; ) {
          var s = mo(u);
          s !== null && iy(s);
          var f = oo(e, t, a, i);
          if (f === null && wy(e, t, i, ui, a), f === u)
            break;
          u = f;
        }
        u !== null && i.stopPropagation();
        return;
      }
      wy(e, t, i, null, a);
    }
    var ui = null;
    function oo(e, t, a, i) {
      ui = null;
      var u = pd(i), s = Hs(u);
      if (s !== null) {
        var f = Kr(s);
        if (f === null)
          s = null;
        else {
          var p = f.tag;
          if (p === Te) {
            var v = ti(f);
            if (v !== null)
              return v;
            s = null;
          } else if (p === ee) {
            var y = f.stateNode;
            if (ef(y))
              return ni(f);
            s = null;
          } else f !== s && (s = null);
        }
      }
      return ui = s, null;
    }
    function rf(e) {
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
          return pr;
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
          return ai;
        case "message": {
          var t = _c();
          switch (t) {
            case ns:
              return pr;
            case gl:
              return ai;
            case Mi:
            case ay:
              return Ea;
            case nu:
              return Ca;
            default:
              return Ea;
          }
        }
        default:
          return Ea;
      }
    }
    function Ds(e, t, a) {
      return e.addEventListener(t, a, !1), a;
    }
    function jr(e, t, a) {
      return e.addEventListener(t, a, !0), a;
    }
    function Bd(e, t, a, i) {
      return e.addEventListener(t, a, {
        capture: !0,
        passive: i
      }), a;
    }
    function so(e, t, a, i) {
      return e.addEventListener(t, a, {
        passive: i
      }), a;
    }
    var na = null, co = null, mu = null;
    function wl(e) {
      return na = e, co = ks(), !0;
    }
    function af() {
      na = null, co = null, mu = null;
    }
    function Hi() {
      if (mu)
        return mu;
      var e, t = co, a = t.length, i, u = ks(), s = u.length;
      for (e = 0; e < a && t[e] === u[e]; e++)
        ;
      var f = a - e;
      for (i = 1; i <= f && t[a - i] === u[s - i]; i++)
        ;
      var p = i > 1 ? 1 - i : void 0;
      return mu = u.slice(e, p), mu;
    }
    function ks() {
      return "value" in na ? na.value : na.textContent;
    }
    function xl(e) {
      var t, a = e.keyCode;
      return "charCode" in e ? (t = e.charCode, t === 0 && a === 13 && (t = 13)) : t = a, t === 10 && (t = 13), t >= 32 || t === 13 ? t : 0;
    }
    function fo() {
      return !0;
    }
    function Os() {
      return !1;
    }
    function lr(e) {
      function t(a, i, u, s, f) {
        this._reactName = a, this._targetInst = u, this.type = i, this.nativeEvent = s, this.target = f, this.currentTarget = null;
        for (var p in e)
          if (e.hasOwnProperty(p)) {
            var v = e[p];
            v ? this[p] = v(s) : this[p] = s[p];
          }
        var y = s.defaultPrevented != null ? s.defaultPrevented : s.returnValue === !1;
        return y ? this.isDefaultPrevented = fo : this.isDefaultPrevented = Os, this.isPropagationStopped = Os, this;
      }
      return lt(t.prototype, {
        preventDefault: function() {
          this.defaultPrevented = !0;
          var a = this.nativeEvent;
          a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue != "unknown" && (a.returnValue = !1), this.isDefaultPrevented = fo);
        },
        stopPropagation: function() {
          var a = this.nativeEvent;
          a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0), this.isPropagationStopped = fo);
        },
        /**
         * We release all dispatched `SyntheticEvent`s after each event loop, adding
         * them back into the pool. This allows a way to hold onto a reference that
         * won't be added back into the pool.
         */
        persist: function() {
        },
        /**
         * Checks if this event should be released back into the pool.
         *
         * @return {boolean} True if this should not be released, false otherwise.
         */
        isPersistent: fo
      }), t;
    }
    var wn = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function(e) {
        return e.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0
    }, oi = lr(wn), mr = lt({}, wn, {
      view: 0,
      detail: 0
    }), Vr = lr(mr), lf, Ls, yu;
    function oy(e) {
      e !== yu && (yu && e.type === "mousemove" ? (lf = e.screenX - yu.screenX, Ls = e.screenY - yu.screenY) : (lf = 0, Ls = 0), yu = e);
    }
    var Pa = lt({}, mr, {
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
      getModifierState: Kt,
      button: 0,
      buttons: 0,
      relatedTarget: function(e) {
        return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
      },
      movementX: function(e) {
        return "movementX" in e ? e.movementX : (oy(e), lf);
      },
      movementY: function(e) {
        return "movementY" in e ? e.movementY : Ls;
      }
    }), $d = lr(Pa), Yd = lt({}, Pa, {
      dataTransfer: 0
    }), gu = lr(Yd), Id = lt({}, mr, {
      relatedTarget: 0
    }), Fi = lr(Id), Zv = lt({}, wn, {
      animationName: 0,
      elapsedTime: 0,
      pseudoElement: 0
    }), Jv = lr(Zv), Qd = lt({}, wn, {
      clipboardData: function(e) {
        return "clipboardData" in e ? e.clipboardData : window.clipboardData;
      }
    }), uf = lr(Qd), sy = lt({}, wn, {
      data: 0
    }), eh = lr(sy), th = eh, nh = {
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
      MozPrintableKey: "Unidentified"
    }, Su = {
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
      224: "Meta"
    };
    function cy(e) {
      if (e.key) {
        var t = nh[e.key] || e.key;
        if (t !== "Unidentified")
          return t;
      }
      if (e.type === "keypress") {
        var a = xl(e);
        return a === 13 ? "Enter" : String.fromCharCode(a);
      }
      return e.type === "keydown" || e.type === "keyup" ? Su[e.keyCode] || "Unidentified" : "";
    }
    var po = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey"
    };
    function rh(e) {
      var t = this, a = t.nativeEvent;
      if (a.getModifierState)
        return a.getModifierState(e);
      var i = po[e];
      return i ? !!a[i] : !1;
    }
    function Kt(e) {
      return rh;
    }
    var fy = lt({}, mr, {
      key: cy,
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: Kt,
      // Legacy Interface
      charCode: function(e) {
        return e.type === "keypress" ? xl(e) : 0;
      },
      keyCode: function(e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      },
      which: function(e) {
        return e.type === "keypress" ? xl(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      }
    }), ah = lr(fy), dy = lt({}, Pa, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0
    }), ih = lr(dy), lh = lt({}, mr, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: Kt
    }), uh = lr(lh), py = lt({}, wn, {
      propertyName: 0,
      elapsedTime: 0,
      pseudoElement: 0
    }), Ra = lr(py), Wd = lt({}, Pa, {
      deltaX: function(e) {
        return "deltaX" in e ? e.deltaX : (
          // Fallback to `wheelDeltaX` for Webkit and normalize (right is positive).
          "wheelDeltaX" in e ? -e.wheelDeltaX : 0
        );
      },
      deltaY: function(e) {
        return "deltaY" in e ? e.deltaY : (
          // Fallback to `wheelDeltaY` for Webkit and normalize (down is positive).
          "wheelDeltaY" in e ? -e.wheelDeltaY : (
            // Fallback to `wheelDelta` for IE<9 and normalize (down is positive).
            "wheelDelta" in e ? -e.wheelDelta : 0
          )
        );
      },
      deltaZ: 0,
      // Browsers without "deltaMode" is reporting in raw wheel delta where one
      // notch on the scroll is always +/- 120, roughly equivalent to pixels.
      // A good approximation of DOM_DELTA_LINE (1) is 5% of viewport size or
      // ~40 pixels, for DOM_DELTA_SCREEN (2) it is 87.5% of viewport size.
      deltaMode: 0
    }), vy = lr(Wd), bl = [9, 13, 27, 32], Ns = 229, ji = zn && "CompositionEvent" in window, _l = null;
    zn && "documentMode" in document && (_l = document.documentMode);
    var Gd = zn && "TextEvent" in window && !_l, of = zn && (!ji || _l && _l > 8 && _l <= 11), oh = 32, sf = String.fromCharCode(oh);
    function hy() {
      ct("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), ct("onCompositionEnd", ["compositionend", "focusout", "keydown", "keypress", "keyup", "mousedown"]), ct("onCompositionStart", ["compositionstart", "focusout", "keydown", "keypress", "keyup", "mousedown"]), ct("onCompositionUpdate", ["compositionupdate", "focusout", "keydown", "keypress", "keyup", "mousedown"]);
    }
    var qd = !1;
    function sh(e) {
      return (e.ctrlKey || e.altKey || e.metaKey) && // ctrlKey && altKey is equivalent to AltGr, and is not a command.
      !(e.ctrlKey && e.altKey);
    }
    function cf(e) {
      switch (e) {
        case "compositionstart":
          return "onCompositionStart";
        case "compositionend":
          return "onCompositionEnd";
        case "compositionupdate":
          return "onCompositionUpdate";
      }
    }
    function ff(e, t) {
      return e === "keydown" && t.keyCode === Ns;
    }
    function Xd(e, t) {
      switch (e) {
        case "keyup":
          return bl.indexOf(t.keyCode) !== -1;
        case "keydown":
          return t.keyCode !== Ns;
        case "keypress":
        case "mousedown":
        case "focusout":
          return !0;
        default:
          return !1;
      }
    }
    function df(e) {
      var t = e.detail;
      return typeof t == "object" && "data" in t ? t.data : null;
    }
    function ch(e) {
      return e.locale === "ko";
    }
    var Eu = !1;
    function Kd(e, t, a, i, u) {
      var s, f;
      if (ji ? s = cf(t) : Eu ? Xd(t, i) && (s = "onCompositionEnd") : ff(t, i) && (s = "onCompositionStart"), !s)
        return null;
      of && !ch(i) && (!Eu && s === "onCompositionStart" ? Eu = wl(u) : s === "onCompositionEnd" && Eu && (f = Hi()));
      var p = yh(a, s);
      if (p.length > 0) {
        var v = new eh(s, t, null, i, u);
        if (e.push({
          event: v,
          listeners: p
        }), f)
          v.data = f;
        else {
          var y = df(i);
          y !== null && (v.data = y);
        }
      }
    }
    function pf(e, t) {
      switch (e) {
        case "compositionend":
          return df(t);
        case "keypress":
          var a = t.which;
          return a !== oh ? null : (qd = !0, sf);
        case "textInput":
          var i = t.data;
          return i === sf && qd ? null : i;
        default:
          return null;
      }
    }
    function Zd(e, t) {
      if (Eu) {
        if (e === "compositionend" || !ji && Xd(e, t)) {
          var a = Hi();
          return af(), Eu = !1, a;
        }
        return null;
      }
      switch (e) {
        case "paste":
          return null;
        case "keypress":
          if (!sh(t)) {
            if (t.char && t.char.length > 1)
              return t.char;
            if (t.which)
              return String.fromCharCode(t.which);
          }
          return null;
        case "compositionend":
          return of && !ch(t) ? null : t.data;
        default:
          return null;
      }
    }
    function vf(e, t, a, i, u) {
      var s;
      if (Gd ? s = pf(t, i) : s = Zd(t, i), !s)
        return null;
      var f = yh(a, "onBeforeInput");
      if (f.length > 0) {
        var p = new th("onBeforeInput", "beforeinput", null, i, u);
        e.push({
          event: p,
          listeners: f
        }), p.data = s;
      }
    }
    function fh(e, t, a, i, u, s, f) {
      Kd(e, t, a, i, u), vf(e, t, a, i, u);
    }
    var my = {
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
      week: !0
    };
    function Ms(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return t === "input" ? !!my[e.type] : t === "textarea";
    }
    /**
     * Checks if an event is supported in the current execution environment.
     *
     * NOTE: This will not work correctly for non-generic events such as `change`,
     * `reset`, `load`, `error`, and `select`.
     *
     * Borrows from Modernizr.
     *
     * @param {string} eventNameSuffix Event name, e.g. "click".
     * @return {boolean} True if the event is supported.
     * @internal
     * @license Modernizr 3.0.0pre (Custom Build) | MIT
     */
    function yy(e) {
      if (!zn)
        return !1;
      var t = "on" + e, a = t in document;
      if (!a) {
        var i = document.createElement("div");
        i.setAttribute(t, "return;"), a = typeof i[t] == "function";
      }
      return a;
    }
    function zs() {
      ct("onChange", ["change", "click", "focusin", "focusout", "input", "keydown", "keyup", "selectionchange"]);
    }
    function dh(e, t, a, i) {
      qu(i);
      var u = yh(t, "onChange");
      if (u.length > 0) {
        var s = new oi("onChange", "change", null, a, i);
        e.push({
          event: s,
          listeners: u
        });
      }
    }
    var Dl = null, n = null;
    function r(e) {
      var t = e.nodeName && e.nodeName.toLowerCase();
      return t === "select" || t === "input" && e.type === "file";
    }
    function l(e) {
      var t = [];
      dh(t, n, e, pd(e)), wv(o, t);
    }
    function o(e) {
      wE(e, 0);
    }
    function c(e) {
      var t = Ef(e);
      if (qa(t))
        return e;
    }
    function d(e, t) {
      if (e === "change")
        return t;
    }
    var m = !1;
    zn && (m = yy("input") && (!document.documentMode || document.documentMode > 9));
    function E(e, t) {
      Dl = e, n = t, Dl.attachEvent("onpropertychange", M);
    }
    function T() {
      Dl && (Dl.detachEvent("onpropertychange", M), Dl = null, n = null);
    }
    function M(e) {
      e.propertyName === "value" && c(n) && l(e);
    }
    function Y(e, t, a) {
      e === "focusin" ? (T(), E(t, a)) : e === "focusout" && T();
    }
    function Q(e, t) {
      if (e === "selectionchange" || e === "keyup" || e === "keydown")
        return c(n);
    }
    function $(e) {
      var t = e.nodeName;
      return t && t.toLowerCase() === "input" && (e.type === "checkbox" || e.type === "radio");
    }
    function ue(e, t) {
      if (e === "click")
        return c(t);
    }
    function pe(e, t) {
      if (e === "input" || e === "change")
        return c(t);
    }
    function me(e) {
      var t = e._wrapperState;
      !t || !t.controlled || e.type !== "number" || be(e, "number", e.value);
    }
    function vn(e, t, a, i, u, s, f) {
      var p = a ? Ef(a) : window, v, y;
      if (r(p) ? v = d : Ms(p) ? m ? v = pe : (v = Q, y = Y) : $(p) && (v = ue), v) {
        var g = v(t, a);
        if (g) {
          dh(e, g, i, u);
          return;
        }
      }
      y && y(t, p, a), t === "focusout" && me(p);
    }
    function _() {
      Gt("onMouseEnter", ["mouseout", "mouseover"]), Gt("onMouseLeave", ["mouseout", "mouseover"]), Gt("onPointerEnter", ["pointerout", "pointerover"]), Gt("onPointerLeave", ["pointerout", "pointerover"]);
    }
    function w(e, t, a, i, u, s, f) {
      var p = t === "mouseover" || t === "pointerover", v = t === "mouseout" || t === "pointerout";
      if (p && !Xo(i)) {
        var y = i.relatedTarget || i.fromElement;
        if (y && (Hs(y) || dp(y)))
          return;
      }
      if (!(!v && !p)) {
        var g;
        if (u.window === u)
          g = u;
        else {
          var x = u.ownerDocument;
          x ? g = x.defaultView || x.parentWindow : g = window;
        }
        var R, L;
        if (v) {
          var z = i.relatedTarget || i.toElement;
          if (R = a, L = z ? Hs(z) : null, L !== null) {
            var H = Kr(L);
            (L !== H || L.tag !== te && L.tag !== Ue) && (L = null);
          }
        } else
          R = null, L = a;
        if (R !== L) {
          var ie = $d, _e = "onMouseLeave", ge = "onMouseEnter", yt = "mouse";
          (t === "pointerout" || t === "pointerover") && (ie = ih, _e = "onPointerLeave", ge = "onPointerEnter", yt = "pointer");
          var ot = R == null ? g : Ef(R), D = L == null ? g : Ef(L), F = new ie(_e, yt + "leave", R, i, u);
          F.target = ot, F.relatedTarget = D;
          var k = null, W = Hs(u);
          if (W === a) {
            var ce = new ie(ge, yt + "enter", L, i, u);
            ce.target = D, ce.relatedTarget = ot, k = ce;
          }
          RR(e, F, k, R, L);
        }
      }
    }
    function O(e, t) {
      return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
    }
    var I = typeof Object.is == "function" ? Object.is : O;
    function ve(e, t) {
      if (I(e, t))
        return !0;
      if (typeof e != "object" || e === null || typeof t != "object" || t === null)
        return !1;
      var a = Object.keys(e), i = Object.keys(t);
      if (a.length !== i.length)
        return !1;
      for (var u = 0; u < a.length; u++) {
        var s = a[u];
        if (!oa.call(t, s) || !I(e[s], t[s]))
          return !1;
      }
      return !0;
    }
    function ke(e) {
      for (; e && e.firstChild; )
        e = e.firstChild;
      return e;
    }
    function Me(e) {
      for (; e; ) {
        if (e.nextSibling)
          return e.nextSibling;
        e = e.parentNode;
      }
    }
    function Pe(e, t) {
      for (var a = ke(e), i = 0, u = 0; a; ) {
        if (a.nodeType === Di) {
          if (u = i + a.textContent.length, i <= t && u >= t)
            return {
              node: a,
              offset: t - i
            };
          i = u;
        }
        a = ke(Me(a));
      }
    }
    function jn(e) {
      var t = e.ownerDocument, a = t && t.defaultView || window, i = a.getSelection && a.getSelection();
      if (!i || i.rangeCount === 0)
        return null;
      var u = i.anchorNode, s = i.anchorOffset, f = i.focusNode, p = i.focusOffset;
      try {
        u.nodeType, f.nodeType;
      } catch {
        return null;
      }
      return xt(e, u, s, f, p);
    }
    function xt(e, t, a, i, u) {
      var s = 0, f = -1, p = -1, v = 0, y = 0, g = e, x = null;
      e: for (; ; ) {
        for (var R = null; g === t && (a === 0 || g.nodeType === Di) && (f = s + a), g === i && (u === 0 || g.nodeType === Di) && (p = s + u), g.nodeType === Di && (s += g.nodeValue.length), (R = g.firstChild) !== null; )
          x = g, g = R;
        for (; ; ) {
          if (g === e)
            break e;
          if (x === t && ++v === a && (f = s), x === i && ++y === u && (p = s), (R = g.nextSibling) !== null)
            break;
          g = x, x = g.parentNode;
        }
        g = R;
      }
      return f === -1 || p === -1 ? null : {
        start: f,
        end: p
      };
    }
    function kl(e, t) {
      var a = e.ownerDocument || document, i = a && a.defaultView || window;
      if (i.getSelection) {
        var u = i.getSelection(), s = e.textContent.length, f = Math.min(t.start, s), p = t.end === void 0 ? f : Math.min(t.end, s);
        if (!u.extend && f > p) {
          var v = p;
          p = f, f = v;
        }
        var y = Pe(e, f), g = Pe(e, p);
        if (y && g) {
          if (u.rangeCount === 1 && u.anchorNode === y.node && u.anchorOffset === y.offset && u.focusNode === g.node && u.focusOffset === g.offset)
            return;
          var x = a.createRange();
          x.setStart(y.node, y.offset), u.removeAllRanges(), f > p ? (u.addRange(x), u.extend(g.node, g.offset)) : (x.setEnd(g.node, g.offset), u.addRange(x));
        }
      }
    }
    function ph(e) {
      return e && e.nodeType === Di;
    }
    function pE(e, t) {
      return !e || !t ? !1 : e === t ? !0 : ph(e) ? !1 : ph(t) ? pE(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1;
    }
    function iR(e) {
      return e && e.ownerDocument && pE(e.ownerDocument.documentElement, e);
    }
    function lR(e) {
      try {
        return typeof e.contentWindow.location.href == "string";
      } catch {
        return !1;
      }
    }
    function vE() {
      for (var e = window, t = pa(); t instanceof e.HTMLIFrameElement; ) {
        if (lR(t))
          e = t.contentWindow;
        else
          return t;
        t = pa(e.document);
      }
      return t;
    }
    function gy(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
    }
    function uR() {
      var e = vE();
      return {
        focusedElem: e,
        selectionRange: gy(e) ? sR(e) : null
      };
    }
    function oR(e) {
      var t = vE(), a = e.focusedElem, i = e.selectionRange;
      if (t !== a && iR(a)) {
        i !== null && gy(a) && cR(a, i);
        for (var u = [], s = a; s = s.parentNode; )
          s.nodeType === Or && u.push({
            element: s,
            left: s.scrollLeft,
            top: s.scrollTop
          });
        typeof a.focus == "function" && a.focus();
        for (var f = 0; f < u.length; f++) {
          var p = u[f];
          p.element.scrollLeft = p.left, p.element.scrollTop = p.top;
        }
      }
    }
    function sR(e) {
      var t;
      return "selectionStart" in e ? t = {
        start: e.selectionStart,
        end: e.selectionEnd
      } : t = jn(e), t || {
        start: 0,
        end: 0
      };
    }
    function cR(e, t) {
      var a = t.start, i = t.end;
      i === void 0 && (i = a), "selectionStart" in e ? (e.selectionStart = a, e.selectionEnd = Math.min(i, e.value.length)) : kl(e, t);
    }
    var fR = zn && "documentMode" in document && document.documentMode <= 11;
    function dR() {
      ct("onSelect", ["focusout", "contextmenu", "dragend", "focusin", "keydown", "keyup", "mousedown", "mouseup", "selectionchange"]);
    }
    var hf = null, Sy = null, Jd = null, Ey = !1;
    function pR(e) {
      if ("selectionStart" in e && gy(e))
        return {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      var t = e.ownerDocument && e.ownerDocument.defaultView || window, a = t.getSelection();
      return {
        anchorNode: a.anchorNode,
        anchorOffset: a.anchorOffset,
        focusNode: a.focusNode,
        focusOffset: a.focusOffset
      };
    }
    function vR(e) {
      return e.window === e ? e.document : e.nodeType === ki ? e : e.ownerDocument;
    }
    function hE(e, t, a) {
      var i = vR(a);
      if (!(Ey || hf == null || hf !== pa(i))) {
        var u = pR(hf);
        if (!Jd || !ve(Jd, u)) {
          Jd = u;
          var s = yh(Sy, "onSelect");
          if (s.length > 0) {
            var f = new oi("onSelect", "select", null, t, a);
            e.push({
              event: f,
              listeners: s
            }), f.target = hf;
          }
        }
      }
    }
    function hR(e, t, a, i, u, s, f) {
      var p = a ? Ef(a) : window;
      switch (t) {
        case "focusin":
          (Ms(p) || p.contentEditable === "true") && (hf = p, Sy = a, Jd = null);
          break;
        case "focusout":
          hf = null, Sy = null, Jd = null;
          break;
        case "mousedown":
          Ey = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          Ey = !1, hE(e, i, u);
          break;
        case "selectionchange":
          if (fR)
            break;
        case "keydown":
        case "keyup":
          hE(e, i, u);
      }
    }
    function vh(e, t) {
      var a = {};
      return a[e.toLowerCase()] = t.toLowerCase(), a["Webkit" + e] = "webkit" + t, a["Moz" + e] = "moz" + t, a;
    }
    var mf = {
      animationend: vh("Animation", "AnimationEnd"),
      animationiteration: vh("Animation", "AnimationIteration"),
      animationstart: vh("Animation", "AnimationStart"),
      transitionend: vh("Transition", "TransitionEnd")
    }, Cy = {}, mE = {};
    zn && (mE = document.createElement("div").style, "AnimationEvent" in window || (delete mf.animationend.animation, delete mf.animationiteration.animation, delete mf.animationstart.animation), "TransitionEvent" in window || delete mf.transitionend.transition);
    function hh(e) {
      if (Cy[e])
        return Cy[e];
      if (!mf[e])
        return e;
      var t = mf[e];
      for (var a in t)
        if (t.hasOwnProperty(a) && a in mE)
          return Cy[e] = t[a];
      return e;
    }
    var yE = hh("animationend"), gE = hh("animationiteration"), SE = hh("animationstart"), EE = hh("transitionend"), CE = /* @__PURE__ */ new Map(), TE = ["abort", "auxClick", "cancel", "canPlay", "canPlayThrough", "click", "close", "contextMenu", "copy", "cut", "drag", "dragEnd", "dragEnter", "dragExit", "dragLeave", "dragOver", "dragStart", "drop", "durationChange", "emptied", "encrypted", "ended", "error", "gotPointerCapture", "input", "invalid", "keyDown", "keyPress", "keyUp", "load", "loadedData", "loadedMetadata", "loadStart", "lostPointerCapture", "mouseDown", "mouseMove", "mouseOut", "mouseOver", "mouseUp", "paste", "pause", "play", "playing", "pointerCancel", "pointerDown", "pointerMove", "pointerOut", "pointerOver", "pointerUp", "progress", "rateChange", "reset", "resize", "seeked", "seeking", "stalled", "submit", "suspend", "timeUpdate", "touchCancel", "touchEnd", "touchStart", "volumeChange", "scroll", "toggle", "touchMove", "waiting", "wheel"];
    function vo(e, t) {
      CE.set(e, t), ct(t, [e]);
    }
    function mR() {
      for (var e = 0; e < TE.length; e++) {
        var t = TE[e], a = t.toLowerCase(), i = t[0].toUpperCase() + t.slice(1);
        vo(a, "on" + i);
      }
      vo(yE, "onAnimationEnd"), vo(gE, "onAnimationIteration"), vo(SE, "onAnimationStart"), vo("dblclick", "onDoubleClick"), vo("focusin", "onFocus"), vo("focusout", "onBlur"), vo(EE, "onTransitionEnd");
    }
    function yR(e, t, a, i, u, s, f) {
      var p = CE.get(t);
      if (p !== void 0) {
        var v = oi, y = t;
        switch (t) {
          case "keypress":
            if (xl(i) === 0)
              return;
          case "keydown":
          case "keyup":
            v = ah;
            break;
          case "focusin":
            y = "focus", v = Fi;
            break;
          case "focusout":
            y = "blur", v = Fi;
            break;
          case "beforeblur":
          case "afterblur":
            v = Fi;
            break;
          case "click":
            if (i.button === 2)
              return;
          case "auxclick":
          case "dblclick":
          case "mousedown":
          case "mousemove":
          case "mouseup":
          case "mouseout":
          case "mouseover":
          case "contextmenu":
            v = $d;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            v = gu;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            v = uh;
            break;
          case yE:
          case gE:
          case SE:
            v = Jv;
            break;
          case EE:
            v = Ra;
            break;
          case "scroll":
            v = Vr;
            break;
          case "wheel":
            v = vy;
            break;
          case "copy":
          case "cut":
          case "paste":
            v = uf;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            v = ih;
            break;
        }
        var g = (s & va) !== 0;
        {
          var x = !g && // TODO: ideally, we'd eventually add all events from
          // nonDelegatedEvents list in DOMPluginEventSystem.
          // Then we can remove this special list.
          // This is a breaking change that can wait until React 18.
          t === "scroll", R = CR(a, p, i.type, g, x);
          if (R.length > 0) {
            var L = new v(p, y, null, i, u);
            e.push({
              event: L,
              listeners: R
            });
          }
        }
      }
    }
    mR(), _(), zs(), dR(), hy();
    function gR(e, t, a, i, u, s, f) {
      yR(e, t, a, i, u, s);
      var p = (s & dd) === 0;
      p && (w(e, t, a, i, u), vn(e, t, a, i, u), hR(e, t, a, i, u), fh(e, t, a, i, u));
    }
    var ep = ["abort", "canplay", "canplaythrough", "durationchange", "emptied", "encrypted", "ended", "error", "loadeddata", "loadedmetadata", "loadstart", "pause", "play", "playing", "progress", "ratechange", "resize", "seeked", "seeking", "stalled", "suspend", "timeupdate", "volumechange", "waiting"], Ty = new Set(["cancel", "close", "invalid", "load", "scroll", "toggle"].concat(ep));
    function RE(e, t, a) {
      var i = e.type || "unknown-event";
      e.currentTarget = a, Za(i, t, void 0, e), e.currentTarget = null;
    }
    function SR(e, t, a) {
      var i;
      if (a)
        for (var u = t.length - 1; u >= 0; u--) {
          var s = t[u], f = s.instance, p = s.currentTarget, v = s.listener;
          if (f !== i && e.isPropagationStopped())
            return;
          RE(e, v, p), i = f;
        }
      else
        for (var y = 0; y < t.length; y++) {
          var g = t[y], x = g.instance, R = g.currentTarget, L = g.listener;
          if (x !== i && e.isPropagationStopped())
            return;
          RE(e, L, R), i = x;
        }
    }
    function wE(e, t) {
      for (var a = (t & va) !== 0, i = 0; i < e.length; i++) {
        var u = e[i], s = u.event, f = u.listeners;
        SR(s, f, a);
      }
      Jo();
    }
    function ER(e, t, a, i, u) {
      var s = pd(a), f = [];
      gR(f, e, i, a, s, t), wE(f, t);
    }
    function an(e, t) {
      Ty.has(e) || S('Did not expect a listenToNonDelegatedEvent() call for "%s". This is a bug in React. Please file an issue.', e);
      var a = !1, i = X1(t), u = wR(e);
      i.has(u) || (xE(t, e, vc, a), i.add(u));
    }
    function Ry(e, t, a) {
      Ty.has(e) && !t && S('Did not expect a listenToNativeEvent() call for "%s" in the bubble phase. This is a bug in React. Please file an issue.', e);
      var i = 0;
      t && (i |= va), xE(a, e, i, t);
    }
    var mh = "_reactListening" + Math.random().toString(36).slice(2);
    function tp(e) {
      if (!e[mh]) {
        e[mh] = !0, ut.forEach(function(a) {
          a !== "selectionchange" && (Ty.has(a) || Ry(a, !1, e), Ry(a, !0, e));
        });
        var t = e.nodeType === ki ? e : e.ownerDocument;
        t !== null && (t[mh] || (t[mh] = !0, Ry("selectionchange", !1, t)));
      }
    }
    function xE(e, t, a, i, u) {
      var s = Qn(e, t, a), f = void 0;
      Zo && (t === "touchstart" || t === "touchmove" || t === "wheel") && (f = !0), e = e, i ? f !== void 0 ? Bd(e, t, s, f) : jr(e, t, s) : f !== void 0 ? so(e, t, s, f) : Ds(e, t, s);
    }
    function bE(e, t) {
      return e === t || e.nodeType === yn && e.parentNode === t;
    }
    function wy(e, t, a, i, u) {
      var s = i;
      if (!(t & fd) && !(t & vc)) {
        var f = u;
        if (i !== null) {
          var p = i;
          e: for (; ; ) {
            if (p === null)
              return;
            var v = p.tag;
            if (v === ee || v === se) {
              var y = p.stateNode.containerInfo;
              if (bE(y, f))
                break;
              if (v === se)
                for (var g = p.return; g !== null; ) {
                  var x = g.tag;
                  if (x === ee || x === se) {
                    var R = g.stateNode.containerInfo;
                    if (bE(R, f))
                      return;
                  }
                  g = g.return;
                }
              for (; y !== null; ) {
                var L = Hs(y);
                if (L === null)
                  return;
                var z = L.tag;
                if (z === te || z === Ue) {
                  p = s = L;
                  continue e;
                }
                y = y.parentNode;
              }
            }
            p = p.return;
          }
        }
      }
      wv(function() {
        return ER(e, t, a, s);
      });
    }
    function np(e, t, a) {
      return {
        instance: e,
        listener: t,
        currentTarget: a
      };
    }
    function CR(e, t, a, i, u, s) {
      for (var f = t !== null ? t + "Capture" : null, p = i ? f : t, v = [], y = e, g = null; y !== null; ) {
        var x = y, R = x.stateNode, L = x.tag;
        if (L === te && R !== null && (g = R, p !== null)) {
          var z = dl(y, p);
          z != null && v.push(np(y, z, g));
        }
        if (u)
          break;
        y = y.return;
      }
      return v;
    }
    function yh(e, t) {
      for (var a = t + "Capture", i = [], u = e; u !== null; ) {
        var s = u, f = s.stateNode, p = s.tag;
        if (p === te && f !== null) {
          var v = f, y = dl(u, a);
          y != null && i.unshift(np(u, y, v));
          var g = dl(u, t);
          g != null && i.push(np(u, g, v));
        }
        u = u.return;
      }
      return i;
    }
    function yf(e) {
      if (e === null)
        return null;
      do
        e = e.return;
      while (e && e.tag !== te);
      return e || null;
    }
    function TR(e, t) {
      for (var a = e, i = t, u = 0, s = a; s; s = yf(s))
        u++;
      for (var f = 0, p = i; p; p = yf(p))
        f++;
      for (; u - f > 0; )
        a = yf(a), u--;
      for (; f - u > 0; )
        i = yf(i), f--;
      for (var v = u; v--; ) {
        if (a === i || i !== null && a === i.alternate)
          return a;
        a = yf(a), i = yf(i);
      }
      return null;
    }
    function _E(e, t, a, i, u) {
      for (var s = t._reactName, f = [], p = a; p !== null && p !== i; ) {
        var v = p, y = v.alternate, g = v.stateNode, x = v.tag;
        if (y !== null && y === i)
          break;
        if (x === te && g !== null) {
          var R = g;
          if (u) {
            var L = dl(p, s);
            L != null && f.unshift(np(p, L, R));
          } else if (!u) {
            var z = dl(p, s);
            z != null && f.push(np(p, z, R));
          }
        }
        p = p.return;
      }
      f.length !== 0 && e.push({
        event: t,
        listeners: f
      });
    }
    function RR(e, t, a, i, u) {
      var s = i && u ? TR(i, u) : null;
      i !== null && _E(e, t, i, s, !1), u !== null && a !== null && _E(e, a, u, s, !0);
    }
    function wR(e, t) {
      return e + "__bubble";
    }
    var wa = !1, rp = "dangerouslySetInnerHTML", gh = "suppressContentEditableWarning", ho = "suppressHydrationWarning", DE = "autoFocus", Us = "children", As = "style", Sh = "__html", xy, Eh, ap, kE, Ch, OE, LE;
    xy = {
      // There are working polyfills for <dialog>. Let people use it.
      dialog: !0,
      // Electron ships a custom <webview> tag to display external web content in
      // an isolated frame and process.
      // This tag is not present in non Electron environments such as JSDom which
      // is often used for testing purposes.
      // @see https://electronjs.org/docs/api/webview-tag
      webview: !0
    }, Eh = function(e, t) {
      od(e, t), dc(e, t), Cv(e, t, {
        registrationNameDependencies: it,
        possibleRegistrationNames: st
      });
    }, OE = zn && !document.documentMode, ap = function(e, t, a) {
      if (!wa) {
        var i = Th(a), u = Th(t);
        u !== i && (wa = !0, S("Prop `%s` did not match. Server: %s Client: %s", e, JSON.stringify(u), JSON.stringify(i)));
      }
    }, kE = function(e) {
      if (!wa) {
        wa = !0;
        var t = [];
        e.forEach(function(a) {
          t.push(a);
        }), S("Extra attributes from the server: %s", t);
      }
    }, Ch = function(e, t) {
      t === !1 ? S("Expected `%s` listener to be a function, instead got `false`.\n\nIf you used to conditionally omit it with %s={condition && value}, pass %s={condition ? value : undefined} instead.", e, e, e) : S("Expected `%s` listener to be a function, instead got a value of `%s` type.", e, typeof t);
    }, LE = function(e, t) {
      var a = e.namespaceURI === _i ? e.ownerDocument.createElement(e.tagName) : e.ownerDocument.createElementNS(e.namespaceURI, e.tagName);
      return a.innerHTML = t, a.innerHTML;
    };
    var xR = /\r\n?/g, bR = /\u0000|\uFFFD/g;
    function Th(e) {
      tr(e);
      var t = typeof e == "string" ? e : "" + e;
      return t.replace(xR, `
`).replace(bR, "");
    }
    function Rh(e, t, a, i) {
      var u = Th(t), s = Th(e);
      if (s !== u && (i && (wa || (wa = !0, S('Text content did not match. Server: "%s" Client: "%s"', s, u))), a && Se))
        throw new Error("Text content does not match server-rendered HTML.");
    }
    function NE(e) {
      return e.nodeType === ki ? e : e.ownerDocument;
    }
    function _R() {
    }
    function wh(e) {
      e.onclick = _R;
    }
    function DR(e, t, a, i, u) {
      for (var s in i)
        if (i.hasOwnProperty(s)) {
          var f = i[s];
          if (s === As)
            f && Object.freeze(f), hv(t, f);
          else if (s === rp) {
            var p = f ? f[Sh] : void 0;
            p != null && rv(t, p);
          } else if (s === Us)
            if (typeof f == "string") {
              var v = e !== "textarea" || f !== "";
              v && Iu(t, f);
            } else typeof f == "number" && Iu(t, "" + f);
          else s === gh || s === ho || s === DE || (it.hasOwnProperty(s) ? f != null && (typeof f != "function" && Ch(s, f), s === "onScroll" && an("scroll", t)) : f != null && Gr(t, s, f, u));
        }
    }
    function kR(e, t, a, i) {
      for (var u = 0; u < t.length; u += 2) {
        var s = t[u], f = t[u + 1];
        s === As ? hv(e, f) : s === rp ? rv(e, f) : s === Us ? Iu(e, f) : Gr(e, s, f, i);
      }
    }
    function OR(e, t, a, i) {
      var u, s = NE(a), f, p = i;
      if (p === _i && (p = td(e)), p === _i) {
        if (u = cl(e, t), !u && e !== e.toLowerCase() && S("<%s /> is using incorrect casing. Use PascalCase for React components, or lowercase for HTML elements.", e), e === "script") {
          var v = s.createElement("div");
          v.innerHTML = "<script><\/script>";
          var y = v.firstChild;
          f = v.removeChild(y);
        } else if (typeof t.is == "string")
          f = s.createElement(e, {
            is: t.is
          });
        else if (f = s.createElement(e), e === "select") {
          var g = f;
          t.multiple ? g.multiple = !0 : t.size && (g.size = t.size);
        }
      } else
        f = s.createElementNS(p, e);
      return p === _i && !u && Object.prototype.toString.call(f) === "[object HTMLUnknownElement]" && !oa.call(xy, e) && (xy[e] = !0, S("The tag <%s> is unrecognized in this browser. If you meant to render a React component, start its name with an uppercase letter.", e)), f;
    }
    function LR(e, t) {
      return NE(t).createTextNode(e);
    }
    function NR(e, t, a, i) {
      var u = cl(t, a);
      Eh(t, a);
      var s;
      switch (t) {
        case "dialog":
          an("cancel", e), an("close", e), s = a;
          break;
        case "iframe":
        case "object":
        case "embed":
          an("load", e), s = a;
          break;
        case "video":
        case "audio":
          for (var f = 0; f < ep.length; f++)
            an(ep[f], e);
          s = a;
          break;
        case "source":
          an("error", e), s = a;
          break;
        case "img":
        case "image":
        case "link":
          an("error", e), an("load", e), s = a;
          break;
        case "details":
          an("toggle", e), s = a;
          break;
        case "input":
          Ua(e, a), s = Yu(e, a), an("invalid", e);
          break;
        case "option":
          St(e, a), s = a;
          break;
        case "select":
          Gl(e, a), s = $o(e, a), an("invalid", e);
          break;
        case "textarea":
          Zf(e, a), s = Kf(e, a), an("invalid", e);
          break;
        default:
          s = a;
      }
      switch (cc(t, s), DR(t, e, i, s, u), t) {
        case "input":
          za(e), N(e, a, !1);
          break;
        case "textarea":
          za(e), tv(e);
          break;
        case "option":
          Bt(e, a);
          break;
        case "select":
          qf(e, a);
          break;
        default:
          typeof s.onClick == "function" && wh(e);
          break;
      }
    }
    function MR(e, t, a, i, u) {
      Eh(t, i);
      var s = null, f, p;
      switch (t) {
        case "input":
          f = Yu(e, a), p = Yu(e, i), s = [];
          break;
        case "select":
          f = $o(e, a), p = $o(e, i), s = [];
          break;
        case "textarea":
          f = Kf(e, a), p = Kf(e, i), s = [];
          break;
        default:
          f = a, p = i, typeof f.onClick != "function" && typeof p.onClick == "function" && wh(e);
          break;
      }
      cc(t, p);
      var v, y, g = null;
      for (v in f)
        if (!(p.hasOwnProperty(v) || !f.hasOwnProperty(v) || f[v] == null))
          if (v === As) {
            var x = f[v];
            for (y in x)
              x.hasOwnProperty(y) && (g || (g = {}), g[y] = "");
          } else v === rp || v === Us || v === gh || v === ho || v === DE || (it.hasOwnProperty(v) ? s || (s = []) : (s = s || []).push(v, null));
      for (v in p) {
        var R = p[v], L = f != null ? f[v] : void 0;
        if (!(!p.hasOwnProperty(v) || R === L || R == null && L == null))
          if (v === As)
            if (R && Object.freeze(R), L) {
              for (y in L)
                L.hasOwnProperty(y) && (!R || !R.hasOwnProperty(y)) && (g || (g = {}), g[y] = "");
              for (y in R)
                R.hasOwnProperty(y) && L[y] !== R[y] && (g || (g = {}), g[y] = R[y]);
            } else
              g || (s || (s = []), s.push(v, g)), g = R;
          else if (v === rp) {
            var z = R ? R[Sh] : void 0, H = L ? L[Sh] : void 0;
            z != null && H !== z && (s = s || []).push(v, z);
          } else v === Us ? (typeof R == "string" || typeof R == "number") && (s = s || []).push(v, "" + R) : v === gh || v === ho || (it.hasOwnProperty(v) ? (R != null && (typeof R != "function" && Ch(v, R), v === "onScroll" && an("scroll", e)), !s && L !== R && (s = [])) : (s = s || []).push(v, R));
      }
      return g && (Zm(g, p[As]), (s = s || []).push(As, g)), s;
    }
    function zR(e, t, a, i, u) {
      a === "input" && u.type === "radio" && u.name != null && h(e, u);
      var s = cl(a, i), f = cl(a, u);
      switch (kR(e, t, s, f), a) {
        case "input":
          C(e, u);
          break;
        case "textarea":
          ev(e, u);
          break;
        case "select":
          uc(e, u);
          break;
      }
    }
    function UR(e) {
      {
        var t = e.toLowerCase();
        return Go.hasOwnProperty(t) && Go[t] || null;
      }
    }
    function AR(e, t, a, i, u, s, f) {
      var p, v;
      switch (p = cl(t, a), Eh(t, a), t) {
        case "dialog":
          an("cancel", e), an("close", e);
          break;
        case "iframe":
        case "object":
        case "embed":
          an("load", e);
          break;
        case "video":
        case "audio":
          for (var y = 0; y < ep.length; y++)
            an(ep[y], e);
          break;
        case "source":
          an("error", e);
          break;
        case "img":
        case "image":
        case "link":
          an("error", e), an("load", e);
          break;
        case "details":
          an("toggle", e);
          break;
        case "input":
          Ua(e, a), an("invalid", e);
          break;
        case "option":
          St(e, a);
          break;
        case "select":
          Gl(e, a), an("invalid", e);
          break;
        case "textarea":
          Zf(e, a), an("invalid", e);
          break;
      }
      cc(t, a);
      {
        v = /* @__PURE__ */ new Set();
        for (var g = e.attributes, x = 0; x < g.length; x++) {
          var R = g[x].name.toLowerCase();
          switch (R) {
            case "value":
              break;
            case "checked":
              break;
            case "selected":
              break;
            default:
              v.add(g[x].name);
          }
        }
      }
      var L = null;
      for (var z in a)
        if (a.hasOwnProperty(z)) {
          var H = a[z];
          if (z === Us)
            typeof H == "string" ? e.textContent !== H && (a[ho] !== !0 && Rh(e.textContent, H, s, f), L = [Us, H]) : typeof H == "number" && e.textContent !== "" + H && (a[ho] !== !0 && Rh(e.textContent, H, s, f), L = [Us, "" + H]);
          else if (it.hasOwnProperty(z))
            H != null && (typeof H != "function" && Ch(z, H), z === "onScroll" && an("scroll", e));
          else if (f && // Convince Flow we've calculated it (it's DEV-only in this method.)
          typeof p == "boolean") {
            var ie = void 0, _e = ln(z);
            if (a[ho] !== !0) {
              if (!(z === gh || z === ho || // Controlled attributes are not validated
              // TODO: Only ignore them on controlled tags.
              z === "value" || z === "checked" || z === "selected")) {
                if (z === rp) {
                  var ge = e.innerHTML, yt = H ? H[Sh] : void 0;
                  if (yt != null) {
                    var ot = LE(e, yt);
                    ot !== ge && ap(z, ge, ot);
                  }
                } else if (z === As) {
                  if (v.delete(z), OE) {
                    var D = Xm(H);
                    ie = e.getAttribute("style"), D !== ie && ap(z, ie, D);
                  }
                } else if (p && !b)
                  v.delete(z.toLowerCase()), ie = Uo(e, z, H), H !== ie && ap(z, ie, H);
                else if (!on(z, _e, p) && !nr(z, H, _e, p)) {
                  var F = !1;
                  if (_e !== null)
                    v.delete(_e.attributeName), ie = zo(e, z, H, _e);
                  else {
                    var k = i;
                    if (k === _i && (k = td(t)), k === _i)
                      v.delete(z.toLowerCase());
                    else {
                      var W = UR(z);
                      W !== null && W !== z && (F = !0, v.delete(W)), v.delete(z);
                    }
                    ie = Uo(e, z, H);
                  }
                  var ce = b;
                  !ce && H !== ie && !F && ap(z, ie, H);
                }
              }
            }
          }
        }
      switch (f && // $FlowFixMe - Should be inferred as not undefined.
      v.size > 0 && a[ho] !== !0 && kE(v), t) {
        case "input":
          za(e), N(e, a, !0);
          break;
        case "textarea":
          za(e), tv(e);
          break;
        case "select":
        case "option":
          break;
        default:
          typeof a.onClick == "function" && wh(e);
          break;
      }
      return L;
    }
    function HR(e, t, a) {
      var i = e.nodeValue !== t;
      return i;
    }
    function by(e, t) {
      {
        if (wa)
          return;
        wa = !0, S("Did not expect server HTML to contain a <%s> in <%s>.", t.nodeName.toLowerCase(), e.nodeName.toLowerCase());
      }
    }
    function _y(e, t) {
      {
        if (wa)
          return;
        wa = !0, S('Did not expect server HTML to contain the text node "%s" in <%s>.', t.nodeValue, e.nodeName.toLowerCase());
      }
    }
    function Dy(e, t, a) {
      {
        if (wa)
          return;
        wa = !0, S("Expected server HTML to contain a matching <%s> in <%s>.", t, e.nodeName.toLowerCase());
      }
    }
    function ky(e, t) {
      {
        if (t === "" || wa)
          return;
        wa = !0, S('Expected server HTML to contain a matching text node for "%s" in <%s>.', t, e.nodeName.toLowerCase());
      }
    }
    function FR(e, t, a) {
      switch (t) {
        case "input":
          A(e, a);
          return;
        case "textarea":
          Qm(e, a);
          return;
        case "select":
          Xf(e, a);
          return;
      }
    }
    var ip = function() {
    }, lp = function() {
    };
    {
      var jR = ["address", "applet", "area", "article", "aside", "base", "basefont", "bgsound", "blockquote", "body", "br", "button", "caption", "center", "col", "colgroup", "dd", "details", "dir", "div", "dl", "dt", "embed", "fieldset", "figcaption", "figure", "footer", "form", "frame", "frameset", "h1", "h2", "h3", "h4", "h5", "h6", "head", "header", "hgroup", "hr", "html", "iframe", "img", "input", "isindex", "li", "link", "listing", "main", "marquee", "menu", "menuitem", "meta", "nav", "noembed", "noframes", "noscript", "object", "ol", "p", "param", "plaintext", "pre", "script", "section", "select", "source", "style", "summary", "table", "tbody", "td", "template", "textarea", "tfoot", "th", "thead", "title", "tr", "track", "ul", "wbr", "xmp"], ME = [
        "applet",
        "caption",
        "html",
        "table",
        "td",
        "th",
        "marquee",
        "object",
        "template",
        // https://html.spec.whatwg.org/multipage/syntax.html#html-integration-point
        // TODO: Distinguish by namespace here -- for <title>, including it here
        // errs on the side of fewer warnings
        "foreignObject",
        "desc",
        "title"
      ], VR = ME.concat(["button"]), PR = ["dd", "dt", "li", "option", "optgroup", "p", "rp", "rt"], zE = {
        current: null,
        formTag: null,
        aTagInScope: null,
        buttonTagInScope: null,
        nobrTagInScope: null,
        pTagInButtonScope: null,
        listItemTagAutoclosing: null,
        dlItemTagAutoclosing: null
      };
      lp = function(e, t) {
        var a = lt({}, e || zE), i = {
          tag: t
        };
        return ME.indexOf(t) !== -1 && (a.aTagInScope = null, a.buttonTagInScope = null, a.nobrTagInScope = null), VR.indexOf(t) !== -1 && (a.pTagInButtonScope = null), jR.indexOf(t) !== -1 && t !== "address" && t !== "div" && t !== "p" && (a.listItemTagAutoclosing = null, a.dlItemTagAutoclosing = null), a.current = i, t === "form" && (a.formTag = i), t === "a" && (a.aTagInScope = i), t === "button" && (a.buttonTagInScope = i), t === "nobr" && (a.nobrTagInScope = i), t === "p" && (a.pTagInButtonScope = i), t === "li" && (a.listItemTagAutoclosing = i), (t === "dd" || t === "dt") && (a.dlItemTagAutoclosing = i), a;
      };
      var BR = function(e, t) {
        switch (t) {
          case "select":
            return e === "option" || e === "optgroup" || e === "#text";
          case "optgroup":
            return e === "option" || e === "#text";
          case "option":
            return e === "#text";
          case "tr":
            return e === "th" || e === "td" || e === "style" || e === "script" || e === "template";
          case "tbody":
          case "thead":
          case "tfoot":
            return e === "tr" || e === "style" || e === "script" || e === "template";
          case "colgroup":
            return e === "col" || e === "template";
          case "table":
            return e === "caption" || e === "colgroup" || e === "tbody" || e === "tfoot" || e === "thead" || e === "style" || e === "script" || e === "template";
          case "head":
            return e === "base" || e === "basefont" || e === "bgsound" || e === "link" || e === "meta" || e === "title" || e === "noscript" || e === "noframes" || e === "style" || e === "script" || e === "template";
          case "html":
            return e === "head" || e === "body" || e === "frameset";
          case "frameset":
            return e === "frame";
          case "#document":
            return e === "html";
        }
        switch (e) {
          case "h1":
          case "h2":
          case "h3":
          case "h4":
          case "h5":
          case "h6":
            return t !== "h1" && t !== "h2" && t !== "h3" && t !== "h4" && t !== "h5" && t !== "h6";
          case "rp":
          case "rt":
            return PR.indexOf(t) === -1;
          case "body":
          case "caption":
          case "col":
          case "colgroup":
          case "frameset":
          case "frame":
          case "head":
          case "html":
          case "tbody":
          case "td":
          case "tfoot":
          case "th":
          case "thead":
          case "tr":
            return t == null;
        }
        return !0;
      }, $R = function(e, t) {
        switch (e) {
          case "address":
          case "article":
          case "aside":
          case "blockquote":
          case "center":
          case "details":
          case "dialog":
          case "dir":
          case "div":
          case "dl":
          case "fieldset":
          case "figcaption":
          case "figure":
          case "footer":
          case "header":
          case "hgroup":
          case "main":
          case "menu":
          case "nav":
          case "ol":
          case "p":
          case "section":
          case "summary":
          case "ul":
          case "pre":
          case "listing":
          case "table":
          case "hr":
          case "xmp":
          case "h1":
          case "h2":
          case "h3":
          case "h4":
          case "h5":
          case "h6":
            return t.pTagInButtonScope;
          case "form":
            return t.formTag || t.pTagInButtonScope;
          case "li":
            return t.listItemTagAutoclosing;
          case "dd":
          case "dt":
            return t.dlItemTagAutoclosing;
          case "button":
            return t.buttonTagInScope;
          case "a":
            return t.aTagInScope;
          case "nobr":
            return t.nobrTagInScope;
        }
        return null;
      }, UE = {};
      ip = function(e, t, a) {
        a = a || zE;
        var i = a.current, u = i && i.tag;
        t != null && (e != null && S("validateDOMNesting: when childText is passed, childTag should be null"), e = "#text");
        var s = BR(e, u) ? null : i, f = s ? null : $R(e, a), p = s || f;
        if (p) {
          var v = p.tag, y = !!s + "|" + e + "|" + v;
          if (!UE[y]) {
            UE[y] = !0;
            var g = e, x = "";
            if (e === "#text" ? /\S/.test(t) ? g = "Text nodes" : (g = "Whitespace text nodes", x = " Make sure you don't have any extra whitespace between tags on each line of your source code.") : g = "<" + e + ">", s) {
              var R = "";
              v === "table" && e === "tr" && (R += " Add a <tbody>, <thead> or <tfoot> to your code to match the DOM tree generated by the browser."), S("validateDOMNesting(...): %s cannot appear as a child of <%s>.%s%s", g, v, x, R);
            } else
              S("validateDOMNesting(...): %s cannot appear as a descendant of <%s>.", g, v);
          }
        }
      };
    }
    var xh = "suppressHydrationWarning", bh = "$", _h = "/$", up = "$?", op = "$!", YR = "style", Oy = null, Ly = null;
    function IR(e) {
      var t, a, i = e.nodeType;
      switch (i) {
        case ki:
        case rd: {
          t = i === ki ? "#document" : "#fragment";
          var u = e.documentElement;
          a = u ? u.namespaceURI : nd(null, "");
          break;
        }
        default: {
          var s = i === yn ? e.parentNode : e, f = s.namespaceURI || null;
          t = s.tagName, a = nd(f, t);
          break;
        }
      }
      {
        var p = t.toLowerCase(), v = lp(null, p);
        return {
          namespace: a,
          ancestorInfo: v
        };
      }
    }
    function QR(e, t, a) {
      {
        var i = e, u = nd(i.namespace, t), s = lp(i.ancestorInfo, t);
        return {
          namespace: u,
          ancestorInfo: s
        };
      }
    }
    function rD(e) {
      return e;
    }
    function WR(e) {
      Oy = Rn(), Ly = uR();
      var t = null;
      return Nn(!1), t;
    }
    function GR(e) {
      oR(Ly), Nn(Oy), Oy = null, Ly = null;
    }
    function qR(e, t, a, i, u) {
      var s;
      {
        var f = i;
        if (ip(e, null, f.ancestorInfo), typeof t.children == "string" || typeof t.children == "number") {
          var p = "" + t.children, v = lp(f.ancestorInfo, e);
          ip(null, p, v);
        }
        s = f.namespace;
      }
      var y = OR(e, t, a, s);
      return fp(u, y), jy(y, t), y;
    }
    function XR(e, t) {
      e.appendChild(t);
    }
    function KR(e, t, a, i, u) {
      switch (NR(e, t, a, i), t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          return !!a.autoFocus;
        case "img":
          return !0;
        default:
          return !1;
      }
    }
    function ZR(e, t, a, i, u, s) {
      {
        var f = s;
        if (typeof i.children != typeof a.children && (typeof i.children == "string" || typeof i.children == "number")) {
          var p = "" + i.children, v = lp(f.ancestorInfo, t);
          ip(null, p, v);
        }
      }
      return MR(e, t, a, i);
    }
    function Ny(e, t) {
      return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
    }
    function JR(e, t, a, i) {
      {
        var u = a;
        ip(null, e, u.ancestorInfo);
      }
      var s = LR(e, t);
      return fp(i, s), s;
    }
    function e1() {
      var e = window.event;
      return e === void 0 ? Ea : rf(e.type);
    }
    var My = typeof setTimeout == "function" ? setTimeout : void 0, t1 = typeof clearTimeout == "function" ? clearTimeout : void 0, zy = -1, AE = typeof Promise == "function" ? Promise : void 0, n1 = typeof queueMicrotask == "function" ? queueMicrotask : typeof AE < "u" ? function(e) {
      return AE.resolve(null).then(e).catch(r1);
    } : My;
    function r1(e) {
      setTimeout(function() {
        throw e;
      });
    }
    function a1(e, t, a, i) {
      switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          a.autoFocus && e.focus();
          return;
        case "img": {
          a.src && (e.src = a.src);
          return;
        }
      }
    }
    function i1(e, t, a, i, u, s) {
      zR(e, t, a, i, u), jy(e, u);
    }
    function HE(e) {
      Iu(e, "");
    }
    function l1(e, t, a) {
      e.nodeValue = a;
    }
    function u1(e, t) {
      e.appendChild(t);
    }
    function o1(e, t) {
      var a;
      e.nodeType === yn ? (a = e.parentNode, a.insertBefore(t, e)) : (a = e, a.appendChild(t));
      var i = e._reactRootContainer;
      i == null && a.onclick === null && wh(a);
    }
    function s1(e, t, a) {
      e.insertBefore(t, a);
    }
    function c1(e, t, a) {
      e.nodeType === yn ? e.parentNode.insertBefore(t, a) : e.insertBefore(t, a);
    }
    function f1(e, t) {
      e.removeChild(t);
    }
    function d1(e, t) {
      e.nodeType === yn ? e.parentNode.removeChild(t) : e.removeChild(t);
    }
    function Uy(e, t) {
      var a = t, i = 0;
      do {
        var u = a.nextSibling;
        if (e.removeChild(a), u && u.nodeType === yn) {
          var s = u.data;
          if (s === _h)
            if (i === 0) {
              e.removeChild(u), hu(t);
              return;
            } else
              i--;
          else (s === bh || s === up || s === op) && i++;
        }
        a = u;
      } while (a);
      hu(t);
    }
    function p1(e, t) {
      e.nodeType === yn ? Uy(e.parentNode, t) : e.nodeType === Or && Uy(e, t), hu(e);
    }
    function v1(e) {
      e = e;
      var t = e.style;
      typeof t.setProperty == "function" ? t.setProperty("display", "none", "important") : t.display = "none";
    }
    function h1(e) {
      e.nodeValue = "";
    }
    function m1(e, t) {
      e = e;
      var a = t[YR], i = a != null && a.hasOwnProperty("display") ? a.display : null;
      e.style.display = sc("display", i);
    }
    function y1(e, t) {
      e.nodeValue = t;
    }
    function g1(e) {
      e.nodeType === Or ? e.textContent = "" : e.nodeType === ki && e.documentElement && e.removeChild(e.documentElement);
    }
    function S1(e, t, a) {
      return e.nodeType !== Or || t.toLowerCase() !== e.nodeName.toLowerCase() ? null : e;
    }
    function E1(e, t) {
      return t === "" || e.nodeType !== Di ? null : e;
    }
    function C1(e) {
      return e.nodeType !== yn ? null : e;
    }
    function FE(e) {
      return e.data === up;
    }
    function Ay(e) {
      return e.data === op;
    }
    function T1(e) {
      var t = e.nextSibling && e.nextSibling.dataset, a, i, u;
      return t && (a = t.dgst, i = t.msg, u = t.stck), {
        message: i,
        digest: a,
        stack: u
      };
    }
    function R1(e, t) {
      e._reactRetry = t;
    }
    function Dh(e) {
      for (; e != null; e = e.nextSibling) {
        var t = e.nodeType;
        if (t === Or || t === Di)
          break;
        if (t === yn) {
          var a = e.data;
          if (a === bh || a === op || a === up)
            break;
          if (a === _h)
            return null;
        }
      }
      return e;
    }
    function sp(e) {
      return Dh(e.nextSibling);
    }
    function w1(e) {
      return Dh(e.firstChild);
    }
    function x1(e) {
      return Dh(e.firstChild);
    }
    function b1(e) {
      return Dh(e.nextSibling);
    }
    function _1(e, t, a, i, u, s, f) {
      fp(s, e), jy(e, a);
      var p;
      {
        var v = u;
        p = v.namespace;
      }
      var y = (s.mode & Ze) !== xe;
      return AR(e, t, a, p, i, y, f);
    }
    function D1(e, t, a, i) {
      return fp(a, e), a.mode & Ze, HR(e, t);
    }
    function k1(e, t) {
      fp(t, e);
    }
    function O1(e) {
      for (var t = e.nextSibling, a = 0; t; ) {
        if (t.nodeType === yn) {
          var i = t.data;
          if (i === _h) {
            if (a === 0)
              return sp(t);
            a--;
          } else (i === bh || i === op || i === up) && a++;
        }
        t = t.nextSibling;
      }
      return null;
    }
    function jE(e) {
      for (var t = e.previousSibling, a = 0; t; ) {
        if (t.nodeType === yn) {
          var i = t.data;
          if (i === bh || i === op || i === up) {
            if (a === 0)
              return t;
            a--;
          } else i === _h && a++;
        }
        t = t.previousSibling;
      }
      return null;
    }
    function L1(e) {
      hu(e);
    }
    function N1(e) {
      hu(e);
    }
    function M1(e) {
      return e !== "head" && e !== "body";
    }
    function z1(e, t, a, i) {
      var u = !0;
      Rh(t.nodeValue, a, i, u);
    }
    function U1(e, t, a, i, u, s) {
      if (t[xh] !== !0) {
        var f = !0;
        Rh(i.nodeValue, u, s, f);
      }
    }
    function A1(e, t) {
      t.nodeType === Or ? by(e, t) : t.nodeType === yn || _y(e, t);
    }
    function H1(e, t) {
      {
        var a = e.parentNode;
        a !== null && (t.nodeType === Or ? by(a, t) : t.nodeType === yn || _y(a, t));
      }
    }
    function F1(e, t, a, i, u) {
      (u || t[xh] !== !0) && (i.nodeType === Or ? by(a, i) : i.nodeType === yn || _y(a, i));
    }
    function j1(e, t, a) {
      Dy(e, t);
    }
    function V1(e, t) {
      ky(e, t);
    }
    function P1(e, t, a) {
      {
        var i = e.parentNode;
        i !== null && Dy(i, t);
      }
    }
    function B1(e, t) {
      {
        var a = e.parentNode;
        a !== null && ky(a, t);
      }
    }
    function $1(e, t, a, i, u, s) {
      (s || t[xh] !== !0) && Dy(a, i);
    }
    function Y1(e, t, a, i, u) {
      (u || t[xh] !== !0) && ky(a, i);
    }
    function I1(e) {
      S("An error occurred during hydration. The server HTML was replaced with client content in <%s>.", e.nodeName.toLowerCase());
    }
    function Q1(e) {
      tp(e);
    }
    var gf = Math.random().toString(36).slice(2), Sf = "__reactFiber$" + gf, Hy = "__reactProps$" + gf, cp = "__reactContainer$" + gf, Fy = "__reactEvents$" + gf, W1 = "__reactListeners$" + gf, G1 = "__reactHandles$" + gf;
    function q1(e) {
      delete e[Sf], delete e[Hy], delete e[Fy], delete e[W1], delete e[G1];
    }
    function fp(e, t) {
      t[Sf] = e;
    }
    function kh(e, t) {
      t[cp] = e;
    }
    function VE(e) {
      e[cp] = null;
    }
    function dp(e) {
      return !!e[cp];
    }
    function Hs(e) {
      var t = e[Sf];
      if (t)
        return t;
      for (var a = e.parentNode; a; ) {
        if (t = a[cp] || a[Sf], t) {
          var i = t.alternate;
          if (t.child !== null || i !== null && i.child !== null)
            for (var u = jE(e); u !== null; ) {
              var s = u[Sf];
              if (s)
                return s;
              u = jE(u);
            }
          return t;
        }
        e = a, a = e.parentNode;
      }
      return null;
    }
    function mo(e) {
      var t = e[Sf] || e[cp];
      return t && (t.tag === te || t.tag === Ue || t.tag === Te || t.tag === ee) ? t : null;
    }
    function Ef(e) {
      if (e.tag === te || e.tag === Ue)
        return e.stateNode;
      throw new Error("getNodeFromInstance: Invalid argument.");
    }
    function Oh(e) {
      return e[Hy] || null;
    }
    function jy(e, t) {
      e[Hy] = t;
    }
    function X1(e) {
      var t = e[Fy];
      return t === void 0 && (t = e[Fy] = /* @__PURE__ */ new Set()), t;
    }
    var PE = {}, BE = U.ReactDebugCurrentFrame;
    function Lh(e) {
      if (e) {
        var t = e._owner, a = wi(e.type, e._source, t ? t.type : null);
        BE.setExtraStackFrame(a);
      } else
        BE.setExtraStackFrame(null);
    }
    function Vi(e, t, a, i, u) {
      {
        var s = Function.call.bind(oa);
        for (var f in e)
          if (s(e, f)) {
            var p = void 0;
            try {
              if (typeof e[f] != "function") {
                var v = Error((i || "React class") + ": " + a + " type `" + f + "` is invalid; it must be a function, usually from the `prop-types` package, but received `" + typeof e[f] + "`.This often happens because of typos such as `PropTypes.function` instead of `PropTypes.func`.");
                throw v.name = "Invariant Violation", v;
              }
              p = e[f](t, f, i, a, null, "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED");
            } catch (y) {
              p = y;
            }
            p && !(p instanceof Error) && (Lh(u), S("%s: type specification of %s `%s` is invalid; the type checker function must return `null` or an `Error` but returned a %s. You may have forgotten to pass an argument to the type checker creator (arrayOf, instanceOf, objectOf, oneOf, oneOfType, and shape all require an argument).", i || "React class", a, f, typeof p), Lh(null)), p instanceof Error && !(p.message in PE) && (PE[p.message] = !0, Lh(u), S("Failed %s type: %s", a, p.message), Lh(null));
          }
      }
    }
    var Vy = [], Nh;
    Nh = [];
    var Cu = -1;
    function yo(e) {
      return {
        current: e
      };
    }
    function Pr(e, t) {
      if (Cu < 0) {
        S("Unexpected pop.");
        return;
      }
      t !== Nh[Cu] && S("Unexpected Fiber popped."), e.current = Vy[Cu], Vy[Cu] = null, Nh[Cu] = null, Cu--;
    }
    function Br(e, t, a) {
      Cu++, Vy[Cu] = e.current, Nh[Cu] = a, e.current = t;
    }
    var Py;
    Py = {};
    var Ba = {};
    Object.freeze(Ba);
    var Tu = yo(Ba), Ol = yo(!1), By = Ba;
    function Cf(e, t, a) {
      return a && Ll(t) ? By : Tu.current;
    }
    function $E(e, t, a) {
      {
        var i = e.stateNode;
        i.__reactInternalMemoizedUnmaskedChildContext = t, i.__reactInternalMemoizedMaskedChildContext = a;
      }
    }
    function Tf(e, t) {
      {
        var a = e.type, i = a.contextTypes;
        if (!i)
          return Ba;
        var u = e.stateNode;
        if (u && u.__reactInternalMemoizedUnmaskedChildContext === t)
          return u.__reactInternalMemoizedMaskedChildContext;
        var s = {};
        for (var f in i)
          s[f] = t[f];
        {
          var p = Be(e) || "Unknown";
          Vi(i, s, "context", p);
        }
        return u && $E(e, t, s), s;
      }
    }
    function Mh() {
      return Ol.current;
    }
    function Ll(e) {
      {
        var t = e.childContextTypes;
        return t != null;
      }
    }
    function zh(e) {
      Pr(Ol, e), Pr(Tu, e);
    }
    function $y(e) {
      Pr(Ol, e), Pr(Tu, e);
    }
    function YE(e, t, a) {
      {
        if (Tu.current !== Ba)
          throw new Error("Unexpected context found on stack. This error is likely caused by a bug in React. Please file an issue.");
        Br(Tu, t, e), Br(Ol, a, e);
      }
    }
    function IE(e, t, a) {
      {
        var i = e.stateNode, u = t.childContextTypes;
        if (typeof i.getChildContext != "function") {
          {
            var s = Be(e) || "Unknown";
            Py[s] || (Py[s] = !0, S("%s.childContextTypes is specified but there is no getChildContext() method on the instance. You can either define getChildContext() on %s or remove childContextTypes from it.", s, s));
          }
          return a;
        }
        var f = i.getChildContext();
        for (var p in f)
          if (!(p in u))
            throw new Error((Be(e) || "Unknown") + '.getChildContext(): key "' + p + '" is not defined in childContextTypes.');
        {
          var v = Be(e) || "Unknown";
          Vi(u, f, "child context", v);
        }
        return lt({}, a, f);
      }
    }
    function Uh(e) {
      {
        var t = e.stateNode, a = t && t.__reactInternalMemoizedMergedChildContext || Ba;
        return By = Tu.current, Br(Tu, a, e), Br(Ol, Ol.current, e), !0;
      }
    }
    function QE(e, t, a) {
      {
        var i = e.stateNode;
        if (!i)
          throw new Error("Expected to have an instance by this point. This error is likely caused by a bug in React. Please file an issue.");
        if (a) {
          var u = IE(e, t, By);
          i.__reactInternalMemoizedMergedChildContext = u, Pr(Ol, e), Pr(Tu, e), Br(Tu, u, e), Br(Ol, a, e);
        } else
          Pr(Ol, e), Br(Ol, a, e);
      }
    }
    function K1(e) {
      {
        if (!tu(e) || e.tag !== J)
          throw new Error("Expected subtree parent to be a mounted class component. This error is likely caused by a bug in React. Please file an issue.");
        var t = e;
        do {
          switch (t.tag) {
            case ee:
              return t.stateNode.context;
            case J: {
              var a = t.type;
              if (Ll(a))
                return t.stateNode.__reactInternalMemoizedMergedChildContext;
              break;
            }
          }
          t = t.return;
        } while (t !== null);
        throw new Error("Found unexpected detached subtree parent. This error is likely caused by a bug in React. Please file an issue.");
      }
    }
    var go = 0, Ah = 1, Ru = null, Yy = !1, Iy = !1;
    function WE(e) {
      Ru === null ? Ru = [e] : Ru.push(e);
    }
    function Z1(e) {
      Yy = !0, WE(e);
    }
    function GE() {
      Yy && So();
    }
    function So() {
      if (!Iy && Ru !== null) {
        Iy = !0;
        var e = 0, t = Ta();
        try {
          var a = !0, i = Ru;
          for (Tn(pr); e < i.length; e++) {
            var u = i[e];
            do
              u = u(a);
            while (u !== null);
          }
          Ru = null, Yy = !1;
        } catch (s) {
          throw Ru !== null && (Ru = Ru.slice(e + 1)), hd(ns, So), s;
        } finally {
          Tn(t), Iy = !1;
        }
      }
      return null;
    }
    var Rf = [], wf = 0, Hh = null, Fh = 0, si = [], ci = 0, Fs = null, wu = 1, xu = "";
    function J1(e) {
      return Vs(), (e.flags & Ja) !== we;
    }
    function ew(e) {
      return Vs(), Fh;
    }
    function tw() {
      var e = xu, t = wu, a = t & ~nw(t);
      return a.toString(32) + e;
    }
    function js(e, t) {
      Vs(), Rf[wf++] = Fh, Rf[wf++] = Hh, Hh = e, Fh = t;
    }
    function qE(e, t, a) {
      Vs(), si[ci++] = wu, si[ci++] = xu, si[ci++] = Fs, Fs = e;
      var i = wu, u = xu, s = jh(i) - 1, f = i & ~(1 << s), p = a + 1, v = jh(t) + s;
      if (v > 30) {
        var y = s - s % 5, g = (1 << y) - 1, x = (f & g).toString(32), R = f >> y, L = s - y, z = jh(t) + L, H = p << L, ie = H | R, _e = x + u;
        wu = 1 << z | ie, xu = _e;
      } else {
        var ge = p << s, yt = ge | f, ot = u;
        wu = 1 << v | yt, xu = ot;
      }
    }
    function Qy(e) {
      Vs();
      var t = e.return;
      if (t !== null) {
        var a = 1, i = 0;
        js(e, a), qE(e, a, i);
      }
    }
    function jh(e) {
      return 32 - En(e);
    }
    function nw(e) {
      return 1 << jh(e) - 1;
    }
    function Wy(e) {
      for (; e === Hh; )
        Hh = Rf[--wf], Rf[wf] = null, Fh = Rf[--wf], Rf[wf] = null;
      for (; e === Fs; )
        Fs = si[--ci], si[ci] = null, xu = si[--ci], si[ci] = null, wu = si[--ci], si[ci] = null;
    }
    function rw() {
      return Vs(), Fs !== null ? {
        id: wu,
        overflow: xu
      } : null;
    }
    function aw(e, t) {
      Vs(), si[ci++] = wu, si[ci++] = xu, si[ci++] = Fs, wu = t.id, xu = t.overflow, Fs = e;
    }
    function Vs() {
      gr() || S("Expected to be hydrating. This is a bug in React. Please file an issue.");
    }
    var yr = null, fi = null, Pi = !1, Ps = !1, Eo = null;
    function iw() {
      Pi && S("We should not be hydrating here. This is a bug in React. Please file a bug.");
    }
    function XE() {
      Ps = !0;
    }
    function lw() {
      return Ps;
    }
    function uw(e) {
      var t = e.stateNode.containerInfo;
      return fi = x1(t), yr = e, Pi = !0, Eo = null, Ps = !1, !0;
    }
    function ow(e, t, a) {
      return fi = b1(t), yr = e, Pi = !0, Eo = null, Ps = !1, a !== null && aw(e, a), !0;
    }
    function KE(e, t) {
      switch (e.tag) {
        case ee: {
          A1(e.stateNode.containerInfo, t);
          break;
        }
        case te: {
          var a = (e.mode & Ze) !== xe;
          F1(
            e.type,
            e.memoizedProps,
            e.stateNode,
            t,
            // TODO: Delete this argument when we remove the legacy root API.
            a
          );
          break;
        }
        case Te: {
          var i = e.memoizedState;
          i.dehydrated !== null && H1(i.dehydrated, t);
          break;
        }
      }
    }
    function ZE(e, t) {
      KE(e, t);
      var a = d_();
      a.stateNode = t, a.return = e;
      var i = e.deletions;
      i === null ? (e.deletions = [a], e.flags |= ha) : i.push(a);
    }
    function Gy(e, t) {
      {
        if (Ps)
          return;
        switch (e.tag) {
          case ee: {
            var a = e.stateNode.containerInfo;
            switch (t.tag) {
              case te:
                var i = t.type;
                t.pendingProps, j1(a, i);
                break;
              case Ue:
                var u = t.pendingProps;
                V1(a, u);
                break;
            }
            break;
          }
          case te: {
            var s = e.type, f = e.memoizedProps, p = e.stateNode;
            switch (t.tag) {
              case te: {
                var v = t.type, y = t.pendingProps, g = (e.mode & Ze) !== xe;
                $1(
                  s,
                  f,
                  p,
                  v,
                  y,
                  // TODO: Delete this argument when we remove the legacy root API.
                  g
                );
                break;
              }
              case Ue: {
                var x = t.pendingProps, R = (e.mode & Ze) !== xe;
                Y1(
                  s,
                  f,
                  p,
                  x,
                  // TODO: Delete this argument when we remove the legacy root API.
                  R
                );
                break;
              }
            }
            break;
          }
          case Te: {
            var L = e.memoizedState, z = L.dehydrated;
            if (z !== null) switch (t.tag) {
              case te:
                var H = t.type;
                t.pendingProps, P1(z, H);
                break;
              case Ue:
                var ie = t.pendingProps;
                B1(z, ie);
                break;
            }
            break;
          }
          default:
            return;
        }
      }
    }
    function JE(e, t) {
      t.flags = t.flags & ~Nr | tn, Gy(e, t);
    }
    function eC(e, t) {
      switch (e.tag) {
        case te: {
          var a = e.type;
          e.pendingProps;
          var i = S1(t, a);
          return i !== null ? (e.stateNode = i, yr = e, fi = w1(i), !0) : !1;
        }
        case Ue: {
          var u = e.pendingProps, s = E1(t, u);
          return s !== null ? (e.stateNode = s, yr = e, fi = null, !0) : !1;
        }
        case Te: {
          var f = C1(t);
          if (f !== null) {
            var p = {
              dehydrated: f,
              treeContext: rw(),
              retryLane: Ar
            };
            e.memoizedState = p;
            var v = p_(f);
            return v.return = e, e.child = v, yr = e, fi = null, !0;
          }
          return !1;
        }
        default:
          return !1;
      }
    }
    function qy(e) {
      return (e.mode & Ze) !== xe && (e.flags & Ee) === we;
    }
    function Xy(e) {
      throw new Error("Hydration failed because the initial UI does not match what was rendered on the server.");
    }
    function Ky(e) {
      if (Pi) {
        var t = fi;
        if (!t) {
          qy(e) && (Gy(yr, e), Xy()), JE(yr, e), Pi = !1, yr = e;
          return;
        }
        var a = t;
        if (!eC(e, t)) {
          qy(e) && (Gy(yr, e), Xy()), t = sp(a);
          var i = yr;
          if (!t || !eC(e, t)) {
            JE(yr, e), Pi = !1, yr = e;
            return;
          }
          ZE(i, a);
        }
      }
    }
    function sw(e, t, a) {
      var i = e.stateNode, u = !Ps, s = _1(i, e.type, e.memoizedProps, t, a, e, u);
      return e.updateQueue = s, s !== null;
    }
    function cw(e) {
      var t = e.stateNode, a = e.memoizedProps, i = D1(t, a, e);
      if (i) {
        var u = yr;
        if (u !== null)
          switch (u.tag) {
            case ee: {
              var s = u.stateNode.containerInfo, f = (u.mode & Ze) !== xe;
              z1(
                s,
                t,
                a,
                // TODO: Delete this argument when we remove the legacy root API.
                f
              );
              break;
            }
            case te: {
              var p = u.type, v = u.memoizedProps, y = u.stateNode, g = (u.mode & Ze) !== xe;
              U1(
                p,
                v,
                y,
                t,
                a,
                // TODO: Delete this argument when we remove the legacy root API.
                g
              );
              break;
            }
          }
      }
      return i;
    }
    function fw(e) {
      var t = e.memoizedState, a = t !== null ? t.dehydrated : null;
      if (!a)
        throw new Error("Expected to have a hydrated suspense instance. This error is likely caused by a bug in React. Please file an issue.");
      k1(a, e);
    }
    function dw(e) {
      var t = e.memoizedState, a = t !== null ? t.dehydrated : null;
      if (!a)
        throw new Error("Expected to have a hydrated suspense instance. This error is likely caused by a bug in React. Please file an issue.");
      return O1(a);
    }
    function tC(e) {
      for (var t = e.return; t !== null && t.tag !== te && t.tag !== ee && t.tag !== Te; )
        t = t.return;
      yr = t;
    }
    function Vh(e) {
      if (e !== yr)
        return !1;
      if (!Pi)
        return tC(e), Pi = !0, !1;
      if (e.tag !== ee && (e.tag !== te || M1(e.type) && !Ny(e.type, e.memoizedProps))) {
        var t = fi;
        if (t)
          if (qy(e))
            nC(e), Xy();
          else
            for (; t; )
              ZE(e, t), t = sp(t);
      }
      return tC(e), e.tag === Te ? fi = dw(e) : fi = yr ? sp(e.stateNode) : null, !0;
    }
    function pw() {
      return Pi && fi !== null;
    }
    function nC(e) {
      for (var t = fi; t; )
        KE(e, t), t = sp(t);
    }
    function xf() {
      yr = null, fi = null, Pi = !1, Ps = !1;
    }
    function rC() {
      Eo !== null && (X0(Eo), Eo = null);
    }
    function gr() {
      return Pi;
    }
    function Zy(e) {
      Eo === null ? Eo = [e] : Eo.push(e);
    }
    var vw = U.ReactCurrentBatchConfig, hw = null;
    function mw() {
      return vw.transition;
    }
    var Bi = {
      recordUnsafeLifecycleWarnings: function(e, t) {
      },
      flushPendingUnsafeLifecycleWarnings: function() {
      },
      recordLegacyContextWarning: function(e, t) {
      },
      flushLegacyContextWarning: function() {
      },
      discardPendingWarnings: function() {
      }
    };
    {
      var yw = function(e) {
        for (var t = null, a = e; a !== null; )
          a.mode & At && (t = a), a = a.return;
        return t;
      }, Bs = function(e) {
        var t = [];
        return e.forEach(function(a) {
          t.push(a);
        }), t.sort().join(", ");
      }, pp = [], vp = [], hp = [], mp = [], yp = [], gp = [], $s = /* @__PURE__ */ new Set();
      Bi.recordUnsafeLifecycleWarnings = function(e, t) {
        $s.has(e.type) || (typeof t.componentWillMount == "function" && // Don't warn about react-lifecycles-compat polyfilled components.
        t.componentWillMount.__suppressDeprecationWarning !== !0 && pp.push(e), e.mode & At && typeof t.UNSAFE_componentWillMount == "function" && vp.push(e), typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps.__suppressDeprecationWarning !== !0 && hp.push(e), e.mode & At && typeof t.UNSAFE_componentWillReceiveProps == "function" && mp.push(e), typeof t.componentWillUpdate == "function" && t.componentWillUpdate.__suppressDeprecationWarning !== !0 && yp.push(e), e.mode & At && typeof t.UNSAFE_componentWillUpdate == "function" && gp.push(e));
      }, Bi.flushPendingUnsafeLifecycleWarnings = function() {
        var e = /* @__PURE__ */ new Set();
        pp.length > 0 && (pp.forEach(function(R) {
          e.add(Be(R) || "Component"), $s.add(R.type);
        }), pp = []);
        var t = /* @__PURE__ */ new Set();
        vp.length > 0 && (vp.forEach(function(R) {
          t.add(Be(R) || "Component"), $s.add(R.type);
        }), vp = []);
        var a = /* @__PURE__ */ new Set();
        hp.length > 0 && (hp.forEach(function(R) {
          a.add(Be(R) || "Component"), $s.add(R.type);
        }), hp = []);
        var i = /* @__PURE__ */ new Set();
        mp.length > 0 && (mp.forEach(function(R) {
          i.add(Be(R) || "Component"), $s.add(R.type);
        }), mp = []);
        var u = /* @__PURE__ */ new Set();
        yp.length > 0 && (yp.forEach(function(R) {
          u.add(Be(R) || "Component"), $s.add(R.type);
        }), yp = []);
        var s = /* @__PURE__ */ new Set();
        if (gp.length > 0 && (gp.forEach(function(R) {
          s.add(Be(R) || "Component"), $s.add(R.type);
        }), gp = []), t.size > 0) {
          var f = Bs(t);
          S(`Using UNSAFE_componentWillMount in strict mode is not recommended and may indicate bugs in your code. See https://reactjs.org/link/unsafe-component-lifecycles for details.

* Move code with side effects to componentDidMount, and set initial state in the constructor.

Please update the following components: %s`, f);
        }
        if (i.size > 0) {
          var p = Bs(i);
          S(`Using UNSAFE_componentWillReceiveProps in strict mode is not recommended and may indicate bugs in your code. See https://reactjs.org/link/unsafe-component-lifecycles for details.

* Move data fetching code or side effects to componentDidUpdate.
* If you're updating state whenever props change, refactor your code to use memoization techniques or move it to static getDerivedStateFromProps. Learn more at: https://reactjs.org/link/derived-state

Please update the following components: %s`, p);
        }
        if (s.size > 0) {
          var v = Bs(s);
          S(`Using UNSAFE_componentWillUpdate in strict mode is not recommended and may indicate bugs in your code. See https://reactjs.org/link/unsafe-component-lifecycles for details.

* Move data fetching code or side effects to componentDidUpdate.

Please update the following components: %s`, v);
        }
        if (e.size > 0) {
          var y = Bs(e);
          qe(`componentWillMount has been renamed, and is not recommended for use. See https://reactjs.org/link/unsafe-component-lifecycles for details.

* Move code with side effects to componentDidMount, and set initial state in the constructor.
* Rename componentWillMount to UNSAFE_componentWillMount to suppress this warning in non-strict mode. In React 18.x, only the UNSAFE_ name will work. To rename all deprecated lifecycles to their new names, you can run \`npx react-codemod rename-unsafe-lifecycles\` in your project source folder.

Please update the following components: %s`, y);
        }
        if (a.size > 0) {
          var g = Bs(a);
          qe(`componentWillReceiveProps has been renamed, and is not recommended for use. See https://reactjs.org/link/unsafe-component-lifecycles for details.

* Move data fetching code or side effects to componentDidUpdate.
* If you're updating state whenever props change, refactor your code to use memoization techniques or move it to static getDerivedStateFromProps. Learn more at: https://reactjs.org/link/derived-state
* Rename componentWillReceiveProps to UNSAFE_componentWillReceiveProps to suppress this warning in non-strict mode. In React 18.x, only the UNSAFE_ name will work. To rename all deprecated lifecycles to their new names, you can run \`npx react-codemod rename-unsafe-lifecycles\` in your project source folder.

Please update the following components: %s`, g);
        }
        if (u.size > 0) {
          var x = Bs(u);
          qe(`componentWillUpdate has been renamed, and is not recommended for use. See https://reactjs.org/link/unsafe-component-lifecycles for details.

* Move data fetching code or side effects to componentDidUpdate.
* Rename componentWillUpdate to UNSAFE_componentWillUpdate to suppress this warning in non-strict mode. In React 18.x, only the UNSAFE_ name will work. To rename all deprecated lifecycles to their new names, you can run \`npx react-codemod rename-unsafe-lifecycles\` in your project source folder.

Please update the following components: %s`, x);
        }
      };
      var Ph = /* @__PURE__ */ new Map(), aC = /* @__PURE__ */ new Set();
      Bi.recordLegacyContextWarning = function(e, t) {
        var a = yw(e);
        if (a === null) {
          S("Expected to find a StrictMode component in a strict mode tree. This error is likely caused by a bug in React. Please file an issue.");
          return;
        }
        if (!aC.has(e.type)) {
          var i = Ph.get(a);
          (e.type.contextTypes != null || e.type.childContextTypes != null || t !== null && typeof t.getChildContext == "function") && (i === void 0 && (i = [], Ph.set(a, i)), i.push(e));
        }
      }, Bi.flushLegacyContextWarning = function() {
        Ph.forEach(function(e, t) {
          if (e.length !== 0) {
            var a = e[0], i = /* @__PURE__ */ new Set();
            e.forEach(function(s) {
              i.add(Be(s) || "Component"), aC.add(s.type);
            });
            var u = Bs(i);
            try {
              Mt(a), S(`Legacy context API has been detected within a strict-mode tree.

The old API will be supported in all 16.x releases, but applications using it should migrate to the new version.

Please update the following components: %s

Learn more about this warning here: https://reactjs.org/link/legacy-context`, u);
            } finally {
              Qt();
            }
          }
        });
      }, Bi.discardPendingWarnings = function() {
        pp = [], vp = [], hp = [], mp = [], yp = [], gp = [], Ph = /* @__PURE__ */ new Map();
      };
    }
    var Jy, eg, tg, ng, rg, iC = function(e, t) {
    };
    Jy = !1, eg = !1, tg = {}, ng = {}, rg = {}, iC = function(e, t) {
      if (!(e === null || typeof e != "object") && !(!e._store || e._store.validated || e.key != null)) {
        if (typeof e._store != "object")
          throw new Error("React Component in warnForMissingKey should have a _store. This error is likely caused by a bug in React. Please file an issue.");
        e._store.validated = !0;
        var a = Be(t) || "Component";
        ng[a] || (ng[a] = !0, S('Each child in a list should have a unique "key" prop. See https://reactjs.org/link/warning-keys for more information.'));
      }
    };
    function gw(e) {
      return e.prototype && e.prototype.isReactComponent;
    }
    function Sp(e, t, a) {
      var i = a.ref;
      if (i !== null && typeof i != "function" && typeof i != "object") {
        if ((e.mode & At || P) && // We warn in ReactElement.js if owner and self are equal for string refs
        // because these cannot be automatically converted to an arrow function
        // using a codemod. Therefore, we don't have to warn about string refs again.
        !(a._owner && a._self && a._owner.stateNode !== a._self) && // Will already throw with "Function components cannot have string refs"
        !(a._owner && a._owner.tag !== J) && // Will already warn with "Function components cannot be given refs"
        !(typeof a.type == "function" && !gw(a.type)) && // Will already throw with "Element ref was specified as a string (someStringRef) but no owner was set"
        a._owner) {
          var u = Be(e) || "Component";
          tg[u] || (S('Component "%s" contains the string ref "%s". Support for string refs will be removed in a future major release. We recommend using useRef() or createRef() instead. Learn more about using refs safely here: https://reactjs.org/link/strict-mode-string-ref', u, i), tg[u] = !0);
        }
        if (a._owner) {
          var s = a._owner, f;
          if (s) {
            var p = s;
            if (p.tag !== J)
              throw new Error("Function components cannot have string refs. We recommend using useRef() instead. Learn more about using refs safely here: https://reactjs.org/link/strict-mode-string-ref");
            f = p.stateNode;
          }
          if (!f)
            throw new Error("Missing owner for string ref " + i + ". This error is likely caused by a bug in React. Please file an issue.");
          var v = f;
          Vl(i, "ref");
          var y = "" + i;
          if (t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === y)
            return t.ref;
          var g = function(x) {
            var R = v.refs;
            x === null ? delete R[y] : R[y] = x;
          };
          return g._stringRef = y, g;
        } else {
          if (typeof i != "string")
            throw new Error("Expected ref to be a function, a string, an object returned by React.createRef(), or null.");
          if (!a._owner)
            throw new Error("Element ref was specified as a string (" + i + `) but no owner was set. This could happen for one of the following reasons:
1. You may be adding a ref to a function component
2. You may be adding a ref to a component that was not created inside a component's render method
3. You have multiple copies of React loaded
See https://reactjs.org/link/refs-must-have-owner for more information.`);
        }
      }
      return i;
    }
    function Bh(e, t) {
      var a = Object.prototype.toString.call(t);
      throw new Error("Objects are not valid as a React child (found: " + (a === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : a) + "). If you meant to render a collection of children, use an array instead.");
    }
    function $h(e) {
      {
        var t = Be(e) || "Component";
        if (rg[t])
          return;
        rg[t] = !0, S("Functions are not valid as a React child. This may happen if you return a Component instead of <Component /> from render. Or maybe you meant to call this function rather than return it.");
      }
    }
    function lC(e) {
      var t = e._payload, a = e._init;
      return a(t);
    }
    function uC(e) {
      function t(D, F) {
        if (e) {
          var k = D.deletions;
          k === null ? (D.deletions = [F], D.flags |= ha) : k.push(F);
        }
      }
      function a(D, F) {
        if (!e)
          return null;
        for (var k = F; k !== null; )
          t(D, k), k = k.sibling;
        return null;
      }
      function i(D, F) {
        for (var k = /* @__PURE__ */ new Map(), W = F; W !== null; )
          W.key !== null ? k.set(W.key, W) : k.set(W.index, W), W = W.sibling;
        return k;
      }
      function u(D, F) {
        var k = Zs(D, F);
        return k.index = 0, k.sibling = null, k;
      }
      function s(D, F, k) {
        if (D.index = k, !e)
          return D.flags |= Ja, F;
        var W = D.alternate;
        if (W !== null) {
          var ce = W.index;
          return ce < F ? (D.flags |= tn, F) : ce;
        } else
          return D.flags |= tn, F;
      }
      function f(D) {
        return e && D.alternate === null && (D.flags |= tn), D;
      }
      function p(D, F, k, W) {
        if (F === null || F.tag !== Ue) {
          var ce = ZS(k, D.mode, W);
          return ce.return = D, ce;
        } else {
          var le = u(F, k);
          return le.return = D, le;
        }
      }
      function v(D, F, k, W) {
        var ce = k.type;
        if (ce === Zi)
          return g(D, F, k.props.children, W, k.key);
        if (F !== null && (F.elementType === ce || // Keep this check inline so it only runs on the false path:
        dT(F, k) || // Lazy types should reconcile their resolved type.
        // We need to do this after the Hot Reloading check above,
        // because hot reloading has different semantics than prod because
        // it doesn't resuspend. So we can't let the call below suspend.
        typeof ce == "object" && ce !== null && ce.$$typeof === Un && lC(ce) === F.type)) {
          var le = u(F, k.props);
          return le.ref = Sp(D, F, k), le.return = D, le._debugSource = k._source, le._debugOwner = k._owner, le;
        }
        var Ve = KS(k, D.mode, W);
        return Ve.ref = Sp(D, F, k), Ve.return = D, Ve;
      }
      function y(D, F, k, W) {
        if (F === null || F.tag !== se || F.stateNode.containerInfo !== k.containerInfo || F.stateNode.implementation !== k.implementation) {
          var ce = JS(k, D.mode, W);
          return ce.return = D, ce;
        } else {
          var le = u(F, k.children || []);
          return le.return = D, le;
        }
      }
      function g(D, F, k, W, ce) {
        if (F === null || F.tag !== Je) {
          var le = Lo(k, D.mode, W, ce);
          return le.return = D, le;
        } else {
          var Ve = u(F, k);
          return Ve.return = D, Ve;
        }
      }
      function x(D, F, k) {
        if (typeof F == "string" && F !== "" || typeof F == "number") {
          var W = ZS("" + F, D.mode, k);
          return W.return = D, W;
        }
        if (typeof F == "object" && F !== null) {
          switch (F.$$typeof) {
            case ca: {
              var ce = KS(F, D.mode, k);
              return ce.ref = Sp(D, null, F), ce.return = D, ce;
            }
            case Dr: {
              var le = JS(F, D.mode, k);
              return le.return = D, le;
            }
            case Un: {
              var Ve = F._payload, Ie = F._init;
              return x(D, Ie(Ve), k);
            }
          }
          if (Xe(F) || Nt(F)) {
            var Ft = Lo(F, D.mode, k, null);
            return Ft.return = D, Ft;
          }
          Bh(D, F);
        }
        return typeof F == "function" && $h(D), null;
      }
      function R(D, F, k, W) {
        var ce = F !== null ? F.key : null;
        if (typeof k == "string" && k !== "" || typeof k == "number")
          return ce !== null ? null : p(D, F, "" + k, W);
        if (typeof k == "object" && k !== null) {
          switch (k.$$typeof) {
            case ca:
              return k.key === ce ? v(D, F, k, W) : null;
            case Dr:
              return k.key === ce ? y(D, F, k, W) : null;
            case Un: {
              var le = k._payload, Ve = k._init;
              return R(D, F, Ve(le), W);
            }
          }
          if (Xe(k) || Nt(k))
            return ce !== null ? null : g(D, F, k, W, null);
          Bh(D, k);
        }
        return typeof k == "function" && $h(D), null;
      }
      function L(D, F, k, W, ce) {
        if (typeof W == "string" && W !== "" || typeof W == "number") {
          var le = D.get(k) || null;
          return p(F, le, "" + W, ce);
        }
        if (typeof W == "object" && W !== null) {
          switch (W.$$typeof) {
            case ca: {
              var Ve = D.get(W.key === null ? k : W.key) || null;
              return v(F, Ve, W, ce);
            }
            case Dr: {
              var Ie = D.get(W.key === null ? k : W.key) || null;
              return y(F, Ie, W, ce);
            }
            case Un:
              var Ft = W._payload, bt = W._init;
              return L(D, F, k, bt(Ft), ce);
          }
          if (Xe(W) || Nt(W)) {
            var Mn = D.get(k) || null;
            return g(F, Mn, W, ce, null);
          }
          Bh(F, W);
        }
        return typeof W == "function" && $h(F), null;
      }
      function z(D, F, k) {
        {
          if (typeof D != "object" || D === null)
            return F;
          switch (D.$$typeof) {
            case ca:
            case Dr:
              iC(D, k);
              var W = D.key;
              if (typeof W != "string")
                break;
              if (F === null) {
                F = /* @__PURE__ */ new Set(), F.add(W);
                break;
              }
              if (!F.has(W)) {
                F.add(W);
                break;
              }
              S("Encountered two children with the same key, `%s`. Keys should be unique so that components maintain their identity across updates. Non-unique keys may cause children to be duplicated and/or omitted — the behavior is unsupported and could change in a future version.", W);
              break;
            case Un:
              var ce = D._payload, le = D._init;
              z(le(ce), F, k);
              break;
          }
        }
        return F;
      }
      function H(D, F, k, W) {
        for (var ce = null, le = 0; le < k.length; le++) {
          var Ve = k[le];
          ce = z(Ve, ce, D);
        }
        for (var Ie = null, Ft = null, bt = F, Mn = 0, _t = 0, xn = null; bt !== null && _t < k.length; _t++) {
          bt.index > _t ? (xn = bt, bt = null) : xn = bt.sibling;
          var Yr = R(D, bt, k[_t], W);
          if (Yr === null) {
            bt === null && (bt = xn);
            break;
          }
          e && bt && Yr.alternate === null && t(D, bt), Mn = s(Yr, Mn, _t), Ft === null ? Ie = Yr : Ft.sibling = Yr, Ft = Yr, bt = xn;
        }
        if (_t === k.length) {
          if (a(D, bt), gr()) {
            var xr = _t;
            js(D, xr);
          }
          return Ie;
        }
        if (bt === null) {
          for (; _t < k.length; _t++) {
            var Ya = x(D, k[_t], W);
            Ya !== null && (Mn = s(Ya, Mn, _t), Ft === null ? Ie = Ya : Ft.sibling = Ya, Ft = Ya);
          }
          if (gr()) {
            var la = _t;
            js(D, la);
          }
          return Ie;
        }
        for (var ua = i(D, bt); _t < k.length; _t++) {
          var Ir = L(ua, D, _t, k[_t], W);
          Ir !== null && (e && Ir.alternate !== null && ua.delete(Ir.key === null ? _t : Ir.key), Mn = s(Ir, Mn, _t), Ft === null ? Ie = Ir : Ft.sibling = Ir, Ft = Ir);
        }
        if (e && ua.forEach(function(Yf) {
          return t(D, Yf);
        }), gr()) {
          var Nu = _t;
          js(D, Nu);
        }
        return Ie;
      }
      function ie(D, F, k, W) {
        var ce = Nt(k);
        if (typeof ce != "function")
          throw new Error("An object is not an iterable. This error is likely caused by a bug in React. Please file an issue.");
        {
          typeof Symbol == "function" && // $FlowFixMe Flow doesn't know about toStringTag
          k[Symbol.toStringTag] === "Generator" && (eg || S("Using Generators as children is unsupported and will likely yield unexpected results because enumerating a generator mutates it. You may convert it to an array with `Array.from()` or the `[...spread]` operator before rendering. Keep in mind you might need to polyfill these features for older browsers."), eg = !0), k.entries === ce && (Jy || S("Using Maps as children is not supported. Use an array of keyed ReactElements instead."), Jy = !0);
          var le = ce.call(k);
          if (le)
            for (var Ve = null, Ie = le.next(); !Ie.done; Ie = le.next()) {
              var Ft = Ie.value;
              Ve = z(Ft, Ve, D);
            }
        }
        var bt = ce.call(k);
        if (bt == null)
          throw new Error("An iterable object provided no iterator.");
        for (var Mn = null, _t = null, xn = F, Yr = 0, xr = 0, Ya = null, la = bt.next(); xn !== null && !la.done; xr++, la = bt.next()) {
          xn.index > xr ? (Ya = xn, xn = null) : Ya = xn.sibling;
          var ua = R(D, xn, la.value, W);
          if (ua === null) {
            xn === null && (xn = Ya);
            break;
          }
          e && xn && ua.alternate === null && t(D, xn), Yr = s(ua, Yr, xr), _t === null ? Mn = ua : _t.sibling = ua, _t = ua, xn = Ya;
        }
        if (la.done) {
          if (a(D, xn), gr()) {
            var Ir = xr;
            js(D, Ir);
          }
          return Mn;
        }
        if (xn === null) {
          for (; !la.done; xr++, la = bt.next()) {
            var Nu = x(D, la.value, W);
            Nu !== null && (Yr = s(Nu, Yr, xr), _t === null ? Mn = Nu : _t.sibling = Nu, _t = Nu);
          }
          if (gr()) {
            var Yf = xr;
            js(D, Yf);
          }
          return Mn;
        }
        for (var Kp = i(D, xn); !la.done; xr++, la = bt.next()) {
          var jl = L(Kp, D, xr, la.value, W);
          jl !== null && (e && jl.alternate !== null && Kp.delete(jl.key === null ? xr : jl.key), Yr = s(jl, Yr, xr), _t === null ? Mn = jl : _t.sibling = jl, _t = jl);
        }
        if (e && Kp.forEach(function(Y_) {
          return t(D, Y_);
        }), gr()) {
          var $_ = xr;
          js(D, $_);
        }
        return Mn;
      }
      function _e(D, F, k, W) {
        if (F !== null && F.tag === Ue) {
          a(D, F.sibling);
          var ce = u(F, k);
          return ce.return = D, ce;
        }
        a(D, F);
        var le = ZS(k, D.mode, W);
        return le.return = D, le;
      }
      function ge(D, F, k, W) {
        for (var ce = k.key, le = F; le !== null; ) {
          if (le.key === ce) {
            var Ve = k.type;
            if (Ve === Zi) {
              if (le.tag === Je) {
                a(D, le.sibling);
                var Ie = u(le, k.props.children);
                return Ie.return = D, Ie._debugSource = k._source, Ie._debugOwner = k._owner, Ie;
              }
            } else if (le.elementType === Ve || // Keep this check inline so it only runs on the false path:
            dT(le, k) || // Lazy types should reconcile their resolved type.
            // We need to do this after the Hot Reloading check above,
            // because hot reloading has different semantics than prod because
            // it doesn't resuspend. So we can't let the call below suspend.
            typeof Ve == "object" && Ve !== null && Ve.$$typeof === Un && lC(Ve) === le.type) {
              a(D, le.sibling);
              var Ft = u(le, k.props);
              return Ft.ref = Sp(D, le, k), Ft.return = D, Ft._debugSource = k._source, Ft._debugOwner = k._owner, Ft;
            }
            a(D, le);
            break;
          } else
            t(D, le);
          le = le.sibling;
        }
        if (k.type === Zi) {
          var bt = Lo(k.props.children, D.mode, W, k.key);
          return bt.return = D, bt;
        } else {
          var Mn = KS(k, D.mode, W);
          return Mn.ref = Sp(D, F, k), Mn.return = D, Mn;
        }
      }
      function yt(D, F, k, W) {
        for (var ce = k.key, le = F; le !== null; ) {
          if (le.key === ce)
            if (le.tag === se && le.stateNode.containerInfo === k.containerInfo && le.stateNode.implementation === k.implementation) {
              a(D, le.sibling);
              var Ve = u(le, k.children || []);
              return Ve.return = D, Ve;
            } else {
              a(D, le);
              break;
            }
          else
            t(D, le);
          le = le.sibling;
        }
        var Ie = JS(k, D.mode, W);
        return Ie.return = D, Ie;
      }
      function ot(D, F, k, W) {
        var ce = typeof k == "object" && k !== null && k.type === Zi && k.key === null;
        if (ce && (k = k.props.children), typeof k == "object" && k !== null) {
          switch (k.$$typeof) {
            case ca:
              return f(ge(D, F, k, W));
            case Dr:
              return f(yt(D, F, k, W));
            case Un:
              var le = k._payload, Ve = k._init;
              return ot(D, F, Ve(le), W);
          }
          if (Xe(k))
            return H(D, F, k, W);
          if (Nt(k))
            return ie(D, F, k, W);
          Bh(D, k);
        }
        return typeof k == "string" && k !== "" || typeof k == "number" ? f(_e(D, F, "" + k, W)) : (typeof k == "function" && $h(D), a(D, F));
      }
      return ot;
    }
    var bf = uC(!0), oC = uC(!1);
    function Sw(e, t) {
      if (e !== null && t.child !== e.child)
        throw new Error("Resuming work not yet implemented.");
      if (t.child !== null) {
        var a = t.child, i = Zs(a, a.pendingProps);
        for (t.child = i, i.return = t; a.sibling !== null; )
          a = a.sibling, i = i.sibling = Zs(a, a.pendingProps), i.return = t;
        i.sibling = null;
      }
    }
    function Ew(e, t) {
      for (var a = e.child; a !== null; )
        u_(a, t), a = a.sibling;
    }
    var ag = yo(null), ig;
    ig = {};
    var Yh = null, _f = null, lg = null, Ih = !1;
    function Qh() {
      Yh = null, _f = null, lg = null, Ih = !1;
    }
    function sC() {
      Ih = !0;
    }
    function cC() {
      Ih = !1;
    }
    function fC(e, t, a) {
      Br(ag, t._currentValue, e), t._currentValue = a, t._currentRenderer !== void 0 && t._currentRenderer !== null && t._currentRenderer !== ig && S("Detected multiple renderers concurrently rendering the same context provider. This is currently unsupported."), t._currentRenderer = ig;
    }
    function ug(e, t) {
      var a = ag.current;
      Pr(ag, t), e._currentValue = a;
    }
    function og(e, t, a) {
      for (var i = e; i !== null; ) {
        var u = i.alternate;
        if (vu(i.childLanes, t) ? u !== null && !vu(u.childLanes, t) && (u.childLanes = Qe(u.childLanes, t)) : (i.childLanes = Qe(i.childLanes, t), u !== null && (u.childLanes = Qe(u.childLanes, t))), i === a)
          break;
        i = i.return;
      }
      i !== a && S("Expected to find the propagation root when scheduling context work. This error is likely caused by a bug in React. Please file an issue.");
    }
    function Cw(e, t, a) {
      Tw(e, t, a);
    }
    function Tw(e, t, a) {
      var i = e.child;
      for (i !== null && (i.return = e); i !== null; ) {
        var u = void 0, s = i.dependencies;
        if (s !== null) {
          u = i.child;
          for (var f = s.firstContext; f !== null; ) {
            if (f.context === t) {
              if (i.tag === J) {
                var p = ms(a), v = bu(Vt, p);
                v.tag = Gh;
                var y = i.updateQueue;
                if (y !== null) {
                  var g = y.shared, x = g.pending;
                  x === null ? v.next = v : (v.next = x.next, x.next = v), g.pending = v;
                }
              }
              i.lanes = Qe(i.lanes, a);
              var R = i.alternate;
              R !== null && (R.lanes = Qe(R.lanes, a)), og(i.return, a, e), s.lanes = Qe(s.lanes, a);
              break;
            }
            f = f.next;
          }
        } else if (i.tag === Yt)
          u = i.type === e.type ? null : i.child;
        else if (i.tag === Oe) {
          var L = i.return;
          if (L === null)
            throw new Error("We just came from a parent so we must have had a parent. This is a bug in React.");
          L.lanes = Qe(L.lanes, a);
          var z = L.alternate;
          z !== null && (z.lanes = Qe(z.lanes, a)), og(L, a, e), u = i.sibling;
        } else
          u = i.child;
        if (u !== null)
          u.return = i;
        else
          for (u = i; u !== null; ) {
            if (u === e) {
              u = null;
              break;
            }
            var H = u.sibling;
            if (H !== null) {
              H.return = u.return, u = H;
              break;
            }
            u = u.return;
          }
        i = u;
      }
    }
    function Df(e, t) {
      Yh = e, _f = null, lg = null;
      var a = e.dependencies;
      if (a !== null) {
        var i = a.firstContext;
        i !== null && (Hr(a.lanes, t) && zp(), a.firstContext = null);
      }
    }
    function Vn(e) {
      Ih && S("Context can only be read while React is rendering. In classes, you can read it in the render method or getDerivedStateFromProps. In function components, you can read it directly in the function body, but not inside Hooks like useReducer() or useMemo().");
      var t = e._currentValue;
      if (lg !== e) {
        var a = {
          context: e,
          memoizedValue: t,
          next: null
        };
        if (_f === null) {
          if (Yh === null)
            throw new Error("Context can only be read while React is rendering. In classes, you can read it in the render method or getDerivedStateFromProps. In function components, you can read it directly in the function body, but not inside Hooks like useReducer() or useMemo().");
          _f = a, Yh.dependencies = {
            lanes: B,
            firstContext: a
          };
        } else
          _f = _f.next = a;
      }
      return t;
    }
    var Ys = null;
    function sg(e) {
      Ys === null ? Ys = [e] : Ys.push(e);
    }
    function Rw() {
      if (Ys !== null) {
        for (var e = 0; e < Ys.length; e++) {
          var t = Ys[e], a = t.interleaved;
          if (a !== null) {
            t.interleaved = null;
            var i = a.next, u = t.pending;
            if (u !== null) {
              var s = u.next;
              u.next = i, a.next = s;
            }
            t.pending = a;
          }
        }
        Ys = null;
      }
    }
    function dC(e, t, a, i) {
      var u = t.interleaved;
      return u === null ? (a.next = a, sg(t)) : (a.next = u.next, u.next = a), t.interleaved = a, Wh(e, i);
    }
    function ww(e, t, a, i) {
      var u = t.interleaved;
      u === null ? (a.next = a, sg(t)) : (a.next = u.next, u.next = a), t.interleaved = a;
    }
    function xw(e, t, a, i) {
      var u = t.interleaved;
      return u === null ? (a.next = a, sg(t)) : (a.next = u.next, u.next = a), t.interleaved = a, Wh(e, i);
    }
    function xa(e, t) {
      return Wh(e, t);
    }
    var bw = Wh;
    function Wh(e, t) {
      e.lanes = Qe(e.lanes, t);
      var a = e.alternate;
      a !== null && (a.lanes = Qe(a.lanes, t)), a === null && (e.flags & (tn | Nr)) !== we && oT(e);
      for (var i = e, u = e.return; u !== null; )
        u.childLanes = Qe(u.childLanes, t), a = u.alternate, a !== null ? a.childLanes = Qe(a.childLanes, t) : (u.flags & (tn | Nr)) !== we && oT(e), i = u, u = u.return;
      if (i.tag === ee) {
        var s = i.stateNode;
        return s;
      } else
        return null;
    }
    var pC = 0, vC = 1, Gh = 2, cg = 3, qh = !1, fg, Xh;
    fg = !1, Xh = null;
    function dg(e) {
      var t = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: {
          pending: null,
          interleaved: null,
          lanes: B
        },
        effects: null
      };
      e.updateQueue = t;
    }
    function hC(e, t) {
      var a = t.updateQueue, i = e.updateQueue;
      if (a === i) {
        var u = {
          baseState: i.baseState,
          firstBaseUpdate: i.firstBaseUpdate,
          lastBaseUpdate: i.lastBaseUpdate,
          shared: i.shared,
          effects: i.effects
        };
        t.updateQueue = u;
      }
    }
    function bu(e, t) {
      var a = {
        eventTime: e,
        lane: t,
        tag: pC,
        payload: null,
        callback: null,
        next: null
      };
      return a;
    }
    function Co(e, t, a) {
      var i = e.updateQueue;
      if (i === null)
        return null;
      var u = i.shared;
      if (Xh === u && !fg && (S("An update (setState, replaceState, or forceUpdate) was scheduled from inside an update function. Update functions should be pure, with zero side-effects. Consider using componentDidUpdate or a callback."), fg = !0), wb()) {
        var s = u.pending;
        return s === null ? t.next = t : (t.next = s.next, s.next = t), u.pending = t, bw(e, a);
      } else
        return xw(e, u, t, a);
    }
    function Kh(e, t, a) {
      var i = t.updateQueue;
      if (i !== null) {
        var u = i.shared;
        if (Nd(a)) {
          var s = u.lanes;
          s = zd(s, e.pendingLanes);
          var f = Qe(s, a);
          u.lanes = f, Jc(e, f);
        }
      }
    }
    function pg(e, t) {
      var a = e.updateQueue, i = e.alternate;
      if (i !== null) {
        var u = i.updateQueue;
        if (a === u) {
          var s = null, f = null, p = a.firstBaseUpdate;
          if (p !== null) {
            var v = p;
            do {
              var y = {
                eventTime: v.eventTime,
                lane: v.lane,
                tag: v.tag,
                payload: v.payload,
                callback: v.callback,
                next: null
              };
              f === null ? s = f = y : (f.next = y, f = y), v = v.next;
            } while (v !== null);
            f === null ? s = f = t : (f.next = t, f = t);
          } else
            s = f = t;
          a = {
            baseState: u.baseState,
            firstBaseUpdate: s,
            lastBaseUpdate: f,
            shared: u.shared,
            effects: u.effects
          }, e.updateQueue = a;
          return;
        }
      }
      var g = a.lastBaseUpdate;
      g === null ? a.firstBaseUpdate = t : g.next = t, a.lastBaseUpdate = t;
    }
    function _w(e, t, a, i, u, s) {
      switch (a.tag) {
        case vC: {
          var f = a.payload;
          if (typeof f == "function") {
            sC();
            var p = f.call(s, i, u);
            {
              if (e.mode & At) {
                nn(!0);
                try {
                  f.call(s, i, u);
                } finally {
                  nn(!1);
                }
              }
              cC();
            }
            return p;
          }
          return f;
        }
        case cg:
          e.flags = e.flags & ~An | Ee;
        case pC: {
          var v = a.payload, y;
          if (typeof v == "function") {
            sC(), y = v.call(s, i, u);
            {
              if (e.mode & At) {
                nn(!0);
                try {
                  v.call(s, i, u);
                } finally {
                  nn(!1);
                }
              }
              cC();
            }
          } else
            y = v;
          return y == null ? i : lt({}, i, y);
        }
        case Gh:
          return qh = !0, i;
      }
      return i;
    }
    function Zh(e, t, a, i) {
      var u = e.updateQueue;
      qh = !1, Xh = u.shared;
      var s = u.firstBaseUpdate, f = u.lastBaseUpdate, p = u.shared.pending;
      if (p !== null) {
        u.shared.pending = null;
        var v = p, y = v.next;
        v.next = null, f === null ? s = y : f.next = y, f = v;
        var g = e.alternate;
        if (g !== null) {
          var x = g.updateQueue, R = x.lastBaseUpdate;
          R !== f && (R === null ? x.firstBaseUpdate = y : R.next = y, x.lastBaseUpdate = v);
        }
      }
      if (s !== null) {
        var L = u.baseState, z = B, H = null, ie = null, _e = null, ge = s;
        do {
          var yt = ge.lane, ot = ge.eventTime;
          if (vu(i, yt)) {
            if (_e !== null) {
              var F = {
                eventTime: ot,
                // This update is going to be committed so we never want uncommit
                // it. Using NoLane works because 0 is a subset of all bitmasks, so
                // this will never be skipped by the check above.
                lane: Et,
                tag: ge.tag,
                payload: ge.payload,
                callback: ge.callback,
                next: null
              };
              _e = _e.next = F;
            }
            L = _w(e, u, ge, L, t, a);
            var k = ge.callback;
            if (k !== null && // If the update was already committed, we should not queue its
            // callback again.
            ge.lane !== Et) {
              e.flags |= $t;
              var W = u.effects;
              W === null ? u.effects = [ge] : W.push(ge);
            }
          } else {
            var D = {
              eventTime: ot,
              lane: yt,
              tag: ge.tag,
              payload: ge.payload,
              callback: ge.callback,
              next: null
            };
            _e === null ? (ie = _e = D, H = L) : _e = _e.next = D, z = Qe(z, yt);
          }
          if (ge = ge.next, ge === null) {
            if (p = u.shared.pending, p === null)
              break;
            var ce = p, le = ce.next;
            ce.next = null, ge = le, u.lastBaseUpdate = ce, u.shared.pending = null;
          }
        } while (!0);
        _e === null && (H = L), u.baseState = H, u.firstBaseUpdate = ie, u.lastBaseUpdate = _e;
        var Ve = u.shared.interleaved;
        if (Ve !== null) {
          var Ie = Ve;
          do
            z = Qe(z, Ie.lane), Ie = Ie.next;
          while (Ie !== Ve);
        } else s === null && (u.shared.lanes = B);
        Qp(z), e.lanes = z, e.memoizedState = L;
      }
      Xh = null;
    }
    function Dw(e, t) {
      if (typeof e != "function")
        throw new Error("Invalid argument passed as callback. Expected a function. Instead " + ("received: " + e));
      e.call(t);
    }
    function mC() {
      qh = !1;
    }
    function Jh() {
      return qh;
    }
    function yC(e, t, a) {
      var i = t.effects;
      if (t.effects = null, i !== null)
        for (var u = 0; u < i.length; u++) {
          var s = i[u], f = s.callback;
          f !== null && (s.callback = null, Dw(f, a));
        }
    }
    var Ep = {}, To = yo(Ep), Cp = yo(Ep), em = yo(Ep);
    function tm(e) {
      if (e === Ep)
        throw new Error("Expected host context to exist. This error is likely caused by a bug in React. Please file an issue.");
      return e;
    }
    function gC() {
      var e = tm(em.current);
      return e;
    }
    function vg(e, t) {
      Br(em, t, e), Br(Cp, e, e), Br(To, Ep, e);
      var a = IR(t);
      Pr(To, e), Br(To, a, e);
    }
    function kf(e) {
      Pr(To, e), Pr(Cp, e), Pr(em, e);
    }
    function hg() {
      var e = tm(To.current);
      return e;
    }
    function SC(e) {
      tm(em.current);
      var t = tm(To.current), a = QR(t, e.type);
      t !== a && (Br(Cp, e, e), Br(To, a, e));
    }
    function mg(e) {
      Cp.current === e && (Pr(To, e), Pr(Cp, e));
    }
    var kw = 0, EC = 1, CC = 1, Tp = 2, $i = yo(kw);
    function yg(e, t) {
      return (e & t) !== 0;
    }
    function Of(e) {
      return e & EC;
    }
    function gg(e, t) {
      return e & EC | t;
    }
    function Ow(e, t) {
      return e | t;
    }
    function Ro(e, t) {
      Br($i, t, e);
    }
    function Lf(e) {
      Pr($i, e);
    }
    function Lw(e, t) {
      var a = e.memoizedState;
      return a !== null ? a.dehydrated !== null : (e.memoizedProps, !0);
    }
    function nm(e) {
      for (var t = e; t !== null; ) {
        if (t.tag === Te) {
          var a = t.memoizedState;
          if (a !== null) {
            var i = a.dehydrated;
            if (i === null || FE(i) || Ay(i))
              return t;
          }
        } else if (t.tag === De && // revealOrder undefined can't be trusted because it don't
        // keep track of whether it suspended or not.
        t.memoizedProps.revealOrder !== void 0) {
          var u = (t.flags & Ee) !== we;
          if (u)
            return t;
        } else if (t.child !== null) {
          t.child.return = t, t = t.child;
          continue;
        }
        if (t === e)
          return null;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e)
            return null;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
      return null;
    }
    var ba = (
      /*   */
      0
    ), Wn = (
      /* */
      1
    ), Nl = (
      /*  */
      2
    ), Gn = (
      /*    */
      4
    ), Sr = (
      /*   */
      8
    ), Sg = [];
    function Eg() {
      for (var e = 0; e < Sg.length; e++) {
        var t = Sg[e];
        t._workInProgressVersionPrimary = null;
      }
      Sg.length = 0;
    }
    function Nw(e, t) {
      var a = t._getVersion, i = a(t._source);
      e.mutableSourceEagerHydrationData == null ? e.mutableSourceEagerHydrationData = [t, i] : e.mutableSourceEagerHydrationData.push(t, i);
    }
    var oe = U.ReactCurrentDispatcher, Rp = U.ReactCurrentBatchConfig, Cg, Nf;
    Cg = /* @__PURE__ */ new Set();
    var Is = B, Ht = null, qn = null, Xn = null, rm = !1, wp = !1, xp = 0, Mw = 0, zw = 25, V = null, di = null, wo = -1, Tg = !1;
    function kt() {
      {
        var e = V;
        di === null ? di = [e] : di.push(e);
      }
    }
    function Z() {
      {
        var e = V;
        di !== null && (wo++, di[wo] !== e && Uw(e));
      }
    }
    function Mf(e) {
      e != null && !Xe(e) && S("%s received a final argument that is not an array (instead, received `%s`). When specified, the final argument must be an array.", V, typeof e);
    }
    function Uw(e) {
      {
        var t = Be(Ht);
        if (!Cg.has(t) && (Cg.add(t), di !== null)) {
          for (var a = "", i = 30, u = 0; u <= wo; u++) {
            for (var s = di[u], f = u === wo ? e : s, p = u + 1 + ". " + s; p.length < i; )
              p += " ";
            p += f + `
`, a += p;
          }
          S(`React has detected a change in the order of Hooks called by %s. This will lead to bugs and errors if not fixed. For more information, read the Rules of Hooks: https://reactjs.org/link/rules-of-hooks

   Previous render            Next render
   ------------------------------------------------------
%s   ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
`, t, a);
        }
      }
    }
    function $r() {
      throw new Error(`Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:
1. You might have mismatching versions of React and the renderer (such as React DOM)
2. You might be breaking the Rules of Hooks
3. You might have more than one copy of React in the same app
See https://reactjs.org/link/invalid-hook-call for tips about how to debug and fix this problem.`);
    }
    function Rg(e, t) {
      if (Tg)
        return !1;
      if (t === null)
        return S("%s received a final argument during this render, but not during the previous render. Even though the final argument is optional, its type cannot change between renders.", V), !1;
      e.length !== t.length && S(`The final argument passed to %s changed size between renders. The order and size of this array must remain constant.

Previous: %s
Incoming: %s`, V, "[" + t.join(", ") + "]", "[" + e.join(", ") + "]");
      for (var a = 0; a < t.length && a < e.length; a++)
        if (!I(e[a], t[a]))
          return !1;
      return !0;
    }
    function zf(e, t, a, i, u, s) {
      Is = s, Ht = t, di = e !== null ? e._debugHookTypes : null, wo = -1, Tg = e !== null && e.type !== t.type, t.memoizedState = null, t.updateQueue = null, t.lanes = B, e !== null && e.memoizedState !== null ? oe.current = $C : di !== null ? oe.current = BC : oe.current = PC;
      var f = a(i, u);
      if (wp) {
        var p = 0;
        do {
          if (wp = !1, xp = 0, p >= zw)
            throw new Error("Too many re-renders. React limits the number of renders to prevent an infinite loop.");
          p += 1, Tg = !1, qn = null, Xn = null, t.updateQueue = null, wo = -1, oe.current = YC, f = a(i, u);
        } while (wp);
      }
      oe.current = mm, t._debugHookTypes = di;
      var v = qn !== null && qn.next !== null;
      if (Is = B, Ht = null, qn = null, Xn = null, V = null, di = null, wo = -1, e !== null && (e.flags & Sn) !== (t.flags & Sn) && // Disable this warning in legacy mode, because legacy Suspense is weird
      // and creates false positives. To make this work in legacy mode, we'd
      // need to mark fibers that commit in an incomplete state, somehow. For
      // now I'll disable the warning that most of the bugs that would trigger
      // it are either exclusive to concurrent mode or exist in both.
      (e.mode & Ze) !== xe && S("Internal React error: Expected static flag was missing. Please notify the React team."), rm = !1, v)
        throw new Error("Rendered fewer hooks than expected. This may be caused by an accidental early return statement.");
      return f;
    }
    function Uf() {
      var e = xp !== 0;
      return xp = 0, e;
    }
    function TC(e, t, a) {
      t.updateQueue = e.updateQueue, (t.mode & wt) !== xe ? t.flags &= -50333701 : t.flags &= -2053, e.lanes = ys(e.lanes, a);
    }
    function RC() {
      if (oe.current = mm, rm) {
        for (var e = Ht.memoizedState; e !== null; ) {
          var t = e.queue;
          t !== null && (t.pending = null), e = e.next;
        }
        rm = !1;
      }
      Is = B, Ht = null, qn = null, Xn = null, di = null, wo = -1, V = null, AC = !1, wp = !1, xp = 0;
    }
    function Ml() {
      var e = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null
      };
      return Xn === null ? Ht.memoizedState = Xn = e : Xn = Xn.next = e, Xn;
    }
    function pi() {
      var e;
      if (qn === null) {
        var t = Ht.alternate;
        t !== null ? e = t.memoizedState : e = null;
      } else
        e = qn.next;
      var a;
      if (Xn === null ? a = Ht.memoizedState : a = Xn.next, a !== null)
        Xn = a, a = Xn.next, qn = e;
      else {
        if (e === null)
          throw new Error("Rendered more hooks than during the previous render.");
        qn = e;
        var i = {
          memoizedState: qn.memoizedState,
          baseState: qn.baseState,
          baseQueue: qn.baseQueue,
          queue: qn.queue,
          next: null
        };
        Xn === null ? Ht.memoizedState = Xn = i : Xn = Xn.next = i;
      }
      return Xn;
    }
    function wC() {
      return {
        lastEffect: null,
        stores: null
      };
    }
    function wg(e, t) {
      return typeof t == "function" ? t(e) : t;
    }
    function xg(e, t, a) {
      var i = Ml(), u;
      a !== void 0 ? u = a(t) : u = t, i.memoizedState = i.baseState = u;
      var s = {
        pending: null,
        interleaved: null,
        lanes: B,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: u
      };
      i.queue = s;
      var f = s.dispatch = jw.bind(null, Ht, s);
      return [i.memoizedState, f];
    }
    function bg(e, t, a) {
      var i = pi(), u = i.queue;
      if (u === null)
        throw new Error("Should have a queue. This is likely a bug in React. Please file an issue.");
      u.lastRenderedReducer = e;
      var s = qn, f = s.baseQueue, p = u.pending;
      if (p !== null) {
        if (f !== null) {
          var v = f.next, y = p.next;
          f.next = y, p.next = v;
        }
        s.baseQueue !== f && S("Internal error: Expected work-in-progress queue to be a clone. This is a bug in React."), s.baseQueue = f = p, u.pending = null;
      }
      if (f !== null) {
        var g = f.next, x = s.baseState, R = null, L = null, z = null, H = g;
        do {
          var ie = H.lane;
          if (vu(Is, ie)) {
            if (z !== null) {
              var ge = {
                // This update is going to be committed so we never want uncommit
                // it. Using NoLane works because 0 is a subset of all bitmasks, so
                // this will never be skipped by the check above.
                lane: Et,
                action: H.action,
                hasEagerState: H.hasEagerState,
                eagerState: H.eagerState,
                next: null
              };
              z = z.next = ge;
            }
            if (H.hasEagerState)
              x = H.eagerState;
            else {
              var yt = H.action;
              x = e(x, yt);
            }
          } else {
            var _e = {
              lane: ie,
              action: H.action,
              hasEagerState: H.hasEagerState,
              eagerState: H.eagerState,
              next: null
            };
            z === null ? (L = z = _e, R = x) : z = z.next = _e, Ht.lanes = Qe(Ht.lanes, ie), Qp(ie);
          }
          H = H.next;
        } while (H !== null && H !== g);
        z === null ? R = x : z.next = L, I(x, i.memoizedState) || zp(), i.memoizedState = x, i.baseState = R, i.baseQueue = z, u.lastRenderedState = x;
      }
      var ot = u.interleaved;
      if (ot !== null) {
        var D = ot;
        do {
          var F = D.lane;
          Ht.lanes = Qe(Ht.lanes, F), Qp(F), D = D.next;
        } while (D !== ot);
      } else f === null && (u.lanes = B);
      var k = u.dispatch;
      return [i.memoizedState, k];
    }
    function _g(e, t, a) {
      var i = pi(), u = i.queue;
      if (u === null)
        throw new Error("Should have a queue. This is likely a bug in React. Please file an issue.");
      u.lastRenderedReducer = e;
      var s = u.dispatch, f = u.pending, p = i.memoizedState;
      if (f !== null) {
        u.pending = null;
        var v = f.next, y = v;
        do {
          var g = y.action;
          p = e(p, g), y = y.next;
        } while (y !== v);
        I(p, i.memoizedState) || zp(), i.memoizedState = p, i.baseQueue === null && (i.baseState = p), u.lastRenderedState = p;
      }
      return [p, s];
    }
    function aD(e, t, a) {
    }
    function iD(e, t, a) {
    }
    function Dg(e, t, a) {
      var i = Ht, u = Ml(), s, f = gr();
      if (f) {
        if (a === void 0)
          throw new Error("Missing getServerSnapshot, which is required for server-rendered content. Will revert to client rendering.");
        s = a(), Nf || s !== a() && (S("The result of getServerSnapshot should be cached to avoid an infinite loop"), Nf = !0);
      } else {
        if (s = t(), !Nf) {
          var p = t();
          I(s, p) || (S("The result of getSnapshot should be cached to avoid an infinite loop"), Nf = !0);
        }
        var v = Um();
        if (v === null)
          throw new Error("Expected a work-in-progress root. This is a bug in React. Please file an issue.");
        Kc(v, Is) || xC(i, t, s);
      }
      u.memoizedState = s;
      var y = {
        value: s,
        getSnapshot: t
      };
      return u.queue = y, om(_C.bind(null, i, y, e), [e]), i.flags |= Lr, bp(Wn | Sr, bC.bind(null, i, y, s, t), void 0, null), s;
    }
    function am(e, t, a) {
      var i = Ht, u = pi(), s = t();
      if (!Nf) {
        var f = t();
        I(s, f) || (S("The result of getSnapshot should be cached to avoid an infinite loop"), Nf = !0);
      }
      var p = u.memoizedState, v = !I(p, s);
      v && (u.memoizedState = s, zp());
      var y = u.queue;
      if (Dp(_C.bind(null, i, y, e), [e]), y.getSnapshot !== t || v || // Check if the susbcribe function changed. We can save some memory by
      // checking whether we scheduled a subscription effect above.
      Xn !== null && Xn.memoizedState.tag & Wn) {
        i.flags |= Lr, bp(Wn | Sr, bC.bind(null, i, y, s, t), void 0, null);
        var g = Um();
        if (g === null)
          throw new Error("Expected a work-in-progress root. This is a bug in React. Please file an issue.");
        Kc(g, Is) || xC(i, t, s);
      }
      return s;
    }
    function xC(e, t, a) {
      e.flags |= eo;
      var i = {
        getSnapshot: t,
        value: a
      }, u = Ht.updateQueue;
      if (u === null)
        u = wC(), Ht.updateQueue = u, u.stores = [i];
      else {
        var s = u.stores;
        s === null ? u.stores = [i] : s.push(i);
      }
    }
    function bC(e, t, a, i) {
      t.value = a, t.getSnapshot = i, DC(t) && kC(e);
    }
    function _C(e, t, a) {
      var i = function() {
        DC(t) && kC(e);
      };
      return a(i);
    }
    function DC(e) {
      var t = e.getSnapshot, a = e.value;
      try {
        var i = t();
        return !I(a, i);
      } catch {
        return !0;
      }
    }
    function kC(e) {
      var t = xa(e, He);
      t !== null && er(t, e, He, Vt);
    }
    function im(e) {
      var t = Ml();
      typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e;
      var a = {
        pending: null,
        interleaved: null,
        lanes: B,
        dispatch: null,
        lastRenderedReducer: wg,
        lastRenderedState: e
      };
      t.queue = a;
      var i = a.dispatch = Vw.bind(null, Ht, a);
      return [t.memoizedState, i];
    }
    function kg(e) {
      return bg(wg);
    }
    function Og(e) {
      return _g(wg);
    }
    function bp(e, t, a, i) {
      var u = {
        tag: e,
        create: t,
        destroy: a,
        deps: i,
        // Circular
        next: null
      }, s = Ht.updateQueue;
      if (s === null)
        s = wC(), Ht.updateQueue = s, s.lastEffect = u.next = u;
      else {
        var f = s.lastEffect;
        if (f === null)
          s.lastEffect = u.next = u;
        else {
          var p = f.next;
          f.next = u, u.next = p, s.lastEffect = u;
        }
      }
      return u;
    }
    function Lg(e) {
      var t = Ml();
      {
        var a = {
          current: e
        };
        return t.memoizedState = a, a;
      }
    }
    function lm(e) {
      var t = pi();
      return t.memoizedState;
    }
    function _p(e, t, a, i) {
      var u = Ml(), s = i === void 0 ? null : i;
      Ht.flags |= e, u.memoizedState = bp(Wn | t, a, void 0, s);
    }
    function um(e, t, a, i) {
      var u = pi(), s = i === void 0 ? null : i, f = void 0;
      if (qn !== null) {
        var p = qn.memoizedState;
        if (f = p.destroy, s !== null) {
          var v = p.deps;
          if (Rg(s, v)) {
            u.memoizedState = bp(t, a, f, s);
            return;
          }
        }
      }
      Ht.flags |= e, u.memoizedState = bp(Wn | t, a, f, s);
    }
    function om(e, t) {
      return (Ht.mode & wt) !== xe ? _p(ei | Lr | wc, Sr, e, t) : _p(Lr | wc, Sr, e, t);
    }
    function Dp(e, t) {
      return um(Lr, Sr, e, t);
    }
    function Ng(e, t) {
      return _p(vt, Nl, e, t);
    }
    function sm(e, t) {
      return um(vt, Nl, e, t);
    }
    function Mg(e, t) {
      var a = vt;
      return a |= Li, (Ht.mode & wt) !== xe && (a |= vl), _p(a, Gn, e, t);
    }
    function cm(e, t) {
      return um(vt, Gn, e, t);
    }
    function OC(e, t) {
      if (typeof t == "function") {
        var a = t, i = e();
        return a(i), function() {
          a(null);
        };
      } else if (t != null) {
        var u = t;
        u.hasOwnProperty("current") || S("Expected useImperativeHandle() first argument to either be a ref callback or React.createRef() object. Instead received: %s.", "an object with keys {" + Object.keys(u).join(", ") + "}");
        var s = e();
        return u.current = s, function() {
          u.current = null;
        };
      }
    }
    function zg(e, t, a) {
      typeof t != "function" && S("Expected useImperativeHandle() second argument to be a function that creates a handle. Instead received: %s.", t !== null ? typeof t : "null");
      var i = a != null ? a.concat([e]) : null, u = vt;
      return u |= Li, (Ht.mode & wt) !== xe && (u |= vl), _p(u, Gn, OC.bind(null, t, e), i);
    }
    function fm(e, t, a) {
      typeof t != "function" && S("Expected useImperativeHandle() second argument to be a function that creates a handle. Instead received: %s.", t !== null ? typeof t : "null");
      var i = a != null ? a.concat([e]) : null;
      return um(vt, Gn, OC.bind(null, t, e), i);
    }
    function Aw(e, t) {
    }
    var dm = Aw;
    function Ug(e, t) {
      var a = Ml(), i = t === void 0 ? null : t;
      return a.memoizedState = [e, i], e;
    }
    function pm(e, t) {
      var a = pi(), i = t === void 0 ? null : t, u = a.memoizedState;
      if (u !== null && i !== null) {
        var s = u[1];
        if (Rg(i, s))
          return u[0];
      }
      return a.memoizedState = [e, i], e;
    }
    function Ag(e, t) {
      var a = Ml(), i = t === void 0 ? null : t, u = e();
      return a.memoizedState = [u, i], u;
    }
    function vm(e, t) {
      var a = pi(), i = t === void 0 ? null : t, u = a.memoizedState;
      if (u !== null && i !== null) {
        var s = u[1];
        if (Rg(i, s))
          return u[0];
      }
      var f = e();
      return a.memoizedState = [f, i], f;
    }
    function Hg(e) {
      var t = Ml();
      return t.memoizedState = e, e;
    }
    function LC(e) {
      var t = pi(), a = qn, i = a.memoizedState;
      return MC(t, i, e);
    }
    function NC(e) {
      var t = pi();
      if (qn === null)
        return t.memoizedState = e, e;
      var a = qn.memoizedState;
      return MC(t, a, e);
    }
    function MC(e, t, a) {
      var i = !Od(Is);
      if (i) {
        if (!I(a, t)) {
          var u = Md();
          Ht.lanes = Qe(Ht.lanes, u), Qp(u), e.baseState = !0;
        }
        return t;
      } else
        return e.baseState && (e.baseState = !1, zp()), e.memoizedState = a, a;
    }
    function Hw(e, t, a) {
      var i = Ta();
      Tn(Iv(i, ai)), e(!0);
      var u = Rp.transition;
      Rp.transition = {};
      var s = Rp.transition;
      Rp.transition._updatedFibers = /* @__PURE__ */ new Set();
      try {
        e(!1), t();
      } finally {
        if (Tn(i), Rp.transition = u, u === null && s._updatedFibers) {
          var f = s._updatedFibers.size;
          f > 10 && qe("Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table."), s._updatedFibers.clear();
        }
      }
    }
    function Fg() {
      var e = im(!1), t = e[0], a = e[1], i = Hw.bind(null, a), u = Ml();
      return u.memoizedState = i, [t, i];
    }
    function zC() {
      var e = kg(), t = e[0], a = pi(), i = a.memoizedState;
      return [t, i];
    }
    function UC() {
      var e = Og(), t = e[0], a = pi(), i = a.memoizedState;
      return [t, i];
    }
    var AC = !1;
    function Fw() {
      return AC;
    }
    function jg() {
      var e = Ml(), t = Um(), a = t.identifierPrefix, i;
      if (gr()) {
        var u = tw();
        i = ":" + a + "R" + u;
        var s = xp++;
        s > 0 && (i += "H" + s.toString(32)), i += ":";
      } else {
        var f = Mw++;
        i = ":" + a + "r" + f.toString(32) + ":";
      }
      return e.memoizedState = i, i;
    }
    function hm() {
      var e = pi(), t = e.memoizedState;
      return t;
    }
    function jw(e, t, a) {
      typeof arguments[3] == "function" && S("State updates from the useState() and useReducer() Hooks don't support the second callback argument. To execute a side effect after rendering, declare it in the component body with useEffect().");
      var i = ko(e), u = {
        lane: i,
        action: a,
        hasEagerState: !1,
        eagerState: null,
        next: null
      };
      if (HC(e))
        FC(t, u);
      else {
        var s = dC(e, t, u, i);
        if (s !== null) {
          var f = ia();
          er(s, e, i, f), jC(s, t, i);
        }
      }
      VC(e, i);
    }
    function Vw(e, t, a) {
      typeof arguments[3] == "function" && S("State updates from the useState() and useReducer() Hooks don't support the second callback argument. To execute a side effect after rendering, declare it in the component body with useEffect().");
      var i = ko(e), u = {
        lane: i,
        action: a,
        hasEagerState: !1,
        eagerState: null,
        next: null
      };
      if (HC(e))
        FC(t, u);
      else {
        var s = e.alternate;
        if (e.lanes === B && (s === null || s.lanes === B)) {
          var f = t.lastRenderedReducer;
          if (f !== null) {
            var p;
            p = oe.current, oe.current = Yi;
            try {
              var v = t.lastRenderedState, y = f(v, a);
              if (u.hasEagerState = !0, u.eagerState = y, I(y, v)) {
                ww(e, t, u, i);
                return;
              }
            } catch {
            } finally {
              oe.current = p;
            }
          }
        }
        var g = dC(e, t, u, i);
        if (g !== null) {
          var x = ia();
          er(g, e, i, x), jC(g, t, i);
        }
      }
      VC(e, i);
    }
    function HC(e) {
      var t = e.alternate;
      return e === Ht || t !== null && t === Ht;
    }
    function FC(e, t) {
      wp = rm = !0;
      var a = e.pending;
      a === null ? t.next = t : (t.next = a.next, a.next = t), e.pending = t;
    }
    function jC(e, t, a) {
      if (Nd(a)) {
        var i = t.lanes;
        i = zd(i, e.pendingLanes);
        var u = Qe(i, a);
        t.lanes = u, Jc(e, u);
      }
    }
    function VC(e, t, a) {
      us(e, t);
    }
    var mm = {
      readContext: Vn,
      useCallback: $r,
      useContext: $r,
      useEffect: $r,
      useImperativeHandle: $r,
      useInsertionEffect: $r,
      useLayoutEffect: $r,
      useMemo: $r,
      useReducer: $r,
      useRef: $r,
      useState: $r,
      useDebugValue: $r,
      useDeferredValue: $r,
      useTransition: $r,
      useMutableSource: $r,
      useSyncExternalStore: $r,
      useId: $r,
      unstable_isNewReconciler: X
    }, PC = null, BC = null, $C = null, YC = null, zl = null, Yi = null, ym = null;
    {
      var Vg = function() {
        S("Context can only be read while React is rendering. In classes, you can read it in the render method or getDerivedStateFromProps. In function components, you can read it directly in the function body, but not inside Hooks like useReducer() or useMemo().");
      }, Ye = function() {
        S("Do not call Hooks inside useEffect(...), useMemo(...), or other built-in Hooks. You can only call Hooks at the top level of your React function. For more information, see https://reactjs.org/link/rules-of-hooks");
      };
      PC = {
        readContext: function(e) {
          return Vn(e);
        },
        useCallback: function(e, t) {
          return V = "useCallback", kt(), Mf(t), Ug(e, t);
        },
        useContext: function(e) {
          return V = "useContext", kt(), Vn(e);
        },
        useEffect: function(e, t) {
          return V = "useEffect", kt(), Mf(t), om(e, t);
        },
        useImperativeHandle: function(e, t, a) {
          return V = "useImperativeHandle", kt(), Mf(a), zg(e, t, a);
        },
        useInsertionEffect: function(e, t) {
          return V = "useInsertionEffect", kt(), Mf(t), Ng(e, t);
        },
        useLayoutEffect: function(e, t) {
          return V = "useLayoutEffect", kt(), Mf(t), Mg(e, t);
        },
        useMemo: function(e, t) {
          V = "useMemo", kt(), Mf(t);
          var a = oe.current;
          oe.current = zl;
          try {
            return Ag(e, t);
          } finally {
            oe.current = a;
          }
        },
        useReducer: function(e, t, a) {
          V = "useReducer", kt();
          var i = oe.current;
          oe.current = zl;
          try {
            return xg(e, t, a);
          } finally {
            oe.current = i;
          }
        },
        useRef: function(e) {
          return V = "useRef", kt(), Lg(e);
        },
        useState: function(e) {
          V = "useState", kt();
          var t = oe.current;
          oe.current = zl;
          try {
            return im(e);
          } finally {
            oe.current = t;
          }
        },
        useDebugValue: function(e, t) {
          return V = "useDebugValue", kt(), void 0;
        },
        useDeferredValue: function(e) {
          return V = "useDeferredValue", kt(), Hg(e);
        },
        useTransition: function() {
          return V = "useTransition", kt(), Fg();
        },
        useMutableSource: function(e, t, a) {
          return V = "useMutableSource", kt(), void 0;
        },
        useSyncExternalStore: function(e, t, a) {
          return V = "useSyncExternalStore", kt(), Dg(e, t, a);
        },
        useId: function() {
          return V = "useId", kt(), jg();
        },
        unstable_isNewReconciler: X
      }, BC = {
        readContext: function(e) {
          return Vn(e);
        },
        useCallback: function(e, t) {
          return V = "useCallback", Z(), Ug(e, t);
        },
        useContext: function(e) {
          return V = "useContext", Z(), Vn(e);
        },
        useEffect: function(e, t) {
          return V = "useEffect", Z(), om(e, t);
        },
        useImperativeHandle: function(e, t, a) {
          return V = "useImperativeHandle", Z(), zg(e, t, a);
        },
        useInsertionEffect: function(e, t) {
          return V = "useInsertionEffect", Z(), Ng(e, t);
        },
        useLayoutEffect: function(e, t) {
          return V = "useLayoutEffect", Z(), Mg(e, t);
        },
        useMemo: function(e, t) {
          V = "useMemo", Z();
          var a = oe.current;
          oe.current = zl;
          try {
            return Ag(e, t);
          } finally {
            oe.current = a;
          }
        },
        useReducer: function(e, t, a) {
          V = "useReducer", Z();
          var i = oe.current;
          oe.current = zl;
          try {
            return xg(e, t, a);
          } finally {
            oe.current = i;
          }
        },
        useRef: function(e) {
          return V = "useRef", Z(), Lg(e);
        },
        useState: function(e) {
          V = "useState", Z();
          var t = oe.current;
          oe.current = zl;
          try {
            return im(e);
          } finally {
            oe.current = t;
          }
        },
        useDebugValue: function(e, t) {
          return V = "useDebugValue", Z(), void 0;
        },
        useDeferredValue: function(e) {
          return V = "useDeferredValue", Z(), Hg(e);
        },
        useTransition: function() {
          return V = "useTransition", Z(), Fg();
        },
        useMutableSource: function(e, t, a) {
          return V = "useMutableSource", Z(), void 0;
        },
        useSyncExternalStore: function(e, t, a) {
          return V = "useSyncExternalStore", Z(), Dg(e, t, a);
        },
        useId: function() {
          return V = "useId", Z(), jg();
        },
        unstable_isNewReconciler: X
      }, $C = {
        readContext: function(e) {
          return Vn(e);
        },
        useCallback: function(e, t) {
          return V = "useCallback", Z(), pm(e, t);
        },
        useContext: function(e) {
          return V = "useContext", Z(), Vn(e);
        },
        useEffect: function(e, t) {
          return V = "useEffect", Z(), Dp(e, t);
        },
        useImperativeHandle: function(e, t, a) {
          return V = "useImperativeHandle", Z(), fm(e, t, a);
        },
        useInsertionEffect: function(e, t) {
          return V = "useInsertionEffect", Z(), sm(e, t);
        },
        useLayoutEffect: function(e, t) {
          return V = "useLayoutEffect", Z(), cm(e, t);
        },
        useMemo: function(e, t) {
          V = "useMemo", Z();
          var a = oe.current;
          oe.current = Yi;
          try {
            return vm(e, t);
          } finally {
            oe.current = a;
          }
        },
        useReducer: function(e, t, a) {
          V = "useReducer", Z();
          var i = oe.current;
          oe.current = Yi;
          try {
            return bg(e, t, a);
          } finally {
            oe.current = i;
          }
        },
        useRef: function(e) {
          return V = "useRef", Z(), lm();
        },
        useState: function(e) {
          V = "useState", Z();
          var t = oe.current;
          oe.current = Yi;
          try {
            return kg(e);
          } finally {
            oe.current = t;
          }
        },
        useDebugValue: function(e, t) {
          return V = "useDebugValue", Z(), dm();
        },
        useDeferredValue: function(e) {
          return V = "useDeferredValue", Z(), LC(e);
        },
        useTransition: function() {
          return V = "useTransition", Z(), zC();
        },
        useMutableSource: function(e, t, a) {
          return V = "useMutableSource", Z(), void 0;
        },
        useSyncExternalStore: function(e, t, a) {
          return V = "useSyncExternalStore", Z(), am(e, t);
        },
        useId: function() {
          return V = "useId", Z(), hm();
        },
        unstable_isNewReconciler: X
      }, YC = {
        readContext: function(e) {
          return Vn(e);
        },
        useCallback: function(e, t) {
          return V = "useCallback", Z(), pm(e, t);
        },
        useContext: function(e) {
          return V = "useContext", Z(), Vn(e);
        },
        useEffect: function(e, t) {
          return V = "useEffect", Z(), Dp(e, t);
        },
        useImperativeHandle: function(e, t, a) {
          return V = "useImperativeHandle", Z(), fm(e, t, a);
        },
        useInsertionEffect: function(e, t) {
          return V = "useInsertionEffect", Z(), sm(e, t);
        },
        useLayoutEffect: function(e, t) {
          return V = "useLayoutEffect", Z(), cm(e, t);
        },
        useMemo: function(e, t) {
          V = "useMemo", Z();
          var a = oe.current;
          oe.current = ym;
          try {
            return vm(e, t);
          } finally {
            oe.current = a;
          }
        },
        useReducer: function(e, t, a) {
          V = "useReducer", Z();
          var i = oe.current;
          oe.current = ym;
          try {
            return _g(e, t, a);
          } finally {
            oe.current = i;
          }
        },
        useRef: function(e) {
          return V = "useRef", Z(), lm();
        },
        useState: function(e) {
          V = "useState", Z();
          var t = oe.current;
          oe.current = ym;
          try {
            return Og(e);
          } finally {
            oe.current = t;
          }
        },
        useDebugValue: function(e, t) {
          return V = "useDebugValue", Z(), dm();
        },
        useDeferredValue: function(e) {
          return V = "useDeferredValue", Z(), NC(e);
        },
        useTransition: function() {
          return V = "useTransition", Z(), UC();
        },
        useMutableSource: function(e, t, a) {
          return V = "useMutableSource", Z(), void 0;
        },
        useSyncExternalStore: function(e, t, a) {
          return V = "useSyncExternalStore", Z(), am(e, t);
        },
        useId: function() {
          return V = "useId", Z(), hm();
        },
        unstable_isNewReconciler: X
      }, zl = {
        readContext: function(e) {
          return Vg(), Vn(e);
        },
        useCallback: function(e, t) {
          return V = "useCallback", Ye(), kt(), Ug(e, t);
        },
        useContext: function(e) {
          return V = "useContext", Ye(), kt(), Vn(e);
        },
        useEffect: function(e, t) {
          return V = "useEffect", Ye(), kt(), om(e, t);
        },
        useImperativeHandle: function(e, t, a) {
          return V = "useImperativeHandle", Ye(), kt(), zg(e, t, a);
        },
        useInsertionEffect: function(e, t) {
          return V = "useInsertionEffect", Ye(), kt(), Ng(e, t);
        },
        useLayoutEffect: function(e, t) {
          return V = "useLayoutEffect", Ye(), kt(), Mg(e, t);
        },
        useMemo: function(e, t) {
          V = "useMemo", Ye(), kt();
          var a = oe.current;
          oe.current = zl;
          try {
            return Ag(e, t);
          } finally {
            oe.current = a;
          }
        },
        useReducer: function(e, t, a) {
          V = "useReducer", Ye(), kt();
          var i = oe.current;
          oe.current = zl;
          try {
            return xg(e, t, a);
          } finally {
            oe.current = i;
          }
        },
        useRef: function(e) {
          return V = "useRef", Ye(), kt(), Lg(e);
        },
        useState: function(e) {
          V = "useState", Ye(), kt();
          var t = oe.current;
          oe.current = zl;
          try {
            return im(e);
          } finally {
            oe.current = t;
          }
        },
        useDebugValue: function(e, t) {
          return V = "useDebugValue", Ye(), kt(), void 0;
        },
        useDeferredValue: function(e) {
          return V = "useDeferredValue", Ye(), kt(), Hg(e);
        },
        useTransition: function() {
          return V = "useTransition", Ye(), kt(), Fg();
        },
        useMutableSource: function(e, t, a) {
          return V = "useMutableSource", Ye(), kt(), void 0;
        },
        useSyncExternalStore: function(e, t, a) {
          return V = "useSyncExternalStore", Ye(), kt(), Dg(e, t, a);
        },
        useId: function() {
          return V = "useId", Ye(), kt(), jg();
        },
        unstable_isNewReconciler: X
      }, Yi = {
        readContext: function(e) {
          return Vg(), Vn(e);
        },
        useCallback: function(e, t) {
          return V = "useCallback", Ye(), Z(), pm(e, t);
        },
        useContext: function(e) {
          return V = "useContext", Ye(), Z(), Vn(e);
        },
        useEffect: function(e, t) {
          return V = "useEffect", Ye(), Z(), Dp(e, t);
        },
        useImperativeHandle: function(e, t, a) {
          return V = "useImperativeHandle", Ye(), Z(), fm(e, t, a);
        },
        useInsertionEffect: function(e, t) {
          return V = "useInsertionEffect", Ye(), Z(), sm(e, t);
        },
        useLayoutEffect: function(e, t) {
          return V = "useLayoutEffect", Ye(), Z(), cm(e, t);
        },
        useMemo: function(e, t) {
          V = "useMemo", Ye(), Z();
          var a = oe.current;
          oe.current = Yi;
          try {
            return vm(e, t);
          } finally {
            oe.current = a;
          }
        },
        useReducer: function(e, t, a) {
          V = "useReducer", Ye(), Z();
          var i = oe.current;
          oe.current = Yi;
          try {
            return bg(e, t, a);
          } finally {
            oe.current = i;
          }
        },
        useRef: function(e) {
          return V = "useRef", Ye(), Z(), lm();
        },
        useState: function(e) {
          V = "useState", Ye(), Z();
          var t = oe.current;
          oe.current = Yi;
          try {
            return kg(e);
          } finally {
            oe.current = t;
          }
        },
        useDebugValue: function(e, t) {
          return V = "useDebugValue", Ye(), Z(), dm();
        },
        useDeferredValue: function(e) {
          return V = "useDeferredValue", Ye(), Z(), LC(e);
        },
        useTransition: function() {
          return V = "useTransition", Ye(), Z(), zC();
        },
        useMutableSource: function(e, t, a) {
          return V = "useMutableSource", Ye(), Z(), void 0;
        },
        useSyncExternalStore: function(e, t, a) {
          return V = "useSyncExternalStore", Ye(), Z(), am(e, t);
        },
        useId: function() {
          return V = "useId", Ye(), Z(), hm();
        },
        unstable_isNewReconciler: X
      }, ym = {
        readContext: function(e) {
          return Vg(), Vn(e);
        },
        useCallback: function(e, t) {
          return V = "useCallback", Ye(), Z(), pm(e, t);
        },
        useContext: function(e) {
          return V = "useContext", Ye(), Z(), Vn(e);
        },
        useEffect: function(e, t) {
          return V = "useEffect", Ye(), Z(), Dp(e, t);
        },
        useImperativeHandle: function(e, t, a) {
          return V = "useImperativeHandle", Ye(), Z(), fm(e, t, a);
        },
        useInsertionEffect: function(e, t) {
          return V = "useInsertionEffect", Ye(), Z(), sm(e, t);
        },
        useLayoutEffect: function(e, t) {
          return V = "useLayoutEffect", Ye(), Z(), cm(e, t);
        },
        useMemo: function(e, t) {
          V = "useMemo", Ye(), Z();
          var a = oe.current;
          oe.current = Yi;
          try {
            return vm(e, t);
          } finally {
            oe.current = a;
          }
        },
        useReducer: function(e, t, a) {
          V = "useReducer", Ye(), Z();
          var i = oe.current;
          oe.current = Yi;
          try {
            return _g(e, t, a);
          } finally {
            oe.current = i;
          }
        },
        useRef: function(e) {
          return V = "useRef", Ye(), Z(), lm();
        },
        useState: function(e) {
          V = "useState", Ye(), Z();
          var t = oe.current;
          oe.current = Yi;
          try {
            return Og(e);
          } finally {
            oe.current = t;
          }
        },
        useDebugValue: function(e, t) {
          return V = "useDebugValue", Ye(), Z(), dm();
        },
        useDeferredValue: function(e) {
          return V = "useDeferredValue", Ye(), Z(), NC(e);
        },
        useTransition: function() {
          return V = "useTransition", Ye(), Z(), UC();
        },
        useMutableSource: function(e, t, a) {
          return V = "useMutableSource", Ye(), Z(), void 0;
        },
        useSyncExternalStore: function(e, t, a) {
          return V = "useSyncExternalStore", Ye(), Z(), am(e, t);
        },
        useId: function() {
          return V = "useId", Ye(), Z(), hm();
        },
        unstable_isNewReconciler: X
      };
    }
    var xo = G.unstable_now, IC = 0, gm = -1, kp = -1, Sm = -1, Pg = !1, Em = !1;
    function QC() {
      return Pg;
    }
    function Pw() {
      Em = !0;
    }
    function Bw() {
      Pg = !1, Em = !1;
    }
    function $w() {
      Pg = Em, Em = !1;
    }
    function WC() {
      return IC;
    }
    function GC() {
      IC = xo();
    }
    function Bg(e) {
      kp = xo(), e.actualStartTime < 0 && (e.actualStartTime = xo());
    }
    function qC(e) {
      kp = -1;
    }
    function Cm(e, t) {
      if (kp >= 0) {
        var a = xo() - kp;
        e.actualDuration += a, t && (e.selfBaseDuration = a), kp = -1;
      }
    }
    function Ul(e) {
      if (gm >= 0) {
        var t = xo() - gm;
        gm = -1;
        for (var a = e.return; a !== null; ) {
          switch (a.tag) {
            case ee:
              var i = a.stateNode;
              i.effectDuration += t;
              return;
            case We:
              var u = a.stateNode;
              u.effectDuration += t;
              return;
          }
          a = a.return;
        }
      }
    }
    function $g(e) {
      if (Sm >= 0) {
        var t = xo() - Sm;
        Sm = -1;
        for (var a = e.return; a !== null; ) {
          switch (a.tag) {
            case ee:
              var i = a.stateNode;
              i !== null && (i.passiveEffectDuration += t);
              return;
            case We:
              var u = a.stateNode;
              u !== null && (u.passiveEffectDuration += t);
              return;
          }
          a = a.return;
        }
      }
    }
    function Al() {
      gm = xo();
    }
    function Yg() {
      Sm = xo();
    }
    function Ig(e) {
      for (var t = e.child; t; )
        e.actualDuration += t.actualDuration, t = t.sibling;
    }
    function Ii(e, t) {
      if (e && e.defaultProps) {
        var a = lt({}, t), i = e.defaultProps;
        for (var u in i)
          a[u] === void 0 && (a[u] = i[u]);
        return a;
      }
      return t;
    }
    var Qg = {}, Wg, Gg, qg, Xg, Kg, XC, Tm, Zg, Jg, eS, Op;
    {
      Wg = /* @__PURE__ */ new Set(), Gg = /* @__PURE__ */ new Set(), qg = /* @__PURE__ */ new Set(), Xg = /* @__PURE__ */ new Set(), Zg = /* @__PURE__ */ new Set(), Kg = /* @__PURE__ */ new Set(), Jg = /* @__PURE__ */ new Set(), eS = /* @__PURE__ */ new Set(), Op = /* @__PURE__ */ new Set();
      var KC = /* @__PURE__ */ new Set();
      Tm = function(e, t) {
        if (!(e === null || typeof e == "function")) {
          var a = t + "_" + e;
          KC.has(a) || (KC.add(a), S("%s(...): Expected the last optional `callback` argument to be a function. Instead received: %s.", t, e));
        }
      }, XC = function(e, t) {
        if (t === void 0) {
          var a = gt(e) || "Component";
          Kg.has(a) || (Kg.add(a), S("%s.getDerivedStateFromProps(): A valid state object (or null) must be returned. You have returned undefined.", a));
        }
      }, Object.defineProperty(Qg, "_processChildContext", {
        enumerable: !1,
        value: function() {
          throw new Error("_processChildContext is not available in React 16+. This likely means you have multiple copies of React and are attempting to nest a React 15 tree inside a React 16 tree using unstable_renderSubtreeIntoContainer, which isn't supported. Try to make sure you have only one copy of React (and ideally, switch to ReactDOM.createPortal).");
        }
      }), Object.freeze(Qg);
    }
    function tS(e, t, a, i) {
      var u = e.memoizedState, s = a(i, u);
      {
        if (e.mode & At) {
          nn(!0);
          try {
            s = a(i, u);
          } finally {
            nn(!1);
          }
        }
        XC(t, s);
      }
      var f = s == null ? u : lt({}, u, s);
      if (e.memoizedState = f, e.lanes === B) {
        var p = e.updateQueue;
        p.baseState = f;
      }
    }
    var nS = {
      isMounted: kv,
      enqueueSetState: function(e, t, a) {
        var i = Ju(e), u = ia(), s = ko(i), f = bu(u, s);
        f.payload = t, a != null && (Tm(a, "setState"), f.callback = a);
        var p = Co(i, f, s);
        p !== null && (er(p, i, s, u), Kh(p, i, s)), us(i, s);
      },
      enqueueReplaceState: function(e, t, a) {
        var i = Ju(e), u = ia(), s = ko(i), f = bu(u, s);
        f.tag = vC, f.payload = t, a != null && (Tm(a, "replaceState"), f.callback = a);
        var p = Co(i, f, s);
        p !== null && (er(p, i, s, u), Kh(p, i, s)), us(i, s);
      },
      enqueueForceUpdate: function(e, t) {
        var a = Ju(e), i = ia(), u = ko(a), s = bu(i, u);
        s.tag = Gh, t != null && (Tm(t, "forceUpdate"), s.callback = t);
        var f = Co(a, s, u);
        f !== null && (er(f, a, u, i), Kh(f, a, u)), Lc(a, u);
      }
    };
    function ZC(e, t, a, i, u, s, f) {
      var p = e.stateNode;
      if (typeof p.shouldComponentUpdate == "function") {
        var v = p.shouldComponentUpdate(i, s, f);
        {
          if (e.mode & At) {
            nn(!0);
            try {
              v = p.shouldComponentUpdate(i, s, f);
            } finally {
              nn(!1);
            }
          }
          v === void 0 && S("%s.shouldComponentUpdate(): Returned undefined instead of a boolean value. Make sure to return true or false.", gt(t) || "Component");
        }
        return v;
      }
      return t.prototype && t.prototype.isPureReactComponent ? !ve(a, i) || !ve(u, s) : !0;
    }
    function Yw(e, t, a) {
      var i = e.stateNode;
      {
        var u = gt(t) || "Component", s = i.render;
        s || (t.prototype && typeof t.prototype.render == "function" ? S("%s(...): No `render` method found on the returned component instance: did you accidentally return an object from the constructor?", u) : S("%s(...): No `render` method found on the returned component instance: you may have forgotten to define `render`.", u)), i.getInitialState && !i.getInitialState.isReactClassApproved && !i.state && S("getInitialState was defined on %s, a plain JavaScript class. This is only supported for classes created using React.createClass. Did you mean to define a state property instead?", u), i.getDefaultProps && !i.getDefaultProps.isReactClassApproved && S("getDefaultProps was defined on %s, a plain JavaScript class. This is only supported for classes created using React.createClass. Use a static property to define defaultProps instead.", u), i.propTypes && S("propTypes was defined as an instance property on %s. Use a static property to define propTypes instead.", u), i.contextType && S("contextType was defined as an instance property on %s. Use a static property to define contextType instead.", u), t.childContextTypes && !Op.has(t) && // Strict Mode has its own warning for legacy context, so we can skip
        // this one.
        (e.mode & At) === xe && (Op.add(t), S(`%s uses the legacy childContextTypes API which is no longer supported and will be removed in the next major release. Use React.createContext() instead

.Learn more about this warning here: https://reactjs.org/link/legacy-context`, u)), t.contextTypes && !Op.has(t) && // Strict Mode has its own warning for legacy context, so we can skip
        // this one.
        (e.mode & At) === xe && (Op.add(t), S(`%s uses the legacy contextTypes API which is no longer supported and will be removed in the next major release. Use React.createContext() with static contextType instead.

Learn more about this warning here: https://reactjs.org/link/legacy-context`, u)), i.contextTypes && S("contextTypes was defined as an instance property on %s. Use a static property to define contextTypes instead.", u), t.contextType && t.contextTypes && !Jg.has(t) && (Jg.add(t), S("%s declares both contextTypes and contextType static properties. The legacy contextTypes property will be ignored.", u)), typeof i.componentShouldUpdate == "function" && S("%s has a method called componentShouldUpdate(). Did you mean shouldComponentUpdate()? The name is phrased as a question because the function is expected to return a value.", u), t.prototype && t.prototype.isPureReactComponent && typeof i.shouldComponentUpdate < "u" && S("%s has a method called shouldComponentUpdate(). shouldComponentUpdate should not be used when extending React.PureComponent. Please extend React.Component if shouldComponentUpdate is used.", gt(t) || "A pure component"), typeof i.componentDidUnmount == "function" && S("%s has a method called componentDidUnmount(). But there is no such lifecycle method. Did you mean componentWillUnmount()?", u), typeof i.componentDidReceiveProps == "function" && S("%s has a method called componentDidReceiveProps(). But there is no such lifecycle method. If you meant to update the state in response to changing props, use componentWillReceiveProps(). If you meant to fetch data or run side-effects or mutations after React has updated the UI, use componentDidUpdate().", u), typeof i.componentWillRecieveProps == "function" && S("%s has a method called componentWillRecieveProps(). Did you mean componentWillReceiveProps()?", u), typeof i.UNSAFE_componentWillRecieveProps == "function" && S("%s has a method called UNSAFE_componentWillRecieveProps(). Did you mean UNSAFE_componentWillReceiveProps()?", u);
        var f = i.props !== a;
        i.props !== void 0 && f && S("%s(...): When calling super() in `%s`, make sure to pass up the same props that your component's constructor was passed.", u, u), i.defaultProps && S("Setting defaultProps as an instance property on %s is not supported and will be ignored. Instead, define defaultProps as a static property on %s.", u, u), typeof i.getSnapshotBeforeUpdate == "function" && typeof i.componentDidUpdate != "function" && !qg.has(t) && (qg.add(t), S("%s: getSnapshotBeforeUpdate() should be used with componentDidUpdate(). This component defines getSnapshotBeforeUpdate() only.", gt(t))), typeof i.getDerivedStateFromProps == "function" && S("%s: getDerivedStateFromProps() is defined as an instance method and will be ignored. Instead, declare it as a static method.", u), typeof i.getDerivedStateFromError == "function" && S("%s: getDerivedStateFromError() is defined as an instance method and will be ignored. Instead, declare it as a static method.", u), typeof t.getSnapshotBeforeUpdate == "function" && S("%s: getSnapshotBeforeUpdate() is defined as a static method and will be ignored. Instead, declare it as an instance method.", u);
        var p = i.state;
        p && (typeof p != "object" || Xe(p)) && S("%s.state: must be set to an object or null", u), typeof i.getChildContext == "function" && typeof t.childContextTypes != "object" && S("%s.getChildContext(): childContextTypes must be defined in order to use getChildContext().", u);
      }
    }
    function JC(e, t) {
      t.updater = nS, e.stateNode = t, eu(t, e), t._reactInternalInstance = Qg;
    }
    function e0(e, t, a) {
      var i = !1, u = Ba, s = Ba, f = t.contextType;
      if ("contextType" in t) {
        var p = (
          // Allow null for conditional declaration
          f === null || f !== void 0 && f.$$typeof === tl && f._context === void 0
        );
        if (!p && !eS.has(t)) {
          eS.add(t);
          var v = "";
          f === void 0 ? v = " However, it is set to undefined. This can be caused by a typo or by mixing up named and default imports. This can also happen due to a circular dependency, so try moving the createContext() call to a separate file." : typeof f != "object" ? v = " However, it is set to a " + typeof f + "." : f.$$typeof === el ? v = " Did you accidentally pass the Context.Provider instead?" : f._context !== void 0 ? v = " Did you accidentally pass the Context.Consumer instead?" : v = " However, it is set to an object with keys {" + Object.keys(f).join(", ") + "}.", S("%s defines an invalid contextType. contextType should point to the Context object returned by React.createContext().%s", gt(t) || "Component", v);
        }
      }
      if (typeof f == "object" && f !== null)
        s = Vn(f);
      else {
        u = Cf(e, t, !0);
        var y = t.contextTypes;
        i = y != null, s = i ? Tf(e, u) : Ba;
      }
      var g = new t(a, s);
      if (e.mode & At) {
        nn(!0);
        try {
          g = new t(a, s);
        } finally {
          nn(!1);
        }
      }
      var x = e.memoizedState = g.state !== null && g.state !== void 0 ? g.state : null;
      JC(e, g);
      {
        if (typeof t.getDerivedStateFromProps == "function" && x === null) {
          var R = gt(t) || "Component";
          Gg.has(R) || (Gg.add(R), S("`%s` uses `getDerivedStateFromProps` but its initial state is %s. This is not recommended. Instead, define the initial state by assigning an object to `this.state` in the constructor of `%s`. This ensures that `getDerivedStateFromProps` arguments have a consistent shape.", R, g.state === null ? "null" : "undefined", R));
        }
        if (typeof t.getDerivedStateFromProps == "function" || typeof g.getSnapshotBeforeUpdate == "function") {
          var L = null, z = null, H = null;
          if (typeof g.componentWillMount == "function" && g.componentWillMount.__suppressDeprecationWarning !== !0 ? L = "componentWillMount" : typeof g.UNSAFE_componentWillMount == "function" && (L = "UNSAFE_componentWillMount"), typeof g.componentWillReceiveProps == "function" && g.componentWillReceiveProps.__suppressDeprecationWarning !== !0 ? z = "componentWillReceiveProps" : typeof g.UNSAFE_componentWillReceiveProps == "function" && (z = "UNSAFE_componentWillReceiveProps"), typeof g.componentWillUpdate == "function" && g.componentWillUpdate.__suppressDeprecationWarning !== !0 ? H = "componentWillUpdate" : typeof g.UNSAFE_componentWillUpdate == "function" && (H = "UNSAFE_componentWillUpdate"), L !== null || z !== null || H !== null) {
            var ie = gt(t) || "Component", _e = typeof t.getDerivedStateFromProps == "function" ? "getDerivedStateFromProps()" : "getSnapshotBeforeUpdate()";
            Xg.has(ie) || (Xg.add(ie), S(`Unsafe legacy lifecycles will not be called for components using new component APIs.

%s uses %s but also contains the following legacy lifecycles:%s%s%s

The above lifecycles should be removed. Learn more about this warning here:
https://reactjs.org/link/unsafe-component-lifecycles`, ie, _e, L !== null ? `
  ` + L : "", z !== null ? `
  ` + z : "", H !== null ? `
  ` + H : ""));
          }
        }
      }
      return i && $E(e, u, s), g;
    }
    function Iw(e, t) {
      var a = t.state;
      typeof t.componentWillMount == "function" && t.componentWillMount(), typeof t.UNSAFE_componentWillMount == "function" && t.UNSAFE_componentWillMount(), a !== t.state && (S("%s.componentWillMount(): Assigning directly to this.state is deprecated (except inside a component's constructor). Use setState instead.", Be(e) || "Component"), nS.enqueueReplaceState(t, t.state, null));
    }
    function t0(e, t, a, i) {
      var u = t.state;
      if (typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(a, i), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(a, i), t.state !== u) {
        {
          var s = Be(e) || "Component";
          Wg.has(s) || (Wg.add(s), S("%s.componentWillReceiveProps(): Assigning directly to this.state is deprecated (except inside a component's constructor). Use setState instead.", s));
        }
        nS.enqueueReplaceState(t, t.state, null);
      }
    }
    function rS(e, t, a, i) {
      Yw(e, t, a);
      var u = e.stateNode;
      u.props = a, u.state = e.memoizedState, u.refs = {}, dg(e);
      var s = t.contextType;
      if (typeof s == "object" && s !== null)
        u.context = Vn(s);
      else {
        var f = Cf(e, t, !0);
        u.context = Tf(e, f);
      }
      {
        if (u.state === a) {
          var p = gt(t) || "Component";
          Zg.has(p) || (Zg.add(p), S("%s: It is not recommended to assign props directly to state because updates to props won't be reflected in state. In most cases, it is better to use props directly.", p));
        }
        e.mode & At && Bi.recordLegacyContextWarning(e, u), Bi.recordUnsafeLifecycleWarnings(e, u);
      }
      u.state = e.memoizedState;
      var v = t.getDerivedStateFromProps;
      if (typeof v == "function" && (tS(e, t, v, a), u.state = e.memoizedState), typeof t.getDerivedStateFromProps != "function" && typeof u.getSnapshotBeforeUpdate != "function" && (typeof u.UNSAFE_componentWillMount == "function" || typeof u.componentWillMount == "function") && (Iw(e, u), Zh(e, a, u, i), u.state = e.memoizedState), typeof u.componentDidMount == "function") {
        var y = vt;
        y |= Li, (e.mode & wt) !== xe && (y |= vl), e.flags |= y;
      }
    }
    function Qw(e, t, a, i) {
      var u = e.stateNode, s = e.memoizedProps;
      u.props = s;
      var f = u.context, p = t.contextType, v = Ba;
      if (typeof p == "object" && p !== null)
        v = Vn(p);
      else {
        var y = Cf(e, t, !0);
        v = Tf(e, y);
      }
      var g = t.getDerivedStateFromProps, x = typeof g == "function" || typeof u.getSnapshotBeforeUpdate == "function";
      !x && (typeof u.UNSAFE_componentWillReceiveProps == "function" || typeof u.componentWillReceiveProps == "function") && (s !== a || f !== v) && t0(e, u, a, v), mC();
      var R = e.memoizedState, L = u.state = R;
      if (Zh(e, a, u, i), L = e.memoizedState, s === a && R === L && !Mh() && !Jh()) {
        if (typeof u.componentDidMount == "function") {
          var z = vt;
          z |= Li, (e.mode & wt) !== xe && (z |= vl), e.flags |= z;
        }
        return !1;
      }
      typeof g == "function" && (tS(e, t, g, a), L = e.memoizedState);
      var H = Jh() || ZC(e, t, s, a, R, L, v);
      if (H) {
        if (!x && (typeof u.UNSAFE_componentWillMount == "function" || typeof u.componentWillMount == "function") && (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function") {
          var ie = vt;
          ie |= Li, (e.mode & wt) !== xe && (ie |= vl), e.flags |= ie;
        }
      } else {
        if (typeof u.componentDidMount == "function") {
          var _e = vt;
          _e |= Li, (e.mode & wt) !== xe && (_e |= vl), e.flags |= _e;
        }
        e.memoizedProps = a, e.memoizedState = L;
      }
      return u.props = a, u.state = L, u.context = v, H;
    }
    function Ww(e, t, a, i, u) {
      var s = t.stateNode;
      hC(e, t);
      var f = t.memoizedProps, p = t.type === t.elementType ? f : Ii(t.type, f);
      s.props = p;
      var v = t.pendingProps, y = s.context, g = a.contextType, x = Ba;
      if (typeof g == "object" && g !== null)
        x = Vn(g);
      else {
        var R = Cf(t, a, !0);
        x = Tf(t, R);
      }
      var L = a.getDerivedStateFromProps, z = typeof L == "function" || typeof s.getSnapshotBeforeUpdate == "function";
      !z && (typeof s.UNSAFE_componentWillReceiveProps == "function" || typeof s.componentWillReceiveProps == "function") && (f !== v || y !== x) && t0(t, s, i, x), mC();
      var H = t.memoizedState, ie = s.state = H;
      if (Zh(t, i, s, u), ie = t.memoizedState, f === v && H === ie && !Mh() && !Jh() && !Re)
        return typeof s.componentDidUpdate == "function" && (f !== e.memoizedProps || H !== e.memoizedState) && (t.flags |= vt), typeof s.getSnapshotBeforeUpdate == "function" && (f !== e.memoizedProps || H !== e.memoizedState) && (t.flags |= On), !1;
      typeof L == "function" && (tS(t, a, L, i), ie = t.memoizedState);
      var _e = Jh() || ZC(t, a, p, i, H, ie, x) || // TODO: In some cases, we'll end up checking if context has changed twice,
      // both before and after `shouldComponentUpdate` has been called. Not ideal,
      // but I'm loath to refactor this function. This only happens for memoized
      // components so it's not that common.
      Re;
      return _e ? (!z && (typeof s.UNSAFE_componentWillUpdate == "function" || typeof s.componentWillUpdate == "function") && (typeof s.componentWillUpdate == "function" && s.componentWillUpdate(i, ie, x), typeof s.UNSAFE_componentWillUpdate == "function" && s.UNSAFE_componentWillUpdate(i, ie, x)), typeof s.componentDidUpdate == "function" && (t.flags |= vt), typeof s.getSnapshotBeforeUpdate == "function" && (t.flags |= On)) : (typeof s.componentDidUpdate == "function" && (f !== e.memoizedProps || H !== e.memoizedState) && (t.flags |= vt), typeof s.getSnapshotBeforeUpdate == "function" && (f !== e.memoizedProps || H !== e.memoizedState) && (t.flags |= On), t.memoizedProps = i, t.memoizedState = ie), s.props = i, s.state = ie, s.context = x, _e;
    }
    function Qs(e, t) {
      return {
        value: e,
        source: t,
        stack: xi(t),
        digest: null
      };
    }
    function aS(e, t, a) {
      return {
        value: e,
        source: null,
        stack: a ?? null,
        digest: t ?? null
      };
    }
    function Gw(e, t) {
      return !0;
    }
    function iS(e, t) {
      try {
        var a = Gw(e, t);
        if (a === !1)
          return;
        var i = t.value, u = t.source, s = t.stack, f = s !== null ? s : "";
        if (i != null && i._suppressLogging) {
          if (e.tag === J)
            return;
          console.error(i);
        }
        var p = u ? Be(u) : null, v = p ? "The above error occurred in the <" + p + "> component:" : "The above error occurred in one of your React components:", y;
        if (e.tag === ee)
          y = `Consider adding an error boundary to your tree to customize error handling behavior.
Visit https://reactjs.org/link/error-boundaries to learn more about error boundaries.`;
        else {
          var g = Be(e) || "Anonymous";
          y = "React will try to recreate this component tree from scratch " + ("using the error boundary you provided, " + g + ".");
        }
        var x = v + `
` + f + `

` + ("" + y);
        console.error(x);
      } catch (R) {
        setTimeout(function() {
          throw R;
        });
      }
    }
    var qw = typeof WeakMap == "function" ? WeakMap : Map;
    function n0(e, t, a) {
      var i = bu(Vt, a);
      i.tag = cg, i.payload = {
        element: null
      };
      var u = t.value;
      return i.callback = function() {
        Pb(u), iS(e, t);
      }, i;
    }
    function lS(e, t, a) {
      var i = bu(Vt, a);
      i.tag = cg;
      var u = e.type.getDerivedStateFromError;
      if (typeof u == "function") {
        var s = t.value;
        i.payload = function() {
          return u(s);
        }, i.callback = function() {
          pT(e), iS(e, t);
        };
      }
      var f = e.stateNode;
      return f !== null && typeof f.componentDidCatch == "function" && (i.callback = function() {
        pT(e), iS(e, t), typeof u != "function" && jb(this);
        var v = t.value, y = t.stack;
        this.componentDidCatch(v, {
          componentStack: y !== null ? y : ""
        }), typeof u != "function" && (Hr(e.lanes, He) || S("%s: Error boundaries should implement getDerivedStateFromError(). In that method, return a state update to display an error message or fallback UI.", Be(e) || "Unknown"));
      }), i;
    }
    function r0(e, t, a) {
      var i = e.pingCache, u;
      if (i === null ? (i = e.pingCache = new qw(), u = /* @__PURE__ */ new Set(), i.set(t, u)) : (u = i.get(t), u === void 0 && (u = /* @__PURE__ */ new Set(), i.set(t, u))), !u.has(a)) {
        u.add(a);
        var s = Bb.bind(null, e, t, a);
        Ur && Wp(e, a), t.then(s, s);
      }
    }
    function Xw(e, t, a, i) {
      var u = e.updateQueue;
      if (u === null) {
        var s = /* @__PURE__ */ new Set();
        s.add(a), e.updateQueue = s;
      } else
        u.add(a);
    }
    function Kw(e, t) {
      var a = e.tag;
      if ((e.mode & Ze) === xe && (a === ye || a === ze || a === Fe)) {
        var i = e.alternate;
        i ? (e.updateQueue = i.updateQueue, e.memoizedState = i.memoizedState, e.lanes = i.lanes) : (e.updateQueue = null, e.memoizedState = null);
      }
    }
    function a0(e) {
      var t = e;
      do {
        if (t.tag === Te && Lw(t))
          return t;
        t = t.return;
      } while (t !== null);
      return null;
    }
    function i0(e, t, a, i, u) {
      if ((e.mode & Ze) === xe) {
        if (e === t)
          e.flags |= An;
        else {
          if (e.flags |= Ee, a.flags |= Rc, a.flags &= -52805, a.tag === J) {
            var s = a.alternate;
            if (s === null)
              a.tag = Ae;
            else {
              var f = bu(Vt, He);
              f.tag = Gh, Co(a, f, He);
            }
          }
          a.lanes = Qe(a.lanes, He);
        }
        return e;
      }
      return e.flags |= An, e.lanes = u, e;
    }
    function Zw(e, t, a, i, u) {
      if (a.flags |= ts, Ur && Wp(e, u), i !== null && typeof i == "object" && typeof i.then == "function") {
        var s = i;
        Kw(a), gr() && a.mode & Ze && XE();
        var f = a0(t);
        if (f !== null) {
          f.flags &= ~rr, i0(f, t, a, e, u), f.mode & Ze && r0(e, s, u), Xw(f, e, s);
          return;
        } else {
          if (!Hv(u)) {
            r0(e, s, u), jS();
            return;
          }
          var p = new Error("A component suspended while responding to synchronous input. This will cause the UI to be replaced with a loading indicator. To fix, updates that suspend should be wrapped with startTransition.");
          i = p;
        }
      } else if (gr() && a.mode & Ze) {
        XE();
        var v = a0(t);
        if (v !== null) {
          (v.flags & An) === we && (v.flags |= rr), i0(v, t, a, e, u), Zy(Qs(i, a));
          return;
        }
      }
      i = Qs(i, a), Lb(i);
      var y = t;
      do {
        switch (y.tag) {
          case ee: {
            var g = i;
            y.flags |= An;
            var x = ms(u);
            y.lanes = Qe(y.lanes, x);
            var R = n0(y, g, x);
            pg(y, R);
            return;
          }
          case J:
            var L = i, z = y.type, H = y.stateNode;
            if ((y.flags & Ee) === we && (typeof z.getDerivedStateFromError == "function" || H !== null && typeof H.componentDidCatch == "function" && !aT(H))) {
              y.flags |= An;
              var ie = ms(u);
              y.lanes = Qe(y.lanes, ie);
              var _e = lS(y, L, ie);
              pg(y, _e);
              return;
            }
            break;
        }
        y = y.return;
      } while (y !== null);
    }
    function Jw() {
      return null;
    }
    var Lp = U.ReactCurrentOwner, Qi = !1, uS, Np, oS, sS, cS, Ws, fS, Rm, Mp;
    uS = {}, Np = {}, oS = {}, sS = {}, cS = {}, Ws = !1, fS = {}, Rm = {}, Mp = {};
    function ra(e, t, a, i) {
      e === null ? t.child = oC(t, null, a, i) : t.child = bf(t, e.child, a, i);
    }
    function ex(e, t, a, i) {
      t.child = bf(t, e.child, null, i), t.child = bf(t, null, a, i);
    }
    function l0(e, t, a, i, u) {
      if (t.type !== t.elementType) {
        var s = a.propTypes;
        s && Vi(
          s,
          i,
          // Resolved props
          "prop",
          gt(a)
        );
      }
      var f = a.render, p = t.ref, v, y;
      Df(t, u), Jr(t);
      {
        if (Lp.current = t, kn(!0), v = zf(e, t, f, i, p, u), y = Uf(), t.mode & At) {
          nn(!0);
          try {
            v = zf(e, t, f, i, p, u), y = Uf();
          } finally {
            nn(!1);
          }
        }
        kn(!1);
      }
      return ea(), e !== null && !Qi ? (TC(e, t, u), _u(e, t, u)) : (gr() && y && Qy(t), t.flags |= Ha, ra(e, t, v, u), t.child);
    }
    function u0(e, t, a, i, u) {
      if (e === null) {
        var s = a.type;
        if (i_(s) && a.compare === null && // SimpleMemoComponent codepath doesn't resolve outer props either.
        a.defaultProps === void 0) {
          var f = s;
          return f = $f(s), t.tag = Fe, t.type = f, vS(t, s), o0(e, t, f, i, u);
        }
        {
          var p = s.propTypes;
          if (p && Vi(
            p,
            i,
            // Resolved props
            "prop",
            gt(s)
          ), a.defaultProps !== void 0) {
            var v = gt(s) || "Unknown";
            Mp[v] || (S("%s: Support for defaultProps will be removed from memo components in a future major release. Use JavaScript default parameters instead.", v), Mp[v] = !0);
          }
        }
        var y = XS(a.type, null, i, t, t.mode, u);
        return y.ref = t.ref, y.return = t, t.child = y, y;
      }
      {
        var g = a.type, x = g.propTypes;
        x && Vi(
          x,
          i,
          // Resolved props
          "prop",
          gt(g)
        );
      }
      var R = e.child, L = ES(e, u);
      if (!L) {
        var z = R.memoizedProps, H = a.compare;
        if (H = H !== null ? H : ve, H(z, i) && e.ref === t.ref)
          return _u(e, t, u);
      }
      t.flags |= Ha;
      var ie = Zs(R, i);
      return ie.ref = t.ref, ie.return = t, t.child = ie, ie;
    }
    function o0(e, t, a, i, u) {
      if (t.type !== t.elementType) {
        var s = t.elementType;
        if (s.$$typeof === Un) {
          var f = s, p = f._payload, v = f._init;
          try {
            s = v(p);
          } catch {
            s = null;
          }
          var y = s && s.propTypes;
          y && Vi(
            y,
            i,
            // Resolved (SimpleMemoComponent has no defaultProps)
            "prop",
            gt(s)
          );
        }
      }
      if (e !== null) {
        var g = e.memoizedProps;
        if (ve(g, i) && e.ref === t.ref && // Prevent bailout if the implementation changed due to hot reload.
        t.type === e.type)
          if (Qi = !1, t.pendingProps = i = g, ES(e, u))
            (e.flags & Rc) !== we && (Qi = !0);
          else return t.lanes = e.lanes, _u(e, t, u);
      }
      return dS(e, t, a, i, u);
    }
    function s0(e, t, a) {
      var i = t.pendingProps, u = i.children, s = e !== null ? e.memoizedState : null;
      if (i.mode === "hidden" || re)
        if ((t.mode & Ze) === xe) {
          var f = {
            baseLanes: B,
            cachePool: null,
            transitions: null
          };
          t.memoizedState = f, Am(t, a);
        } else if (Hr(a, Ar)) {
          var x = {
            baseLanes: B,
            cachePool: null,
            transitions: null
          };
          t.memoizedState = x;
          var R = s !== null ? s.baseLanes : a;
          Am(t, R);
        } else {
          var p = null, v;
          if (s !== null) {
            var y = s.baseLanes;
            v = Qe(y, a);
          } else
            v = a;
          t.lanes = t.childLanes = Ar;
          var g = {
            baseLanes: v,
            cachePool: p,
            transitions: null
          };
          return t.memoizedState = g, t.updateQueue = null, Am(t, v), null;
        }
      else {
        var L;
        s !== null ? (L = Qe(s.baseLanes, a), t.memoizedState = null) : L = a, Am(t, L);
      }
      return ra(e, t, u, a), t.child;
    }
    function tx(e, t, a) {
      var i = t.pendingProps;
      return ra(e, t, i, a), t.child;
    }
    function nx(e, t, a) {
      var i = t.pendingProps.children;
      return ra(e, t, i, a), t.child;
    }
    function rx(e, t, a) {
      {
        t.flags |= vt;
        {
          var i = t.stateNode;
          i.effectDuration = 0, i.passiveEffectDuration = 0;
        }
      }
      var u = t.pendingProps, s = u.children;
      return ra(e, t, s, a), t.child;
    }
    function c0(e, t) {
      var a = t.ref;
      (e === null && a !== null || e !== null && e.ref !== a) && (t.flags |= un, t.flags |= to);
    }
    function dS(e, t, a, i, u) {
      if (t.type !== t.elementType) {
        var s = a.propTypes;
        s && Vi(
          s,
          i,
          // Resolved props
          "prop",
          gt(a)
        );
      }
      var f;
      {
        var p = Cf(t, a, !0);
        f = Tf(t, p);
      }
      var v, y;
      Df(t, u), Jr(t);
      {
        if (Lp.current = t, kn(!0), v = zf(e, t, a, i, f, u), y = Uf(), t.mode & At) {
          nn(!0);
          try {
            v = zf(e, t, a, i, f, u), y = Uf();
          } finally {
            nn(!1);
          }
        }
        kn(!1);
      }
      return ea(), e !== null && !Qi ? (TC(e, t, u), _u(e, t, u)) : (gr() && y && Qy(t), t.flags |= Ha, ra(e, t, v, u), t.child);
    }
    function f0(e, t, a, i, u) {
      {
        switch (E_(t)) {
          case !1: {
            var s = t.stateNode, f = t.type, p = new f(t.memoizedProps, s.context), v = p.state;
            s.updater.enqueueSetState(s, v, null);
            break;
          }
          case !0: {
            t.flags |= Ee, t.flags |= An;
            var y = new Error("Simulated error coming from DevTools"), g = ms(u);
            t.lanes = Qe(t.lanes, g);
            var x = lS(t, Qs(y, t), g);
            pg(t, x);
            break;
          }
        }
        if (t.type !== t.elementType) {
          var R = a.propTypes;
          R && Vi(
            R,
            i,
            // Resolved props
            "prop",
            gt(a)
          );
        }
      }
      var L;
      Ll(a) ? (L = !0, Uh(t)) : L = !1, Df(t, u);
      var z = t.stateNode, H;
      z === null ? (xm(e, t), e0(t, a, i), rS(t, a, i, u), H = !0) : e === null ? H = Qw(t, a, i, u) : H = Ww(e, t, a, i, u);
      var ie = pS(e, t, a, H, L, u);
      {
        var _e = t.stateNode;
        H && _e.props !== i && (Ws || S("It looks like %s is reassigning its own `this.props` while rendering. This is not supported and can lead to confusing bugs.", Be(t) || "a component"), Ws = !0);
      }
      return ie;
    }
    function pS(e, t, a, i, u, s) {
      c0(e, t);
      var f = (t.flags & Ee) !== we;
      if (!i && !f)
        return u && QE(t, a, !1), _u(e, t, s);
      var p = t.stateNode;
      Lp.current = t;
      var v;
      if (f && typeof a.getDerivedStateFromError != "function")
        v = null, qC();
      else {
        Jr(t);
        {
          if (kn(!0), v = p.render(), t.mode & At) {
            nn(!0);
            try {
              p.render();
            } finally {
              nn(!1);
            }
          }
          kn(!1);
        }
        ea();
      }
      return t.flags |= Ha, e !== null && f ? ex(e, t, v, s) : ra(e, t, v, s), t.memoizedState = p.state, u && QE(t, a, !0), t.child;
    }
    function d0(e) {
      var t = e.stateNode;
      t.pendingContext ? YE(e, t.pendingContext, t.pendingContext !== t.context) : t.context && YE(e, t.context, !1), vg(e, t.containerInfo);
    }
    function ax(e, t, a) {
      if (d0(t), e === null)
        throw new Error("Should have a current fiber. This is a bug in React.");
      var i = t.pendingProps, u = t.memoizedState, s = u.element;
      hC(e, t), Zh(t, i, null, a);
      var f = t.memoizedState;
      t.stateNode;
      var p = f.element;
      if (u.isDehydrated) {
        var v = {
          element: p,
          isDehydrated: !1,
          cache: f.cache,
          pendingSuspenseBoundaries: f.pendingSuspenseBoundaries,
          transitions: f.transitions
        }, y = t.updateQueue;
        if (y.baseState = v, t.memoizedState = v, t.flags & rr) {
          var g = Qs(new Error("There was an error while hydrating. Because the error happened outside of a Suspense boundary, the entire root will switch to client rendering."), t);
          return p0(e, t, p, a, g);
        } else if (p !== s) {
          var x = Qs(new Error("This root received an early update, before anything was able hydrate. Switched the entire root to client rendering."), t);
          return p0(e, t, p, a, x);
        } else {
          uw(t);
          var R = oC(t, null, p, a);
          t.child = R;
          for (var L = R; L; )
            L.flags = L.flags & ~tn | Nr, L = L.sibling;
        }
      } else {
        if (xf(), p === s)
          return _u(e, t, a);
        ra(e, t, p, a);
      }
      return t.child;
    }
    function p0(e, t, a, i, u) {
      return xf(), Zy(u), t.flags |= rr, ra(e, t, a, i), t.child;
    }
    function ix(e, t, a) {
      SC(t), e === null && Ky(t);
      var i = t.type, u = t.pendingProps, s = e !== null ? e.memoizedProps : null, f = u.children, p = Ny(i, u);
      return p ? f = null : s !== null && Ny(i, s) && (t.flags |= ma), c0(e, t), ra(e, t, f, a), t.child;
    }
    function lx(e, t) {
      return e === null && Ky(t), null;
    }
    function ux(e, t, a, i) {
      xm(e, t);
      var u = t.pendingProps, s = a, f = s._payload, p = s._init, v = p(f);
      t.type = v;
      var y = t.tag = l_(v), g = Ii(v, u), x;
      switch (y) {
        case ye:
          return vS(t, v), t.type = v = $f(v), x = dS(null, t, v, g, i), x;
        case J:
          return t.type = v = YS(v), x = f0(null, t, v, g, i), x;
        case ze:
          return t.type = v = IS(v), x = l0(null, t, v, g, i), x;
        case et: {
          if (t.type !== t.elementType) {
            var R = v.propTypes;
            R && Vi(
              R,
              g,
              // Resolved for outer only
              "prop",
              gt(v)
            );
          }
          return x = u0(
            null,
            t,
            v,
            Ii(v.type, g),
            // The inner type can have defaults too
            i
          ), x;
        }
      }
      var L = "";
      throw v !== null && typeof v == "object" && v.$$typeof === Un && (L = " Did you wrap a component in React.lazy() more than once?"), new Error("Element type is invalid. Received a promise that resolves to: " + v + ". " + ("Lazy element type must resolve to a class or function." + L));
    }
    function ox(e, t, a, i, u) {
      xm(e, t), t.tag = J;
      var s;
      return Ll(a) ? (s = !0, Uh(t)) : s = !1, Df(t, u), e0(t, a, i), rS(t, a, i, u), pS(null, t, a, !0, s, u);
    }
    function sx(e, t, a, i) {
      xm(e, t);
      var u = t.pendingProps, s;
      {
        var f = Cf(t, a, !1);
        s = Tf(t, f);
      }
      Df(t, i);
      var p, v;
      Jr(t);
      {
        if (a.prototype && typeof a.prototype.render == "function") {
          var y = gt(a) || "Unknown";
          uS[y] || (S("The <%s /> component appears to have a render method, but doesn't extend React.Component. This is likely to cause errors. Change %s to extend React.Component instead.", y, y), uS[y] = !0);
        }
        t.mode & At && Bi.recordLegacyContextWarning(t, null), kn(!0), Lp.current = t, p = zf(null, t, a, u, s, i), v = Uf(), kn(!1);
      }
      if (ea(), t.flags |= Ha, typeof p == "object" && p !== null && typeof p.render == "function" && p.$$typeof === void 0) {
        var g = gt(a) || "Unknown";
        Np[g] || (S("The <%s /> component appears to be a function component that returns a class instance. Change %s to a class that extends React.Component instead. If you can't use a class try assigning the prototype on the function as a workaround. `%s.prototype = React.Component.prototype`. Don't use an arrow function since it cannot be called with `new` by React.", g, g, g), Np[g] = !0);
      }
      if (
        // Run these checks in production only if the flag is off.
        // Eventually we'll delete this branch altogether.
        typeof p == "object" && p !== null && typeof p.render == "function" && p.$$typeof === void 0
      ) {
        {
          var x = gt(a) || "Unknown";
          Np[x] || (S("The <%s /> component appears to be a function component that returns a class instance. Change %s to a class that extends React.Component instead. If you can't use a class try assigning the prototype on the function as a workaround. `%s.prototype = React.Component.prototype`. Don't use an arrow function since it cannot be called with `new` by React.", x, x, x), Np[x] = !0);
        }
        t.tag = J, t.memoizedState = null, t.updateQueue = null;
        var R = !1;
        return Ll(a) ? (R = !0, Uh(t)) : R = !1, t.memoizedState = p.state !== null && p.state !== void 0 ? p.state : null, dg(t), JC(t, p), rS(t, a, u, i), pS(null, t, a, !0, R, i);
      } else {
        if (t.tag = ye, t.mode & At) {
          nn(!0);
          try {
            p = zf(null, t, a, u, s, i), v = Uf();
          } finally {
            nn(!1);
          }
        }
        return gr() && v && Qy(t), ra(null, t, p, i), vS(t, a), t.child;
      }
    }
    function vS(e, t) {
      {
        if (t && t.childContextTypes && S("%s(...): childContextTypes cannot be defined on a function component.", t.displayName || t.name || "Component"), e.ref !== null) {
          var a = "", i = fr();
          i && (a += `

Check the render method of \`` + i + "`.");
          var u = i || "", s = e._debugSource;
          s && (u = s.fileName + ":" + s.lineNumber), cS[u] || (cS[u] = !0, S("Function components cannot be given refs. Attempts to access this ref will fail. Did you mean to use React.forwardRef()?%s", a));
        }
        if (t.defaultProps !== void 0) {
          var f = gt(t) || "Unknown";
          Mp[f] || (S("%s: Support for defaultProps will be removed from function components in a future major release. Use JavaScript default parameters instead.", f), Mp[f] = !0);
        }
        if (typeof t.getDerivedStateFromProps == "function") {
          var p = gt(t) || "Unknown";
          sS[p] || (S("%s: Function components do not support getDerivedStateFromProps.", p), sS[p] = !0);
        }
        if (typeof t.contextType == "object" && t.contextType !== null) {
          var v = gt(t) || "Unknown";
          oS[v] || (S("%s: Function components do not support contextType.", v), oS[v] = !0);
        }
      }
    }
    var hS = {
      dehydrated: null,
      treeContext: null,
      retryLane: Et
    };
    function mS(e) {
      return {
        baseLanes: e,
        cachePool: Jw(),
        transitions: null
      };
    }
    function cx(e, t) {
      var a = null;
      return {
        baseLanes: Qe(e.baseLanes, t),
        cachePool: a,
        transitions: e.transitions
      };
    }
    function fx(e, t, a, i) {
      if (t !== null) {
        var u = t.memoizedState;
        if (u === null)
          return !1;
      }
      return yg(e, Tp);
    }
    function dx(e, t) {
      return ys(e.childLanes, t);
    }
    function v0(e, t, a) {
      var i = t.pendingProps;
      C_(t) && (t.flags |= Ee);
      var u = $i.current, s = !1, f = (t.flags & Ee) !== we;
      if (f || fx(u, e) ? (s = !0, t.flags &= ~Ee) : (e === null || e.memoizedState !== null) && (u = Ow(u, CC)), u = Of(u), Ro(t, u), e === null) {
        Ky(t);
        var p = t.memoizedState;
        if (p !== null) {
          var v = p.dehydrated;
          if (v !== null)
            return yx(t, v);
        }
        var y = i.children, g = i.fallback;
        if (s) {
          var x = px(t, y, g, a), R = t.child;
          return R.memoizedState = mS(a), t.memoizedState = hS, x;
        } else
          return yS(t, y);
      } else {
        var L = e.memoizedState;
        if (L !== null) {
          var z = L.dehydrated;
          if (z !== null)
            return gx(e, t, f, i, z, L, a);
        }
        if (s) {
          var H = i.fallback, ie = i.children, _e = hx(e, t, ie, H, a), ge = t.child, yt = e.child.memoizedState;
          return ge.memoizedState = yt === null ? mS(a) : cx(yt, a), ge.childLanes = dx(e, a), t.memoizedState = hS, _e;
        } else {
          var ot = i.children, D = vx(e, t, ot, a);
          return t.memoizedState = null, D;
        }
      }
    }
    function yS(e, t, a) {
      var i = e.mode, u = {
        mode: "visible",
        children: t
      }, s = gS(u, i);
      return s.return = e, e.child = s, s;
    }
    function px(e, t, a, i) {
      var u = e.mode, s = e.child, f = {
        mode: "hidden",
        children: t
      }, p, v;
      return (u & Ze) === xe && s !== null ? (p = s, p.childLanes = B, p.pendingProps = f, e.mode & Rt && (p.actualDuration = 0, p.actualStartTime = -1, p.selfBaseDuration = 0, p.treeBaseDuration = 0), v = Lo(a, u, i, null)) : (p = gS(f, u), v = Lo(a, u, i, null)), p.return = e, v.return = e, p.sibling = v, e.child = p, v;
    }
    function gS(e, t, a) {
      return hT(e, t, B, null);
    }
    function h0(e, t) {
      return Zs(e, t);
    }
    function vx(e, t, a, i) {
      var u = e.child, s = u.sibling, f = h0(u, {
        mode: "visible",
        children: a
      });
      if ((t.mode & Ze) === xe && (f.lanes = i), f.return = t, f.sibling = null, s !== null) {
        var p = t.deletions;
        p === null ? (t.deletions = [s], t.flags |= ha) : p.push(s);
      }
      return t.child = f, f;
    }
    function hx(e, t, a, i, u) {
      var s = t.mode, f = e.child, p = f.sibling, v = {
        mode: "hidden",
        children: a
      }, y;
      if (
        // In legacy mode, we commit the primary tree as if it successfully
        // completed, even though it's in an inconsistent state.
        (s & Ze) === xe && // Make sure we're on the second pass, i.e. the primary child fragment was
        // already cloned. In legacy mode, the only case where this isn't true is
        // when DevTools forces us to display a fallback; we skip the first render
        // pass entirely and go straight to rendering the fallback. (In Concurrent
        // Mode, SuspenseList can also trigger this scenario, but this is a legacy-
        // only codepath.)
        t.child !== f
      ) {
        var g = t.child;
        y = g, y.childLanes = B, y.pendingProps = v, t.mode & Rt && (y.actualDuration = 0, y.actualStartTime = -1, y.selfBaseDuration = f.selfBaseDuration, y.treeBaseDuration = f.treeBaseDuration), t.deletions = null;
      } else
        y = h0(f, v), y.subtreeFlags = f.subtreeFlags & Sn;
      var x;
      return p !== null ? x = Zs(p, i) : (x = Lo(i, s, u, null), x.flags |= tn), x.return = t, y.return = t, y.sibling = x, t.child = y, x;
    }
    function wm(e, t, a, i) {
      i !== null && Zy(i), bf(t, e.child, null, a);
      var u = t.pendingProps, s = u.children, f = yS(t, s);
      return f.flags |= tn, t.memoizedState = null, f;
    }
    function mx(e, t, a, i, u) {
      var s = t.mode, f = {
        mode: "visible",
        children: a
      }, p = gS(f, s), v = Lo(i, s, u, null);
      return v.flags |= tn, p.return = t, v.return = t, p.sibling = v, t.child = p, (t.mode & Ze) !== xe && bf(t, e.child, null, u), v;
    }
    function yx(e, t, a) {
      return (e.mode & Ze) === xe ? (S("Cannot hydrate Suspense in legacy mode. Switch from ReactDOM.hydrate(element, container) to ReactDOMClient.hydrateRoot(container, <App />).render(element) or remove the Suspense components from the server rendered components."), e.lanes = He) : Ay(t) ? e.lanes = ar : e.lanes = Ar, null;
    }
    function gx(e, t, a, i, u, s, f) {
      if (a)
        if (t.flags & rr) {
          t.flags &= ~rr;
          var D = aS(new Error("There was an error while hydrating this Suspense boundary. Switched to client rendering."));
          return wm(e, t, f, D);
        } else {
          if (t.memoizedState !== null)
            return t.child = e.child, t.flags |= Ee, null;
          var F = i.children, k = i.fallback, W = mx(e, t, F, k, f), ce = t.child;
          return ce.memoizedState = mS(f), t.memoizedState = hS, W;
        }
      else {
        if (iw(), (t.mode & Ze) === xe)
          return wm(
            e,
            t,
            f,
            // TODO: When we delete legacy mode, we should make this error argument
            // required — every concurrent mode path that causes hydration to
            // de-opt to client rendering should have an error message.
            null
          );
        if (Ay(u)) {
          var p, v, y;
          {
            var g = T1(u);
            p = g.digest, v = g.message, y = g.stack;
          }
          var x;
          v ? x = new Error(v) : x = new Error("The server could not finish this Suspense boundary, likely due to an error during server rendering. Switched to client rendering.");
          var R = aS(x, p, y);
          return wm(e, t, f, R);
        }
        var L = Hr(f, e.childLanes);
        if (Qi || L) {
          var z = Um();
          if (z !== null) {
            var H = Ad(z, f);
            if (H !== Et && H !== s.retryLane) {
              s.retryLane = H;
              var ie = Vt;
              xa(e, H), er(z, e, H, ie);
            }
          }
          jS();
          var _e = aS(new Error("This Suspense boundary received an update before it finished hydrating. This caused the boundary to switch to client rendering. The usual way to fix this is to wrap the original update in startTransition."));
          return wm(e, t, f, _e);
        } else if (FE(u)) {
          t.flags |= Ee, t.child = e.child;
          var ge = $b.bind(null, e);
          return R1(u, ge), null;
        } else {
          ow(t, u, s.treeContext);
          var yt = i.children, ot = yS(t, yt);
          return ot.flags |= Nr, ot;
        }
      }
    }
    function m0(e, t, a) {
      e.lanes = Qe(e.lanes, t);
      var i = e.alternate;
      i !== null && (i.lanes = Qe(i.lanes, t)), og(e.return, t, a);
    }
    function Sx(e, t, a) {
      for (var i = t; i !== null; ) {
        if (i.tag === Te) {
          var u = i.memoizedState;
          u !== null && m0(i, a, e);
        } else if (i.tag === De)
          m0(i, a, e);
        else if (i.child !== null) {
          i.child.return = i, i = i.child;
          continue;
        }
        if (i === e)
          return;
        for (; i.sibling === null; ) {
          if (i.return === null || i.return === e)
            return;
          i = i.return;
        }
        i.sibling.return = i.return, i = i.sibling;
      }
    }
    function Ex(e) {
      for (var t = e, a = null; t !== null; ) {
        var i = t.alternate;
        i !== null && nm(i) === null && (a = t), t = t.sibling;
      }
      return a;
    }
    function Cx(e) {
      if (e !== void 0 && e !== "forwards" && e !== "backwards" && e !== "together" && !fS[e])
        if (fS[e] = !0, typeof e == "string")
          switch (e.toLowerCase()) {
            case "together":
            case "forwards":
            case "backwards": {
              S('"%s" is not a valid value for revealOrder on <SuspenseList />. Use lowercase "%s" instead.', e, e.toLowerCase());
              break;
            }
            case "forward":
            case "backward": {
              S('"%s" is not a valid value for revealOrder on <SuspenseList />. React uses the -s suffix in the spelling. Use "%ss" instead.', e, e.toLowerCase());
              break;
            }
            default:
              S('"%s" is not a supported revealOrder on <SuspenseList />. Did you mean "together", "forwards" or "backwards"?', e);
              break;
          }
        else
          S('%s is not a supported value for revealOrder on <SuspenseList />. Did you mean "together", "forwards" or "backwards"?', e);
    }
    function Tx(e, t) {
      e !== void 0 && !Rm[e] && (e !== "collapsed" && e !== "hidden" ? (Rm[e] = !0, S('"%s" is not a supported value for tail on <SuspenseList />. Did you mean "collapsed" or "hidden"?', e)) : t !== "forwards" && t !== "backwards" && (Rm[e] = !0, S('<SuspenseList tail="%s" /> is only valid if revealOrder is "forwards" or "backwards". Did you mean to specify revealOrder="forwards"?', e)));
    }
    function y0(e, t) {
      {
        var a = Xe(e), i = !a && typeof Nt(e) == "function";
        if (a || i) {
          var u = a ? "array" : "iterable";
          return S("A nested %s was passed to row #%s in <SuspenseList />. Wrap it in an additional SuspenseList to configure its revealOrder: <SuspenseList revealOrder=...> ... <SuspenseList revealOrder=...>{%s}</SuspenseList> ... </SuspenseList>", u, t, u), !1;
        }
      }
      return !0;
    }
    function Rx(e, t) {
      if ((t === "forwards" || t === "backwards") && e !== void 0 && e !== null && e !== !1)
        if (Xe(e)) {
          for (var a = 0; a < e.length; a++)
            if (!y0(e[a], a))
              return;
        } else {
          var i = Nt(e);
          if (typeof i == "function") {
            var u = i.call(e);
            if (u)
              for (var s = u.next(), f = 0; !s.done; s = u.next()) {
                if (!y0(s.value, f))
                  return;
                f++;
              }
          } else
            S('A single row was passed to a <SuspenseList revealOrder="%s" />. This is not useful since it needs multiple rows. Did you mean to pass multiple children or an array?', t);
        }
    }
    function SS(e, t, a, i, u) {
      var s = e.memoizedState;
      s === null ? e.memoizedState = {
        isBackwards: t,
        rendering: null,
        renderingStartTime: 0,
        last: i,
        tail: a,
        tailMode: u
      } : (s.isBackwards = t, s.rendering = null, s.renderingStartTime = 0, s.last = i, s.tail = a, s.tailMode = u);
    }
    function g0(e, t, a) {
      var i = t.pendingProps, u = i.revealOrder, s = i.tail, f = i.children;
      Cx(u), Tx(s, u), Rx(f, u), ra(e, t, f, a);
      var p = $i.current, v = yg(p, Tp);
      if (v)
        p = gg(p, Tp), t.flags |= Ee;
      else {
        var y = e !== null && (e.flags & Ee) !== we;
        y && Sx(t, t.child, a), p = Of(p);
      }
      if (Ro(t, p), (t.mode & Ze) === xe)
        t.memoizedState = null;
      else
        switch (u) {
          case "forwards": {
            var g = Ex(t.child), x;
            g === null ? (x = t.child, t.child = null) : (x = g.sibling, g.sibling = null), SS(
              t,
              !1,
              // isBackwards
              x,
              g,
              s
            );
            break;
          }
          case "backwards": {
            var R = null, L = t.child;
            for (t.child = null; L !== null; ) {
              var z = L.alternate;
              if (z !== null && nm(z) === null) {
                t.child = L;
                break;
              }
              var H = L.sibling;
              L.sibling = R, R = L, L = H;
            }
            SS(
              t,
              !0,
              // isBackwards
              R,
              null,
              // last
              s
            );
            break;
          }
          case "together": {
            SS(
              t,
              !1,
              // isBackwards
              null,
              // tail
              null,
              // last
              void 0
            );
            break;
          }
          default:
            t.memoizedState = null;
        }
      return t.child;
    }
    function wx(e, t, a) {
      vg(t, t.stateNode.containerInfo);
      var i = t.pendingProps;
      return e === null ? t.child = bf(t, null, i, a) : ra(e, t, i, a), t.child;
    }
    var S0 = !1;
    function xx(e, t, a) {
      var i = t.type, u = i._context, s = t.pendingProps, f = t.memoizedProps, p = s.value;
      {
        "value" in s || S0 || (S0 = !0, S("The `value` prop is required for the `<Context.Provider>`. Did you misspell it or forget to pass it?"));
        var v = t.type.propTypes;
        v && Vi(v, s, "prop", "Context.Provider");
      }
      if (fC(t, u, p), f !== null) {
        var y = f.value;
        if (I(y, p)) {
          if (f.children === s.children && !Mh())
            return _u(e, t, a);
        } else
          Cw(t, u, a);
      }
      var g = s.children;
      return ra(e, t, g, a), t.child;
    }
    var E0 = !1;
    function bx(e, t, a) {
      var i = t.type;
      i._context === void 0 ? i !== i.Consumer && (E0 || (E0 = !0, S("Rendering <Context> directly is not supported and will be removed in a future major release. Did you mean to render <Context.Consumer> instead?"))) : i = i._context;
      var u = t.pendingProps, s = u.children;
      typeof s != "function" && S("A context consumer was rendered with multiple children, or a child that isn't a function. A context consumer expects a single child that is a function. If you did pass a function, make sure there is no trailing or leading whitespace around it."), Df(t, a);
      var f = Vn(i);
      Jr(t);
      var p;
      return Lp.current = t, kn(!0), p = s(f), kn(!1), ea(), t.flags |= Ha, ra(e, t, p, a), t.child;
    }
    function zp() {
      Qi = !0;
    }
    function xm(e, t) {
      (t.mode & Ze) === xe && e !== null && (e.alternate = null, t.alternate = null, t.flags |= tn);
    }
    function _u(e, t, a) {
      return e !== null && (t.dependencies = e.dependencies), qC(), Qp(t.lanes), Hr(a, t.childLanes) ? (Sw(e, t), t.child) : null;
    }
    function _x(e, t, a) {
      {
        var i = t.return;
        if (i === null)
          throw new Error("Cannot swap the root fiber.");
        if (e.alternate = null, t.alternate = null, a.index = t.index, a.sibling = t.sibling, a.return = t.return, a.ref = t.ref, t === i.child)
          i.child = a;
        else {
          var u = i.child;
          if (u === null)
            throw new Error("Expected parent to have a child.");
          for (; u.sibling !== t; )
            if (u = u.sibling, u === null)
              throw new Error("Expected to find the previous sibling.");
          u.sibling = a;
        }
        var s = i.deletions;
        return s === null ? (i.deletions = [e], i.flags |= ha) : s.push(e), a.flags |= tn, a;
      }
    }
    function ES(e, t) {
      var a = e.lanes;
      return !!Hr(a, t);
    }
    function Dx(e, t, a) {
      switch (t.tag) {
        case ee:
          d0(t), t.stateNode, xf();
          break;
        case te:
          SC(t);
          break;
        case J: {
          var i = t.type;
          Ll(i) && Uh(t);
          break;
        }
        case se:
          vg(t, t.stateNode.containerInfo);
          break;
        case Yt: {
          var u = t.memoizedProps.value, s = t.type._context;
          fC(t, s, u);
          break;
        }
        case We:
          {
            var f = Hr(a, t.childLanes);
            f && (t.flags |= vt);
            {
              var p = t.stateNode;
              p.effectDuration = 0, p.passiveEffectDuration = 0;
            }
          }
          break;
        case Te: {
          var v = t.memoizedState;
          if (v !== null) {
            if (v.dehydrated !== null)
              return Ro(t, Of($i.current)), t.flags |= Ee, null;
            var y = t.child, g = y.childLanes;
            if (Hr(a, g))
              return v0(e, t, a);
            Ro(t, Of($i.current));
            var x = _u(e, t, a);
            return x !== null ? x.sibling : null;
          } else
            Ro(t, Of($i.current));
          break;
        }
        case De: {
          var R = (e.flags & Ee) !== we, L = Hr(a, t.childLanes);
          if (R) {
            if (L)
              return g0(e, t, a);
            t.flags |= Ee;
          }
          var z = t.memoizedState;
          if (z !== null && (z.rendering = null, z.tail = null, z.lastEffect = null), Ro(t, $i.current), L)
            break;
          return null;
        }
        case Le:
        case Zt:
          return t.lanes = B, s0(e, t, a);
      }
      return _u(e, t, a);
    }
    function C0(e, t, a) {
      if (t._debugNeedsRemount && e !== null)
        return _x(e, t, XS(t.type, t.key, t.pendingProps, t._debugOwner || null, t.mode, t.lanes));
      if (e !== null) {
        var i = e.memoizedProps, u = t.pendingProps;
        if (i !== u || Mh() || // Force a re-render if the implementation changed due to hot reload:
        t.type !== e.type)
          Qi = !0;
        else {
          var s = ES(e, a);
          if (!s && // If this is the second pass of an error or suspense boundary, there
          // may not be work scheduled on `current`, so we check for this flag.
          (t.flags & Ee) === we)
            return Qi = !1, Dx(e, t, a);
          (e.flags & Rc) !== we ? Qi = !0 : Qi = !1;
        }
      } else if (Qi = !1, gr() && J1(t)) {
        var f = t.index, p = ew();
        qE(t, p, f);
      }
      switch (t.lanes = B, t.tag) {
        case pt:
          return sx(e, t, t.type, a);
        case Pt: {
          var v = t.elementType;
          return ux(e, t, v, a);
        }
        case ye: {
          var y = t.type, g = t.pendingProps, x = t.elementType === y ? g : Ii(y, g);
          return dS(e, t, y, x, a);
        }
        case J: {
          var R = t.type, L = t.pendingProps, z = t.elementType === R ? L : Ii(R, L);
          return f0(e, t, R, z, a);
        }
        case ee:
          return ax(e, t, a);
        case te:
          return ix(e, t, a);
        case Ue:
          return lx(e, t);
        case Te:
          return v0(e, t, a);
        case se:
          return wx(e, t, a);
        case ze: {
          var H = t.type, ie = t.pendingProps, _e = t.elementType === H ? ie : Ii(H, ie);
          return l0(e, t, H, _e, a);
        }
        case Je:
          return tx(e, t, a);
        case rt:
          return nx(e, t, a);
        case We:
          return rx(e, t, a);
        case Yt:
          return xx(e, t, a);
        case bn:
          return bx(e, t, a);
        case et: {
          var ge = t.type, yt = t.pendingProps, ot = Ii(ge, yt);
          if (t.type !== t.elementType) {
            var D = ge.propTypes;
            D && Vi(
              D,
              ot,
              // Resolved for outer only
              "prop",
              gt(ge)
            );
          }
          return ot = Ii(ge.type, ot), u0(e, t, ge, ot, a);
        }
        case Fe:
          return o0(e, t, t.type, t.pendingProps, a);
        case Ae: {
          var F = t.type, k = t.pendingProps, W = t.elementType === F ? k : Ii(F, k);
          return ox(e, t, F, W, a);
        }
        case De:
          return g0(e, t, a);
        case Ge:
          break;
        case Le:
          return s0(e, t, a);
      }
      throw new Error("Unknown unit of work tag (" + t.tag + "). This error is likely caused by a bug in React. Please file an issue.");
    }
    function Af(e) {
      e.flags |= vt;
    }
    function T0(e) {
      e.flags |= un, e.flags |= to;
    }
    var R0, CS, w0, x0;
    R0 = function(e, t, a, i) {
      for (var u = t.child; u !== null; ) {
        if (u.tag === te || u.tag === Ue)
          XR(e, u.stateNode);
        else if (u.tag !== se) {
          if (u.child !== null) {
            u.child.return = u, u = u.child;
            continue;
          }
        }
        if (u === t)
          return;
        for (; u.sibling === null; ) {
          if (u.return === null || u.return === t)
            return;
          u = u.return;
        }
        u.sibling.return = u.return, u = u.sibling;
      }
    }, CS = function(e, t) {
    }, w0 = function(e, t, a, i, u) {
      var s = e.memoizedProps;
      if (s !== i) {
        var f = t.stateNode, p = hg(), v = ZR(f, a, s, i, u, p);
        t.updateQueue = v, v && Af(t);
      }
    }, x0 = function(e, t, a, i) {
      a !== i && Af(t);
    };
    function Up(e, t) {
      if (!gr())
        switch (e.tailMode) {
          case "hidden": {
            for (var a = e.tail, i = null; a !== null; )
              a.alternate !== null && (i = a), a = a.sibling;
            i === null ? e.tail = null : i.sibling = null;
            break;
          }
          case "collapsed": {
            for (var u = e.tail, s = null; u !== null; )
              u.alternate !== null && (s = u), u = u.sibling;
            s === null ? !t && e.tail !== null ? e.tail.sibling = null : e.tail = null : s.sibling = null;
            break;
          }
        }
    }
    function Er(e) {
      var t = e.alternate !== null && e.alternate.child === e.child, a = B, i = we;
      if (t) {
        if ((e.mode & Rt) !== xe) {
          for (var v = e.selfBaseDuration, y = e.child; y !== null; )
            a = Qe(a, Qe(y.lanes, y.childLanes)), i |= y.subtreeFlags & Sn, i |= y.flags & Sn, v += y.treeBaseDuration, y = y.sibling;
          e.treeBaseDuration = v;
        } else
          for (var g = e.child; g !== null; )
            a = Qe(a, Qe(g.lanes, g.childLanes)), i |= g.subtreeFlags & Sn, i |= g.flags & Sn, g.return = e, g = g.sibling;
        e.subtreeFlags |= i;
      } else {
        if ((e.mode & Rt) !== xe) {
          for (var u = e.actualDuration, s = e.selfBaseDuration, f = e.child; f !== null; )
            a = Qe(a, Qe(f.lanes, f.childLanes)), i |= f.subtreeFlags, i |= f.flags, u += f.actualDuration, s += f.treeBaseDuration, f = f.sibling;
          e.actualDuration = u, e.treeBaseDuration = s;
        } else
          for (var p = e.child; p !== null; )
            a = Qe(a, Qe(p.lanes, p.childLanes)), i |= p.subtreeFlags, i |= p.flags, p.return = e, p = p.sibling;
        e.subtreeFlags |= i;
      }
      return e.childLanes = a, t;
    }
    function kx(e, t, a) {
      if (pw() && (t.mode & Ze) !== xe && (t.flags & Ee) === we)
        return nC(t), xf(), t.flags |= rr | ts | An, !1;
      var i = Vh(t);
      if (a !== null && a.dehydrated !== null)
        if (e === null) {
          if (!i)
            throw new Error("A dehydrated suspense component was completed without a hydrated node. This is probably a bug in React.");
          if (fw(t), Er(t), (t.mode & Rt) !== xe) {
            var u = a !== null;
            if (u) {
              var s = t.child;
              s !== null && (t.treeBaseDuration -= s.treeBaseDuration);
            }
          }
          return !1;
        } else {
          if (xf(), (t.flags & Ee) === we && (t.memoizedState = null), t.flags |= vt, Er(t), (t.mode & Rt) !== xe) {
            var f = a !== null;
            if (f) {
              var p = t.child;
              p !== null && (t.treeBaseDuration -= p.treeBaseDuration);
            }
          }
          return !1;
        }
      else
        return rC(), !0;
    }
    function b0(e, t, a) {
      var i = t.pendingProps;
      switch (Wy(t), t.tag) {
        case pt:
        case Pt:
        case Fe:
        case ye:
        case ze:
        case Je:
        case rt:
        case We:
        case bn:
        case et:
          return Er(t), null;
        case J: {
          var u = t.type;
          return Ll(u) && zh(t), Er(t), null;
        }
        case ee: {
          var s = t.stateNode;
          if (kf(t), $y(t), Eg(), s.pendingContext && (s.context = s.pendingContext, s.pendingContext = null), e === null || e.child === null) {
            var f = Vh(t);
            if (f)
              Af(t);
            else if (e !== null) {
              var p = e.memoizedState;
              // Check if this is a client root
              (!p.isDehydrated || // Check if we reverted to client rendering (e.g. due to an error)
              (t.flags & rr) !== we) && (t.flags |= On, rC());
            }
          }
          return CS(e, t), Er(t), null;
        }
        case te: {
          mg(t);
          var v = gC(), y = t.type;
          if (e !== null && t.stateNode != null)
            w0(e, t, y, i, v), e.ref !== t.ref && T0(t);
          else {
            if (!i) {
              if (t.stateNode === null)
                throw new Error("We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue.");
              return Er(t), null;
            }
            var g = hg(), x = Vh(t);
            if (x)
              sw(t, v, g) && Af(t);
            else {
              var R = qR(y, i, v, g, t);
              R0(R, t, !1, !1), t.stateNode = R, KR(R, y, i, v) && Af(t);
            }
            t.ref !== null && T0(t);
          }
          return Er(t), null;
        }
        case Ue: {
          var L = i;
          if (e && t.stateNode != null) {
            var z = e.memoizedProps;
            x0(e, t, z, L);
          } else {
            if (typeof L != "string" && t.stateNode === null)
              throw new Error("We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue.");
            var H = gC(), ie = hg(), _e = Vh(t);
            _e ? cw(t) && Af(t) : t.stateNode = JR(L, H, ie, t);
          }
          return Er(t), null;
        }
        case Te: {
          Lf(t);
          var ge = t.memoizedState;
          if (e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
            var yt = kx(e, t, ge);
            if (!yt)
              return t.flags & An ? t : null;
          }
          if ((t.flags & Ee) !== we)
            return t.lanes = a, (t.mode & Rt) !== xe && Ig(t), t;
          var ot = ge !== null, D = e !== null && e.memoizedState !== null;
          if (ot !== D && ot) {
            var F = t.child;
            if (F.flags |= gn, (t.mode & Ze) !== xe) {
              var k = e === null && (t.memoizedProps.unstable_avoidThisFallback !== !0 || !0);
              k || yg($i.current, CC) ? Ob() : jS();
            }
          }
          var W = t.updateQueue;
          if (W !== null && (t.flags |= vt), Er(t), (t.mode & Rt) !== xe && ot) {
            var ce = t.child;
            ce !== null && (t.treeBaseDuration -= ce.treeBaseDuration);
          }
          return null;
        }
        case se:
          return kf(t), CS(e, t), e === null && Q1(t.stateNode.containerInfo), Er(t), null;
        case Yt:
          var le = t.type._context;
          return ug(le, t), Er(t), null;
        case Ae: {
          var Ve = t.type;
          return Ll(Ve) && zh(t), Er(t), null;
        }
        case De: {
          Lf(t);
          var Ie = t.memoizedState;
          if (Ie === null)
            return Er(t), null;
          var Ft = (t.flags & Ee) !== we, bt = Ie.rendering;
          if (bt === null)
            if (Ft)
              Up(Ie, !1);
            else {
              var Mn = Nb() && (e === null || (e.flags & Ee) === we);
              if (!Mn)
                for (var _t = t.child; _t !== null; ) {
                  var xn = nm(_t);
                  if (xn !== null) {
                    Ft = !0, t.flags |= Ee, Up(Ie, !1);
                    var Yr = xn.updateQueue;
                    return Yr !== null && (t.updateQueue = Yr, t.flags |= vt), t.subtreeFlags = we, Ew(t, a), Ro(t, gg($i.current, Tp)), t.child;
                  }
                  _t = _t.sibling;
                }
              Ie.tail !== null && Ln() > W0() && (t.flags |= Ee, Ft = !0, Up(Ie, !1), t.lanes = _d);
            }
          else {
            if (!Ft) {
              var xr = nm(bt);
              if (xr !== null) {
                t.flags |= Ee, Ft = !0;
                var Ya = xr.updateQueue;
                if (Ya !== null && (t.updateQueue = Ya, t.flags |= vt), Up(Ie, !0), Ie.tail === null && Ie.tailMode === "hidden" && !bt.alternate && !gr())
                  return Er(t), null;
              } else // The time it took to render last row is greater than the remaining
              // time we have to render. So rendering one more row would likely
              // exceed it.
              Ln() * 2 - Ie.renderingStartTime > W0() && a !== Ar && (t.flags |= Ee, Ft = !0, Up(Ie, !1), t.lanes = _d);
            }
            if (Ie.isBackwards)
              bt.sibling = t.child, t.child = bt;
            else {
              var la = Ie.last;
              la !== null ? la.sibling = bt : t.child = bt, Ie.last = bt;
            }
          }
          if (Ie.tail !== null) {
            var ua = Ie.tail;
            Ie.rendering = ua, Ie.tail = ua.sibling, Ie.renderingStartTime = Ln(), ua.sibling = null;
            var Ir = $i.current;
            return Ft ? Ir = gg(Ir, Tp) : Ir = Of(Ir), Ro(t, Ir), ua;
          }
          return Er(t), null;
        }
        case Ge:
          break;
        case Le:
        case Zt: {
          FS(t);
          var Nu = t.memoizedState, Yf = Nu !== null;
          if (e !== null) {
            var Kp = e.memoizedState, jl = Kp !== null;
            jl !== Yf && // LegacyHidden doesn't do any hiding — it only pre-renders.
            !re && (t.flags |= gn);
          }
          return !Yf || (t.mode & Ze) === xe ? Er(t) : Hr(Fl, Ar) && (Er(t), t.subtreeFlags & (tn | vt) && (t.flags |= gn)), null;
        }
        case jt:
          return null;
        case Ot:
          return null;
      }
      throw new Error("Unknown unit of work tag (" + t.tag + "). This error is likely caused by a bug in React. Please file an issue.");
    }
    function Ox(e, t, a) {
      switch (Wy(t), t.tag) {
        case J: {
          var i = t.type;
          Ll(i) && zh(t);
          var u = t.flags;
          return u & An ? (t.flags = u & ~An | Ee, (t.mode & Rt) !== xe && Ig(t), t) : null;
        }
        case ee: {
          t.stateNode, kf(t), $y(t), Eg();
          var s = t.flags;
          return (s & An) !== we && (s & Ee) === we ? (t.flags = s & ~An | Ee, t) : null;
        }
        case te:
          return mg(t), null;
        case Te: {
          Lf(t);
          var f = t.memoizedState;
          if (f !== null && f.dehydrated !== null) {
            if (t.alternate === null)
              throw new Error("Threw in newly mounted dehydrated component. This is likely a bug in React. Please file an issue.");
            xf();
          }
          var p = t.flags;
          return p & An ? (t.flags = p & ~An | Ee, (t.mode & Rt) !== xe && Ig(t), t) : null;
        }
        case De:
          return Lf(t), null;
        case se:
          return kf(t), null;
        case Yt:
          var v = t.type._context;
          return ug(v, t), null;
        case Le:
        case Zt:
          return FS(t), null;
        case jt:
          return null;
        default:
          return null;
      }
    }
    function _0(e, t, a) {
      switch (Wy(t), t.tag) {
        case J: {
          var i = t.type.childContextTypes;
          i != null && zh(t);
          break;
        }
        case ee: {
          t.stateNode, kf(t), $y(t), Eg();
          break;
        }
        case te: {
          mg(t);
          break;
        }
        case se:
          kf(t);
          break;
        case Te:
          Lf(t);
          break;
        case De:
          Lf(t);
          break;
        case Yt:
          var u = t.type._context;
          ug(u, t);
          break;
        case Le:
        case Zt:
          FS(t);
          break;
      }
    }
    var D0 = null;
    D0 = /* @__PURE__ */ new Set();
    var bm = !1, Cr = !1, Lx = typeof WeakSet == "function" ? WeakSet : Set, he = null, Hf = null, Ff = null;
    function Nx(e) {
      pl(null, function() {
        throw e;
      }), es();
    }
    var Mx = function(e, t) {
      if (t.props = e.memoizedProps, t.state = e.memoizedState, e.mode & Rt)
        try {
          Al(), t.componentWillUnmount();
        } finally {
          Ul(e);
        }
      else
        t.componentWillUnmount();
    };
    function k0(e, t) {
      try {
        bo(Gn, e);
      } catch (a) {
        Wt(e, t, a);
      }
    }
    function TS(e, t, a) {
      try {
        Mx(e, a);
      } catch (i) {
        Wt(e, t, i);
      }
    }
    function zx(e, t, a) {
      try {
        a.componentDidMount();
      } catch (i) {
        Wt(e, t, i);
      }
    }
    function O0(e, t) {
      try {
        N0(e);
      } catch (a) {
        Wt(e, t, a);
      }
    }
    function jf(e, t) {
      var a = e.ref;
      if (a !== null)
        if (typeof a == "function") {
          var i;
          try {
            if (je && at && e.mode & Rt)
              try {
                Al(), i = a(null);
              } finally {
                Ul(e);
              }
            else
              i = a(null);
          } catch (u) {
            Wt(e, t, u);
          }
          typeof i == "function" && S("Unexpected return value from a callback ref in %s. A callback ref should not return a function.", Be(e));
        } else
          a.current = null;
    }
    function _m(e, t, a) {
      try {
        a();
      } catch (i) {
        Wt(e, t, i);
      }
    }
    var L0 = !1;
    function Ux(e, t) {
      WR(e.containerInfo), he = t, Ax();
      var a = L0;
      return L0 = !1, a;
    }
    function Ax() {
      for (; he !== null; ) {
        var e = he, t = e.child;
        (e.subtreeFlags & hl) !== we && t !== null ? (t.return = e, he = t) : Hx();
      }
    }
    function Hx() {
      for (; he !== null; ) {
        var e = he;
        Mt(e);
        try {
          Fx(e);
        } catch (a) {
          Wt(e, e.return, a);
        }
        Qt();
        var t = e.sibling;
        if (t !== null) {
          t.return = e.return, he = t;
          return;
        }
        he = e.return;
      }
    }
    function Fx(e) {
      var t = e.alternate, a = e.flags;
      if ((a & On) !== we) {
        switch (Mt(e), e.tag) {
          case ye:
          case ze:
          case Fe:
            break;
          case J: {
            if (t !== null) {
              var i = t.memoizedProps, u = t.memoizedState, s = e.stateNode;
              e.type === e.elementType && !Ws && (s.props !== e.memoizedProps && S("Expected %s props to match memoized props before getSnapshotBeforeUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.", Be(e) || "instance"), s.state !== e.memoizedState && S("Expected %s state to match memoized state before getSnapshotBeforeUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.", Be(e) || "instance"));
              var f = s.getSnapshotBeforeUpdate(e.elementType === e.type ? i : Ii(e.type, i), u);
              {
                var p = D0;
                f === void 0 && !p.has(e.type) && (p.add(e.type), S("%s.getSnapshotBeforeUpdate(): A snapshot value (or null) must be returned. You have returned undefined.", Be(e)));
              }
              s.__reactInternalSnapshotBeforeUpdate = f;
            }
            break;
          }
          case ee: {
            {
              var v = e.stateNode;
              g1(v.containerInfo);
            }
            break;
          }
          case te:
          case Ue:
          case se:
          case Ae:
            break;
          default:
            throw new Error("This unit of work tag should not have side-effects. This error is likely caused by a bug in React. Please file an issue.");
        }
        Qt();
      }
    }
    function Wi(e, t, a) {
      var i = t.updateQueue, u = i !== null ? i.lastEffect : null;
      if (u !== null) {
        var s = u.next, f = s;
        do {
          if ((f.tag & e) === e) {
            var p = f.destroy;
            f.destroy = void 0, p !== void 0 && ((e & Sr) !== ba ? zi(t) : (e & Gn) !== ba && rs(t), (e & Nl) !== ba && Gp(!0), _m(t, a, p), (e & Nl) !== ba && Gp(!1), (e & Sr) !== ba ? Sl() : (e & Gn) !== ba && xd());
          }
          f = f.next;
        } while (f !== s);
      }
    }
    function bo(e, t) {
      var a = t.updateQueue, i = a !== null ? a.lastEffect : null;
      if (i !== null) {
        var u = i.next, s = u;
        do {
          if ((s.tag & e) === e) {
            (e & Sr) !== ba ? wd(t) : (e & Gn) !== ba && kc(t);
            var f = s.create;
            (e & Nl) !== ba && Gp(!0), s.destroy = f(), (e & Nl) !== ba && Gp(!1), (e & Sr) !== ba ? Nv() : (e & Gn) !== ba && Mv();
            {
              var p = s.destroy;
              if (p !== void 0 && typeof p != "function") {
                var v = void 0;
                (s.tag & Gn) !== we ? v = "useLayoutEffect" : (s.tag & Nl) !== we ? v = "useInsertionEffect" : v = "useEffect";
                var y = void 0;
                p === null ? y = " You returned null. If your effect does not require clean up, return undefined (or nothing)." : typeof p.then == "function" ? y = `

It looks like you wrote ` + v + `(async () => ...) or returned a Promise. Instead, write the async function inside your effect and call it immediately:

` + v + `(() => {
  async function fetchData() {
    // You can await here
    const response = await MyAPI.getData(someId);
    // ...
  }
  fetchData();
}, [someId]); // Or [] if effect doesn't need props or state

Learn more about data fetching with Hooks: https://reactjs.org/link/hooks-data-fetching` : y = " You returned: " + p, S("%s must not return anything besides a function, which is used for clean-up.%s", v, y);
              }
            }
          }
          s = s.next;
        } while (s !== u);
      }
    }
    function jx(e, t) {
      if ((t.flags & vt) !== we)
        switch (t.tag) {
          case We: {
            var a = t.stateNode.passiveEffectDuration, i = t.memoizedProps, u = i.id, s = i.onPostCommit, f = WC(), p = t.alternate === null ? "mount" : "update";
            QC() && (p = "nested-update"), typeof s == "function" && s(u, p, a, f);
            var v = t.return;
            e: for (; v !== null; ) {
              switch (v.tag) {
                case ee:
                  var y = v.stateNode;
                  y.passiveEffectDuration += a;
                  break e;
                case We:
                  var g = v.stateNode;
                  g.passiveEffectDuration += a;
                  break e;
              }
              v = v.return;
            }
            break;
          }
        }
    }
    function Vx(e, t, a, i) {
      if ((a.flags & yl) !== we)
        switch (a.tag) {
          case ye:
          case ze:
          case Fe: {
            if (!Cr)
              if (a.mode & Rt)
                try {
                  Al(), bo(Gn | Wn, a);
                } finally {
                  Ul(a);
                }
              else
                bo(Gn | Wn, a);
            break;
          }
          case J: {
            var u = a.stateNode;
            if (a.flags & vt && !Cr)
              if (t === null)
                if (a.type === a.elementType && !Ws && (u.props !== a.memoizedProps && S("Expected %s props to match memoized props before componentDidMount. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.", Be(a) || "instance"), u.state !== a.memoizedState && S("Expected %s state to match memoized state before componentDidMount. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.", Be(a) || "instance")), a.mode & Rt)
                  try {
                    Al(), u.componentDidMount();
                  } finally {
                    Ul(a);
                  }
                else
                  u.componentDidMount();
              else {
                var s = a.elementType === a.type ? t.memoizedProps : Ii(a.type, t.memoizedProps), f = t.memoizedState;
                if (a.type === a.elementType && !Ws && (u.props !== a.memoizedProps && S("Expected %s props to match memoized props before componentDidUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.", Be(a) || "instance"), u.state !== a.memoizedState && S("Expected %s state to match memoized state before componentDidUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.", Be(a) || "instance")), a.mode & Rt)
                  try {
                    Al(), u.componentDidUpdate(s, f, u.__reactInternalSnapshotBeforeUpdate);
                  } finally {
                    Ul(a);
                  }
                else
                  u.componentDidUpdate(s, f, u.__reactInternalSnapshotBeforeUpdate);
              }
            var p = a.updateQueue;
            p !== null && (a.type === a.elementType && !Ws && (u.props !== a.memoizedProps && S("Expected %s props to match memoized props before processing the update queue. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.", Be(a) || "instance"), u.state !== a.memoizedState && S("Expected %s state to match memoized state before processing the update queue. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.", Be(a) || "instance")), yC(a, p, u));
            break;
          }
          case ee: {
            var v = a.updateQueue;
            if (v !== null) {
              var y = null;
              if (a.child !== null)
                switch (a.child.tag) {
                  case te:
                    y = a.child.stateNode;
                    break;
                  case J:
                    y = a.child.stateNode;
                    break;
                }
              yC(a, v, y);
            }
            break;
          }
          case te: {
            var g = a.stateNode;
            if (t === null && a.flags & vt) {
              var x = a.type, R = a.memoizedProps;
              a1(g, x, R);
            }
            break;
          }
          case Ue:
            break;
          case se:
            break;
          case We: {
            {
              var L = a.memoizedProps, z = L.onCommit, H = L.onRender, ie = a.stateNode.effectDuration, _e = WC(), ge = t === null ? "mount" : "update";
              QC() && (ge = "nested-update"), typeof H == "function" && H(a.memoizedProps.id, ge, a.actualDuration, a.treeBaseDuration, a.actualStartTime, _e);
              {
                typeof z == "function" && z(a.memoizedProps.id, ge, ie, _e), Hb(a);
                var yt = a.return;
                e: for (; yt !== null; ) {
                  switch (yt.tag) {
                    case ee:
                      var ot = yt.stateNode;
                      ot.effectDuration += ie;
                      break e;
                    case We:
                      var D = yt.stateNode;
                      D.effectDuration += ie;
                      break e;
                  }
                  yt = yt.return;
                }
              }
            }
            break;
          }
          case Te: {
            Gx(e, a);
            break;
          }
          case De:
          case Ae:
          case Ge:
          case Le:
          case Zt:
          case Ot:
            break;
          default:
            throw new Error("This unit of work tag should not have side-effects. This error is likely caused by a bug in React. Please file an issue.");
        }
      Cr || a.flags & un && N0(a);
    }
    function Px(e) {
      switch (e.tag) {
        case ye:
        case ze:
        case Fe: {
          if (e.mode & Rt)
            try {
              Al(), k0(e, e.return);
            } finally {
              Ul(e);
            }
          else
            k0(e, e.return);
          break;
        }
        case J: {
          var t = e.stateNode;
          typeof t.componentDidMount == "function" && zx(e, e.return, t), O0(e, e.return);
          break;
        }
        case te: {
          O0(e, e.return);
          break;
        }
      }
    }
    function Bx(e, t) {
      for (var a = null, i = e; ; ) {
        if (i.tag === te) {
          if (a === null) {
            a = i;
            try {
              var u = i.stateNode;
              t ? v1(u) : m1(i.stateNode, i.memoizedProps);
            } catch (f) {
              Wt(e, e.return, f);
            }
          }
        } else if (i.tag === Ue) {
          if (a === null)
            try {
              var s = i.stateNode;
              t ? h1(s) : y1(s, i.memoizedProps);
            } catch (f) {
              Wt(e, e.return, f);
            }
        } else if (!((i.tag === Le || i.tag === Zt) && i.memoizedState !== null && i !== e)) {
          if (i.child !== null) {
            i.child.return = i, i = i.child;
            continue;
          }
        }
        if (i === e)
          return;
        for (; i.sibling === null; ) {
          if (i.return === null || i.return === e)
            return;
          a === i && (a = null), i = i.return;
        }
        a === i && (a = null), i.sibling.return = i.return, i = i.sibling;
      }
    }
    function N0(e) {
      var t = e.ref;
      if (t !== null) {
        var a = e.stateNode, i;
        switch (e.tag) {
          case te:
            i = a;
            break;
          default:
            i = a;
        }
        if (typeof t == "function") {
          var u;
          if (e.mode & Rt)
            try {
              Al(), u = t(i);
            } finally {
              Ul(e);
            }
          else
            u = t(i);
          typeof u == "function" && S("Unexpected return value from a callback ref in %s. A callback ref should not return a function.", Be(e));
        } else
          t.hasOwnProperty("current") || S("Unexpected ref object provided for %s. Use either a ref-setter function or React.createRef().", Be(e)), t.current = i;
      }
    }
    function $x(e) {
      var t = e.alternate;
      t !== null && (t.return = null), e.return = null;
    }
    function M0(e) {
      var t = e.alternate;
      t !== null && (e.alternate = null, M0(t));
      {
        if (e.child = null, e.deletions = null, e.sibling = null, e.tag === te) {
          var a = e.stateNode;
          a !== null && q1(a);
        }
        e.stateNode = null, e._debugOwner = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
      }
    }
    function Yx(e) {
      for (var t = e.return; t !== null; ) {
        if (z0(t))
          return t;
        t = t.return;
      }
      throw new Error("Expected to find a host parent. This error is likely caused by a bug in React. Please file an issue.");
    }
    function z0(e) {
      return e.tag === te || e.tag === ee || e.tag === se;
    }
    function U0(e) {
      var t = e;
      e: for (; ; ) {
        for (; t.sibling === null; ) {
          if (t.return === null || z0(t.return))
            return null;
          t = t.return;
        }
        for (t.sibling.return = t.return, t = t.sibling; t.tag !== te && t.tag !== Ue && t.tag !== Oe; ) {
          if (t.flags & tn || t.child === null || t.tag === se)
            continue e;
          t.child.return = t, t = t.child;
        }
        if (!(t.flags & tn))
          return t.stateNode;
      }
    }
    function Ix(e) {
      var t = Yx(e);
      switch (t.tag) {
        case te: {
          var a = t.stateNode;
          t.flags & ma && (HE(a), t.flags &= ~ma);
          var i = U0(e);
          wS(e, i, a);
          break;
        }
        case ee:
        case se: {
          var u = t.stateNode.containerInfo, s = U0(e);
          RS(e, s, u);
          break;
        }
        default:
          throw new Error("Invalid host parent fiber. This error is likely caused by a bug in React. Please file an issue.");
      }
    }
    function RS(e, t, a) {
      var i = e.tag, u = i === te || i === Ue;
      if (u) {
        var s = e.stateNode;
        t ? c1(a, s, t) : o1(a, s);
      } else if (i !== se) {
        var f = e.child;
        if (f !== null) {
          RS(f, t, a);
          for (var p = f.sibling; p !== null; )
            RS(p, t, a), p = p.sibling;
        }
      }
    }
    function wS(e, t, a) {
      var i = e.tag, u = i === te || i === Ue;
      if (u) {
        var s = e.stateNode;
        t ? s1(a, s, t) : u1(a, s);
      } else if (i !== se) {
        var f = e.child;
        if (f !== null) {
          wS(f, t, a);
          for (var p = f.sibling; p !== null; )
            wS(p, t, a), p = p.sibling;
        }
      }
    }
    var Tr = null, Gi = !1;
    function Qx(e, t, a) {
      {
        var i = t;
        e: for (; i !== null; ) {
          switch (i.tag) {
            case te: {
              Tr = i.stateNode, Gi = !1;
              break e;
            }
            case ee: {
              Tr = i.stateNode.containerInfo, Gi = !0;
              break e;
            }
            case se: {
              Tr = i.stateNode.containerInfo, Gi = !0;
              break e;
            }
          }
          i = i.return;
        }
        if (Tr === null)
          throw new Error("Expected to find a host parent. This error is likely caused by a bug in React. Please file an issue.");
        A0(e, t, a), Tr = null, Gi = !1;
      }
      $x(a);
    }
    function _o(e, t, a) {
      for (var i = a.child; i !== null; )
        A0(e, t, i), i = i.sibling;
    }
    function A0(e, t, a) {
      switch (Cd(a), a.tag) {
        case te:
          Cr || jf(a, t);
        case Ue: {
          {
            var i = Tr, u = Gi;
            Tr = null, _o(e, t, a), Tr = i, Gi = u, Tr !== null && (Gi ? d1(Tr, a.stateNode) : f1(Tr, a.stateNode));
          }
          return;
        }
        case Oe: {
          Tr !== null && (Gi ? p1(Tr, a.stateNode) : Uy(Tr, a.stateNode));
          return;
        }
        case se: {
          {
            var s = Tr, f = Gi;
            Tr = a.stateNode.containerInfo, Gi = !0, _o(e, t, a), Tr = s, Gi = f;
          }
          return;
        }
        case ye:
        case ze:
        case et:
        case Fe: {
          if (!Cr) {
            var p = a.updateQueue;
            if (p !== null) {
              var v = p.lastEffect;
              if (v !== null) {
                var y = v.next, g = y;
                do {
                  var x = g, R = x.destroy, L = x.tag;
                  R !== void 0 && ((L & Nl) !== ba ? _m(a, t, R) : (L & Gn) !== ba && (rs(a), a.mode & Rt ? (Al(), _m(a, t, R), Ul(a)) : _m(a, t, R), xd())), g = g.next;
                } while (g !== y);
              }
            }
          }
          _o(e, t, a);
          return;
        }
        case J: {
          if (!Cr) {
            jf(a, t);
            var z = a.stateNode;
            typeof z.componentWillUnmount == "function" && TS(a, t, z);
          }
          _o(e, t, a);
          return;
        }
        case Ge: {
          _o(e, t, a);
          return;
        }
        case Le: {
          if (
            // TODO: Remove this dead flag
            a.mode & Ze
          ) {
            var H = Cr;
            Cr = H || a.memoizedState !== null, _o(e, t, a), Cr = H;
          } else
            _o(e, t, a);
          break;
        }
        default: {
          _o(e, t, a);
          return;
        }
      }
    }
    function Wx(e) {
      e.memoizedState;
    }
    function Gx(e, t) {
      var a = t.memoizedState;
      if (a === null) {
        var i = t.alternate;
        if (i !== null) {
          var u = i.memoizedState;
          if (u !== null) {
            var s = u.dehydrated;
            s !== null && N1(s);
          }
        }
      }
    }
    function H0(e) {
      var t = e.updateQueue;
      if (t !== null) {
        e.updateQueue = null;
        var a = e.stateNode;
        a === null && (a = e.stateNode = new Lx()), t.forEach(function(i) {
          var u = Yb.bind(null, e, i);
          if (!a.has(i)) {
            if (a.add(i), Ur)
              if (Hf !== null && Ff !== null)
                Wp(Ff, Hf);
              else
                throw Error("Expected finished root and lanes to be set. This is a bug in React.");
            i.then(u, u);
          }
        });
      }
    }
    function qx(e, t, a) {
      Hf = a, Ff = e, Mt(t), F0(t, e), Mt(t), Hf = null, Ff = null;
    }
    function qi(e, t, a) {
      var i = t.deletions;
      if (i !== null)
        for (var u = 0; u < i.length; u++) {
          var s = i[u];
          try {
            Qx(e, t, s);
          } catch (v) {
            Wt(s, t, v);
          }
        }
      var f = ll();
      if (t.subtreeFlags & ml)
        for (var p = t.child; p !== null; )
          Mt(p), F0(p, e), p = p.sibling;
      Mt(f);
    }
    function F0(e, t, a) {
      var i = e.alternate, u = e.flags;
      switch (e.tag) {
        case ye:
        case ze:
        case et:
        case Fe: {
          if (qi(t, e), Hl(e), u & vt) {
            try {
              Wi(Nl | Wn, e, e.return), bo(Nl | Wn, e);
            } catch (Ve) {
              Wt(e, e.return, Ve);
            }
            if (e.mode & Rt) {
              try {
                Al(), Wi(Gn | Wn, e, e.return);
              } catch (Ve) {
                Wt(e, e.return, Ve);
              }
              Ul(e);
            } else
              try {
                Wi(Gn | Wn, e, e.return);
              } catch (Ve) {
                Wt(e, e.return, Ve);
              }
          }
          return;
        }
        case J: {
          qi(t, e), Hl(e), u & un && i !== null && jf(i, i.return);
          return;
        }
        case te: {
          qi(t, e), Hl(e), u & un && i !== null && jf(i, i.return);
          {
            if (e.flags & ma) {
              var s = e.stateNode;
              try {
                HE(s);
              } catch (Ve) {
                Wt(e, e.return, Ve);
              }
            }
            if (u & vt) {
              var f = e.stateNode;
              if (f != null) {
                var p = e.memoizedProps, v = i !== null ? i.memoizedProps : p, y = e.type, g = e.updateQueue;
                if (e.updateQueue = null, g !== null)
                  try {
                    i1(f, g, y, v, p, e);
                  } catch (Ve) {
                    Wt(e, e.return, Ve);
                  }
              }
            }
          }
          return;
        }
        case Ue: {
          if (qi(t, e), Hl(e), u & vt) {
            if (e.stateNode === null)
              throw new Error("This should have a text node initialized. This error is likely caused by a bug in React. Please file an issue.");
            var x = e.stateNode, R = e.memoizedProps, L = i !== null ? i.memoizedProps : R;
            try {
              l1(x, L, R);
            } catch (Ve) {
              Wt(e, e.return, Ve);
            }
          }
          return;
        }
        case ee: {
          if (qi(t, e), Hl(e), u & vt && i !== null) {
            var z = i.memoizedState;
            if (z.isDehydrated)
              try {
                L1(t.containerInfo);
              } catch (Ve) {
                Wt(e, e.return, Ve);
              }
          }
          return;
        }
        case se: {
          qi(t, e), Hl(e);
          return;
        }
        case Te: {
          qi(t, e), Hl(e);
          var H = e.child;
          if (H.flags & gn) {
            var ie = H.stateNode, _e = H.memoizedState, ge = _e !== null;
            if (ie.isHidden = ge, ge) {
              var yt = H.alternate !== null && H.alternate.memoizedState !== null;
              yt || kb();
            }
          }
          if (u & vt) {
            try {
              Wx(e);
            } catch (Ve) {
              Wt(e, e.return, Ve);
            }
            H0(e);
          }
          return;
        }
        case Le: {
          var ot = i !== null && i.memoizedState !== null;
          if (
            // TODO: Remove this dead flag
            e.mode & Ze
          ) {
            var D = Cr;
            Cr = D || ot, qi(t, e), Cr = D;
          } else
            qi(t, e);
          if (Hl(e), u & gn) {
            var F = e.stateNode, k = e.memoizedState, W = k !== null, ce = e;
            if (F.isHidden = W, W && !ot && (ce.mode & Ze) !== xe) {
              he = ce;
              for (var le = ce.child; le !== null; )
                he = le, Kx(le), le = le.sibling;
            }
            Bx(ce, W);
          }
          return;
        }
        case De: {
          qi(t, e), Hl(e), u & vt && H0(e);
          return;
        }
        case Ge:
          return;
        default: {
          qi(t, e), Hl(e);
          return;
        }
      }
    }
    function Hl(e) {
      var t = e.flags;
      if (t & tn) {
        try {
          Ix(e);
        } catch (a) {
          Wt(e, e.return, a);
        }
        e.flags &= ~tn;
      }
      t & Nr && (e.flags &= ~Nr);
    }
    function Xx(e, t, a) {
      Hf = a, Ff = t, he = e, j0(e, t, a), Hf = null, Ff = null;
    }
    function j0(e, t, a) {
      for (var i = (e.mode & Ze) !== xe; he !== null; ) {
        var u = he, s = u.child;
        if (u.tag === Le && i) {
          var f = u.memoizedState !== null, p = f || bm;
          if (p) {
            xS(e, t, a);
            continue;
          } else {
            var v = u.alternate, y = v !== null && v.memoizedState !== null, g = y || Cr, x = bm, R = Cr;
            bm = p, Cr = g, Cr && !R && (he = u, Zx(u));
            for (var L = s; L !== null; )
              he = L, j0(
                L,
                // New root; bubble back up to here and stop.
                t,
                a
              ), L = L.sibling;
            he = u, bm = x, Cr = R, xS(e, t, a);
            continue;
          }
        }
        (u.subtreeFlags & yl) !== we && s !== null ? (s.return = u, he = s) : xS(e, t, a);
      }
    }
    function xS(e, t, a) {
      for (; he !== null; ) {
        var i = he;
        if ((i.flags & yl) !== we) {
          var u = i.alternate;
          Mt(i);
          try {
            Vx(t, u, i, a);
          } catch (f) {
            Wt(i, i.return, f);
          }
          Qt();
        }
        if (i === e) {
          he = null;
          return;
        }
        var s = i.sibling;
        if (s !== null) {
          s.return = i.return, he = s;
          return;
        }
        he = i.return;
      }
    }
    function Kx(e) {
      for (; he !== null; ) {
        var t = he, a = t.child;
        switch (t.tag) {
          case ye:
          case ze:
          case et:
          case Fe: {
            if (t.mode & Rt)
              try {
                Al(), Wi(Gn, t, t.return);
              } finally {
                Ul(t);
              }
            else
              Wi(Gn, t, t.return);
            break;
          }
          case J: {
            jf(t, t.return);
            var i = t.stateNode;
            typeof i.componentWillUnmount == "function" && TS(t, t.return, i);
            break;
          }
          case te: {
            jf(t, t.return);
            break;
          }
          case Le: {
            var u = t.memoizedState !== null;
            if (u) {
              V0(e);
              continue;
            }
            break;
          }
        }
        a !== null ? (a.return = t, he = a) : V0(e);
      }
    }
    function V0(e) {
      for (; he !== null; ) {
        var t = he;
        if (t === e) {
          he = null;
          return;
        }
        var a = t.sibling;
        if (a !== null) {
          a.return = t.return, he = a;
          return;
        }
        he = t.return;
      }
    }
    function Zx(e) {
      for (; he !== null; ) {
        var t = he, a = t.child;
        if (t.tag === Le) {
          var i = t.memoizedState !== null;
          if (i) {
            P0(e);
            continue;
          }
        }
        a !== null ? (a.return = t, he = a) : P0(e);
      }
    }
    function P0(e) {
      for (; he !== null; ) {
        var t = he;
        Mt(t);
        try {
          Px(t);
        } catch (i) {
          Wt(t, t.return, i);
        }
        if (Qt(), t === e) {
          he = null;
          return;
        }
        var a = t.sibling;
        if (a !== null) {
          a.return = t.return, he = a;
          return;
        }
        he = t.return;
      }
    }
    function Jx(e, t, a, i) {
      he = t, eb(t, e, a, i);
    }
    function eb(e, t, a, i) {
      for (; he !== null; ) {
        var u = he, s = u.child;
        (u.subtreeFlags & Ni) !== we && s !== null ? (s.return = u, he = s) : tb(e, t, a, i);
      }
    }
    function tb(e, t, a, i) {
      for (; he !== null; ) {
        var u = he;
        if ((u.flags & Lr) !== we) {
          Mt(u);
          try {
            nb(t, u, a, i);
          } catch (f) {
            Wt(u, u.return, f);
          }
          Qt();
        }
        if (u === e) {
          he = null;
          return;
        }
        var s = u.sibling;
        if (s !== null) {
          s.return = u.return, he = s;
          return;
        }
        he = u.return;
      }
    }
    function nb(e, t, a, i) {
      switch (t.tag) {
        case ye:
        case ze:
        case Fe: {
          if (t.mode & Rt) {
            Yg();
            try {
              bo(Sr | Wn, t);
            } finally {
              $g(t);
            }
          } else
            bo(Sr | Wn, t);
          break;
        }
      }
    }
    function rb(e) {
      he = e, ab();
    }
    function ab() {
      for (; he !== null; ) {
        var e = he, t = e.child;
        if ((he.flags & ha) !== we) {
          var a = e.deletions;
          if (a !== null) {
            for (var i = 0; i < a.length; i++) {
              var u = a[i];
              he = u, ub(u, e);
            }
            {
              var s = e.alternate;
              if (s !== null) {
                var f = s.child;
                if (f !== null) {
                  s.child = null;
                  do {
                    var p = f.sibling;
                    f.sibling = null, f = p;
                  } while (f !== null);
                }
              }
            }
            he = e;
          }
        }
        (e.subtreeFlags & Ni) !== we && t !== null ? (t.return = e, he = t) : ib();
      }
    }
    function ib() {
      for (; he !== null; ) {
        var e = he;
        (e.flags & Lr) !== we && (Mt(e), lb(e), Qt());
        var t = e.sibling;
        if (t !== null) {
          t.return = e.return, he = t;
          return;
        }
        he = e.return;
      }
    }
    function lb(e) {
      switch (e.tag) {
        case ye:
        case ze:
        case Fe: {
          e.mode & Rt ? (Yg(), Wi(Sr | Wn, e, e.return), $g(e)) : Wi(Sr | Wn, e, e.return);
          break;
        }
      }
    }
    function ub(e, t) {
      for (; he !== null; ) {
        var a = he;
        Mt(a), sb(a, t), Qt();
        var i = a.child;
        i !== null ? (i.return = a, he = i) : ob(e);
      }
    }
    function ob(e) {
      for (; he !== null; ) {
        var t = he, a = t.sibling, i = t.return;
        if (M0(t), t === e) {
          he = null;
          return;
        }
        if (a !== null) {
          a.return = i, he = a;
          return;
        }
        he = i;
      }
    }
    function sb(e, t) {
      switch (e.tag) {
        case ye:
        case ze:
        case Fe: {
          e.mode & Rt ? (Yg(), Wi(Sr, e, t), $g(e)) : Wi(Sr, e, t);
          break;
        }
      }
    }
    function cb(e) {
      switch (e.tag) {
        case ye:
        case ze:
        case Fe: {
          try {
            bo(Gn | Wn, e);
          } catch (a) {
            Wt(e, e.return, a);
          }
          break;
        }
        case J: {
          var t = e.stateNode;
          try {
            t.componentDidMount();
          } catch (a) {
            Wt(e, e.return, a);
          }
          break;
        }
      }
    }
    function fb(e) {
      switch (e.tag) {
        case ye:
        case ze:
        case Fe: {
          try {
            bo(Sr | Wn, e);
          } catch (t) {
            Wt(e, e.return, t);
          }
          break;
        }
      }
    }
    function db(e) {
      switch (e.tag) {
        case ye:
        case ze:
        case Fe: {
          try {
            Wi(Gn | Wn, e, e.return);
          } catch (a) {
            Wt(e, e.return, a);
          }
          break;
        }
        case J: {
          var t = e.stateNode;
          typeof t.componentWillUnmount == "function" && TS(e, e.return, t);
          break;
        }
      }
    }
    function pb(e) {
      switch (e.tag) {
        case ye:
        case ze:
        case Fe:
          try {
            Wi(Sr | Wn, e, e.return);
          } catch (t) {
            Wt(e, e.return, t);
          }
      }
    }
    if (typeof Symbol == "function" && Symbol.for) {
      var Ap = Symbol.for;
      Ap("selector.component"), Ap("selector.has_pseudo_class"), Ap("selector.role"), Ap("selector.test_id"), Ap("selector.text");
    }
    var vb = [];
    function hb() {
      vb.forEach(function(e) {
        return e();
      });
    }
    var mb = U.ReactCurrentActQueue;
    function yb(e) {
      {
        var t = (
          // $FlowExpectedError – Flow doesn't know about IS_REACT_ACT_ENVIRONMENT global
          typeof IS_REACT_ACT_ENVIRONMENT < "u" ? IS_REACT_ACT_ENVIRONMENT : void 0
        ), a = typeof jest < "u";
        return a && t !== !1;
      }
    }
    function B0() {
      {
        var e = (
          // $FlowExpectedError – Flow doesn't know about IS_REACT_ACT_ENVIRONMENT global
          typeof IS_REACT_ACT_ENVIRONMENT < "u" ? IS_REACT_ACT_ENVIRONMENT : void 0
        );
        return !e && mb.current !== null && S("The current testing environment is not configured to support act(...)"), e;
      }
    }
    var gb = Math.ceil, bS = U.ReactCurrentDispatcher, _S = U.ReactCurrentOwner, Rr = U.ReactCurrentBatchConfig, Xi = U.ReactCurrentActQueue, Kn = (
      /*             */
      0
    ), $0 = (
      /*               */
      1
    ), wr = (
      /*                */
      2
    ), vi = (
      /*                */
      4
    ), Du = 0, Hp = 1, Gs = 2, Dm = 3, Fp = 4, Y0 = 5, DS = 6, mt = Kn, aa = null, hn = null, Zn = B, Fl = B, kS = yo(B), Jn = Du, jp = null, km = B, Vp = B, Om = B, Pp = null, _a = null, OS = 0, I0 = 500, Q0 = 1 / 0, Sb = 500, ku = null;
    function Bp() {
      Q0 = Ln() + Sb;
    }
    function W0() {
      return Q0;
    }
    var Lm = !1, LS = null, Vf = null, qs = !1, Do = null, $p = B, NS = [], MS = null, Eb = 50, Yp = 0, zS = null, US = !1, Nm = !1, Cb = 50, Pf = 0, Mm = null, Ip = Vt, zm = B, G0 = !1;
    function Um() {
      return aa;
    }
    function ia() {
      return (mt & (wr | vi)) !== Kn ? Ln() : (Ip !== Vt || (Ip = Ln()), Ip);
    }
    function ko(e) {
      var t = e.mode;
      if ((t & Ze) === xe)
        return He;
      if ((mt & wr) !== Kn && Zn !== B)
        return ms(Zn);
      var a = mw() !== hw;
      if (a) {
        if (Rr.transition !== null) {
          var i = Rr.transition;
          i._updatedFibers || (i._updatedFibers = /* @__PURE__ */ new Set()), i._updatedFibers.add(e);
        }
        return zm === Et && (zm = Md()), zm;
      }
      var u = Ta();
      if (u !== Et)
        return u;
      var s = e1();
      return s;
    }
    function Tb(e) {
      var t = e.mode;
      return (t & Ze) === xe ? He : jv();
    }
    function er(e, t, a, i) {
      Qb(), G0 && S("useInsertionEffect must not schedule updates."), US && (Nm = !0), io(e, a, i), (mt & wr) !== B && e === aa ? qb(t) : (Ur && Ss(e, t, a), Xb(t), e === aa && ((mt & wr) === Kn && (Vp = Qe(Vp, a)), Jn === Fp && Oo(e, Zn)), Da(e, i), a === He && mt === Kn && (t.mode & Ze) === xe && // Treat `act` as if it's inside `batchedUpdates`, even in legacy mode.
      !Xi.isBatchingLegacy && (Bp(), GE()));
    }
    function Rb(e, t, a) {
      var i = e.current;
      i.lanes = t, io(e, t, a), Da(e, a);
    }
    function wb(e) {
      return (
        // TODO: Remove outdated deferRenderPhaseUpdateToNextBatch experiment. We
        // decided not to enable it.
        (mt & wr) !== Kn
      );
    }
    function Da(e, t) {
      var a = e.callbackNode;
      qc(e, t);
      var i = Gc(e, e === aa ? Zn : B);
      if (i === B) {
        a !== null && cT(a), e.callbackNode = null, e.callbackPriority = Et;
        return;
      }
      var u = Tl(i), s = e.callbackPriority;
      if (s === u && // Special case related to `act`. If the currently scheduled task is a
      // Scheduler task, rather than an `act` task, cancel it and re-scheduled
      // on the `act` queue.
      !(Xi.current !== null && a !== BS)) {
        a == null && s !== He && S("Expected scheduled callback to exist. This error is likely caused by a bug in React. Please file an issue.");
        return;
      }
      a != null && cT(a);
      var f;
      if (u === He)
        e.tag === go ? (Xi.isBatchingLegacy !== null && (Xi.didScheduleLegacyUpdate = !0), Z1(K0.bind(null, e))) : WE(K0.bind(null, e)), Xi.current !== null ? Xi.current.push(So) : n1(function() {
          (mt & (wr | vi)) === Kn && So();
        }), f = null;
      else {
        var p;
        switch (Qv(i)) {
          case pr:
            p = ns;
            break;
          case ai:
            p = gl;
            break;
          case Ea:
            p = Mi;
            break;
          case Ca:
            p = nu;
            break;
          default:
            p = Mi;
            break;
        }
        f = $S(p, q0.bind(null, e));
      }
      e.callbackPriority = u, e.callbackNode = f;
    }
    function q0(e, t) {
      if (Bw(), Ip = Vt, zm = B, (mt & (wr | vi)) !== Kn)
        throw new Error("Should not already be working.");
      var a = e.callbackNode, i = Lu();
      if (i && e.callbackNode !== a)
        return null;
      var u = Gc(e, e === aa ? Zn : B);
      if (u === B)
        return null;
      var s = !Kc(e, u) && !Fv(e, u) && !t, f = s ? zb(e, u) : Hm(e, u);
      if (f !== Du) {
        if (f === Gs) {
          var p = Xc(e);
          p !== B && (u = p, f = AS(e, p));
        }
        if (f === Hp) {
          var v = jp;
          throw Xs(e, B), Oo(e, u), Da(e, Ln()), v;
        }
        if (f === DS)
          Oo(e, u);
        else {
          var y = !Kc(e, u), g = e.current.alternate;
          if (y && !bb(g)) {
            if (f = Hm(e, u), f === Gs) {
              var x = Xc(e);
              x !== B && (u = x, f = AS(e, x));
            }
            if (f === Hp) {
              var R = jp;
              throw Xs(e, B), Oo(e, u), Da(e, Ln()), R;
            }
          }
          e.finishedWork = g, e.finishedLanes = u, xb(e, f, u);
        }
      }
      return Da(e, Ln()), e.callbackNode === a ? q0.bind(null, e) : null;
    }
    function AS(e, t) {
      var a = Pp;
      if (ef(e)) {
        var i = Xs(e, t);
        i.flags |= rr, I1(e.containerInfo);
      }
      var u = Hm(e, t);
      if (u !== Gs) {
        var s = _a;
        _a = a, s !== null && X0(s);
      }
      return u;
    }
    function X0(e) {
      _a === null ? _a = e : _a.push.apply(_a, e);
    }
    function xb(e, t, a) {
      switch (t) {
        case Du:
        case Hp:
          throw new Error("Root did not complete. This is a bug in React.");
        case Gs: {
          Ks(e, _a, ku);
          break;
        }
        case Dm: {
          if (Oo(e, a), pu(a) && // do not delay if we're inside an act() scope
          !fT()) {
            var i = OS + I0 - Ln();
            if (i > 10) {
              var u = Gc(e, B);
              if (u !== B)
                break;
              var s = e.suspendedLanes;
              if (!vu(s, a)) {
                ia(), Zc(e, s);
                break;
              }
              e.timeoutHandle = My(Ks.bind(null, e, _a, ku), i);
              break;
            }
          }
          Ks(e, _a, ku);
          break;
        }
        case Fp: {
          if (Oo(e, a), Ld(a))
            break;
          if (!fT()) {
            var f = ja(e, a), p = f, v = Ln() - p, y = Ib(v) - v;
            if (y > 10) {
              e.timeoutHandle = My(Ks.bind(null, e, _a, ku), y);
              break;
            }
          }
          Ks(e, _a, ku);
          break;
        }
        case Y0: {
          Ks(e, _a, ku);
          break;
        }
        default:
          throw new Error("Unknown root exit status.");
      }
    }
    function bb(e) {
      for (var t = e; ; ) {
        if (t.flags & eo) {
          var a = t.updateQueue;
          if (a !== null) {
            var i = a.stores;
            if (i !== null)
              for (var u = 0; u < i.length; u++) {
                var s = i[u], f = s.getSnapshot, p = s.value;
                try {
                  if (!I(f(), p))
                    return !1;
                } catch {
                  return !1;
                }
              }
          }
        }
        var v = t.child;
        if (t.subtreeFlags & eo && v !== null) {
          v.return = t, t = v;
          continue;
        }
        if (t === e)
          return !0;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e)
            return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
      return !0;
    }
    function Oo(e, t) {
      t = ys(t, Om), t = ys(t, Vp), Bv(e, t);
    }
    function K0(e) {
      if ($w(), (mt & (wr | vi)) !== Kn)
        throw new Error("Should not already be working.");
      Lu();
      var t = Gc(e, B);
      if (!Hr(t, He))
        return Da(e, Ln()), null;
      var a = Hm(e, t);
      if (e.tag !== go && a === Gs) {
        var i = Xc(e);
        i !== B && (t = i, a = AS(e, i));
      }
      if (a === Hp) {
        var u = jp;
        throw Xs(e, B), Oo(e, t), Da(e, Ln()), u;
      }
      if (a === DS)
        throw new Error("Root did not complete. This is a bug in React.");
      var s = e.current.alternate;
      return e.finishedWork = s, e.finishedLanes = t, Ks(e, _a, ku), Da(e, Ln()), null;
    }
    function _b(e, t) {
      t !== B && (Jc(e, Qe(t, He)), Da(e, Ln()), (mt & (wr | vi)) === Kn && (Bp(), So()));
    }
    function HS(e, t) {
      var a = mt;
      mt |= $0;
      try {
        return e(t);
      } finally {
        mt = a, mt === Kn && // Treat `act` as if it's inside `batchedUpdates`, even in legacy mode.
        !Xi.isBatchingLegacy && (Bp(), GE());
      }
    }
    function Db(e, t, a, i, u) {
      var s = Ta(), f = Rr.transition;
      try {
        return Rr.transition = null, Tn(pr), e(t, a, i, u);
      } finally {
        Tn(s), Rr.transition = f, mt === Kn && Bp();
      }
    }
    function Ou(e) {
      Do !== null && Do.tag === go && (mt & (wr | vi)) === Kn && Lu();
      var t = mt;
      mt |= $0;
      var a = Rr.transition, i = Ta();
      try {
        return Rr.transition = null, Tn(pr), e ? e() : void 0;
      } finally {
        Tn(i), Rr.transition = a, mt = t, (mt & (wr | vi)) === Kn && So();
      }
    }
    function Z0() {
      return (mt & (wr | vi)) !== Kn;
    }
    function Am(e, t) {
      Br(kS, Fl, e), Fl = Qe(Fl, t);
    }
    function FS(e) {
      Fl = kS.current, Pr(kS, e);
    }
    function Xs(e, t) {
      e.finishedWork = null, e.finishedLanes = B;
      var a = e.timeoutHandle;
      if (a !== zy && (e.timeoutHandle = zy, t1(a)), hn !== null)
        for (var i = hn.return; i !== null; ) {
          var u = i.alternate;
          _0(u, i), i = i.return;
        }
      aa = e;
      var s = Zs(e.current, null);
      return hn = s, Zn = Fl = t, Jn = Du, jp = null, km = B, Vp = B, Om = B, Pp = null, _a = null, Rw(), Bi.discardPendingWarnings(), s;
    }
    function J0(e, t) {
      do {
        var a = hn;
        try {
          if (Qh(), RC(), Qt(), _S.current = null, a === null || a.return === null) {
            Jn = Hp, jp = t, hn = null;
            return;
          }
          if (je && a.mode & Rt && Cm(a, !0), $e)
            if (ea(), t !== null && typeof t == "object" && typeof t.then == "function") {
              var i = t;
              ri(a, i, Zn);
            } else
              as(a, t, Zn);
          Zw(e, a.return, a, t, Zn), rT(a);
        } catch (u) {
          t = u, hn === a && a !== null ? (a = a.return, hn = a) : a = hn;
          continue;
        }
        return;
      } while (!0);
    }
    function eT() {
      var e = bS.current;
      return bS.current = mm, e === null ? mm : e;
    }
    function tT(e) {
      bS.current = e;
    }
    function kb() {
      OS = Ln();
    }
    function Qp(e) {
      km = Qe(e, km);
    }
    function Ob() {
      Jn === Du && (Jn = Dm);
    }
    function jS() {
      (Jn === Du || Jn === Dm || Jn === Gs) && (Jn = Fp), aa !== null && (hs(km) || hs(Vp)) && Oo(aa, Zn);
    }
    function Lb(e) {
      Jn !== Fp && (Jn = Gs), Pp === null ? Pp = [e] : Pp.push(e);
    }
    function Nb() {
      return Jn === Du;
    }
    function Hm(e, t) {
      var a = mt;
      mt |= wr;
      var i = eT();
      if (aa !== e || Zn !== t) {
        if (Ur) {
          var u = e.memoizedUpdaters;
          u.size > 0 && (Wp(e, Zn), u.clear()), $v(e, t);
        }
        ku = Hd(), Xs(e, t);
      }
      lu(t);
      do
        try {
          Mb();
          break;
        } catch (s) {
          J0(e, s);
        }
      while (!0);
      if (Qh(), mt = a, tT(i), hn !== null)
        throw new Error("Cannot commit an incomplete root. This error is likely caused by a bug in React. Please file an issue.");
      return Oc(), aa = null, Zn = B, Jn;
    }
    function Mb() {
      for (; hn !== null; )
        nT(hn);
    }
    function zb(e, t) {
      var a = mt;
      mt |= wr;
      var i = eT();
      if (aa !== e || Zn !== t) {
        if (Ur) {
          var u = e.memoizedUpdaters;
          u.size > 0 && (Wp(e, Zn), u.clear()), $v(e, t);
        }
        ku = Hd(), Bp(), Xs(e, t);
      }
      lu(t);
      do
        try {
          Ub();
          break;
        } catch (s) {
          J0(e, s);
        }
      while (!0);
      return Qh(), tT(i), mt = a, hn !== null ? (zv(), Du) : (Oc(), aa = null, Zn = B, Jn);
    }
    function Ub() {
      for (; hn !== null && !md(); )
        nT(hn);
    }
    function nT(e) {
      var t = e.alternate;
      Mt(e);
      var a;
      (e.mode & Rt) !== xe ? (Bg(e), a = VS(t, e, Fl), Cm(e, !0)) : a = VS(t, e, Fl), Qt(), e.memoizedProps = e.pendingProps, a === null ? rT(e) : hn = a, _S.current = null;
    }
    function rT(e) {
      var t = e;
      do {
        var a = t.alternate, i = t.return;
        if ((t.flags & ts) === we) {
          Mt(t);
          var u = void 0;
          if ((t.mode & Rt) === xe ? u = b0(a, t, Fl) : (Bg(t), u = b0(a, t, Fl), Cm(t, !1)), Qt(), u !== null) {
            hn = u;
            return;
          }
        } else {
          var s = Ox(a, t);
          if (s !== null) {
            s.flags &= Dv, hn = s;
            return;
          }
          if ((t.mode & Rt) !== xe) {
            Cm(t, !1);
            for (var f = t.actualDuration, p = t.child; p !== null; )
              f += p.actualDuration, p = p.sibling;
            t.actualDuration = f;
          }
          if (i !== null)
            i.flags |= ts, i.subtreeFlags = we, i.deletions = null;
          else {
            Jn = DS, hn = null;
            return;
          }
        }
        var v = t.sibling;
        if (v !== null) {
          hn = v;
          return;
        }
        t = i, hn = t;
      } while (t !== null);
      Jn === Du && (Jn = Y0);
    }
    function Ks(e, t, a) {
      var i = Ta(), u = Rr.transition;
      try {
        Rr.transition = null, Tn(pr), Ab(e, t, a, i);
      } finally {
        Rr.transition = u, Tn(i);
      }
      return null;
    }
    function Ab(e, t, a, i) {
      do
        Lu();
      while (Do !== null);
      if (Wb(), (mt & (wr | vi)) !== Kn)
        throw new Error("Should not already be working.");
      var u = e.finishedWork, s = e.finishedLanes;
      if (Td(s), u === null)
        return Rd(), null;
      if (s === B && S("root.finishedLanes should not be empty during a commit. This is a bug in React."), e.finishedWork = null, e.finishedLanes = B, u === e.current)
        throw new Error("Cannot commit the same tree as before. This error is likely caused by a bug in React. Please file an issue.");
      e.callbackNode = null, e.callbackPriority = Et;
      var f = Qe(u.lanes, u.childLanes);
      Ud(e, f), e === aa && (aa = null, hn = null, Zn = B), ((u.subtreeFlags & Ni) !== we || (u.flags & Ni) !== we) && (qs || (qs = !0, MS = a, $S(Mi, function() {
        return Lu(), null;
      })));
      var p = (u.subtreeFlags & (hl | ml | yl | Ni)) !== we, v = (u.flags & (hl | ml | yl | Ni)) !== we;
      if (p || v) {
        var y = Rr.transition;
        Rr.transition = null;
        var g = Ta();
        Tn(pr);
        var x = mt;
        mt |= vi, _S.current = null, Ux(e, u), GC(), qx(e, u, s), GR(e.containerInfo), e.current = u, is(s), Xx(u, e, s), ls(), yd(), mt = x, Tn(g), Rr.transition = y;
      } else
        e.current = u, GC();
      var R = qs;
      if (qs ? (qs = !1, Do = e, $p = s) : (Pf = 0, Mm = null), f = e.pendingLanes, f === B && (Vf = null), R || uT(e.current, !1), Sd(u.stateNode, i), Ur && e.memoizedUpdaters.clear(), hb(), Da(e, Ln()), t !== null)
        for (var L = e.onRecoverableError, z = 0; z < t.length; z++) {
          var H = t[z], ie = H.stack, _e = H.digest;
          L(H.value, {
            componentStack: ie,
            digest: _e
          });
        }
      if (Lm) {
        Lm = !1;
        var ge = LS;
        throw LS = null, ge;
      }
      return Hr($p, He) && e.tag !== go && Lu(), f = e.pendingLanes, Hr(f, He) ? (Pw(), e === zS ? Yp++ : (Yp = 0, zS = e)) : Yp = 0, So(), Rd(), null;
    }
    function Lu() {
      if (Do !== null) {
        var e = Qv($p), t = Cs(Ea, e), a = Rr.transition, i = Ta();
        try {
          return Rr.transition = null, Tn(t), Fb();
        } finally {
          Tn(i), Rr.transition = a;
        }
      }
      return !1;
    }
    function Hb(e) {
      NS.push(e), qs || (qs = !0, $S(Mi, function() {
        return Lu(), null;
      }));
    }
    function Fb() {
      if (Do === null)
        return !1;
      var e = MS;
      MS = null;
      var t = Do, a = $p;
      if (Do = null, $p = B, (mt & (wr | vi)) !== Kn)
        throw new Error("Cannot flush passive effects while already rendering.");
      US = !0, Nm = !1, iu(a);
      var i = mt;
      mt |= vi, rb(t.current), Jx(t, t.current, a, e);
      {
        var u = NS;
        NS = [];
        for (var s = 0; s < u.length; s++) {
          var f = u[s];
          jx(t, f);
        }
      }
      bd(), uT(t.current, !0), mt = i, So(), Nm ? t === Mm ? Pf++ : (Pf = 0, Mm = t) : Pf = 0, US = !1, Nm = !1, Ed(t);
      {
        var p = t.current.stateNode;
        p.effectDuration = 0, p.passiveEffectDuration = 0;
      }
      return !0;
    }
    function aT(e) {
      return Vf !== null && Vf.has(e);
    }
    function jb(e) {
      Vf === null ? Vf = /* @__PURE__ */ new Set([e]) : Vf.add(e);
    }
    function Vb(e) {
      Lm || (Lm = !0, LS = e);
    }
    var Pb = Vb;
    function iT(e, t, a) {
      var i = Qs(a, t), u = n0(e, i, He), s = Co(e, u, He), f = ia();
      s !== null && (io(s, He, f), Da(s, f));
    }
    function Wt(e, t, a) {
      if (Nx(a), Gp(!1), e.tag === ee) {
        iT(e, e, a);
        return;
      }
      var i = null;
      for (i = t; i !== null; ) {
        if (i.tag === ee) {
          iT(i, e, a);
          return;
        } else if (i.tag === J) {
          var u = i.type, s = i.stateNode;
          if (typeof u.getDerivedStateFromError == "function" || typeof s.componentDidCatch == "function" && !aT(s)) {
            var f = Qs(a, e), p = lS(i, f, He), v = Co(i, p, He), y = ia();
            v !== null && (io(v, He, y), Da(v, y));
            return;
          }
        }
        i = i.return;
      }
      S(`Internal React error: Attempted to capture a commit phase error inside a detached tree. This indicates a bug in React. Likely causes include deleting the same fiber more than once, committing an already-finished tree, or an inconsistent return pointer.

Error message:

%s`, a);
    }
    function Bb(e, t, a) {
      var i = e.pingCache;
      i !== null && i.delete(t);
      var u = ia();
      Zc(e, a), Kb(e), aa === e && vu(Zn, a) && (Jn === Fp || Jn === Dm && pu(Zn) && Ln() - OS < I0 ? Xs(e, B) : Om = Qe(Om, a)), Da(e, u);
    }
    function lT(e, t) {
      t === Et && (t = Tb(e));
      var a = ia(), i = xa(e, t);
      i !== null && (io(i, t, a), Da(i, a));
    }
    function $b(e) {
      var t = e.memoizedState, a = Et;
      t !== null && (a = t.retryLane), lT(e, a);
    }
    function Yb(e, t) {
      var a = Et, i;
      switch (e.tag) {
        case Te:
          i = e.stateNode;
          var u = e.memoizedState;
          u !== null && (a = u.retryLane);
          break;
        case De:
          i = e.stateNode;
          break;
        default:
          throw new Error("Pinged unknown suspense boundary type. This is probably a bug in React.");
      }
      i !== null && i.delete(t), lT(e, a);
    }
    function Ib(e) {
      return e < 120 ? 120 : e < 480 ? 480 : e < 1080 ? 1080 : e < 1920 ? 1920 : e < 3e3 ? 3e3 : e < 4320 ? 4320 : gb(e / 1960) * 1960;
    }
    function Qb() {
      if (Yp > Eb)
        throw Yp = 0, zS = null, new Error("Maximum update depth exceeded. This can happen when a component repeatedly calls setState inside componentWillUpdate or componentDidUpdate. React limits the number of nested updates to prevent infinite loops.");
      Pf > Cb && (Pf = 0, Mm = null, S("Maximum update depth exceeded. This can happen when a component calls setState inside useEffect, but useEffect either doesn't have a dependency array, or one of the dependencies changes on every render."));
    }
    function Wb() {
      Bi.flushLegacyContextWarning(), Bi.flushPendingUnsafeLifecycleWarnings();
    }
    function uT(e, t) {
      Mt(e), Fm(e, vl, db), t && Fm(e, ei, pb), Fm(e, vl, cb), t && Fm(e, ei, fb), Qt();
    }
    function Fm(e, t, a) {
      for (var i = e, u = null; i !== null; ) {
        var s = i.subtreeFlags & t;
        i !== u && i.child !== null && s !== we ? i = i.child : ((i.flags & t) !== we && a(i), i.sibling !== null ? i = i.sibling : i = u = i.return);
      }
    }
    var jm = null;
    function oT(e) {
      {
        if ((mt & wr) !== Kn || !(e.mode & Ze))
          return;
        var t = e.tag;
        if (t !== pt && t !== ee && t !== J && t !== ye && t !== ze && t !== et && t !== Fe)
          return;
        var a = Be(e) || "ReactComponent";
        if (jm !== null) {
          if (jm.has(a))
            return;
          jm.add(a);
        } else
          jm = /* @__PURE__ */ new Set([a]);
        var i = Bn;
        try {
          Mt(e), S("Can't perform a React state update on a component that hasn't mounted yet. This indicates that you have a side-effect in your render function that asynchronously later calls tries to update the component. Move this work to useEffect instead.");
        } finally {
          i ? Mt(e) : Qt();
        }
      }
    }
    var VS;
    {
      var Gb = null;
      VS = function(e, t, a) {
        var i = mT(Gb, t);
        try {
          return C0(e, t, a);
        } catch (s) {
          if (lw() || s !== null && typeof s == "object" && typeof s.then == "function")
            throw s;
          if (Qh(), RC(), _0(e, t), mT(t, i), t.mode & Rt && Bg(t), pl(null, C0, null, e, t, a), Oi()) {
            var u = es();
            typeof u == "object" && u !== null && u._suppressLogging && typeof s == "object" && s !== null && !s._suppressLogging && (s._suppressLogging = !0);
          }
          throw s;
        }
      };
    }
    var sT = !1, PS;
    PS = /* @__PURE__ */ new Set();
    function qb(e) {
      if (Wa && !Fw())
        switch (e.tag) {
          case ye:
          case ze:
          case Fe: {
            var t = hn && Be(hn) || "Unknown", a = t;
            if (!PS.has(a)) {
              PS.add(a);
              var i = Be(e) || "Unknown";
              S("Cannot update a component (`%s`) while rendering a different component (`%s`). To locate the bad setState() call inside `%s`, follow the stack trace as described in https://reactjs.org/link/setstate-in-render", i, t, t);
            }
            break;
          }
          case J: {
            sT || (S("Cannot update during an existing state transition (such as within `render`). Render methods should be a pure function of props and state."), sT = !0);
            break;
          }
        }
    }
    function Wp(e, t) {
      if (Ur) {
        var a = e.memoizedUpdaters;
        a.forEach(function(i) {
          Ss(e, i, t);
        });
      }
    }
    var BS = {};
    function $S(e, t) {
      {
        var a = Xi.current;
        return a !== null ? (a.push(t), BS) : hd(e, t);
      }
    }
    function cT(e) {
      if (e !== BS)
        return Ov(e);
    }
    function fT() {
      return Xi.current !== null;
    }
    function Xb(e) {
      {
        if (e.mode & Ze) {
          if (!B0())
            return;
        } else if (!yb() || mt !== Kn || e.tag !== ye && e.tag !== ze && e.tag !== Fe)
          return;
        if (Xi.current === null) {
          var t = Bn;
          try {
            Mt(e), S(`An update to %s inside a test was not wrapped in act(...).

When testing, code that causes React state updates should be wrapped into act(...):

act(() => {
  /* fire events that update state */
});
/* assert on the output */

This ensures that you're testing the behavior the user would see in the browser. Learn more at https://reactjs.org/link/wrap-tests-with-act`, Be(e));
          } finally {
            t ? Mt(e) : Qt();
          }
        }
      }
    }
    function Kb(e) {
      e.tag !== go && B0() && Xi.current === null && S(`A suspended resource finished loading inside a test, but the event was not wrapped in act(...).

When testing, code that resolves suspended data should be wrapped into act(...):

act(() => {
  /* finish loading suspended data */
});
/* assert on the output */

This ensures that you're testing the behavior the user would see in the browser. Learn more at https://reactjs.org/link/wrap-tests-with-act`);
    }
    function Gp(e) {
      G0 = e;
    }
    var hi = null, Bf = null, Zb = function(e) {
      hi = e;
    };
    function $f(e) {
      {
        if (hi === null)
          return e;
        var t = hi(e);
        return t === void 0 ? e : t.current;
      }
    }
    function YS(e) {
      return $f(e);
    }
    function IS(e) {
      {
        if (hi === null)
          return e;
        var t = hi(e);
        if (t === void 0) {
          if (e != null && typeof e.render == "function") {
            var a = $f(e.render);
            if (e.render !== a) {
              var i = {
                $$typeof: Ti,
                render: a
              };
              return e.displayName !== void 0 && (i.displayName = e.displayName), i;
            }
          }
          return e;
        }
        return t.current;
      }
    }
    function dT(e, t) {
      {
        if (hi === null)
          return !1;
        var a = e.elementType, i = t.type, u = !1, s = typeof i == "object" && i !== null ? i.$$typeof : null;
        switch (e.tag) {
          case J: {
            typeof i == "function" && (u = !0);
            break;
          }
          case ye: {
            (typeof i == "function" || s === Un) && (u = !0);
            break;
          }
          case ze: {
            (s === Ti || s === Un) && (u = !0);
            break;
          }
          case et:
          case Fe: {
            (s === qr || s === Un) && (u = !0);
            break;
          }
          default:
            return !1;
        }
        if (u) {
          var f = hi(a);
          if (f !== void 0 && f === hi(i))
            return !0;
        }
        return !1;
      }
    }
    function pT(e) {
      {
        if (hi === null || typeof WeakSet != "function")
          return;
        Bf === null && (Bf = /* @__PURE__ */ new WeakSet()), Bf.add(e);
      }
    }
    var Jb = function(e, t) {
      {
        if (hi === null)
          return;
        var a = t.staleFamilies, i = t.updatedFamilies;
        Lu(), Ou(function() {
          QS(e.current, i, a);
        });
      }
    }, e_ = function(e, t) {
      {
        if (e.context !== Ba)
          return;
        Lu(), Ou(function() {
          qp(t, e, null, null);
        });
      }
    };
    function QS(e, t, a) {
      {
        var i = e.alternate, u = e.child, s = e.sibling, f = e.tag, p = e.type, v = null;
        switch (f) {
          case ye:
          case Fe:
          case J:
            v = p;
            break;
          case ze:
            v = p.render;
            break;
        }
        if (hi === null)
          throw new Error("Expected resolveFamily to be set during hot reload.");
        var y = !1, g = !1;
        if (v !== null) {
          var x = hi(v);
          x !== void 0 && (a.has(x) ? g = !0 : t.has(x) && (f === J ? g = !0 : y = !0));
        }
        if (Bf !== null && (Bf.has(e) || i !== null && Bf.has(i)) && (g = !0), g && (e._debugNeedsRemount = !0), g || y) {
          var R = xa(e, He);
          R !== null && er(R, e, He, Vt);
        }
        u !== null && !g && QS(u, t, a), s !== null && QS(s, t, a);
      }
    }
    var t_ = function(e, t) {
      {
        var a = /* @__PURE__ */ new Set(), i = new Set(t.map(function(u) {
          return u.current;
        }));
        return WS(e.current, i, a), a;
      }
    };
    function WS(e, t, a) {
      {
        var i = e.child, u = e.sibling, s = e.tag, f = e.type, p = null;
        switch (s) {
          case ye:
          case Fe:
          case J:
            p = f;
            break;
          case ze:
            p = f.render;
            break;
        }
        var v = !1;
        p !== null && t.has(p) && (v = !0), v ? n_(e, a) : i !== null && WS(i, t, a), u !== null && WS(u, t, a);
      }
    }
    function n_(e, t) {
      {
        var a = r_(e, t);
        if (a)
          return;
        for (var i = e; ; ) {
          switch (i.tag) {
            case te:
              t.add(i.stateNode);
              return;
            case se:
              t.add(i.stateNode.containerInfo);
              return;
            case ee:
              t.add(i.stateNode.containerInfo);
              return;
          }
          if (i.return === null)
            throw new Error("Expected to reach root first.");
          i = i.return;
        }
      }
    }
    function r_(e, t) {
      for (var a = e, i = !1; ; ) {
        if (a.tag === te)
          i = !0, t.add(a.stateNode);
        else if (a.child !== null) {
          a.child.return = a, a = a.child;
          continue;
        }
        if (a === e)
          return i;
        for (; a.sibling === null; ) {
          if (a.return === null || a.return === e)
            return i;
          a = a.return;
        }
        a.sibling.return = a.return, a = a.sibling;
      }
      return !1;
    }
    var GS;
    {
      GS = !1;
      try {
        var vT = Object.preventExtensions({});
      } catch {
        GS = !0;
      }
    }
    function a_(e, t, a, i) {
      this.tag = e, this.key = a, this.elementType = null, this.type = null, this.stateNode = null, this.return = null, this.child = null, this.sibling = null, this.index = 0, this.ref = null, this.pendingProps = t, this.memoizedProps = null, this.updateQueue = null, this.memoizedState = null, this.dependencies = null, this.mode = i, this.flags = we, this.subtreeFlags = we, this.deletions = null, this.lanes = B, this.childLanes = B, this.alternate = null, this.actualDuration = Number.NaN, this.actualStartTime = Number.NaN, this.selfBaseDuration = Number.NaN, this.treeBaseDuration = Number.NaN, this.actualDuration = 0, this.actualStartTime = -1, this.selfBaseDuration = 0, this.treeBaseDuration = 0, this._debugSource = null, this._debugOwner = null, this._debugNeedsRemount = !1, this._debugHookTypes = null, !GS && typeof Object.preventExtensions == "function" && Object.preventExtensions(this);
    }
    var $a = function(e, t, a, i) {
      return new a_(e, t, a, i);
    };
    function qS(e) {
      var t = e.prototype;
      return !!(t && t.isReactComponent);
    }
    function i_(e) {
      return typeof e == "function" && !qS(e) && e.defaultProps === void 0;
    }
    function l_(e) {
      if (typeof e == "function")
        return qS(e) ? J : ye;
      if (e != null) {
        var t = e.$$typeof;
        if (t === Ti)
          return ze;
        if (t === qr)
          return et;
      }
      return pt;
    }
    function Zs(e, t) {
      var a = e.alternate;
      a === null ? (a = $a(e.tag, t, e.key, e.mode), a.elementType = e.elementType, a.type = e.type, a.stateNode = e.stateNode, a._debugSource = e._debugSource, a._debugOwner = e._debugOwner, a._debugHookTypes = e._debugHookTypes, a.alternate = e, e.alternate = a) : (a.pendingProps = t, a.type = e.type, a.flags = we, a.subtreeFlags = we, a.deletions = null, a.actualDuration = 0, a.actualStartTime = -1), a.flags = e.flags & Sn, a.childLanes = e.childLanes, a.lanes = e.lanes, a.child = e.child, a.memoizedProps = e.memoizedProps, a.memoizedState = e.memoizedState, a.updateQueue = e.updateQueue;
      var i = e.dependencies;
      switch (a.dependencies = i === null ? null : {
        lanes: i.lanes,
        firstContext: i.firstContext
      }, a.sibling = e.sibling, a.index = e.index, a.ref = e.ref, a.selfBaseDuration = e.selfBaseDuration, a.treeBaseDuration = e.treeBaseDuration, a._debugNeedsRemount = e._debugNeedsRemount, a.tag) {
        case pt:
        case ye:
        case Fe:
          a.type = $f(e.type);
          break;
        case J:
          a.type = YS(e.type);
          break;
        case ze:
          a.type = IS(e.type);
          break;
      }
      return a;
    }
    function u_(e, t) {
      e.flags &= Sn | tn;
      var a = e.alternate;
      if (a === null)
        e.childLanes = B, e.lanes = t, e.child = null, e.subtreeFlags = we, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null, e.selfBaseDuration = 0, e.treeBaseDuration = 0;
      else {
        e.childLanes = a.childLanes, e.lanes = a.lanes, e.child = a.child, e.subtreeFlags = we, e.deletions = null, e.memoizedProps = a.memoizedProps, e.memoizedState = a.memoizedState, e.updateQueue = a.updateQueue, e.type = a.type;
        var i = a.dependencies;
        e.dependencies = i === null ? null : {
          lanes: i.lanes,
          firstContext: i.firstContext
        }, e.selfBaseDuration = a.selfBaseDuration, e.treeBaseDuration = a.treeBaseDuration;
      }
      return e;
    }
    function o_(e, t, a) {
      var i;
      return e === Ah ? (i = Ze, t === !0 && (i |= At, i |= wt)) : i = xe, Ur && (i |= Rt), $a(ee, null, null, i);
    }
    function XS(e, t, a, i, u, s) {
      var f = pt, p = e;
      if (typeof e == "function")
        qS(e) ? (f = J, p = YS(p)) : p = $f(p);
      else if (typeof e == "string")
        f = te;
      else
        e: switch (e) {
          case Zi:
            return Lo(a.children, u, s, t);
          case Ci:
            f = rt, u |= At, (u & Ze) !== xe && (u |= wt);
            break;
          case Ji:
            return s_(a, u, s, t);
          case Mu:
            return c_(a, u, s, t);
          case mn:
            return f_(a, u, s, t);
          case Ao:
            return hT(a, u, s, t);
          case tc:
          case ec:
          case nc:
          case rc:
          case If:
          default: {
            if (typeof e == "object" && e !== null)
              switch (e.$$typeof) {
                case el:
                  f = Yt;
                  break e;
                case tl:
                  f = bn;
                  break e;
                case Ti:
                  f = ze, p = IS(p);
                  break e;
                case qr:
                  f = et;
                  break e;
                case Un:
                  f = Pt, p = null;
                  break e;
              }
            var v = "";
            {
              (e === void 0 || typeof e == "object" && e !== null && Object.keys(e).length === 0) && (v += " You likely forgot to export your component from the file it's defined in, or you might have mixed up default and named imports.");
              var y = i ? Be(i) : null;
              y && (v += `

Check the render method of \`` + y + "`.");
            }
            throw new Error("Element type is invalid: expected a string (for built-in components) or a class/function (for composite components) " + ("but got: " + (e == null ? e : typeof e) + "." + v));
          }
        }
      var g = $a(f, a, t, u);
      return g.elementType = e, g.type = p, g.lanes = s, g._debugOwner = i, g;
    }
    function KS(e, t, a) {
      var i = null;
      i = e._owner;
      var u = e.type, s = e.key, f = e.props, p = XS(u, s, f, i, t, a);
      return p._debugSource = e._source, p._debugOwner = e._owner, p;
    }
    function Lo(e, t, a, i) {
      var u = $a(Je, e, i, t);
      return u.lanes = a, u;
    }
    function s_(e, t, a, i) {
      typeof e.id != "string" && S('Profiler must specify an "id" of type `string` as a prop. Received the type `%s` instead.', typeof e.id);
      var u = $a(We, e, i, t | Rt);
      return u.elementType = Ji, u.lanes = a, u.stateNode = {
        effectDuration: 0,
        passiveEffectDuration: 0
      }, u;
    }
    function c_(e, t, a, i) {
      var u = $a(Te, e, i, t);
      return u.elementType = Mu, u.lanes = a, u;
    }
    function f_(e, t, a, i) {
      var u = $a(De, e, i, t);
      return u.elementType = mn, u.lanes = a, u;
    }
    function hT(e, t, a, i) {
      var u = $a(Le, e, i, t);
      u.elementType = Ao, u.lanes = a;
      var s = {
        isHidden: !1
      };
      return u.stateNode = s, u;
    }
    function ZS(e, t, a) {
      var i = $a(Ue, e, null, t);
      return i.lanes = a, i;
    }
    function d_() {
      var e = $a(te, null, null, xe);
      return e.elementType = "DELETED", e;
    }
    function p_(e) {
      var t = $a(Oe, null, null, xe);
      return t.stateNode = e, t;
    }
    function JS(e, t, a) {
      var i = e.children !== null ? e.children : [], u = $a(se, i, e.key, t);
      return u.lanes = a, u.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        // Used by persistent updates
        implementation: e.implementation
      }, u;
    }
    function mT(e, t) {
      return e === null && (e = $a(pt, null, null, xe)), e.tag = t.tag, e.key = t.key, e.elementType = t.elementType, e.type = t.type, e.stateNode = t.stateNode, e.return = t.return, e.child = t.child, e.sibling = t.sibling, e.index = t.index, e.ref = t.ref, e.pendingProps = t.pendingProps, e.memoizedProps = t.memoizedProps, e.updateQueue = t.updateQueue, e.memoizedState = t.memoizedState, e.dependencies = t.dependencies, e.mode = t.mode, e.flags = t.flags, e.subtreeFlags = t.subtreeFlags, e.deletions = t.deletions, e.lanes = t.lanes, e.childLanes = t.childLanes, e.alternate = t.alternate, e.actualDuration = t.actualDuration, e.actualStartTime = t.actualStartTime, e.selfBaseDuration = t.selfBaseDuration, e.treeBaseDuration = t.treeBaseDuration, e._debugSource = t._debugSource, e._debugOwner = t._debugOwner, e._debugNeedsRemount = t._debugNeedsRemount, e._debugHookTypes = t._debugHookTypes, e;
    }
    function v_(e, t, a, i, u) {
      this.tag = t, this.containerInfo = e, this.pendingChildren = null, this.current = null, this.pingCache = null, this.finishedWork = null, this.timeoutHandle = zy, this.context = null, this.pendingContext = null, this.callbackNode = null, this.callbackPriority = Et, this.eventTimes = gs(B), this.expirationTimes = gs(Vt), this.pendingLanes = B, this.suspendedLanes = B, this.pingedLanes = B, this.expiredLanes = B, this.mutableReadLanes = B, this.finishedLanes = B, this.entangledLanes = B, this.entanglements = gs(B), this.identifierPrefix = i, this.onRecoverableError = u, this.mutableSourceEagerHydrationData = null, this.effectDuration = 0, this.passiveEffectDuration = 0;
      {
        this.memoizedUpdaters = /* @__PURE__ */ new Set();
        for (var s = this.pendingUpdatersLaneMap = [], f = 0; f < uu; f++)
          s.push(/* @__PURE__ */ new Set());
      }
      switch (t) {
        case Ah:
          this._debugRootType = a ? "hydrateRoot()" : "createRoot()";
          break;
        case go:
          this._debugRootType = a ? "hydrate()" : "render()";
          break;
      }
    }
    function yT(e, t, a, i, u, s, f, p, v, y) {
      var g = new v_(e, t, a, p, v), x = o_(t, s);
      g.current = x, x.stateNode = g;
      {
        var R = {
          element: i,
          isDehydrated: a,
          cache: null,
          // not enabled yet
          transitions: null,
          pendingSuspenseBoundaries: null
        };
        x.memoizedState = R;
      }
      return dg(x), g;
    }
    var eE = "18.3.1";
    function h_(e, t, a) {
      var i = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : null;
      return La(i), {
        // This tag allow us to uniquely identify this as a React Portal
        $$typeof: Dr,
        key: i == null ? null : "" + i,
        children: e,
        containerInfo: t,
        implementation: a
      };
    }
    var tE, nE;
    tE = !1, nE = {};
    function gT(e) {
      if (!e)
        return Ba;
      var t = Ju(e), a = K1(t);
      if (t.tag === J) {
        var i = t.type;
        if (Ll(i))
          return IE(t, i, a);
      }
      return a;
    }
    function m_(e, t) {
      {
        var a = Ju(e);
        if (a === void 0) {
          if (typeof e.render == "function")
            throw new Error("Unable to find node on an unmounted component.");
          var i = Object.keys(e).join(",");
          throw new Error("Argument appears to not be a ReactComponent. Keys: " + i);
        }
        var u = Mr(a);
        if (u === null)
          return null;
        if (u.mode & At) {
          var s = Be(a) || "Component";
          if (!nE[s]) {
            nE[s] = !0;
            var f = Bn;
            try {
              Mt(u), a.mode & At ? S("%s is deprecated in StrictMode. %s was passed an instance of %s which is inside StrictMode. Instead, add a ref directly to the element you want to reference. Learn more about using refs safely here: https://reactjs.org/link/strict-mode-find-node", t, t, s) : S("%s is deprecated in StrictMode. %s was passed an instance of %s which renders StrictMode children. Instead, add a ref directly to the element you want to reference. Learn more about using refs safely here: https://reactjs.org/link/strict-mode-find-node", t, t, s);
            } finally {
              f ? Mt(f) : Qt();
            }
          }
        }
        return u.stateNode;
      }
    }
    function ST(e, t, a, i, u, s, f, p) {
      var v = !1, y = null;
      return yT(e, t, v, y, a, i, u, s, f);
    }
    function ET(e, t, a, i, u, s, f, p, v, y) {
      var g = !0, x = yT(a, i, g, e, u, s, f, p, v);
      x.context = gT(null);
      var R = x.current, L = ia(), z = ko(R), H = bu(L, z);
      return H.callback = t ?? null, Co(R, H, z), Rb(x, z, L), x;
    }
    function qp(e, t, a, i) {
      gd(t, e);
      var u = t.current, s = ia(), f = ko(u);
      rn(f);
      var p = gT(a);
      t.context === null ? t.context = p : t.pendingContext = p, Wa && Bn !== null && !tE && (tE = !0, S(`Render methods should be a pure function of props and state; triggering nested component updates from render is not allowed. If necessary, trigger nested updates in componentDidUpdate.

Check the render method of %s.`, Be(Bn) || "Unknown"));
      var v = bu(s, f);
      v.payload = {
        element: e
      }, i = i === void 0 ? null : i, i !== null && (typeof i != "function" && S("render(...): Expected the last optional `callback` argument to be a function. Instead received: %s.", i), v.callback = i);
      var y = Co(u, v, f);
      return y !== null && (er(y, u, f, s), Kh(y, u, f)), f;
    }
    function Vm(e) {
      var t = e.current;
      if (!t.child)
        return null;
      switch (t.child.tag) {
        case te:
          return t.child.stateNode;
        default:
          return t.child.stateNode;
      }
    }
    function y_(e) {
      switch (e.tag) {
        case ee: {
          var t = e.stateNode;
          if (ef(t)) {
            var a = Av(t);
            _b(t, a);
          }
          break;
        }
        case Te: {
          Ou(function() {
            var u = xa(e, He);
            if (u !== null) {
              var s = ia();
              er(u, e, He, s);
            }
          });
          var i = He;
          rE(e, i);
          break;
        }
      }
    }
    function CT(e, t) {
      var a = e.memoizedState;
      a !== null && a.dehydrated !== null && (a.retryLane = Pv(a.retryLane, t));
    }
    function rE(e, t) {
      CT(e, t);
      var a = e.alternate;
      a && CT(a, t);
    }
    function g_(e) {
      if (e.tag === Te) {
        var t = ds, a = xa(e, t);
        if (a !== null) {
          var i = ia();
          er(a, e, t, i);
        }
        rE(e, t);
      }
    }
    function S_(e) {
      if (e.tag === Te) {
        var t = ko(e), a = xa(e, t);
        if (a !== null) {
          var i = ia();
          er(a, e, t, i);
        }
        rE(e, t);
      }
    }
    function TT(e) {
      var t = Xt(e);
      return t === null ? null : t.stateNode;
    }
    var RT = function(e) {
      return null;
    };
    function E_(e) {
      return RT(e);
    }
    var wT = function(e) {
      return !1;
    };
    function C_(e) {
      return wT(e);
    }
    var xT = null, bT = null, _T = null, DT = null, kT = null, OT = null, LT = null, NT = null, MT = null;
    {
      var zT = function(e, t, a) {
        var i = t[a], u = Xe(e) ? e.slice() : lt({}, e);
        return a + 1 === t.length ? (Xe(u) ? u.splice(i, 1) : delete u[i], u) : (u[i] = zT(e[i], t, a + 1), u);
      }, UT = function(e, t) {
        return zT(e, t, 0);
      }, AT = function(e, t, a, i) {
        var u = t[i], s = Xe(e) ? e.slice() : lt({}, e);
        if (i + 1 === t.length) {
          var f = a[i];
          s[f] = s[u], Xe(s) ? s.splice(u, 1) : delete s[u];
        } else
          s[u] = AT(
            // $FlowFixMe number or string is fine here
            e[u],
            t,
            a,
            i + 1
          );
        return s;
      }, HT = function(e, t, a) {
        if (t.length !== a.length) {
          qe("copyWithRename() expects paths of the same length");
          return;
        } else
          for (var i = 0; i < a.length - 1; i++)
            if (t[i] !== a[i]) {
              qe("copyWithRename() expects paths to be the same except for the deepest key");
              return;
            }
        return AT(e, t, a, 0);
      }, FT = function(e, t, a, i) {
        if (a >= t.length)
          return i;
        var u = t[a], s = Xe(e) ? e.slice() : lt({}, e);
        return s[u] = FT(e[u], t, a + 1, i), s;
      }, jT = function(e, t, a) {
        return FT(e, t, 0, a);
      }, aE = function(e, t) {
        for (var a = e.memoizedState; a !== null && t > 0; )
          a = a.next, t--;
        return a;
      };
      xT = function(e, t, a, i) {
        var u = aE(e, t);
        if (u !== null) {
          var s = jT(u.memoizedState, a, i);
          u.memoizedState = s, u.baseState = s, e.memoizedProps = lt({}, e.memoizedProps);
          var f = xa(e, He);
          f !== null && er(f, e, He, Vt);
        }
      }, bT = function(e, t, a) {
        var i = aE(e, t);
        if (i !== null) {
          var u = UT(i.memoizedState, a);
          i.memoizedState = u, i.baseState = u, e.memoizedProps = lt({}, e.memoizedProps);
          var s = xa(e, He);
          s !== null && er(s, e, He, Vt);
        }
      }, _T = function(e, t, a, i) {
        var u = aE(e, t);
        if (u !== null) {
          var s = HT(u.memoizedState, a, i);
          u.memoizedState = s, u.baseState = s, e.memoizedProps = lt({}, e.memoizedProps);
          var f = xa(e, He);
          f !== null && er(f, e, He, Vt);
        }
      }, DT = function(e, t, a) {
        e.pendingProps = jT(e.memoizedProps, t, a), e.alternate && (e.alternate.pendingProps = e.pendingProps);
        var i = xa(e, He);
        i !== null && er(i, e, He, Vt);
      }, kT = function(e, t) {
        e.pendingProps = UT(e.memoizedProps, t), e.alternate && (e.alternate.pendingProps = e.pendingProps);
        var a = xa(e, He);
        a !== null && er(a, e, He, Vt);
      }, OT = function(e, t, a) {
        e.pendingProps = HT(e.memoizedProps, t, a), e.alternate && (e.alternate.pendingProps = e.pendingProps);
        var i = xa(e, He);
        i !== null && er(i, e, He, Vt);
      }, LT = function(e) {
        var t = xa(e, He);
        t !== null && er(t, e, He, Vt);
      }, NT = function(e) {
        RT = e;
      }, MT = function(e) {
        wT = e;
      };
    }
    function T_(e) {
      var t = Mr(e);
      return t === null ? null : t.stateNode;
    }
    function R_(e) {
      return null;
    }
    function w_() {
      return Bn;
    }
    function x_(e) {
      var t = e.findFiberByHostInstance, a = U.ReactCurrentDispatcher;
      return no({
        bundleType: e.bundleType,
        version: e.version,
        rendererPackageName: e.rendererPackageName,
        rendererConfig: e.rendererConfig,
        overrideHookState: xT,
        overrideHookStateDeletePath: bT,
        overrideHookStateRenamePath: _T,
        overrideProps: DT,
        overridePropsDeletePath: kT,
        overridePropsRenamePath: OT,
        setErrorHandler: NT,
        setSuspenseHandler: MT,
        scheduleUpdate: LT,
        currentDispatcherRef: a,
        findHostInstanceByFiber: T_,
        findFiberByHostInstance: t || R_,
        // React Refresh
        findHostInstancesForRefresh: t_,
        scheduleRefresh: Jb,
        scheduleRoot: e_,
        setRefreshHandler: Zb,
        // Enables DevTools to append owner stacks to error messages in DEV mode.
        getCurrentFiber: w_,
        // Enables DevTools to detect reconciler version rather than renderer version
        // which may not match for third party renderers.
        reconcilerVersion: eE
      });
    }
    var VT = typeof reportError == "function" ? (
      // In modern browsers, reportError will dispatch an error event,
      // emulating an uncaught JavaScript error.
      reportError
    ) : function(e) {
      console.error(e);
    };
    function iE(e) {
      this._internalRoot = e;
    }
    Pm.prototype.render = iE.prototype.render = function(e) {
      var t = this._internalRoot;
      if (t === null)
        throw new Error("Cannot update an unmounted root.");
      {
        typeof arguments[1] == "function" ? S("render(...): does not support the second callback argument. To execute a side effect after rendering, declare it in a component body with useEffect().") : Bm(arguments[1]) ? S("You passed a container to the second argument of root.render(...). You don't need to pass it again since you already passed it to create the root.") : typeof arguments[1] < "u" && S("You passed a second argument to root.render(...) but it only accepts one argument.");
        var a = t.containerInfo;
        if (a.nodeType !== yn) {
          var i = TT(t.current);
          i && i.parentNode !== a && S("render(...): It looks like the React-rendered content of the root container was removed without using React. This is not supported and will cause errors. Instead, call root.unmount() to empty a root's container.");
        }
      }
      qp(e, t, null, null);
    }, Pm.prototype.unmount = iE.prototype.unmount = function() {
      typeof arguments[0] == "function" && S("unmount(...): does not support a callback argument. To execute a side effect after rendering, declare it in a component body with useEffect().");
      var e = this._internalRoot;
      if (e !== null) {
        this._internalRoot = null;
        var t = e.containerInfo;
        Z0() && S("Attempted to synchronously unmount a root while React was already rendering. React cannot finish unmounting the root until the current render has completed, which may lead to a race condition."), Ou(function() {
          qp(null, e, null, null);
        }), VE(t);
      }
    };
    function b_(e, t) {
      if (!Bm(e))
        throw new Error("createRoot(...): Target container is not a DOM element.");
      PT(e);
      var a = !1, i = !1, u = "", s = VT;
      t != null && (t.hydrate ? qe("hydrate through createRoot is deprecated. Use ReactDOMClient.hydrateRoot(container, <App />) instead.") : typeof t == "object" && t !== null && t.$$typeof === ca && S(`You passed a JSX element to createRoot. You probably meant to call root.render instead. Example usage:

  let root = createRoot(domContainer);
  root.render(<App />);`), t.unstable_strictMode === !0 && (a = !0), t.identifierPrefix !== void 0 && (u = t.identifierPrefix), t.onRecoverableError !== void 0 && (s = t.onRecoverableError), t.transitionCallbacks !== void 0 && t.transitionCallbacks);
      var f = ST(e, Ah, null, a, i, u, s);
      kh(f.current, e);
      var p = e.nodeType === yn ? e.parentNode : e;
      return tp(p), new iE(f);
    }
    function Pm(e) {
      this._internalRoot = e;
    }
    function __(e) {
      e && Kv(e);
    }
    Pm.prototype.unstable_scheduleHydration = __;
    function D_(e, t, a) {
      if (!Bm(e))
        throw new Error("hydrateRoot(...): Target container is not a DOM element.");
      PT(e), t === void 0 && S("Must provide initial children as second argument to hydrateRoot. Example usage: hydrateRoot(domContainer, <App />)");
      var i = a ?? null, u = a != null && a.hydratedSources || null, s = !1, f = !1, p = "", v = VT;
      a != null && (a.unstable_strictMode === !0 && (s = !0), a.identifierPrefix !== void 0 && (p = a.identifierPrefix), a.onRecoverableError !== void 0 && (v = a.onRecoverableError));
      var y = ET(t, null, e, Ah, i, s, f, p, v);
      if (kh(y.current, e), tp(e), u)
        for (var g = 0; g < u.length; g++) {
          var x = u[g];
          Nw(y, x);
        }
      return new Pm(y);
    }
    function Bm(e) {
      return !!(e && (e.nodeType === Or || e.nodeType === ki || e.nodeType === rd));
    }
    function Xp(e) {
      return !!(e && (e.nodeType === Or || e.nodeType === ki || e.nodeType === rd || e.nodeType === yn && e.nodeValue === " react-mount-point-unstable "));
    }
    function PT(e) {
      e.nodeType === Or && e.tagName && e.tagName.toUpperCase() === "BODY" && S("createRoot(): Creating roots directly with document.body is discouraged, since its children are often manipulated by third-party scripts and browser extensions. This may lead to subtle reconciliation issues. Try using a container element created for your app."), dp(e) && (e._reactRootContainer ? S("You are calling ReactDOMClient.createRoot() on a container that was previously passed to ReactDOM.render(). This is not supported.") : S("You are calling ReactDOMClient.createRoot() on a container that has already been passed to createRoot() before. Instead, call root.render() on the existing root instead if you want to update it."));
    }
    var k_ = U.ReactCurrentOwner, BT;
    BT = function(e) {
      if (e._reactRootContainer && e.nodeType !== yn) {
        var t = TT(e._reactRootContainer.current);
        t && t.parentNode !== e && S("render(...): It looks like the React-rendered content of this container was removed without using React. This is not supported and will cause errors. Instead, call ReactDOM.unmountComponentAtNode to empty a container.");
      }
      var a = !!e._reactRootContainer, i = lE(e), u = !!(i && mo(i));
      u && !a && S("render(...): Replacing React-rendered children with a new root component. If you intended to update the children of this node, you should instead have the existing children update their state and render the new components instead of calling ReactDOM.render."), e.nodeType === Or && e.tagName && e.tagName.toUpperCase() === "BODY" && S("render(): Rendering components directly into document.body is discouraged, since its children are often manipulated by third-party scripts and browser extensions. This may lead to subtle reconciliation issues. Try rendering into a container element created for your app.");
    };
    function lE(e) {
      return e ? e.nodeType === ki ? e.documentElement : e.firstChild : null;
    }
    function $T() {
    }
    function O_(e, t, a, i, u) {
      if (u) {
        if (typeof i == "function") {
          var s = i;
          i = function() {
            var R = Vm(f);
            s.call(R);
          };
        }
        var f = ET(
          t,
          i,
          e,
          go,
          null,
          // hydrationCallbacks
          !1,
          // isStrictMode
          !1,
          // concurrentUpdatesByDefaultOverride,
          "",
          // identifierPrefix
          $T
        );
        e._reactRootContainer = f, kh(f.current, e);
        var p = e.nodeType === yn ? e.parentNode : e;
        return tp(p), Ou(), f;
      } else {
        for (var v; v = e.lastChild; )
          e.removeChild(v);
        if (typeof i == "function") {
          var y = i;
          i = function() {
            var R = Vm(g);
            y.call(R);
          };
        }
        var g = ST(
          e,
          go,
          null,
          // hydrationCallbacks
          !1,
          // isStrictMode
          !1,
          // concurrentUpdatesByDefaultOverride,
          "",
          // identifierPrefix
          $T
        );
        e._reactRootContainer = g, kh(g.current, e);
        var x = e.nodeType === yn ? e.parentNode : e;
        return tp(x), Ou(function() {
          qp(t, g, a, i);
        }), g;
      }
    }
    function L_(e, t) {
      e !== null && typeof e != "function" && S("%s(...): Expected the last optional `callback` argument to be a function. Instead received: %s.", t, e);
    }
    function $m(e, t, a, i, u) {
      BT(a), L_(u === void 0 ? null : u, "render");
      var s = a._reactRootContainer, f;
      if (!s)
        f = O_(a, t, e, u, i);
      else {
        if (f = s, typeof u == "function") {
          var p = u;
          u = function() {
            var v = Vm(f);
            p.call(v);
          };
        }
        qp(t, f, e, u);
      }
      return Vm(f);
    }
    var YT = !1;
    function N_(e) {
      {
        YT || (YT = !0, S("findDOMNode is deprecated and will be removed in the next major release. Instead, add a ref directly to the element you want to reference. Learn more about using refs safely here: https://reactjs.org/link/strict-mode-find-node"));
        var t = k_.current;
        if (t !== null && t.stateNode !== null) {
          var a = t.stateNode._warnedAboutRefsInRender;
          a || S("%s is accessing findDOMNode inside its render(). render() should be a pure function of props and state. It should never access something that requires stale data from the previous render, such as refs. Move this logic to componentDidMount and componentDidUpdate instead.", gt(t.type) || "A component"), t.stateNode._warnedAboutRefsInRender = !0;
        }
      }
      return e == null ? null : e.nodeType === Or ? e : m_(e, "findDOMNode");
    }
    function M_(e, t, a) {
      if (S("ReactDOM.hydrate is no longer supported in React 18. Use hydrateRoot instead. Until you switch to the new API, your app will behave as if it's running React 17. Learn more: https://reactjs.org/link/switch-to-createroot"), !Xp(t))
        throw new Error("Target container is not a DOM element.");
      {
        var i = dp(t) && t._reactRootContainer === void 0;
        i && S("You are calling ReactDOM.hydrate() on a container that was previously passed to ReactDOMClient.createRoot(). This is not supported. Did you mean to call hydrateRoot(container, element)?");
      }
      return $m(null, e, t, !0, a);
    }
    function z_(e, t, a) {
      if (S("ReactDOM.render is no longer supported in React 18. Use createRoot instead. Until you switch to the new API, your app will behave as if it's running React 17. Learn more: https://reactjs.org/link/switch-to-createroot"), !Xp(t))
        throw new Error("Target container is not a DOM element.");
      {
        var i = dp(t) && t._reactRootContainer === void 0;
        i && S("You are calling ReactDOM.render() on a container that was previously passed to ReactDOMClient.createRoot(). This is not supported. Did you mean to call root.render(element)?");
      }
      return $m(null, e, t, !1, a);
    }
    function U_(e, t, a, i) {
      if (S("ReactDOM.unstable_renderSubtreeIntoContainer() is no longer supported in React 18. Consider using a portal instead. Until you switch to the createRoot API, your app will behave as if it's running React 17. Learn more: https://reactjs.org/link/switch-to-createroot"), !Xp(a))
        throw new Error("Target container is not a DOM element.");
      if (e == null || !ry(e))
        throw new Error("parentComponent must be a valid React Component");
      return $m(e, t, a, !1, i);
    }
    var IT = !1;
    function A_(e) {
      if (IT || (IT = !0, S("unmountComponentAtNode is deprecated and will be removed in the next major release. Switch to the createRoot API. Learn more: https://reactjs.org/link/switch-to-createroot")), !Xp(e))
        throw new Error("unmountComponentAtNode(...): Target container is not a DOM element.");
      {
        var t = dp(e) && e._reactRootContainer === void 0;
        t && S("You are calling ReactDOM.unmountComponentAtNode() on a container that was previously passed to ReactDOMClient.createRoot(). This is not supported. Did you mean to call root.unmount()?");
      }
      if (e._reactRootContainer) {
        {
          var a = lE(e), i = a && !mo(a);
          i && S("unmountComponentAtNode(): The node you're attempting to unmount was rendered by another copy of React.");
        }
        return Ou(function() {
          $m(null, null, e, !1, function() {
            e._reactRootContainer = null, VE(e);
          });
        }), !0;
      } else {
        {
          var u = lE(e), s = !!(u && mo(u)), f = e.nodeType === Or && Xp(e.parentNode) && !!e.parentNode._reactRootContainer;
          s && S("unmountComponentAtNode(): The node you're attempting to unmount was rendered by React and is not a top-level container. %s", f ? "You may have accidentally passed in a React root node instead of its container." : "Instead, have the parent component update its state and rerender in order to remove this component.");
        }
        return !1;
      }
    }
    ir(y_), lo(g_), Wv(S_), Rs(Ta), Fd(Yv), (typeof Map != "function" || // $FlowIssue Flow incorrectly thinks Map has no prototype
    Map.prototype == null || typeof Map.prototype.forEach != "function" || typeof Set != "function" || // $FlowIssue Flow incorrectly thinks Set has no prototype
    Set.prototype == null || typeof Set.prototype.clear != "function" || typeof Set.prototype.forEach != "function") && S("React depends on Map and Set built-in types. Make sure that you load a polyfill in older browsers. https://reactjs.org/link/react-polyfills"), yc(FR), ny(HS, Db, Ou);
    function H_(e, t) {
      var a = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : null;
      if (!Bm(t))
        throw new Error("Target container is not a DOM element.");
      return h_(e, t, null, a);
    }
    function F_(e, t, a, i) {
      return U_(e, t, a, i);
    }
    var uE = {
      usingClientEntryPoint: !1,
      // Keep in sync with ReactTestUtils.js.
      // This is an array for better minification.
      Events: [mo, Ef, Oh, qu, gc, HS]
    };
    function j_(e, t) {
      return uE.usingClientEntryPoint || S('You are importing createRoot from "react-dom" which is not supported. You should instead import it from "react-dom/client".'), b_(e, t);
    }
    function V_(e, t, a) {
      return uE.usingClientEntryPoint || S('You are importing hydrateRoot from "react-dom" which is not supported. You should instead import it from "react-dom/client".'), D_(e, t, a);
    }
    function P_(e) {
      return Z0() && S("flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task."), Ou(e);
    }
    var B_ = x_({
      findFiberByHostInstance: Hs,
      bundleType: 1,
      version: eE,
      rendererPackageName: "react-dom"
    });
    if (!B_ && zn && window.top === window.self && (navigator.userAgent.indexOf("Chrome") > -1 && navigator.userAgent.indexOf("Edge") === -1 || navigator.userAgent.indexOf("Firefox") > -1)) {
      var QT = window.location.protocol;
      /^(https?|file):$/.test(QT) && console.info("%cDownload the React DevTools for a better development experience: https://reactjs.org/link/react-devtools" + (QT === "file:" ? `
You might need to use a local HTTP server (instead of file://): https://reactjs.org/link/react-devtools-faq` : ""), "font-weight:bold");
    }
    Oa.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = uE, Oa.createPortal = H_, Oa.createRoot = j_, Oa.findDOMNode = N_, Oa.flushSync = P_, Oa.hydrate = M_, Oa.hydrateRoot = V_, Oa.render = z_, Oa.unmountComponentAtNode = A_, Oa.unstable_batchedUpdates = HS, Oa.unstable_renderSubtreeIntoContainer = F_, Oa.version = eE, typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(new Error());
  }()), Oa;
}
function nR() {
  if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) {
    if (process.env.NODE_ENV !== "production")
      throw new Error("^_^");
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(nR);
    } catch (j) {
      console.error(j);
    }
  }
}
process.env.NODE_ENV === "production" ? (nR(), fE.exports = X_()) : fE.exports = K_();
var Z_ = fE.exports, dE, Im = Z_;
if (process.env.NODE_ENV === "production")
  dE = Im.createRoot, Im.hydrateRoot;
else {
  var eR = Im.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
  dE = function(j, G) {
    eR.usingClientEntryPoint = !0;
    try {
      return Im.createRoot(j, G);
    } finally {
      eR.usingClientEntryPoint = !1;
    }
  };
}
const mi = document.getElementById("research-comments-app");
function J_(j) {
  if (!j) return "";
  const G = new Date(String(j).replace(" ", "T"));
  if (Number.isNaN(G.getTime())) return j;
  const U = Math.max(0, Math.floor((Date.now() - G.getTime()) / 1e3));
  if (U < 45) return "Just now";
  const dt = Math.floor(U / 60);
  if (dt < 60) return `${dt}m`;
  const Ke = Math.floor(dt / 60);
  if (Ke < 24) return `${Ke}h`;
  const qe = Math.floor(Ke / 24);
  return qe < 7 ? `${qe}d` : G.toLocaleDateString(void 0, { month: "short", day: "numeric", year: G.getFullYear() !== (/* @__PURE__ */ new Date()).getFullYear() ? "numeric" : void 0 });
}
function rR(j) {
  return j.reduce((G, U) => G + 1 + rR(U.replies || []), 0);
}
function eD({ toast: j }) {
  return j ? /* @__PURE__ */ fe.createElement("div", { className: `rv-react-toast ${j.type || "success"}` }, j.message) : null;
}
function tD({ target: j, onClose: G, reportUrl: U, csrf: dt, onToast: Ke }) {
  const [qe, S] = ur.useState("spam"), [Ct, ye] = ur.useState(""), [J, pt] = ur.useState(!1);
  if (!j) return null;
  async function ee(se) {
    se.preventDefault(), pt(!0);
    try {
      const te = new FormData();
      te.set("csrf_token", dt), te.set("comment_id", j.id), te.set("reason", qe), te.set("details", Ct);
      const Ue = await fetch(U, { method: "POST", body: te, credentials: "same-origin" }), Je = await Ue.json();
      if (!Ue.ok || !Je.success) throw new Error(Je.message || "Could not send report.");
      Ke(Je.message || "Report sent.", "success"), G();
    } catch (te) {
      Ke(te.message || "Could not send report.", "error");
    } finally {
      pt(!1);
    }
  }
  return /* @__PURE__ */ fe.createElement("div", { className: "rv-report-backdrop", onMouseDown: (se) => se.target === se.currentTarget && G() }, /* @__PURE__ */ fe.createElement("form", { className: "rv-report-dialog", onSubmit: ee }, /* @__PURE__ */ fe.createElement("div", { className: "rv-report-head" }, /* @__PURE__ */ fe.createElement("div", null, /* @__PURE__ */ fe.createElement("strong", null, "Report comment"), /* @__PURE__ */ fe.createElement("span", null, "by ", j.commenter_name)), /* @__PURE__ */ fe.createElement("button", { type: "button", onClick: G, "aria-label": "Close" }, "×")), /* @__PURE__ */ fe.createElement("label", null, "Reason", /* @__PURE__ */ fe.createElement("select", { value: qe, onChange: (se) => S(se.target.value) }, /* @__PURE__ */ fe.createElement("option", { value: "spam" }, "Spam"), /* @__PURE__ */ fe.createElement("option", { value: "harassment" }, "Harassment"), /* @__PURE__ */ fe.createElement("option", { value: "inappropriate" }, "Inappropriate content"), /* @__PURE__ */ fe.createElement("option", { value: "misinformation" }, "Misleading information"), /* @__PURE__ */ fe.createElement("option", { value: "other" }, "Other"))), /* @__PURE__ */ fe.createElement("label", null, "Details ", /* @__PURE__ */ fe.createElement("span", { className: "rv-muted" }, "optional"), /* @__PURE__ */ fe.createElement("textarea", { maxLength: "500", rows: "4", value: Ct, onChange: (se) => ye(se.target.value), placeholder: "Tell the moderators what happened…" })), /* @__PURE__ */ fe.createElement("div", { className: "rv-report-actions" }, /* @__PURE__ */ fe.createElement("button", { type: "button", className: "rv-secondary", onClick: G }, "Cancel"), /* @__PURE__ */ fe.createElement("button", { type: "submit", disabled: J }, J ? "Sending…" : "Send report"))));
}
function aR({ item: j, depth: G, onReply: U, onReact: dt, onDelete: Ke, onReport: qe, busyId: S }) {
  var pt, ee;
  const [Ct, ye] = ur.useState(G < 1 || (j.replies || []).length <= 2), J = j.replies || [];
  return /* @__PURE__ */ fe.createElement("article", { className: "rv-comment-card", style: { "--depth": Math.min(G, 3) } }, /* @__PURE__ */ fe.createElement("div", { className: "rv-comment-main" }, /* @__PURE__ */ fe.createElement("img", { className: "rv-comment-avatar", src: j.profile_pic, alt: "", loading: "lazy", onError: (se) => {
    se.currentTarget.src = "uploads/default.png";
  } }), /* @__PURE__ */ fe.createElement("div", { className: "rv-comment-content" }, /* @__PURE__ */ fe.createElement("div", { className: "rv-comment-bubble" }, /* @__PURE__ */ fe.createElement("div", { className: "rv-comment-meta" }, /* @__PURE__ */ fe.createElement("strong", null, j.commenter_name), j.is_uploader && /* @__PURE__ */ fe.createElement("span", { className: "rv-uploader-badge" }, "Uploader"), /* @__PURE__ */ fe.createElement("span", null, "· ", J_(j.created_at))), /* @__PURE__ */ fe.createElement("p", null, j.comment)), /* @__PURE__ */ fe.createElement("div", { className: "rv-comment-actions-row" }, /* @__PURE__ */ fe.createElement("button", { className: j.user_reaction === "like" ? "active like" : "", disabled: S === j.id, onClick: () => dt(j.id, "like") }, "👍 ", /* @__PURE__ */ fe.createElement("span", null, ((pt = j.reactions) == null ? void 0 : pt.likes) || 0)), /* @__PURE__ */ fe.createElement("button", { className: j.user_reaction === "dislike" ? "active dislike" : "", disabled: S === j.id, onClick: () => dt(j.id, "dislike") }, "👎 ", /* @__PURE__ */ fe.createElement("span", null, ((ee = j.reactions) == null ? void 0 : ee.dislikes) || 0)), /* @__PURE__ */ fe.createElement("button", { onClick: () => U(j) }, "Reply"), j.can_report && /* @__PURE__ */ fe.createElement("button", { onClick: () => qe(j) }, "Report"), j.can_delete && /* @__PURE__ */ fe.createElement("button", { className: "danger", onClick: () => Ke(j) }, "Delete")))), J.length > 0 && /* @__PURE__ */ fe.createElement("div", { className: "rv-replies" }, !Ct && /* @__PURE__ */ fe.createElement("button", { className: "rv-show-replies", onClick: () => ye(!0) }, "View ", J.length, " repl", J.length === 1 ? "y" : "ies"), Ct && J.map((se) => /* @__PURE__ */ fe.createElement(aR, { key: se.id, item: se, depth: G + 1, onReply: U, onReact: dt, onDelete: Ke, onReport: qe, busyId: S })), Ct && J.length > 2 && /* @__PURE__ */ fe.createElement("button", { className: "rv-show-replies", onClick: () => ye(!1) }, "Hide replies")));
}
function nD() {
  const j = ur.useMemo(() => ({
    researchId: Number(mi.dataset.researchId || 0),
    csrf: mi.dataset.csrf || "",
    apiUrl: mi.dataset.apiUrl || "api/comments.php",
    reportUrl: mi.dataset.reportUrl || "report_comment.php",
    currentUserName: mi.dataset.currentUserName || "You",
    currentUserAvatar: mi.dataset.currentUserAvatar || "uploads/default.png"
  }), []), [G, U] = ur.useState([]), [dt, Ke] = ur.useState(!0), [qe, S] = ur.useState(""), [Ct, ye] = ur.useState(""), [J, pt] = ur.useState(null), [ee, se] = ur.useState(!1), [te, Ue] = ur.useState(null), [Je, rt] = ur.useState(null), [bn, Yt] = ur.useState(null);
  function ze(Ae, Oe = "success") {
    Yt({ message: Ae, type: Oe }), window.setTimeout(() => Yt(null), 2800);
  }
  async function We({ quiet: Ae = !1 } = {}) {
    Ae || Ke(!0);
    try {
      const Oe = await fetch(`${j.apiUrl}?research_id=${j.researchId}`, { credentials: "same-origin", cache: "no-store" }), De = await Oe.json();
      if (!Oe.ok || !De.success) throw new Error(De.message || "Could not load comments.");
      return U(De.comments || []), S(""), !0;
    } catch (Oe) {
      return S(Oe.message || "Could not load comments."), !1;
    } finally {
      Ae || Ke(!1);
    }
  }
  ur.useEffect(() => {
    let Ae = !1;
    const Oe = document.getElementById("legacy-comments-fallback");
    (async () => {
      const Ge = await We();
      Ae || (Ge ? (mi.dataset.reactMounted = "1", Oe && (Oe.hidden = !0), window.dispatchEvent(new CustomEvent("rv-react-comments-mounted"))) : (mi.dataset.reactMounted = "0", Oe && (Oe.hidden = !1)));
    })();
    const De = () => We({ quiet: !0 });
    return window.addEventListener("rv-comments-changed", De), () => {
      Ae = !0, window.removeEventListener("rv-comments-changed", De), Oe && (Oe.hidden = !1), mi.dataset.reactMounted = "0";
    };
  }, []);
  async function Te(Ae) {
    Ae.preventDefault();
    const Oe = Ct.trim();
    if (!Oe) return ze("Write a comment first.", "error");
    se(!0);
    try {
      const De = new FormData();
      De.set("action", "create"), De.set("csrf_token", j.csrf), De.set("research_id", String(j.researchId)), De.set("comment", Oe), De.set("parent_id", J ? String(J.id) : "0");
      const Ge = await fetch(j.apiUrl, { method: "POST", body: De, credentials: "same-origin" }), Le = await Ge.json();
      if (!Ge.ok || !Le.success) throw new Error(Le.message || "Could not post comment.");
      ye(""), pt(null), await We({ quiet: !0 }), ze(Le.message || "Comment posted.");
    } catch (De) {
      ze(De.message || "Could not post comment.", "error");
    } finally {
      se(!1);
    }
  }
  async function et(Ae, Oe) {
    Ue(Ae);
    try {
      const De = new FormData();
      De.set("action", "react"), De.set("csrf_token", j.csrf), De.set("comment_id", String(Ae)), De.set("reaction_type", Oe);
      const Ge = await fetch(j.apiUrl, { method: "POST", body: De, credentials: "same-origin" }), Le = await Ge.json();
      if (!Ge.ok || !Le.success) throw new Error(Le.message || "Could not update reaction.");
      await We({ quiet: !0 });
    } catch (De) {
      ze(De.message || "Could not update reaction.", "error");
    } finally {
      Ue(null);
    }
  }
  async function Fe(Ae) {
    if (await window.RVUX.confirm({ title: "Delete comment?", message: "This comment will be removed from the discussion.", confirmText: "Delete comment", tone: "danger" })) {
      Ue(Ae.id);
      try {
        const Oe = new FormData();
        Oe.set("action", "delete"), Oe.set("csrf_token", j.csrf), Oe.set("comment_id", String(Ae.id));
        const De = await fetch(j.apiUrl, { method: "POST", body: Oe, credentials: "same-origin" }), Ge = await De.json();
        if (!De.ok || !Ge.success) throw new Error(Ge.message || "Could not delete comment.");
        await We({ quiet: !0 }), ze(Ge.message || "Comment deleted.");
      } catch (Oe) {
        ze(Oe.message || "Could not delete comment.", "error");
      } finally {
        Ue(null);
      }
    }
  }
  const Pt = rR(G);
  return /* @__PURE__ */ fe.createElement("section", { className: "rv-comments-react" }, /* @__PURE__ */ fe.createElement(eD, { toast: bn }), /* @__PURE__ */ fe.createElement(tD, { target: Je, onClose: () => rt(null), reportUrl: j.reportUrl, csrf: j.csrf, onToast: ze }), /* @__PURE__ */ fe.createElement("div", { className: "rv-comments-head" }, /* @__PURE__ */ fe.createElement("div", null, /* @__PURE__ */ fe.createElement("h3", null, "💬 Discussion"), /* @__PURE__ */ fe.createElement("p", null, "Questions, reactions, and replies about this research.")), /* @__PURE__ */ fe.createElement("span", null, Pt, " comment", Pt === 1 ? "" : "s")), /* @__PURE__ */ fe.createElement("form", { className: "rv-comment-composer-react", onSubmit: Te }, /* @__PURE__ */ fe.createElement("img", { src: j.currentUserAvatar, alt: "", onError: (Ae) => {
    Ae.currentTarget.src = "uploads/default.png";
  } }), /* @__PURE__ */ fe.createElement("div", { className: "rv-composer-body" }, J && /* @__PURE__ */ fe.createElement("div", { className: "rv-reply-chip" }, "Replying to ", /* @__PURE__ */ fe.createElement("strong", null, J.commenter_name), /* @__PURE__ */ fe.createElement("button", { type: "button", onClick: () => pt(null) }, "×")), /* @__PURE__ */ fe.createElement("textarea", { value: Ct, maxLength: "2000", onChange: (Ae) => ye(Ae.target.value), placeholder: J ? `Reply to ${J.commenter_name}…` : `Comment as ${j.currentUserName}…` }), /* @__PURE__ */ fe.createElement("div", { className: "rv-composer-footer" }, /* @__PURE__ */ fe.createElement("span", null, Ct.length, "/2000"), /* @__PURE__ */ fe.createElement("button", { disabled: ee || !Ct.trim() }, ee ? "Posting…" : J ? "Reply" : "Post comment")))), /* @__PURE__ */ fe.createElement("div", { className: "rv-comments-feed", "aria-live": "polite" }, dt && /* @__PURE__ */ fe.createElement("div", { className: "rv-comments-state" }, "Loading discussion…"), !dt && qe && /* @__PURE__ */ fe.createElement("div", { className: "rv-comments-state error" }, qe, /* @__PURE__ */ fe.createElement("button", { onClick: () => We() }, "Retry")), !dt && !qe && G.length === 0 && /* @__PURE__ */ fe.createElement("div", { className: "rv-comments-state" }, /* @__PURE__ */ fe.createElement("div", null, "💭"), /* @__PURE__ */ fe.createElement("strong", null, "No discussion yet"), /* @__PURE__ */ fe.createElement("span", null, "Be the first to leave a thoughtful comment.")), !dt && !qe && G.map((Ae) => /* @__PURE__ */ fe.createElement(aR, { key: Ae.id, item: Ae, depth: 0, onReply: (Oe) => {
    var De;
    pt(Oe), (De = mi.querySelector("textarea")) == null || De.focus();
  }, onReact: et, onDelete: Fe, onReport: rt, busyId: te }))));
}
mi && dE(mi).render(/* @__PURE__ */ fe.createElement(nD, null));
