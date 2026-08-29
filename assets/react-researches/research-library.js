function Q_(A) {
  return A && A.__esModule && Object.prototype.hasOwnProperty.call(A, "default") ? A.default : A;
}
var dE = { exports: {} }, st = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var qR;
function W_() {
  if (qR) return st;
  qR = 1;
  var A = Symbol.for("react.element"), P = Symbol.for("react.portal"), _ = Symbol.for("react.fragment"), ct = Symbol.for("react.strict_mode"), Qe = Symbol.for("react.profiler"), We = Symbol.for("react.provider"), S = Symbol.for("react.context"), gt = Symbol.for("react.forward_ref"), ye = Symbol.for("react.suspense"), fe = Symbol.for("react.memo"), Nt = Symbol.for("react.lazy"), ae = Symbol.iterator;
  function Ce(b) {
    return b === null || typeof b != "object" ? null : (b = ae && b[ae] || b["@@iterator"], typeof b == "function" ? b : null);
  }
  var oe = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, je = Object.assign, at = {};
  function Ke(b, B, Be) {
    this.props = b, this.context = B, this.refs = at, this.updater = Be || oe;
  }
  Ke.prototype.isReactComponent = {}, Ke.prototype.setState = function(b, B) {
    if (typeof b != "object" && typeof b != "function" && b != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, b, B, "setState");
  }, Ke.prototype.forceUpdate = function(b) {
    this.updater.enqueueForceUpdate(this, b, "forceUpdate");
  };
  function on() {
  }
  on.prototype = Ke.prototype;
  function Bt(b, B, Be) {
    this.props = b, this.context = B, this.refs = at, this.updater = Be || oe;
  }
  var Ve = Bt.prototype = new on();
  Ve.constructor = Bt, je(Ve, Ke.prototype), Ve.isPureReactComponent = !0;
  var Ge = Array.isArray, Re = Object.prototype.hasOwnProperty, $e = { current: null }, ze = { key: !0, ref: !0, __self: !0, __source: !0 };
  function Pt(b, B, Be) {
    var Ue, tt = {}, it = null, nt = null;
    if (B != null) for (Ue in B.ref !== void 0 && (nt = B.ref), B.key !== void 0 && (it = "" + B.key), B) Re.call(B, Ue) && !ze.hasOwnProperty(Ue) && (tt[Ue] = B[Ue]);
    var ut = arguments.length - 2;
    if (ut === 1) tt.children = Be;
    else if (1 < ut) {
      for (var ot = Array(ut), Gt = 0; Gt < ut; Gt++) ot[Gt] = arguments[Gt + 2];
      tt.children = ot;
    }
    if (b && b.defaultProps) for (Ue in ut = b.defaultProps, ut) tt[Ue] === void 0 && (tt[Ue] = ut[Ue]);
    return { $$typeof: A, type: b, key: it, ref: nt, props: tt, _owner: $e.current };
  }
  function be(b, B) {
    return { $$typeof: A, type: b.type, key: B, ref: b.ref, props: b.props, _owner: b._owner };
  }
  function _t(b) {
    return typeof b == "object" && b !== null && b.$$typeof === A;
  }
  function Ht(b) {
    var B = { "=": "=0", ":": "=2" };
    return "$" + b.replace(/[=:]/g, function(Be) {
      return B[Be];
    });
  }
  var Ze = /\/+/g;
  function ke(b, B) {
    return typeof b == "object" && b !== null && b.key != null ? Ht("" + b.key) : B.toString(36);
  }
  function Zt(b, B, Be, Ue, tt) {
    var it = typeof b;
    (it === "undefined" || it === "boolean") && (b = null);
    var nt = !1;
    if (b === null) nt = !0;
    else switch (it) {
      case "string":
      case "number":
        nt = !0;
        break;
      case "object":
        switch (b.$$typeof) {
          case A:
          case P:
            nt = !0;
        }
    }
    if (nt) return nt = b, tt = tt(nt), b = Ue === "" ? "." + ke(nt, 0) : Ue, Ge(tt) ? (Be = "", b != null && (Be = b.replace(Ze, "$&/") + "/"), Zt(tt, B, Be, "", function(Gt) {
      return Gt;
    })) : tt != null && (_t(tt) && (tt = be(tt, Be + (!tt.key || nt && nt.key === tt.key ? "" : ("" + tt.key).replace(Ze, "$&/") + "/") + b)), B.push(tt)), 1;
    if (nt = 0, Ue = Ue === "" ? "." : Ue + ":", Ge(b)) for (var ut = 0; ut < b.length; ut++) {
      it = b[ut];
      var ot = Ue + ke(it, ut);
      nt += Zt(it, B, Be, ot, tt);
    }
    else if (ot = Ce(b), typeof ot == "function") for (b = ot.call(b), ut = 0; !(it = b.next()).done; ) it = it.value, ot = Ue + ke(it, ut++), nt += Zt(it, B, Be, ot, tt);
    else if (it === "object") throw B = String(b), Error("Objects are not valid as a React child (found: " + (B === "[object Object]" ? "object with keys {" + Object.keys(b).join(", ") + "}" : B) + "). If you meant to render a collection of children, use an array instead.");
    return nt;
  }
  function jt(b, B, Be) {
    if (b == null) return b;
    var Ue = [], tt = 0;
    return Zt(b, Ue, "", "", function(it) {
      return B.call(Be, it, tt++);
    }), Ue;
  }
  function Dt(b) {
    if (b._status === -1) {
      var B = b._result;
      B = B(), B.then(function(Be) {
        (b._status === 0 || b._status === -1) && (b._status = 1, b._result = Be);
      }, function(Be) {
        (b._status === 0 || b._status === -1) && (b._status = 2, b._result = Be);
      }), b._status === -1 && (b._status = 0, b._result = B);
    }
    if (b._status === 1) return b._result.default;
    throw b._result;
  }
  var ge = { current: null }, K = { transition: null }, Te = { ReactCurrentDispatcher: ge, ReactCurrentBatchConfig: K, ReactCurrentOwner: $e };
  function te() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return st.Children = { map: jt, forEach: function(b, B, Be) {
    jt(b, function() {
      B.apply(this, arguments);
    }, Be);
  }, count: function(b) {
    var B = 0;
    return jt(b, function() {
      B++;
    }), B;
  }, toArray: function(b) {
    return jt(b, function(B) {
      return B;
    }) || [];
  }, only: function(b) {
    if (!_t(b)) throw Error("React.Children.only expected to receive a single React element child.");
    return b;
  } }, st.Component = Ke, st.Fragment = _, st.Profiler = Qe, st.PureComponent = Bt, st.StrictMode = ct, st.Suspense = ye, st.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Te, st.act = te, st.cloneElement = function(b, B, Be) {
    if (b == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + b + ".");
    var Ue = je({}, b.props), tt = b.key, it = b.ref, nt = b._owner;
    if (B != null) {
      if (B.ref !== void 0 && (it = B.ref, nt = $e.current), B.key !== void 0 && (tt = "" + B.key), b.type && b.type.defaultProps) var ut = b.type.defaultProps;
      for (ot in B) Re.call(B, ot) && !ze.hasOwnProperty(ot) && (Ue[ot] = B[ot] === void 0 && ut !== void 0 ? ut[ot] : B[ot]);
    }
    var ot = arguments.length - 2;
    if (ot === 1) Ue.children = Be;
    else if (1 < ot) {
      ut = Array(ot);
      for (var Gt = 0; Gt < ot; Gt++) ut[Gt] = arguments[Gt + 2];
      Ue.children = ut;
    }
    return { $$typeof: A, type: b.type, key: tt, ref: it, props: Ue, _owner: nt };
  }, st.createContext = function(b) {
    return b = { $$typeof: S, _currentValue: b, _currentValue2: b, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, b.Provider = { $$typeof: We, _context: b }, b.Consumer = b;
  }, st.createElement = Pt, st.createFactory = function(b) {
    var B = Pt.bind(null, b);
    return B.type = b, B;
  }, st.createRef = function() {
    return { current: null };
  }, st.forwardRef = function(b) {
    return { $$typeof: gt, render: b };
  }, st.isValidElement = _t, st.lazy = function(b) {
    return { $$typeof: Nt, _payload: { _status: -1, _result: b }, _init: Dt };
  }, st.memo = function(b, B) {
    return { $$typeof: fe, type: b, compare: B === void 0 ? null : B };
  }, st.startTransition = function(b) {
    var B = K.transition;
    K.transition = {};
    try {
      b();
    } finally {
      K.transition = B;
    }
  }, st.unstable_act = te, st.useCallback = function(b, B) {
    return ge.current.useCallback(b, B);
  }, st.useContext = function(b) {
    return ge.current.useContext(b);
  }, st.useDebugValue = function() {
  }, st.useDeferredValue = function(b) {
    return ge.current.useDeferredValue(b);
  }, st.useEffect = function(b, B) {
    return ge.current.useEffect(b, B);
  }, st.useId = function() {
    return ge.current.useId();
  }, st.useImperativeHandle = function(b, B, Be) {
    return ge.current.useImperativeHandle(b, B, Be);
  }, st.useInsertionEffect = function(b, B) {
    return ge.current.useInsertionEffect(b, B);
  }, st.useLayoutEffect = function(b, B) {
    return ge.current.useLayoutEffect(b, B);
  }, st.useMemo = function(b, B) {
    return ge.current.useMemo(b, B);
  }, st.useReducer = function(b, B, Be) {
    return ge.current.useReducer(b, B, Be);
  }, st.useRef = function(b) {
    return ge.current.useRef(b);
  }, st.useState = function(b) {
    return ge.current.useState(b);
  }, st.useSyncExternalStore = function(b, B, Be) {
    return ge.current.useSyncExternalStore(b, B, Be);
  }, st.useTransition = function() {
    return ge.current.useTransition();
  }, st.version = "18.3.1", st;
}
var Jp = { exports: {} };
/**
 * @license React
 * react.development.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
Jp.exports;
var XR;
function G_() {
  return XR || (XR = 1, function(A, P) {
    process.env.NODE_ENV !== "production" && function() {
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(new Error());
      var _ = "18.3.1", ct = Symbol.for("react.element"), Qe = Symbol.for("react.portal"), We = Symbol.for("react.fragment"), S = Symbol.for("react.strict_mode"), gt = Symbol.for("react.profiler"), ye = Symbol.for("react.provider"), fe = Symbol.for("react.context"), Nt = Symbol.for("react.forward_ref"), ae = Symbol.for("react.suspense"), Ce = Symbol.for("react.suspense_list"), oe = Symbol.for("react.memo"), je = Symbol.for("react.lazy"), at = Symbol.for("react.offscreen"), Ke = Symbol.iterator, on = "@@iterator";
      function Bt(h) {
        if (h === null || typeof h != "object")
          return null;
        var C = Ke && h[Ke] || h[on];
        return typeof C == "function" ? C : null;
      }
      var Ve = {
        /**
         * @internal
         * @type {ReactComponent}
         */
        current: null
      }, Ge = {
        transition: null
      }, Re = {
        current: null,
        // Used to reproduce behavior of `batchedUpdates` in legacy mode.
        isBatchingLegacy: !1,
        didScheduleLegacyUpdate: !1
      }, $e = {
        /**
         * @internal
         * @type {ReactComponent}
         */
        current: null
      }, ze = {}, Pt = null;
      function be(h) {
        Pt = h;
      }
      ze.setExtraStackFrame = function(h) {
        Pt = h;
      }, ze.getCurrentStack = null, ze.getStackAddendum = function() {
        var h = "";
        Pt && (h += Pt);
        var C = ze.getCurrentStack;
        return C && (h += C() || ""), h;
      };
      var _t = !1, Ht = !1, Ze = !1, ke = !1, Zt = !1, jt = {
        ReactCurrentDispatcher: Ve,
        ReactCurrentBatchConfig: Ge,
        ReactCurrentOwner: $e
      };
      jt.ReactDebugCurrentFrame = ze, jt.ReactCurrentActQueue = Re;
      function Dt(h) {
        {
          for (var C = arguments.length, M = new Array(C > 1 ? C - 1 : 0), F = 1; F < C; F++)
            M[F - 1] = arguments[F];
          K("warn", h, M);
        }
      }
      function ge(h) {
        {
          for (var C = arguments.length, M = new Array(C > 1 ? C - 1 : 0), F = 1; F < C; F++)
            M[F - 1] = arguments[F];
          K("error", h, M);
        }
      }
      function K(h, C, M) {
        {
          var F = jt.ReactDebugCurrentFrame, q = F.getStackAddendum();
          q !== "" && (C += "%s", M = M.concat([q]));
          var _e = M.map(function(ee) {
            return String(ee);
          });
          _e.unshift("Warning: " + C), Function.prototype.apply.call(console[h], console, _e);
        }
      }
      var Te = {};
      function te(h, C) {
        {
          var M = h.constructor, F = M && (M.displayName || M.name) || "ReactClass", q = F + "." + C;
          if (Te[q])
            return;
          ge("Can't call %s on a component that is not yet mounted. This is a no-op, but it might indicate a bug in your application. Instead, assign to `this.state` directly or define a `state = {};` class property with the desired state in the %s component.", C, F), Te[q] = !0;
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
        enqueueForceUpdate: function(h, C, M) {
          te(h, "forceUpdate");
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
        enqueueReplaceState: function(h, C, M, F) {
          te(h, "replaceState");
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
        enqueueSetState: function(h, C, M, F) {
          te(h, "setState");
        }
      }, B = Object.assign, Be = {};
      Object.freeze(Be);
      function Ue(h, C, M) {
        this.props = h, this.context = C, this.refs = Be, this.updater = M || b;
      }
      Ue.prototype.isReactComponent = {}, Ue.prototype.setState = function(h, C) {
        if (typeof h != "object" && typeof h != "function" && h != null)
          throw new Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
        this.updater.enqueueSetState(this, h, C, "setState");
      }, Ue.prototype.forceUpdate = function(h) {
        this.updater.enqueueForceUpdate(this, h, "forceUpdate");
      };
      {
        var tt = {
          isMounted: ["isMounted", "Instead, make sure to clean up subscriptions and pending requests in componentWillUnmount to prevent memory leaks."],
          replaceState: ["replaceState", "Refactor your code to use setState instead (see https://github.com/facebook/react/issues/3236)."]
        }, it = function(h, C) {
          Object.defineProperty(Ue.prototype, h, {
            get: function() {
              Dt("%s(...) is deprecated in plain JavaScript React classes. %s", C[0], C[1]);
            }
          });
        };
        for (var nt in tt)
          tt.hasOwnProperty(nt) && it(nt, tt[nt]);
      }
      function ut() {
      }
      ut.prototype = Ue.prototype;
      function ot(h, C, M) {
        this.props = h, this.context = C, this.refs = Be, this.updater = M || b;
      }
      var Gt = ot.prototype = new ut();
      Gt.constructor = ot, B(Gt, Ue.prototype), Gt.isPureReactComponent = !0;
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
      function ur(h) {
        {
          var C = typeof Symbol == "function" && Symbol.toStringTag, M = C && h[Symbol.toStringTag] || h.constructor.name || "Object";
          return M;
        }
      }
      function xr(h) {
        try {
          return Ir(h), !1;
        } catch {
          return !0;
        }
      }
      function Ir(h) {
        return "" + h;
      }
      function Na(h) {
        if (xr(h))
          return ge("The provided key is an unsupported type %s. This value must be coerced to a string before before using it here.", ur(h)), Ir(h);
      }
      function jl(h, C, M) {
        var F = h.displayName;
        if (F)
          return F;
        var q = C.displayName || C.name || "";
        return q !== "" ? M + "(" + q + ")" : M;
      }
      function Xi(h) {
        return h.displayName || "Context";
      }
      function tr(h) {
        if (h == null)
          return null;
        if (typeof h.tag == "number" && ge("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), typeof h == "function")
          return h.displayName || h.name || null;
        if (typeof h == "string")
          return h;
        switch (h) {
          case We:
            return "Fragment";
          case Qe:
            return "Portal";
          case gt:
            return "Profiler";
          case S:
            return "StrictMode";
          case ae:
            return "Suspense";
          case Ce:
            return "SuspenseList";
        }
        if (typeof h == "object")
          switch (h.$$typeof) {
            case fe:
              var C = h;
              return Xi(C) + ".Consumer";
            case ye:
              var M = h;
              return Xi(M._context) + ".Provider";
            case Nt:
              return jl(h, h.render, "ForwardRef");
            case oe:
              var F = h.displayName || null;
              return F !== null ? F : tr(h.type) || "Memo";
            case je: {
              var q = h, _e = q._payload, ee = q._init;
              try {
                return tr(ee(_e));
              } catch {
                return null;
              }
            }
          }
        return null;
      }
      var Dn = Object.prototype.hasOwnProperty, or = {
        key: !0,
        ref: !0,
        __self: !0,
        __source: !0
      }, br, mi, Bn;
      Bn = {};
      function Qr(h) {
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
      function yi(h, C) {
        var M = function() {
          br || (br = !0, ge("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", C));
        };
        M.isReactWarning = !0, Object.defineProperty(h, "key", {
          get: M,
          configurable: !0
        });
      }
      function Vl(h, C) {
        var M = function() {
          mi || (mi = !0, ge("%s: `ref` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", C));
        };
        M.isReactWarning = !0, Object.defineProperty(h, "ref", {
          get: M,
          configurable: !0
        });
      }
      function Z(h) {
        if (typeof h.ref == "string" && $e.current && h.__self && $e.current.stateNode !== h.__self) {
          var C = tr($e.current.type);
          Bn[C] || (ge('Component "%s" contains the string ref "%s". Support for string refs will be removed in a future major release. This case cannot be automatically converted to an arrow function. We ask you to manually fix this case by using useRef() or createRef() instead. Learn more about using refs safely here: https://reactjs.org/link/strict-mode-string-ref', C, h.ref), Bn[C] = !0);
        }
      }
      var Ee = function(h, C, M, F, q, _e, ee) {
        var Ne = {
          // This tag allows us to uniquely identify this as a React Element
          $$typeof: ct,
          // Built-in properties that belong on the element
          type: h,
          key: C,
          ref: M,
          props: ee,
          // Record the component responsible for creating this element.
          _owner: _e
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
          value: F
        }), Object.defineProperty(Ne, "_source", {
          configurable: !1,
          enumerable: !1,
          writable: !1,
          value: q
        }), Object.freeze && (Object.freeze(Ne.props), Object.freeze(Ne)), Ne;
      };
      function Je(h, C, M) {
        var F, q = {}, _e = null, ee = null, Ne = null, et = null;
        if (C != null) {
          Qr(C) && (ee = C.ref, Z(C)), Ia(C) && (Na(C.key), _e = "" + C.key), Ne = C.__self === void 0 ? null : C.__self, et = C.__source === void 0 ? null : C.__source;
          for (F in C)
            Dn.call(C, F) && !or.hasOwnProperty(F) && (q[F] = C[F]);
        }
        var mt = arguments.length - 2;
        if (mt === 1)
          q.children = M;
        else if (mt > 1) {
          for (var $t = Array(mt), Mt = 0; Mt < mt; Mt++)
            $t[Mt] = arguments[Mt + 2];
          Object.freeze && Object.freeze($t), q.children = $t;
        }
        if (h && h.defaultProps) {
          var qe = h.defaultProps;
          for (F in qe)
            q[F] === void 0 && (q[F] = qe[F]);
        }
        if (_e || ee) {
          var zt = typeof h == "function" ? h.displayName || h.name || "Unknown" : h;
          _e && yi(q, zt), ee && Vl(q, zt);
        }
        return Ee(h, _e, ee, Ne, et, $e.current, q);
      }
      function kt(h, C) {
        var M = Ee(h.type, C, h.ref, h._self, h._source, h._owner, h.props);
        return M;
      }
      function qt(h, C, M) {
        if (h == null)
          throw new Error("React.cloneElement(...): The argument must be a React element, but you passed " + h + ".");
        var F, q = B({}, h.props), _e = h.key, ee = h.ref, Ne = h._self, et = h._source, mt = h._owner;
        if (C != null) {
          Qr(C) && (ee = C.ref, mt = $e.current), Ia(C) && (Na(C.key), _e = "" + C.key);
          var $t;
          h.type && h.type.defaultProps && ($t = h.type.defaultProps);
          for (F in C)
            Dn.call(C, F) && !or.hasOwnProperty(F) && (C[F] === void 0 && $t !== void 0 ? q[F] = $t[F] : q[F] = C[F]);
        }
        var Mt = arguments.length - 2;
        if (Mt === 1)
          q.children = M;
        else if (Mt > 1) {
          for (var qe = Array(Mt), zt = 0; zt < Mt; zt++)
            qe[zt] = arguments[zt + 2];
          q.children = qe;
        }
        return Ee(h.type, _e, ee, Ne, et, mt, q);
      }
      function sn(h) {
        return typeof h == "object" && h !== null && h.$$typeof === ct;
      }
      var Jt = ".", nr = ":";
      function ln(h) {
        var C = /[=:]/g, M = {
          "=": "=0",
          ":": "=2"
        }, F = h.replace(C, function(q) {
          return M[q];
        });
        return "$" + F;
      }
      var It = !1, cn = /\/+/g;
      function gi(h) {
        return h.replace(cn, "$&/");
      }
      function sa(h, C) {
        return typeof h == "object" && h !== null && h.key != null ? (Na(h.key), ln("" + h.key)) : C.toString(36);
      }
      function Si(h, C, M, F, q) {
        var _e = typeof h;
        (_e === "undefined" || _e === "boolean") && (h = null);
        var ee = !1;
        if (h === null)
          ee = !0;
        else
          switch (_e) {
            case "string":
            case "number":
              ee = !0;
              break;
            case "object":
              switch (h.$$typeof) {
                case ct:
                case Qe:
                  ee = !0;
              }
          }
        if (ee) {
          var Ne = h, et = q(Ne), mt = F === "" ? Jt + sa(Ne, 0) : F;
          if (_n(et)) {
            var $t = "";
            mt != null && ($t = gi(mt) + "/"), Si(et, C, $t, "", function(Kf) {
              return Kf;
            });
          } else et != null && (sn(et) && (et.key && (!Ne || Ne.key !== et.key) && Na(et.key), et = kt(
            et,
            // Keep both the (mapped) and old keys if they differ, just as
            // traverseAllChildren used to do for objects as children
            M + // $FlowFixMe Flow incorrectly thinks React.Portal doesn't have a key
            (et.key && (!Ne || Ne.key !== et.key) ? (
              // $FlowFixMe Flow incorrectly thinks existing element's key can be a number
              // eslint-disable-next-line react-internal/safe-string-coercion
              gi("" + et.key) + "/"
            ) : "") + mt
          )), C.push(et));
          return 1;
        }
        var Mt, qe, zt = 0, en = F === "" ? Jt : F + nr;
        if (_n(h))
          for (var ol = 0; ol < h.length; ol++)
            Mt = h[ol], qe = en + sa(Mt, ol), zt += Si(Mt, C, M, qe, q);
        else {
          var Po = Bt(h);
          if (typeof Po == "function") {
            var xi = h;
            Po === xi.entries && (It || Dt("Using Maps as children is not supported. Use an array of keyed ReactElements instead."), It = !0);
            for (var $o = Po.call(xi), Wl, Xf = 0; !(Wl = $o.next()).done; )
              Mt = Wl.value, qe = en + sa(Mt, Xf++), zt += Si(Mt, C, M, qe, q);
          } else if (_e === "object") {
            var uc = String(h);
            throw new Error("Objects are not valid as a React child (found: " + (uc === "[object Object]" ? "object with keys {" + Object.keys(h).join(", ") + "}" : uc) + "). If you meant to render a collection of children, use an array instead.");
          }
        }
        return zt;
      }
      function Bl(h, C, M) {
        if (h == null)
          return h;
        var F = [], q = 0;
        return Si(h, F, "", "", function(_e) {
          return C.call(M, _e, q++);
        }), F;
      }
      function Js(h) {
        var C = 0;
        return Bl(h, function() {
          C++;
        }), C;
      }
      function Lo(h, C, M) {
        Bl(h, function() {
          C.apply(this, arguments);
        }, M);
      }
      function Mo(h) {
        return Bl(h, function(C) {
          return C;
        }) || [];
      }
      function zo(h) {
        if (!sn(h))
          throw new Error("React.Children.only expected to receive a single React element child.");
        return h;
      }
      function Uo(h) {
        var C = {
          $$typeof: fe,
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
        var M = !1, F = !1, q = !1;
        {
          var _e = {
            $$typeof: fe,
            _context: C
          };
          Object.defineProperties(_e, {
            Provider: {
              get: function() {
                return F || (F = !0, ge("Rendering <Context.Consumer.Provider> is not supported and will be removed in a future major release. Did you mean to render <Context.Provider> instead?")), C.Provider;
              },
              set: function(ee) {
                C.Provider = ee;
              }
            },
            _currentValue: {
              get: function() {
                return C._currentValue;
              },
              set: function(ee) {
                C._currentValue = ee;
              }
            },
            _currentValue2: {
              get: function() {
                return C._currentValue2;
              },
              set: function(ee) {
                C._currentValue2 = ee;
              }
            },
            _threadCount: {
              get: function() {
                return C._threadCount;
              },
              set: function(ee) {
                C._threadCount = ee;
              }
            },
            Consumer: {
              get: function() {
                return M || (M = !0, ge("Rendering <Context.Consumer.Consumer> is not supported and will be removed in a future major release. Did you mean to render <Context.Consumer> instead?")), C.Consumer;
              }
            },
            displayName: {
              get: function() {
                return C.displayName;
              },
              set: function(ee) {
                q || (Dt("Setting `displayName` on Context.Consumer has no effect. You should set it directly on the context with Context.displayName = '%s'.", ee), q = !0);
              }
            }
          }), C.Consumer = _e;
        }
        return C._currentRenderer = null, C._currentRenderer2 = null, C;
      }
      var Wr = -1, ca = 0, _r = 1, Ki = 2;
      function Ei(h) {
        if (h._status === Wr) {
          var C = h._result, M = C();
          if (M.then(function(_e) {
            if (h._status === ca || h._status === Wr) {
              var ee = h;
              ee._status = _r, ee._result = _e;
            }
          }, function(_e) {
            if (h._status === ca || h._status === Wr) {
              var ee = h;
              ee._status = Ki, ee._result = _e;
            }
          }), h._status === Wr) {
            var F = h;
            F._status = ca, F._result = M;
          }
        }
        if (h._status === _r) {
          var q = h._result;
          return q === void 0 && ge(`lazy: Expected the result of a dynamic import() call. Instead received: %s

Your code should look like: 
  const MyComponent = lazy(() => import('./MyComponent'))

Did you accidentally put curly braces around the import?`, q), "default" in q || ge(`lazy: Expected the result of a dynamic import() call. Instead received: %s

Your code should look like: 
  const MyComponent = lazy(() => import('./MyComponent'))`, q), q.default;
        } else
          throw h._result;
      }
      function Zi(h) {
        var C = {
          // We use these fields to store the result.
          _status: Wr,
          _result: h
        }, M = {
          $$typeof: je,
          _payload: C,
          _init: Ei
        };
        {
          var F, q;
          Object.defineProperties(M, {
            defaultProps: {
              configurable: !0,
              get: function() {
                return F;
              },
              set: function(_e) {
                ge("React.lazy(...): It is not supported to assign `defaultProps` to a lazy component import. Either specify them where the component is defined, or create a wrapping component around it."), F = _e, Object.defineProperty(M, "defaultProps", {
                  enumerable: !0
                });
              }
            },
            propTypes: {
              configurable: !0,
              get: function() {
                return q;
              },
              set: function(_e) {
                ge("React.lazy(...): It is not supported to assign `propTypes` to a lazy component import. Either specify them where the component is defined, or create a wrapping component around it."), q = _e, Object.defineProperty(M, "propTypes", {
                  enumerable: !0
                });
              }
            }
          });
        }
        return M;
      }
      function Ji(h) {
        h != null && h.$$typeof === oe ? ge("forwardRef requires a render function but received a `memo` component. Instead of forwardRef(memo(...)), use memo(forwardRef(...)).") : typeof h != "function" ? ge("forwardRef requires a render function but was given %s.", h === null ? "null" : typeof h) : h.length !== 0 && h.length !== 2 && ge("forwardRef render functions accept exactly two parameters: props and ref. %s", h.length === 1 ? "Did you forget to use the ref parameter?" : "Any additional parameter will be undefined."), h != null && (h.defaultProps != null || h.propTypes != null) && ge("forwardRef render functions do not support propTypes or defaultProps. Did you accidentally pass a React component?");
        var C = {
          $$typeof: Nt,
          render: h
        };
        {
          var M;
          Object.defineProperty(C, "displayName", {
            enumerable: !1,
            configurable: !0,
            get: function() {
              return M;
            },
            set: function(F) {
              M = F, !h.name && !h.displayName && (h.displayName = F);
            }
          });
        }
        return C;
      }
      var el;
      el = Symbol.for("react.module.reference");
      function Ci(h) {
        return !!(typeof h == "string" || typeof h == "function" || h === We || h === gt || Zt || h === S || h === ae || h === Ce || ke || h === at || _t || Ht || Ze || typeof h == "object" && h !== null && (h.$$typeof === je || h.$$typeof === oe || h.$$typeof === ye || h.$$typeof === fe || h.$$typeof === Nt || // This needs to include all possible module reference object
        // types supported by any Flight configuration anywhere since
        // we don't know which Flight build this will end up being used
        // with.
        h.$$typeof === el || h.getModuleId !== void 0));
      }
      function Mu(h, C) {
        Ci(h) || ge("memo: The first argument must be a component. Instead received: %s", h === null ? "null" : typeof h);
        var M = {
          $$typeof: oe,
          type: h,
          compare: C === void 0 ? null : C
        };
        {
          var F;
          Object.defineProperty(M, "displayName", {
            enumerable: !1,
            configurable: !0,
            get: function() {
              return F;
            },
            set: function(q) {
              F = q, !h.name && !h.displayName && (h.displayName = q);
            }
          });
        }
        return M;
      }
      function yn() {
        var h = Ve.current;
        return h === null && ge(`Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:
1. You might have mismatching versions of React and the renderer (such as React DOM)
2. You might be breaking the Rules of Hooks
3. You might have more than one copy of React in the same app
See https://reactjs.org/link/invalid-hook-call for tips about how to debug and fix this problem.`), h;
      }
      function Gr(h) {
        var C = yn();
        if (h._context !== void 0) {
          var M = h._context;
          M.Consumer === h ? ge("Calling useContext(Context.Consumer) is not supported, may cause bugs, and will be removed in a future major release. Did you mean to call useContext(Context) instead?") : M.Provider === h && ge("Calling useContext(Context.Provider) is not supported. Did you mean to call useContext(Context) instead?");
        }
        return C.useContext(h);
      }
      function Un(h) {
        var C = yn();
        return C.useState(h);
      }
      function ec(h, C, M) {
        var F = yn();
        return F.useReducer(h, C, M);
      }
      function Qf(h) {
        var C = yn();
        return C.useRef(h);
      }
      function Ao(h, C) {
        var M = yn();
        return M.useEffect(h, C);
      }
      function tc(h, C) {
        var M = yn();
        return M.useInsertionEffect(h, C);
      }
      function nc(h, C) {
        var M = yn();
        return M.useLayoutEffect(h, C);
      }
      function rc(h, C) {
        var M = yn();
        return M.useCallback(h, C);
      }
      function ac(h, C) {
        var M = yn();
        return M.useMemo(h, C);
      }
      function Wf(h, C, M) {
        var F = yn();
        return F.useImperativeHandle(h, C, M);
      }
      function Ot(h, C) {
        {
          var M = yn();
          return M.useDebugValue(h, C);
        }
      }
      function rt() {
        var h = yn();
        return h.useTransition();
      }
      function Ri(h) {
        var C = yn();
        return C.useDeferredValue(h);
      }
      function Fo() {
        var h = yn();
        return h.useId();
      }
      function Pl(h, C, M) {
        var F = yn();
        return F.useSyncExternalStore(h, C, M);
      }
      var tl = 0, zu, nl, Dr, Ho, sr, ic, lc;
      function Uu() {
      }
      Uu.__reactDisabledLog = !0;
      function rl() {
        {
          if (tl === 0) {
            zu = console.log, nl = console.info, Dr = console.warn, Ho = console.error, sr = console.group, ic = console.groupCollapsed, lc = console.groupEnd;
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
          tl++;
        }
      }
      function qr() {
        {
          if (tl--, tl === 0) {
            var h = {
              configurable: !0,
              enumerable: !0,
              writable: !0
            };
            Object.defineProperties(console, {
              log: B({}, h, {
                value: zu
              }),
              info: B({}, h, {
                value: nl
              }),
              warn: B({}, h, {
                value: Dr
              }),
              error: B({}, h, {
                value: Ho
              }),
              group: B({}, h, {
                value: sr
              }),
              groupCollapsed: B({}, h, {
                value: ic
              }),
              groupEnd: B({}, h, {
                value: lc
              })
            });
          }
          tl < 0 && ge("disabledDepth fell below zero. This is a bug in React. Please file an issue.");
        }
      }
      var La = jt.ReactCurrentDispatcher, Ma;
      function Au(h, C, M) {
        {
          if (Ma === void 0)
            try {
              throw Error();
            } catch (q) {
              var F = q.stack.trim().match(/\n( *(at )?)/);
              Ma = F && F[1] || "";
            }
          return `
` + Ma + h;
        }
      }
      var $l = !1, al;
      {
        var Fu = typeof WeakMap == "function" ? WeakMap : Map;
        al = new Fu();
      }
      function Hu(h, C) {
        if (!h || $l)
          return "";
        {
          var M = al.get(h);
          if (M !== void 0)
            return M;
        }
        var F;
        $l = !0;
        var q = Error.prepareStackTrace;
        Error.prepareStackTrace = void 0;
        var _e;
        _e = La.current, La.current = null, rl();
        try {
          if (C) {
            var ee = function() {
              throw Error();
            };
            if (Object.defineProperty(ee.prototype, "props", {
              set: function() {
                throw Error();
              }
            }), typeof Reflect == "object" && Reflect.construct) {
              try {
                Reflect.construct(ee, []);
              } catch (en) {
                F = en;
              }
              Reflect.construct(h, [], ee);
            } else {
              try {
                ee.call();
              } catch (en) {
                F = en;
              }
              h.call(ee.prototype);
            }
          } else {
            try {
              throw Error();
            } catch (en) {
              F = en;
            }
            h();
          }
        } catch (en) {
          if (en && F && typeof en.stack == "string") {
            for (var Ne = en.stack.split(`
`), et = F.stack.split(`
`), mt = Ne.length - 1, $t = et.length - 1; mt >= 1 && $t >= 0 && Ne[mt] !== et[$t]; )
              $t--;
            for (; mt >= 1 && $t >= 0; mt--, $t--)
              if (Ne[mt] !== et[$t]) {
                if (mt !== 1 || $t !== 1)
                  do
                    if (mt--, $t--, $t < 0 || Ne[mt] !== et[$t]) {
                      var Mt = `
` + Ne[mt].replace(" at new ", " at ");
                      return h.displayName && Mt.includes("<anonymous>") && (Mt = Mt.replace("<anonymous>", h.displayName)), typeof h == "function" && al.set(h, Mt), Mt;
                    }
                  while (mt >= 1 && $t >= 0);
                break;
              }
          }
        } finally {
          $l = !1, La.current = _e, qr(), Error.prepareStackTrace = q;
        }
        var qe = h ? h.displayName || h.name : "", zt = qe ? Au(qe) : "";
        return typeof h == "function" && al.set(h, zt), zt;
      }
      function Ti(h, C, M) {
        return Hu(h, !1);
      }
      function Gf(h) {
        var C = h.prototype;
        return !!(C && C.isReactComponent);
      }
      function wi(h, C, M) {
        if (h == null)
          return "";
        if (typeof h == "function")
          return Hu(h, Gf(h));
        if (typeof h == "string")
          return Au(h);
        switch (h) {
          case ae:
            return Au("Suspense");
          case Ce:
            return Au("SuspenseList");
        }
        if (typeof h == "object")
          switch (h.$$typeof) {
            case Nt:
              return Ti(h.render);
            case oe:
              return wi(h.type, C, M);
            case je: {
              var F = h, q = F._payload, _e = F._init;
              try {
                return wi(_e(q), C, M);
              } catch {
              }
            }
          }
        return "";
      }
      var St = {}, ju = jt.ReactDebugCurrentFrame;
      function ht(h) {
        if (h) {
          var C = h._owner, M = wi(h.type, h._source, C ? C.type : null);
          ju.setExtraStackFrame(M);
        } else
          ju.setExtraStackFrame(null);
      }
      function jo(h, C, M, F, q) {
        {
          var _e = Function.call.bind(Dn);
          for (var ee in h)
            if (_e(h, ee)) {
              var Ne = void 0;
              try {
                if (typeof h[ee] != "function") {
                  var et = Error((F || "React class") + ": " + M + " type `" + ee + "` is invalid; it must be a function, usually from the `prop-types` package, but received `" + typeof h[ee] + "`.This often happens because of typos such as `PropTypes.function` instead of `PropTypes.func`.");
                  throw et.name = "Invariant Violation", et;
                }
                Ne = h[ee](C, ee, F, M, null, "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED");
              } catch (mt) {
                Ne = mt;
              }
              Ne && !(Ne instanceof Error) && (ht(q), ge("%s: type specification of %s `%s` is invalid; the type checker function must return `null` or an `Error` but returned a %s. You may have forgotten to pass an argument to the type checker creator (arrayOf, instanceOf, objectOf, oneOf, oneOfType, and shape all require an argument).", F || "React class", M, ee, typeof Ne), ht(null)), Ne instanceof Error && !(Ne.message in St) && (St[Ne.message] = !0, ht(q), ge("Failed %s type: %s", M, Ne.message), ht(null));
            }
        }
      }
      function Qa(h) {
        if (h) {
          var C = h._owner, M = wi(h.type, h._source, C ? C.type : null);
          be(M);
        } else
          be(null);
      }
      var He;
      He = !1;
      function Vu() {
        if ($e.current) {
          var h = tr($e.current.type);
          if (h)
            return `

Check the render method of \`` + h + "`.";
        }
        return "";
      }
      function Pn(h) {
        if (h !== void 0) {
          var C = h.fileName.replace(/^.*[\\\/]/, ""), M = h.lineNumber;
          return `

Check your code at ` + C + ":" + M + ".";
        }
        return "";
      }
      function Wa(h) {
        return h != null ? Pn(h.__source) : "";
      }
      var cr = {};
      function Ga(h) {
        var C = Vu();
        if (!C) {
          var M = typeof h == "string" ? h : h.displayName || h.name;
          M && (C = `

Check the top-level render call using <` + M + ">.");
        }
        return C;
      }
      function Qt(h, C) {
        if (!(!h._store || h._store.validated || h.key != null)) {
          h._store.validated = !0;
          var M = Ga(C);
          if (!cr[M]) {
            cr[M] = !0;
            var F = "";
            h && h._owner && h._owner !== $e.current && (F = " It was passed a child from " + tr(h._owner.type) + "."), Qa(h), ge('Each child in a list should have a unique "key" prop.%s%s See https://reactjs.org/link/warning-keys for more information.', M, F), Qa(null);
          }
        }
      }
      function Lt(h, C) {
        if (typeof h == "object") {
          if (_n(h))
            for (var M = 0; M < h.length; M++) {
              var F = h[M];
              sn(F) && Qt(F, C);
            }
          else if (sn(h))
            h._store && (h._store.validated = !0);
          else if (h) {
            var q = Bt(h);
            if (typeof q == "function" && q !== h.entries)
              for (var _e = q.call(h), ee; !(ee = _e.next()).done; )
                sn(ee.value) && Qt(ee.value, C);
          }
        }
      }
      function il(h) {
        {
          var C = h.type;
          if (C == null || typeof C == "string")
            return;
          var M;
          if (typeof C == "function")
            M = C.propTypes;
          else if (typeof C == "object" && (C.$$typeof === Nt || // Note: Memo only checks outer props here.
          // Inner props are checked in the reconciler.
          C.$$typeof === oe))
            M = C.propTypes;
          else
            return;
          if (M) {
            var F = tr(C);
            jo(M, h.props, "prop", F, h);
          } else if (C.PropTypes !== void 0 && !He) {
            He = !0;
            var q = tr(C);
            ge("Component %s declared `PropTypes` instead of `propTypes`. Did you misspell the property assignment?", q || "Unknown");
          }
          typeof C.getDefaultProps == "function" && !C.getDefaultProps.isReactClassApproved && ge("getDefaultProps is only used on classic React.createClass definitions. Use a static property named `defaultProps` instead.");
        }
      }
      function kn(h) {
        {
          for (var C = Object.keys(h.props), M = 0; M < C.length; M++) {
            var F = C[M];
            if (F !== "children" && F !== "key") {
              Qa(h), ge("Invalid prop `%s` supplied to `React.Fragment`. React.Fragment can only have `key` and `children` props.", F), Qa(null);
              break;
            }
          }
          h.ref !== null && (Qa(h), ge("Invalid attribute `ref` supplied to `React.Fragment`."), Qa(null));
        }
      }
      function fr(h, C, M) {
        var F = Ci(h);
        if (!F) {
          var q = "";
          (h === void 0 || typeof h == "object" && h !== null && Object.keys(h).length === 0) && (q += " You likely forgot to export your component from the file it's defined in, or you might have mixed up default and named imports.");
          var _e = Wa(C);
          _e ? q += _e : q += Vu();
          var ee;
          h === null ? ee = "null" : _n(h) ? ee = "array" : h !== void 0 && h.$$typeof === ct ? (ee = "<" + (tr(h.type) || "Unknown") + " />", q = " Did you accidentally export a JSX literal instead of a component?") : ee = typeof h, ge("React.createElement: type is invalid -- expected a string (for built-in components) or a class/function (for composite components) but got: %s.%s", ee, q);
        }
        var Ne = Je.apply(this, arguments);
        if (Ne == null)
          return Ne;
        if (F)
          for (var et = 2; et < arguments.length; et++)
            Lt(arguments[et], h);
        return h === We ? kn(Ne) : il(Ne), Ne;
      }
      var fa = !1;
      function Yl(h) {
        var C = fr.bind(null, h);
        return C.type = h, fa || (fa = !0, Dt("React.createFactory() is deprecated and will be removed in a future major release. Consider using JSX or use React.createElement() directly instead.")), Object.defineProperty(C, "type", {
          enumerable: !1,
          get: function() {
            return Dt("Factory.type is deprecated. Access the class directly before passing it to createFactory."), Object.defineProperty(this, "type", {
              value: h
            }), h;
          }
        }), C;
      }
      function Vo(h, C, M) {
        for (var F = qt.apply(this, arguments), q = 2; q < arguments.length; q++)
          Lt(arguments[q], F.type);
        return il(F), F;
      }
      function Bo(h, C) {
        var M = Ge.transition;
        Ge.transition = {};
        var F = Ge.transition;
        Ge.transition._updatedFibers = /* @__PURE__ */ new Set();
        try {
          h();
        } finally {
          if (Ge.transition = M, M === null && F._updatedFibers) {
            var q = F._updatedFibers.size;
            q > 10 && Dt("Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table."), F._updatedFibers.clear();
          }
        }
      }
      var ll = !1, Il = null;
      function qf(h) {
        if (Il === null)
          try {
            var C = ("require" + Math.random()).slice(0, 7), M = A && A[C];
            Il = M.call(A, "timers").setImmediate;
          } catch {
            Il = function(q) {
              ll === !1 && (ll = !0, typeof MessageChannel > "u" && ge("This browser does not have a MessageChannel implementation, so enqueuing tasks via await act(async () => ...) will fail. Please file an issue at https://github.com/facebook/react/issues if you encounter this warning."));
              var _e = new MessageChannel();
              _e.port1.onmessage = q, _e.port2.postMessage(void 0);
            };
          }
        return Il(h);
      }
      var da = 0, za = !1;
      function qa(h) {
        {
          var C = da;
          da++, Re.current === null && (Re.current = []);
          var M = Re.isBatchingLegacy, F;
          try {
            if (Re.isBatchingLegacy = !0, F = h(), !M && Re.didScheduleLegacyUpdate) {
              var q = Re.current;
              q !== null && (Re.didScheduleLegacyUpdate = !1, ul(q));
            }
          } catch (qe) {
            throw pa(C), qe;
          } finally {
            Re.isBatchingLegacy = M;
          }
          if (F !== null && typeof F == "object" && typeof F.then == "function") {
            var _e = F, ee = !1, Ne = {
              then: function(qe, zt) {
                ee = !0, _e.then(function(en) {
                  pa(C), da === 0 ? Bu(en, qe, zt) : qe(en);
                }, function(en) {
                  pa(C), zt(en);
                });
              }
            };
            return !za && typeof Promise < "u" && Promise.resolve().then(function() {
            }).then(function() {
              ee || (za = !0, ge("You called act(async () => ...) without await. This could lead to unexpected testing behaviour, interleaving multiple act calls and mixing their scopes. You should - await act(async () => ...);"));
            }), Ne;
          } else {
            var et = F;
            if (pa(C), da === 0) {
              var mt = Re.current;
              mt !== null && (ul(mt), Re.current = null);
              var $t = {
                then: function(qe, zt) {
                  Re.current === null ? (Re.current = [], Bu(et, qe, zt)) : qe(et);
                }
              };
              return $t;
            } else {
              var Mt = {
                then: function(qe, zt) {
                  qe(et);
                }
              };
              return Mt;
            }
          }
        }
      }
      function pa(h) {
        h !== da - 1 && ge("You seem to have overlapping act() calls, this is not supported. Be sure to await previous act() calls before making a new one. "), da = h;
      }
      function Bu(h, C, M) {
        {
          var F = Re.current;
          if (F !== null)
            try {
              ul(F), qf(function() {
                F.length === 0 ? (Re.current = null, C(h)) : Bu(h, C, M);
              });
            } catch (q) {
              M(q);
            }
          else
            C(h);
        }
      }
      var Pu = !1;
      function ul(h) {
        if (!Pu) {
          Pu = !0;
          var C = 0;
          try {
            for (; C < h.length; C++) {
              var M = h[C];
              do
                M = M(!0);
              while (M !== null);
            }
            h.length = 0;
          } catch (F) {
            throw h = h.slice(C + 1), F;
          } finally {
            Pu = !1;
          }
        }
      }
      var Ql = fr, $u = Vo, Yu = Yl, Ua = {
        map: Bl,
        forEach: Lo,
        count: Js,
        toArray: Mo,
        only: zo
      };
      P.Children = Ua, P.Component = Ue, P.Fragment = We, P.Profiler = gt, P.PureComponent = ot, P.StrictMode = S, P.Suspense = ae, P.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = jt, P.act = qa, P.cloneElement = $u, P.createContext = Uo, P.createElement = Ql, P.createFactory = Yu, P.createRef = zn, P.forwardRef = Ji, P.isValidElement = sn, P.lazy = Zi, P.memo = Mu, P.startTransition = Bo, P.unstable_act = qa, P.useCallback = rc, P.useContext = Gr, P.useDebugValue = Ot, P.useDeferredValue = Ri, P.useEffect = Ao, P.useId = Fo, P.useImperativeHandle = Wf, P.useInsertionEffect = tc, P.useLayoutEffect = nc, P.useMemo = ac, P.useReducer = ec, P.useRef = Qf, P.useState = Un, P.useSyncExternalStore = Pl, P.useTransition = rt, P.version = _, typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(new Error());
    }();
  }(Jp, Jp.exports)), Jp.exports;
}
process.env.NODE_ENV === "production" ? dE.exports = W_() : dE.exports = G_();
var ua = dE.exports;
const X = /* @__PURE__ */ Q_(ua);
var pE = { exports: {} }, ka = {}, Im = { exports: {} }, cE = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var KR;
function q_() {
  return KR || (KR = 1, function(A) {
    function P(K, Te) {
      var te = K.length;
      K.push(Te);
      e: for (; 0 < te; ) {
        var b = te - 1 >>> 1, B = K[b];
        if (0 < Qe(B, Te)) K[b] = Te, K[te] = B, te = b;
        else break e;
      }
    }
    function _(K) {
      return K.length === 0 ? null : K[0];
    }
    function ct(K) {
      if (K.length === 0) return null;
      var Te = K[0], te = K.pop();
      if (te !== Te) {
        K[0] = te;
        e: for (var b = 0, B = K.length, Be = B >>> 1; b < Be; ) {
          var Ue = 2 * (b + 1) - 1, tt = K[Ue], it = Ue + 1, nt = K[it];
          if (0 > Qe(tt, te)) it < B && 0 > Qe(nt, tt) ? (K[b] = nt, K[it] = te, b = it) : (K[b] = tt, K[Ue] = te, b = Ue);
          else if (it < B && 0 > Qe(nt, te)) K[b] = nt, K[it] = te, b = it;
          else break e;
        }
      }
      return Te;
    }
    function Qe(K, Te) {
      var te = K.sortIndex - Te.sortIndex;
      return te !== 0 ? te : K.id - Te.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var We = performance;
      A.unstable_now = function() {
        return We.now();
      };
    } else {
      var S = Date, gt = S.now();
      A.unstable_now = function() {
        return S.now() - gt;
      };
    }
    var ye = [], fe = [], Nt = 1, ae = null, Ce = 3, oe = !1, je = !1, at = !1, Ke = typeof setTimeout == "function" ? setTimeout : null, on = typeof clearTimeout == "function" ? clearTimeout : null, Bt = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function Ve(K) {
      for (var Te = _(fe); Te !== null; ) {
        if (Te.callback === null) ct(fe);
        else if (Te.startTime <= K) ct(fe), Te.sortIndex = Te.expirationTime, P(ye, Te);
        else break;
        Te = _(fe);
      }
    }
    function Ge(K) {
      if (at = !1, Ve(K), !je) if (_(ye) !== null) je = !0, Dt(Re);
      else {
        var Te = _(fe);
        Te !== null && ge(Ge, Te.startTime - K);
      }
    }
    function Re(K, Te) {
      je = !1, at && (at = !1, on(Pt), Pt = -1), oe = !0;
      var te = Ce;
      try {
        for (Ve(Te), ae = _(ye); ae !== null && (!(ae.expirationTime > Te) || K && !Ht()); ) {
          var b = ae.callback;
          if (typeof b == "function") {
            ae.callback = null, Ce = ae.priorityLevel;
            var B = b(ae.expirationTime <= Te);
            Te = A.unstable_now(), typeof B == "function" ? ae.callback = B : ae === _(ye) && ct(ye), Ve(Te);
          } else ct(ye);
          ae = _(ye);
        }
        if (ae !== null) var Be = !0;
        else {
          var Ue = _(fe);
          Ue !== null && ge(Ge, Ue.startTime - Te), Be = !1;
        }
        return Be;
      } finally {
        ae = null, Ce = te, oe = !1;
      }
    }
    var $e = !1, ze = null, Pt = -1, be = 5, _t = -1;
    function Ht() {
      return !(A.unstable_now() - _t < be);
    }
    function Ze() {
      if (ze !== null) {
        var K = A.unstable_now();
        _t = K;
        var Te = !0;
        try {
          Te = ze(!0, K);
        } finally {
          Te ? ke() : ($e = !1, ze = null);
        }
      } else $e = !1;
    }
    var ke;
    if (typeof Bt == "function") ke = function() {
      Bt(Ze);
    };
    else if (typeof MessageChannel < "u") {
      var Zt = new MessageChannel(), jt = Zt.port2;
      Zt.port1.onmessage = Ze, ke = function() {
        jt.postMessage(null);
      };
    } else ke = function() {
      Ke(Ze, 0);
    };
    function Dt(K) {
      ze = K, $e || ($e = !0, ke());
    }
    function ge(K, Te) {
      Pt = Ke(function() {
        K(A.unstable_now());
      }, Te);
    }
    A.unstable_IdlePriority = 5, A.unstable_ImmediatePriority = 1, A.unstable_LowPriority = 4, A.unstable_NormalPriority = 3, A.unstable_Profiling = null, A.unstable_UserBlockingPriority = 2, A.unstable_cancelCallback = function(K) {
      K.callback = null;
    }, A.unstable_continueExecution = function() {
      je || oe || (je = !0, Dt(Re));
    }, A.unstable_forceFrameRate = function(K) {
      0 > K || 125 < K ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : be = 0 < K ? Math.floor(1e3 / K) : 5;
    }, A.unstable_getCurrentPriorityLevel = function() {
      return Ce;
    }, A.unstable_getFirstCallbackNode = function() {
      return _(ye);
    }, A.unstable_next = function(K) {
      switch (Ce) {
        case 1:
        case 2:
        case 3:
          var Te = 3;
          break;
        default:
          Te = Ce;
      }
      var te = Ce;
      Ce = Te;
      try {
        return K();
      } finally {
        Ce = te;
      }
    }, A.unstable_pauseExecution = function() {
    }, A.unstable_requestPaint = function() {
    }, A.unstable_runWithPriority = function(K, Te) {
      switch (K) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          K = 3;
      }
      var te = Ce;
      Ce = K;
      try {
        return Te();
      } finally {
        Ce = te;
      }
    }, A.unstable_scheduleCallback = function(K, Te, te) {
      var b = A.unstable_now();
      switch (typeof te == "object" && te !== null ? (te = te.delay, te = typeof te == "number" && 0 < te ? b + te : b) : te = b, K) {
        case 1:
          var B = -1;
          break;
        case 2:
          B = 250;
          break;
        case 5:
          B = 1073741823;
          break;
        case 4:
          B = 1e4;
          break;
        default:
          B = 5e3;
      }
      return B = te + B, K = { id: Nt++, callback: Te, priorityLevel: K, startTime: te, expirationTime: B, sortIndex: -1 }, te > b ? (K.sortIndex = te, P(fe, K), _(ye) === null && K === _(fe) && (at ? (on(Pt), Pt = -1) : at = !0, ge(Ge, te - b))) : (K.sortIndex = B, P(ye, K), je || oe || (je = !0, Dt(Re))), K;
    }, A.unstable_shouldYield = Ht, A.unstable_wrapCallback = function(K) {
      var Te = Ce;
      return function() {
        var te = Ce;
        Ce = Te;
        try {
          return K.apply(this, arguments);
        } finally {
          Ce = te;
        }
      };
    };
  }(cE)), cE;
}
var fE = {};
/**
 * @license React
 * scheduler.development.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ZR;
function X_() {
  return ZR || (ZR = 1, function(A) {
    process.env.NODE_ENV !== "production" && function() {
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(new Error());
      var P = !1, _ = 5;
      function ct(Z, Ee) {
        var Je = Z.length;
        Z.push(Ee), S(Z, Ee, Je);
      }
      function Qe(Z) {
        return Z.length === 0 ? null : Z[0];
      }
      function We(Z) {
        if (Z.length === 0)
          return null;
        var Ee = Z[0], Je = Z.pop();
        return Je !== Ee && (Z[0] = Je, gt(Z, Je, 0)), Ee;
      }
      function S(Z, Ee, Je) {
        for (var kt = Je; kt > 0; ) {
          var qt = kt - 1 >>> 1, sn = Z[qt];
          if (ye(sn, Ee) > 0)
            Z[qt] = Ee, Z[kt] = sn, kt = qt;
          else
            return;
        }
      }
      function gt(Z, Ee, Je) {
        for (var kt = Je, qt = Z.length, sn = qt >>> 1; kt < sn; ) {
          var Jt = (kt + 1) * 2 - 1, nr = Z[Jt], ln = Jt + 1, It = Z[ln];
          if (ye(nr, Ee) < 0)
            ln < qt && ye(It, nr) < 0 ? (Z[kt] = It, Z[ln] = Ee, kt = ln) : (Z[kt] = nr, Z[Jt] = Ee, kt = Jt);
          else if (ln < qt && ye(It, Ee) < 0)
            Z[kt] = It, Z[ln] = Ee, kt = ln;
          else
            return;
        }
      }
      function ye(Z, Ee) {
        var Je = Z.sortIndex - Ee.sortIndex;
        return Je !== 0 ? Je : Z.id - Ee.id;
      }
      var fe = 1, Nt = 2, ae = 3, Ce = 4, oe = 5;
      function je(Z, Ee) {
      }
      var at = typeof performance == "object" && typeof performance.now == "function";
      if (at) {
        var Ke = performance;
        A.unstable_now = function() {
          return Ke.now();
        };
      } else {
        var on = Date, Bt = on.now();
        A.unstable_now = function() {
          return on.now() - Bt;
        };
      }
      var Ve = 1073741823, Ge = -1, Re = 250, $e = 5e3, ze = 1e4, Pt = Ve, be = [], _t = [], Ht = 1, Ze = null, ke = ae, Zt = !1, jt = !1, Dt = !1, ge = typeof setTimeout == "function" ? setTimeout : null, K = typeof clearTimeout == "function" ? clearTimeout : null, Te = typeof setImmediate < "u" ? setImmediate : null;
      typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
      function te(Z) {
        for (var Ee = Qe(_t); Ee !== null; ) {
          if (Ee.callback === null)
            We(_t);
          else if (Ee.startTime <= Z)
            We(_t), Ee.sortIndex = Ee.expirationTime, ct(be, Ee);
          else
            return;
          Ee = Qe(_t);
        }
      }
      function b(Z) {
        if (Dt = !1, te(Z), !jt)
          if (Qe(be) !== null)
            jt = !0, Bn(B);
          else {
            var Ee = Qe(_t);
            Ee !== null && Qr(b, Ee.startTime - Z);
          }
      }
      function B(Z, Ee) {
        jt = !1, Dt && (Dt = !1, Ia()), Zt = !0;
        var Je = ke;
        try {
          var kt;
          if (!P) return Be(Z, Ee);
        } finally {
          Ze = null, ke = Je, Zt = !1;
        }
      }
      function Be(Z, Ee) {
        var Je = Ee;
        for (te(Je), Ze = Qe(be); Ze !== null && !(Ze.expirationTime > Je && (!Z || jl())); ) {
          var kt = Ze.callback;
          if (typeof kt == "function") {
            Ze.callback = null, ke = Ze.priorityLevel;
            var qt = Ze.expirationTime <= Je, sn = kt(qt);
            Je = A.unstable_now(), typeof sn == "function" ? Ze.callback = sn : Ze === Qe(be) && We(be), te(Je);
          } else
            We(be);
          Ze = Qe(be);
        }
        if (Ze !== null)
          return !0;
        var Jt = Qe(_t);
        return Jt !== null && Qr(b, Jt.startTime - Je), !1;
      }
      function Ue(Z, Ee) {
        switch (Z) {
          case fe:
          case Nt:
          case ae:
          case Ce:
          case oe:
            break;
          default:
            Z = ae;
        }
        var Je = ke;
        ke = Z;
        try {
          return Ee();
        } finally {
          ke = Je;
        }
      }
      function tt(Z) {
        var Ee;
        switch (ke) {
          case fe:
          case Nt:
          case ae:
            Ee = ae;
            break;
          default:
            Ee = ke;
            break;
        }
        var Je = ke;
        ke = Ee;
        try {
          return Z();
        } finally {
          ke = Je;
        }
      }
      function it(Z) {
        var Ee = ke;
        return function() {
          var Je = ke;
          ke = Ee;
          try {
            return Z.apply(this, arguments);
          } finally {
            ke = Je;
          }
        };
      }
      function nt(Z, Ee, Je) {
        var kt = A.unstable_now(), qt;
        if (typeof Je == "object" && Je !== null) {
          var sn = Je.delay;
          typeof sn == "number" && sn > 0 ? qt = kt + sn : qt = kt;
        } else
          qt = kt;
        var Jt;
        switch (Z) {
          case fe:
            Jt = Ge;
            break;
          case Nt:
            Jt = Re;
            break;
          case oe:
            Jt = Pt;
            break;
          case Ce:
            Jt = ze;
            break;
          case ae:
          default:
            Jt = $e;
            break;
        }
        var nr = qt + Jt, ln = {
          id: Ht++,
          callback: Ee,
          priorityLevel: Z,
          startTime: qt,
          expirationTime: nr,
          sortIndex: -1
        };
        return qt > kt ? (ln.sortIndex = qt, ct(_t, ln), Qe(be) === null && ln === Qe(_t) && (Dt ? Ia() : Dt = !0, Qr(b, qt - kt))) : (ln.sortIndex = nr, ct(be, ln), !jt && !Zt && (jt = !0, Bn(B))), ln;
      }
      function ut() {
      }
      function ot() {
        !jt && !Zt && (jt = !0, Bn(B));
      }
      function Gt() {
        return Qe(be);
      }
      function zn(Z) {
        Z.callback = null;
      }
      function oa() {
        return ke;
      }
      var _n = !1, ur = null, xr = -1, Ir = _, Na = -1;
      function jl() {
        var Z = A.unstable_now() - Na;
        return !(Z < Ir);
      }
      function Xi() {
      }
      function tr(Z) {
        if (Z < 0 || Z > 125) {
          console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported");
          return;
        }
        Z > 0 ? Ir = Math.floor(1e3 / Z) : Ir = _;
      }
      var Dn = function() {
        if (ur !== null) {
          var Z = A.unstable_now();
          Na = Z;
          var Ee = !0, Je = !0;
          try {
            Je = ur(Ee, Z);
          } finally {
            Je ? or() : (_n = !1, ur = null);
          }
        } else
          _n = !1;
      }, or;
      if (typeof Te == "function")
        or = function() {
          Te(Dn);
        };
      else if (typeof MessageChannel < "u") {
        var br = new MessageChannel(), mi = br.port2;
        br.port1.onmessage = Dn, or = function() {
          mi.postMessage(null);
        };
      } else
        or = function() {
          ge(Dn, 0);
        };
      function Bn(Z) {
        ur = Z, _n || (_n = !0, or());
      }
      function Qr(Z, Ee) {
        xr = ge(function() {
          Z(A.unstable_now());
        }, Ee);
      }
      function Ia() {
        K(xr), xr = -1;
      }
      var yi = Xi, Vl = null;
      A.unstable_IdlePriority = oe, A.unstable_ImmediatePriority = fe, A.unstable_LowPriority = Ce, A.unstable_NormalPriority = ae, A.unstable_Profiling = Vl, A.unstable_UserBlockingPriority = Nt, A.unstable_cancelCallback = zn, A.unstable_continueExecution = ot, A.unstable_forceFrameRate = tr, A.unstable_getCurrentPriorityLevel = oa, A.unstable_getFirstCallbackNode = Gt, A.unstable_next = tt, A.unstable_pauseExecution = ut, A.unstable_requestPaint = yi, A.unstable_runWithPriority = Ue, A.unstable_scheduleCallback = nt, A.unstable_shouldYield = jl, A.unstable_wrapCallback = it, typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(new Error());
    }();
  }(fE)), fE;
}
var JR;
function aT() {
  return JR || (JR = 1, process.env.NODE_ENV === "production" ? Im.exports = q_() : Im.exports = X_()), Im.exports;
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
var eT;
function K_() {
  if (eT) return ka;
  eT = 1;
  var A = ua, P = aT();
  function _(n) {
    for (var r = "https://reactjs.org/docs/error-decoder.html?invariant=" + n, l = 1; l < arguments.length; l++) r += "&args[]=" + encodeURIComponent(arguments[l]);
    return "Minified React error #" + n + "; visit " + r + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var ct = /* @__PURE__ */ new Set(), Qe = {};
  function We(n, r) {
    S(n, r), S(n + "Capture", r);
  }
  function S(n, r) {
    for (Qe[n] = r, n = 0; n < r.length; n++) ct.add(r[n]);
  }
  var gt = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), ye = Object.prototype.hasOwnProperty, fe = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, Nt = {}, ae = {};
  function Ce(n) {
    return ye.call(ae, n) ? !0 : ye.call(Nt, n) ? !1 : fe.test(n) ? ae[n] = !0 : (Nt[n] = !0, !1);
  }
  function oe(n, r, l, o) {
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
  function je(n, r, l, o) {
    if (r === null || typeof r > "u" || oe(n, r, l, o)) return !0;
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
  function at(n, r, l, o, c, d, m) {
    this.acceptsBooleans = r === 2 || r === 3 || r === 4, this.attributeName = o, this.attributeNamespace = c, this.mustUseProperty = l, this.propertyName = n, this.type = r, this.sanitizeURL = d, this.removeEmptyString = m;
  }
  var Ke = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n) {
    Ke[n] = new at(n, 0, !1, n, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(n) {
    var r = n[0];
    Ke[r] = new at(r, 1, !1, n[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(n) {
    Ke[n] = new at(n, 2, !1, n.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(n) {
    Ke[n] = new at(n, 2, !1, n, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n) {
    Ke[n] = new at(n, 3, !1, n.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(n) {
    Ke[n] = new at(n, 3, !0, n, null, !1, !1);
  }), ["capture", "download"].forEach(function(n) {
    Ke[n] = new at(n, 4, !1, n, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(n) {
    Ke[n] = new at(n, 6, !1, n, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(n) {
    Ke[n] = new at(n, 5, !1, n.toLowerCase(), null, !1, !1);
  });
  var on = /[\-:]([a-z])/g;
  function Bt(n) {
    return n[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n) {
    var r = n.replace(
      on,
      Bt
    );
    Ke[r] = new at(r, 1, !1, n, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n) {
    var r = n.replace(on, Bt);
    Ke[r] = new at(r, 1, !1, n, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(n) {
    var r = n.replace(on, Bt);
    Ke[r] = new at(r, 1, !1, n, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(n) {
    Ke[n] = new at(n, 1, !1, n.toLowerCase(), null, !1, !1);
  }), Ke.xlinkHref = new at("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(n) {
    Ke[n] = new at(n, 1, !1, n.toLowerCase(), null, !0, !0);
  });
  function Ve(n, r, l, o) {
    var c = Ke.hasOwnProperty(r) ? Ke[r] : null;
    (c !== null ? c.type !== 0 : o || !(2 < r.length) || r[0] !== "o" && r[0] !== "O" || r[1] !== "n" && r[1] !== "N") && (je(r, l, c, o) && (l = null), o || c === null ? Ce(r) && (l === null ? n.removeAttribute(r) : n.setAttribute(r, "" + l)) : c.mustUseProperty ? n[c.propertyName] = l === null ? c.type === 3 ? !1 : "" : l : (r = c.attributeName, o = c.attributeNamespace, l === null ? n.removeAttribute(r) : (c = c.type, l = c === 3 || c === 4 && l === !0 ? "" : "" + l, o ? n.setAttributeNS(o, r, l) : n.setAttribute(r, l))));
  }
  var Ge = A.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, Re = Symbol.for("react.element"), $e = Symbol.for("react.portal"), ze = Symbol.for("react.fragment"), Pt = Symbol.for("react.strict_mode"), be = Symbol.for("react.profiler"), _t = Symbol.for("react.provider"), Ht = Symbol.for("react.context"), Ze = Symbol.for("react.forward_ref"), ke = Symbol.for("react.suspense"), Zt = Symbol.for("react.suspense_list"), jt = Symbol.for("react.memo"), Dt = Symbol.for("react.lazy"), ge = Symbol.for("react.offscreen"), K = Symbol.iterator;
  function Te(n) {
    return n === null || typeof n != "object" ? null : (n = K && n[K] || n["@@iterator"], typeof n == "function" ? n : null);
  }
  var te = Object.assign, b;
  function B(n) {
    if (b === void 0) try {
      throw Error();
    } catch (l) {
      var r = l.stack.trim().match(/\n( *(at )?)/);
      b = r && r[1] || "";
    }
    return `
` + b + n;
  }
  var Be = !1;
  function Ue(n, r) {
    if (!n || Be) return "";
    Be = !0;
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
        } catch (z) {
          var o = z;
        }
        Reflect.construct(n, [], r);
      } else {
        try {
          r.call();
        } catch (z) {
          o = z;
        }
        n.call(r.prototype);
      }
      else {
        try {
          throw Error();
        } catch (z) {
          o = z;
        }
        n();
      }
    } catch (z) {
      if (z && o && typeof z.stack == "string") {
        for (var c = z.stack.split(`
`), d = o.stack.split(`
`), m = c.length - 1, E = d.length - 1; 1 <= m && 0 <= E && c[m] !== d[E]; ) E--;
        for (; 1 <= m && 0 <= E; m--, E--) if (c[m] !== d[E]) {
          if (m !== 1 || E !== 1)
            do
              if (m--, E--, 0 > E || c[m] !== d[E]) {
                var R = `
` + c[m].replace(" at new ", " at ");
                return n.displayName && R.includes("<anonymous>") && (R = R.replace("<anonymous>", n.displayName)), R;
              }
            while (1 <= m && 0 <= E);
          break;
        }
      }
    } finally {
      Be = !1, Error.prepareStackTrace = l;
    }
    return (n = n ? n.displayName || n.name : "") ? B(n) : "";
  }
  function tt(n) {
    switch (n.tag) {
      case 5:
        return B(n.type);
      case 16:
        return B("Lazy");
      case 13:
        return B("Suspense");
      case 19:
        return B("SuspenseList");
      case 0:
      case 2:
      case 15:
        return n = Ue(n.type, !1), n;
      case 11:
        return n = Ue(n.type.render, !1), n;
      case 1:
        return n = Ue(n.type, !0), n;
      default:
        return "";
    }
  }
  function it(n) {
    if (n == null) return null;
    if (typeof n == "function") return n.displayName || n.name || null;
    if (typeof n == "string") return n;
    switch (n) {
      case ze:
        return "Fragment";
      case $e:
        return "Portal";
      case be:
        return "Profiler";
      case Pt:
        return "StrictMode";
      case ke:
        return "Suspense";
      case Zt:
        return "SuspenseList";
    }
    if (typeof n == "object") switch (n.$$typeof) {
      case Ht:
        return (n.displayName || "Context") + ".Consumer";
      case _t:
        return (n._context.displayName || "Context") + ".Provider";
      case Ze:
        var r = n.render;
        return n = n.displayName, n || (n = r.displayName || r.name || "", n = n !== "" ? "ForwardRef(" + n + ")" : "ForwardRef"), n;
      case jt:
        return r = n.displayName || null, r !== null ? r : it(n.type) || "Memo";
      case Dt:
        r = n._payload, n = n._init;
        try {
          return it(n(r));
        } catch {
        }
    }
    return null;
  }
  function nt(n) {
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
        return it(r);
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
  function ut(n) {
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
  function ot(n) {
    var r = n.type;
    return (n = n.nodeName) && n.toLowerCase() === "input" && (r === "checkbox" || r === "radio");
  }
  function Gt(n) {
    var r = ot(n) ? "checked" : "value", l = Object.getOwnPropertyDescriptor(n.constructor.prototype, r), o = "" + n[r];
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
    return n && (o = ot(n) ? n.checked ? "true" : "false" : n.value), n = o, n !== l ? (r.setValue(n), !0) : !1;
  }
  function _n(n) {
    if (n = n || (typeof document < "u" ? document : void 0), typeof n > "u") return null;
    try {
      return n.activeElement || n.body;
    } catch {
      return n.body;
    }
  }
  function ur(n, r) {
    var l = r.checked;
    return te({}, r, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: l ?? n._wrapperState.initialChecked });
  }
  function xr(n, r) {
    var l = r.defaultValue == null ? "" : r.defaultValue, o = r.checked != null ? r.checked : r.defaultChecked;
    l = ut(r.value != null ? r.value : l), n._wrapperState = { initialChecked: o, initialValue: l, controlled: r.type === "checkbox" || r.type === "radio" ? r.checked != null : r.value != null };
  }
  function Ir(n, r) {
    r = r.checked, r != null && Ve(n, "checked", r, !1);
  }
  function Na(n, r) {
    Ir(n, r);
    var l = ut(r.value), o = r.type;
    if (l != null) o === "number" ? (l === 0 && n.value === "" || n.value != l) && (n.value = "" + l) : n.value !== "" + l && (n.value = "" + l);
    else if (o === "submit" || o === "reset") {
      n.removeAttribute("value");
      return;
    }
    r.hasOwnProperty("value") ? Xi(n, r.type, l) : r.hasOwnProperty("defaultValue") && Xi(n, r.type, ut(r.defaultValue)), r.checked == null && r.defaultChecked != null && (n.defaultChecked = !!r.defaultChecked);
  }
  function jl(n, r, l) {
    if (r.hasOwnProperty("value") || r.hasOwnProperty("defaultValue")) {
      var o = r.type;
      if (!(o !== "submit" && o !== "reset" || r.value !== void 0 && r.value !== null)) return;
      r = "" + n._wrapperState.initialValue, l || r === n.value || (n.value = r), n.defaultValue = r;
    }
    l = n.name, l !== "" && (n.name = ""), n.defaultChecked = !!n._wrapperState.initialChecked, l !== "" && (n.name = l);
  }
  function Xi(n, r, l) {
    (r !== "number" || _n(n.ownerDocument) !== n) && (l == null ? n.defaultValue = "" + n._wrapperState.initialValue : n.defaultValue !== "" + l && (n.defaultValue = "" + l));
  }
  var tr = Array.isArray;
  function Dn(n, r, l, o) {
    if (n = n.options, r) {
      r = {};
      for (var c = 0; c < l.length; c++) r["$" + l[c]] = !0;
      for (l = 0; l < n.length; l++) c = r.hasOwnProperty("$" + n[l].value), n[l].selected !== c && (n[l].selected = c), c && o && (n[l].defaultSelected = !0);
    } else {
      for (l = "" + ut(l), r = null, c = 0; c < n.length; c++) {
        if (n[c].value === l) {
          n[c].selected = !0, o && (n[c].defaultSelected = !0);
          return;
        }
        r !== null || n[c].disabled || (r = n[c]);
      }
      r !== null && (r.selected = !0);
    }
  }
  function or(n, r) {
    if (r.dangerouslySetInnerHTML != null) throw Error(_(91));
    return te({}, r, { value: void 0, defaultValue: void 0, children: "" + n._wrapperState.initialValue });
  }
  function br(n, r) {
    var l = r.value;
    if (l == null) {
      if (l = r.children, r = r.defaultValue, l != null) {
        if (r != null) throw Error(_(92));
        if (tr(l)) {
          if (1 < l.length) throw Error(_(93));
          l = l[0];
        }
        r = l;
      }
      r == null && (r = ""), l = r;
    }
    n._wrapperState = { initialValue: ut(l) };
  }
  function mi(n, r) {
    var l = ut(r.value), o = ut(r.defaultValue);
    l != null && (l = "" + l, l !== n.value && (n.value = l), r.defaultValue == null && n.defaultValue !== l && (n.defaultValue = l)), o != null && (n.defaultValue = "" + o);
  }
  function Bn(n) {
    var r = n.textContent;
    r === n._wrapperState.initialValue && r !== "" && r !== null && (n.value = r);
  }
  function Qr(n) {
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
    return n == null || n === "http://www.w3.org/1999/xhtml" ? Qr(r) : n === "http://www.w3.org/2000/svg" && r === "foreignObject" ? "http://www.w3.org/1999/xhtml" : n;
  }
  var yi, Vl = function(n) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(r, l, o, c) {
      MSApp.execUnsafeLocalFunction(function() {
        return n(r, l, o, c);
      });
    } : n;
  }(function(n, r) {
    if (n.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in n) n.innerHTML = r;
    else {
      for (yi = yi || document.createElement("div"), yi.innerHTML = "<svg>" + r.valueOf().toString() + "</svg>", r = yi.firstChild; n.firstChild; ) n.removeChild(n.firstChild);
      for (; r.firstChild; ) n.appendChild(r.firstChild);
    }
  });
  function Z(n, r) {
    if (r) {
      var l = n.firstChild;
      if (l && l === n.lastChild && l.nodeType === 3) {
        l.nodeValue = r;
        return;
      }
    }
    n.textContent = r;
  }
  var Ee = {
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
  }, Je = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Ee).forEach(function(n) {
    Je.forEach(function(r) {
      r = r + n.charAt(0).toUpperCase() + n.substring(1), Ee[r] = Ee[n];
    });
  });
  function kt(n, r, l) {
    return r == null || typeof r == "boolean" || r === "" ? "" : l || typeof r != "number" || r === 0 || Ee.hasOwnProperty(n) && Ee[n] ? ("" + r).trim() : r + "px";
  }
  function qt(n, r) {
    n = n.style;
    for (var l in r) if (r.hasOwnProperty(l)) {
      var o = l.indexOf("--") === 0, c = kt(l, r[l], o);
      l === "float" && (l = "cssFloat"), o ? n.setProperty(l, c) : n[l] = c;
    }
  }
  var sn = te({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function Jt(n, r) {
    if (r) {
      if (sn[n] && (r.children != null || r.dangerouslySetInnerHTML != null)) throw Error(_(137, n));
      if (r.dangerouslySetInnerHTML != null) {
        if (r.children != null) throw Error(_(60));
        if (typeof r.dangerouslySetInnerHTML != "object" || !("__html" in r.dangerouslySetInnerHTML)) throw Error(_(61));
      }
      if (r.style != null && typeof r.style != "object") throw Error(_(62));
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
  var cn = null, gi = null, sa = null;
  function Si(n) {
    if (n = we(n)) {
      if (typeof cn != "function") throw Error(_(280));
      var r = n.stateNode;
      r && (r = tn(r), cn(n.stateNode, n.type, r));
    }
  }
  function Bl(n) {
    gi ? sa ? sa.push(n) : sa = [n] : gi = n;
  }
  function Js() {
    if (gi) {
      var n = gi, r = sa;
      if (sa = gi = null, Si(n), r) for (n = 0; n < r.length; n++) Si(r[n]);
    }
  }
  function Lo(n, r) {
    return n(r);
  }
  function Mo() {
  }
  var zo = !1;
  function Uo(n, r, l) {
    if (zo) return n(r, l);
    zo = !0;
    try {
      return Lo(n, r, l);
    } finally {
      zo = !1, (gi !== null || sa !== null) && (Mo(), Js());
    }
  }
  function Wr(n, r) {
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
    if (l && typeof l != "function") throw Error(_(231, r, typeof l));
    return l;
  }
  var ca = !1;
  if (gt) try {
    var _r = {};
    Object.defineProperty(_r, "passive", { get: function() {
      ca = !0;
    } }), window.addEventListener("test", _r, _r), window.removeEventListener("test", _r, _r);
  } catch {
    ca = !1;
  }
  function Ki(n, r, l, o, c, d, m, E, R) {
    var z = Array.prototype.slice.call(arguments, 3);
    try {
      r.apply(l, z);
    } catch (I) {
      this.onError(I);
    }
  }
  var Ei = !1, Zi = null, Ji = !1, el = null, Ci = { onError: function(n) {
    Ei = !0, Zi = n;
  } };
  function Mu(n, r, l, o, c, d, m, E, R) {
    Ei = !1, Zi = null, Ki.apply(Ci, arguments);
  }
  function yn(n, r, l, o, c, d, m, E, R) {
    if (Mu.apply(this, arguments), Ei) {
      if (Ei) {
        var z = Zi;
        Ei = !1, Zi = null;
      } else throw Error(_(198));
      Ji || (Ji = !0, el = z);
    }
  }
  function Gr(n) {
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
    if (Gr(n) !== n) throw Error(_(188));
  }
  function Qf(n) {
    var r = n.alternate;
    if (!r) {
      if (r = Gr(n), r === null) throw Error(_(188));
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
        throw Error(_(188));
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
          if (!m) throw Error(_(189));
        }
      }
      if (l.alternate !== o) throw Error(_(190));
    }
    if (l.tag !== 3) throw Error(_(188));
    return l.stateNode.current === l ? n : r;
  }
  function Ao(n) {
    return n = Qf(n), n !== null ? tc(n) : null;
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
  var nc = P.unstable_scheduleCallback, rc = P.unstable_cancelCallback, ac = P.unstable_shouldYield, Wf = P.unstable_requestPaint, Ot = P.unstable_now, rt = P.unstable_getCurrentPriorityLevel, Ri = P.unstable_ImmediatePriority, Fo = P.unstable_UserBlockingPriority, Pl = P.unstable_NormalPriority, tl = P.unstable_LowPriority, zu = P.unstable_IdlePriority, nl = null, Dr = null;
  function Ho(n) {
    if (Dr && typeof Dr.onCommitFiberRoot == "function") try {
      Dr.onCommitFiberRoot(nl, n, void 0, (n.current.flags & 128) === 128);
    } catch {
    }
  }
  var sr = Math.clz32 ? Math.clz32 : Uu, ic = Math.log, lc = Math.LN2;
  function Uu(n) {
    return n >>>= 0, n === 0 ? 32 : 31 - (ic(n) / lc | 0) | 0;
  }
  var rl = 64, qr = 4194304;
  function La(n) {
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
      E !== 0 ? o = La(E) : (d &= m, d !== 0 && (o = La(d)));
    } else m = l & ~c, m !== 0 ? o = La(m) : d !== 0 && (o = La(d));
    if (o === 0) return 0;
    if (r !== 0 && r !== o && !(r & c) && (c = o & -o, d = r & -r, c >= d || c === 16 && (d & 4194240) !== 0)) return r;
    if (o & 4 && (o |= l & 16), r = n.entangledLanes, r !== 0) for (n = n.entanglements, r &= o; 0 < r; ) l = 31 - sr(r), c = 1 << l, o |= n[l], r &= ~c;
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
  function $l(n, r) {
    for (var l = n.suspendedLanes, o = n.pingedLanes, c = n.expirationTimes, d = n.pendingLanes; 0 < d; ) {
      var m = 31 - sr(d), E = 1 << m, R = c[m];
      R === -1 ? (!(E & l) || E & o) && (c[m] = Au(E, r)) : R <= r && (n.expiredLanes |= E), d &= ~E;
    }
  }
  function al(n) {
    return n = n.pendingLanes & -1073741825, n !== 0 ? n : n & 1073741824 ? 1073741824 : 0;
  }
  function Fu() {
    var n = rl;
    return rl <<= 1, !(rl & 4194240) && (rl = 64), n;
  }
  function Hu(n) {
    for (var r = [], l = 0; 31 > l; l++) r.push(n);
    return r;
  }
  function Ti(n, r, l) {
    n.pendingLanes |= r, r !== 536870912 && (n.suspendedLanes = 0, n.pingedLanes = 0), n = n.eventTimes, r = 31 - sr(r), n[r] = l;
  }
  function Gf(n, r) {
    var l = n.pendingLanes & ~r;
    n.pendingLanes = r, n.suspendedLanes = 0, n.pingedLanes = 0, n.expiredLanes &= r, n.mutableReadLanes &= r, n.entangledLanes &= r, r = n.entanglements;
    var o = n.eventTimes;
    for (n = n.expirationTimes; 0 < l; ) {
      var c = 31 - sr(l), d = 1 << c;
      r[c] = 0, o[c] = -1, n[c] = -1, l &= ~d;
    }
  }
  function wi(n, r) {
    var l = n.entangledLanes |= r;
    for (n = n.entanglements; l; ) {
      var o = 31 - sr(l), c = 1 << o;
      c & r | n[o] & r && (n[o] |= r), l &= ~c;
    }
  }
  var St = 0;
  function ju(n) {
    return n &= -n, 1 < n ? 4 < n ? n & 268435455 ? 16 : 536870912 : 4 : 1;
  }
  var ht, jo, Qa, He, Vu, Pn = !1, Wa = [], cr = null, Ga = null, Qt = null, Lt = /* @__PURE__ */ new Map(), il = /* @__PURE__ */ new Map(), kn = [], fr = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function fa(n, r) {
    switch (n) {
      case "focusin":
      case "focusout":
        cr = null;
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
        Lt.delete(r.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        il.delete(r.pointerId);
    }
  }
  function Yl(n, r, l, o, c, d) {
    return n === null || n.nativeEvent !== d ? (n = { blockedOn: r, domEventName: l, eventSystemFlags: o, nativeEvent: d, targetContainers: [c] }, r !== null && (r = we(r), r !== null && jo(r)), n) : (n.eventSystemFlags |= o, r = n.targetContainers, c !== null && r.indexOf(c) === -1 && r.push(c), n);
  }
  function Vo(n, r, l, o, c) {
    switch (r) {
      case "focusin":
        return cr = Yl(cr, n, r, l, o, c), !0;
      case "dragenter":
        return Ga = Yl(Ga, n, r, l, o, c), !0;
      case "mouseover":
        return Qt = Yl(Qt, n, r, l, o, c), !0;
      case "pointerover":
        var d = c.pointerId;
        return Lt.set(d, Yl(Lt.get(d) || null, n, r, l, o, c)), !0;
      case "gotpointercapture":
        return d = c.pointerId, il.set(d, Yl(il.get(d) || null, n, r, l, o, c)), !0;
    }
    return !1;
  }
  function Bo(n) {
    var r = Jl(n.target);
    if (r !== null) {
      var l = Gr(r);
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
  function ll(n) {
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
  function Il(n, r, l) {
    ll(n) && l.delete(r);
  }
  function qf() {
    Pn = !1, cr !== null && ll(cr) && (cr = null), Ga !== null && ll(Ga) && (Ga = null), Qt !== null && ll(Qt) && (Qt = null), Lt.forEach(Il), il.forEach(Il);
  }
  function da(n, r) {
    n.blockedOn === r && (n.blockedOn = null, Pn || (Pn = !0, P.unstable_scheduleCallback(P.unstable_NormalPriority, qf)));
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
    for (cr !== null && da(cr, n), Ga !== null && da(Ga, n), Qt !== null && da(Qt, n), Lt.forEach(r), il.forEach(r), l = 0; l < kn.length; l++) o = kn[l], o.blockedOn === n && (o.blockedOn = null);
    for (; 0 < kn.length && (l = kn[0], l.blockedOn === null); ) Bo(l), l.blockedOn === null && kn.shift();
  }
  var qa = Ge.ReactCurrentBatchConfig, pa = !0;
  function Bu(n, r, l, o) {
    var c = St, d = qa.transition;
    qa.transition = null;
    try {
      St = 1, ul(n, r, l, o);
    } finally {
      St = c, qa.transition = d;
    }
  }
  function Pu(n, r, l, o) {
    var c = St, d = qa.transition;
    qa.transition = null;
    try {
      St = 4, ul(n, r, l, o);
    } finally {
      St = c, qa.transition = d;
    }
  }
  function ul(n, r, l, o) {
    if (pa) {
      var c = $u(n, r, l, o);
      if (c === null) gc(n, r, o, Ql, l), fa(n, o);
      else if (Vo(c, n, r, l, o)) o.stopPropagation();
      else if (fa(n, o), r & 4 && -1 < fr.indexOf(n)) {
        for (; c !== null; ) {
          var d = we(c);
          if (d !== null && ht(d), d = $u(n, r, l, o), d === null && gc(n, r, o, Ql, l), d === c) break;
          c = d;
        }
        c !== null && o.stopPropagation();
      } else gc(n, r, o, null, l);
    }
  }
  var Ql = null;
  function $u(n, r, l, o) {
    if (Ql = null, n = It(o), n = Jl(n), n !== null) if (r = Gr(n), r === null) n = null;
    else if (l = r.tag, l === 13) {
      if (n = Un(r), n !== null) return n;
      n = null;
    } else if (l === 3) {
      if (r.stateNode.current.memoizedState.isDehydrated) return r.tag === 3 ? r.stateNode.containerInfo : null;
      n = null;
    } else r !== n && (n = null);
    return Ql = n, null;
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
        switch (rt()) {
          case Ri:
            return 1;
          case Fo:
            return 4;
          case Pl:
          case tl:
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
  function M() {
    if (C) return C;
    var n, r = h, l = r.length, o, c = "value" in Ua ? Ua.value : Ua.textContent, d = c.length;
    for (n = 0; n < l && r[n] === c[n]; n++) ;
    var m = l - n;
    for (o = 1; o <= m && r[l - o] === c[d - o]; o++) ;
    return C = c.slice(n, 1 < o ? 1 - o : void 0);
  }
  function F(n) {
    var r = n.keyCode;
    return "charCode" in n ? (n = n.charCode, n === 0 && r === 13 && (n = 13)) : n = r, n === 10 && (n = 13), 32 <= n || n === 13 ? n : 0;
  }
  function q() {
    return !0;
  }
  function _e() {
    return !1;
  }
  function ee(n) {
    function r(l, o, c, d, m) {
      this._reactName = l, this._targetInst = c, this.type = o, this.nativeEvent = d, this.target = m, this.currentTarget = null;
      for (var E in n) n.hasOwnProperty(E) && (l = n[E], this[E] = l ? l(d) : d[E]);
      return this.isDefaultPrevented = (d.defaultPrevented != null ? d.defaultPrevented : d.returnValue === !1) ? q : _e, this.isPropagationStopped = _e, this;
    }
    return te(r.prototype, { preventDefault: function() {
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
  }, defaultPrevented: 0, isTrusted: 0 }, et = ee(Ne), mt = te({}, Ne, { view: 0, detail: 0 }), $t = ee(mt), Mt, qe, zt, en = te({}, mt, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: ed, button: 0, buttons: 0, relatedTarget: function(n) {
    return n.relatedTarget === void 0 ? n.fromElement === n.srcElement ? n.toElement : n.fromElement : n.relatedTarget;
  }, movementX: function(n) {
    return "movementX" in n ? n.movementX : (n !== zt && (zt && n.type === "mousemove" ? (Mt = n.screenX - zt.screenX, qe = n.screenY - zt.screenY) : qe = Mt = 0, zt = n), Mt);
  }, movementY: function(n) {
    return "movementY" in n ? n.movementY : qe;
  } }), ol = ee(en), Po = te({}, en, { dataTransfer: 0 }), xi = ee(Po), $o = te({}, mt, { relatedTarget: 0 }), Wl = ee($o), Xf = te({}, Ne, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), uc = ee(Xf), Kf = te({}, Ne, { clipboardData: function(n) {
    return "clipboardData" in n ? n.clipboardData : window.clipboardData;
  } }), ev = ee(Kf), Zf = te({}, Ne, { data: 0 }), Jf = ee(Zf), tv = {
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
  }, nv = {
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
  }, Gm = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function bi(n) {
    var r = this.nativeEvent;
    return r.getModifierState ? r.getModifierState(n) : (n = Gm[n]) ? !!r[n] : !1;
  }
  function ed() {
    return bi;
  }
  var td = te({}, mt, { key: function(n) {
    if (n.key) {
      var r = tv[n.key] || n.key;
      if (r !== "Unidentified") return r;
    }
    return n.type === "keypress" ? (n = F(n), n === 13 ? "Enter" : String.fromCharCode(n)) : n.type === "keydown" || n.type === "keyup" ? nv[n.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: ed, charCode: function(n) {
    return n.type === "keypress" ? F(n) : 0;
  }, keyCode: function(n) {
    return n.type === "keydown" || n.type === "keyup" ? n.keyCode : 0;
  }, which: function(n) {
    return n.type === "keypress" ? F(n) : n.type === "keydown" || n.type === "keyup" ? n.keyCode : 0;
  } }), nd = ee(td), rd = te({}, en, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), rv = ee(rd), oc = te({}, mt, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: ed }), av = ee(oc), kr = te({}, Ne, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), _i = ee(kr), gn = te({}, en, {
    deltaX: function(n) {
      return "deltaX" in n ? n.deltaX : "wheelDeltaX" in n ? -n.wheelDeltaX : 0;
    },
    deltaY: function(n) {
      return "deltaY" in n ? n.deltaY : "wheelDeltaY" in n ? -n.wheelDeltaY : "wheelDelta" in n ? -n.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Di = ee(gn), ad = [9, 13, 27, 32], Iu = gt && "CompositionEvent" in window, Yo = null;
  gt && "documentMode" in document && (Yo = document.documentMode);
  var Io = gt && "TextEvent" in window && !Yo, iv = gt && (!Iu || Yo && 8 < Yo && 11 >= Yo), lv = " ", sc = !1;
  function uv(n, r) {
    switch (n) {
      case "keyup":
        return ad.indexOf(r.keyCode) !== -1;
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
  function ov(n) {
    return n = n.detail, typeof n == "object" && "data" in n ? n.data : null;
  }
  var Qu = !1;
  function sv(n, r) {
    switch (n) {
      case "compositionend":
        return ov(r);
      case "keypress":
        return r.which !== 32 ? null : (sc = !0, lv);
      case "textInput":
        return n = r.data, n === lv && sc ? null : n;
      default:
        return null;
    }
  }
  function qm(n, r) {
    if (Qu) return n === "compositionend" || !Iu && uv(n, r) ? (n = M(), C = h = Ua = null, Qu = !1, n) : null;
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
        return iv && r.locale !== "ko" ? null : r.data;
      default:
        return null;
    }
  }
  var Xm = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function cv(n) {
    var r = n && n.nodeName && n.nodeName.toLowerCase();
    return r === "input" ? !!Xm[n.type] : r === "textarea";
  }
  function id(n, r, l, o) {
    Bl(o), r = Ko(r, "onChange"), 0 < r.length && (l = new et("onChange", "change", null, l, o), n.push({ event: l, listeners: r }));
  }
  var Xa = null, Gl = null;
  function fv(n) {
    Kl(n, 0);
  }
  function Qo(n) {
    var r = Fa(n);
    if (oa(r)) return n;
  }
  function Km(n, r) {
    if (n === "change") return r;
  }
  var dv = !1;
  if (gt) {
    var ld;
    if (gt) {
      var ud = "oninput" in document;
      if (!ud) {
        var pv = document.createElement("div");
        pv.setAttribute("oninput", "return;"), ud = typeof pv.oninput == "function";
      }
      ld = ud;
    } else ld = !1;
    dv = ld && (!document.documentMode || 9 < document.documentMode);
  }
  function vv() {
    Xa && (Xa.detachEvent("onpropertychange", hv), Gl = Xa = null);
  }
  function hv(n) {
    if (n.propertyName === "value" && Qo(Gl)) {
      var r = [];
      id(r, Gl, n, It(n)), Uo(fv, r);
    }
  }
  function Zm(n, r, l) {
    n === "focusin" ? (vv(), Xa = r, Gl = l, Xa.attachEvent("onpropertychange", hv)) : n === "focusout" && vv();
  }
  function mv(n) {
    if (n === "selectionchange" || n === "keyup" || n === "keydown") return Qo(Gl);
  }
  function Jm(n, r) {
    if (n === "click") return Qo(r);
  }
  function yv(n, r) {
    if (n === "input" || n === "change") return Qo(r);
  }
  function ey(n, r) {
    return n === r && (n !== 0 || 1 / n === 1 / r) || n !== n && r !== r;
  }
  var Aa = typeof Object.is == "function" ? Object.is : ey;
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
  function gv(n) {
    for (; n && n.firstChild; ) n = n.firstChild;
    return n;
  }
  function cc(n, r) {
    var l = gv(n);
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
      l = gv(l);
    }
  }
  function sl(n, r) {
    return n && r ? n === r ? !0 : n && n.nodeType === 3 ? !1 : r && r.nodeType === 3 ? sl(n, r.parentNode) : "contains" in n ? n.contains(r) : n.compareDocumentPosition ? !!(n.compareDocumentPosition(r) & 16) : !1 : !1;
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
    if (r !== l && l && l.ownerDocument && sl(l.ownerDocument.documentElement, l)) {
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
  var ty = gt && "documentMode" in document && 11 >= document.documentMode, Gu = null, od = null, qo = null, sd = !1;
  function cd(n, r, l) {
    var o = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    sd || Gu == null || Gu !== _n(o) || (o = Gu, "selectionStart" in o && fc(o) ? o = { start: o.selectionStart, end: o.selectionEnd } : (o = (o.ownerDocument && o.ownerDocument.defaultView || window).getSelection(), o = { anchorNode: o.anchorNode, anchorOffset: o.anchorOffset, focusNode: o.focusNode, focusOffset: o.focusOffset }), qo && Wo(qo, o) || (qo = o, o = Ko(od, "onSelect"), 0 < o.length && (r = new et("onSelect", "select", null, r, l), n.push({ event: r, listeners: o }), r.target = Gu)));
  }
  function dc(n, r) {
    var l = {};
    return l[n.toLowerCase()] = r.toLowerCase(), l["Webkit" + n] = "webkit" + r, l["Moz" + n] = "moz" + r, l;
  }
  var ql = { animationend: dc("Animation", "AnimationEnd"), animationiteration: dc("Animation", "AnimationIteration"), animationstart: dc("Animation", "AnimationStart"), transitionend: dc("Transition", "TransitionEnd") }, $n = {}, fd = {};
  gt && (fd = document.createElement("div").style, "AnimationEvent" in window || (delete ql.animationend.animation, delete ql.animationiteration.animation, delete ql.animationstart.animation), "TransitionEvent" in window || delete ql.transitionend.transition);
  function pc(n) {
    if ($n[n]) return $n[n];
    if (!ql[n]) return n;
    var r = ql[n], l;
    for (l in r) if (r.hasOwnProperty(l) && l in fd) return $n[n] = r[l];
    return n;
  }
  var Sv = pc("animationend"), Ev = pc("animationiteration"), Cv = pc("animationstart"), Rv = pc("transitionend"), dd = /* @__PURE__ */ new Map(), vc = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function va(n, r) {
    dd.set(n, r), We(r, [n]);
  }
  for (var pd = 0; pd < vc.length; pd++) {
    var Xl = vc[pd], ny = Xl.toLowerCase(), ry = Xl[0].toUpperCase() + Xl.slice(1);
    va(ny, "on" + ry);
  }
  va(Sv, "onAnimationEnd"), va(Ev, "onAnimationIteration"), va(Cv, "onAnimationStart"), va("dblclick", "onDoubleClick"), va("focusin", "onFocus"), va("focusout", "onBlur"), va(Rv, "onTransitionEnd"), S("onMouseEnter", ["mouseout", "mouseover"]), S("onMouseLeave", ["mouseout", "mouseover"]), S("onPointerEnter", ["pointerout", "pointerover"]), S("onPointerLeave", ["pointerout", "pointerover"]), We("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), We("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), We("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), We("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), We("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), We("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var Xo = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), vd = new Set("cancel close invalid load scroll toggle".split(" ").concat(Xo));
  function hc(n, r, l) {
    var o = n.type || "unknown-event";
    n.currentTarget = l, yn(o, r, void 0, n), n.currentTarget = null;
  }
  function Kl(n, r) {
    r = (r & 4) !== 0;
    for (var l = 0; l < n.length; l++) {
      var o = n[l], c = o.event;
      o = o.listeners;
      e: {
        var d = void 0;
        if (r) for (var m = o.length - 1; 0 <= m; m--) {
          var E = o[m], R = E.instance, z = E.currentTarget;
          if (E = E.listener, R !== d && c.isPropagationStopped()) break e;
          hc(c, E, z), d = R;
        }
        else for (m = 0; m < o.length; m++) {
          if (E = o[m], R = E.instance, z = E.currentTarget, E = E.listener, R !== d && c.isPropagationStopped()) break e;
          hc(c, E, z), d = R;
        }
      }
    }
    if (Ji) throw n = el, Ji = !1, el = null, n;
  }
  function xt(n, r) {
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
      n[yc] = !0, ct.forEach(function(l) {
        l !== "selectionchange" && (vd.has(l) || mc(l, !1, n), mc(l, !0, n));
      });
      var r = n.nodeType === 9 ? n : n.ownerDocument;
      r === null || r[yc] || (r[yc] = !0, mc("selectionchange", !1, r));
    }
  }
  function Tv(n, r, l, o) {
    switch (Yu(r)) {
      case 1:
        var c = Bu;
        break;
      case 4:
        c = Pu;
        break;
      default:
        c = ul;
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
          var R = m.tag;
          if ((R === 3 || R === 4) && (R = m.stateNode.containerInfo, R === c || R.nodeType === 8 && R.parentNode === c)) return;
          m = m.return;
        }
        for (; E !== null; ) {
          if (m = Jl(E), m === null) return;
          if (R = m.tag, R === 5 || R === 6) {
            o = d = m;
            continue e;
          }
          E = E.parentNode;
        }
      }
      o = o.return;
    }
    Uo(function() {
      var z = d, I = It(l), W = [];
      e: {
        var Y = dd.get(n);
        if (Y !== void 0) {
          var le = et, de = n;
          switch (n) {
            case "keypress":
              if (F(l) === 0) break e;
            case "keydown":
            case "keyup":
              le = nd;
              break;
            case "focusin":
              de = "focus", le = Wl;
              break;
            case "focusout":
              de = "blur", le = Wl;
              break;
            case "beforeblur":
            case "afterblur":
              le = Wl;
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
              le = ol;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              le = xi;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              le = av;
              break;
            case Sv:
            case Ev:
            case Cv:
              le = uc;
              break;
            case Rv:
              le = _i;
              break;
            case "scroll":
              le = $t;
              break;
            case "wheel":
              le = Di;
              break;
            case "copy":
            case "cut":
            case "paste":
              le = ev;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              le = rv;
          }
          var he = (r & 4) !== 0, hn = !he && n === "scroll", D = he ? Y !== null ? Y + "Capture" : null : Y;
          he = [];
          for (var w = z, N; w !== null; ) {
            N = w;
            var Q = N.stateNode;
            if (N.tag === 5 && Q !== null && (N = Q, D !== null && (Q = Wr(w, D), Q != null && he.push(Xu(w, Q, N)))), hn) break;
            w = w.return;
          }
          0 < he.length && (Y = new le(Y, de, null, l, I), W.push({ event: Y, listeners: he }));
        }
      }
      if (!(r & 7)) {
        e: {
          if (Y = n === "mouseover" || n === "pointerover", le = n === "mouseout" || n === "pointerout", Y && l !== ln && (de = l.relatedTarget || l.fromElement) && (Jl(de) || de[ki])) break e;
          if ((le || Y) && (Y = I.window === I ? I : (Y = I.ownerDocument) ? Y.defaultView || Y.parentWindow : window, le ? (de = l.relatedTarget || l.toElement, le = z, de = de ? Jl(de) : null, de !== null && (hn = Gr(de), de !== hn || de.tag !== 5 && de.tag !== 6) && (de = null)) : (le = null, de = z), le !== de)) {
            if (he = ol, Q = "onMouseLeave", D = "onMouseEnter", w = "mouse", (n === "pointerout" || n === "pointerover") && (he = rv, Q = "onPointerLeave", D = "onPointerEnter", w = "pointer"), hn = le == null ? Y : Fa(le), N = de == null ? Y : Fa(de), Y = new he(Q, w + "leave", le, l, I), Y.target = hn, Y.relatedTarget = N, Q = null, Jl(I) === z && (he = new he(D, w + "enter", de, l, I), he.target = N, he.relatedTarget = hn, Q = he), hn = Q, le && de) t: {
              for (he = le, D = de, w = 0, N = he; N; N = cl(N)) w++;
              for (N = 0, Q = D; Q; Q = cl(Q)) N++;
              for (; 0 < w - N; ) he = cl(he), w--;
              for (; 0 < N - w; ) D = cl(D), N--;
              for (; w--; ) {
                if (he === D || D !== null && he === D.alternate) break t;
                he = cl(he), D = cl(D);
              }
              he = null;
            }
            else he = null;
            le !== null && wv(W, Y, le, he, !1), de !== null && hn !== null && wv(W, hn, de, he, !0);
          }
        }
        e: {
          if (Y = z ? Fa(z) : window, le = Y.nodeName && Y.nodeName.toLowerCase(), le === "select" || le === "input" && Y.type === "file") var pe = Km;
          else if (cv(Y)) if (dv) pe = yv;
          else {
            pe = mv;
            var Oe = Zm;
          }
          else (le = Y.nodeName) && le.toLowerCase() === "input" && (Y.type === "checkbox" || Y.type === "radio") && (pe = Jm);
          if (pe && (pe = pe(n, z))) {
            id(W, pe, l, I);
            break e;
          }
          Oe && Oe(n, Y, z), n === "focusout" && (Oe = Y._wrapperState) && Oe.controlled && Y.type === "number" && Xi(Y, "number", Y.value);
        }
        switch (Oe = z ? Fa(z) : window, n) {
          case "focusin":
            (cv(Oe) || Oe.contentEditable === "true") && (Gu = Oe, od = z, qo = null);
            break;
          case "focusout":
            qo = od = Gu = null;
            break;
          case "mousedown":
            sd = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            sd = !1, cd(W, l, I);
            break;
          case "selectionchange":
            if (ty) break;
          case "keydown":
          case "keyup":
            cd(W, l, I);
        }
        var Le;
        if (Iu) e: {
          switch (n) {
            case "compositionstart":
              var Fe = "onCompositionStart";
              break e;
            case "compositionend":
              Fe = "onCompositionEnd";
              break e;
            case "compositionupdate":
              Fe = "onCompositionUpdate";
              break e;
          }
          Fe = void 0;
        }
        else Qu ? uv(n, l) && (Fe = "onCompositionEnd") : n === "keydown" && l.keyCode === 229 && (Fe = "onCompositionStart");
        Fe && (iv && l.locale !== "ko" && (Qu || Fe !== "onCompositionStart" ? Fe === "onCompositionEnd" && Qu && (Le = M()) : (Ua = I, h = "value" in Ua ? Ua.value : Ua.textContent, Qu = !0)), Oe = Ko(z, Fe), 0 < Oe.length && (Fe = new Jf(Fe, n, null, l, I), W.push({ event: Fe, listeners: Oe }), Le ? Fe.data = Le : (Le = ov(l), Le !== null && (Fe.data = Le)))), (Le = Io ? sv(n, l) : qm(n, l)) && (z = Ko(z, "onBeforeInput"), 0 < z.length && (I = new Jf("onBeforeInput", "beforeinput", null, l, I), W.push({ event: I, listeners: z }), I.data = Le));
      }
      Kl(W, r);
    });
  }
  function Xu(n, r, l) {
    return { instance: n, listener: r, currentTarget: l };
  }
  function Ko(n, r) {
    for (var l = r + "Capture", o = []; n !== null; ) {
      var c = n, d = c.stateNode;
      c.tag === 5 && d !== null && (c = d, d = Wr(n, l), d != null && o.unshift(Xu(n, d, c)), d = Wr(n, r), d != null && o.push(Xu(n, d, c))), n = n.return;
    }
    return o;
  }
  function cl(n) {
    if (n === null) return null;
    do
      n = n.return;
    while (n && n.tag !== 5);
    return n || null;
  }
  function wv(n, r, l, o, c) {
    for (var d = r._reactName, m = []; l !== null && l !== o; ) {
      var E = l, R = E.alternate, z = E.stateNode;
      if (R !== null && R === o) break;
      E.tag === 5 && z !== null && (E = z, c ? (R = Wr(l, d), R != null && m.unshift(Xu(l, R, E))) : c || (R = Wr(l, d), R != null && m.push(Xu(l, R, E)))), l = l.return;
    }
    m.length !== 0 && n.push({ event: r, listeners: m });
  }
  var xv = /\r\n?/g, ay = /\u0000|\uFFFD/g;
  function bv(n) {
    return (typeof n == "string" ? n : "" + n).replace(xv, `
`).replace(ay, "");
  }
  function Sc(n, r, l) {
    if (r = bv(r), bv(n) !== r && l) throw Error(_(425));
  }
  function fl() {
  }
  var Zo = null, Zl = null;
  function Ec(n, r) {
    return n === "textarea" || n === "noscript" || typeof r.children == "string" || typeof r.children == "number" || typeof r.dangerouslySetInnerHTML == "object" && r.dangerouslySetInnerHTML !== null && r.dangerouslySetInnerHTML.__html != null;
  }
  var Cc = typeof setTimeout == "function" ? setTimeout : void 0, hd = typeof clearTimeout == "function" ? clearTimeout : void 0, _v = typeof Promise == "function" ? Promise : void 0, Ku = typeof queueMicrotask == "function" ? queueMicrotask : typeof _v < "u" ? function(n) {
    return _v.resolve(null).then(n).catch(Rc);
  } : Cc;
  function Rc(n) {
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
  function Dv(n) {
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
  var dl = Math.random().toString(36).slice(2), Za = "__reactFiber$" + dl, Jo = "__reactProps$" + dl, ki = "__reactContainer$" + dl, es = "__reactEvents$" + dl, Ju = "__reactListeners$" + dl, iy = "__reactHandles$" + dl;
  function Jl(n) {
    var r = n[Za];
    if (r) return r;
    for (var l = n.parentNode; l; ) {
      if (r = l[ki] || l[Za]) {
        if (l = r.alternate, r.child !== null || l !== null && l.child !== null) for (n = Dv(n); n !== null; ) {
          if (l = n[Za]) return l;
          n = Dv(n);
        }
        return r;
      }
      n = l, l = n.parentNode;
    }
    return null;
  }
  function we(n) {
    return n = n[Za] || n[ki], !n || n.tag !== 5 && n.tag !== 6 && n.tag !== 13 && n.tag !== 3 ? null : n;
  }
  function Fa(n) {
    if (n.tag === 5 || n.tag === 6) return n.stateNode;
    throw Error(_(33));
  }
  function tn(n) {
    return n[Jo] || null;
  }
  var ft = [], ha = -1;
  function ma(n) {
    return { current: n };
  }
  function Yt(n) {
    0 > ha || (n.current = ft[ha], ft[ha] = null, ha--);
  }
  function Se(n, r) {
    ha++, ft[ha] = n.current, n.current = r;
  }
  var rr = {}, un = ma(rr), On = ma(!1), Or = rr;
  function Nr(n, r) {
    var l = n.type.contextTypes;
    if (!l) return rr;
    var o = n.stateNode;
    if (o && o.__reactInternalMemoizedUnmaskedChildContext === r) return o.__reactInternalMemoizedMaskedChildContext;
    var c = {}, d;
    for (d in l) c[d] = r[d];
    return o && (n = n.stateNode, n.__reactInternalMemoizedUnmaskedChildContext = r, n.__reactInternalMemoizedMaskedChildContext = c), c;
  }
  function Sn(n) {
    return n = n.childContextTypes, n != null;
  }
  function eo() {
    Yt(On), Yt(un);
  }
  function kv(n, r, l) {
    if (un.current !== rr) throw Error(_(168));
    Se(un, r), Se(On, l);
  }
  function ts(n, r, l) {
    var o = n.stateNode;
    if (r = r.childContextTypes, typeof o.getChildContext != "function") return l;
    o = o.getChildContext();
    for (var c in o) if (!(c in r)) throw Error(_(108, nt(n) || "Unknown", c));
    return te({}, l, o);
  }
  function An(n) {
    return n = (n = n.stateNode) && n.__reactInternalMemoizedMergedChildContext || rr, Or = un.current, Se(un, n), Se(On, On.current), !0;
  }
  function Tc(n, r, l) {
    var o = n.stateNode;
    if (!o) throw Error(_(169));
    l ? (n = ts(n, r, Or), o.__reactInternalMemoizedMergedChildContext = n, Yt(On), Yt(un), Se(un, n)) : Yt(On), Se(On, l);
  }
  var Ja = null, to = !1, Oi = !1;
  function wc(n) {
    Ja === null ? Ja = [n] : Ja.push(n);
  }
  function pl(n) {
    to = !0, wc(n);
  }
  function ei() {
    if (!Oi && Ja !== null) {
      Oi = !0;
      var n = 0, r = St;
      try {
        var l = Ja;
        for (St = 1; n < l.length; n++) {
          var o = l[n];
          do
            o = o(!0);
          while (o !== null);
        }
        Ja = null, to = !1;
      } catch (c) {
        throw Ja !== null && (Ja = Ja.slice(n + 1)), nc(Ri, ei), c;
      } finally {
        St = r, Oi = !1;
      }
    }
    return null;
  }
  var vl = [], hl = 0, ml = null, Ni = 0, En = [], ya = 0, Xr = null, ti = 1, ni = "";
  function eu(n, r) {
    vl[hl++] = Ni, vl[hl++] = ml, ml = n, Ni = r;
  }
  function Ov(n, r, l) {
    En[ya++] = ti, En[ya++] = ni, En[ya++] = Xr, Xr = n;
    var o = ti;
    n = ni;
    var c = 32 - sr(o) - 1;
    o &= ~(1 << c), l += 1;
    var d = 32 - sr(r) + c;
    if (30 < d) {
      var m = c - c % 5;
      d = (o & (1 << m) - 1).toString(32), o >>= m, c -= m, ti = 1 << 32 - sr(r) + c | l << c | o, ni = d + n;
    } else ti = 1 << d | l << c | o, ni = n;
  }
  function xc(n) {
    n.return !== null && (eu(n, 1), Ov(n, 1, 0));
  }
  function bc(n) {
    for (; n === ml; ) ml = vl[--hl], vl[hl] = null, Ni = vl[--hl], vl[hl] = null;
    for (; n === Xr; ) Xr = En[--ya], En[ya] = null, ni = En[--ya], En[ya] = null, ti = En[--ya], En[ya] = null;
  }
  var Lr = null, Mr = null, Xt = !1, ga = null;
  function md(n, r) {
    var l = Ta(5, null, null, 0);
    l.elementType = "DELETED", l.stateNode = r, l.return = n, r = n.deletions, r === null ? (n.deletions = [l], n.flags |= 16) : r.push(l);
  }
  function Nv(n, r) {
    switch (n.tag) {
      case 5:
        var l = n.type;
        return r = r.nodeType !== 1 || l.toLowerCase() !== r.nodeName.toLowerCase() ? null : r, r !== null ? (n.stateNode = r, Lr = n, Mr = Ka(r.firstChild), !0) : !1;
      case 6:
        return r = n.pendingProps === "" || r.nodeType !== 3 ? null : r, r !== null ? (n.stateNode = r, Lr = n, Mr = null, !0) : !1;
      case 13:
        return r = r.nodeType !== 8 ? null : r, r !== null ? (l = Xr !== null ? { id: ti, overflow: ni } : null, n.memoizedState = { dehydrated: r, treeContext: l, retryLane: 1073741824 }, l = Ta(18, null, null, 0), l.stateNode = r, l.return = n, n.child = l, Lr = n, Mr = null, !0) : !1;
      default:
        return !1;
    }
  }
  function yd(n) {
    return (n.mode & 1) !== 0 && (n.flags & 128) === 0;
  }
  function gd(n) {
    if (Xt) {
      var r = Mr;
      if (r) {
        var l = r;
        if (!Nv(n, r)) {
          if (yd(n)) throw Error(_(418));
          r = Ka(l.nextSibling);
          var o = Lr;
          r && Nv(n, r) ? md(o, l) : (n.flags = n.flags & -4097 | 2, Xt = !1, Lr = n);
        }
      } else {
        if (yd(n)) throw Error(_(418));
        n.flags = n.flags & -4097 | 2, Xt = !1, Lr = n;
      }
    }
  }
  function Nn(n) {
    for (n = n.return; n !== null && n.tag !== 5 && n.tag !== 3 && n.tag !== 13; ) n = n.return;
    Lr = n;
  }
  function _c(n) {
    if (n !== Lr) return !1;
    if (!Xt) return Nn(n), Xt = !0, !1;
    var r;
    if ((r = n.tag !== 3) && !(r = n.tag !== 5) && (r = n.type, r = r !== "head" && r !== "body" && !Ec(n.type, n.memoizedProps)), r && (r = Mr)) {
      if (yd(n)) throw ns(), Error(_(418));
      for (; r; ) md(n, r), r = Ka(r.nextSibling);
    }
    if (Nn(n), n.tag === 13) {
      if (n = n.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(_(317));
      e: {
        for (n = n.nextSibling, r = 0; n; ) {
          if (n.nodeType === 8) {
            var l = n.data;
            if (l === "/$") {
              if (r === 0) {
                Mr = Ka(n.nextSibling);
                break e;
              }
              r--;
            } else l !== "$" && l !== "$!" && l !== "$?" || r++;
          }
          n = n.nextSibling;
        }
        Mr = null;
      }
    } else Mr = Lr ? Ka(n.stateNode.nextSibling) : null;
    return !0;
  }
  function ns() {
    for (var n = Mr; n; ) n = Ka(n.nextSibling);
  }
  function yl() {
    Mr = Lr = null, Xt = !1;
  }
  function Li(n) {
    ga === null ? ga = [n] : ga.push(n);
  }
  var ly = Ge.ReactCurrentBatchConfig;
  function tu(n, r, l) {
    if (n = l.ref, n !== null && typeof n != "function" && typeof n != "object") {
      if (l._owner) {
        if (l = l._owner, l) {
          if (l.tag !== 1) throw Error(_(309));
          var o = l.stateNode;
        }
        if (!o) throw Error(_(147, n));
        var c = o, d = "" + n;
        return r !== null && r.ref !== null && typeof r.ref == "function" && r.ref._stringRef === d ? r.ref : (r = function(m) {
          var E = c.refs;
          m === null ? delete E[d] : E[d] = m;
        }, r._stringRef = d, r);
      }
      if (typeof n != "string") throw Error(_(284));
      if (!l._owner) throw Error(_(290, n));
    }
    return n;
  }
  function Dc(n, r) {
    throw n = Object.prototype.toString.call(r), Error(_(31, n === "[object Object]" ? "object with keys {" + Object.keys(r).join(", ") + "}" : n));
  }
  function Lv(n) {
    var r = n._init;
    return r(n._payload);
  }
  function nu(n) {
    function r(D, w) {
      if (n) {
        var N = D.deletions;
        N === null ? (D.deletions = [w], D.flags |= 16) : N.push(w);
      }
    }
    function l(D, w) {
      if (!n) return null;
      for (; w !== null; ) r(D, w), w = w.sibling;
      return null;
    }
    function o(D, w) {
      for (D = /* @__PURE__ */ new Map(); w !== null; ) w.key !== null ? D.set(w.key, w) : D.set(w.index, w), w = w.sibling;
      return D;
    }
    function c(D, w) {
      return D = xl(D, w), D.index = 0, D.sibling = null, D;
    }
    function d(D, w, N) {
      return D.index = N, n ? (N = D.alternate, N !== null ? (N = N.index, N < w ? (D.flags |= 2, w) : N) : (D.flags |= 2, w)) : (D.flags |= 1048576, w);
    }
    function m(D) {
      return n && D.alternate === null && (D.flags |= 2), D;
    }
    function E(D, w, N, Q) {
      return w === null || w.tag !== 6 ? (w = qd(N, D.mode, Q), w.return = D, w) : (w = c(w, N), w.return = D, w);
    }
    function R(D, w, N, Q) {
      var pe = N.type;
      return pe === ze ? I(D, w, N.props.children, Q, N.key) : w !== null && (w.elementType === pe || typeof pe == "object" && pe !== null && pe.$$typeof === Dt && Lv(pe) === w.type) ? (Q = c(w, N.props), Q.ref = tu(D, w, N), Q.return = D, Q) : (Q = Ls(N.type, N.key, N.props, null, D.mode, Q), Q.ref = tu(D, w, N), Q.return = D, Q);
    }
    function z(D, w, N, Q) {
      return w === null || w.tag !== 4 || w.stateNode.containerInfo !== N.containerInfo || w.stateNode.implementation !== N.implementation ? (w = of(N, D.mode, Q), w.return = D, w) : (w = c(w, N.children || []), w.return = D, w);
    }
    function I(D, w, N, Q, pe) {
      return w === null || w.tag !== 7 ? (w = Hi(N, D.mode, Q, pe), w.return = D, w) : (w = c(w, N), w.return = D, w);
    }
    function W(D, w, N) {
      if (typeof w == "string" && w !== "" || typeof w == "number") return w = qd("" + w, D.mode, N), w.return = D, w;
      if (typeof w == "object" && w !== null) {
        switch (w.$$typeof) {
          case Re:
            return N = Ls(w.type, w.key, w.props, null, D.mode, N), N.ref = tu(D, null, w), N.return = D, N;
          case $e:
            return w = of(w, D.mode, N), w.return = D, w;
          case Dt:
            var Q = w._init;
            return W(D, Q(w._payload), N);
        }
        if (tr(w) || Te(w)) return w = Hi(w, D.mode, N, null), w.return = D, w;
        Dc(D, w);
      }
      return null;
    }
    function Y(D, w, N, Q) {
      var pe = w !== null ? w.key : null;
      if (typeof N == "string" && N !== "" || typeof N == "number") return pe !== null ? null : E(D, w, "" + N, Q);
      if (typeof N == "object" && N !== null) {
        switch (N.$$typeof) {
          case Re:
            return N.key === pe ? R(D, w, N, Q) : null;
          case $e:
            return N.key === pe ? z(D, w, N, Q) : null;
          case Dt:
            return pe = N._init, Y(
              D,
              w,
              pe(N._payload),
              Q
            );
        }
        if (tr(N) || Te(N)) return pe !== null ? null : I(D, w, N, Q, null);
        Dc(D, N);
      }
      return null;
    }
    function le(D, w, N, Q, pe) {
      if (typeof Q == "string" && Q !== "" || typeof Q == "number") return D = D.get(N) || null, E(w, D, "" + Q, pe);
      if (typeof Q == "object" && Q !== null) {
        switch (Q.$$typeof) {
          case Re:
            return D = D.get(Q.key === null ? N : Q.key) || null, R(w, D, Q, pe);
          case $e:
            return D = D.get(Q.key === null ? N : Q.key) || null, z(w, D, Q, pe);
          case Dt:
            var Oe = Q._init;
            return le(D, w, N, Oe(Q._payload), pe);
        }
        if (tr(Q) || Te(Q)) return D = D.get(N) || null, I(w, D, Q, pe, null);
        Dc(w, Q);
      }
      return null;
    }
    function de(D, w, N, Q) {
      for (var pe = null, Oe = null, Le = w, Fe = w = 0, jn = null; Le !== null && Fe < N.length; Fe++) {
        Le.index > Fe ? (jn = Le, Le = null) : jn = Le.sibling;
        var Rt = Y(D, Le, N[Fe], Q);
        if (Rt === null) {
          Le === null && (Le = jn);
          break;
        }
        n && Le && Rt.alternate === null && r(D, Le), w = d(Rt, w, Fe), Oe === null ? pe = Rt : Oe.sibling = Rt, Oe = Rt, Le = jn;
      }
      if (Fe === N.length) return l(D, Le), Xt && eu(D, Fe), pe;
      if (Le === null) {
        for (; Fe < N.length; Fe++) Le = W(D, N[Fe], Q), Le !== null && (w = d(Le, w, Fe), Oe === null ? pe = Le : Oe.sibling = Le, Oe = Le);
        return Xt && eu(D, Fe), pe;
      }
      for (Le = o(D, Le); Fe < N.length; Fe++) jn = le(Le, D, Fe, N[Fe], Q), jn !== null && (n && jn.alternate !== null && Le.delete(jn.key === null ? Fe : jn.key), w = d(jn, w, Fe), Oe === null ? pe = jn : Oe.sibling = jn, Oe = jn);
      return n && Le.forEach(function(Dl) {
        return r(D, Dl);
      }), Xt && eu(D, Fe), pe;
    }
    function he(D, w, N, Q) {
      var pe = Te(N);
      if (typeof pe != "function") throw Error(_(150));
      if (N = pe.call(N), N == null) throw Error(_(151));
      for (var Oe = pe = null, Le = w, Fe = w = 0, jn = null, Rt = N.next(); Le !== null && !Rt.done; Fe++, Rt = N.next()) {
        Le.index > Fe ? (jn = Le, Le = null) : jn = Le.sibling;
        var Dl = Y(D, Le, Rt.value, Q);
        if (Dl === null) {
          Le === null && (Le = jn);
          break;
        }
        n && Le && Dl.alternate === null && r(D, Le), w = d(Dl, w, Fe), Oe === null ? pe = Dl : Oe.sibling = Dl, Oe = Dl, Le = jn;
      }
      if (Rt.done) return l(
        D,
        Le
      ), Xt && eu(D, Fe), pe;
      if (Le === null) {
        for (; !Rt.done; Fe++, Rt = N.next()) Rt = W(D, Rt.value, Q), Rt !== null && (w = d(Rt, w, Fe), Oe === null ? pe = Rt : Oe.sibling = Rt, Oe = Rt);
        return Xt && eu(D, Fe), pe;
      }
      for (Le = o(D, Le); !Rt.done; Fe++, Rt = N.next()) Rt = le(Le, D, Fe, Rt.value, Q), Rt !== null && (n && Rt.alternate !== null && Le.delete(Rt.key === null ? Fe : Rt.key), w = d(Rt, w, Fe), Oe === null ? pe = Rt : Oe.sibling = Rt, Oe = Rt);
      return n && Le.forEach(function(vh) {
        return r(D, vh);
      }), Xt && eu(D, Fe), pe;
    }
    function hn(D, w, N, Q) {
      if (typeof N == "object" && N !== null && N.type === ze && N.key === null && (N = N.props.children), typeof N == "object" && N !== null) {
        switch (N.$$typeof) {
          case Re:
            e: {
              for (var pe = N.key, Oe = w; Oe !== null; ) {
                if (Oe.key === pe) {
                  if (pe = N.type, pe === ze) {
                    if (Oe.tag === 7) {
                      l(D, Oe.sibling), w = c(Oe, N.props.children), w.return = D, D = w;
                      break e;
                    }
                  } else if (Oe.elementType === pe || typeof pe == "object" && pe !== null && pe.$$typeof === Dt && Lv(pe) === Oe.type) {
                    l(D, Oe.sibling), w = c(Oe, N.props), w.ref = tu(D, Oe, N), w.return = D, D = w;
                    break e;
                  }
                  l(D, Oe);
                  break;
                } else r(D, Oe);
                Oe = Oe.sibling;
              }
              N.type === ze ? (w = Hi(N.props.children, D.mode, Q, N.key), w.return = D, D = w) : (Q = Ls(N.type, N.key, N.props, null, D.mode, Q), Q.ref = tu(D, w, N), Q.return = D, D = Q);
            }
            return m(D);
          case $e:
            e: {
              for (Oe = N.key; w !== null; ) {
                if (w.key === Oe) if (w.tag === 4 && w.stateNode.containerInfo === N.containerInfo && w.stateNode.implementation === N.implementation) {
                  l(D, w.sibling), w = c(w, N.children || []), w.return = D, D = w;
                  break e;
                } else {
                  l(D, w);
                  break;
                }
                else r(D, w);
                w = w.sibling;
              }
              w = of(N, D.mode, Q), w.return = D, D = w;
            }
            return m(D);
          case Dt:
            return Oe = N._init, hn(D, w, Oe(N._payload), Q);
        }
        if (tr(N)) return de(D, w, N, Q);
        if (Te(N)) return he(D, w, N, Q);
        Dc(D, N);
      }
      return typeof N == "string" && N !== "" || typeof N == "number" ? (N = "" + N, w !== null && w.tag === 6 ? (l(D, w.sibling), w = c(w, N), w.return = D, D = w) : (l(D, w), w = qd(N, D.mode, Q), w.return = D, D = w), m(D)) : l(D, w);
    }
    return hn;
  }
  var fn = nu(!0), ne = nu(!1), Kr = ma(null), zr = null, no = null, Sd = null;
  function Ed() {
    Sd = no = zr = null;
  }
  function Cd(n) {
    var r = Kr.current;
    Yt(Kr), n._currentValue = r;
  }
  function Rd(n, r, l) {
    for (; n !== null; ) {
      var o = n.alternate;
      if ((n.childLanes & r) !== r ? (n.childLanes |= r, o !== null && (o.childLanes |= r)) : o !== null && (o.childLanes & r) !== r && (o.childLanes |= r), n === l) break;
      n = n.return;
    }
  }
  function nn(n, r) {
    zr = n, Sd = no = null, n = n.dependencies, n !== null && n.firstContext !== null && (n.lanes & r && (Rn = !0), n.firstContext = null);
  }
  function Sa(n) {
    var r = n._currentValue;
    if (Sd !== n) if (n = { context: n, memoizedValue: r, next: null }, no === null) {
      if (zr === null) throw Error(_(308));
      no = n, zr.dependencies = { lanes: 0, firstContext: n };
    } else no = no.next = n;
    return r;
  }
  var ru = null;
  function Td(n) {
    ru === null ? ru = [n] : ru.push(n);
  }
  function wd(n, r, l, o) {
    var c = r.interleaved;
    return c === null ? (l.next = l, Td(r)) : (l.next = c.next, c.next = l), r.interleaved = l, Zr(n, o);
  }
  function Zr(n, r) {
    n.lanes |= r;
    var l = n.alternate;
    for (l !== null && (l.lanes |= r), l = n, n = n.return; n !== null; ) n.childLanes |= r, l = n.alternate, l !== null && (l.childLanes |= r), l = n, n = n.return;
    return l.tag === 3 ? l.stateNode : null;
  }
  var Jr = !1;
  function xd(n) {
    n.updateQueue = { baseState: n.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function Mv(n, r) {
    n = n.updateQueue, r.updateQueue === n && (r.updateQueue = { baseState: n.baseState, firstBaseUpdate: n.firstBaseUpdate, lastBaseUpdate: n.lastBaseUpdate, shared: n.shared, effects: n.effects });
  }
  function Mi(n, r) {
    return { eventTime: n, lane: r, tag: 0, payload: null, callback: null, next: null };
  }
  function gl(n, r, l) {
    var o = n.updateQueue;
    if (o === null) return null;
    if (o = o.shared, dt & 2) {
      var c = o.pending;
      return c === null ? r.next = r : (r.next = c.next, c.next = r), o.pending = r, Zr(n, l);
    }
    return c = o.interleaved, c === null ? (r.next = r, Td(o)) : (r.next = c.next, c.next = r), o.interleaved = r, Zr(n, l);
  }
  function kc(n, r, l) {
    if (r = r.updateQueue, r !== null && (r = r.shared, (l & 4194240) !== 0)) {
      var o = r.lanes;
      o &= n.pendingLanes, l |= o, r.lanes = l, wi(n, l);
    }
  }
  function zv(n, r) {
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
    Jr = !1;
    var d = c.firstBaseUpdate, m = c.lastBaseUpdate, E = c.shared.pending;
    if (E !== null) {
      c.shared.pending = null;
      var R = E, z = R.next;
      R.next = null, m === null ? d = z : m.next = z, m = R;
      var I = n.alternate;
      I !== null && (I = I.updateQueue, E = I.lastBaseUpdate, E !== m && (E === null ? I.firstBaseUpdate = z : E.next = z, I.lastBaseUpdate = R));
    }
    if (d !== null) {
      var W = c.baseState;
      m = 0, I = z = R = null, E = d;
      do {
        var Y = E.lane, le = E.eventTime;
        if ((o & Y) === Y) {
          I !== null && (I = I.next = {
            eventTime: le,
            lane: 0,
            tag: E.tag,
            payload: E.payload,
            callback: E.callback,
            next: null
          });
          e: {
            var de = n, he = E;
            switch (Y = r, le = l, he.tag) {
              case 1:
                if (de = he.payload, typeof de == "function") {
                  W = de.call(le, W, Y);
                  break e;
                }
                W = de;
                break e;
              case 3:
                de.flags = de.flags & -65537 | 128;
              case 0:
                if (de = he.payload, Y = typeof de == "function" ? de.call(le, W, Y) : de, Y == null) break e;
                W = te({}, W, Y);
                break e;
              case 2:
                Jr = !0;
            }
          }
          E.callback !== null && E.lane !== 0 && (n.flags |= 64, Y = c.effects, Y === null ? c.effects = [E] : Y.push(E));
        } else le = { eventTime: le, lane: Y, tag: E.tag, payload: E.payload, callback: E.callback, next: null }, I === null ? (z = I = le, R = W) : I = I.next = le, m |= Y;
        if (E = E.next, E === null) {
          if (E = c.shared.pending, E === null) break;
          Y = E, E = Y.next, Y.next = null, c.lastBaseUpdate = Y, c.shared.pending = null;
        }
      } while (!0);
      if (I === null && (R = W), c.baseState = R, c.firstBaseUpdate = z, c.lastBaseUpdate = I, r = c.shared.interleaved, r !== null) {
        c = r;
        do
          m |= c.lane, c = c.next;
        while (c !== r);
      } else d === null && (c.shared.lanes = 0);
      ui |= m, n.lanes = m, n.memoizedState = W;
    }
  }
  function bd(n, r, l) {
    if (n = r.effects, r.effects = null, n !== null) for (r = 0; r < n.length; r++) {
      var o = n[r], c = o.callback;
      if (c !== null) {
        if (o.callback = null, o = l, typeof c != "function") throw Error(_(191, c));
        c.call(o);
      }
    }
  }
  var as = {}, ri = ma(as), is = ma(as), ls = ma(as);
  function au(n) {
    if (n === as) throw Error(_(174));
    return n;
  }
  function _d(n, r) {
    switch (Se(ls, r), Se(is, n), Se(ri, as), n = r.nodeType, n) {
      case 9:
      case 11:
        r = (r = r.documentElement) ? r.namespaceURI : Ia(null, "");
        break;
      default:
        n = n === 8 ? r.parentNode : r, r = n.namespaceURI || null, n = n.tagName, r = Ia(r, n);
    }
    Yt(ri), Se(ri, r);
  }
  function iu() {
    Yt(ri), Yt(is), Yt(ls);
  }
  function Uv(n) {
    au(ls.current);
    var r = au(ri.current), l = Ia(r, n.type);
    r !== l && (Se(is, n), Se(ri, l));
  }
  function Oc(n) {
    is.current === n && (Yt(ri), Yt(is));
  }
  var rn = ma(0);
  function Nc(n) {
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
  var Xe = Ge.ReactCurrentDispatcher, Et = Ge.ReactCurrentBatchConfig, Ut = 0, Ct = null, Cn = null, Fn = null, Lc = !1, os = !1, lu = 0, $ = 0;
  function yt() {
    throw Error(_(321));
  }
  function Me(n, r) {
    if (r === null) return !1;
    for (var l = 0; l < r.length && l < n.length; l++) if (!Aa(n[l], r[l])) return !1;
    return !0;
  }
  function Sl(n, r, l, o, c, d) {
    if (Ut = d, Ct = r, r.memoizedState = null, r.updateQueue = null, r.lanes = 0, Xe.current = n === null || n.memoizedState === null ? Wc : vs, n = l(o, c), os) {
      d = 0;
      do {
        if (os = !1, lu = 0, 25 <= d) throw Error(_(301));
        d += 1, Fn = Cn = null, r.updateQueue = null, Xe.current = Gc, n = l(o, c);
      } while (os);
    }
    if (Xe.current = fu, r = Cn !== null && Cn.next !== null, Ut = 0, Fn = Cn = Ct = null, Lc = !1, r) throw Error(_(300));
    return n;
  }
  function Ha() {
    var n = lu !== 0;
    return lu = 0, n;
  }
  function ar() {
    var n = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return Fn === null ? Ct.memoizedState = Fn = n : Fn = Fn.next = n, Fn;
  }
  function dn() {
    if (Cn === null) {
      var n = Ct.alternate;
      n = n !== null ? n.memoizedState : null;
    } else n = Cn.next;
    var r = Fn === null ? Ct.memoizedState : Fn.next;
    if (r !== null) Fn = r, Cn = n;
    else {
      if (n === null) throw Error(_(310));
      Cn = n, n = { memoizedState: Cn.memoizedState, baseState: Cn.baseState, baseQueue: Cn.baseQueue, queue: Cn.queue, next: null }, Fn === null ? Ct.memoizedState = Fn = n : Fn = Fn.next = n;
    }
    return Fn;
  }
  function zi(n, r) {
    return typeof r == "function" ? r(n) : r;
  }
  function El(n) {
    var r = dn(), l = r.queue;
    if (l === null) throw Error(_(311));
    l.lastRenderedReducer = n;
    var o = Cn, c = o.baseQueue, d = l.pending;
    if (d !== null) {
      if (c !== null) {
        var m = c.next;
        c.next = d.next, d.next = m;
      }
      o.baseQueue = c = d, l.pending = null;
    }
    if (c !== null) {
      d = c.next, o = o.baseState;
      var E = m = null, R = null, z = d;
      do {
        var I = z.lane;
        if ((Ut & I) === I) R !== null && (R = R.next = { lane: 0, action: z.action, hasEagerState: z.hasEagerState, eagerState: z.eagerState, next: null }), o = z.hasEagerState ? z.eagerState : n(o, z.action);
        else {
          var W = {
            lane: I,
            action: z.action,
            hasEagerState: z.hasEagerState,
            eagerState: z.eagerState,
            next: null
          };
          R === null ? (E = R = W, m = o) : R = R.next = W, Ct.lanes |= I, ui |= I;
        }
        z = z.next;
      } while (z !== null && z !== d);
      R === null ? m = o : R.next = E, Aa(o, r.memoizedState) || (Rn = !0), r.memoizedState = o, r.baseState = m, r.baseQueue = R, l.lastRenderedState = o;
    }
    if (n = l.interleaved, n !== null) {
      c = n;
      do
        d = c.lane, Ct.lanes |= d, ui |= d, c = c.next;
      while (c !== n);
    } else c === null && (l.lanes = 0);
    return [r.memoizedState, l.dispatch];
  }
  function uu(n) {
    var r = dn(), l = r.queue;
    if (l === null) throw Error(_(311));
    l.lastRenderedReducer = n;
    var o = l.dispatch, c = l.pending, d = r.memoizedState;
    if (c !== null) {
      l.pending = null;
      var m = c = c.next;
      do
        d = n(d, m.action), m = m.next;
      while (m !== c);
      Aa(d, r.memoizedState) || (Rn = !0), r.memoizedState = d, r.baseQueue === null && (r.baseState = d), l.lastRenderedState = d;
    }
    return [d, o];
  }
  function Mc() {
  }
  function zc(n, r) {
    var l = Ct, o = dn(), c = r(), d = !Aa(o.memoizedState, c);
    if (d && (o.memoizedState = c, Rn = !0), o = o.queue, ss(Fc.bind(null, l, o, n), [n]), o.getSnapshot !== r || d || Fn !== null && Fn.memoizedState.tag & 1) {
      if (l.flags |= 2048, ou(9, Ac.bind(null, l, o, c, r), void 0, null), Ln === null) throw Error(_(349));
      Ut & 30 || Uc(l, r, c);
    }
    return c;
  }
  function Uc(n, r, l) {
    n.flags |= 16384, n = { getSnapshot: r, value: l }, r = Ct.updateQueue, r === null ? (r = { lastEffect: null, stores: null }, Ct.updateQueue = r, r.stores = [n]) : (l = r.stores, l === null ? r.stores = [n] : l.push(n));
  }
  function Ac(n, r, l, o) {
    r.value = l, r.getSnapshot = o, Hc(r) && jc(n);
  }
  function Fc(n, r, l) {
    return l(function() {
      Hc(r) && jc(n);
    });
  }
  function Hc(n) {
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
    var r = Zr(n, 1);
    r !== null && hr(r, n, 1, -1);
  }
  function Vc(n) {
    var r = ar();
    return typeof n == "function" && (n = n()), r.memoizedState = r.baseState = n, n = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: zi, lastRenderedState: n }, r.queue = n, n = n.dispatch = cu.bind(null, Ct, n), [r.memoizedState, n];
  }
  function ou(n, r, l, o) {
    return n = { tag: n, create: r, destroy: l, deps: o, next: null }, r = Ct.updateQueue, r === null ? (r = { lastEffect: null, stores: null }, Ct.updateQueue = r, r.lastEffect = n.next = n) : (l = r.lastEffect, l === null ? r.lastEffect = n.next = n : (o = l.next, l.next = n, n.next = o, r.lastEffect = n)), n;
  }
  function Bc() {
    return dn().memoizedState;
  }
  function ro(n, r, l, o) {
    var c = ar();
    Ct.flags |= n, c.memoizedState = ou(1 | r, l, void 0, o === void 0 ? null : o);
  }
  function ao(n, r, l, o) {
    var c = dn();
    o = o === void 0 ? null : o;
    var d = void 0;
    if (Cn !== null) {
      var m = Cn.memoizedState;
      if (d = m.destroy, o !== null && Me(o, m.deps)) {
        c.memoizedState = ou(r, l, d, o);
        return;
      }
    }
    Ct.flags |= n, c.memoizedState = ou(1 | r, l, d, o);
  }
  function Pc(n, r) {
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
  function su(n, r) {
    if (typeof r == "function") return n = n(), r(n), function() {
      r(null);
    };
    if (r != null) return n = n(), r.current = n, function() {
      r.current = null;
    };
  }
  function Yc(n, r, l) {
    return l = l != null ? l.concat([n]) : null, ao(4, 4, su.bind(null, r, n), l);
  }
  function fs() {
  }
  function Ic(n, r) {
    var l = dn();
    r = r === void 0 ? null : r;
    var o = l.memoizedState;
    return o !== null && r !== null && Me(r, o[1]) ? o[0] : (l.memoizedState = [n, r], n);
  }
  function Qc(n, r) {
    var l = dn();
    r = r === void 0 ? null : r;
    var o = l.memoizedState;
    return o !== null && r !== null && Me(r, o[1]) ? o[0] : (n = n(), l.memoizedState = [n, r], n);
  }
  function Dd(n, r, l) {
    return Ut & 21 ? (Aa(l, r) || (l = Fu(), Ct.lanes |= l, ui |= l, n.baseState = !0), r) : (n.baseState && (n.baseState = !1, Rn = !0), n.memoizedState = l);
  }
  function ds(n, r) {
    var l = St;
    St = l !== 0 && 4 > l ? l : 4, n(!0);
    var o = Et.transition;
    Et.transition = {};
    try {
      n(!1), r();
    } finally {
      St = l, Et.transition = o;
    }
  }
  function kd() {
    return dn().memoizedState;
  }
  function ps(n, r, l) {
    var o = oi(n);
    if (l = { lane: o, action: l, hasEagerState: !1, eagerState: null, next: null }, Ur(n)) Av(r, l);
    else if (l = wd(n, r, l, o), l !== null) {
      var c = xn();
      hr(l, n, o, c), Vt(l, r, o);
    }
  }
  function cu(n, r, l) {
    var o = oi(n), c = { lane: o, action: l, hasEagerState: !1, eagerState: null, next: null };
    if (Ur(n)) Av(r, c);
    else {
      var d = n.alternate;
      if (n.lanes === 0 && (d === null || d.lanes === 0) && (d = r.lastRenderedReducer, d !== null)) try {
        var m = r.lastRenderedState, E = d(m, l);
        if (c.hasEagerState = !0, c.eagerState = E, Aa(E, m)) {
          var R = r.interleaved;
          R === null ? (c.next = c, Td(r)) : (c.next = R.next, R.next = c), r.interleaved = c;
          return;
        }
      } catch {
      } finally {
      }
      l = wd(n, r, c, o), l !== null && (c = xn(), hr(l, n, o, c), Vt(l, r, o));
    }
  }
  function Ur(n) {
    var r = n.alternate;
    return n === Ct || r !== null && r === Ct;
  }
  function Av(n, r) {
    os = Lc = !0;
    var l = n.pending;
    l === null ? r.next = r : (r.next = l.next, l.next = r), n.pending = r;
  }
  function Vt(n, r, l) {
    if (l & 4194240) {
      var o = r.lanes;
      o &= n.pendingLanes, l |= o, r.lanes = l, wi(n, l);
    }
  }
  var fu = { readContext: Sa, useCallback: yt, useContext: yt, useEffect: yt, useImperativeHandle: yt, useInsertionEffect: yt, useLayoutEffect: yt, useMemo: yt, useReducer: yt, useRef: yt, useState: yt, useDebugValue: yt, useDeferredValue: yt, useTransition: yt, useMutableSource: yt, useSyncExternalStore: yt, useId: yt, unstable_isNewReconciler: !1 }, Wc = { readContext: Sa, useCallback: function(n, r) {
    return ar().memoizedState = [n, r === void 0 ? null : r], n;
  }, useContext: Sa, useEffect: Pc, useImperativeHandle: function(n, r, l) {
    return l = l != null ? l.concat([n]) : null, ro(
      4194308,
      4,
      su.bind(null, r, n),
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
    return r = l !== void 0 ? l(r) : r, o.memoizedState = o.baseState = r, n = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: n, lastRenderedState: r }, o.queue = n, n = n.dispatch = ps.bind(null, Ct, n), [o.memoizedState, n];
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
    var o = Ct, c = ar();
    if (Xt) {
      if (l === void 0) throw Error(_(407));
      l = l();
    } else {
      if (l = r(), Ln === null) throw Error(_(349));
      Ut & 30 || Uc(o, r, l);
    }
    c.memoizedState = l;
    var d = { value: l, getSnapshot: r };
    return c.queue = d, Pc(Fc.bind(
      null,
      o,
      d,
      n
    ), [n]), o.flags |= 2048, ou(9, Ac.bind(null, o, d, l, r), void 0, null), l;
  }, useId: function() {
    var n = ar(), r = Ln.identifierPrefix;
    if (Xt) {
      var l = ni, o = ti;
      l = (o & ~(1 << 32 - sr(o) - 1)).toString(32) + l, r = ":" + r + "R" + l, l = lu++, 0 < l && (r += "H" + l.toString(32)), r += ":";
    } else l = $++, r = ":" + r + "r" + l.toString(32) + ":";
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
    useReducer: El,
    useRef: Bc,
    useState: function() {
      return El(zi);
    },
    useDebugValue: fs,
    useDeferredValue: function(n) {
      var r = dn();
      return Dd(r, Cn.memoizedState, n);
    },
    useTransition: function() {
      var n = El(zi)[0], r = dn().memoizedState;
      return [n, r];
    },
    useMutableSource: Mc,
    useSyncExternalStore: zc,
    useId: kd,
    unstable_isNewReconciler: !1
  }, Gc = { readContext: Sa, useCallback: Ic, useContext: Sa, useEffect: ss, useImperativeHandle: Yc, useInsertionEffect: $c, useLayoutEffect: cs, useMemo: Qc, useReducer: uu, useRef: Bc, useState: function() {
    return uu(zi);
  }, useDebugValue: fs, useDeferredValue: function(n) {
    var r = dn();
    return Cn === null ? r.memoizedState = n : Dd(r, Cn.memoizedState, n);
  }, useTransition: function() {
    var n = uu(zi)[0], r = dn().memoizedState;
    return [n, r];
  }, useMutableSource: Mc, useSyncExternalStore: zc, useId: kd, unstable_isNewReconciler: !1 };
  function ja(n, r) {
    if (n && n.defaultProps) {
      r = te({}, r), n = n.defaultProps;
      for (var l in n) r[l] === void 0 && (r[l] = n[l]);
      return r;
    }
    return r;
  }
  function Od(n, r, l, o) {
    r = n.memoizedState, l = l(o, r), l = l == null ? r : te({}, r, l), n.memoizedState = l, n.lanes === 0 && (n.updateQueue.baseState = l);
  }
  var qc = { isMounted: function(n) {
    return (n = n._reactInternals) ? Gr(n) === n : !1;
  }, enqueueSetState: function(n, r, l) {
    n = n._reactInternals;
    var o = xn(), c = oi(n), d = Mi(o, c);
    d.payload = r, l != null && (d.callback = l), r = gl(n, d, c), r !== null && (hr(r, n, c, o), kc(r, n, c));
  }, enqueueReplaceState: function(n, r, l) {
    n = n._reactInternals;
    var o = xn(), c = oi(n), d = Mi(o, c);
    d.tag = 1, d.payload = r, l != null && (d.callback = l), r = gl(n, d, c), r !== null && (hr(r, n, c, o), kc(r, n, c));
  }, enqueueForceUpdate: function(n, r) {
    n = n._reactInternals;
    var l = xn(), o = oi(n), c = Mi(l, o);
    c.tag = 2, r != null && (c.callback = r), r = gl(n, c, o), r !== null && (hr(r, n, o, l), kc(r, n, o));
  } };
  function Fv(n, r, l, o, c, d, m) {
    return n = n.stateNode, typeof n.shouldComponentUpdate == "function" ? n.shouldComponentUpdate(o, d, m) : r.prototype && r.prototype.isPureReactComponent ? !Wo(l, o) || !Wo(c, d) : !0;
  }
  function Xc(n, r, l) {
    var o = !1, c = rr, d = r.contextType;
    return typeof d == "object" && d !== null ? d = Sa(d) : (c = Sn(r) ? Or : un.current, o = r.contextTypes, d = (o = o != null) ? Nr(n, c) : rr), r = new r(l, d), n.memoizedState = r.state !== null && r.state !== void 0 ? r.state : null, r.updater = qc, n.stateNode = r, r._reactInternals = n, o && (n = n.stateNode, n.__reactInternalMemoizedUnmaskedChildContext = c, n.__reactInternalMemoizedMaskedChildContext = d), r;
  }
  function Hv(n, r, l, o) {
    n = r.state, typeof r.componentWillReceiveProps == "function" && r.componentWillReceiveProps(l, o), typeof r.UNSAFE_componentWillReceiveProps == "function" && r.UNSAFE_componentWillReceiveProps(l, o), r.state !== n && qc.enqueueReplaceState(r, r.state, null);
  }
  function hs(n, r, l, o) {
    var c = n.stateNode;
    c.props = l, c.state = n.memoizedState, c.refs = {}, xd(n);
    var d = r.contextType;
    typeof d == "object" && d !== null ? c.context = Sa(d) : (d = Sn(r) ? Or : un.current, c.context = Nr(n, d)), c.state = n.memoizedState, d = r.getDerivedStateFromProps, typeof d == "function" && (Od(n, r, d, l), c.state = n.memoizedState), typeof r.getDerivedStateFromProps == "function" || typeof c.getSnapshotBeforeUpdate == "function" || typeof c.UNSAFE_componentWillMount != "function" && typeof c.componentWillMount != "function" || (r = c.state, typeof c.componentWillMount == "function" && c.componentWillMount(), typeof c.UNSAFE_componentWillMount == "function" && c.UNSAFE_componentWillMount(), r !== c.state && qc.enqueueReplaceState(c, c.state, null), rs(n, l, c, o), c.state = n.memoizedState), typeof c.componentDidMount == "function" && (n.flags |= 4194308);
  }
  function du(n, r) {
    try {
      var l = "", o = r;
      do
        l += tt(o), o = o.return;
      while (o);
      var c = l;
    } catch (d) {
      c = `
Error generating stack: ` + d.message + `
` + d.stack;
    }
    return { value: n, source: r, stack: c, digest: null };
  }
  function Nd(n, r, l) {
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
  function jv(n, r, l) {
    l = Mi(-1, l), l.tag = 3, l.payload = { element: null };
    var o = r.value;
    return l.callback = function() {
      co || (co = !0, hu = o), Ld(n, r);
    }, l;
  }
  function Md(n, r, l) {
    l = Mi(-1, l), l.tag = 3;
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
      Ld(n, r), typeof o != "function" && (Tl === null ? Tl = /* @__PURE__ */ new Set([this]) : Tl.add(this));
      var m = r.stack;
      this.componentDidCatch(r.value, { componentStack: m !== null ? m : "" });
    }), l;
  }
  function zd(n, r, l) {
    var o = n.pingCache;
    if (o === null) {
      o = n.pingCache = new Kc();
      var c = /* @__PURE__ */ new Set();
      o.set(r, c);
    } else c = o.get(r), c === void 0 && (c = /* @__PURE__ */ new Set(), o.set(r, c));
    c.has(l) || (c.add(l), n = py.bind(null, n, r, l), r.then(n, n));
  }
  function Vv(n) {
    do {
      var r;
      if ((r = n.tag === 13) && (r = n.memoizedState, r = r !== null ? r.dehydrated !== null : !0), r) return n;
      n = n.return;
    } while (n !== null);
    return null;
  }
  function Cl(n, r, l, o, c) {
    return n.mode & 1 ? (n.flags |= 65536, n.lanes = c, n) : (n === r ? n.flags |= 65536 : (n.flags |= 128, l.flags |= 131072, l.flags &= -52805, l.tag === 1 && (l.alternate === null ? l.tag = 17 : (r = Mi(-1, 1), r.tag = 2, gl(l, r, 1))), l.lanes |= 1), n);
  }
  var ms = Ge.ReactCurrentOwner, Rn = !1;
  function Yn(n, r, l, o) {
    r.child = n === null ? ne(r, null, l, o) : fn(r, n.child, l, o);
  }
  function Ar(n, r, l, o, c) {
    l = l.render;
    var d = r.ref;
    return nn(r, c), o = Sl(n, r, l, o, d, c), l = Ha(), n !== null && !Rn ? (r.updateQueue = n.updateQueue, r.flags &= -2053, n.lanes &= ~c, Ca(n, r, c)) : (Xt && l && xc(r), r.flags |= 1, Yn(n, r, o, c), r.child);
  }
  function pu(n, r, l, o, c) {
    if (n === null) {
      var d = l.type;
      return typeof d == "function" && !Gd(d) && d.defaultProps === void 0 && l.compare === null && l.defaultProps === void 0 ? (r.tag = 15, r.type = d, Ie(n, r, d, o, c)) : (n = Ls(l.type, null, o, r, r.mode, c), n.ref = r.ref, n.return = r, r.child = n);
    }
    if (d = n.child, !(n.lanes & c)) {
      var m = d.memoizedProps;
      if (l = l.compare, l = l !== null ? l : Wo, l(m, o) && n.ref === r.ref) return Ca(n, r, c);
    }
    return r.flags |= 1, n = xl(d, o), n.ref = r.ref, n.return = r, r.child = n;
  }
  function Ie(n, r, l, o, c) {
    if (n !== null) {
      var d = n.memoizedProps;
      if (Wo(d, o) && n.ref === r.ref) if (Rn = !1, r.pendingProps = o = d, (n.lanes & c) !== 0) n.flags & 131072 && (Rn = !0);
      else return r.lanes = n.lanes, Ca(n, r, c);
    }
    return Bv(n, r, l, o, c);
  }
  function ys(n, r, l) {
    var o = r.pendingProps, c = o.children, d = n !== null ? n.memoizedState : null;
    if (o.mode === "hidden") if (!(r.mode & 1)) r.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, Se(uo, ea), ea |= l;
    else {
      if (!(l & 1073741824)) return n = d !== null ? d.baseLanes | l : l, r.lanes = r.childLanes = 1073741824, r.memoizedState = { baseLanes: n, cachePool: null, transitions: null }, r.updateQueue = null, Se(uo, ea), ea |= n, null;
      r.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, o = d !== null ? d.baseLanes : l, Se(uo, ea), ea |= o;
    }
    else d !== null ? (o = d.baseLanes | l, r.memoizedState = null) : o = l, Se(uo, ea), ea |= o;
    return Yn(n, r, c, l), r.child;
  }
  function Ud(n, r) {
    var l = r.ref;
    (n === null && l !== null || n !== null && n.ref !== l) && (r.flags |= 512, r.flags |= 2097152);
  }
  function Bv(n, r, l, o, c) {
    var d = Sn(l) ? Or : un.current;
    return d = Nr(r, d), nn(r, c), l = Sl(n, r, l, o, d, c), o = Ha(), n !== null && !Rn ? (r.updateQueue = n.updateQueue, r.flags &= -2053, n.lanes &= ~c, Ca(n, r, c)) : (Xt && o && xc(r), r.flags |= 1, Yn(n, r, l, c), r.child);
  }
  function Pv(n, r, l, o, c) {
    if (Sn(l)) {
      var d = !0;
      An(r);
    } else d = !1;
    if (nn(r, c), r.stateNode === null) Ea(n, r), Xc(r, l, o), hs(r, l, o, c), o = !0;
    else if (n === null) {
      var m = r.stateNode, E = r.memoizedProps;
      m.props = E;
      var R = m.context, z = l.contextType;
      typeof z == "object" && z !== null ? z = Sa(z) : (z = Sn(l) ? Or : un.current, z = Nr(r, z));
      var I = l.getDerivedStateFromProps, W = typeof I == "function" || typeof m.getSnapshotBeforeUpdate == "function";
      W || typeof m.UNSAFE_componentWillReceiveProps != "function" && typeof m.componentWillReceiveProps != "function" || (E !== o || R !== z) && Hv(r, m, o, z), Jr = !1;
      var Y = r.memoizedState;
      m.state = Y, rs(r, o, m, c), R = r.memoizedState, E !== o || Y !== R || On.current || Jr ? (typeof I == "function" && (Od(r, l, I, o), R = r.memoizedState), (E = Jr || Fv(r, l, E, o, Y, R, z)) ? (W || typeof m.UNSAFE_componentWillMount != "function" && typeof m.componentWillMount != "function" || (typeof m.componentWillMount == "function" && m.componentWillMount(), typeof m.UNSAFE_componentWillMount == "function" && m.UNSAFE_componentWillMount()), typeof m.componentDidMount == "function" && (r.flags |= 4194308)) : (typeof m.componentDidMount == "function" && (r.flags |= 4194308), r.memoizedProps = o, r.memoizedState = R), m.props = o, m.state = R, m.context = z, o = E) : (typeof m.componentDidMount == "function" && (r.flags |= 4194308), o = !1);
    } else {
      m = r.stateNode, Mv(n, r), E = r.memoizedProps, z = r.type === r.elementType ? E : ja(r.type, E), m.props = z, W = r.pendingProps, Y = m.context, R = l.contextType, typeof R == "object" && R !== null ? R = Sa(R) : (R = Sn(l) ? Or : un.current, R = Nr(r, R));
      var le = l.getDerivedStateFromProps;
      (I = typeof le == "function" || typeof m.getSnapshotBeforeUpdate == "function") || typeof m.UNSAFE_componentWillReceiveProps != "function" && typeof m.componentWillReceiveProps != "function" || (E !== W || Y !== R) && Hv(r, m, o, R), Jr = !1, Y = r.memoizedState, m.state = Y, rs(r, o, m, c);
      var de = r.memoizedState;
      E !== W || Y !== de || On.current || Jr ? (typeof le == "function" && (Od(r, l, le, o), de = r.memoizedState), (z = Jr || Fv(r, l, z, o, Y, de, R) || !1) ? (I || typeof m.UNSAFE_componentWillUpdate != "function" && typeof m.componentWillUpdate != "function" || (typeof m.componentWillUpdate == "function" && m.componentWillUpdate(o, de, R), typeof m.UNSAFE_componentWillUpdate == "function" && m.UNSAFE_componentWillUpdate(o, de, R)), typeof m.componentDidUpdate == "function" && (r.flags |= 4), typeof m.getSnapshotBeforeUpdate == "function" && (r.flags |= 1024)) : (typeof m.componentDidUpdate != "function" || E === n.memoizedProps && Y === n.memoizedState || (r.flags |= 4), typeof m.getSnapshotBeforeUpdate != "function" || E === n.memoizedProps && Y === n.memoizedState || (r.flags |= 1024), r.memoizedProps = o, r.memoizedState = de), m.props = o, m.state = de, m.context = R, o = z) : (typeof m.componentDidUpdate != "function" || E === n.memoizedProps && Y === n.memoizedState || (r.flags |= 4), typeof m.getSnapshotBeforeUpdate != "function" || E === n.memoizedProps && Y === n.memoizedState || (r.flags |= 1024), o = !1);
    }
    return gs(n, r, l, o, d, c);
  }
  function gs(n, r, l, o, c, d) {
    Ud(n, r);
    var m = (r.flags & 128) !== 0;
    if (!o && !m) return c && Tc(r, l, !1), Ca(n, r, d);
    o = r.stateNode, ms.current = r;
    var E = m && typeof l.getDerivedStateFromError != "function" ? null : o.render();
    return r.flags |= 1, n !== null && m ? (r.child = fn(r, n.child, null, d), r.child = fn(r, null, E, d)) : Yn(n, r, E, d), r.memoizedState = o.state, c && Tc(r, l, !0), r.child;
  }
  function io(n) {
    var r = n.stateNode;
    r.pendingContext ? kv(n, r.pendingContext, r.pendingContext !== r.context) : r.context && kv(n, r.context, !1), _d(n, r.containerInfo);
  }
  function $v(n, r, l, o, c) {
    return yl(), Li(c), r.flags |= 256, Yn(n, r, l, o), r.child;
  }
  var Zc = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Ad(n) {
    return { baseLanes: n, cachePool: null, transitions: null };
  }
  function Jc(n, r, l) {
    var o = r.pendingProps, c = rn.current, d = !1, m = (r.flags & 128) !== 0, E;
    if ((E = m) || (E = n !== null && n.memoizedState === null ? !1 : (c & 2) !== 0), E ? (d = !0, r.flags &= -129) : (n === null || n.memoizedState !== null) && (c |= 1), Se(rn, c & 1), n === null)
      return gd(r), n = r.memoizedState, n !== null && (n = n.dehydrated, n !== null) ? (r.mode & 1 ? n.data === "$!" ? r.lanes = 8 : r.lanes = 1073741824 : r.lanes = 1, null) : (m = o.children, n = o.fallback, d ? (o = r.mode, d = r.child, m = { mode: "hidden", children: m }, !(o & 1) && d !== null ? (d.childLanes = 0, d.pendingProps = m) : d = bl(m, o, 0, null), n = Hi(n, o, l, null), d.return = r, n.return = r, d.sibling = n, r.child = d, r.child.memoizedState = Ad(l), r.memoizedState = Zc, n) : Fd(r, m));
    if (c = n.memoizedState, c !== null && (E = c.dehydrated, E !== null)) return Yv(n, r, m, o, E, c, l);
    if (d) {
      d = o.fallback, m = r.mode, c = n.child, E = c.sibling;
      var R = { mode: "hidden", children: o.children };
      return !(m & 1) && r.child !== c ? (o = r.child, o.childLanes = 0, o.pendingProps = R, r.deletions = null) : (o = xl(c, R), o.subtreeFlags = c.subtreeFlags & 14680064), E !== null ? d = xl(E, d) : (d = Hi(d, m, l, null), d.flags |= 2), d.return = r, o.return = r, o.sibling = d, r.child = o, o = d, d = r.child, m = n.child.memoizedState, m = m === null ? Ad(l) : { baseLanes: m.baseLanes | l, cachePool: null, transitions: m.transitions }, d.memoizedState = m, d.childLanes = n.childLanes & ~l, r.memoizedState = Zc, o;
    }
    return d = n.child, n = d.sibling, o = xl(d, { mode: "visible", children: o.children }), !(r.mode & 1) && (o.lanes = l), o.return = r, o.sibling = null, n !== null && (l = r.deletions, l === null ? (r.deletions = [n], r.flags |= 16) : l.push(n)), r.child = o, r.memoizedState = null, o;
  }
  function Fd(n, r) {
    return r = bl({ mode: "visible", children: r }, n.mode, 0, null), r.return = n, n.child = r;
  }
  function Ss(n, r, l, o) {
    return o !== null && Li(o), fn(r, n.child, null, l), n = Fd(r, r.pendingProps.children), n.flags |= 2, r.memoizedState = null, n;
  }
  function Yv(n, r, l, o, c, d, m) {
    if (l)
      return r.flags & 256 ? (r.flags &= -257, o = Nd(Error(_(422))), Ss(n, r, m, o)) : r.memoizedState !== null ? (r.child = n.child, r.flags |= 128, null) : (d = o.fallback, c = r.mode, o = bl({ mode: "visible", children: o.children }, c, 0, null), d = Hi(d, c, m, null), d.flags |= 2, o.return = r, d.return = r, o.sibling = d, r.child = o, r.mode & 1 && fn(r, n.child, null, m), r.child.memoizedState = Ad(m), r.memoizedState = Zc, d);
    if (!(r.mode & 1)) return Ss(n, r, m, null);
    if (c.data === "$!") {
      if (o = c.nextSibling && c.nextSibling.dataset, o) var E = o.dgst;
      return o = E, d = Error(_(419)), o = Nd(d, o, void 0), Ss(n, r, m, o);
    }
    if (E = (m & n.childLanes) !== 0, Rn || E) {
      if (o = Ln, o !== null) {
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
        c = c & (o.suspendedLanes | m) ? 0 : c, c !== 0 && c !== d.retryLane && (d.retryLane = c, Zr(n, c), hr(o, n, c, -1));
      }
      return Wd(), o = Nd(Error(_(421))), Ss(n, r, m, o);
    }
    return c.data === "$?" ? (r.flags |= 128, r.child = n.child, r = vy.bind(null, n), c._reactRetry = r, null) : (n = d.treeContext, Mr = Ka(c.nextSibling), Lr = r, Xt = !0, ga = null, n !== null && (En[ya++] = ti, En[ya++] = ni, En[ya++] = Xr, ti = n.id, ni = n.overflow, Xr = r), r = Fd(r, o.children), r.flags |= 4096, r);
  }
  function Hd(n, r, l) {
    n.lanes |= r;
    var o = n.alternate;
    o !== null && (o.lanes |= r), Rd(n.return, r, l);
  }
  function dr(n, r, l, o, c) {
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
    if (Se(rn, o), !(r.mode & 1)) r.memoizedState = null;
    else switch (c) {
      case "forwards":
        for (l = r.child, c = null; l !== null; ) n = l.alternate, n !== null && Nc(n) === null && (c = l), l = l.sibling;
        l = c, l === null ? (c = r.child, r.child = null) : (c = l.sibling, l.sibling = null), dr(r, !1, c, l, d);
        break;
      case "backwards":
        for (l = null, c = r.child, r.child = null; c !== null; ) {
          if (n = c.alternate, n !== null && Nc(n) === null) {
            r.child = c;
            break;
          }
          n = c.sibling, c.sibling = l, l = c, c = n;
        }
        dr(r, !0, l, null, d);
        break;
      case "together":
        dr(r, !1, null, null, void 0);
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
    if (n !== null && r.child !== n.child) throw Error(_(153));
    if (r.child !== null) {
      for (n = r.child, l = xl(n, n.pendingProps), r.child = l, l.return = r; n.sibling !== null; ) n = n.sibling, l = l.sibling = xl(n, n.pendingProps), l.return = r;
      l.sibling = null;
    }
    return r.child;
  }
  function Es(n, r, l) {
    switch (r.tag) {
      case 3:
        io(r), yl();
        break;
      case 5:
        Uv(r);
        break;
      case 1:
        Sn(r.type) && An(r);
        break;
      case 4:
        _d(r, r.stateNode.containerInfo);
        break;
      case 10:
        var o = r.type._context, c = r.memoizedProps.value;
        Se(Kr, o._currentValue), o._currentValue = c;
        break;
      case 13:
        if (o = r.memoizedState, o !== null)
          return o.dehydrated !== null ? (Se(rn, rn.current & 1), r.flags |= 128, null) : l & r.child.childLanes ? Jc(n, r, l) : (Se(rn, rn.current & 1), n = Ca(n, r, l), n !== null ? n.sibling : null);
        Se(rn, rn.current & 1);
        break;
      case 19:
        if (o = (l & r.childLanes) !== 0, n.flags & 128) {
          if (o) return ai(n, r, l);
          r.flags |= 128;
        }
        if (c = r.memoizedState, c !== null && (c.rendering = null, c.tail = null, c.lastEffect = null), Se(rn, rn.current), o) break;
        return null;
      case 22:
      case 23:
        return r.lanes = 0, ys(n, r, l);
    }
    return Ca(n, r, l);
  }
  var Ra, Tn, Iv, Qv;
  Ra = function(n, r) {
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
  }, Iv = function(n, r, l, o) {
    var c = n.memoizedProps;
    if (c !== o) {
      n = r.stateNode, au(ri.current);
      var d = null;
      switch (l) {
        case "input":
          c = ur(n, c), o = ur(n, o), d = [];
          break;
        case "select":
          c = te({}, c, { value: void 0 }), o = te({}, o, { value: void 0 }), d = [];
          break;
        case "textarea":
          c = or(n, c), o = or(n, o), d = [];
          break;
        default:
          typeof c.onClick != "function" && typeof o.onClick == "function" && (n.onclick = fl);
      }
      Jt(l, o);
      var m;
      l = null;
      for (z in c) if (!o.hasOwnProperty(z) && c.hasOwnProperty(z) && c[z] != null) if (z === "style") {
        var E = c[z];
        for (m in E) E.hasOwnProperty(m) && (l || (l = {}), l[m] = "");
      } else z !== "dangerouslySetInnerHTML" && z !== "children" && z !== "suppressContentEditableWarning" && z !== "suppressHydrationWarning" && z !== "autoFocus" && (Qe.hasOwnProperty(z) ? d || (d = []) : (d = d || []).push(z, null));
      for (z in o) {
        var R = o[z];
        if (E = c != null ? c[z] : void 0, o.hasOwnProperty(z) && R !== E && (R != null || E != null)) if (z === "style") if (E) {
          for (m in E) !E.hasOwnProperty(m) || R && R.hasOwnProperty(m) || (l || (l = {}), l[m] = "");
          for (m in R) R.hasOwnProperty(m) && E[m] !== R[m] && (l || (l = {}), l[m] = R[m]);
        } else l || (d || (d = []), d.push(
          z,
          l
        )), l = R;
        else z === "dangerouslySetInnerHTML" ? (R = R ? R.__html : void 0, E = E ? E.__html : void 0, R != null && E !== R && (d = d || []).push(z, R)) : z === "children" ? typeof R != "string" && typeof R != "number" || (d = d || []).push(z, "" + R) : z !== "suppressContentEditableWarning" && z !== "suppressHydrationWarning" && (Qe.hasOwnProperty(z) ? (R != null && z === "onScroll" && xt("scroll", n), d || E === R || (d = [])) : (d = d || []).push(z, R));
      }
      l && (d = d || []).push("style", l);
      var z = d;
      (r.updateQueue = z) && (r.flags |= 4);
    }
  }, Qv = function(n, r, l, o) {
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
  function Hn(n) {
    var r = n.alternate !== null && n.alternate.child === n.child, l = 0, o = 0;
    if (r) for (var c = n.child; c !== null; ) l |= c.lanes | c.childLanes, o |= c.subtreeFlags & 14680064, o |= c.flags & 14680064, c.return = n, c = c.sibling;
    else for (c = n.child; c !== null; ) l |= c.lanes | c.childLanes, o |= c.subtreeFlags, o |= c.flags, c.return = n, c = c.sibling;
    return n.subtreeFlags |= o, n.childLanes = l, r;
  }
  function Wv(n, r, l) {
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
        return Hn(r), null;
      case 1:
        return Sn(r.type) && eo(), Hn(r), null;
      case 3:
        return o = r.stateNode, iu(), Yt(On), Yt(un), xe(), o.pendingContext && (o.context = o.pendingContext, o.pendingContext = null), (n === null || n.child === null) && (_c(r) ? r.flags |= 4 : n === null || n.memoizedState.isDehydrated && !(r.flags & 256) || (r.flags |= 1024, ga !== null && (mu(ga), ga = null))), Tn(n, r), Hn(r), null;
      case 5:
        Oc(r);
        var c = au(ls.current);
        if (l = r.type, n !== null && r.stateNode != null) Iv(n, r, l, o, c), n.ref !== r.ref && (r.flags |= 512, r.flags |= 2097152);
        else {
          if (!o) {
            if (r.stateNode === null) throw Error(_(166));
            return Hn(r), null;
          }
          if (n = au(ri.current), _c(r)) {
            o = r.stateNode, l = r.type;
            var d = r.memoizedProps;
            switch (o[Za] = r, o[Jo] = d, n = (r.mode & 1) !== 0, l) {
              case "dialog":
                xt("cancel", o), xt("close", o);
                break;
              case "iframe":
              case "object":
              case "embed":
                xt("load", o);
                break;
              case "video":
              case "audio":
                for (c = 0; c < Xo.length; c++) xt(Xo[c], o);
                break;
              case "source":
                xt("error", o);
                break;
              case "img":
              case "image":
              case "link":
                xt(
                  "error",
                  o
                ), xt("load", o);
                break;
              case "details":
                xt("toggle", o);
                break;
              case "input":
                xr(o, d), xt("invalid", o);
                break;
              case "select":
                o._wrapperState = { wasMultiple: !!d.multiple }, xt("invalid", o);
                break;
              case "textarea":
                br(o, d), xt("invalid", o);
            }
            Jt(l, d), c = null;
            for (var m in d) if (d.hasOwnProperty(m)) {
              var E = d[m];
              m === "children" ? typeof E == "string" ? o.textContent !== E && (d.suppressHydrationWarning !== !0 && Sc(o.textContent, E, n), c = ["children", E]) : typeof E == "number" && o.textContent !== "" + E && (d.suppressHydrationWarning !== !0 && Sc(
                o.textContent,
                E,
                n
              ), c = ["children", "" + E]) : Qe.hasOwnProperty(m) && E != null && m === "onScroll" && xt("scroll", o);
            }
            switch (l) {
              case "input":
                zn(o), jl(o, d, !0);
                break;
              case "textarea":
                zn(o), Bn(o);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof d.onClick == "function" && (o.onclick = fl);
            }
            o = c, r.updateQueue = o, o !== null && (r.flags |= 4);
          } else {
            m = c.nodeType === 9 ? c : c.ownerDocument, n === "http://www.w3.org/1999/xhtml" && (n = Qr(l)), n === "http://www.w3.org/1999/xhtml" ? l === "script" ? (n = m.createElement("div"), n.innerHTML = "<script><\/script>", n = n.removeChild(n.firstChild)) : typeof o.is == "string" ? n = m.createElement(l, { is: o.is }) : (n = m.createElement(l), l === "select" && (m = n, o.multiple ? m.multiple = !0 : o.size && (m.size = o.size))) : n = m.createElementNS(n, l), n[Za] = r, n[Jo] = o, Ra(n, r, !1, !1), r.stateNode = n;
            e: {
              switch (m = nr(l, o), l) {
                case "dialog":
                  xt("cancel", n), xt("close", n), c = o;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  xt("load", n), c = o;
                  break;
                case "video":
                case "audio":
                  for (c = 0; c < Xo.length; c++) xt(Xo[c], n);
                  c = o;
                  break;
                case "source":
                  xt("error", n), c = o;
                  break;
                case "img":
                case "image":
                case "link":
                  xt(
                    "error",
                    n
                  ), xt("load", n), c = o;
                  break;
                case "details":
                  xt("toggle", n), c = o;
                  break;
                case "input":
                  xr(n, o), c = ur(n, o), xt("invalid", n);
                  break;
                case "option":
                  c = o;
                  break;
                case "select":
                  n._wrapperState = { wasMultiple: !!o.multiple }, c = te({}, o, { value: void 0 }), xt("invalid", n);
                  break;
                case "textarea":
                  br(n, o), c = or(n, o), xt("invalid", n);
                  break;
                default:
                  c = o;
              }
              Jt(l, c), E = c;
              for (d in E) if (E.hasOwnProperty(d)) {
                var R = E[d];
                d === "style" ? qt(n, R) : d === "dangerouslySetInnerHTML" ? (R = R ? R.__html : void 0, R != null && Vl(n, R)) : d === "children" ? typeof R == "string" ? (l !== "textarea" || R !== "") && Z(n, R) : typeof R == "number" && Z(n, "" + R) : d !== "suppressContentEditableWarning" && d !== "suppressHydrationWarning" && d !== "autoFocus" && (Qe.hasOwnProperty(d) ? R != null && d === "onScroll" && xt("scroll", n) : R != null && Ve(n, d, R, m));
              }
              switch (l) {
                case "input":
                  zn(n), jl(n, o, !1);
                  break;
                case "textarea":
                  zn(n), Bn(n);
                  break;
                case "option":
                  o.value != null && n.setAttribute("value", "" + ut(o.value));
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
                  typeof c.onClick == "function" && (n.onclick = fl);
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
        return Hn(r), null;
      case 6:
        if (n && r.stateNode != null) Qv(n, r, n.memoizedProps, o);
        else {
          if (typeof o != "string" && r.stateNode === null) throw Error(_(166));
          if (l = au(ls.current), au(ri.current), _c(r)) {
            if (o = r.stateNode, l = r.memoizedProps, o[Za] = r, (d = o.nodeValue !== l) && (n = Lr, n !== null)) switch (n.tag) {
              case 3:
                Sc(o.nodeValue, l, (n.mode & 1) !== 0);
                break;
              case 5:
                n.memoizedProps.suppressHydrationWarning !== !0 && Sc(o.nodeValue, l, (n.mode & 1) !== 0);
            }
            d && (r.flags |= 4);
          } else o = (l.nodeType === 9 ? l : l.ownerDocument).createTextNode(o), o[Za] = r, r.stateNode = o;
        }
        return Hn(r), null;
      case 13:
        if (Yt(rn), o = r.memoizedState, n === null || n.memoizedState !== null && n.memoizedState.dehydrated !== null) {
          if (Xt && Mr !== null && r.mode & 1 && !(r.flags & 128)) ns(), yl(), r.flags |= 98560, d = !1;
          else if (d = _c(r), o !== null && o.dehydrated !== null) {
            if (n === null) {
              if (!d) throw Error(_(318));
              if (d = r.memoizedState, d = d !== null ? d.dehydrated : null, !d) throw Error(_(317));
              d[Za] = r;
            } else yl(), !(r.flags & 128) && (r.memoizedState = null), r.flags |= 4;
            Hn(r), d = !1;
          } else ga !== null && (mu(ga), ga = null), d = !0;
          if (!d) return r.flags & 65536 ? r : null;
        }
        return r.flags & 128 ? (r.lanes = l, r) : (o = o !== null, o !== (n !== null && n.memoizedState !== null) && o && (r.child.flags |= 8192, r.mode & 1 && (n === null || rn.current & 1 ? vn === 0 && (vn = 3) : Wd())), r.updateQueue !== null && (r.flags |= 4), Hn(r), null);
      case 4:
        return iu(), Tn(n, r), n === null && qu(r.stateNode.containerInfo), Hn(r), null;
      case 10:
        return Cd(r.type._context), Hn(r), null;
      case 17:
        return Sn(r.type) && eo(), Hn(r), null;
      case 19:
        if (Yt(rn), d = r.memoizedState, d === null) return Hn(r), null;
        if (o = (r.flags & 128) !== 0, m = d.rendering, m === null) if (o) Cs(d, !1);
        else {
          if (vn !== 0 || n !== null && n.flags & 128) for (n = r.child; n !== null; ) {
            if (m = Nc(n), m !== null) {
              for (r.flags |= 128, Cs(d, !1), o = m.updateQueue, o !== null && (r.updateQueue = o, r.flags |= 4), r.subtreeFlags = 0, o = l, l = r.child; l !== null; ) d = l, n = o, d.flags &= 14680066, m = d.alternate, m === null ? (d.childLanes = 0, d.lanes = n, d.child = null, d.subtreeFlags = 0, d.memoizedProps = null, d.memoizedState = null, d.updateQueue = null, d.dependencies = null, d.stateNode = null) : (d.childLanes = m.childLanes, d.lanes = m.lanes, d.child = m.child, d.subtreeFlags = 0, d.deletions = null, d.memoizedProps = m.memoizedProps, d.memoizedState = m.memoizedState, d.updateQueue = m.updateQueue, d.type = m.type, n = m.dependencies, d.dependencies = n === null ? null : { lanes: n.lanes, firstContext: n.firstContext }), l = l.sibling;
              return Se(rn, rn.current & 1 | 2), r.child;
            }
            n = n.sibling;
          }
          d.tail !== null && Ot() > so && (r.flags |= 128, o = !0, Cs(d, !1), r.lanes = 4194304);
        }
        else {
          if (!o) if (n = Nc(m), n !== null) {
            if (r.flags |= 128, o = !0, l = n.updateQueue, l !== null && (r.updateQueue = l, r.flags |= 4), Cs(d, !0), d.tail === null && d.tailMode === "hidden" && !m.alternate && !Xt) return Hn(r), null;
          } else 2 * Ot() - d.renderingStartTime > so && l !== 1073741824 && (r.flags |= 128, o = !0, Cs(d, !1), r.lanes = 4194304);
          d.isBackwards ? (m.sibling = r.child, r.child = m) : (l = d.last, l !== null ? l.sibling = m : r.child = m, d.last = m);
        }
        return d.tail !== null ? (r = d.tail, d.rendering = r, d.tail = r.sibling, d.renderingStartTime = Ot(), r.sibling = null, l = rn.current, Se(rn, o ? l & 1 | 2 : l & 1), r) : (Hn(r), null);
      case 22:
      case 23:
        return Qd(), o = r.memoizedState !== null, n !== null && n.memoizedState !== null !== o && (r.flags |= 8192), o && r.mode & 1 ? ea & 1073741824 && (Hn(r), r.subtreeFlags & 6 && (r.flags |= 8192)) : Hn(r), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(_(156, r.tag));
  }
  function ef(n, r) {
    switch (bc(r), r.tag) {
      case 1:
        return Sn(r.type) && eo(), n = r.flags, n & 65536 ? (r.flags = n & -65537 | 128, r) : null;
      case 3:
        return iu(), Yt(On), Yt(un), xe(), n = r.flags, n & 65536 && !(n & 128) ? (r.flags = n & -65537 | 128, r) : null;
      case 5:
        return Oc(r), null;
      case 13:
        if (Yt(rn), n = r.memoizedState, n !== null && n.dehydrated !== null) {
          if (r.alternate === null) throw Error(_(340));
          yl();
        }
        return n = r.flags, n & 65536 ? (r.flags = n & -65537 | 128, r) : null;
      case 19:
        return Yt(rn), null;
      case 4:
        return iu(), null;
      case 10:
        return Cd(r.type._context), null;
      case 22:
      case 23:
        return Qd(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var Rs = !1, ir = !1, uy = typeof WeakSet == "function" ? WeakSet : Set, ce = null;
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
  var Gv = !1;
  function qv(n, r) {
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
          var m = 0, E = -1, R = -1, z = 0, I = 0, W = n, Y = null;
          t: for (; ; ) {
            for (var le; W !== l || c !== 0 && W.nodeType !== 3 || (E = m + c), W !== d || o !== 0 && W.nodeType !== 3 || (R = m + o), W.nodeType === 3 && (m += W.nodeValue.length), (le = W.firstChild) !== null; )
              Y = W, W = le;
            for (; ; ) {
              if (W === n) break t;
              if (Y === l && ++z === c && (E = m), Y === d && ++I === o && (R = m), (le = W.nextSibling) !== null) break;
              W = Y, Y = W.parentNode;
            }
            W = le;
          }
          l = E === -1 || R === -1 ? null : { start: E, end: R };
        } else l = null;
      }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (Zl = { focusedElem: n, selectionRange: l }, pa = !1, ce = r; ce !== null; ) if (r = ce, n = r.child, (r.subtreeFlags & 1028) !== 0 && n !== null) n.return = r, ce = n;
    else for (; ce !== null; ) {
      r = ce;
      try {
        var de = r.alternate;
        if (r.flags & 1024) switch (r.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (de !== null) {
              var he = de.memoizedProps, hn = de.memoizedState, D = r.stateNode, w = D.getSnapshotBeforeUpdate(r.elementType === r.type ? he : ja(r.type, he), hn);
              D.__reactInternalSnapshotBeforeUpdate = w;
            }
            break;
          case 3:
            var N = r.stateNode.containerInfo;
            N.nodeType === 1 ? N.textContent = "" : N.nodeType === 9 && N.documentElement && N.removeChild(N.documentElement);
            break;
          case 5:
          case 6:
          case 4:
          case 17:
            break;
          default:
            throw Error(_(163));
        }
      } catch (Q) {
        Kt(r, r.return, Q);
      }
      if (n = r.sibling, n !== null) {
        n.return = r.return, ce = n;
        break;
      }
      ce = r.return;
    }
    return de = Gv, Gv = !1, de;
  }
  function Ts(n, r, l) {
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
  function jd(n) {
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
    r !== null && (n.alternate = null, nf(r)), n.child = null, n.deletions = null, n.sibling = null, n.tag === 5 && (r = n.stateNode, r !== null && (delete r[Za], delete r[Jo], delete r[es], delete r[Ju], delete r[iy])), n.stateNode = null, n.return = null, n.dependencies = null, n.memoizedProps = null, n.memoizedState = null, n.pendingProps = null, n.stateNode = null, n.updateQueue = null;
  }
  function xs(n) {
    return n.tag === 5 || n.tag === 3 || n.tag === 4;
  }
  function Ui(n) {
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
    if (o === 5 || o === 6) n = n.stateNode, r ? l.nodeType === 8 ? l.parentNode.insertBefore(n, r) : l.insertBefore(n, r) : (l.nodeType === 8 ? (r = l.parentNode, r.insertBefore(n, l)) : (r = l, r.appendChild(n)), l = l._reactRootContainer, l != null || r.onclick !== null || (r.onclick = fl));
    else if (o !== 4 && (n = n.child, n !== null)) for (ii(n, r, l), n = n.sibling; n !== null; ) ii(n, r, l), n = n.sibling;
  }
  function li(n, r, l) {
    var o = n.tag;
    if (o === 5 || o === 6) n = n.stateNode, r ? l.insertBefore(n, r) : l.appendChild(n);
    else if (o !== 4 && (n = n.child, n !== null)) for (li(n, r, l), n = n.sibling; n !== null; ) li(n, r, l), n = n.sibling;
  }
  var pn = null, pr = !1;
  function vr(n, r, l) {
    for (l = l.child; l !== null; ) Xv(n, r, l), l = l.sibling;
  }
  function Xv(n, r, l) {
    if (Dr && typeof Dr.onCommitFiberUnmount == "function") try {
      Dr.onCommitFiberUnmount(nl, l);
    } catch {
    }
    switch (l.tag) {
      case 5:
        ir || lo(l, r);
      case 6:
        var o = pn, c = pr;
        pn = null, vr(n, r, l), pn = o, pr = c, pn !== null && (pr ? (n = pn, l = l.stateNode, n.nodeType === 8 ? n.parentNode.removeChild(l) : n.removeChild(l)) : pn.removeChild(l.stateNode));
        break;
      case 18:
        pn !== null && (pr ? (n = pn, l = l.stateNode, n.nodeType === 8 ? Zu(n.parentNode, l) : n.nodeType === 1 && Zu(n, l), za(n)) : Zu(pn, l.stateNode));
        break;
      case 4:
        o = pn, c = pr, pn = l.stateNode.containerInfo, pr = !0, vr(n, r, l), pn = o, pr = c;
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
        vr(n, r, l);
        break;
      case 1:
        if (!ir && (lo(l, r), o = l.stateNode, typeof o.componentWillUnmount == "function")) try {
          o.props = l.memoizedProps, o.state = l.memoizedState, o.componentWillUnmount();
        } catch (E) {
          Kt(l, r, E);
        }
        vr(n, r, l);
        break;
      case 21:
        vr(n, r, l);
        break;
      case 22:
        l.mode & 1 ? (ir = (o = ir) || l.memoizedState !== null, vr(n, r, l), ir = o) : vr(n, r, l);
        break;
      default:
        vr(n, r, l);
    }
  }
  function Kv(n) {
    var r = n.updateQueue;
    if (r !== null) {
      n.updateQueue = null;
      var l = n.stateNode;
      l === null && (l = n.stateNode = new uy()), r.forEach(function(o) {
        var c = lh.bind(null, n, o);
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
              pn = E.stateNode, pr = !1;
              break e;
            case 3:
              pn = E.stateNode.containerInfo, pr = !0;
              break e;
            case 4:
              pn = E.stateNode.containerInfo, pr = !0;
              break e;
          }
          E = E.return;
        }
        if (pn === null) throw Error(_(160));
        Xv(d, m, c), pn = null, pr = !1;
        var R = c.alternate;
        R !== null && (R.return = null), c.return = null;
      } catch (z) {
        Kt(c, r, z);
      }
    }
    if (r.subtreeFlags & 12854) for (r = r.child; r !== null; ) Vd(r, n), r = r.sibling;
  }
  function Vd(n, r) {
    var l = n.alternate, o = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (Va(r, n), Fr(n), o & 4) {
          try {
            Ts(3, n, n.return), ws(3, n);
          } catch (he) {
            Kt(n, n.return, he);
          }
          try {
            Ts(5, n, n.return);
          } catch (he) {
            Kt(n, n.return, he);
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
            Z(c, "");
          } catch (he) {
            Kt(n, n.return, he);
          }
        }
        if (o & 4 && (c = n.stateNode, c != null)) {
          var d = n.memoizedProps, m = l !== null ? l.memoizedProps : d, E = n.type, R = n.updateQueue;
          if (n.updateQueue = null, R !== null) try {
            E === "input" && d.type === "radio" && d.name != null && Ir(c, d), nr(E, m);
            var z = nr(E, d);
            for (m = 0; m < R.length; m += 2) {
              var I = R[m], W = R[m + 1];
              I === "style" ? qt(c, W) : I === "dangerouslySetInnerHTML" ? Vl(c, W) : I === "children" ? Z(c, W) : Ve(c, I, W, z);
            }
            switch (E) {
              case "input":
                Na(c, d);
                break;
              case "textarea":
                mi(c, d);
                break;
              case "select":
                var Y = c._wrapperState.wasMultiple;
                c._wrapperState.wasMultiple = !!d.multiple;
                var le = d.value;
                le != null ? Dn(c, !!d.multiple, le, !1) : Y !== !!d.multiple && (d.defaultValue != null ? Dn(
                  c,
                  !!d.multiple,
                  d.defaultValue,
                  !0
                ) : Dn(c, !!d.multiple, d.multiple ? [] : "", !1));
            }
            c[Jo] = d;
          } catch (he) {
            Kt(n, n.return, he);
          }
        }
        break;
      case 6:
        if (Va(r, n), Fr(n), o & 4) {
          if (n.stateNode === null) throw Error(_(162));
          c = n.stateNode, d = n.memoizedProps;
          try {
            c.nodeValue = d;
          } catch (he) {
            Kt(n, n.return, he);
          }
        }
        break;
      case 3:
        if (Va(r, n), Fr(n), o & 4 && l !== null && l.memoizedState.isDehydrated) try {
          za(r.containerInfo);
        } catch (he) {
          Kt(n, n.return, he);
        }
        break;
      case 4:
        Va(r, n), Fr(n);
        break;
      case 13:
        Va(r, n), Fr(n), c = n.child, c.flags & 8192 && (d = c.memoizedState !== null, c.stateNode.isHidden = d, !d || c.alternate !== null && c.alternate.memoizedState !== null || ($d = Ot())), o & 4 && Kv(n);
        break;
      case 22:
        if (I = l !== null && l.memoizedState !== null, n.mode & 1 ? (ir = (z = ir) || I, Va(r, n), ir = z) : Va(r, n), Fr(n), o & 8192) {
          if (z = n.memoizedState !== null, (n.stateNode.isHidden = z) && !I && n.mode & 1) for (ce = n, I = n.child; I !== null; ) {
            for (W = ce = I; ce !== null; ) {
              switch (Y = ce, le = Y.child, Y.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Ts(4, Y, Y.return);
                  break;
                case 1:
                  lo(Y, Y.return);
                  var de = Y.stateNode;
                  if (typeof de.componentWillUnmount == "function") {
                    o = Y, l = Y.return;
                    try {
                      r = o, de.props = r.memoizedProps, de.state = r.memoizedState, de.componentWillUnmount();
                    } catch (he) {
                      Kt(o, l, he);
                    }
                  }
                  break;
                case 5:
                  lo(Y, Y.return);
                  break;
                case 22:
                  if (Y.memoizedState !== null) {
                    bs(W);
                    continue;
                  }
              }
              le !== null ? (le.return = Y, ce = le) : bs(W);
            }
            I = I.sibling;
          }
          e: for (I = null, W = n; ; ) {
            if (W.tag === 5) {
              if (I === null) {
                I = W;
                try {
                  c = W.stateNode, z ? (d = c.style, typeof d.setProperty == "function" ? d.setProperty("display", "none", "important") : d.display = "none") : (E = W.stateNode, R = W.memoizedProps.style, m = R != null && R.hasOwnProperty("display") ? R.display : null, E.style.display = kt("display", m));
                } catch (he) {
                  Kt(n, n.return, he);
                }
              }
            } else if (W.tag === 6) {
              if (I === null) try {
                W.stateNode.nodeValue = z ? "" : W.memoizedProps;
              } catch (he) {
                Kt(n, n.return, he);
              }
            } else if ((W.tag !== 22 && W.tag !== 23 || W.memoizedState === null || W === n) && W.child !== null) {
              W.child.return = W, W = W.child;
              continue;
            }
            if (W === n) break e;
            for (; W.sibling === null; ) {
              if (W.return === null || W.return === n) break e;
              I === W && (I = null), W = W.return;
            }
            I === W && (I = null), W.sibling.return = W.return, W = W.sibling;
          }
        }
        break;
      case 19:
        Va(r, n), Fr(n), o & 4 && Kv(n);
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
          throw Error(_(160));
        }
        switch (o.tag) {
          case 5:
            var c = o.stateNode;
            o.flags & 32 && (Z(c, ""), o.flags &= -33);
            var d = Ui(n);
            li(n, d, c);
            break;
          case 3:
          case 4:
            var m = o.stateNode.containerInfo, E = Ui(n);
            ii(n, E, m);
            break;
          default:
            throw Error(_(161));
        }
      } catch (R) {
        Kt(n, n.return, R);
      }
      n.flags &= -3;
    }
    r & 4096 && (n.flags &= -4097);
  }
  function oy(n, r, l) {
    ce = n, Bd(n);
  }
  function Bd(n, r, l) {
    for (var o = (n.mode & 1) !== 0; ce !== null; ) {
      var c = ce, d = c.child;
      if (c.tag === 22 && o) {
        var m = c.memoizedState !== null || Rs;
        if (!m) {
          var E = c.alternate, R = E !== null && E.memoizedState !== null || ir;
          E = Rs;
          var z = ir;
          if (Rs = m, (ir = R) && !z) for (ce = c; ce !== null; ) m = ce, R = m.child, m.tag === 22 && m.memoizedState !== null ? Pd(c) : R !== null ? (R.return = m, ce = R) : Pd(c);
          for (; d !== null; ) ce = d, Bd(d), d = d.sibling;
          ce = c, Rs = E, ir = z;
        }
        Zv(n);
      } else c.subtreeFlags & 8772 && d !== null ? (d.return = c, ce = d) : Zv(n);
    }
  }
  function Zv(n) {
    for (; ce !== null; ) {
      var r = ce;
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
              d !== null && bd(r, d, o);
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
                bd(r, m, l);
              }
              break;
            case 5:
              var E = r.stateNode;
              if (l === null && r.flags & 4) {
                l = E;
                var R = r.memoizedProps;
                switch (r.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    R.autoFocus && l.focus();
                    break;
                  case "img":
                    R.src && (l.src = R.src);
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
                var z = r.alternate;
                if (z !== null) {
                  var I = z.memoizedState;
                  if (I !== null) {
                    var W = I.dehydrated;
                    W !== null && za(W);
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
              throw Error(_(163));
          }
          ir || r.flags & 512 && jd(r);
        } catch (Y) {
          Kt(r, r.return, Y);
        }
      }
      if (r === n) {
        ce = null;
        break;
      }
      if (l = r.sibling, l !== null) {
        l.return = r.return, ce = l;
        break;
      }
      ce = r.return;
    }
  }
  function bs(n) {
    for (; ce !== null; ) {
      var r = ce;
      if (r === n) {
        ce = null;
        break;
      }
      var l = r.sibling;
      if (l !== null) {
        l.return = r.return, ce = l;
        break;
      }
      ce = r.return;
    }
  }
  function Pd(n) {
    for (; ce !== null; ) {
      var r = ce;
      try {
        switch (r.tag) {
          case 0:
          case 11:
          case 15:
            var l = r.return;
            try {
              ws(4, r);
            } catch (R) {
              Kt(r, l, R);
            }
            break;
          case 1:
            var o = r.stateNode;
            if (typeof o.componentDidMount == "function") {
              var c = r.return;
              try {
                o.componentDidMount();
              } catch (R) {
                Kt(r, c, R);
              }
            }
            var d = r.return;
            try {
              jd(r);
            } catch (R) {
              Kt(r, d, R);
            }
            break;
          case 5:
            var m = r.return;
            try {
              jd(r);
            } catch (R) {
              Kt(r, m, R);
            }
        }
      } catch (R) {
        Kt(r, r.return, R);
      }
      if (r === n) {
        ce = null;
        break;
      }
      var E = r.sibling;
      if (E !== null) {
        E.return = r.return, ce = E;
        break;
      }
      ce = r.return;
    }
  }
  var sy = Math.ceil, Rl = Ge.ReactCurrentDispatcher, vu = Ge.ReactCurrentOwner, In = Ge.ReactCurrentBatchConfig, dt = 0, Ln = null, wn = null, Qn = 0, ea = 0, uo = ma(0), vn = 0, _s = null, ui = 0, oo = 0, rf = 0, Ds = null, Hr = null, $d = 0, so = 1 / 0, ta = null, co = !1, hu = null, Tl = null, af = !1, Ai = null, ks = 0, wl = 0, fo = null, Os = -1, lr = 0;
  function xn() {
    return dt & 6 ? Ot() : Os !== -1 ? Os : Os = Ot();
  }
  function oi(n) {
    return n.mode & 1 ? dt & 2 && Qn !== 0 ? Qn & -Qn : ly.transition !== null ? (lr === 0 && (lr = Fu()), lr) : (n = St, n !== 0 || (n = window.event, n = n === void 0 ? 16 : Yu(n.type)), n) : 1;
  }
  function hr(n, r, l, o) {
    if (50 < wl) throw wl = 0, fo = null, Error(_(185));
    Ti(n, l, o), (!(dt & 2) || n !== Ln) && (n === Ln && (!(dt & 2) && (oo |= l), vn === 4 && Ba(n, Qn)), jr(n, o), l === 1 && dt === 0 && !(r.mode & 1) && (so = Ot() + 500, to && ei()));
  }
  function jr(n, r) {
    var l = n.callbackNode;
    $l(n, r);
    var o = Ma(n, n === Ln ? Qn : 0);
    if (o === 0) l !== null && rc(l), n.callbackNode = null, n.callbackPriority = 0;
    else if (r = o & -o, n.callbackPriority !== r) {
      if (l != null && rc(l), r === 1) n.tag === 0 ? pl(Yd.bind(null, n)) : wc(Yd.bind(null, n)), Ku(function() {
        !(dt & 6) && ei();
      }), l = null;
      else {
        switch (ju(o)) {
          case 1:
            l = Ri;
            break;
          case 4:
            l = Fo;
            break;
          case 16:
            l = Pl;
            break;
          case 536870912:
            l = zu;
            break;
          default:
            l = Pl;
        }
        l = oh(l, lf.bind(null, n));
      }
      n.callbackPriority = r, n.callbackNode = l;
    }
  }
  function lf(n, r) {
    if (Os = -1, lr = 0, dt & 6) throw Error(_(327));
    var l = n.callbackNode;
    if (po() && n.callbackNode !== l) return null;
    var o = Ma(n, n === Ln ? Qn : 0);
    if (o === 0) return null;
    if (o & 30 || o & n.expiredLanes || r) r = uf(n, o);
    else {
      r = o;
      var c = dt;
      dt |= 2;
      var d = eh();
      (Ln !== n || Qn !== r) && (ta = null, so = Ot() + 500, Fi(n, r));
      do
        try {
          th();
          break;
        } catch (E) {
          Jv(n, E);
        }
      while (!0);
      Ed(), Rl.current = d, dt = c, wn !== null ? r = 0 : (Ln = null, Qn = 0, r = vn);
    }
    if (r !== 0) {
      if (r === 2 && (c = al(n), c !== 0 && (o = c, r = Ns(n, c))), r === 1) throw l = _s, Fi(n, 0), Ba(n, o), jr(n, Ot()), l;
      if (r === 6) Ba(n, o);
      else {
        if (c = n.current.alternate, !(o & 30) && !cy(c) && (r = uf(n, o), r === 2 && (d = al(n), d !== 0 && (o = d, r = Ns(n, d))), r === 1)) throw l = _s, Fi(n, 0), Ba(n, o), jr(n, Ot()), l;
        switch (n.finishedWork = c, n.finishedLanes = o, r) {
          case 0:
          case 1:
            throw Error(_(345));
          case 2:
            gu(n, Hr, ta);
            break;
          case 3:
            if (Ba(n, o), (o & 130023424) === o && (r = $d + 500 - Ot(), 10 < r)) {
              if (Ma(n, 0) !== 0) break;
              if (c = n.suspendedLanes, (c & o) !== o) {
                xn(), n.pingedLanes |= n.suspendedLanes & c;
                break;
              }
              n.timeoutHandle = Cc(gu.bind(null, n, Hr, ta), r);
              break;
            }
            gu(n, Hr, ta);
            break;
          case 4:
            if (Ba(n, o), (o & 4194240) === o) break;
            for (r = n.eventTimes, c = -1; 0 < o; ) {
              var m = 31 - sr(o);
              d = 1 << m, m = r[m], m > c && (c = m), o &= ~d;
            }
            if (o = c, o = Ot() - o, o = (120 > o ? 120 : 480 > o ? 480 : 1080 > o ? 1080 : 1920 > o ? 1920 : 3e3 > o ? 3e3 : 4320 > o ? 4320 : 1960 * sy(o / 1960)) - o, 10 < o) {
              n.timeoutHandle = Cc(gu.bind(null, n, Hr, ta), o);
              break;
            }
            gu(n, Hr, ta);
            break;
          case 5:
            gu(n, Hr, ta);
            break;
          default:
            throw Error(_(329));
        }
      }
    }
    return jr(n, Ot()), n.callbackNode === l ? lf.bind(null, n) : null;
  }
  function Ns(n, r) {
    var l = Ds;
    return n.current.memoizedState.isDehydrated && (Fi(n, r).flags |= 256), n = uf(n, r), n !== 2 && (r = Hr, Hr = l, r !== null && mu(r)), n;
  }
  function mu(n) {
    Hr === null ? Hr = n : Hr.push.apply(Hr, n);
  }
  function cy(n) {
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
  function Ba(n, r) {
    for (r &= ~rf, r &= ~oo, n.suspendedLanes |= r, n.pingedLanes &= ~r, n = n.expirationTimes; 0 < r; ) {
      var l = 31 - sr(r), o = 1 << l;
      n[l] = -1, r &= ~o;
    }
  }
  function Yd(n) {
    if (dt & 6) throw Error(_(327));
    po();
    var r = Ma(n, 0);
    if (!(r & 1)) return jr(n, Ot()), null;
    var l = uf(n, r);
    if (n.tag !== 0 && l === 2) {
      var o = al(n);
      o !== 0 && (r = o, l = Ns(n, o));
    }
    if (l === 1) throw l = _s, Fi(n, 0), Ba(n, r), jr(n, Ot()), l;
    if (l === 6) throw Error(_(345));
    return n.finishedWork = n.current.alternate, n.finishedLanes = r, gu(n, Hr, ta), jr(n, Ot()), null;
  }
  function Id(n, r) {
    var l = dt;
    dt |= 1;
    try {
      return n(r);
    } finally {
      dt = l, dt === 0 && (so = Ot() + 500, to && ei());
    }
  }
  function yu(n) {
    Ai !== null && Ai.tag === 0 && !(dt & 6) && po();
    var r = dt;
    dt |= 1;
    var l = In.transition, o = St;
    try {
      if (In.transition = null, St = 1, n) return n();
    } finally {
      St = o, In.transition = l, dt = r, !(dt & 6) && ei();
    }
  }
  function Qd() {
    ea = uo.current, Yt(uo);
  }
  function Fi(n, r) {
    n.finishedWork = null, n.finishedLanes = 0;
    var l = n.timeoutHandle;
    if (l !== -1 && (n.timeoutHandle = -1, hd(l)), wn !== null) for (l = wn.return; l !== null; ) {
      var o = l;
      switch (bc(o), o.tag) {
        case 1:
          o = o.type.childContextTypes, o != null && eo();
          break;
        case 3:
          iu(), Yt(On), Yt(un), xe();
          break;
        case 5:
          Oc(o);
          break;
        case 4:
          iu();
          break;
        case 13:
          Yt(rn);
          break;
        case 19:
          Yt(rn);
          break;
        case 10:
          Cd(o.type._context);
          break;
        case 22:
        case 23:
          Qd();
      }
      l = l.return;
    }
    if (Ln = n, wn = n = xl(n.current, null), Qn = ea = r, vn = 0, _s = null, rf = oo = ui = 0, Hr = Ds = null, ru !== null) {
      for (r = 0; r < ru.length; r++) if (l = ru[r], o = l.interleaved, o !== null) {
        l.interleaved = null;
        var c = o.next, d = l.pending;
        if (d !== null) {
          var m = d.next;
          d.next = c, o.next = m;
        }
        l.pending = o;
      }
      ru = null;
    }
    return n;
  }
  function Jv(n, r) {
    do {
      var l = wn;
      try {
        if (Ed(), Xe.current = fu, Lc) {
          for (var o = Ct.memoizedState; o !== null; ) {
            var c = o.queue;
            c !== null && (c.pending = null), o = o.next;
          }
          Lc = !1;
        }
        if (Ut = 0, Fn = Cn = Ct = null, os = !1, lu = 0, vu.current = null, l === null || l.return === null) {
          vn = 1, _s = r, wn = null;
          break;
        }
        e: {
          var d = n, m = l.return, E = l, R = r;
          if (r = Qn, E.flags |= 32768, R !== null && typeof R == "object" && typeof R.then == "function") {
            var z = R, I = E, W = I.tag;
            if (!(I.mode & 1) && (W === 0 || W === 11 || W === 15)) {
              var Y = I.alternate;
              Y ? (I.updateQueue = Y.updateQueue, I.memoizedState = Y.memoizedState, I.lanes = Y.lanes) : (I.updateQueue = null, I.memoizedState = null);
            }
            var le = Vv(m);
            if (le !== null) {
              le.flags &= -257, Cl(le, m, E, d, r), le.mode & 1 && zd(d, z, r), r = le, R = z;
              var de = r.updateQueue;
              if (de === null) {
                var he = /* @__PURE__ */ new Set();
                he.add(R), r.updateQueue = he;
              } else de.add(R);
              break e;
            } else {
              if (!(r & 1)) {
                zd(d, z, r), Wd();
                break e;
              }
              R = Error(_(426));
            }
          } else if (Xt && E.mode & 1) {
            var hn = Vv(m);
            if (hn !== null) {
              !(hn.flags & 65536) && (hn.flags |= 256), Cl(hn, m, E, d, r), Li(du(R, E));
              break e;
            }
          }
          d = R = du(R, E), vn !== 4 && (vn = 2), Ds === null ? Ds = [d] : Ds.push(d), d = m;
          do {
            switch (d.tag) {
              case 3:
                d.flags |= 65536, r &= -r, d.lanes |= r;
                var D = jv(d, R, r);
                zv(d, D);
                break e;
              case 1:
                E = R;
                var w = d.type, N = d.stateNode;
                if (!(d.flags & 128) && (typeof w.getDerivedStateFromError == "function" || N !== null && typeof N.componentDidCatch == "function" && (Tl === null || !Tl.has(N)))) {
                  d.flags |= 65536, r &= -r, d.lanes |= r;
                  var Q = Md(d, E, r);
                  zv(d, Q);
                  break e;
                }
            }
            d = d.return;
          } while (d !== null);
        }
        rh(l);
      } catch (pe) {
        r = pe, wn === l && l !== null && (wn = l = l.return);
        continue;
      }
      break;
    } while (!0);
  }
  function eh() {
    var n = Rl.current;
    return Rl.current = fu, n === null ? fu : n;
  }
  function Wd() {
    (vn === 0 || vn === 3 || vn === 2) && (vn = 4), Ln === null || !(ui & 268435455) && !(oo & 268435455) || Ba(Ln, Qn);
  }
  function uf(n, r) {
    var l = dt;
    dt |= 2;
    var o = eh();
    (Ln !== n || Qn !== r) && (ta = null, Fi(n, r));
    do
      try {
        fy();
        break;
      } catch (c) {
        Jv(n, c);
      }
    while (!0);
    if (Ed(), dt = l, Rl.current = o, wn !== null) throw Error(_(261));
    return Ln = null, Qn = 0, vn;
  }
  function fy() {
    for (; wn !== null; ) nh(wn);
  }
  function th() {
    for (; wn !== null && !ac(); ) nh(wn);
  }
  function nh(n) {
    var r = uh(n.alternate, n, ea);
    n.memoizedProps = n.pendingProps, r === null ? rh(n) : wn = r, vu.current = null;
  }
  function rh(n) {
    var r = n;
    do {
      var l = r.alternate;
      if (n = r.return, r.flags & 32768) {
        if (l = ef(l, r), l !== null) {
          l.flags &= 32767, wn = l;
          return;
        }
        if (n !== null) n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null;
        else {
          vn = 6, wn = null;
          return;
        }
      } else if (l = Wv(l, r, ea), l !== null) {
        wn = l;
        return;
      }
      if (r = r.sibling, r !== null) {
        wn = r;
        return;
      }
      wn = r = n;
    } while (r !== null);
    vn === 0 && (vn = 5);
  }
  function gu(n, r, l) {
    var o = St, c = In.transition;
    try {
      In.transition = null, St = 1, dy(n, r, l, o);
    } finally {
      In.transition = c, St = o;
    }
    return null;
  }
  function dy(n, r, l, o) {
    do
      po();
    while (Ai !== null);
    if (dt & 6) throw Error(_(327));
    l = n.finishedWork;
    var c = n.finishedLanes;
    if (l === null) return null;
    if (n.finishedWork = null, n.finishedLanes = 0, l === n.current) throw Error(_(177));
    n.callbackNode = null, n.callbackPriority = 0;
    var d = l.lanes | l.childLanes;
    if (Gf(n, d), n === Ln && (wn = Ln = null, Qn = 0), !(l.subtreeFlags & 2064) && !(l.flags & 2064) || af || (af = !0, oh(Pl, function() {
      return po(), null;
    })), d = (l.flags & 15990) !== 0, l.subtreeFlags & 15990 || d) {
      d = In.transition, In.transition = null;
      var m = St;
      St = 1;
      var E = dt;
      dt |= 4, vu.current = null, qv(n, l), Vd(l, n), Wu(Zl), pa = !!Zo, Zl = Zo = null, n.current = l, oy(l), Wf(), dt = E, St = m, In.transition = d;
    } else n.current = l;
    if (af && (af = !1, Ai = n, ks = c), d = n.pendingLanes, d === 0 && (Tl = null), Ho(l.stateNode), jr(n, Ot()), r !== null) for (o = n.onRecoverableError, l = 0; l < r.length; l++) c = r[l], o(c.value, { componentStack: c.stack, digest: c.digest });
    if (co) throw co = !1, n = hu, hu = null, n;
    return ks & 1 && n.tag !== 0 && po(), d = n.pendingLanes, d & 1 ? n === fo ? wl++ : (wl = 0, fo = n) : wl = 0, ei(), null;
  }
  function po() {
    if (Ai !== null) {
      var n = ju(ks), r = In.transition, l = St;
      try {
        if (In.transition = null, St = 16 > n ? 16 : n, Ai === null) var o = !1;
        else {
          if (n = Ai, Ai = null, ks = 0, dt & 6) throw Error(_(331));
          var c = dt;
          for (dt |= 4, ce = n.current; ce !== null; ) {
            var d = ce, m = d.child;
            if (ce.flags & 16) {
              var E = d.deletions;
              if (E !== null) {
                for (var R = 0; R < E.length; R++) {
                  var z = E[R];
                  for (ce = z; ce !== null; ) {
                    var I = ce;
                    switch (I.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Ts(8, I, d);
                    }
                    var W = I.child;
                    if (W !== null) W.return = I, ce = W;
                    else for (; ce !== null; ) {
                      I = ce;
                      var Y = I.sibling, le = I.return;
                      if (nf(I), I === z) {
                        ce = null;
                        break;
                      }
                      if (Y !== null) {
                        Y.return = le, ce = Y;
                        break;
                      }
                      ce = le;
                    }
                  }
                }
                var de = d.alternate;
                if (de !== null) {
                  var he = de.child;
                  if (he !== null) {
                    de.child = null;
                    do {
                      var hn = he.sibling;
                      he.sibling = null, he = hn;
                    } while (he !== null);
                  }
                }
                ce = d;
              }
            }
            if (d.subtreeFlags & 2064 && m !== null) m.return = d, ce = m;
            else e: for (; ce !== null; ) {
              if (d = ce, d.flags & 2048) switch (d.tag) {
                case 0:
                case 11:
                case 15:
                  Ts(9, d, d.return);
              }
              var D = d.sibling;
              if (D !== null) {
                D.return = d.return, ce = D;
                break e;
              }
              ce = d.return;
            }
          }
          var w = n.current;
          for (ce = w; ce !== null; ) {
            m = ce;
            var N = m.child;
            if (m.subtreeFlags & 2064 && N !== null) N.return = m, ce = N;
            else e: for (m = w; ce !== null; ) {
              if (E = ce, E.flags & 2048) try {
                switch (E.tag) {
                  case 0:
                  case 11:
                  case 15:
                    ws(9, E);
                }
              } catch (pe) {
                Kt(E, E.return, pe);
              }
              if (E === m) {
                ce = null;
                break e;
              }
              var Q = E.sibling;
              if (Q !== null) {
                Q.return = E.return, ce = Q;
                break e;
              }
              ce = E.return;
            }
          }
          if (dt = c, ei(), Dr && typeof Dr.onPostCommitFiberRoot == "function") try {
            Dr.onPostCommitFiberRoot(nl, n);
          } catch {
          }
          o = !0;
        }
        return o;
      } finally {
        St = l, In.transition = r;
      }
    }
    return !1;
  }
  function ah(n, r, l) {
    r = du(l, r), r = jv(n, r, 1), n = gl(n, r, 1), r = xn(), n !== null && (Ti(n, 1, r), jr(n, r));
  }
  function Kt(n, r, l) {
    if (n.tag === 3) ah(n, n, l);
    else for (; r !== null; ) {
      if (r.tag === 3) {
        ah(r, n, l);
        break;
      } else if (r.tag === 1) {
        var o = r.stateNode;
        if (typeof r.type.getDerivedStateFromError == "function" || typeof o.componentDidCatch == "function" && (Tl === null || !Tl.has(o))) {
          n = du(l, n), n = Md(r, n, 1), r = gl(r, n, 1), n = xn(), r !== null && (Ti(r, 1, n), jr(r, n));
          break;
        }
      }
      r = r.return;
    }
  }
  function py(n, r, l) {
    var o = n.pingCache;
    o !== null && o.delete(r), r = xn(), n.pingedLanes |= n.suspendedLanes & l, Ln === n && (Qn & l) === l && (vn === 4 || vn === 3 && (Qn & 130023424) === Qn && 500 > Ot() - $d ? Fi(n, 0) : rf |= l), jr(n, r);
  }
  function ih(n, r) {
    r === 0 && (n.mode & 1 ? (r = qr, qr <<= 1, !(qr & 130023424) && (qr = 4194304)) : r = 1);
    var l = xn();
    n = Zr(n, r), n !== null && (Ti(n, r, l), jr(n, l));
  }
  function vy(n) {
    var r = n.memoizedState, l = 0;
    r !== null && (l = r.retryLane), ih(n, l);
  }
  function lh(n, r) {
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
        throw Error(_(314));
    }
    o !== null && o.delete(r), ih(n, l);
  }
  var uh;
  uh = function(n, r, l) {
    if (n !== null) if (n.memoizedProps !== r.pendingProps || On.current) Rn = !0;
    else {
      if (!(n.lanes & l) && !(r.flags & 128)) return Rn = !1, Es(n, r, l);
      Rn = !!(n.flags & 131072);
    }
    else Rn = !1, Xt && r.flags & 1048576 && Ov(r, Ni, r.index);
    switch (r.lanes = 0, r.tag) {
      case 2:
        var o = r.type;
        Ea(n, r), n = r.pendingProps;
        var c = Nr(r, un.current);
        nn(r, l), c = Sl(null, r, o, n, c, l);
        var d = Ha();
        return r.flags |= 1, typeof c == "object" && c !== null && typeof c.render == "function" && c.$$typeof === void 0 ? (r.tag = 1, r.memoizedState = null, r.updateQueue = null, Sn(o) ? (d = !0, An(r)) : d = !1, r.memoizedState = c.state !== null && c.state !== void 0 ? c.state : null, xd(r), c.updater = qc, r.stateNode = c, c._reactInternals = r, hs(r, o, n, l), r = gs(null, r, o, !0, d, l)) : (r.tag = 0, Xt && d && xc(r), Yn(null, r, c, l), r = r.child), r;
      case 16:
        o = r.elementType;
        e: {
          switch (Ea(n, r), n = r.pendingProps, c = o._init, o = c(o._payload), r.type = o, c = r.tag = my(o), n = ja(o, n), c) {
            case 0:
              r = Bv(null, r, o, n, l);
              break e;
            case 1:
              r = Pv(null, r, o, n, l);
              break e;
            case 11:
              r = Ar(null, r, o, n, l);
              break e;
            case 14:
              r = pu(null, r, o, ja(o.type, n), l);
              break e;
          }
          throw Error(_(
            306,
            o,
            ""
          ));
        }
        return r;
      case 0:
        return o = r.type, c = r.pendingProps, c = r.elementType === o ? c : ja(o, c), Bv(n, r, o, c, l);
      case 1:
        return o = r.type, c = r.pendingProps, c = r.elementType === o ? c : ja(o, c), Pv(n, r, o, c, l);
      case 3:
        e: {
          if (io(r), n === null) throw Error(_(387));
          o = r.pendingProps, d = r.memoizedState, c = d.element, Mv(n, r), rs(r, o, null, l);
          var m = r.memoizedState;
          if (o = m.element, d.isDehydrated) if (d = { element: o, isDehydrated: !1, cache: m.cache, pendingSuspenseBoundaries: m.pendingSuspenseBoundaries, transitions: m.transitions }, r.updateQueue.baseState = d, r.memoizedState = d, r.flags & 256) {
            c = du(Error(_(423)), r), r = $v(n, r, o, l, c);
            break e;
          } else if (o !== c) {
            c = du(Error(_(424)), r), r = $v(n, r, o, l, c);
            break e;
          } else for (Mr = Ka(r.stateNode.containerInfo.firstChild), Lr = r, Xt = !0, ga = null, l = ne(r, null, o, l), r.child = l; l; ) l.flags = l.flags & -3 | 4096, l = l.sibling;
          else {
            if (yl(), o === c) {
              r = Ca(n, r, l);
              break e;
            }
            Yn(n, r, o, l);
          }
          r = r.child;
        }
        return r;
      case 5:
        return Uv(r), n === null && gd(r), o = r.type, c = r.pendingProps, d = n !== null ? n.memoizedProps : null, m = c.children, Ec(o, c) ? m = null : d !== null && Ec(o, d) && (r.flags |= 32), Ud(n, r), Yn(n, r, m, l), r.child;
      case 6:
        return n === null && gd(r), null;
      case 13:
        return Jc(n, r, l);
      case 4:
        return _d(r, r.stateNode.containerInfo), o = r.pendingProps, n === null ? r.child = fn(r, null, o, l) : Yn(n, r, o, l), r.child;
      case 11:
        return o = r.type, c = r.pendingProps, c = r.elementType === o ? c : ja(o, c), Ar(n, r, o, c, l);
      case 7:
        return Yn(n, r, r.pendingProps, l), r.child;
      case 8:
        return Yn(n, r, r.pendingProps.children, l), r.child;
      case 12:
        return Yn(n, r, r.pendingProps.children, l), r.child;
      case 10:
        e: {
          if (o = r.type._context, c = r.pendingProps, d = r.memoizedProps, m = c.value, Se(Kr, o._currentValue), o._currentValue = m, d !== null) if (Aa(d.value, m)) {
            if (d.children === c.children && !On.current) {
              r = Ca(n, r, l);
              break e;
            }
          } else for (d = r.child, d !== null && (d.return = r); d !== null; ) {
            var E = d.dependencies;
            if (E !== null) {
              m = d.child;
              for (var R = E.firstContext; R !== null; ) {
                if (R.context === o) {
                  if (d.tag === 1) {
                    R = Mi(-1, l & -l), R.tag = 2;
                    var z = d.updateQueue;
                    if (z !== null) {
                      z = z.shared;
                      var I = z.pending;
                      I === null ? R.next = R : (R.next = I.next, I.next = R), z.pending = R;
                    }
                  }
                  d.lanes |= l, R = d.alternate, R !== null && (R.lanes |= l), Rd(
                    d.return,
                    l,
                    r
                  ), E.lanes |= l;
                  break;
                }
                R = R.next;
              }
            } else if (d.tag === 10) m = d.type === r.type ? null : d.child;
            else if (d.tag === 18) {
              if (m = d.return, m === null) throw Error(_(341));
              m.lanes |= l, E = m.alternate, E !== null && (E.lanes |= l), Rd(m, l, r), m = d.sibling;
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
        return o = r.type, c = ja(o, r.pendingProps), c = ja(o.type, c), pu(n, r, o, c, l);
      case 15:
        return Ie(n, r, r.type, r.pendingProps, l);
      case 17:
        return o = r.type, c = r.pendingProps, c = r.elementType === o ? c : ja(o, c), Ea(n, r), r.tag = 1, Sn(o) ? (n = !0, An(r)) : n = !1, nn(r, l), Xc(r, o, c), hs(r, o, c, l), gs(null, r, o, !0, n, l);
      case 19:
        return ai(n, r, l);
      case 22:
        return ys(n, r, l);
    }
    throw Error(_(156, r.tag));
  };
  function oh(n, r) {
    return nc(n, r);
  }
  function hy(n, r, l, o) {
    this.tag = n, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = r, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = o, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Ta(n, r, l, o) {
    return new hy(n, r, l, o);
  }
  function Gd(n) {
    return n = n.prototype, !(!n || !n.isReactComponent);
  }
  function my(n) {
    if (typeof n == "function") return Gd(n) ? 1 : 0;
    if (n != null) {
      if (n = n.$$typeof, n === Ze) return 11;
      if (n === jt) return 14;
    }
    return 2;
  }
  function xl(n, r) {
    var l = n.alternate;
    return l === null ? (l = Ta(n.tag, r, n.key, n.mode), l.elementType = n.elementType, l.type = n.type, l.stateNode = n.stateNode, l.alternate = n, n.alternate = l) : (l.pendingProps = r, l.type = n.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = n.flags & 14680064, l.childLanes = n.childLanes, l.lanes = n.lanes, l.child = n.child, l.memoizedProps = n.memoizedProps, l.memoizedState = n.memoizedState, l.updateQueue = n.updateQueue, r = n.dependencies, l.dependencies = r === null ? null : { lanes: r.lanes, firstContext: r.firstContext }, l.sibling = n.sibling, l.index = n.index, l.ref = n.ref, l;
  }
  function Ls(n, r, l, o, c, d) {
    var m = 2;
    if (o = n, typeof n == "function") Gd(n) && (m = 1);
    else if (typeof n == "string") m = 5;
    else e: switch (n) {
      case ze:
        return Hi(l.children, c, d, r);
      case Pt:
        m = 8, c |= 8;
        break;
      case be:
        return n = Ta(12, l, r, c | 2), n.elementType = be, n.lanes = d, n;
      case ke:
        return n = Ta(13, l, r, c), n.elementType = ke, n.lanes = d, n;
      case Zt:
        return n = Ta(19, l, r, c), n.elementType = Zt, n.lanes = d, n;
      case ge:
        return bl(l, c, d, r);
      default:
        if (typeof n == "object" && n !== null) switch (n.$$typeof) {
          case _t:
            m = 10;
            break e;
          case Ht:
            m = 9;
            break e;
          case Ze:
            m = 11;
            break e;
          case jt:
            m = 14;
            break e;
          case Dt:
            m = 16, o = null;
            break e;
        }
        throw Error(_(130, n == null ? n : typeof n, ""));
    }
    return r = Ta(m, l, r, c), r.elementType = n, r.type = o, r.lanes = d, r;
  }
  function Hi(n, r, l, o) {
    return n = Ta(7, n, o, r), n.lanes = l, n;
  }
  function bl(n, r, l, o) {
    return n = Ta(22, n, o, r), n.elementType = ge, n.lanes = l, n.stateNode = { isHidden: !1 }, n;
  }
  function qd(n, r, l) {
    return n = Ta(6, n, null, r), n.lanes = l, n;
  }
  function of(n, r, l) {
    return r = Ta(4, n.children !== null ? n.children : [], n.key, r), r.lanes = l, r.stateNode = { containerInfo: n.containerInfo, pendingChildren: null, implementation: n.implementation }, r;
  }
  function sh(n, r, l, o, c) {
    this.tag = r, this.containerInfo = n, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Hu(0), this.expirationTimes = Hu(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Hu(0), this.identifierPrefix = o, this.onRecoverableError = c, this.mutableSourceEagerHydrationData = null;
  }
  function sf(n, r, l, o, c, d, m, E, R) {
    return n = new sh(n, r, l, E, R), r === 1 ? (r = 1, d === !0 && (r |= 8)) : r = 0, d = Ta(3, null, null, r), n.current = d, d.stateNode = n, d.memoizedState = { element: o, isDehydrated: l, cache: null, transitions: null, pendingSuspenseBoundaries: null }, xd(d), n;
  }
  function yy(n, r, l) {
    var o = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: $e, key: o == null ? null : "" + o, children: n, containerInfo: r, implementation: l };
  }
  function Xd(n) {
    if (!n) return rr;
    n = n._reactInternals;
    e: {
      if (Gr(n) !== n || n.tag !== 1) throw Error(_(170));
      var r = n;
      do {
        switch (r.tag) {
          case 3:
            r = r.stateNode.context;
            break e;
          case 1:
            if (Sn(r.type)) {
              r = r.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        r = r.return;
      } while (r !== null);
      throw Error(_(171));
    }
    if (n.tag === 1) {
      var l = n.type;
      if (Sn(l)) return ts(n, l, r);
    }
    return r;
  }
  function ch(n, r, l, o, c, d, m, E, R) {
    return n = sf(l, o, !0, n, c, d, m, E, R), n.context = Xd(null), l = n.current, o = xn(), c = oi(l), d = Mi(o, c), d.callback = r ?? null, gl(l, d, c), n.current.lanes = c, Ti(n, c, o), jr(n, o), n;
  }
  function cf(n, r, l, o) {
    var c = r.current, d = xn(), m = oi(c);
    return l = Xd(l), r.context === null ? r.context = l : r.pendingContext = l, r = Mi(d, m), r.payload = { element: n }, o = o === void 0 ? null : o, o !== null && (r.callback = o), n = gl(c, r, m), n !== null && (hr(n, c, m, d), kc(n, c, m)), m;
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
  function Kd(n, r) {
    if (n = n.memoizedState, n !== null && n.dehydrated !== null) {
      var l = n.retryLane;
      n.retryLane = l !== 0 && l < r ? l : r;
    }
  }
  function df(n, r) {
    Kd(n, r), (n = n.alternate) && Kd(n, r);
  }
  function fh() {
    return null;
  }
  var Su = typeof reportError == "function" ? reportError : function(n) {
    console.error(n);
  };
  function Zd(n) {
    this._internalRoot = n;
  }
  pf.prototype.render = Zd.prototype.render = function(n) {
    var r = this._internalRoot;
    if (r === null) throw Error(_(409));
    cf(n, r, null, null);
  }, pf.prototype.unmount = Zd.prototype.unmount = function() {
    var n = this._internalRoot;
    if (n !== null) {
      this._internalRoot = null;
      var r = n.containerInfo;
      yu(function() {
        cf(null, n, null, null);
      }), r[ki] = null;
    }
  };
  function pf(n) {
    this._internalRoot = n;
  }
  pf.prototype.unstable_scheduleHydration = function(n) {
    if (n) {
      var r = He();
      n = { blockedOn: null, target: n, priority: r };
      for (var l = 0; l < kn.length && r !== 0 && r < kn[l].priority; l++) ;
      kn.splice(l, 0, n), l === 0 && Bo(n);
    }
  };
  function Jd(n) {
    return !(!n || n.nodeType !== 1 && n.nodeType !== 9 && n.nodeType !== 11);
  }
  function vf(n) {
    return !(!n || n.nodeType !== 1 && n.nodeType !== 9 && n.nodeType !== 11 && (n.nodeType !== 8 || n.nodeValue !== " react-mount-point-unstable "));
  }
  function dh() {
  }
  function gy(n, r, l, o, c) {
    if (c) {
      if (typeof o == "function") {
        var d = o;
        o = function() {
          var z = ff(m);
          d.call(z);
        };
      }
      var m = ch(r, o, n, 0, null, !1, !1, "", dh);
      return n._reactRootContainer = m, n[ki] = m.current, qu(n.nodeType === 8 ? n.parentNode : n), yu(), m;
    }
    for (; c = n.lastChild; ) n.removeChild(c);
    if (typeof o == "function") {
      var E = o;
      o = function() {
        var z = ff(R);
        E.call(z);
      };
    }
    var R = sf(n, 0, !1, null, null, !1, !1, "", dh);
    return n._reactRootContainer = R, n[ki] = R.current, qu(n.nodeType === 8 ? n.parentNode : n), yu(function() {
      cf(r, R, l, o);
    }), R;
  }
  function Ms(n, r, l, o, c) {
    var d = l._reactRootContainer;
    if (d) {
      var m = d;
      if (typeof c == "function") {
        var E = c;
        c = function() {
          var R = ff(m);
          E.call(R);
        };
      }
      cf(r, m, n, c);
    } else m = gy(l, r, n, c, o);
    return ff(m);
  }
  ht = function(n) {
    switch (n.tag) {
      case 3:
        var r = n.stateNode;
        if (r.current.memoizedState.isDehydrated) {
          var l = La(r.pendingLanes);
          l !== 0 && (wi(r, l | 1), jr(r, Ot()), !(dt & 6) && (so = Ot() + 500, ei()));
        }
        break;
      case 13:
        yu(function() {
          var o = Zr(n, 1);
          if (o !== null) {
            var c = xn();
            hr(o, n, 1, c);
          }
        }), df(n, 1);
    }
  }, jo = function(n) {
    if (n.tag === 13) {
      var r = Zr(n, 134217728);
      if (r !== null) {
        var l = xn();
        hr(r, n, 134217728, l);
      }
      df(n, 134217728);
    }
  }, Qa = function(n) {
    if (n.tag === 13) {
      var r = oi(n), l = Zr(n, r);
      if (l !== null) {
        var o = xn();
        hr(l, n, r, o);
      }
      df(n, r);
    }
  }, He = function() {
    return St;
  }, Vu = function(n, r) {
    var l = St;
    try {
      return St = n, r();
    } finally {
      St = l;
    }
  }, cn = function(n, r, l) {
    switch (r) {
      case "input":
        if (Na(n, l), r = l.name, l.type === "radio" && r != null) {
          for (l = n; l.parentNode; ) l = l.parentNode;
          for (l = l.querySelectorAll("input[name=" + JSON.stringify("" + r) + '][type="radio"]'), r = 0; r < l.length; r++) {
            var o = l[r];
            if (o !== n && o.form === n.form) {
              var c = tn(o);
              if (!c) throw Error(_(90));
              oa(o), Na(o, c);
            }
          }
        }
        break;
      case "textarea":
        mi(n, l);
        break;
      case "select":
        r = l.value, r != null && Dn(n, !!l.multiple, r, !1);
    }
  }, Lo = Id, Mo = yu;
  var Sy = { usingClientEntryPoint: !1, Events: [we, Fa, tn, Bl, Js, Id] }, zs = { findFiberByHostInstance: Jl, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, ph = { bundleType: zs.bundleType, version: zs.version, rendererPackageName: zs.rendererPackageName, rendererConfig: zs.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: Ge.ReactCurrentDispatcher, findHostInstanceByFiber: function(n) {
    return n = Ao(n), n === null ? null : n.stateNode;
  }, findFiberByHostInstance: zs.findFiberByHostInstance || fh, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var _l = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!_l.isDisabled && _l.supportsFiber) try {
      nl = _l.inject(ph), Dr = _l;
    } catch {
    }
  }
  return ka.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Sy, ka.createPortal = function(n, r) {
    var l = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Jd(r)) throw Error(_(200));
    return yy(n, r, null, l);
  }, ka.createRoot = function(n, r) {
    if (!Jd(n)) throw Error(_(299));
    var l = !1, o = "", c = Su;
    return r != null && (r.unstable_strictMode === !0 && (l = !0), r.identifierPrefix !== void 0 && (o = r.identifierPrefix), r.onRecoverableError !== void 0 && (c = r.onRecoverableError)), r = sf(n, 1, !1, null, null, l, !1, o, c), n[ki] = r.current, qu(n.nodeType === 8 ? n.parentNode : n), new Zd(r);
  }, ka.findDOMNode = function(n) {
    if (n == null) return null;
    if (n.nodeType === 1) return n;
    var r = n._reactInternals;
    if (r === void 0)
      throw typeof n.render == "function" ? Error(_(188)) : (n = Object.keys(n).join(","), Error(_(268, n)));
    return n = Ao(r), n = n === null ? null : n.stateNode, n;
  }, ka.flushSync = function(n) {
    return yu(n);
  }, ka.hydrate = function(n, r, l) {
    if (!vf(r)) throw Error(_(200));
    return Ms(null, n, r, !0, l);
  }, ka.hydrateRoot = function(n, r, l) {
    if (!Jd(n)) throw Error(_(405));
    var o = l != null && l.hydratedSources || null, c = !1, d = "", m = Su;
    if (l != null && (l.unstable_strictMode === !0 && (c = !0), l.identifierPrefix !== void 0 && (d = l.identifierPrefix), l.onRecoverableError !== void 0 && (m = l.onRecoverableError)), r = ch(r, null, n, 1, l ?? null, c, !1, d, m), n[ki] = r.current, qu(n), o) for (n = 0; n < o.length; n++) l = o[n], c = l._getVersion, c = c(l._source), r.mutableSourceEagerHydrationData == null ? r.mutableSourceEagerHydrationData = [l, c] : r.mutableSourceEagerHydrationData.push(
      l,
      c
    );
    return new pf(r);
  }, ka.render = function(n, r, l) {
    if (!vf(r)) throw Error(_(200));
    return Ms(null, n, r, !1, l);
  }, ka.unmountComponentAtNode = function(n) {
    if (!vf(n)) throw Error(_(40));
    return n._reactRootContainer ? (yu(function() {
      Ms(null, null, n, !1, function() {
        n._reactRootContainer = null, n[ki] = null;
      });
    }), !0) : !1;
  }, ka.unstable_batchedUpdates = Id, ka.unstable_renderSubtreeIntoContainer = function(n, r, l, o) {
    if (!vf(l)) throw Error(_(200));
    if (n == null || n._reactInternals === void 0) throw Error(_(38));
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
var tT;
function Z_() {
  return tT || (tT = 1, process.env.NODE_ENV !== "production" && function() {
    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(new Error());
    var A = ua, P = aT(), _ = A.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, ct = !1;
    function Qe(e) {
      ct = e;
    }
    function We(e) {
      if (!ct) {
        for (var t = arguments.length, a = new Array(t > 1 ? t - 1 : 0), i = 1; i < t; i++)
          a[i - 1] = arguments[i];
        gt("warn", e, a);
      }
    }
    function S(e) {
      if (!ct) {
        for (var t = arguments.length, a = new Array(t > 1 ? t - 1 : 0), i = 1; i < t; i++)
          a[i - 1] = arguments[i];
        gt("error", e, a);
      }
    }
    function gt(e, t, a) {
      {
        var i = _.ReactDebugCurrentFrame, u = i.getStackAddendum();
        u !== "" && (t += "%s", a = a.concat([u]));
        var s = a.map(function(f) {
          return String(f);
        });
        s.unshift("Warning: " + t), Function.prototype.apply.call(console[e], console, s);
      }
    }
    var ye = 0, fe = 1, Nt = 2, ae = 3, Ce = 4, oe = 5, je = 6, at = 7, Ke = 8, on = 9, Bt = 10, Ve = 11, Ge = 12, Re = 13, $e = 14, ze = 15, Pt = 16, be = 17, _t = 18, Ht = 19, Ze = 21, ke = 22, Zt = 23, jt = 24, Dt = 25, ge = !0, K = !1, Te = !1, te = !1, b = !1, B = !0, Be = !0, Ue = !0, tt = !0, it = /* @__PURE__ */ new Set(), nt = {}, ut = {};
    function ot(e, t) {
      Gt(e, t), Gt(e + "Capture", t);
    }
    function Gt(e, t) {
      nt[e] && S("EventRegistry: More than one plugin attempted to publish the same registration name, `%s`.", e), nt[e] = t;
      {
        var a = e.toLowerCase();
        ut[a] = e, e === "onDoubleClick" && (ut.ondblclick = e);
      }
      for (var i = 0; i < t.length; i++)
        it.add(t[i]);
    }
    var zn = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u", oa = Object.prototype.hasOwnProperty;
    function _n(e) {
      {
        var t = typeof Symbol == "function" && Symbol.toStringTag, a = t && e[Symbol.toStringTag] || e.constructor.name || "Object";
        return a;
      }
    }
    function ur(e) {
      try {
        return xr(e), !1;
      } catch {
        return !0;
      }
    }
    function xr(e) {
      return "" + e;
    }
    function Ir(e, t) {
      if (ur(e))
        return S("The provided `%s` attribute is an unsupported type %s. This value must be coerced to a string before before using it here.", t, _n(e)), xr(e);
    }
    function Na(e) {
      if (ur(e))
        return S("The provided key is an unsupported type %s. This value must be coerced to a string before before using it here.", _n(e)), xr(e);
    }
    function jl(e, t) {
      if (ur(e))
        return S("The provided `%s` prop is an unsupported type %s. This value must be coerced to a string before before using it here.", t, _n(e)), xr(e);
    }
    function Xi(e, t) {
      if (ur(e))
        return S("The provided `%s` CSS property is an unsupported type %s. This value must be coerced to a string before before using it here.", t, _n(e)), xr(e);
    }
    function tr(e) {
      if (ur(e))
        return S("The provided HTML markup uses a value of unsupported type %s. This value must be coerced to a string before before using it here.", _n(e)), xr(e);
    }
    function Dn(e) {
      if (ur(e))
        return S("Form field values (value, checked, defaultValue, or defaultChecked props) must be strings, not %s. This value must be coerced to a string before before using it here.", _n(e)), xr(e);
    }
    var or = 0, br = 1, mi = 2, Bn = 3, Qr = 4, Ia = 5, yi = 6, Vl = ":A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD", Z = Vl + "\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040", Ee = new RegExp("^[" + Vl + "][" + Z + "]*$"), Je = {}, kt = {};
    function qt(e) {
      return oa.call(kt, e) ? !0 : oa.call(Je, e) ? !1 : Ee.test(e) ? (kt[e] = !0, !0) : (Je[e] = !0, S("Invalid attribute name: `%s`", e), !1);
    }
    function sn(e, t, a) {
      return t !== null ? t.type === or : a ? !1 : e.length > 2 && (e[0] === "o" || e[0] === "O") && (e[1] === "n" || e[1] === "N");
    }
    function Jt(e, t, a, i) {
      if (a !== null && a.type === or)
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
          case Bn:
            return !t;
          case Qr:
            return t === !1;
          case Ia:
            return isNaN(t);
          case yi:
            return isNaN(t) || t < 1;
        }
      return !1;
    }
    function ln(e) {
      return cn.hasOwnProperty(e) ? cn[e] : null;
    }
    function It(e, t, a, i, u, s, f) {
      this.acceptsBooleans = t === mi || t === Bn || t === Qr, this.attributeName = i, this.attributeNamespace = u, this.mustUseProperty = a, this.propertyName = e, this.type = t, this.sanitizeURL = s, this.removeEmptyString = f;
    }
    var cn = {}, gi = [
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
    gi.forEach(function(e) {
      cn[e] = new It(
        e,
        or,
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
      cn[t] = new It(
        t,
        br,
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
      cn[e] = new It(
        e,
        mi,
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
      cn[e] = new It(
        e,
        mi,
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
      cn[e] = new It(
        e,
        Bn,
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
      cn[e] = new It(
        e,
        Bn,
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
      cn[e] = new It(
        e,
        Qr,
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
      cn[e] = new It(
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
    }), ["rowSpan", "start"].forEach(function(e) {
      cn[e] = new It(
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
    var sa = /[\-\:]([a-z])/g, Si = function(e) {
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
      var t = e.replace(sa, Si);
      cn[t] = new It(
        t,
        br,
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
      var t = e.replace(sa, Si);
      cn[t] = new It(
        t,
        br,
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
      var t = e.replace(sa, Si);
      cn[t] = new It(
        t,
        br,
        !1,
        // mustUseProperty
        e,
        "http://www.w3.org/XML/1998/namespace",
        !1,
        // sanitizeURL
        !1
      );
    }), ["tabIndex", "crossOrigin"].forEach(function(e) {
      cn[e] = new It(
        e,
        br,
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
    cn[Bl] = new It(
      "xlinkHref",
      br,
      !1,
      // mustUseProperty
      "xlink:href",
      "http://www.w3.org/1999/xlink",
      !0,
      // sanitizeURL
      !1
    ), ["src", "href", "action", "formAction"].forEach(function(e) {
      cn[e] = new It(
        e,
        br,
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
    var Js = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*\:/i, Lo = !1;
    function Mo(e) {
      !Lo && Js.test(e) && (Lo = !0, S("A future version of React will block javascript: URLs as a security precaution. Use event handlers instead if you can. If you need to generate unsafe HTML try using dangerouslySetInnerHTML instead. React was passed %s.", JSON.stringify(e)));
    }
    function zo(e, t, a, i) {
      if (i.mustUseProperty) {
        var u = i.propertyName;
        return e[u];
      } else {
        Ir(a, t), i.sanitizeURL && Mo("" + a);
        var s = i.attributeName, f = null;
        if (i.type === Qr) {
          if (e.hasAttribute(s)) {
            var p = e.getAttribute(s);
            return p === "" ? !0 : nr(t, a, i, !1) ? p : p === "" + a ? a : p;
          }
        } else if (e.hasAttribute(s)) {
          if (nr(t, a, i, !1))
            return e.getAttribute(s);
          if (i.type === Bn)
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
        return Ir(a, t), u === "" + a ? a : u;
      }
    }
    function Wr(e, t, a, i) {
      var u = ln(t);
      if (!sn(t, u, i)) {
        if (nr(t, a, u, i) && (a = null), i || u === null) {
          if (qt(t)) {
            var s = t;
            a === null ? e.removeAttribute(s) : (Ir(a, t), e.setAttribute(s, "" + a));
          }
          return;
        }
        var f = u.mustUseProperty;
        if (f) {
          var p = u.propertyName;
          if (a === null) {
            var v = u.type;
            e[p] = v === Bn ? !1 : "";
          } else
            e[p] = a;
          return;
        }
        var y = u.attributeName, g = u.attributeNamespace;
        if (a === null)
          e.removeAttribute(y);
        else {
          var x = u.type, T;
          x === Bn || x === Qr && a === !0 ? T = "" : (Ir(a, y), T = "" + a, u.sanitizeURL && Mo(T.toString())), g ? e.setAttributeNS(g, y, T) : e.setAttribute(y, T);
        }
      }
    }
    var ca = Symbol.for("react.element"), _r = Symbol.for("react.portal"), Ki = Symbol.for("react.fragment"), Ei = Symbol.for("react.strict_mode"), Zi = Symbol.for("react.profiler"), Ji = Symbol.for("react.provider"), el = Symbol.for("react.context"), Ci = Symbol.for("react.forward_ref"), Mu = Symbol.for("react.suspense"), yn = Symbol.for("react.suspense_list"), Gr = Symbol.for("react.memo"), Un = Symbol.for("react.lazy"), ec = Symbol.for("react.scope"), Qf = Symbol.for("react.debug_trace_mode"), Ao = Symbol.for("react.offscreen"), tc = Symbol.for("react.legacy_hidden"), nc = Symbol.for("react.cache"), rc = Symbol.for("react.tracing_marker"), ac = Symbol.iterator, Wf = "@@iterator";
    function Ot(e) {
      if (e === null || typeof e != "object")
        return null;
      var t = ac && e[ac] || e[Wf];
      return typeof t == "function" ? t : null;
    }
    var rt = Object.assign, Ri = 0, Fo, Pl, tl, zu, nl, Dr, Ho;
    function sr() {
    }
    sr.__reactDisabledLog = !0;
    function ic() {
      {
        if (Ri === 0) {
          Fo = console.log, Pl = console.info, tl = console.warn, zu = console.error, nl = console.group, Dr = console.groupCollapsed, Ho = console.groupEnd;
          var e = {
            configurable: !0,
            enumerable: !0,
            value: sr,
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
            log: rt({}, e, {
              value: Fo
            }),
            info: rt({}, e, {
              value: Pl
            }),
            warn: rt({}, e, {
              value: tl
            }),
            error: rt({}, e, {
              value: zu
            }),
            group: rt({}, e, {
              value: nl
            }),
            groupCollapsed: rt({}, e, {
              value: Dr
            }),
            groupEnd: rt({}, e, {
              value: Ho
            })
          });
        }
        Ri < 0 && S("disabledDepth fell below zero. This is a bug in React. Please file an issue.");
      }
    }
    var Uu = _.ReactCurrentDispatcher, rl;
    function qr(e, t, a) {
      {
        if (rl === void 0)
          try {
            throw Error();
          } catch (u) {
            var i = u.stack.trim().match(/\n( *(at )?)/);
            rl = i && i[1] || "";
          }
        return `
` + rl + e;
      }
    }
    var La = !1, Ma;
    {
      var Au = typeof WeakMap == "function" ? WeakMap : Map;
      Ma = new Au();
    }
    function $l(e, t) {
      if (!e || La)
        return "";
      {
        var a = Ma.get(e);
        if (a !== void 0)
          return a;
      }
      var i;
      La = !0;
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
            } catch (U) {
              i = U;
            }
            Reflect.construct(e, [], f);
          } else {
            try {
              f.call();
            } catch (U) {
              i = U;
            }
            e.call(f.prototype);
          }
        } else {
          try {
            throw Error();
          } catch (U) {
            i = U;
          }
          e();
        }
      } catch (U) {
        if (U && i && typeof U.stack == "string") {
          for (var p = U.stack.split(`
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
        La = !1, Uu.current = s, lc(), Error.prepareStackTrace = u;
      }
      var T = e ? e.displayName || e.name : "", L = T ? qr(T) : "";
      return typeof e == "function" && Ma.set(e, L), L;
    }
    function al(e, t, a) {
      return $l(e, !0);
    }
    function Fu(e, t, a) {
      return $l(e, !1);
    }
    function Hu(e) {
      var t = e.prototype;
      return !!(t && t.isReactComponent);
    }
    function Ti(e, t, a) {
      if (e == null)
        return "";
      if (typeof e == "function")
        return $l(e, Hu(e));
      if (typeof e == "string")
        return qr(e);
      switch (e) {
        case Mu:
          return qr("Suspense");
        case yn:
          return qr("SuspenseList");
      }
      if (typeof e == "object")
        switch (e.$$typeof) {
          case Ci:
            return Fu(e.render);
          case Gr:
            return Ti(e.type, t, a);
          case Un: {
            var i = e, u = i._payload, s = i._init;
            try {
              return Ti(s(u), t, a);
            } catch {
            }
          }
        }
      return "";
    }
    function Gf(e) {
      switch (e._debugOwner && e._debugOwner.type, e._debugSource, e.tag) {
        case oe:
          return qr(e.type);
        case Pt:
          return qr("Lazy");
        case Re:
          return qr("Suspense");
        case Ht:
          return qr("SuspenseList");
        case ye:
        case Nt:
        case ze:
          return Fu(e.type);
        case Ve:
          return Fu(e.type.render);
        case fe:
          return al(e.type);
        default:
          return "";
      }
    }
    function wi(e) {
      try {
        var t = "", a = e;
        do
          t += Gf(a), a = a.return;
        while (a);
        return t;
      } catch (i) {
        return `
Error generating stack: ` + i.message + `
` + i.stack;
      }
    }
    function St(e, t, a) {
      var i = e.displayName;
      if (i)
        return i;
      var u = t.displayName || t.name || "";
      return u !== "" ? a + "(" + u + ")" : a;
    }
    function ju(e) {
      return e.displayName || "Context";
    }
    function ht(e) {
      if (e == null)
        return null;
      if (typeof e.tag == "number" && S("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), typeof e == "function")
        return e.displayName || e.name || null;
      if (typeof e == "string")
        return e;
      switch (e) {
        case Ki:
          return "Fragment";
        case _r:
          return "Portal";
        case Zi:
          return "Profiler";
        case Ei:
          return "StrictMode";
        case Mu:
          return "Suspense";
        case yn:
          return "SuspenseList";
      }
      if (typeof e == "object")
        switch (e.$$typeof) {
          case el:
            var t = e;
            return ju(t) + ".Consumer";
          case Ji:
            var a = e;
            return ju(a._context) + ".Provider";
          case Ci:
            return St(e, e.render, "ForwardRef");
          case Gr:
            var i = e.displayName || null;
            return i !== null ? i : ht(e.type) || "Memo";
          case Un: {
            var u = e, s = u._payload, f = u._init;
            try {
              return ht(f(s));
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
    function He(e) {
      var t = e.tag, a = e.type;
      switch (t) {
        case jt:
          return "Cache";
        case on:
          var i = a;
          return Qa(i) + ".Consumer";
        case Bt:
          var u = a;
          return Qa(u._context) + ".Provider";
        case _t:
          return "DehydratedFragment";
        case Ve:
          return jo(a, a.render, "ForwardRef");
        case at:
          return "Fragment";
        case oe:
          return a;
        case Ce:
          return "Portal";
        case ae:
          return "Root";
        case je:
          return "Text";
        case Pt:
          return ht(a);
        case Ke:
          return a === Ei ? "StrictMode" : "Mode";
        case ke:
          return "Offscreen";
        case Ge:
          return "Profiler";
        case Ze:
          return "Scope";
        case Re:
          return "Suspense";
        case Ht:
          return "SuspenseList";
        case Dt:
          return "TracingMarker";
        case fe:
        case ye:
        case be:
        case Nt:
        case $e:
        case ze:
          if (typeof a == "function")
            return a.displayName || a.name || null;
          if (typeof a == "string")
            return a;
          break;
      }
      return null;
    }
    var Vu = _.ReactDebugCurrentFrame, Pn = null, Wa = !1;
    function cr() {
      {
        if (Pn === null)
          return null;
        var e = Pn._debugOwner;
        if (e !== null && typeof e < "u")
          return He(e);
      }
      return null;
    }
    function Ga() {
      return Pn === null ? "" : wi(Pn);
    }
    function Qt() {
      Vu.getCurrentStack = null, Pn = null, Wa = !1;
    }
    function Lt(e) {
      Vu.getCurrentStack = e === null ? null : Ga, Pn = e, Wa = !1;
    }
    function il() {
      return Pn;
    }
    function kn(e) {
      Wa = e;
    }
    function fr(e) {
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
    var Yl = {
      button: !0,
      checkbox: !0,
      image: !0,
      hidden: !0,
      radio: !0,
      reset: !0,
      submit: !0
    };
    function Vo(e, t) {
      Yl[t.type] || t.onChange || t.onInput || t.readOnly || t.disabled || t.value == null || S("You provided a `value` prop to a form field without an `onChange` handler. This will render a read-only field. If the field should be mutable use `defaultValue`. Otherwise, set either `onChange` or `readOnly`."), t.onChange || t.readOnly || t.disabled || t.checked == null || S("You provided a `checked` prop to a form field without an `onChange` handler. This will render a read-only field. If the field should be mutable use `defaultChecked`. Otherwise, set either `onChange` or `readOnly`.");
    }
    function Bo(e) {
      var t = e.type, a = e.nodeName;
      return a && a.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
    }
    function ll(e) {
      return e._valueTracker;
    }
    function Il(e) {
      e._valueTracker = null;
    }
    function qf(e) {
      var t = "";
      return e && (Bo(e) ? t = e.checked ? "true" : "false" : t = e.value), t;
    }
    function da(e) {
      var t = Bo(e) ? "checked" : "value", a = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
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
            Il(e), delete e[t];
          }
        };
        return f;
      }
    }
    function za(e) {
      ll(e) || (e._valueTracker = da(e));
    }
    function qa(e) {
      if (!e)
        return !1;
      var t = ll(e);
      if (!t)
        return !0;
      var a = t.getValue(), i = qf(e);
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
    var Bu = !1, Pu = !1, ul = !1, Ql = !1;
    function $u(e) {
      var t = e.type === "checkbox" || e.type === "radio";
      return t ? e.checked != null : e.value != null;
    }
    function Yu(e, t) {
      var a = e, i = t.checked, u = rt({}, t, {
        defaultChecked: void 0,
        defaultValue: void 0,
        value: void 0,
        checked: i ?? a._wrapperState.initialChecked
      });
      return u;
    }
    function Ua(e, t) {
      Vo("input", t), t.checked !== void 0 && t.defaultChecked !== void 0 && !Pu && (S("%s contains an input of type %s with both checked and defaultChecked props. Input elements must be either controlled or uncontrolled (specify either the checked prop, or the defaultChecked prop, but not both). Decide between using a controlled or uncontrolled input element and remove one of these props. More info: https://reactjs.org/link/controlled-components", cr() || "A component", t.type), Pu = !0), t.value !== void 0 && t.defaultValue !== void 0 && !Bu && (S("%s contains an input of type %s with both value and defaultValue props. Input elements must be either controlled or uncontrolled (specify either the value prop, or the defaultValue prop, but not both). Decide between using a controlled or uncontrolled input element and remove one of these props. More info: https://reactjs.org/link/controlled-components", cr() || "A component", t.type), Bu = !0);
      var a = e, i = t.defaultValue == null ? "" : t.defaultValue;
      a._wrapperState = {
        initialChecked: t.checked != null ? t.checked : t.defaultChecked,
        initialValue: fa(t.value != null ? t.value : i),
        controlled: $u(t)
      };
    }
    function h(e, t) {
      var a = e, i = t.checked;
      i != null && Wr(a, "checked", i, !1);
    }
    function C(e, t) {
      var a = e;
      {
        var i = $u(t);
        !a._wrapperState.controlled && i && !Ql && (S("A component is changing an uncontrolled input to be controlled. This is likely caused by the value changing from undefined to a defined value, which should not happen. Decide between using a controlled or uncontrolled input element for the lifetime of the component. More info: https://reactjs.org/link/controlled-components"), Ql = !0), a._wrapperState.controlled && !i && !ul && (S("A component is changing a controlled input to be uncontrolled. This is likely caused by the value changing from a defined to undefined, which should not happen. Decide between using a controlled or uncontrolled input element for the lifetime of the component. More info: https://reactjs.org/link/controlled-components"), ul = !0);
      }
      h(e, t);
      var u = fa(t.value), s = t.type;
      if (u != null)
        s === "number" ? (u === 0 && a.value === "" || // We explicitly want to coerce to number here if possible.
        // eslint-disable-next-line
        a.value != u) && (a.value = fr(u)) : a.value !== fr(u) && (a.value = fr(u));
      else if (s === "submit" || s === "reset") {
        a.removeAttribute("value");
        return;
      }
      t.hasOwnProperty("value") ? _e(a, t.type, u) : t.hasOwnProperty("defaultValue") && _e(a, t.type, fa(t.defaultValue)), t.checked == null && t.defaultChecked != null && (a.defaultChecked = !!t.defaultChecked);
    }
    function M(e, t, a) {
      var i = e;
      if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
        var u = t.type, s = u === "submit" || u === "reset";
        if (s && (t.value === void 0 || t.value === null))
          return;
        var f = fr(i._wrapperState.initialValue);
        a || f !== i.value && (i.value = f), i.defaultValue = f;
      }
      var p = i.name;
      p !== "" && (i.name = ""), i.defaultChecked = !i.defaultChecked, i.defaultChecked = !!i._wrapperState.initialChecked, p !== "" && (i.name = p);
    }
    function F(e, t) {
      var a = e;
      C(a, t), q(a, t);
    }
    function q(e, t) {
      var a = t.name;
      if (t.type === "radio" && a != null) {
        for (var i = e; i.parentNode; )
          i = i.parentNode;
        Ir(a, "name");
        for (var u = i.querySelectorAll("input[name=" + JSON.stringify("" + a) + '][type="radio"]'), s = 0; s < u.length; s++) {
          var f = u[s];
          if (!(f === e || f.form !== e.form)) {
            var p = Nh(f);
            if (!p)
              throw new Error("ReactDOMInput: Mixing React and non-React radio inputs with the same `name` is not supported.");
            qa(f), C(f, p);
          }
        }
      }
    }
    function _e(e, t, a) {
      // Focused number inputs synchronize on blur. See ChangeEventPlugin.js
      (t !== "number" || pa(e.ownerDocument) !== e) && (a == null ? e.defaultValue = fr(e._wrapperState.initialValue) : e.defaultValue !== fr(a) && (e.defaultValue = fr(a)));
    }
    var ee = !1, Ne = !1, et = !1;
    function mt(e, t) {
      t.value == null && (typeof t.children == "object" && t.children !== null ? A.Children.forEach(t.children, function(a) {
        a != null && (typeof a == "string" || typeof a == "number" || Ne || (Ne = !0, S("Cannot infer the option value of complex children. Pass a `value` prop or use a plain string as children to <option>.")));
      }) : t.dangerouslySetInnerHTML != null && (et || (et = !0, S("Pass a `value` prop if you set dangerouslyInnerHTML so React knows which value should be selected.")))), t.selected != null && !ee && (S("Use the `defaultValue` or `value` props on <select> instead of setting `selected` on <option>."), ee = !0);
    }
    function $t(e, t) {
      t.value != null && e.setAttribute("value", fr(fa(t.value)));
    }
    var Mt = Array.isArray;
    function qe(e) {
      return Mt(e);
    }
    var zt;
    zt = !1;
    function en() {
      var e = cr();
      return e ? `

Check the render method of \`` + e + "`." : "";
    }
    var ol = ["value", "defaultValue"];
    function Po(e) {
      {
        Vo("select", e);
        for (var t = 0; t < ol.length; t++) {
          var a = ol[t];
          if (e[a] != null) {
            var i = qe(e[a]);
            e.multiple && !i ? S("The `%s` prop supplied to <select> must be an array if `multiple` is true.%s", a, en()) : !e.multiple && i && S("The `%s` prop supplied to <select> must be a scalar value if `multiple` is false.%s", a, en());
          }
        }
      }
    }
    function xi(e, t, a, i) {
      var u = e.options;
      if (t) {
        for (var s = a, f = {}, p = 0; p < s.length; p++)
          f["$" + s[p]] = !0;
        for (var v = 0; v < u.length; v++) {
          var y = f.hasOwnProperty("$" + u[v].value);
          u[v].selected !== y && (u[v].selected = y), y && i && (u[v].defaultSelected = !0);
        }
      } else {
        for (var g = fr(fa(a)), x = null, T = 0; T < u.length; T++) {
          if (u[T].value === g) {
            u[T].selected = !0, i && (u[T].defaultSelected = !0);
            return;
          }
          x === null && !u[T].disabled && (x = u[T]);
        }
        x !== null && (x.selected = !0);
      }
    }
    function $o(e, t) {
      return rt({}, t, {
        value: void 0
      });
    }
    function Wl(e, t) {
      var a = e;
      Po(t), a._wrapperState = {
        wasMultiple: !!t.multiple
      }, t.value !== void 0 && t.defaultValue !== void 0 && !zt && (S("Select elements must be either controlled or uncontrolled (specify either the value prop, or the defaultValue prop, but not both). Decide between using a controlled or uncontrolled select element and remove one of these props. More info: https://reactjs.org/link/controlled-components"), zt = !0);
    }
    function Xf(e, t) {
      var a = e;
      a.multiple = !!t.multiple;
      var i = t.value;
      i != null ? xi(a, !!t.multiple, i, !1) : t.defaultValue != null && xi(a, !!t.multiple, t.defaultValue, !0);
    }
    function uc(e, t) {
      var a = e, i = a._wrapperState.wasMultiple;
      a._wrapperState.wasMultiple = !!t.multiple;
      var u = t.value;
      u != null ? xi(a, !!t.multiple, u, !1) : i !== !!t.multiple && (t.defaultValue != null ? xi(a, !!t.multiple, t.defaultValue, !0) : xi(a, !!t.multiple, t.multiple ? [] : "", !1));
    }
    function Kf(e, t) {
      var a = e, i = t.value;
      i != null && xi(a, !!t.multiple, i, !1);
    }
    var ev = !1;
    function Zf(e, t) {
      var a = e;
      if (t.dangerouslySetInnerHTML != null)
        throw new Error("`dangerouslySetInnerHTML` does not make sense on <textarea>.");
      var i = rt({}, t, {
        value: void 0,
        defaultValue: void 0,
        children: fr(a._wrapperState.initialValue)
      });
      return i;
    }
    function Jf(e, t) {
      var a = e;
      Vo("textarea", t), t.value !== void 0 && t.defaultValue !== void 0 && !ev && (S("%s contains a textarea with both value and defaultValue props. Textarea elements must be either controlled or uncontrolled (specify either the value prop, or the defaultValue prop, but not both). Decide between using a controlled or uncontrolled textarea and remove one of these props. More info: https://reactjs.org/link/controlled-components", cr() || "A component"), ev = !0);
      var i = t.value;
      if (i == null) {
        var u = t.children, s = t.defaultValue;
        if (u != null) {
          S("Use the `defaultValue` or `value` props instead of setting children on <textarea>.");
          {
            if (s != null)
              throw new Error("If you supply `defaultValue` on a <textarea>, do not pass children.");
            if (qe(u)) {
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
    function tv(e, t) {
      var a = e, i = fa(t.value), u = fa(t.defaultValue);
      if (i != null) {
        var s = fr(i);
        s !== a.value && (a.value = s), t.defaultValue == null && a.defaultValue !== s && (a.defaultValue = s);
      }
      u != null && (a.defaultValue = fr(u));
    }
    function nv(e, t) {
      var a = e, i = a.textContent;
      i === a._wrapperState.initialValue && i !== "" && i !== null && (a.value = i);
    }
    function Gm(e, t) {
      tv(e, t);
    }
    var bi = "http://www.w3.org/1999/xhtml", ed = "http://www.w3.org/1998/Math/MathML", td = "http://www.w3.org/2000/svg";
    function nd(e) {
      switch (e) {
        case "svg":
          return td;
        case "math":
          return ed;
        default:
          return bi;
      }
    }
    function rd(e, t) {
      return e == null || e === bi ? nd(t) : e === td && t === "foreignObject" ? bi : e;
    }
    var rv = function(e) {
      return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, a, i, u) {
        MSApp.execUnsafeLocalFunction(function() {
          return e(t, a, i, u);
        });
      } : e;
    }, oc, av = rv(function(e, t) {
      if (e.namespaceURI === td && !("innerHTML" in e)) {
        oc = oc || document.createElement("div"), oc.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>";
        for (var a = oc.firstChild; e.firstChild; )
          e.removeChild(e.firstChild);
        for (; a.firstChild; )
          e.appendChild(a.firstChild);
        return;
      }
      e.innerHTML = t;
    }), kr = 1, _i = 3, gn = 8, Di = 9, ad = 11, Iu = function(e, t) {
      if (t) {
        var a = e.firstChild;
        if (a && a === e.lastChild && a.nodeType === _i) {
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
    function iv(e, t) {
      return e + t.charAt(0).toUpperCase() + t.substring(1);
    }
    var lv = ["Webkit", "ms", "Moz", "O"];
    Object.keys(Io).forEach(function(e) {
      lv.forEach(function(t) {
        Io[iv(t, e)] = Io[e];
      });
    });
    function sc(e, t, a) {
      var i = t == null || typeof t == "boolean" || t === "";
      return i ? "" : !a && typeof t == "number" && t !== 0 && !(Io.hasOwnProperty(e) && Io[e]) ? t + "px" : (Xi(t, e), ("" + t).trim());
    }
    var uv = /([A-Z])/g, ov = /^ms-/;
    function Qu(e) {
      return e.replace(uv, "-$1").toLowerCase().replace(ov, "-ms-");
    }
    var sv = function() {
    };
    {
      var qm = /^(?:webkit|moz|o)[A-Z]/, Xm = /^-ms-/, cv = /-(.)/g, id = /;\s*$/, Xa = {}, Gl = {}, fv = !1, Qo = !1, Km = function(e) {
        return e.replace(cv, function(t, a) {
          return a.toUpperCase();
        });
      }, dv = function(e) {
        Xa.hasOwnProperty(e) && Xa[e] || (Xa[e] = !0, S(
          "Unsupported style property %s. Did you mean %s?",
          e,
          // As Andi Smith suggests
          // (http://www.andismith.com/blog/2012/02/modernizr-prefixed/), an `-ms` prefix
          // is converted to lowercase `ms`.
          Km(e.replace(Xm, "ms-"))
        ));
      }, ld = function(e) {
        Xa.hasOwnProperty(e) && Xa[e] || (Xa[e] = !0, S("Unsupported vendor-prefixed style property %s. Did you mean %s?", e, e.charAt(0).toUpperCase() + e.slice(1)));
      }, ud = function(e, t) {
        Gl.hasOwnProperty(t) && Gl[t] || (Gl[t] = !0, S(`Style property values shouldn't contain a semicolon. Try "%s: %s" instead.`, e, t.replace(id, "")));
      }, pv = function(e, t) {
        fv || (fv = !0, S("`NaN` is an invalid value for the `%s` css style property.", e));
      }, vv = function(e, t) {
        Qo || (Qo = !0, S("`Infinity` is an invalid value for the `%s` css style property.", e));
      };
      sv = function(e, t) {
        e.indexOf("-") > -1 ? dv(e) : qm.test(e) ? ld(e) : id.test(t) && ud(e, t), typeof t == "number" && (isNaN(t) ? pv(e, t) : isFinite(t) || vv(e, t));
      };
    }
    var hv = sv;
    function Zm(e) {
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
    function mv(e, t) {
      var a = e.style;
      for (var i in t)
        if (t.hasOwnProperty(i)) {
          var u = i.indexOf("--") === 0;
          u || hv(i, t[i]);
          var s = sc(i, t[i], u);
          i === "float" && (i = "cssFloat"), u ? a.setProperty(i, s) : a[i] = s;
        }
    }
    function Jm(e) {
      return e == null || typeof e == "boolean" || e === "";
    }
    function yv(e) {
      var t = {};
      for (var a in e)
        for (var i = Yo[a] || [a], u = 0; u < i.length; u++)
          t[i[u]] = a;
      return t;
    }
    function ey(e, t) {
      {
        if (!t)
          return;
        var a = yv(e), i = yv(t), u = {};
        for (var s in a) {
          var f = a[s], p = i[s];
          if (p && f !== p) {
            var v = f + "," + p;
            if (u[v])
              continue;
            u[v] = !0, S("%s a style property during rerender (%s) when a conflicting property is set (%s) can lead to styling bugs. To avoid this, don't mix shorthand and non-shorthand properties for the same value; instead, replace the shorthand with separate values.", Jm(e[f]) ? "Removing" : "Updating", f, p);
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
    }, Wo = rt({
      menuitem: !0
    }, Aa), gv = "__html";
    function cc(e, t) {
      if (t) {
        if (Wo[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
          throw new Error(e + " is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");
        if (t.dangerouslySetInnerHTML != null) {
          if (t.children != null)
            throw new Error("Can only set one of `children` or `props.dangerouslySetInnerHTML`.");
          if (typeof t.dangerouslySetInnerHTML != "object" || !(gv in t.dangerouslySetInnerHTML))
            throw new Error("`props.dangerouslySetInnerHTML` must be in the form `{__html: ...}`. Please visit https://reactjs.org/link/dangerously-set-inner-html for more information.");
        }
        if (!t.suppressContentEditableWarning && t.contentEditable && t.children != null && S("A component is `contentEditable` and contains `children` managed by React. It is now your responsibility to guarantee that none of those nodes are unexpectedly modified or duplicated. This is probably not intentional."), t.style != null && typeof t.style != "object")
          throw new Error("The `style` prop expects a mapping from style properties to values, not a string. For example, style={{marginRight: spacing + 'em'}} when using JSX.");
      }
    }
    function sl(e, t) {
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
    }, Wu = {}, ty = new RegExp("^(aria)-[" + Z + "]*$"), Gu = new RegExp("^(aria)[A-Z][" + Z + "]*$");
    function od(e, t) {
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
        if (ty.test(t)) {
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
          var u = od(e, i);
          u || a.push(i);
        }
        var s = a.map(function(f) {
          return "`" + f + "`";
        }).join(", ");
        a.length === 1 ? S("Invalid aria prop %s on <%s> tag. For details, see https://reactjs.org/link/invalid-aria-props", s, e) : a.length > 1 && S("Invalid aria props %s on <%s> tag. For details, see https://reactjs.org/link/invalid-aria-props", s, e);
      }
    }
    function sd(e, t) {
      sl(e, t) || qo(e, t);
    }
    var cd = !1;
    function dc(e, t) {
      {
        if (e !== "input" && e !== "textarea" && e !== "select")
          return;
        t != null && t.value === null && !cd && (cd = !0, e === "select" && t.multiple ? S("`value` prop on `%s` should not be null. Consider using an empty array when `multiple` is set to `true` to clear the component or `undefined` for uncontrolled components.", e) : S("`value` prop on `%s` should not be null. Consider using an empty string to clear the component or `undefined` for uncontrolled components.", e));
      }
    }
    var ql = function() {
    };
    {
      var $n = {}, fd = /^on./, pc = /^on[^A-Z]/, Sv = new RegExp("^(aria)-[" + Z + "]*$"), Ev = new RegExp("^(aria)[A-Z][" + Z + "]*$");
      ql = function(e, t, a, i) {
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
          if (fd.test(t))
            return S("Unknown event handler property `%s`. It will be ignored.", t), $n[t] = !0, !0;
        } else if (fd.test(t))
          return pc.test(t) && S("Invalid event handler property `%s`. React events use the camelCase naming convention, for example `onClick`.", t), $n[t] = !0, !0;
        if (Sv.test(t) || Ev.test(t))
          return !0;
        if (u === "innerhtml")
          return S("Directly setting property `innerHTML` is not permitted. For more information, lookup documentation on `dangerouslySetInnerHTML`."), $n[t] = !0, !0;
        if (u === "aria")
          return S("The `aria` attribute is reserved for future use in React. Pass individual `aria-` attributes instead."), $n[t] = !0, !0;
        if (u === "is" && a !== null && a !== void 0 && typeof a != "string")
          return S("Received a `%s` for a string attribute `is`. If this is expected, cast the value to a string.", typeof a), $n[t] = !0, !0;
        if (typeof a == "number" && isNaN(a))
          return S("Received NaN for the `%s` attribute. If this is expected, cast the value to a string.", t), $n[t] = !0, !0;
        var v = ln(t), y = v !== null && v.type === or;
        if (Go.hasOwnProperty(u)) {
          var g = Go[u];
          if (g !== t)
            return S("Invalid DOM property `%s`. Did you mean `%s`?", t, g), $n[t] = !0, !0;
        } else if (!y && t !== u)
          return S("React does not recognize the `%s` prop on a DOM element. If you intentionally want it to appear in the DOM as a custom attribute, spell it as lowercase `%s` instead. If you accidentally passed it from a parent component, remove it from the DOM element.", t, u), $n[t] = !0, !0;
        return typeof a == "boolean" && Jt(t, a, v, !1) ? (a ? S('Received `%s` for a non-boolean attribute `%s`.\n\nIf you want to write it to the DOM, pass a string instead: %s="%s" or %s={value.toString()}.', a, t, t, a, t) : S('Received `%s` for a non-boolean attribute `%s`.\n\nIf you want to write it to the DOM, pass a string instead: %s="%s" or %s={value.toString()}.\n\nIf you used to conditionally omit it with %s={condition && value}, pass %s={condition ? value : undefined} instead.', a, t, t, a, t, t, t), $n[t] = !0, !0) : y ? !0 : Jt(t, a, v, !1) ? ($n[t] = !0, !1) : ((a === "false" || a === "true") && v !== null && v.type === Bn && (S("Received the string `%s` for the boolean attribute `%s`. %s Did you mean %s={%s}?", a, t, a === "false" ? "The browser will interpret it as a truthy value." : 'Although this works, it will not work as expected if you pass the string "false".', t, a), $n[t] = !0), !0);
      };
    }
    var Cv = function(e, t, a) {
      {
        var i = [];
        for (var u in t) {
          var s = ql(e, u, t[u], a);
          s || i.push(u);
        }
        var f = i.map(function(p) {
          return "`" + p + "`";
        }).join(", ");
        i.length === 1 ? S("Invalid value for prop %s on <%s> tag. Either remove it from the element, or pass a string or number value to keep it in the DOM. For details, see https://reactjs.org/link/attribute-behavior ", f, e) : i.length > 1 && S("Invalid values for props %s on <%s> tag. Either remove them from the element, or pass a string or number value to keep them in the DOM. For details, see https://reactjs.org/link/attribute-behavior ", f, e);
      }
    };
    function Rv(e, t, a) {
      sl(e, t) || Cv(e, t, a);
    }
    var dd = 1, vc = 2, va = 4, pd = dd | vc | va, Xl = null;
    function ny(e) {
      Xl !== null && S("Expected currently replaying event to be null. This error is likely caused by a bug in React. Please file an issue."), Xl = e;
    }
    function ry() {
      Xl === null && S("Expected currently replaying event to not be null. This error is likely caused by a bug in React. Please file an issue."), Xl = null;
    }
    function Xo(e) {
      return e === Xl;
    }
    function vd(e) {
      var t = e.target || e.srcElement || window;
      return t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === _i ? t.parentNode : t;
    }
    var hc = null, Kl = null, xt = null;
    function mc(e) {
      var t = mo(e);
      if (t) {
        if (typeof hc != "function")
          throw new Error("setRestoreImplementation() needs to be called to handle a target for controlled events. This error is likely caused by a bug in React. Please file an issue.");
        var a = t.stateNode;
        if (a) {
          var i = Nh(a);
          hc(t.stateNode, t.type, i);
        }
      }
    }
    function yc(e) {
      hc = e;
    }
    function qu(e) {
      Kl ? xt ? xt.push(e) : xt = [e] : Kl = e;
    }
    function Tv() {
      return Kl !== null || xt !== null;
    }
    function gc() {
      if (Kl) {
        var e = Kl, t = xt;
        if (Kl = null, xt = null, mc(e), t)
          for (var a = 0; a < t.length; a++)
            mc(t[a]);
      }
    }
    var Xu = function(e, t) {
      return e(t);
    }, Ko = function() {
    }, cl = !1;
    function wv() {
      var e = Tv();
      e && (Ko(), gc());
    }
    function xv(e, t, a) {
      if (cl)
        return e(t, a);
      cl = !0;
      try {
        return Xu(e, t, a);
      } finally {
        cl = !1, wv();
      }
    }
    function ay(e, t, a) {
      Xu = e, Ko = a;
    }
    function bv(e) {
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
          return !!(a.disabled && bv(t));
        default:
          return !1;
      }
    }
    function fl(e, t) {
      var a = e.stateNode;
      if (a === null)
        return null;
      var i = Nh(a);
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
        var Zl = {};
        Object.defineProperty(Zl, "passive", {
          get: function() {
            Zo = !0;
          }
        }), window.addEventListener("test", Zl, Zl), window.removeEventListener("test", Zl, Zl);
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
      var hd = document.createElement("react");
      Cc = function(t, a, i, u, s, f, p, v, y) {
        if (typeof document > "u" || document === null)
          throw new Error("The `document` global was defined when React was initialized, but is not defined anymore. This can happen in a test environment if a component schedules an update from an asynchronous callback, but the test has already finished running. To solve this, you can either unmount the component at the end of your test (and ensure that any asynchronous operations get canceled in `componentWillUnmount`), or you can change the test itself to be asynchronous.");
        var g = document.createEvent("Event"), x = !1, T = !0, L = window.event, U = Object.getOwnPropertyDescriptor(window, "event");
        function H() {
          hd.removeEventListener(j, De, !1), typeof window.event < "u" && window.hasOwnProperty("event") && (window.event = L);
        }
        var re = Array.prototype.slice.call(arguments, 3);
        function De() {
          x = !0, H(), a.apply(i, re), T = !1;
        }
        var me, vt = !1, lt = !1;
        function k(O) {
          if (me = O.error, vt = !0, me === null && O.colno === 0 && O.lineno === 0 && (lt = !0), O.defaultPrevented && me != null && typeof me == "object")
            try {
              me._suppressLogging = !0;
            } catch {
            }
        }
        var j = "react-" + (t || "invokeguardedcallback");
        if (window.addEventListener("error", k), hd.addEventListener(j, De, !1), g.initEvent(j, !1, !1), hd.dispatchEvent(g), U && Object.defineProperty(window, "event", U), x && T && (vt ? lt && (me = new Error("A cross-origin error was thrown. React doesn't have access to the actual error object in development. See https://reactjs.org/link/crossorigin-error for more information.")) : me = new Error(`An error was thrown inside one of your components, but React doesn't know what it was. This is likely due to browser flakiness. React does its best to preserve the "Pause on exceptions" behavior of the DevTools, which requires some DEV-mode only tricks. It's possible that these don't work in your browser. Try triggering the error in production mode, or switching to a modern browser. If you suspect that this is actually an issue with React, please file an issue.`), this.onError(me)), window.removeEventListener("error", k), !x)
          return H(), Ec.apply(this, arguments);
      };
    }
    var _v = Cc, Ku = !1, Rc = null, Zu = !1, Ka = null, Dv = {
      onError: function(e) {
        Ku = !0, Rc = e;
      }
    };
    function dl(e, t, a, i, u, s, f, p, v) {
      Ku = !1, Rc = null, _v.apply(Dv, arguments);
    }
    function Za(e, t, a, i, u, s, f, p, v) {
      if (dl.apply(this, arguments), Ku) {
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
    function ki() {
      return Ku;
    }
    function es() {
      if (Ku) {
        var e = Rc;
        return Ku = !1, Rc = null, e;
      } else
        throw new Error("clearCaughtError was called but no error was captured. This error is likely caused by a bug in React. Please file an issue.");
    }
    function Ju(e) {
      return e._reactInternals;
    }
    function iy(e) {
      return e._reactInternals !== void 0;
    }
    function Jl(e, t) {
      e._reactInternals = t;
    }
    var we = (
      /*                      */
      0
    ), Fa = (
      /*                */
      1
    ), tn = (
      /*                    */
      2
    ), ft = (
      /*                       */
      4
    ), ha = (
      /*                */
      16
    ), ma = (
      /*                 */
      32
    ), Yt = (
      /*                     */
      64
    ), Se = (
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
    ), Or = (
      /*                      */
      2048
    ), Nr = (
      /*                    */
      4096
    ), Sn = (
      /*                   */
      8192
    ), eo = (
      /*             */
      16384
    ), kv = (
      /*               */
      32767
    ), ts = (
      /*                   */
      32768
    ), An = (
      /*                */
      65536
    ), Tc = (
      /* */
      131072
    ), Ja = (
      /*                       */
      1048576
    ), to = (
      /*                    */
      2097152
    ), Oi = (
      /*                 */
      4194304
    ), wc = (
      /*                */
      8388608
    ), pl = (
      /*               */
      16777216
    ), ei = (
      /*              */
      33554432
    ), vl = (
      // TODO: Remove Update flag from before mutation phase by re-landing Visibility
      // flag logic (see #20043)
      ft | On | 0
    ), hl = tn | ft | ha | ma | un | Nr | Sn, ml = ft | Yt | un | Sn, Ni = Or | ha, En = Oi | wc | to, ya = _.ReactCurrentOwner;
    function Xr(e) {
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
      return t.tag === ae ? a : null;
    }
    function ti(e) {
      if (e.tag === Re) {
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
      return e.tag === ae ? e.stateNode.containerInfo : null;
    }
    function eu(e) {
      return Xr(e) === e;
    }
    function Ov(e) {
      {
        var t = ya.current;
        if (t !== null && t.tag === fe) {
          var a = t, i = a.stateNode;
          i._warnedAboutRefsInRender || S("%s is accessing isMounted inside its render() function. render() should be a pure function of props and state. It should never access something that requires stale data from the previous render, such as refs. Move this logic to componentDidMount and componentDidUpdate instead.", He(a) || "A component"), i._warnedAboutRefsInRender = !0;
        }
      }
      var u = Ju(e);
      return u ? Xr(u) === u : !1;
    }
    function xc(e) {
      if (Xr(e) !== e)
        throw new Error("Unable to find node on an unmounted component.");
    }
    function bc(e) {
      var t = e.alternate;
      if (!t) {
        var a = Xr(e);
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
      if (i.tag !== ae)
        throw new Error("Unable to find node on an unmounted component.");
      return i.stateNode.current === i ? e : t;
    }
    function Lr(e) {
      var t = bc(e);
      return t !== null ? Mr(t) : null;
    }
    function Mr(e) {
      if (e.tag === oe || e.tag === je)
        return e;
      for (var t = e.child; t !== null; ) {
        var a = Mr(t);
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
      if (e.tag === oe || e.tag === je)
        return e;
      for (var t = e.child; t !== null; ) {
        if (t.tag !== Ce) {
          var a = ga(t);
          if (a !== null)
            return a;
        }
        t = t.sibling;
      }
      return null;
    }
    var md = P.unstable_scheduleCallback, Nv = P.unstable_cancelCallback, yd = P.unstable_shouldYield, gd = P.unstable_requestPaint, Nn = P.unstable_now, _c = P.unstable_getCurrentPriorityLevel, ns = P.unstable_ImmediatePriority, yl = P.unstable_UserBlockingPriority, Li = P.unstable_NormalPriority, ly = P.unstable_LowPriority, tu = P.unstable_IdlePriority, Dc = P.unstable_yieldValue, Lv = P.unstable_setDisableYieldValue, nu = null, fn = null, ne = null, Kr = !1, zr = typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u";
    function no(e) {
      if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u")
        return !1;
      var t = __REACT_DEVTOOLS_GLOBAL_HOOK__;
      if (t.isDisabled)
        return !0;
      if (!t.supportsFiber)
        return S("The installed version of React DevTools is too old and will not work with the current version of React. Please update React DevTools. https://reactjs.org/link/react-devtools"), !0;
      try {
        Be && (e = rt({}, e, {
          getLaneLabelMap: ru,
          injectProfilingHooks: Sa
        })), nu = t.inject(e), fn = t;
      } catch (a) {
        S("React instrumentation encountered an error: %s.", a);
      }
      return !!t.checkDCE;
    }
    function Sd(e, t) {
      if (fn && typeof fn.onScheduleFiberRoot == "function")
        try {
          fn.onScheduleFiberRoot(nu, e, t);
        } catch (a) {
          Kr || (Kr = !0, S("React instrumentation encountered an error: %s", a));
        }
    }
    function Ed(e, t) {
      if (fn && typeof fn.onCommitFiberRoot == "function")
        try {
          var a = (e.current.flags & Se) === Se;
          if (Ue) {
            var i;
            switch (t) {
              case dr:
                i = ns;
                break;
              case ai:
                i = yl;
                break;
              case Ea:
                i = Li;
                break;
              case Ca:
                i = tu;
                break;
              default:
                i = Li;
                break;
            }
            fn.onCommitFiberRoot(nu, e, i, a);
          }
        } catch (u) {
          Kr || (Kr = !0, S("React instrumentation encountered an error: %s", u));
        }
    }
    function Cd(e) {
      if (fn && typeof fn.onPostCommitFiberRoot == "function")
        try {
          fn.onPostCommitFiberRoot(nu, e);
        } catch (t) {
          Kr || (Kr = !0, S("React instrumentation encountered an error: %s", t));
        }
    }
    function Rd(e) {
      if (fn && typeof fn.onCommitFiberUnmount == "function")
        try {
          fn.onCommitFiberUnmount(nu, e);
        } catch (t) {
          Kr || (Kr = !0, S("React instrumentation encountered an error: %s", t));
        }
    }
    function nn(e) {
      if (typeof Dc == "function" && (Lv(e), Qe(e)), fn && typeof fn.setStrictMode == "function")
        try {
          fn.setStrictMode(nu, e);
        } catch (t) {
          Kr || (Kr = !0, S("React instrumentation encountered an error: %s", t));
        }
    }
    function Sa(e) {
      ne = e;
    }
    function ru() {
      {
        for (var e = /* @__PURE__ */ new Map(), t = 1, a = 0; a < lu; a++) {
          var i = Av(t);
          e.set(t, i), t *= 2;
        }
        return e;
      }
    }
    function Td(e) {
      ne !== null && typeof ne.markCommitStarted == "function" && ne.markCommitStarted(e);
    }
    function wd() {
      ne !== null && typeof ne.markCommitStopped == "function" && ne.markCommitStopped();
    }
    function Zr(e) {
      ne !== null && typeof ne.markComponentRenderStarted == "function" && ne.markComponentRenderStarted(e);
    }
    function Jr() {
      ne !== null && typeof ne.markComponentRenderStopped == "function" && ne.markComponentRenderStopped();
    }
    function xd(e) {
      ne !== null && typeof ne.markComponentPassiveEffectMountStarted == "function" && ne.markComponentPassiveEffectMountStarted(e);
    }
    function Mv() {
      ne !== null && typeof ne.markComponentPassiveEffectMountStopped == "function" && ne.markComponentPassiveEffectMountStopped();
    }
    function Mi(e) {
      ne !== null && typeof ne.markComponentPassiveEffectUnmountStarted == "function" && ne.markComponentPassiveEffectUnmountStarted(e);
    }
    function gl() {
      ne !== null && typeof ne.markComponentPassiveEffectUnmountStopped == "function" && ne.markComponentPassiveEffectUnmountStopped();
    }
    function kc(e) {
      ne !== null && typeof ne.markComponentLayoutEffectMountStarted == "function" && ne.markComponentLayoutEffectMountStarted(e);
    }
    function zv() {
      ne !== null && typeof ne.markComponentLayoutEffectMountStopped == "function" && ne.markComponentLayoutEffectMountStopped();
    }
    function rs(e) {
      ne !== null && typeof ne.markComponentLayoutEffectUnmountStarted == "function" && ne.markComponentLayoutEffectUnmountStarted(e);
    }
    function bd() {
      ne !== null && typeof ne.markComponentLayoutEffectUnmountStopped == "function" && ne.markComponentLayoutEffectUnmountStopped();
    }
    function as(e, t, a) {
      ne !== null && typeof ne.markComponentErrored == "function" && ne.markComponentErrored(e, t, a);
    }
    function ri(e, t, a) {
      ne !== null && typeof ne.markComponentSuspended == "function" && ne.markComponentSuspended(e, t, a);
    }
    function is(e) {
      ne !== null && typeof ne.markLayoutEffectsStarted == "function" && ne.markLayoutEffectsStarted(e);
    }
    function ls() {
      ne !== null && typeof ne.markLayoutEffectsStopped == "function" && ne.markLayoutEffectsStopped();
    }
    function au(e) {
      ne !== null && typeof ne.markPassiveEffectsStarted == "function" && ne.markPassiveEffectsStarted(e);
    }
    function _d() {
      ne !== null && typeof ne.markPassiveEffectsStopped == "function" && ne.markPassiveEffectsStopped();
    }
    function iu(e) {
      ne !== null && typeof ne.markRenderStarted == "function" && ne.markRenderStarted(e);
    }
    function Uv() {
      ne !== null && typeof ne.markRenderYielded == "function" && ne.markRenderYielded();
    }
    function Oc() {
      ne !== null && typeof ne.markRenderStopped == "function" && ne.markRenderStopped();
    }
    function rn(e) {
      ne !== null && typeof ne.markRenderScheduled == "function" && ne.markRenderScheduled(e);
    }
    function Nc(e, t) {
      ne !== null && typeof ne.markForceUpdateScheduled == "function" && ne.markForceUpdateScheduled(e, t);
    }
    function us(e, t) {
      ne !== null && typeof ne.markStateUpdateScheduled == "function" && ne.markStateUpdateScheduled(e, t);
    }
    var xe = (
      /*                         */
      0
    ), Xe = (
      /*                 */
      1
    ), Et = (
      /*                    */
      2
    ), Ut = (
      /*               */
      8
    ), Ct = (
      /*              */
      16
    ), Cn = Math.clz32 ? Math.clz32 : os, Fn = Math.log, Lc = Math.LN2;
    function os(e) {
      var t = e >>> 0;
      return t === 0 ? 32 : 31 - (Fn(t) / Lc | 0) | 0;
    }
    var lu = 31, $ = (
      /*                        */
      0
    ), yt = (
      /*                          */
      0
    ), Me = (
      /*                        */
      1
    ), Sl = (
      /*    */
      2
    ), Ha = (
      /*             */
      4
    ), ar = (
      /*            */
      8
    ), dn = (
      /*                     */
      16
    ), zi = (
      /*                */
      32
    ), El = (
      /*                       */
      4194240
    ), uu = (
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
    ), Fc = (
      /*                        */
      2048
    ), Hc = (
      /*                        */
      4096
    ), jc = (
      /*                        */
      8192
    ), Vc = (
      /*                        */
      16384
    ), ou = (
      /*                       */
      32768
    ), Bc = (
      /*                       */
      65536
    ), ro = (
      /*                       */
      131072
    ), ao = (
      /*                       */
      262144
    ), Pc = (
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
    ), su = (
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
    ), Dd = su, ds = (
      /*          */
      134217728
    ), kd = (
      /*                          */
      268435455
    ), ps = (
      /*               */
      268435456
    ), cu = (
      /*                        */
      536870912
    ), Ur = (
      /*                   */
      1073741824
    );
    function Av(e) {
      {
        if (e & Me)
          return "Sync";
        if (e & Sl)
          return "InputContinuousHydration";
        if (e & Ha)
          return "InputContinuous";
        if (e & ar)
          return "DefaultHydration";
        if (e & dn)
          return "Default";
        if (e & zi)
          return "TransitionHydration";
        if (e & El)
          return "Transition";
        if (e & cs)
          return "Retry";
        if (e & ds)
          return "SelectiveHydration";
        if (e & ps)
          return "IdleHydration";
        if (e & cu)
          return "Idle";
        if (e & Ur)
          return "Offscreen";
      }
    }
    var Vt = -1, fu = uu, Wc = su;
    function vs(e) {
      switch (Cl(e)) {
        case Me:
          return Me;
        case Sl:
          return Sl;
        case Ha:
          return Ha;
        case ar:
          return ar;
        case dn:
          return dn;
        case zi:
          return zi;
        case uu:
        case Mc:
        case zc:
        case Uc:
        case Ac:
        case Fc:
        case Hc:
        case jc:
        case Vc:
        case ou:
        case Bc:
        case ro:
        case ao:
        case Pc:
        case ss:
        case $c:
          return e & El;
        case su:
        case Yc:
        case fs:
        case Ic:
        case Qc:
          return e & cs;
        case ds:
          return ds;
        case ps:
          return ps;
        case cu:
          return cu;
        case Ur:
          return Ur;
        default:
          return S("Should have found matching lanes. This is a bug in React."), e;
      }
    }
    function Gc(e, t) {
      var a = e.pendingLanes;
      if (a === $)
        return $;
      var i = $, u = e.suspendedLanes, s = e.pingedLanes, f = a & kd;
      if (f !== $) {
        var p = f & ~u;
        if (p !== $)
          i = vs(p);
        else {
          var v = f & s;
          v !== $ && (i = vs(v));
        }
      } else {
        var y = a & ~u;
        y !== $ ? i = vs(y) : s !== $ && (i = vs(s));
      }
      if (i === $)
        return $;
      if (t !== $ && t !== i && // If we already suspended with a delay, then interrupting is fine. Don't
      // bother waiting until the root is complete.
      (t & u) === $) {
        var g = Cl(i), x = Cl(t);
        if (
          // Tests whether the next lane is equal or lower priority than the wip
          // one. This works because the bits decrease in priority as you go left.
          g >= x || // Default priority updates should not interrupt transition updates. The
          // only difference between default updates and transition updates is that
          // default updates do not support refresh transitions.
          g === dn && (x & El) !== $
        )
          return t;
      }
      (i & Ha) !== $ && (i |= a & dn);
      var T = e.entangledLanes;
      if (T !== $)
        for (var L = e.entanglements, U = i & T; U > 0; ) {
          var H = Rn(U), re = 1 << H;
          i |= L[H], U &= ~re;
        }
      return i;
    }
    function ja(e, t) {
      for (var a = e.eventTimes, i = Vt; t > 0; ) {
        var u = Rn(t), s = 1 << u, f = a[u];
        f > i && (i = f), t &= ~s;
      }
      return i;
    }
    function Od(e, t) {
      switch (e) {
        case Me:
        case Sl:
        case Ha:
          return t + 250;
        case ar:
        case dn:
        case zi:
        case uu:
        case Mc:
        case zc:
        case Uc:
        case Ac:
        case Fc:
        case Hc:
        case jc:
        case Vc:
        case ou:
        case Bc:
        case ro:
        case ao:
        case Pc:
        case ss:
        case $c:
          return t + 5e3;
        case su:
        case Yc:
        case fs:
        case Ic:
        case Qc:
          return Vt;
        case ds:
        case ps:
        case cu:
        case Ur:
          return Vt;
        default:
          return S("Should have found matching lanes. This is a bug in React."), Vt;
      }
    }
    function qc(e, t) {
      for (var a = e.pendingLanes, i = e.suspendedLanes, u = e.pingedLanes, s = e.expirationTimes, f = a; f > 0; ) {
        var p = Rn(f), v = 1 << p, y = s[p];
        y === Vt ? ((v & i) === $ || (v & u) !== $) && (s[p] = Od(v, t)) : y <= t && (e.expiredLanes |= v), f &= ~v;
      }
    }
    function Fv(e) {
      return vs(e.pendingLanes);
    }
    function Xc(e) {
      var t = e.pendingLanes & ~Ur;
      return t !== $ ? t : t & Ur ? Ur : $;
    }
    function Hv(e) {
      return (e & Me) !== $;
    }
    function hs(e) {
      return (e & kd) !== $;
    }
    function du(e) {
      return (e & cs) === e;
    }
    function Nd(e) {
      var t = Me | Ha | dn;
      return (e & t) === $;
    }
    function Ld(e) {
      return (e & El) === e;
    }
    function Kc(e, t) {
      var a = Sl | Ha | ar | dn;
      return (t & a) !== $;
    }
    function jv(e, t) {
      return (t & e.expiredLanes) !== $;
    }
    function Md(e) {
      return (e & El) !== $;
    }
    function zd() {
      var e = fu;
      return fu <<= 1, (fu & El) === $ && (fu = uu), e;
    }
    function Vv() {
      var e = Wc;
      return Wc <<= 1, (Wc & cs) === $ && (Wc = su), e;
    }
    function Cl(e) {
      return e & -e;
    }
    function ms(e) {
      return Cl(e);
    }
    function Rn(e) {
      return 31 - Cn(e);
    }
    function Yn(e) {
      return Rn(e);
    }
    function Ar(e, t) {
      return (e & t) !== $;
    }
    function pu(e, t) {
      return (e & t) === t;
    }
    function Ie(e, t) {
      return e | t;
    }
    function ys(e, t) {
      return e & ~t;
    }
    function Ud(e, t) {
      return e & t;
    }
    function Bv(e) {
      return e;
    }
    function Pv(e, t) {
      return e !== yt && e < t ? e : t;
    }
    function gs(e) {
      for (var t = [], a = 0; a < lu; a++)
        t.push(e);
      return t;
    }
    function io(e, t, a) {
      e.pendingLanes |= t, t !== cu && (e.suspendedLanes = $, e.pingedLanes = $);
      var i = e.eventTimes, u = Yn(t);
      i[u] = a;
    }
    function $v(e, t) {
      e.suspendedLanes |= t, e.pingedLanes &= ~t;
      for (var a = e.expirationTimes, i = t; i > 0; ) {
        var u = Rn(i), s = 1 << u;
        a[u] = Vt, i &= ~s;
      }
    }
    function Zc(e, t, a) {
      e.pingedLanes |= e.suspendedLanes & t;
    }
    function Ad(e, t) {
      var a = e.pendingLanes & ~t;
      e.pendingLanes = t, e.suspendedLanes = $, e.pingedLanes = $, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t;
      for (var i = e.entanglements, u = e.eventTimes, s = e.expirationTimes, f = a; f > 0; ) {
        var p = Rn(f), v = 1 << p;
        i[p] = $, u[p] = Vt, s[p] = Vt, f &= ~v;
      }
    }
    function Jc(e, t) {
      for (var a = e.entangledLanes |= t, i = e.entanglements, u = a; u; ) {
        var s = Rn(u), f = 1 << s;
        // Is this one of the newly entangled lanes?
        f & t | // Is this lane transitively entangled with the newly entangled lanes?
        i[s] & t && (i[s] |= t), u &= ~f;
      }
    }
    function Fd(e, t) {
      var a = Cl(t), i;
      switch (a) {
        case Ha:
          i = Sl;
          break;
        case dn:
          i = ar;
          break;
        case uu:
        case Mc:
        case zc:
        case Uc:
        case Ac:
        case Fc:
        case Hc:
        case jc:
        case Vc:
        case ou:
        case Bc:
        case ro:
        case ao:
        case Pc:
        case ss:
        case $c:
        case su:
        case Yc:
        case fs:
        case Ic:
        case Qc:
          i = zi;
          break;
        case cu:
          i = ps;
          break;
        default:
          i = yt;
          break;
      }
      return (i & (e.suspendedLanes | t)) !== yt ? yt : i;
    }
    function Ss(e, t, a) {
      if (zr)
        for (var i = e.pendingUpdatersLaneMap; a > 0; ) {
          var u = Yn(a), s = 1 << u, f = i[u];
          f.add(t), a &= ~s;
        }
    }
    function Yv(e, t) {
      if (zr)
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
    var dr = Me, ai = Ha, Ea = dn, Ca = cu, Es = yt;
    function Ra() {
      return Es;
    }
    function Tn(e) {
      Es = e;
    }
    function Iv(e, t) {
      var a = Es;
      try {
        return Es = e, t();
      } finally {
        Es = a;
      }
    }
    function Qv(e, t) {
      return e !== 0 && e < t ? e : t;
    }
    function Cs(e, t) {
      return e > t ? e : t;
    }
    function Hn(e, t) {
      return e !== 0 && e < t;
    }
    function Wv(e) {
      var t = Cl(e);
      return Hn(dr, t) ? Hn(ai, t) ? hs(t) ? Ea : Ca : ai : dr;
    }
    function ef(e) {
      var t = e.current.memoizedState;
      return t.isDehydrated;
    }
    var Rs;
    function ir(e) {
      Rs = e;
    }
    function uy(e) {
      Rs(e);
    }
    var ce;
    function lo(e) {
      ce = e;
    }
    var tf;
    function Gv(e) {
      tf = e;
    }
    var qv;
    function Ts(e) {
      qv = e;
    }
    var ws;
    function jd(e) {
      ws = e;
    }
    var nf = !1, xs = [], Ui = null, ii = null, li = null, pn = /* @__PURE__ */ new Map(), pr = /* @__PURE__ */ new Map(), vr = [], Xv = [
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
    function Kv(e) {
      return Xv.indexOf(e) > -1;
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
    function Vd(e, t) {
      switch (e) {
        case "focusin":
        case "focusout":
          Ui = null;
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
          pn.delete(a);
          break;
        }
        case "gotpointercapture":
        case "lostpointercapture": {
          var i = t.pointerId;
          pr.delete(i);
          break;
        }
      }
    }
    function Fr(e, t, a, i, u, s) {
      if (e === null || e.nativeEvent !== s) {
        var f = Va(t, a, i, u, s);
        if (t !== null) {
          var p = mo(t);
          p !== null && ce(p);
        }
        return f;
      }
      e.eventSystemFlags |= i;
      var v = e.targetContainers;
      return u !== null && v.indexOf(u) === -1 && v.push(u), e;
    }
    function oy(e, t, a, i, u) {
      switch (t) {
        case "focusin": {
          var s = u;
          return Ui = Fr(Ui, e, t, a, i, s), !0;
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
          return pn.set(y, Fr(pn.get(y) || null, e, t, a, i, v)), !0;
        }
        case "gotpointercapture": {
          var g = u, x = g.pointerId;
          return pr.set(x, Fr(pr.get(x) || null, e, t, a, i, g)), !0;
        }
      }
      return !1;
    }
    function Bd(e) {
      var t = Fs(e.target);
      if (t !== null) {
        var a = Xr(t);
        if (a !== null) {
          var i = a.tag;
          if (i === Re) {
            var u = ti(a);
            if (u !== null) {
              e.blockedOn = u, ws(e.priority, function() {
                tf(a);
              });
              return;
            }
          } else if (i === ae) {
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
    function Zv(e) {
      for (var t = qv(), a = {
        blockedOn: null,
        target: e,
        priority: t
      }, i = 0; i < vr.length && Hn(t, vr[i].priority); i++)
        ;
      vr.splice(i, 0, a), i === 0 && Bd(a);
    }
    function bs(e) {
      if (e.blockedOn !== null)
        return !1;
      for (var t = e.targetContainers; t.length > 0; ) {
        var a = t[0], i = oo(e.domEventName, e.eventSystemFlags, a, e.nativeEvent);
        if (i === null) {
          var u = e.nativeEvent, s = new u.constructor(u.type, u);
          ny(s), u.target.dispatchEvent(s), ry();
        } else {
          var f = mo(i);
          return f !== null && ce(f), e.blockedOn = i, !1;
        }
        t.shift();
      }
      return !0;
    }
    function Pd(e, t, a) {
      bs(e) && a.delete(t);
    }
    function sy() {
      nf = !1, Ui !== null && bs(Ui) && (Ui = null), ii !== null && bs(ii) && (ii = null), li !== null && bs(li) && (li = null), pn.forEach(Pd), pr.forEach(Pd);
    }
    function Rl(e, t) {
      e.blockedOn === t && (e.blockedOn = null, nf || (nf = !0, P.unstable_scheduleCallback(P.unstable_NormalPriority, sy)));
    }
    function vu(e) {
      if (xs.length > 0) {
        Rl(xs[0], e);
        for (var t = 1; t < xs.length; t++) {
          var a = xs[t];
          a.blockedOn === e && (a.blockedOn = null);
        }
      }
      Ui !== null && Rl(Ui, e), ii !== null && Rl(ii, e), li !== null && Rl(li, e);
      var i = function(p) {
        return Rl(p, e);
      };
      pn.forEach(i), pr.forEach(i);
      for (var u = 0; u < vr.length; u++) {
        var s = vr[u];
        s.blockedOn === e && (s.blockedOn = null);
      }
      for (; vr.length > 0; ) {
        var f = vr[0];
        if (f.blockedOn !== null)
          break;
        Bd(f), f.blockedOn === null && vr.shift();
      }
    }
    var In = _.ReactCurrentBatchConfig, dt = !0;
    function Ln(e) {
      dt = !!e;
    }
    function wn() {
      return dt;
    }
    function Qn(e, t, a) {
      var i = rf(t), u;
      switch (i) {
        case dr:
          u = ea;
          break;
        case ai:
          u = uo;
          break;
        case Ea:
        default:
          u = vn;
          break;
      }
      return u.bind(null, t, a, e);
    }
    function ea(e, t, a, i) {
      var u = Ra(), s = In.transition;
      In.transition = null;
      try {
        Tn(dr), vn(e, t, a, i);
      } finally {
        Tn(u), In.transition = s;
      }
    }
    function uo(e, t, a, i) {
      var u = Ra(), s = In.transition;
      In.transition = null;
      try {
        Tn(ai), vn(e, t, a, i);
      } finally {
        Tn(u), In.transition = s;
      }
    }
    function vn(e, t, a, i) {
      dt && _s(e, t, a, i);
    }
    function _s(e, t, a, i) {
      var u = oo(e, t, a, i);
      if (u === null) {
        by(e, t, i, ui, a), Vd(e, i);
        return;
      }
      if (oy(u, e, t, a, i)) {
        i.stopPropagation();
        return;
      }
      if (Vd(e, i), t & va && Kv(e)) {
        for (; u !== null; ) {
          var s = mo(u);
          s !== null && uy(s);
          var f = oo(e, t, a, i);
          if (f === null && by(e, t, i, ui, a), f === u)
            break;
          u = f;
        }
        u !== null && i.stopPropagation();
        return;
      }
      by(e, t, i, null, a);
    }
    var ui = null;
    function oo(e, t, a, i) {
      ui = null;
      var u = vd(i), s = Fs(u);
      if (s !== null) {
        var f = Xr(s);
        if (f === null)
          s = null;
        else {
          var p = f.tag;
          if (p === Re) {
            var v = ti(f);
            if (v !== null)
              return v;
            s = null;
          } else if (p === ae) {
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
          return dr;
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
              return dr;
            case yl:
              return ai;
            case Li:
            case ly:
              return Ea;
            case tu:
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
    function Hr(e, t, a) {
      return e.addEventListener(t, a, !0), a;
    }
    function $d(e, t, a, i) {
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
    var ta = null, co = null, hu = null;
    function Tl(e) {
      return ta = e, co = ks(), !0;
    }
    function af() {
      ta = null, co = null, hu = null;
    }
    function Ai() {
      if (hu)
        return hu;
      var e, t = co, a = t.length, i, u = ks(), s = u.length;
      for (e = 0; e < a && t[e] === u[e]; e++)
        ;
      var f = a - e;
      for (i = 1; i <= f && t[a - i] === u[s - i]; i++)
        ;
      var p = i > 1 ? 1 - i : void 0;
      return hu = u.slice(e, p), hu;
    }
    function ks() {
      return "value" in ta ? ta.value : ta.textContent;
    }
    function wl(e) {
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
      return rt(t.prototype, {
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
    var xn = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function(e) {
        return e.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0
    }, oi = lr(xn), hr = rt({}, xn, {
      view: 0,
      detail: 0
    }), jr = lr(hr), lf, Ns, mu;
    function cy(e) {
      e !== mu && (mu && e.type === "mousemove" ? (lf = e.screenX - mu.screenX, Ns = e.screenY - mu.screenY) : (lf = 0, Ns = 0), mu = e);
    }
    var Ba = rt({}, hr, {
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
        return "movementX" in e ? e.movementX : (cy(e), lf);
      },
      movementY: function(e) {
        return "movementY" in e ? e.movementY : Ns;
      }
    }), Yd = lr(Ba), Id = rt({}, Ba, {
      dataTransfer: 0
    }), yu = lr(Id), Qd = rt({}, hr, {
      relatedTarget: 0
    }), Fi = lr(Qd), Jv = rt({}, xn, {
      animationName: 0,
      elapsedTime: 0,
      pseudoElement: 0
    }), eh = lr(Jv), Wd = rt({}, xn, {
      clipboardData: function(e) {
        return "clipboardData" in e ? e.clipboardData : window.clipboardData;
      }
    }), uf = lr(Wd), fy = rt({}, xn, {
      data: 0
    }), th = lr(fy), nh = th, rh = {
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
    }, gu = {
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
    function dy(e) {
      if (e.key) {
        var t = rh[e.key] || e.key;
        if (t !== "Unidentified")
          return t;
      }
      if (e.type === "keypress") {
        var a = wl(e);
        return a === 13 ? "Enter" : String.fromCharCode(a);
      }
      return e.type === "keydown" || e.type === "keyup" ? gu[e.keyCode] || "Unidentified" : "";
    }
    var po = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey"
    };
    function ah(e) {
      var t = this, a = t.nativeEvent;
      if (a.getModifierState)
        return a.getModifierState(e);
      var i = po[e];
      return i ? !!a[i] : !1;
    }
    function Kt(e) {
      return ah;
    }
    var py = rt({}, hr, {
      key: dy,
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
        return e.type === "keypress" ? wl(e) : 0;
      },
      keyCode: function(e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      },
      which: function(e) {
        return e.type === "keypress" ? wl(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      }
    }), ih = lr(py), vy = rt({}, Ba, {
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
    }), lh = lr(vy), uh = rt({}, hr, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: Kt
    }), oh = lr(uh), hy = rt({}, xn, {
      propertyName: 0,
      elapsedTime: 0,
      pseudoElement: 0
    }), Ta = lr(hy), Gd = rt({}, Ba, {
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
    }), my = lr(Gd), xl = [9, 13, 27, 32], Ls = 229, Hi = zn && "CompositionEvent" in window, bl = null;
    zn && "documentMode" in document && (bl = document.documentMode);
    var qd = zn && "TextEvent" in window && !bl, of = zn && (!Hi || bl && bl > 8 && bl <= 11), sh = 32, sf = String.fromCharCode(sh);
    function yy() {
      ot("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), ot("onCompositionEnd", ["compositionend", "focusout", "keydown", "keypress", "keyup", "mousedown"]), ot("onCompositionStart", ["compositionstart", "focusout", "keydown", "keypress", "keyup", "mousedown"]), ot("onCompositionUpdate", ["compositionupdate", "focusout", "keydown", "keypress", "keyup", "mousedown"]);
    }
    var Xd = !1;
    function ch(e) {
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
      return e === "keydown" && t.keyCode === Ls;
    }
    function Kd(e, t) {
      switch (e) {
        case "keyup":
          return xl.indexOf(t.keyCode) !== -1;
        case "keydown":
          return t.keyCode !== Ls;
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
    function fh(e) {
      return e.locale === "ko";
    }
    var Su = !1;
    function Zd(e, t, a, i, u) {
      var s, f;
      if (Hi ? s = cf(t) : Su ? Kd(t, i) && (s = "onCompositionEnd") : ff(t, i) && (s = "onCompositionStart"), !s)
        return null;
      of && !fh(i) && (!Su && s === "onCompositionStart" ? Su = Tl(u) : s === "onCompositionEnd" && Su && (f = Ai()));
      var p = gh(a, s);
      if (p.length > 0) {
        var v = new th(s, t, null, i, u);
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
          return a !== sh ? null : (Xd = !0, sf);
        case "textInput":
          var i = t.data;
          return i === sf && Xd ? null : i;
        default:
          return null;
      }
    }
    function Jd(e, t) {
      if (Su) {
        if (e === "compositionend" || !Hi && Kd(e, t)) {
          var a = Ai();
          return af(), Su = !1, a;
        }
        return null;
      }
      switch (e) {
        case "paste":
          return null;
        case "keypress":
          if (!ch(t)) {
            if (t.char && t.char.length > 1)
              return t.char;
            if (t.which)
              return String.fromCharCode(t.which);
          }
          return null;
        case "compositionend":
          return of && !fh(t) ? null : t.data;
        default:
          return null;
      }
    }
    function vf(e, t, a, i, u) {
      var s;
      if (qd ? s = pf(t, i) : s = Jd(t, i), !s)
        return null;
      var f = gh(a, "onBeforeInput");
      if (f.length > 0) {
        var p = new nh("onBeforeInput", "beforeinput", null, i, u);
        e.push({
          event: p,
          listeners: f
        }), p.data = s;
      }
    }
    function dh(e, t, a, i, u, s, f) {
      Zd(e, t, a, i, u), vf(e, t, a, i, u);
    }
    var gy = {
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
      return t === "input" ? !!gy[e.type] : t === "textarea";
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
    function Sy(e) {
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
      ot("onChange", ["change", "click", "focusin", "focusout", "input", "keydown", "keyup", "selectionchange"]);
    }
    function ph(e, t, a, i) {
      qu(i);
      var u = gh(t, "onChange");
      if (u.length > 0) {
        var s = new oi("onChange", "change", null, a, i);
        e.push({
          event: s,
          listeners: u
        });
      }
    }
    var _l = null, n = null;
    function r(e) {
      var t = e.nodeName && e.nodeName.toLowerCase();
      return t === "select" || t === "input" && e.type === "file";
    }
    function l(e) {
      var t = [];
      ph(t, n, e, vd(e)), xv(o, t);
    }
    function o(e) {
      bE(e, 0);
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
    zn && (m = Sy("input") && (!document.documentMode || document.documentMode > 9));
    function E(e, t) {
      _l = e, n = t, _l.attachEvent("onpropertychange", z);
    }
    function R() {
      _l && (_l.detachEvent("onpropertychange", z), _l = null, n = null);
    }
    function z(e) {
      e.propertyName === "value" && c(n) && l(e);
    }
    function I(e, t, a) {
      e === "focusin" ? (R(), E(t, a)) : e === "focusout" && R();
    }
    function W(e, t) {
      if (e === "selectionchange" || e === "keyup" || e === "keydown")
        return c(n);
    }
    function Y(e) {
      var t = e.nodeName;
      return t && t.toLowerCase() === "input" && (e.type === "checkbox" || e.type === "radio");
    }
    function le(e, t) {
      if (e === "click")
        return c(t);
    }
    function de(e, t) {
      if (e === "input" || e === "change")
        return c(t);
    }
    function he(e) {
      var t = e._wrapperState;
      !t || !t.controlled || e.type !== "number" || _e(e, "number", e.value);
    }
    function hn(e, t, a, i, u, s, f) {
      var p = a ? Ef(a) : window, v, y;
      if (r(p) ? v = d : Ms(p) ? m ? v = de : (v = W, y = I) : Y(p) && (v = le), v) {
        var g = v(t, a);
        if (g) {
          ph(e, g, i, u);
          return;
        }
      }
      y && y(t, p, a), t === "focusout" && he(p);
    }
    function D() {
      Gt("onMouseEnter", ["mouseout", "mouseover"]), Gt("onMouseLeave", ["mouseout", "mouseover"]), Gt("onPointerEnter", ["pointerout", "pointerover"]), Gt("onPointerLeave", ["pointerout", "pointerover"]);
    }
    function w(e, t, a, i, u, s, f) {
      var p = t === "mouseover" || t === "pointerover", v = t === "mouseout" || t === "pointerout";
      if (p && !Xo(i)) {
        var y = i.relatedTarget || i.fromElement;
        if (y && (Fs(y) || pp(y)))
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
        var T, L;
        if (v) {
          var U = i.relatedTarget || i.toElement;
          if (T = a, L = U ? Fs(U) : null, L !== null) {
            var H = Xr(L);
            (L !== H || L.tag !== oe && L.tag !== je) && (L = null);
          }
        } else
          T = null, L = a;
        if (T !== L) {
          var re = Yd, De = "onMouseLeave", me = "onMouseEnter", vt = "mouse";
          (t === "pointerout" || t === "pointerover") && (re = lh, De = "onPointerLeave", me = "onPointerEnter", vt = "pointer");
          var lt = T == null ? g : Ef(T), k = L == null ? g : Ef(L), j = new re(De, vt + "leave", T, i, u);
          j.target = lt, j.relatedTarget = k;
          var O = null, G = Fs(u);
          if (G === a) {
            var se = new re(me, vt + "enter", L, i, u);
            se.target = k, se.relatedTarget = lt, O = se;
          }
          wT(e, j, O, T, L);
        }
      }
    }
    function N(e, t) {
      return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
    }
    var Q = typeof Object.is == "function" ? Object.is : N;
    function pe(e, t) {
      if (Q(e, t))
        return !0;
      if (typeof e != "object" || e === null || typeof t != "object" || t === null)
        return !1;
      var a = Object.keys(e), i = Object.keys(t);
      if (a.length !== i.length)
        return !1;
      for (var u = 0; u < a.length; u++) {
        var s = a[u];
        if (!oa.call(t, s) || !Q(e[s], t[s]))
          return !1;
      }
      return !0;
    }
    function Oe(e) {
      for (; e && e.firstChild; )
        e = e.firstChild;
      return e;
    }
    function Le(e) {
      for (; e; ) {
        if (e.nextSibling)
          return e.nextSibling;
        e = e.parentNode;
      }
    }
    function Fe(e, t) {
      for (var a = Oe(e), i = 0, u = 0; a; ) {
        if (a.nodeType === _i) {
          if (u = i + a.textContent.length, i <= t && u >= t)
            return {
              node: a,
              offset: t - i
            };
          i = u;
        }
        a = Oe(Le(a));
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
      return Rt(e, u, s, f, p);
    }
    function Rt(e, t, a, i, u) {
      var s = 0, f = -1, p = -1, v = 0, y = 0, g = e, x = null;
      e: for (; ; ) {
        for (var T = null; g === t && (a === 0 || g.nodeType === _i) && (f = s + a), g === i && (u === 0 || g.nodeType === _i) && (p = s + u), g.nodeType === _i && (s += g.nodeValue.length), (T = g.firstChild) !== null; )
          x = g, g = T;
        for (; ; ) {
          if (g === e)
            break e;
          if (x === t && ++v === a && (f = s), x === i && ++y === u && (p = s), (T = g.nextSibling) !== null)
            break;
          g = x, x = g.parentNode;
        }
        g = T;
      }
      return f === -1 || p === -1 ? null : {
        start: f,
        end: p
      };
    }
    function Dl(e, t) {
      var a = e.ownerDocument || document, i = a && a.defaultView || window;
      if (i.getSelection) {
        var u = i.getSelection(), s = e.textContent.length, f = Math.min(t.start, s), p = t.end === void 0 ? f : Math.min(t.end, s);
        if (!u.extend && f > p) {
          var v = p;
          p = f, f = v;
        }
        var y = Fe(e, f), g = Fe(e, p);
        if (y && g) {
          if (u.rangeCount === 1 && u.anchorNode === y.node && u.anchorOffset === y.offset && u.focusNode === g.node && u.focusOffset === g.offset)
            return;
          var x = a.createRange();
          x.setStart(y.node, y.offset), u.removeAllRanges(), f > p ? (u.addRange(x), u.extend(g.node, g.offset)) : (x.setEnd(g.node, g.offset), u.addRange(x));
        }
      }
    }
    function vh(e) {
      return e && e.nodeType === _i;
    }
    function hE(e, t) {
      return !e || !t ? !1 : e === t ? !0 : vh(e) ? !1 : vh(t) ? hE(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1;
    }
    function lT(e) {
      return e && e.ownerDocument && hE(e.ownerDocument.documentElement, e);
    }
    function uT(e) {
      try {
        return typeof e.contentWindow.location.href == "string";
      } catch {
        return !1;
      }
    }
    function mE() {
      for (var e = window, t = pa(); t instanceof e.HTMLIFrameElement; ) {
        if (uT(t))
          e = t.contentWindow;
        else
          return t;
        t = pa(e.document);
      }
      return t;
    }
    function Ey(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
    }
    function oT() {
      var e = mE();
      return {
        focusedElem: e,
        selectionRange: Ey(e) ? cT(e) : null
      };
    }
    function sT(e) {
      var t = mE(), a = e.focusedElem, i = e.selectionRange;
      if (t !== a && lT(a)) {
        i !== null && Ey(a) && fT(a, i);
        for (var u = [], s = a; s = s.parentNode; )
          s.nodeType === kr && u.push({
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
    function cT(e) {
      var t;
      return "selectionStart" in e ? t = {
        start: e.selectionStart,
        end: e.selectionEnd
      } : t = jn(e), t || {
        start: 0,
        end: 0
      };
    }
    function fT(e, t) {
      var a = t.start, i = t.end;
      i === void 0 && (i = a), "selectionStart" in e ? (e.selectionStart = a, e.selectionEnd = Math.min(i, e.value.length)) : Dl(e, t);
    }
    var dT = zn && "documentMode" in document && document.documentMode <= 11;
    function pT() {
      ot("onSelect", ["focusout", "contextmenu", "dragend", "focusin", "keydown", "keyup", "mousedown", "mouseup", "selectionchange"]);
    }
    var hf = null, Cy = null, ep = null, Ry = !1;
    function vT(e) {
      if ("selectionStart" in e && Ey(e))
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
    function hT(e) {
      return e.window === e ? e.document : e.nodeType === Di ? e : e.ownerDocument;
    }
    function yE(e, t, a) {
      var i = hT(a);
      if (!(Ry || hf == null || hf !== pa(i))) {
        var u = vT(hf);
        if (!ep || !pe(ep, u)) {
          ep = u;
          var s = gh(Cy, "onSelect");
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
    function mT(e, t, a, i, u, s, f) {
      var p = a ? Ef(a) : window;
      switch (t) {
        case "focusin":
          (Ms(p) || p.contentEditable === "true") && (hf = p, Cy = a, ep = null);
          break;
        case "focusout":
          hf = null, Cy = null, ep = null;
          break;
        case "mousedown":
          Ry = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          Ry = !1, yE(e, i, u);
          break;
        case "selectionchange":
          if (dT)
            break;
        case "keydown":
        case "keyup":
          yE(e, i, u);
      }
    }
    function hh(e, t) {
      var a = {};
      return a[e.toLowerCase()] = t.toLowerCase(), a["Webkit" + e] = "webkit" + t, a["Moz" + e] = "moz" + t, a;
    }
    var mf = {
      animationend: hh("Animation", "AnimationEnd"),
      animationiteration: hh("Animation", "AnimationIteration"),
      animationstart: hh("Animation", "AnimationStart"),
      transitionend: hh("Transition", "TransitionEnd")
    }, Ty = {}, gE = {};
    zn && (gE = document.createElement("div").style, "AnimationEvent" in window || (delete mf.animationend.animation, delete mf.animationiteration.animation, delete mf.animationstart.animation), "TransitionEvent" in window || delete mf.transitionend.transition);
    function mh(e) {
      if (Ty[e])
        return Ty[e];
      if (!mf[e])
        return e;
      var t = mf[e];
      for (var a in t)
        if (t.hasOwnProperty(a) && a in gE)
          return Ty[e] = t[a];
      return e;
    }
    var SE = mh("animationend"), EE = mh("animationiteration"), CE = mh("animationstart"), RE = mh("transitionend"), TE = /* @__PURE__ */ new Map(), wE = ["abort", "auxClick", "cancel", "canPlay", "canPlayThrough", "click", "close", "contextMenu", "copy", "cut", "drag", "dragEnd", "dragEnter", "dragExit", "dragLeave", "dragOver", "dragStart", "drop", "durationChange", "emptied", "encrypted", "ended", "error", "gotPointerCapture", "input", "invalid", "keyDown", "keyPress", "keyUp", "load", "loadedData", "loadedMetadata", "loadStart", "lostPointerCapture", "mouseDown", "mouseMove", "mouseOut", "mouseOver", "mouseUp", "paste", "pause", "play", "playing", "pointerCancel", "pointerDown", "pointerMove", "pointerOut", "pointerOver", "pointerUp", "progress", "rateChange", "reset", "resize", "seeked", "seeking", "stalled", "submit", "suspend", "timeUpdate", "touchCancel", "touchEnd", "touchStart", "volumeChange", "scroll", "toggle", "touchMove", "waiting", "wheel"];
    function vo(e, t) {
      TE.set(e, t), ot(t, [e]);
    }
    function yT() {
      for (var e = 0; e < wE.length; e++) {
        var t = wE[e], a = t.toLowerCase(), i = t[0].toUpperCase() + t.slice(1);
        vo(a, "on" + i);
      }
      vo(SE, "onAnimationEnd"), vo(EE, "onAnimationIteration"), vo(CE, "onAnimationStart"), vo("dblclick", "onDoubleClick"), vo("focusin", "onFocus"), vo("focusout", "onBlur"), vo(RE, "onTransitionEnd");
    }
    function gT(e, t, a, i, u, s, f) {
      var p = TE.get(t);
      if (p !== void 0) {
        var v = oi, y = t;
        switch (t) {
          case "keypress":
            if (wl(i) === 0)
              return;
          case "keydown":
          case "keyup":
            v = ih;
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
            v = Yd;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            v = yu;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            v = oh;
            break;
          case SE:
          case EE:
          case CE:
            v = eh;
            break;
          case RE:
            v = Ta;
            break;
          case "scroll":
            v = jr;
            break;
          case "wheel":
            v = my;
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
            v = lh;
            break;
        }
        var g = (s & va) !== 0;
        {
          var x = !g && // TODO: ideally, we'd eventually add all events from
          // nonDelegatedEvents list in DOMPluginEventSystem.
          // Then we can remove this special list.
          // This is a breaking change that can wait until React 18.
          t === "scroll", T = RT(a, p, i.type, g, x);
          if (T.length > 0) {
            var L = new v(p, y, null, i, u);
            e.push({
              event: L,
              listeners: T
            });
          }
        }
      }
    }
    yT(), D(), zs(), pT(), yy();
    function ST(e, t, a, i, u, s, f) {
      gT(e, t, a, i, u, s);
      var p = (s & pd) === 0;
      p && (w(e, t, a, i, u), hn(e, t, a, i, u), mT(e, t, a, i, u), dh(e, t, a, i, u));
    }
    var tp = ["abort", "canplay", "canplaythrough", "durationchange", "emptied", "encrypted", "ended", "error", "loadeddata", "loadedmetadata", "loadstart", "pause", "play", "playing", "progress", "ratechange", "resize", "seeked", "seeking", "stalled", "suspend", "timeupdate", "volumechange", "waiting"], wy = new Set(["cancel", "close", "invalid", "load", "scroll", "toggle"].concat(tp));
    function xE(e, t, a) {
      var i = e.type || "unknown-event";
      e.currentTarget = a, Za(i, t, void 0, e), e.currentTarget = null;
    }
    function ET(e, t, a) {
      var i;
      if (a)
        for (var u = t.length - 1; u >= 0; u--) {
          var s = t[u], f = s.instance, p = s.currentTarget, v = s.listener;
          if (f !== i && e.isPropagationStopped())
            return;
          xE(e, v, p), i = f;
        }
      else
        for (var y = 0; y < t.length; y++) {
          var g = t[y], x = g.instance, T = g.currentTarget, L = g.listener;
          if (x !== i && e.isPropagationStopped())
            return;
          xE(e, L, T), i = x;
        }
    }
    function bE(e, t) {
      for (var a = (t & va) !== 0, i = 0; i < e.length; i++) {
        var u = e[i], s = u.event, f = u.listeners;
        ET(s, f, a);
      }
      Jo();
    }
    function CT(e, t, a, i, u) {
      var s = vd(a), f = [];
      ST(f, e, i, a, s, t), bE(f, t);
    }
    function an(e, t) {
      wy.has(e) || S('Did not expect a listenToNonDelegatedEvent() call for "%s". This is a bug in React. Please file an issue.', e);
      var a = !1, i = K1(t), u = xT(e);
      i.has(u) || (_E(t, e, vc, a), i.add(u));
    }
    function xy(e, t, a) {
      wy.has(e) && !t && S('Did not expect a listenToNativeEvent() call for "%s" in the bubble phase. This is a bug in React. Please file an issue.', e);
      var i = 0;
      t && (i |= va), _E(a, e, i, t);
    }
    var yh = "_reactListening" + Math.random().toString(36).slice(2);
    function np(e) {
      if (!e[yh]) {
        e[yh] = !0, it.forEach(function(a) {
          a !== "selectionchange" && (wy.has(a) || xy(a, !1, e), xy(a, !0, e));
        });
        var t = e.nodeType === Di ? e : e.ownerDocument;
        t !== null && (t[yh] || (t[yh] = !0, xy("selectionchange", !1, t)));
      }
    }
    function _E(e, t, a, i, u) {
      var s = Qn(e, t, a), f = void 0;
      Zo && (t === "touchstart" || t === "touchmove" || t === "wheel") && (f = !0), e = e, i ? f !== void 0 ? $d(e, t, s, f) : Hr(e, t, s) : f !== void 0 ? so(e, t, s, f) : Ds(e, t, s);
    }
    function DE(e, t) {
      return e === t || e.nodeType === gn && e.parentNode === t;
    }
    function by(e, t, a, i, u) {
      var s = i;
      if (!(t & dd) && !(t & vc)) {
        var f = u;
        if (i !== null) {
          var p = i;
          e: for (; ; ) {
            if (p === null)
              return;
            var v = p.tag;
            if (v === ae || v === Ce) {
              var y = p.stateNode.containerInfo;
              if (DE(y, f))
                break;
              if (v === Ce)
                for (var g = p.return; g !== null; ) {
                  var x = g.tag;
                  if (x === ae || x === Ce) {
                    var T = g.stateNode.containerInfo;
                    if (DE(T, f))
                      return;
                  }
                  g = g.return;
                }
              for (; y !== null; ) {
                var L = Fs(y);
                if (L === null)
                  return;
                var U = L.tag;
                if (U === oe || U === je) {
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
      xv(function() {
        return CT(e, t, a, s);
      });
    }
    function rp(e, t, a) {
      return {
        instance: e,
        listener: t,
        currentTarget: a
      };
    }
    function RT(e, t, a, i, u, s) {
      for (var f = t !== null ? t + "Capture" : null, p = i ? f : t, v = [], y = e, g = null; y !== null; ) {
        var x = y, T = x.stateNode, L = x.tag;
        if (L === oe && T !== null && (g = T, p !== null)) {
          var U = fl(y, p);
          U != null && v.push(rp(y, U, g));
        }
        if (u)
          break;
        y = y.return;
      }
      return v;
    }
    function gh(e, t) {
      for (var a = t + "Capture", i = [], u = e; u !== null; ) {
        var s = u, f = s.stateNode, p = s.tag;
        if (p === oe && f !== null) {
          var v = f, y = fl(u, a);
          y != null && i.unshift(rp(u, y, v));
          var g = fl(u, t);
          g != null && i.push(rp(u, g, v));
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
      while (e && e.tag !== oe);
      return e || null;
    }
    function TT(e, t) {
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
    function kE(e, t, a, i, u) {
      for (var s = t._reactName, f = [], p = a; p !== null && p !== i; ) {
        var v = p, y = v.alternate, g = v.stateNode, x = v.tag;
        if (y !== null && y === i)
          break;
        if (x === oe && g !== null) {
          var T = g;
          if (u) {
            var L = fl(p, s);
            L != null && f.unshift(rp(p, L, T));
          } else if (!u) {
            var U = fl(p, s);
            U != null && f.push(rp(p, U, T));
          }
        }
        p = p.return;
      }
      f.length !== 0 && e.push({
        event: t,
        listeners: f
      });
    }
    function wT(e, t, a, i, u) {
      var s = i && u ? TT(i, u) : null;
      i !== null && kE(e, t, i, s, !1), u !== null && a !== null && kE(e, a, u, s, !0);
    }
    function xT(e, t) {
      return e + "__bubble";
    }
    var wa = !1, ap = "dangerouslySetInnerHTML", Sh = "suppressContentEditableWarning", ho = "suppressHydrationWarning", OE = "autoFocus", Us = "children", As = "style", Eh = "__html", _y, Ch, ip, NE, Rh, LE, ME;
    _y = {
      // There are working polyfills for <dialog>. Let people use it.
      dialog: !0,
      // Electron ships a custom <webview> tag to display external web content in
      // an isolated frame and process.
      // This tag is not present in non Electron environments such as JSDom which
      // is often used for testing purposes.
      // @see https://electronjs.org/docs/api/webview-tag
      webview: !0
    }, Ch = function(e, t) {
      sd(e, t), dc(e, t), Rv(e, t, {
        registrationNameDependencies: nt,
        possibleRegistrationNames: ut
      });
    }, LE = zn && !document.documentMode, ip = function(e, t, a) {
      if (!wa) {
        var i = Th(a), u = Th(t);
        u !== i && (wa = !0, S("Prop `%s` did not match. Server: %s Client: %s", e, JSON.stringify(u), JSON.stringify(i)));
      }
    }, NE = function(e) {
      if (!wa) {
        wa = !0;
        var t = [];
        e.forEach(function(a) {
          t.push(a);
        }), S("Extra attributes from the server: %s", t);
      }
    }, Rh = function(e, t) {
      t === !1 ? S("Expected `%s` listener to be a function, instead got `false`.\n\nIf you used to conditionally omit it with %s={condition && value}, pass %s={condition ? value : undefined} instead.", e, e, e) : S("Expected `%s` listener to be a function, instead got a value of `%s` type.", e, typeof t);
    }, ME = function(e, t) {
      var a = e.namespaceURI === bi ? e.ownerDocument.createElement(e.tagName) : e.ownerDocument.createElementNS(e.namespaceURI, e.tagName);
      return a.innerHTML = t, a.innerHTML;
    };
    var bT = /\r\n?/g, _T = /\u0000|\uFFFD/g;
    function Th(e) {
      tr(e);
      var t = typeof e == "string" ? e : "" + e;
      return t.replace(bT, `
`).replace(_T, "");
    }
    function wh(e, t, a, i) {
      var u = Th(t), s = Th(e);
      if (s !== u && (i && (wa || (wa = !0, S('Text content did not match. Server: "%s" Client: "%s"', s, u))), a && ge))
        throw new Error("Text content does not match server-rendered HTML.");
    }
    function zE(e) {
      return e.nodeType === Di ? e : e.ownerDocument;
    }
    function DT() {
    }
    function xh(e) {
      e.onclick = DT;
    }
    function kT(e, t, a, i, u) {
      for (var s in i)
        if (i.hasOwnProperty(s)) {
          var f = i[s];
          if (s === As)
            f && Object.freeze(f), mv(t, f);
          else if (s === ap) {
            var p = f ? f[Eh] : void 0;
            p != null && av(t, p);
          } else if (s === Us)
            if (typeof f == "string") {
              var v = e !== "textarea" || f !== "";
              v && Iu(t, f);
            } else typeof f == "number" && Iu(t, "" + f);
          else s === Sh || s === ho || s === OE || (nt.hasOwnProperty(s) ? f != null && (typeof f != "function" && Rh(s, f), s === "onScroll" && an("scroll", t)) : f != null && Wr(t, s, f, u));
        }
    }
    function OT(e, t, a, i) {
      for (var u = 0; u < t.length; u += 2) {
        var s = t[u], f = t[u + 1];
        s === As ? mv(e, f) : s === ap ? av(e, f) : s === Us ? Iu(e, f) : Wr(e, s, f, i);
      }
    }
    function NT(e, t, a, i) {
      var u, s = zE(a), f, p = i;
      if (p === bi && (p = nd(e)), p === bi) {
        if (u = sl(e, t), !u && e !== e.toLowerCase() && S("<%s /> is using incorrect casing. Use PascalCase for React components, or lowercase for HTML elements.", e), e === "script") {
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
      return p === bi && !u && Object.prototype.toString.call(f) === "[object HTMLUnknownElement]" && !oa.call(_y, e) && (_y[e] = !0, S("The tag <%s> is unrecognized in this browser. If you meant to render a React component, start its name with an uppercase letter.", e)), f;
    }
    function LT(e, t) {
      return zE(t).createTextNode(e);
    }
    function MT(e, t, a, i) {
      var u = sl(t, a);
      Ch(t, a);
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
          for (var f = 0; f < tp.length; f++)
            an(tp[f], e);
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
          mt(e, a), s = a;
          break;
        case "select":
          Wl(e, a), s = $o(e, a), an("invalid", e);
          break;
        case "textarea":
          Jf(e, a), s = Zf(e, a), an("invalid", e);
          break;
        default:
          s = a;
      }
      switch (cc(t, s), kT(t, e, i, s, u), t) {
        case "input":
          za(e), M(e, a, !1);
          break;
        case "textarea":
          za(e), nv(e);
          break;
        case "option":
          $t(e, a);
          break;
        case "select":
          Xf(e, a);
          break;
        default:
          typeof s.onClick == "function" && xh(e);
          break;
      }
    }
    function zT(e, t, a, i, u) {
      Ch(t, i);
      var s = null, f, p;
      switch (t) {
        case "input":
          f = Yu(e, a), p = Yu(e, i), s = [];
          break;
        case "select":
          f = $o(e, a), p = $o(e, i), s = [];
          break;
        case "textarea":
          f = Zf(e, a), p = Zf(e, i), s = [];
          break;
        default:
          f = a, p = i, typeof f.onClick != "function" && typeof p.onClick == "function" && xh(e);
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
          } else v === ap || v === Us || v === Sh || v === ho || v === OE || (nt.hasOwnProperty(v) ? s || (s = []) : (s = s || []).push(v, null));
      for (v in p) {
        var T = p[v], L = f != null ? f[v] : void 0;
        if (!(!p.hasOwnProperty(v) || T === L || T == null && L == null))
          if (v === As)
            if (T && Object.freeze(T), L) {
              for (y in L)
                L.hasOwnProperty(y) && (!T || !T.hasOwnProperty(y)) && (g || (g = {}), g[y] = "");
              for (y in T)
                T.hasOwnProperty(y) && L[y] !== T[y] && (g || (g = {}), g[y] = T[y]);
            } else
              g || (s || (s = []), s.push(v, g)), g = T;
          else if (v === ap) {
            var U = T ? T[Eh] : void 0, H = L ? L[Eh] : void 0;
            U != null && H !== U && (s = s || []).push(v, U);
          } else v === Us ? (typeof T == "string" || typeof T == "number") && (s = s || []).push(v, "" + T) : v === Sh || v === ho || (nt.hasOwnProperty(v) ? (T != null && (typeof T != "function" && Rh(v, T), v === "onScroll" && an("scroll", e)), !s && L !== T && (s = [])) : (s = s || []).push(v, T));
      }
      return g && (ey(g, p[As]), (s = s || []).push(As, g)), s;
    }
    function UT(e, t, a, i, u) {
      a === "input" && u.type === "radio" && u.name != null && h(e, u);
      var s = sl(a, i), f = sl(a, u);
      switch (OT(e, t, s, f), a) {
        case "input":
          C(e, u);
          break;
        case "textarea":
          tv(e, u);
          break;
        case "select":
          uc(e, u);
          break;
      }
    }
    function AT(e) {
      {
        var t = e.toLowerCase();
        return Go.hasOwnProperty(t) && Go[t] || null;
      }
    }
    function FT(e, t, a, i, u, s, f) {
      var p, v;
      switch (p = sl(t, a), Ch(t, a), t) {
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
          for (var y = 0; y < tp.length; y++)
            an(tp[y], e);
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
          mt(e, a);
          break;
        case "select":
          Wl(e, a), an("invalid", e);
          break;
        case "textarea":
          Jf(e, a), an("invalid", e);
          break;
      }
      cc(t, a);
      {
        v = /* @__PURE__ */ new Set();
        for (var g = e.attributes, x = 0; x < g.length; x++) {
          var T = g[x].name.toLowerCase();
          switch (T) {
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
      for (var U in a)
        if (a.hasOwnProperty(U)) {
          var H = a[U];
          if (U === Us)
            typeof H == "string" ? e.textContent !== H && (a[ho] !== !0 && wh(e.textContent, H, s, f), L = [Us, H]) : typeof H == "number" && e.textContent !== "" + H && (a[ho] !== !0 && wh(e.textContent, H, s, f), L = [Us, "" + H]);
          else if (nt.hasOwnProperty(U))
            H != null && (typeof H != "function" && Rh(U, H), U === "onScroll" && an("scroll", e));
          else if (f && // Convince Flow we've calculated it (it's DEV-only in this method.)
          typeof p == "boolean") {
            var re = void 0, De = ln(U);
            if (a[ho] !== !0) {
              if (!(U === Sh || U === ho || // Controlled attributes are not validated
              // TODO: Only ignore them on controlled tags.
              U === "value" || U === "checked" || U === "selected")) {
                if (U === ap) {
                  var me = e.innerHTML, vt = H ? H[Eh] : void 0;
                  if (vt != null) {
                    var lt = ME(e, vt);
                    lt !== me && ip(U, me, lt);
                  }
                } else if (U === As) {
                  if (v.delete(U), LE) {
                    var k = Zm(H);
                    re = e.getAttribute("style"), k !== re && ip(U, re, k);
                  }
                } else if (p && !b)
                  v.delete(U.toLowerCase()), re = Uo(e, U, H), H !== re && ip(U, re, H);
                else if (!sn(U, De, p) && !nr(U, H, De, p)) {
                  var j = !1;
                  if (De !== null)
                    v.delete(De.attributeName), re = zo(e, U, H, De);
                  else {
                    var O = i;
                    if (O === bi && (O = nd(t)), O === bi)
                      v.delete(U.toLowerCase());
                    else {
                      var G = AT(U);
                      G !== null && G !== U && (j = !0, v.delete(G)), v.delete(U);
                    }
                    re = Uo(e, U, H);
                  }
                  var se = b;
                  !se && H !== re && !j && ip(U, re, H);
                }
              }
            }
          }
        }
      switch (f && // $FlowFixMe - Should be inferred as not undefined.
      v.size > 0 && a[ho] !== !0 && NE(v), t) {
        case "input":
          za(e), M(e, a, !0);
          break;
        case "textarea":
          za(e), nv(e);
          break;
        case "select":
        case "option":
          break;
        default:
          typeof a.onClick == "function" && xh(e);
          break;
      }
      return L;
    }
    function HT(e, t, a) {
      var i = e.nodeValue !== t;
      return i;
    }
    function Dy(e, t) {
      {
        if (wa)
          return;
        wa = !0, S("Did not expect server HTML to contain a <%s> in <%s>.", t.nodeName.toLowerCase(), e.nodeName.toLowerCase());
      }
    }
    function ky(e, t) {
      {
        if (wa)
          return;
        wa = !0, S('Did not expect server HTML to contain the text node "%s" in <%s>.', t.nodeValue, e.nodeName.toLowerCase());
      }
    }
    function Oy(e, t, a) {
      {
        if (wa)
          return;
        wa = !0, S("Expected server HTML to contain a matching <%s> in <%s>.", t, e.nodeName.toLowerCase());
      }
    }
    function Ny(e, t) {
      {
        if (t === "" || wa)
          return;
        wa = !0, S('Expected server HTML to contain a matching text node for "%s" in <%s>.', t, e.nodeName.toLowerCase());
      }
    }
    function jT(e, t, a) {
      switch (t) {
        case "input":
          F(e, a);
          return;
        case "textarea":
          Gm(e, a);
          return;
        case "select":
          Kf(e, a);
          return;
      }
    }
    var lp = function() {
    }, up = function() {
    };
    {
      var VT = ["address", "applet", "area", "article", "aside", "base", "basefont", "bgsound", "blockquote", "body", "br", "button", "caption", "center", "col", "colgroup", "dd", "details", "dir", "div", "dl", "dt", "embed", "fieldset", "figcaption", "figure", "footer", "form", "frame", "frameset", "h1", "h2", "h3", "h4", "h5", "h6", "head", "header", "hgroup", "hr", "html", "iframe", "img", "input", "isindex", "li", "link", "listing", "main", "marquee", "menu", "menuitem", "meta", "nav", "noembed", "noframes", "noscript", "object", "ol", "p", "param", "plaintext", "pre", "script", "section", "select", "source", "style", "summary", "table", "tbody", "td", "template", "textarea", "tfoot", "th", "thead", "title", "tr", "track", "ul", "wbr", "xmp"], UE = [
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
      ], BT = UE.concat(["button"]), PT = ["dd", "dt", "li", "option", "optgroup", "p", "rp", "rt"], AE = {
        current: null,
        formTag: null,
        aTagInScope: null,
        buttonTagInScope: null,
        nobrTagInScope: null,
        pTagInButtonScope: null,
        listItemTagAutoclosing: null,
        dlItemTagAutoclosing: null
      };
      up = function(e, t) {
        var a = rt({}, e || AE), i = {
          tag: t
        };
        return UE.indexOf(t) !== -1 && (a.aTagInScope = null, a.buttonTagInScope = null, a.nobrTagInScope = null), BT.indexOf(t) !== -1 && (a.pTagInButtonScope = null), VT.indexOf(t) !== -1 && t !== "address" && t !== "div" && t !== "p" && (a.listItemTagAutoclosing = null, a.dlItemTagAutoclosing = null), a.current = i, t === "form" && (a.formTag = i), t === "a" && (a.aTagInScope = i), t === "button" && (a.buttonTagInScope = i), t === "nobr" && (a.nobrTagInScope = i), t === "p" && (a.pTagInButtonScope = i), t === "li" && (a.listItemTagAutoclosing = i), (t === "dd" || t === "dt") && (a.dlItemTagAutoclosing = i), a;
      };
      var $T = function(e, t) {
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
            return PT.indexOf(t) === -1;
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
      }, YT = function(e, t) {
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
      }, FE = {};
      lp = function(e, t, a) {
        a = a || AE;
        var i = a.current, u = i && i.tag;
        t != null && (e != null && S("validateDOMNesting: when childText is passed, childTag should be null"), e = "#text");
        var s = $T(e, u) ? null : i, f = s ? null : YT(e, a), p = s || f;
        if (p) {
          var v = p.tag, y = !!s + "|" + e + "|" + v;
          if (!FE[y]) {
            FE[y] = !0;
            var g = e, x = "";
            if (e === "#text" ? /\S/.test(t) ? g = "Text nodes" : (g = "Whitespace text nodes", x = " Make sure you don't have any extra whitespace between tags on each line of your source code.") : g = "<" + e + ">", s) {
              var T = "";
              v === "table" && e === "tr" && (T += " Add a <tbody>, <thead> or <tfoot> to your code to match the DOM tree generated by the browser."), S("validateDOMNesting(...): %s cannot appear as a child of <%s>.%s%s", g, v, x, T);
            } else
              S("validateDOMNesting(...): %s cannot appear as a descendant of <%s>.", g, v);
          }
        }
      };
    }
    var bh = "suppressHydrationWarning", _h = "$", Dh = "/$", op = "$?", sp = "$!", IT = "style", Ly = null, My = null;
    function QT(e) {
      var t, a, i = e.nodeType;
      switch (i) {
        case Di:
        case ad: {
          t = i === Di ? "#document" : "#fragment";
          var u = e.documentElement;
          a = u ? u.namespaceURI : rd(null, "");
          break;
        }
        default: {
          var s = i === gn ? e.parentNode : e, f = s.namespaceURI || null;
          t = s.tagName, a = rd(f, t);
          break;
        }
      }
      {
        var p = t.toLowerCase(), v = up(null, p);
        return {
          namespace: a,
          ancestorInfo: v
        };
      }
    }
    function WT(e, t, a) {
      {
        var i = e, u = rd(i.namespace, t), s = up(i.ancestorInfo, t);
        return {
          namespace: u,
          ancestorInfo: s
        };
      }
    }
    function lD(e) {
      return e;
    }
    function GT(e) {
      Ly = wn(), My = oT();
      var t = null;
      return Ln(!1), t;
    }
    function qT(e) {
      sT(My), Ln(Ly), Ly = null, My = null;
    }
    function XT(e, t, a, i, u) {
      var s;
      {
        var f = i;
        if (lp(e, null, f.ancestorInfo), typeof t.children == "string" || typeof t.children == "number") {
          var p = "" + t.children, v = up(f.ancestorInfo, e);
          lp(null, p, v);
        }
        s = f.namespace;
      }
      var y = NT(e, t, a, s);
      return dp(u, y), By(y, t), y;
    }
    function KT(e, t) {
      e.appendChild(t);
    }
    function ZT(e, t, a, i, u) {
      switch (MT(e, t, a, i), t) {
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
    function JT(e, t, a, i, u, s) {
      {
        var f = s;
        if (typeof i.children != typeof a.children && (typeof i.children == "string" || typeof i.children == "number")) {
          var p = "" + i.children, v = up(f.ancestorInfo, t);
          lp(null, p, v);
        }
      }
      return zT(e, t, a, i);
    }
    function zy(e, t) {
      return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
    }
    function e1(e, t, a, i) {
      {
        var u = a;
        lp(null, e, u.ancestorInfo);
      }
      var s = LT(e, t);
      return dp(i, s), s;
    }
    function t1() {
      var e = window.event;
      return e === void 0 ? Ea : rf(e.type);
    }
    var Uy = typeof setTimeout == "function" ? setTimeout : void 0, n1 = typeof clearTimeout == "function" ? clearTimeout : void 0, Ay = -1, HE = typeof Promise == "function" ? Promise : void 0, r1 = typeof queueMicrotask == "function" ? queueMicrotask : typeof HE < "u" ? function(e) {
      return HE.resolve(null).then(e).catch(a1);
    } : Uy;
    function a1(e) {
      setTimeout(function() {
        throw e;
      });
    }
    function i1(e, t, a, i) {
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
    function l1(e, t, a, i, u, s) {
      UT(e, t, a, i, u), By(e, u);
    }
    function jE(e) {
      Iu(e, "");
    }
    function u1(e, t, a) {
      e.nodeValue = a;
    }
    function o1(e, t) {
      e.appendChild(t);
    }
    function s1(e, t) {
      var a;
      e.nodeType === gn ? (a = e.parentNode, a.insertBefore(t, e)) : (a = e, a.appendChild(t));
      var i = e._reactRootContainer;
      i == null && a.onclick === null && xh(a);
    }
    function c1(e, t, a) {
      e.insertBefore(t, a);
    }
    function f1(e, t, a) {
      e.nodeType === gn ? e.parentNode.insertBefore(t, a) : e.insertBefore(t, a);
    }
    function d1(e, t) {
      e.removeChild(t);
    }
    function p1(e, t) {
      e.nodeType === gn ? e.parentNode.removeChild(t) : e.removeChild(t);
    }
    function Fy(e, t) {
      var a = t, i = 0;
      do {
        var u = a.nextSibling;
        if (e.removeChild(a), u && u.nodeType === gn) {
          var s = u.data;
          if (s === Dh)
            if (i === 0) {
              e.removeChild(u), vu(t);
              return;
            } else
              i--;
          else (s === _h || s === op || s === sp) && i++;
        }
        a = u;
      } while (a);
      vu(t);
    }
    function v1(e, t) {
      e.nodeType === gn ? Fy(e.parentNode, t) : e.nodeType === kr && Fy(e, t), vu(e);
    }
    function h1(e) {
      e = e;
      var t = e.style;
      typeof t.setProperty == "function" ? t.setProperty("display", "none", "important") : t.display = "none";
    }
    function m1(e) {
      e.nodeValue = "";
    }
    function y1(e, t) {
      e = e;
      var a = t[IT], i = a != null && a.hasOwnProperty("display") ? a.display : null;
      e.style.display = sc("display", i);
    }
    function g1(e, t) {
      e.nodeValue = t;
    }
    function S1(e) {
      e.nodeType === kr ? e.textContent = "" : e.nodeType === Di && e.documentElement && e.removeChild(e.documentElement);
    }
    function E1(e, t, a) {
      return e.nodeType !== kr || t.toLowerCase() !== e.nodeName.toLowerCase() ? null : e;
    }
    function C1(e, t) {
      return t === "" || e.nodeType !== _i ? null : e;
    }
    function R1(e) {
      return e.nodeType !== gn ? null : e;
    }
    function VE(e) {
      return e.data === op;
    }
    function Hy(e) {
      return e.data === sp;
    }
    function T1(e) {
      var t = e.nextSibling && e.nextSibling.dataset, a, i, u;
      return t && (a = t.dgst, i = t.msg, u = t.stck), {
        message: i,
        digest: a,
        stack: u
      };
    }
    function w1(e, t) {
      e._reactRetry = t;
    }
    function kh(e) {
      for (; e != null; e = e.nextSibling) {
        var t = e.nodeType;
        if (t === kr || t === _i)
          break;
        if (t === gn) {
          var a = e.data;
          if (a === _h || a === sp || a === op)
            break;
          if (a === Dh)
            return null;
        }
      }
      return e;
    }
    function cp(e) {
      return kh(e.nextSibling);
    }
    function x1(e) {
      return kh(e.firstChild);
    }
    function b1(e) {
      return kh(e.firstChild);
    }
    function _1(e) {
      return kh(e.nextSibling);
    }
    function D1(e, t, a, i, u, s, f) {
      dp(s, e), By(e, a);
      var p;
      {
        var v = u;
        p = v.namespace;
      }
      var y = (s.mode & Xe) !== xe;
      return FT(e, t, a, p, i, y, f);
    }
    function k1(e, t, a, i) {
      return dp(a, e), a.mode & Xe, HT(e, t);
    }
    function O1(e, t) {
      dp(t, e);
    }
    function N1(e) {
      for (var t = e.nextSibling, a = 0; t; ) {
        if (t.nodeType === gn) {
          var i = t.data;
          if (i === Dh) {
            if (a === 0)
              return cp(t);
            a--;
          } else (i === _h || i === sp || i === op) && a++;
        }
        t = t.nextSibling;
      }
      return null;
    }
    function BE(e) {
      for (var t = e.previousSibling, a = 0; t; ) {
        if (t.nodeType === gn) {
          var i = t.data;
          if (i === _h || i === sp || i === op) {
            if (a === 0)
              return t;
            a--;
          } else i === Dh && a++;
        }
        t = t.previousSibling;
      }
      return null;
    }
    function L1(e) {
      vu(e);
    }
    function M1(e) {
      vu(e);
    }
    function z1(e) {
      return e !== "head" && e !== "body";
    }
    function U1(e, t, a, i) {
      var u = !0;
      wh(t.nodeValue, a, i, u);
    }
    function A1(e, t, a, i, u, s) {
      if (t[bh] !== !0) {
        var f = !0;
        wh(i.nodeValue, u, s, f);
      }
    }
    function F1(e, t) {
      t.nodeType === kr ? Dy(e, t) : t.nodeType === gn || ky(e, t);
    }
    function H1(e, t) {
      {
        var a = e.parentNode;
        a !== null && (t.nodeType === kr ? Dy(a, t) : t.nodeType === gn || ky(a, t));
      }
    }
    function j1(e, t, a, i, u) {
      (u || t[bh] !== !0) && (i.nodeType === kr ? Dy(a, i) : i.nodeType === gn || ky(a, i));
    }
    function V1(e, t, a) {
      Oy(e, t);
    }
    function B1(e, t) {
      Ny(e, t);
    }
    function P1(e, t, a) {
      {
        var i = e.parentNode;
        i !== null && Oy(i, t);
      }
    }
    function $1(e, t) {
      {
        var a = e.parentNode;
        a !== null && Ny(a, t);
      }
    }
    function Y1(e, t, a, i, u, s) {
      (s || t[bh] !== !0) && Oy(a, i);
    }
    function I1(e, t, a, i, u) {
      (u || t[bh] !== !0) && Ny(a, i);
    }
    function Q1(e) {
      S("An error occurred during hydration. The server HTML was replaced with client content in <%s>.", e.nodeName.toLowerCase());
    }
    function W1(e) {
      np(e);
    }
    var gf = Math.random().toString(36).slice(2), Sf = "__reactFiber$" + gf, jy = "__reactProps$" + gf, fp = "__reactContainer$" + gf, Vy = "__reactEvents$" + gf, G1 = "__reactListeners$" + gf, q1 = "__reactHandles$" + gf;
    function X1(e) {
      delete e[Sf], delete e[jy], delete e[Vy], delete e[G1], delete e[q1];
    }
    function dp(e, t) {
      t[Sf] = e;
    }
    function Oh(e, t) {
      t[fp] = e;
    }
    function PE(e) {
      e[fp] = null;
    }
    function pp(e) {
      return !!e[fp];
    }
    function Fs(e) {
      var t = e[Sf];
      if (t)
        return t;
      for (var a = e.parentNode; a; ) {
        if (t = a[fp] || a[Sf], t) {
          var i = t.alternate;
          if (t.child !== null || i !== null && i.child !== null)
            for (var u = BE(e); u !== null; ) {
              var s = u[Sf];
              if (s)
                return s;
              u = BE(u);
            }
          return t;
        }
        e = a, a = e.parentNode;
      }
      return null;
    }
    function mo(e) {
      var t = e[Sf] || e[fp];
      return t && (t.tag === oe || t.tag === je || t.tag === Re || t.tag === ae) ? t : null;
    }
    function Ef(e) {
      if (e.tag === oe || e.tag === je)
        return e.stateNode;
      throw new Error("getNodeFromInstance: Invalid argument.");
    }
    function Nh(e) {
      return e[jy] || null;
    }
    function By(e, t) {
      e[jy] = t;
    }
    function K1(e) {
      var t = e[Vy];
      return t === void 0 && (t = e[Vy] = /* @__PURE__ */ new Set()), t;
    }
    var $E = {}, YE = _.ReactDebugCurrentFrame;
    function Lh(e) {
      if (e) {
        var t = e._owner, a = Ti(e.type, e._source, t ? t.type : null);
        YE.setExtraStackFrame(a);
      } else
        YE.setExtraStackFrame(null);
    }
    function ji(e, t, a, i, u) {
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
            p && !(p instanceof Error) && (Lh(u), S("%s: type specification of %s `%s` is invalid; the type checker function must return `null` or an `Error` but returned a %s. You may have forgotten to pass an argument to the type checker creator (arrayOf, instanceOf, objectOf, oneOf, oneOfType, and shape all require an argument).", i || "React class", a, f, typeof p), Lh(null)), p instanceof Error && !(p.message in $E) && ($E[p.message] = !0, Lh(u), S("Failed %s type: %s", a, p.message), Lh(null));
          }
      }
    }
    var Py = [], Mh;
    Mh = [];
    var Eu = -1;
    function yo(e) {
      return {
        current: e
      };
    }
    function Vr(e, t) {
      if (Eu < 0) {
        S("Unexpected pop.");
        return;
      }
      t !== Mh[Eu] && S("Unexpected Fiber popped."), e.current = Py[Eu], Py[Eu] = null, Mh[Eu] = null, Eu--;
    }
    function Br(e, t, a) {
      Eu++, Py[Eu] = e.current, Mh[Eu] = a, e.current = t;
    }
    var $y;
    $y = {};
    var Pa = {};
    Object.freeze(Pa);
    var Cu = yo(Pa), kl = yo(!1), Yy = Pa;
    function Cf(e, t, a) {
      return a && Ol(t) ? Yy : Cu.current;
    }
    function IE(e, t, a) {
      {
        var i = e.stateNode;
        i.__reactInternalMemoizedUnmaskedChildContext = t, i.__reactInternalMemoizedMaskedChildContext = a;
      }
    }
    function Rf(e, t) {
      {
        var a = e.type, i = a.contextTypes;
        if (!i)
          return Pa;
        var u = e.stateNode;
        if (u && u.__reactInternalMemoizedUnmaskedChildContext === t)
          return u.__reactInternalMemoizedMaskedChildContext;
        var s = {};
        for (var f in i)
          s[f] = t[f];
        {
          var p = He(e) || "Unknown";
          ji(i, s, "context", p);
        }
        return u && IE(e, t, s), s;
      }
    }
    function zh() {
      return kl.current;
    }
    function Ol(e) {
      {
        var t = e.childContextTypes;
        return t != null;
      }
    }
    function Uh(e) {
      Vr(kl, e), Vr(Cu, e);
    }
    function Iy(e) {
      Vr(kl, e), Vr(Cu, e);
    }
    function QE(e, t, a) {
      {
        if (Cu.current !== Pa)
          throw new Error("Unexpected context found on stack. This error is likely caused by a bug in React. Please file an issue.");
        Br(Cu, t, e), Br(kl, a, e);
      }
    }
    function WE(e, t, a) {
      {
        var i = e.stateNode, u = t.childContextTypes;
        if (typeof i.getChildContext != "function") {
          {
            var s = He(e) || "Unknown";
            $y[s] || ($y[s] = !0, S("%s.childContextTypes is specified but there is no getChildContext() method on the instance. You can either define getChildContext() on %s or remove childContextTypes from it.", s, s));
          }
          return a;
        }
        var f = i.getChildContext();
        for (var p in f)
          if (!(p in u))
            throw new Error((He(e) || "Unknown") + '.getChildContext(): key "' + p + '" is not defined in childContextTypes.');
        {
          var v = He(e) || "Unknown";
          ji(u, f, "child context", v);
        }
        return rt({}, a, f);
      }
    }
    function Ah(e) {
      {
        var t = e.stateNode, a = t && t.__reactInternalMemoizedMergedChildContext || Pa;
        return Yy = Cu.current, Br(Cu, a, e), Br(kl, kl.current, e), !0;
      }
    }
    function GE(e, t, a) {
      {
        var i = e.stateNode;
        if (!i)
          throw new Error("Expected to have an instance by this point. This error is likely caused by a bug in React. Please file an issue.");
        if (a) {
          var u = WE(e, t, Yy);
          i.__reactInternalMemoizedMergedChildContext = u, Vr(kl, e), Vr(Cu, e), Br(Cu, u, e), Br(kl, a, e);
        } else
          Vr(kl, e), Br(kl, a, e);
      }
    }
    function Z1(e) {
      {
        if (!eu(e) || e.tag !== fe)
          throw new Error("Expected subtree parent to be a mounted class component. This error is likely caused by a bug in React. Please file an issue.");
        var t = e;
        do {
          switch (t.tag) {
            case ae:
              return t.stateNode.context;
            case fe: {
              var a = t.type;
              if (Ol(a))
                return t.stateNode.__reactInternalMemoizedMergedChildContext;
              break;
            }
          }
          t = t.return;
        } while (t !== null);
        throw new Error("Found unexpected detached subtree parent. This error is likely caused by a bug in React. Please file an issue.");
      }
    }
    var go = 0, Fh = 1, Ru = null, Qy = !1, Wy = !1;
    function qE(e) {
      Ru === null ? Ru = [e] : Ru.push(e);
    }
    function J1(e) {
      Qy = !0, qE(e);
    }
    function XE() {
      Qy && So();
    }
    function So() {
      if (!Wy && Ru !== null) {
        Wy = !0;
        var e = 0, t = Ra();
        try {
          var a = !0, i = Ru;
          for (Tn(dr); e < i.length; e++) {
            var u = i[e];
            do
              u = u(a);
            while (u !== null);
          }
          Ru = null, Qy = !1;
        } catch (s) {
          throw Ru !== null && (Ru = Ru.slice(e + 1)), md(ns, So), s;
        } finally {
          Tn(t), Wy = !1;
        }
      }
      return null;
    }
    var Tf = [], wf = 0, Hh = null, jh = 0, si = [], ci = 0, Hs = null, Tu = 1, wu = "";
    function ew(e) {
      return Vs(), (e.flags & Ja) !== we;
    }
    function tw(e) {
      return Vs(), jh;
    }
    function nw() {
      var e = wu, t = Tu, a = t & ~rw(t);
      return a.toString(32) + e;
    }
    function js(e, t) {
      Vs(), Tf[wf++] = jh, Tf[wf++] = Hh, Hh = e, jh = t;
    }
    function KE(e, t, a) {
      Vs(), si[ci++] = Tu, si[ci++] = wu, si[ci++] = Hs, Hs = e;
      var i = Tu, u = wu, s = Vh(i) - 1, f = i & ~(1 << s), p = a + 1, v = Vh(t) + s;
      if (v > 30) {
        var y = s - s % 5, g = (1 << y) - 1, x = (f & g).toString(32), T = f >> y, L = s - y, U = Vh(t) + L, H = p << L, re = H | T, De = x + u;
        Tu = 1 << U | re, wu = De;
      } else {
        var me = p << s, vt = me | f, lt = u;
        Tu = 1 << v | vt, wu = lt;
      }
    }
    function Gy(e) {
      Vs();
      var t = e.return;
      if (t !== null) {
        var a = 1, i = 0;
        js(e, a), KE(e, a, i);
      }
    }
    function Vh(e) {
      return 32 - Cn(e);
    }
    function rw(e) {
      return 1 << Vh(e) - 1;
    }
    function qy(e) {
      for (; e === Hh; )
        Hh = Tf[--wf], Tf[wf] = null, jh = Tf[--wf], Tf[wf] = null;
      for (; e === Hs; )
        Hs = si[--ci], si[ci] = null, wu = si[--ci], si[ci] = null, Tu = si[--ci], si[ci] = null;
    }
    function aw() {
      return Vs(), Hs !== null ? {
        id: Tu,
        overflow: wu
      } : null;
    }
    function iw(e, t) {
      Vs(), si[ci++] = Tu, si[ci++] = wu, si[ci++] = Hs, Tu = t.id, wu = t.overflow, Hs = e;
    }
    function Vs() {
      yr() || S("Expected to be hydrating. This is a bug in React. Please file an issue.");
    }
    var mr = null, fi = null, Vi = !1, Bs = !1, Eo = null;
    function lw() {
      Vi && S("We should not be hydrating here. This is a bug in React. Please file a bug.");
    }
    function ZE() {
      Bs = !0;
    }
    function uw() {
      return Bs;
    }
    function ow(e) {
      var t = e.stateNode.containerInfo;
      return fi = b1(t), mr = e, Vi = !0, Eo = null, Bs = !1, !0;
    }
    function sw(e, t, a) {
      return fi = _1(t), mr = e, Vi = !0, Eo = null, Bs = !1, a !== null && iw(e, a), !0;
    }
    function JE(e, t) {
      switch (e.tag) {
        case ae: {
          F1(e.stateNode.containerInfo, t);
          break;
        }
        case oe: {
          var a = (e.mode & Xe) !== xe;
          j1(
            e.type,
            e.memoizedProps,
            e.stateNode,
            t,
            // TODO: Delete this argument when we remove the legacy root API.
            a
          );
          break;
        }
        case Re: {
          var i = e.memoizedState;
          i.dehydrated !== null && H1(i.dehydrated, t);
          break;
        }
      }
    }
    function eC(e, t) {
      JE(e, t);
      var a = p_();
      a.stateNode = t, a.return = e;
      var i = e.deletions;
      i === null ? (e.deletions = [a], e.flags |= ha) : i.push(a);
    }
    function Xy(e, t) {
      {
        if (Bs)
          return;
        switch (e.tag) {
          case ae: {
            var a = e.stateNode.containerInfo;
            switch (t.tag) {
              case oe:
                var i = t.type;
                t.pendingProps, V1(a, i);
                break;
              case je:
                var u = t.pendingProps;
                B1(a, u);
                break;
            }
            break;
          }
          case oe: {
            var s = e.type, f = e.memoizedProps, p = e.stateNode;
            switch (t.tag) {
              case oe: {
                var v = t.type, y = t.pendingProps, g = (e.mode & Xe) !== xe;
                Y1(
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
              case je: {
                var x = t.pendingProps, T = (e.mode & Xe) !== xe;
                I1(
                  s,
                  f,
                  p,
                  x,
                  // TODO: Delete this argument when we remove the legacy root API.
                  T
                );
                break;
              }
            }
            break;
          }
          case Re: {
            var L = e.memoizedState, U = L.dehydrated;
            if (U !== null) switch (t.tag) {
              case oe:
                var H = t.type;
                t.pendingProps, P1(U, H);
                break;
              case je:
                var re = t.pendingProps;
                $1(U, re);
                break;
            }
            break;
          }
          default:
            return;
        }
      }
    }
    function tC(e, t) {
      t.flags = t.flags & ~Nr | tn, Xy(e, t);
    }
    function nC(e, t) {
      switch (e.tag) {
        case oe: {
          var a = e.type;
          e.pendingProps;
          var i = E1(t, a);
          return i !== null ? (e.stateNode = i, mr = e, fi = x1(i), !0) : !1;
        }
        case je: {
          var u = e.pendingProps, s = C1(t, u);
          return s !== null ? (e.stateNode = s, mr = e, fi = null, !0) : !1;
        }
        case Re: {
          var f = R1(t);
          if (f !== null) {
            var p = {
              dehydrated: f,
              treeContext: aw(),
              retryLane: Ur
            };
            e.memoizedState = p;
            var v = v_(f);
            return v.return = e, e.child = v, mr = e, fi = null, !0;
          }
          return !1;
        }
        default:
          return !1;
      }
    }
    function Ky(e) {
      return (e.mode & Xe) !== xe && (e.flags & Se) === we;
    }
    function Zy(e) {
      throw new Error("Hydration failed because the initial UI does not match what was rendered on the server.");
    }
    function Jy(e) {
      if (Vi) {
        var t = fi;
        if (!t) {
          Ky(e) && (Xy(mr, e), Zy()), tC(mr, e), Vi = !1, mr = e;
          return;
        }
        var a = t;
        if (!nC(e, t)) {
          Ky(e) && (Xy(mr, e), Zy()), t = cp(a);
          var i = mr;
          if (!t || !nC(e, t)) {
            tC(mr, e), Vi = !1, mr = e;
            return;
          }
          eC(i, a);
        }
      }
    }
    function cw(e, t, a) {
      var i = e.stateNode, u = !Bs, s = D1(i, e.type, e.memoizedProps, t, a, e, u);
      return e.updateQueue = s, s !== null;
    }
    function fw(e) {
      var t = e.stateNode, a = e.memoizedProps, i = k1(t, a, e);
      if (i) {
        var u = mr;
        if (u !== null)
          switch (u.tag) {
            case ae: {
              var s = u.stateNode.containerInfo, f = (u.mode & Xe) !== xe;
              U1(
                s,
                t,
                a,
                // TODO: Delete this argument when we remove the legacy root API.
                f
              );
              break;
            }
            case oe: {
              var p = u.type, v = u.memoizedProps, y = u.stateNode, g = (u.mode & Xe) !== xe;
              A1(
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
    function dw(e) {
      var t = e.memoizedState, a = t !== null ? t.dehydrated : null;
      if (!a)
        throw new Error("Expected to have a hydrated suspense instance. This error is likely caused by a bug in React. Please file an issue.");
      O1(a, e);
    }
    function pw(e) {
      var t = e.memoizedState, a = t !== null ? t.dehydrated : null;
      if (!a)
        throw new Error("Expected to have a hydrated suspense instance. This error is likely caused by a bug in React. Please file an issue.");
      return N1(a);
    }
    function rC(e) {
      for (var t = e.return; t !== null && t.tag !== oe && t.tag !== ae && t.tag !== Re; )
        t = t.return;
      mr = t;
    }
    function Bh(e) {
      if (e !== mr)
        return !1;
      if (!Vi)
        return rC(e), Vi = !0, !1;
      if (e.tag !== ae && (e.tag !== oe || z1(e.type) && !zy(e.type, e.memoizedProps))) {
        var t = fi;
        if (t)
          if (Ky(e))
            aC(e), Zy();
          else
            for (; t; )
              eC(e, t), t = cp(t);
      }
      return rC(e), e.tag === Re ? fi = pw(e) : fi = mr ? cp(e.stateNode) : null, !0;
    }
    function vw() {
      return Vi && fi !== null;
    }
    function aC(e) {
      for (var t = fi; t; )
        JE(e, t), t = cp(t);
    }
    function xf() {
      mr = null, fi = null, Vi = !1, Bs = !1;
    }
    function iC() {
      Eo !== null && (Z0(Eo), Eo = null);
    }
    function yr() {
      return Vi;
    }
    function eg(e) {
      Eo === null ? Eo = [e] : Eo.push(e);
    }
    var hw = _.ReactCurrentBatchConfig, mw = null;
    function yw() {
      return hw.transition;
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
      var gw = function(e) {
        for (var t = null, a = e; a !== null; )
          a.mode & Ut && (t = a), a = a.return;
        return t;
      }, Ps = function(e) {
        var t = [];
        return e.forEach(function(a) {
          t.push(a);
        }), t.sort().join(", ");
      }, vp = [], hp = [], mp = [], yp = [], gp = [], Sp = [], $s = /* @__PURE__ */ new Set();
      Bi.recordUnsafeLifecycleWarnings = function(e, t) {
        $s.has(e.type) || (typeof t.componentWillMount == "function" && // Don't warn about react-lifecycles-compat polyfilled components.
        t.componentWillMount.__suppressDeprecationWarning !== !0 && vp.push(e), e.mode & Ut && typeof t.UNSAFE_componentWillMount == "function" && hp.push(e), typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps.__suppressDeprecationWarning !== !0 && mp.push(e), e.mode & Ut && typeof t.UNSAFE_componentWillReceiveProps == "function" && yp.push(e), typeof t.componentWillUpdate == "function" && t.componentWillUpdate.__suppressDeprecationWarning !== !0 && gp.push(e), e.mode & Ut && typeof t.UNSAFE_componentWillUpdate == "function" && Sp.push(e));
      }, Bi.flushPendingUnsafeLifecycleWarnings = function() {
        var e = /* @__PURE__ */ new Set();
        vp.length > 0 && (vp.forEach(function(T) {
          e.add(He(T) || "Component"), $s.add(T.type);
        }), vp = []);
        var t = /* @__PURE__ */ new Set();
        hp.length > 0 && (hp.forEach(function(T) {
          t.add(He(T) || "Component"), $s.add(T.type);
        }), hp = []);
        var a = /* @__PURE__ */ new Set();
        mp.length > 0 && (mp.forEach(function(T) {
          a.add(He(T) || "Component"), $s.add(T.type);
        }), mp = []);
        var i = /* @__PURE__ */ new Set();
        yp.length > 0 && (yp.forEach(function(T) {
          i.add(He(T) || "Component"), $s.add(T.type);
        }), yp = []);
        var u = /* @__PURE__ */ new Set();
        gp.length > 0 && (gp.forEach(function(T) {
          u.add(He(T) || "Component"), $s.add(T.type);
        }), gp = []);
        var s = /* @__PURE__ */ new Set();
        if (Sp.length > 0 && (Sp.forEach(function(T) {
          s.add(He(T) || "Component"), $s.add(T.type);
        }), Sp = []), t.size > 0) {
          var f = Ps(t);
          S(`Using UNSAFE_componentWillMount in strict mode is not recommended and may indicate bugs in your code. See https://reactjs.org/link/unsafe-component-lifecycles for details.

* Move code with side effects to componentDidMount, and set initial state in the constructor.

Please update the following components: %s`, f);
        }
        if (i.size > 0) {
          var p = Ps(i);
          S(`Using UNSAFE_componentWillReceiveProps in strict mode is not recommended and may indicate bugs in your code. See https://reactjs.org/link/unsafe-component-lifecycles for details.

* Move data fetching code or side effects to componentDidUpdate.
* If you're updating state whenever props change, refactor your code to use memoization techniques or move it to static getDerivedStateFromProps. Learn more at: https://reactjs.org/link/derived-state

Please update the following components: %s`, p);
        }
        if (s.size > 0) {
          var v = Ps(s);
          S(`Using UNSAFE_componentWillUpdate in strict mode is not recommended and may indicate bugs in your code. See https://reactjs.org/link/unsafe-component-lifecycles for details.

* Move data fetching code or side effects to componentDidUpdate.

Please update the following components: %s`, v);
        }
        if (e.size > 0) {
          var y = Ps(e);
          We(`componentWillMount has been renamed, and is not recommended for use. See https://reactjs.org/link/unsafe-component-lifecycles for details.

* Move code with side effects to componentDidMount, and set initial state in the constructor.
* Rename componentWillMount to UNSAFE_componentWillMount to suppress this warning in non-strict mode. In React 18.x, only the UNSAFE_ name will work. To rename all deprecated lifecycles to their new names, you can run \`npx react-codemod rename-unsafe-lifecycles\` in your project source folder.

Please update the following components: %s`, y);
        }
        if (a.size > 0) {
          var g = Ps(a);
          We(`componentWillReceiveProps has been renamed, and is not recommended for use. See https://reactjs.org/link/unsafe-component-lifecycles for details.

* Move data fetching code or side effects to componentDidUpdate.
* If you're updating state whenever props change, refactor your code to use memoization techniques or move it to static getDerivedStateFromProps. Learn more at: https://reactjs.org/link/derived-state
* Rename componentWillReceiveProps to UNSAFE_componentWillReceiveProps to suppress this warning in non-strict mode. In React 18.x, only the UNSAFE_ name will work. To rename all deprecated lifecycles to their new names, you can run \`npx react-codemod rename-unsafe-lifecycles\` in your project source folder.

Please update the following components: %s`, g);
        }
        if (u.size > 0) {
          var x = Ps(u);
          We(`componentWillUpdate has been renamed, and is not recommended for use. See https://reactjs.org/link/unsafe-component-lifecycles for details.

* Move data fetching code or side effects to componentDidUpdate.
* Rename componentWillUpdate to UNSAFE_componentWillUpdate to suppress this warning in non-strict mode. In React 18.x, only the UNSAFE_ name will work. To rename all deprecated lifecycles to their new names, you can run \`npx react-codemod rename-unsafe-lifecycles\` in your project source folder.

Please update the following components: %s`, x);
        }
      };
      var Ph = /* @__PURE__ */ new Map(), lC = /* @__PURE__ */ new Set();
      Bi.recordLegacyContextWarning = function(e, t) {
        var a = gw(e);
        if (a === null) {
          S("Expected to find a StrictMode component in a strict mode tree. This error is likely caused by a bug in React. Please file an issue.");
          return;
        }
        if (!lC.has(e.type)) {
          var i = Ph.get(a);
          (e.type.contextTypes != null || e.type.childContextTypes != null || t !== null && typeof t.getChildContext == "function") && (i === void 0 && (i = [], Ph.set(a, i)), i.push(e));
        }
      }, Bi.flushLegacyContextWarning = function() {
        Ph.forEach(function(e, t) {
          if (e.length !== 0) {
            var a = e[0], i = /* @__PURE__ */ new Set();
            e.forEach(function(s) {
              i.add(He(s) || "Component"), lC.add(s.type);
            });
            var u = Ps(i);
            try {
              Lt(a), S(`Legacy context API has been detected within a strict-mode tree.

The old API will be supported in all 16.x releases, but applications using it should migrate to the new version.

Please update the following components: %s

Learn more about this warning here: https://reactjs.org/link/legacy-context`, u);
            } finally {
              Qt();
            }
          }
        });
      }, Bi.discardPendingWarnings = function() {
        vp = [], hp = [], mp = [], yp = [], gp = [], Sp = [], Ph = /* @__PURE__ */ new Map();
      };
    }
    var tg, ng, rg, ag, ig, uC = function(e, t) {
    };
    tg = !1, ng = !1, rg = {}, ag = {}, ig = {}, uC = function(e, t) {
      if (!(e === null || typeof e != "object") && !(!e._store || e._store.validated || e.key != null)) {
        if (typeof e._store != "object")
          throw new Error("React Component in warnForMissingKey should have a _store. This error is likely caused by a bug in React. Please file an issue.");
        e._store.validated = !0;
        var a = He(t) || "Component";
        ag[a] || (ag[a] = !0, S('Each child in a list should have a unique "key" prop. See https://reactjs.org/link/warning-keys for more information.'));
      }
    };
    function Sw(e) {
      return e.prototype && e.prototype.isReactComponent;
    }
    function Ep(e, t, a) {
      var i = a.ref;
      if (i !== null && typeof i != "function" && typeof i != "object") {
        if ((e.mode & Ut || B) && // We warn in ReactElement.js if owner and self are equal for string refs
        // because these cannot be automatically converted to an arrow function
        // using a codemod. Therefore, we don't have to warn about string refs again.
        !(a._owner && a._self && a._owner.stateNode !== a._self) && // Will already throw with "Function components cannot have string refs"
        !(a._owner && a._owner.tag !== fe) && // Will already warn with "Function components cannot be given refs"
        !(typeof a.type == "function" && !Sw(a.type)) && // Will already throw with "Element ref was specified as a string (someStringRef) but no owner was set"
        a._owner) {
          var u = He(e) || "Component";
          rg[u] || (S('Component "%s" contains the string ref "%s". Support for string refs will be removed in a future major release. We recommend using useRef() or createRef() instead. Learn more about using refs safely here: https://reactjs.org/link/strict-mode-string-ref', u, i), rg[u] = !0);
        }
        if (a._owner) {
          var s = a._owner, f;
          if (s) {
            var p = s;
            if (p.tag !== fe)
              throw new Error("Function components cannot have string refs. We recommend using useRef() instead. Learn more about using refs safely here: https://reactjs.org/link/strict-mode-string-ref");
            f = p.stateNode;
          }
          if (!f)
            throw new Error("Missing owner for string ref " + i + ". This error is likely caused by a bug in React. Please file an issue.");
          var v = f;
          jl(i, "ref");
          var y = "" + i;
          if (t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === y)
            return t.ref;
          var g = function(x) {
            var T = v.refs;
            x === null ? delete T[y] : T[y] = x;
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
    function $h(e, t) {
      var a = Object.prototype.toString.call(t);
      throw new Error("Objects are not valid as a React child (found: " + (a === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : a) + "). If you meant to render a collection of children, use an array instead.");
    }
    function Yh(e) {
      {
        var t = He(e) || "Component";
        if (ig[t])
          return;
        ig[t] = !0, S("Functions are not valid as a React child. This may happen if you return a Component instead of <Component /> from render. Or maybe you meant to call this function rather than return it.");
      }
    }
    function oC(e) {
      var t = e._payload, a = e._init;
      return a(t);
    }
    function sC(e) {
      function t(k, j) {
        if (e) {
          var O = k.deletions;
          O === null ? (k.deletions = [j], k.flags |= ha) : O.push(j);
        }
      }
      function a(k, j) {
        if (!e)
          return null;
        for (var O = j; O !== null; )
          t(k, O), O = O.sibling;
        return null;
      }
      function i(k, j) {
        for (var O = /* @__PURE__ */ new Map(), G = j; G !== null; )
          G.key !== null ? O.set(G.key, G) : O.set(G.index, G), G = G.sibling;
        return O;
      }
      function u(k, j) {
        var O = Zs(k, j);
        return O.index = 0, O.sibling = null, O;
      }
      function s(k, j, O) {
        if (k.index = O, !e)
          return k.flags |= Ja, j;
        var G = k.alternate;
        if (G !== null) {
          var se = G.index;
          return se < j ? (k.flags |= tn, j) : se;
        } else
          return k.flags |= tn, j;
      }
      function f(k) {
        return e && k.alternate === null && (k.flags |= tn), k;
      }
      function p(k, j, O, G) {
        if (j === null || j.tag !== je) {
          var se = eE(O, k.mode, G);
          return se.return = k, se;
        } else {
          var ie = u(j, O);
          return ie.return = k, ie;
        }
      }
      function v(k, j, O, G) {
        var se = O.type;
        if (se === Ki)
          return g(k, j, O.props.children, G, O.key);
        if (j !== null && (j.elementType === se || // Keep this check inline so it only runs on the false path:
        vR(j, O) || // Lazy types should reconcile their resolved type.
        // We need to do this after the Hot Reloading check above,
        // because hot reloading has different semantics than prod because
        // it doesn't resuspend. So we can't let the call below suspend.
        typeof se == "object" && se !== null && se.$$typeof === Un && oC(se) === j.type)) {
          var ie = u(j, O.props);
          return ie.ref = Ep(k, j, O), ie.return = k, ie._debugSource = O._source, ie._debugOwner = O._owner, ie;
        }
        var Ae = JS(O, k.mode, G);
        return Ae.ref = Ep(k, j, O), Ae.return = k, Ae;
      }
      function y(k, j, O, G) {
        if (j === null || j.tag !== Ce || j.stateNode.containerInfo !== O.containerInfo || j.stateNode.implementation !== O.implementation) {
          var se = tE(O, k.mode, G);
          return se.return = k, se;
        } else {
          var ie = u(j, O.children || []);
          return ie.return = k, ie;
        }
      }
      function g(k, j, O, G, se) {
        if (j === null || j.tag !== at) {
          var ie = No(O, k.mode, G, se);
          return ie.return = k, ie;
        } else {
          var Ae = u(j, O);
          return Ae.return = k, Ae;
        }
      }
      function x(k, j, O) {
        if (typeof j == "string" && j !== "" || typeof j == "number") {
          var G = eE("" + j, k.mode, O);
          return G.return = k, G;
        }
        if (typeof j == "object" && j !== null) {
          switch (j.$$typeof) {
            case ca: {
              var se = JS(j, k.mode, O);
              return se.ref = Ep(k, null, j), se.return = k, se;
            }
            case _r: {
              var ie = tE(j, k.mode, O);
              return ie.return = k, ie;
            }
            case Un: {
              var Ae = j._payload, Ye = j._init;
              return x(k, Ye(Ae), O);
            }
          }
          if (qe(j) || Ot(j)) {
            var Ft = No(j, k.mode, O, null);
            return Ft.return = k, Ft;
          }
          $h(k, j);
        }
        return typeof j == "function" && Yh(k), null;
      }
      function T(k, j, O, G) {
        var se = j !== null ? j.key : null;
        if (typeof O == "string" && O !== "" || typeof O == "number")
          return se !== null ? null : p(k, j, "" + O, G);
        if (typeof O == "object" && O !== null) {
          switch (O.$$typeof) {
            case ca:
              return O.key === se ? v(k, j, O, G) : null;
            case _r:
              return O.key === se ? y(k, j, O, G) : null;
            case Un: {
              var ie = O._payload, Ae = O._init;
              return T(k, j, Ae(ie), G);
            }
          }
          if (qe(O) || Ot(O))
            return se !== null ? null : g(k, j, O, G, null);
          $h(k, O);
        }
        return typeof O == "function" && Yh(k), null;
      }
      function L(k, j, O, G, se) {
        if (typeof G == "string" && G !== "" || typeof G == "number") {
          var ie = k.get(O) || null;
          return p(j, ie, "" + G, se);
        }
        if (typeof G == "object" && G !== null) {
          switch (G.$$typeof) {
            case ca: {
              var Ae = k.get(G.key === null ? O : G.key) || null;
              return v(j, Ae, G, se);
            }
            case _r: {
              var Ye = k.get(G.key === null ? O : G.key) || null;
              return y(j, Ye, G, se);
            }
            case Un:
              var Ft = G._payload, Tt = G._init;
              return L(k, j, O, Tt(Ft), se);
          }
          if (qe(G) || Ot(G)) {
            var Mn = k.get(O) || null;
            return g(j, Mn, G, se, null);
          }
          $h(j, G);
        }
        return typeof G == "function" && Yh(j), null;
      }
      function U(k, j, O) {
        {
          if (typeof k != "object" || k === null)
            return j;
          switch (k.$$typeof) {
            case ca:
            case _r:
              uC(k, O);
              var G = k.key;
              if (typeof G != "string")
                break;
              if (j === null) {
                j = /* @__PURE__ */ new Set(), j.add(G);
                break;
              }
              if (!j.has(G)) {
                j.add(G);
                break;
              }
              S("Encountered two children with the same key, `%s`. Keys should be unique so that components maintain their identity across updates. Non-unique keys may cause children to be duplicated and/or omitted — the behavior is unsupported and could change in a future version.", G);
              break;
            case Un:
              var se = k._payload, ie = k._init;
              U(ie(se), j, O);
              break;
          }
        }
        return j;
      }
      function H(k, j, O, G) {
        for (var se = null, ie = 0; ie < O.length; ie++) {
          var Ae = O[ie];
          se = U(Ae, se, k);
        }
        for (var Ye = null, Ft = null, Tt = j, Mn = 0, wt = 0, bn = null; Tt !== null && wt < O.length; wt++) {
          Tt.index > wt ? (bn = Tt, Tt = null) : bn = Tt.sibling;
          var $r = T(k, Tt, O[wt], G);
          if ($r === null) {
            Tt === null && (Tt = bn);
            break;
          }
          e && Tt && $r.alternate === null && t(k, Tt), Mn = s($r, Mn, wt), Ft === null ? Ye = $r : Ft.sibling = $r, Ft = $r, Tt = bn;
        }
        if (wt === O.length) {
          if (a(k, Tt), yr()) {
            var wr = wt;
            js(k, wr);
          }
          return Ye;
        }
        if (Tt === null) {
          for (; wt < O.length; wt++) {
            var Ya = x(k, O[wt], G);
            Ya !== null && (Mn = s(Ya, Mn, wt), Ft === null ? Ye = Ya : Ft.sibling = Ya, Ft = Ya);
          }
          if (yr()) {
            var ia = wt;
            js(k, ia);
          }
          return Ye;
        }
        for (var la = i(k, Tt); wt < O.length; wt++) {
          var Yr = L(la, k, wt, O[wt], G);
          Yr !== null && (e && Yr.alternate !== null && la.delete(Yr.key === null ? wt : Yr.key), Mn = s(Yr, Mn, wt), Ft === null ? Ye = Yr : Ft.sibling = Yr, Ft = Yr);
        }
        if (e && la.forEach(function(Yf) {
          return t(k, Yf);
        }), yr()) {
          var Nu = wt;
          js(k, Nu);
        }
        return Ye;
      }
      function re(k, j, O, G) {
        var se = Ot(O);
        if (typeof se != "function")
          throw new Error("An object is not an iterable. This error is likely caused by a bug in React. Please file an issue.");
        {
          typeof Symbol == "function" && // $FlowFixMe Flow doesn't know about toStringTag
          O[Symbol.toStringTag] === "Generator" && (ng || S("Using Generators as children is unsupported and will likely yield unexpected results because enumerating a generator mutates it. You may convert it to an array with `Array.from()` or the `[...spread]` operator before rendering. Keep in mind you might need to polyfill these features for older browsers."), ng = !0), O.entries === se && (tg || S("Using Maps as children is not supported. Use an array of keyed ReactElements instead."), tg = !0);
          var ie = se.call(O);
          if (ie)
            for (var Ae = null, Ye = ie.next(); !Ye.done; Ye = ie.next()) {
              var Ft = Ye.value;
              Ae = U(Ft, Ae, k);
            }
        }
        var Tt = se.call(O);
        if (Tt == null)
          throw new Error("An iterable object provided no iterator.");
        for (var Mn = null, wt = null, bn = j, $r = 0, wr = 0, Ya = null, ia = Tt.next(); bn !== null && !ia.done; wr++, ia = Tt.next()) {
          bn.index > wr ? (Ya = bn, bn = null) : Ya = bn.sibling;
          var la = T(k, bn, ia.value, G);
          if (la === null) {
            bn === null && (bn = Ya);
            break;
          }
          e && bn && la.alternate === null && t(k, bn), $r = s(la, $r, wr), wt === null ? Mn = la : wt.sibling = la, wt = la, bn = Ya;
        }
        if (ia.done) {
          if (a(k, bn), yr()) {
            var Yr = wr;
            js(k, Yr);
          }
          return Mn;
        }
        if (bn === null) {
          for (; !ia.done; wr++, ia = Tt.next()) {
            var Nu = x(k, ia.value, G);
            Nu !== null && ($r = s(Nu, $r, wr), wt === null ? Mn = Nu : wt.sibling = Nu, wt = Nu);
          }
          if (yr()) {
            var Yf = wr;
            js(k, Yf);
          }
          return Mn;
        }
        for (var Zp = i(k, bn); !ia.done; wr++, ia = Tt.next()) {
          var Hl = L(Zp, k, wr, ia.value, G);
          Hl !== null && (e && Hl.alternate !== null && Zp.delete(Hl.key === null ? wr : Hl.key), $r = s(Hl, $r, wr), wt === null ? Mn = Hl : wt.sibling = Hl, wt = Hl);
        }
        if (e && Zp.forEach(function(I_) {
          return t(k, I_);
        }), yr()) {
          var Y_ = wr;
          js(k, Y_);
        }
        return Mn;
      }
      function De(k, j, O, G) {
        if (j !== null && j.tag === je) {
          a(k, j.sibling);
          var se = u(j, O);
          return se.return = k, se;
        }
        a(k, j);
        var ie = eE(O, k.mode, G);
        return ie.return = k, ie;
      }
      function me(k, j, O, G) {
        for (var se = O.key, ie = j; ie !== null; ) {
          if (ie.key === se) {
            var Ae = O.type;
            if (Ae === Ki) {
              if (ie.tag === at) {
                a(k, ie.sibling);
                var Ye = u(ie, O.props.children);
                return Ye.return = k, Ye._debugSource = O._source, Ye._debugOwner = O._owner, Ye;
              }
            } else if (ie.elementType === Ae || // Keep this check inline so it only runs on the false path:
            vR(ie, O) || // Lazy types should reconcile their resolved type.
            // We need to do this after the Hot Reloading check above,
            // because hot reloading has different semantics than prod because
            // it doesn't resuspend. So we can't let the call below suspend.
            typeof Ae == "object" && Ae !== null && Ae.$$typeof === Un && oC(Ae) === ie.type) {
              a(k, ie.sibling);
              var Ft = u(ie, O.props);
              return Ft.ref = Ep(k, ie, O), Ft.return = k, Ft._debugSource = O._source, Ft._debugOwner = O._owner, Ft;
            }
            a(k, ie);
            break;
          } else
            t(k, ie);
          ie = ie.sibling;
        }
        if (O.type === Ki) {
          var Tt = No(O.props.children, k.mode, G, O.key);
          return Tt.return = k, Tt;
        } else {
          var Mn = JS(O, k.mode, G);
          return Mn.ref = Ep(k, j, O), Mn.return = k, Mn;
        }
      }
      function vt(k, j, O, G) {
        for (var se = O.key, ie = j; ie !== null; ) {
          if (ie.key === se)
            if (ie.tag === Ce && ie.stateNode.containerInfo === O.containerInfo && ie.stateNode.implementation === O.implementation) {
              a(k, ie.sibling);
              var Ae = u(ie, O.children || []);
              return Ae.return = k, Ae;
            } else {
              a(k, ie);
              break;
            }
          else
            t(k, ie);
          ie = ie.sibling;
        }
        var Ye = tE(O, k.mode, G);
        return Ye.return = k, Ye;
      }
      function lt(k, j, O, G) {
        var se = typeof O == "object" && O !== null && O.type === Ki && O.key === null;
        if (se && (O = O.props.children), typeof O == "object" && O !== null) {
          switch (O.$$typeof) {
            case ca:
              return f(me(k, j, O, G));
            case _r:
              return f(vt(k, j, O, G));
            case Un:
              var ie = O._payload, Ae = O._init;
              return lt(k, j, Ae(ie), G);
          }
          if (qe(O))
            return H(k, j, O, G);
          if (Ot(O))
            return re(k, j, O, G);
          $h(k, O);
        }
        return typeof O == "string" && O !== "" || typeof O == "number" ? f(De(k, j, "" + O, G)) : (typeof O == "function" && Yh(k), a(k, j));
      }
      return lt;
    }
    var bf = sC(!0), cC = sC(!1);
    function Ew(e, t) {
      if (e !== null && t.child !== e.child)
        throw new Error("Resuming work not yet implemented.");
      if (t.child !== null) {
        var a = t.child, i = Zs(a, a.pendingProps);
        for (t.child = i, i.return = t; a.sibling !== null; )
          a = a.sibling, i = i.sibling = Zs(a, a.pendingProps), i.return = t;
        i.sibling = null;
      }
    }
    function Cw(e, t) {
      for (var a = e.child; a !== null; )
        o_(a, t), a = a.sibling;
    }
    var lg = yo(null), ug;
    ug = {};
    var Ih = null, _f = null, og = null, Qh = !1;
    function Wh() {
      Ih = null, _f = null, og = null, Qh = !1;
    }
    function fC() {
      Qh = !0;
    }
    function dC() {
      Qh = !1;
    }
    function pC(e, t, a) {
      Br(lg, t._currentValue, e), t._currentValue = a, t._currentRenderer !== void 0 && t._currentRenderer !== null && t._currentRenderer !== ug && S("Detected multiple renderers concurrently rendering the same context provider. This is currently unsupported."), t._currentRenderer = ug;
    }
    function sg(e, t) {
      var a = lg.current;
      Vr(lg, t), e._currentValue = a;
    }
    function cg(e, t, a) {
      for (var i = e; i !== null; ) {
        var u = i.alternate;
        if (pu(i.childLanes, t) ? u !== null && !pu(u.childLanes, t) && (u.childLanes = Ie(u.childLanes, t)) : (i.childLanes = Ie(i.childLanes, t), u !== null && (u.childLanes = Ie(u.childLanes, t))), i === a)
          break;
        i = i.return;
      }
      i !== a && S("Expected to find the propagation root when scheduling context work. This error is likely caused by a bug in React. Please file an issue.");
    }
    function Rw(e, t, a) {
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
              if (i.tag === fe) {
                var p = ms(a), v = xu(Vt, p);
                v.tag = qh;
                var y = i.updateQueue;
                if (y !== null) {
                  var g = y.shared, x = g.pending;
                  x === null ? v.next = v : (v.next = x.next, x.next = v), g.pending = v;
                }
              }
              i.lanes = Ie(i.lanes, a);
              var T = i.alternate;
              T !== null && (T.lanes = Ie(T.lanes, a)), cg(i.return, a, e), s.lanes = Ie(s.lanes, a);
              break;
            }
            f = f.next;
          }
        } else if (i.tag === Bt)
          u = i.type === e.type ? null : i.child;
        else if (i.tag === _t) {
          var L = i.return;
          if (L === null)
            throw new Error("We just came from a parent so we must have had a parent. This is a bug in React.");
          L.lanes = Ie(L.lanes, a);
          var U = L.alternate;
          U !== null && (U.lanes = Ie(U.lanes, a)), cg(L, a, e), u = i.sibling;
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
      Ih = e, _f = null, og = null;
      var a = e.dependencies;
      if (a !== null) {
        var i = a.firstContext;
        i !== null && (Ar(a.lanes, t) && Up(), a.firstContext = null);
      }
    }
    function Vn(e) {
      Qh && S("Context can only be read while React is rendering. In classes, you can read it in the render method or getDerivedStateFromProps. In function components, you can read it directly in the function body, but not inside Hooks like useReducer() or useMemo().");
      var t = e._currentValue;
      if (og !== e) {
        var a = {
          context: e,
          memoizedValue: t,
          next: null
        };
        if (_f === null) {
          if (Ih === null)
            throw new Error("Context can only be read while React is rendering. In classes, you can read it in the render method or getDerivedStateFromProps. In function components, you can read it directly in the function body, but not inside Hooks like useReducer() or useMemo().");
          _f = a, Ih.dependencies = {
            lanes: $,
            firstContext: a
          };
        } else
          _f = _f.next = a;
      }
      return t;
    }
    var Ys = null;
    function fg(e) {
      Ys === null ? Ys = [e] : Ys.push(e);
    }
    function ww() {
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
    function vC(e, t, a, i) {
      var u = t.interleaved;
      return u === null ? (a.next = a, fg(t)) : (a.next = u.next, u.next = a), t.interleaved = a, Gh(e, i);
    }
    function xw(e, t, a, i) {
      var u = t.interleaved;
      u === null ? (a.next = a, fg(t)) : (a.next = u.next, u.next = a), t.interleaved = a;
    }
    function bw(e, t, a, i) {
      var u = t.interleaved;
      return u === null ? (a.next = a, fg(t)) : (a.next = u.next, u.next = a), t.interleaved = a, Gh(e, i);
    }
    function xa(e, t) {
      return Gh(e, t);
    }
    var _w = Gh;
    function Gh(e, t) {
      e.lanes = Ie(e.lanes, t);
      var a = e.alternate;
      a !== null && (a.lanes = Ie(a.lanes, t)), a === null && (e.flags & (tn | Nr)) !== we && cR(e);
      for (var i = e, u = e.return; u !== null; )
        u.childLanes = Ie(u.childLanes, t), a = u.alternate, a !== null ? a.childLanes = Ie(a.childLanes, t) : (u.flags & (tn | Nr)) !== we && cR(e), i = u, u = u.return;
      if (i.tag === ae) {
        var s = i.stateNode;
        return s;
      } else
        return null;
    }
    var hC = 0, mC = 1, qh = 2, dg = 3, Xh = !1, pg, Kh;
    pg = !1, Kh = null;
    function vg(e) {
      var t = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: {
          pending: null,
          interleaved: null,
          lanes: $
        },
        effects: null
      };
      e.updateQueue = t;
    }
    function yC(e, t) {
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
    function xu(e, t) {
      var a = {
        eventTime: e,
        lane: t,
        tag: hC,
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
      if (Kh === u && !pg && (S("An update (setState, replaceState, or forceUpdate) was scheduled from inside an update function. Update functions should be pure, with zero side-effects. Consider using componentDidUpdate or a callback."), pg = !0), xb()) {
        var s = u.pending;
        return s === null ? t.next = t : (t.next = s.next, s.next = t), u.pending = t, _w(e, a);
      } else
        return bw(e, u, t, a);
    }
    function Zh(e, t, a) {
      var i = t.updateQueue;
      if (i !== null) {
        var u = i.shared;
        if (Md(a)) {
          var s = u.lanes;
          s = Ud(s, e.pendingLanes);
          var f = Ie(s, a);
          u.lanes = f, Jc(e, f);
        }
      }
    }
    function hg(e, t) {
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
    function Dw(e, t, a, i, u, s) {
      switch (a.tag) {
        case mC: {
          var f = a.payload;
          if (typeof f == "function") {
            fC();
            var p = f.call(s, i, u);
            {
              if (e.mode & Ut) {
                nn(!0);
                try {
                  f.call(s, i, u);
                } finally {
                  nn(!1);
                }
              }
              dC();
            }
            return p;
          }
          return f;
        }
        case dg:
          e.flags = e.flags & ~An | Se;
        case hC: {
          var v = a.payload, y;
          if (typeof v == "function") {
            fC(), y = v.call(s, i, u);
            {
              if (e.mode & Ut) {
                nn(!0);
                try {
                  v.call(s, i, u);
                } finally {
                  nn(!1);
                }
              }
              dC();
            }
          } else
            y = v;
          return y == null ? i : rt({}, i, y);
        }
        case qh:
          return Xh = !0, i;
      }
      return i;
    }
    function Jh(e, t, a, i) {
      var u = e.updateQueue;
      Xh = !1, Kh = u.shared;
      var s = u.firstBaseUpdate, f = u.lastBaseUpdate, p = u.shared.pending;
      if (p !== null) {
        u.shared.pending = null;
        var v = p, y = v.next;
        v.next = null, f === null ? s = y : f.next = y, f = v;
        var g = e.alternate;
        if (g !== null) {
          var x = g.updateQueue, T = x.lastBaseUpdate;
          T !== f && (T === null ? x.firstBaseUpdate = y : T.next = y, x.lastBaseUpdate = v);
        }
      }
      if (s !== null) {
        var L = u.baseState, U = $, H = null, re = null, De = null, me = s;
        do {
          var vt = me.lane, lt = me.eventTime;
          if (pu(i, vt)) {
            if (De !== null) {
              var j = {
                eventTime: lt,
                // This update is going to be committed so we never want uncommit
                // it. Using NoLane works because 0 is a subset of all bitmasks, so
                // this will never be skipped by the check above.
                lane: yt,
                tag: me.tag,
                payload: me.payload,
                callback: me.callback,
                next: null
              };
              De = De.next = j;
            }
            L = Dw(e, u, me, L, t, a);
            var O = me.callback;
            if (O !== null && // If the update was already committed, we should not queue its
            // callback again.
            me.lane !== yt) {
              e.flags |= Yt;
              var G = u.effects;
              G === null ? u.effects = [me] : G.push(me);
            }
          } else {
            var k = {
              eventTime: lt,
              lane: vt,
              tag: me.tag,
              payload: me.payload,
              callback: me.callback,
              next: null
            };
            De === null ? (re = De = k, H = L) : De = De.next = k, U = Ie(U, vt);
          }
          if (me = me.next, me === null) {
            if (p = u.shared.pending, p === null)
              break;
            var se = p, ie = se.next;
            se.next = null, me = ie, u.lastBaseUpdate = se, u.shared.pending = null;
          }
        } while (!0);
        De === null && (H = L), u.baseState = H, u.firstBaseUpdate = re, u.lastBaseUpdate = De;
        var Ae = u.shared.interleaved;
        if (Ae !== null) {
          var Ye = Ae;
          do
            U = Ie(U, Ye.lane), Ye = Ye.next;
          while (Ye !== Ae);
        } else s === null && (u.shared.lanes = $);
        Wp(U), e.lanes = U, e.memoizedState = L;
      }
      Kh = null;
    }
    function kw(e, t) {
      if (typeof e != "function")
        throw new Error("Invalid argument passed as callback. Expected a function. Instead " + ("received: " + e));
      e.call(t);
    }
    function gC() {
      Xh = !1;
    }
    function em() {
      return Xh;
    }
    function SC(e, t, a) {
      var i = t.effects;
      if (t.effects = null, i !== null)
        for (var u = 0; u < i.length; u++) {
          var s = i[u], f = s.callback;
          f !== null && (s.callback = null, kw(f, a));
        }
    }
    var Cp = {}, Ro = yo(Cp), Rp = yo(Cp), tm = yo(Cp);
    function nm(e) {
      if (e === Cp)
        throw new Error("Expected host context to exist. This error is likely caused by a bug in React. Please file an issue.");
      return e;
    }
    function EC() {
      var e = nm(tm.current);
      return e;
    }
    function mg(e, t) {
      Br(tm, t, e), Br(Rp, e, e), Br(Ro, Cp, e);
      var a = QT(t);
      Vr(Ro, e), Br(Ro, a, e);
    }
    function kf(e) {
      Vr(Ro, e), Vr(Rp, e), Vr(tm, e);
    }
    function yg() {
      var e = nm(Ro.current);
      return e;
    }
    function CC(e) {
      nm(tm.current);
      var t = nm(Ro.current), a = WT(t, e.type);
      t !== a && (Br(Rp, e, e), Br(Ro, a, e));
    }
    function gg(e) {
      Rp.current === e && (Vr(Ro, e), Vr(Rp, e));
    }
    var Ow = 0, RC = 1, TC = 1, Tp = 2, Pi = yo(Ow);
    function Sg(e, t) {
      return (e & t) !== 0;
    }
    function Of(e) {
      return e & RC;
    }
    function Eg(e, t) {
      return e & RC | t;
    }
    function Nw(e, t) {
      return e | t;
    }
    function To(e, t) {
      Br(Pi, t, e);
    }
    function Nf(e) {
      Vr(Pi, e);
    }
    function Lw(e, t) {
      var a = e.memoizedState;
      return a !== null ? a.dehydrated !== null : (e.memoizedProps, !0);
    }
    function rm(e) {
      for (var t = e; t !== null; ) {
        if (t.tag === Re) {
          var a = t.memoizedState;
          if (a !== null) {
            var i = a.dehydrated;
            if (i === null || VE(i) || Hy(i))
              return t;
          }
        } else if (t.tag === Ht && // revealOrder undefined can't be trusted because it don't
        // keep track of whether it suspended or not.
        t.memoizedProps.revealOrder !== void 0) {
          var u = (t.flags & Se) !== we;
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
    ), gr = (
      /*   */
      8
    ), Cg = [];
    function Rg() {
      for (var e = 0; e < Cg.length; e++) {
        var t = Cg[e];
        t._workInProgressVersionPrimary = null;
      }
      Cg.length = 0;
    }
    function Mw(e, t) {
      var a = t._getVersion, i = a(t._source);
      e.mutableSourceEagerHydrationData == null ? e.mutableSourceEagerHydrationData = [t, i] : e.mutableSourceEagerHydrationData.push(t, i);
    }
    var ue = _.ReactCurrentDispatcher, wp = _.ReactCurrentBatchConfig, Tg, Lf;
    Tg = /* @__PURE__ */ new Set();
    var Is = $, At = null, qn = null, Xn = null, am = !1, xp = !1, bp = 0, zw = 0, Uw = 25, V = null, di = null, wo = -1, wg = !1;
    function bt() {
      {
        var e = V;
        di === null ? di = [e] : di.push(e);
      }
    }
    function J() {
      {
        var e = V;
        di !== null && (wo++, di[wo] !== e && Aw(e));
      }
    }
    function Mf(e) {
      e != null && !qe(e) && S("%s received a final argument that is not an array (instead, received `%s`). When specified, the final argument must be an array.", V, typeof e);
    }
    function Aw(e) {
      {
        var t = He(At);
        if (!Tg.has(t) && (Tg.add(t), di !== null)) {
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
    function Pr() {
      throw new Error(`Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:
1. You might have mismatching versions of React and the renderer (such as React DOM)
2. You might be breaking the Rules of Hooks
3. You might have more than one copy of React in the same app
See https://reactjs.org/link/invalid-hook-call for tips about how to debug and fix this problem.`);
    }
    function xg(e, t) {
      if (wg)
        return !1;
      if (t === null)
        return S("%s received a final argument during this render, but not during the previous render. Even though the final argument is optional, its type cannot change between renders.", V), !1;
      e.length !== t.length && S(`The final argument passed to %s changed size between renders. The order and size of this array must remain constant.

Previous: %s
Incoming: %s`, V, "[" + t.join(", ") + "]", "[" + e.join(", ") + "]");
      for (var a = 0; a < t.length && a < e.length; a++)
        if (!Q(e[a], t[a]))
          return !1;
      return !0;
    }
    function zf(e, t, a, i, u, s) {
      Is = s, At = t, di = e !== null ? e._debugHookTypes : null, wo = -1, wg = e !== null && e.type !== t.type, t.memoizedState = null, t.updateQueue = null, t.lanes = $, e !== null && e.memoizedState !== null ? ue.current = IC : di !== null ? ue.current = YC : ue.current = $C;
      var f = a(i, u);
      if (xp) {
        var p = 0;
        do {
          if (xp = !1, bp = 0, p >= Uw)
            throw new Error("Too many re-renders. React limits the number of renders to prevent an infinite loop.");
          p += 1, wg = !1, qn = null, Xn = null, t.updateQueue = null, wo = -1, ue.current = QC, f = a(i, u);
        } while (xp);
      }
      ue.current = ym, t._debugHookTypes = di;
      var v = qn !== null && qn.next !== null;
      if (Is = $, At = null, qn = null, Xn = null, V = null, di = null, wo = -1, e !== null && (e.flags & En) !== (t.flags & En) && // Disable this warning in legacy mode, because legacy Suspense is weird
      // and creates false positives. To make this work in legacy mode, we'd
      // need to mark fibers that commit in an incomplete state, somehow. For
      // now I'll disable the warning that most of the bugs that would trigger
      // it are either exclusive to concurrent mode or exist in both.
      (e.mode & Xe) !== xe && S("Internal React error: Expected static flag was missing. Please notify the React team."), am = !1, v)
        throw new Error("Rendered fewer hooks than expected. This may be caused by an accidental early return statement.");
      return f;
    }
    function Uf() {
      var e = bp !== 0;
      return bp = 0, e;
    }
    function wC(e, t, a) {
      t.updateQueue = e.updateQueue, (t.mode & Ct) !== xe ? t.flags &= -50333701 : t.flags &= -2053, e.lanes = ys(e.lanes, a);
    }
    function xC() {
      if (ue.current = ym, am) {
        for (var e = At.memoizedState; e !== null; ) {
          var t = e.queue;
          t !== null && (t.pending = null), e = e.next;
        }
        am = !1;
      }
      Is = $, At = null, qn = null, Xn = null, di = null, wo = -1, V = null, HC = !1, xp = !1, bp = 0;
    }
    function Ll() {
      var e = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null
      };
      return Xn === null ? At.memoizedState = Xn = e : Xn = Xn.next = e, Xn;
    }
    function pi() {
      var e;
      if (qn === null) {
        var t = At.alternate;
        t !== null ? e = t.memoizedState : e = null;
      } else
        e = qn.next;
      var a;
      if (Xn === null ? a = At.memoizedState : a = Xn.next, a !== null)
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
        Xn === null ? At.memoizedState = Xn = i : Xn = Xn.next = i;
      }
      return Xn;
    }
    function bC() {
      return {
        lastEffect: null,
        stores: null
      };
    }
    function bg(e, t) {
      return typeof t == "function" ? t(e) : t;
    }
    function _g(e, t, a) {
      var i = Ll(), u;
      a !== void 0 ? u = a(t) : u = t, i.memoizedState = i.baseState = u;
      var s = {
        pending: null,
        interleaved: null,
        lanes: $,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: u
      };
      i.queue = s;
      var f = s.dispatch = Vw.bind(null, At, s);
      return [i.memoizedState, f];
    }
    function Dg(e, t, a) {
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
        var g = f.next, x = s.baseState, T = null, L = null, U = null, H = g;
        do {
          var re = H.lane;
          if (pu(Is, re)) {
            if (U !== null) {
              var me = {
                // This update is going to be committed so we never want uncommit
                // it. Using NoLane works because 0 is a subset of all bitmasks, so
                // this will never be skipped by the check above.
                lane: yt,
                action: H.action,
                hasEagerState: H.hasEagerState,
                eagerState: H.eagerState,
                next: null
              };
              U = U.next = me;
            }
            if (H.hasEagerState)
              x = H.eagerState;
            else {
              var vt = H.action;
              x = e(x, vt);
            }
          } else {
            var De = {
              lane: re,
              action: H.action,
              hasEagerState: H.hasEagerState,
              eagerState: H.eagerState,
              next: null
            };
            U === null ? (L = U = De, T = x) : U = U.next = De, At.lanes = Ie(At.lanes, re), Wp(re);
          }
          H = H.next;
        } while (H !== null && H !== g);
        U === null ? T = x : U.next = L, Q(x, i.memoizedState) || Up(), i.memoizedState = x, i.baseState = T, i.baseQueue = U, u.lastRenderedState = x;
      }
      var lt = u.interleaved;
      if (lt !== null) {
        var k = lt;
        do {
          var j = k.lane;
          At.lanes = Ie(At.lanes, j), Wp(j), k = k.next;
        } while (k !== lt);
      } else f === null && (u.lanes = $);
      var O = u.dispatch;
      return [i.memoizedState, O];
    }
    function kg(e, t, a) {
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
        Q(p, i.memoizedState) || Up(), i.memoizedState = p, i.baseQueue === null && (i.baseState = p), u.lastRenderedState = p;
      }
      return [p, s];
    }
    function uD(e, t, a) {
    }
    function oD(e, t, a) {
    }
    function Og(e, t, a) {
      var i = At, u = Ll(), s, f = yr();
      if (f) {
        if (a === void 0)
          throw new Error("Missing getServerSnapshot, which is required for server-rendered content. Will revert to client rendering.");
        s = a(), Lf || s !== a() && (S("The result of getServerSnapshot should be cached to avoid an infinite loop"), Lf = !0);
      } else {
        if (s = t(), !Lf) {
          var p = t();
          Q(s, p) || (S("The result of getSnapshot should be cached to avoid an infinite loop"), Lf = !0);
        }
        var v = Am();
        if (v === null)
          throw new Error("Expected a work-in-progress root. This is a bug in React. Please file an issue.");
        Kc(v, Is) || _C(i, t, s);
      }
      u.memoizedState = s;
      var y = {
        value: s,
        getSnapshot: t
      };
      return u.queue = y, sm(kC.bind(null, i, y, e), [e]), i.flags |= Or, _p(Wn | gr, DC.bind(null, i, y, s, t), void 0, null), s;
    }
    function im(e, t, a) {
      var i = At, u = pi(), s = t();
      if (!Lf) {
        var f = t();
        Q(s, f) || (S("The result of getSnapshot should be cached to avoid an infinite loop"), Lf = !0);
      }
      var p = u.memoizedState, v = !Q(p, s);
      v && (u.memoizedState = s, Up());
      var y = u.queue;
      if (kp(kC.bind(null, i, y, e), [e]), y.getSnapshot !== t || v || // Check if the susbcribe function changed. We can save some memory by
      // checking whether we scheduled a subscription effect above.
      Xn !== null && Xn.memoizedState.tag & Wn) {
        i.flags |= Or, _p(Wn | gr, DC.bind(null, i, y, s, t), void 0, null);
        var g = Am();
        if (g === null)
          throw new Error("Expected a work-in-progress root. This is a bug in React. Please file an issue.");
        Kc(g, Is) || _C(i, t, s);
      }
      return s;
    }
    function _C(e, t, a) {
      e.flags |= eo;
      var i = {
        getSnapshot: t,
        value: a
      }, u = At.updateQueue;
      if (u === null)
        u = bC(), At.updateQueue = u, u.stores = [i];
      else {
        var s = u.stores;
        s === null ? u.stores = [i] : s.push(i);
      }
    }
    function DC(e, t, a, i) {
      t.value = a, t.getSnapshot = i, OC(t) && NC(e);
    }
    function kC(e, t, a) {
      var i = function() {
        OC(t) && NC(e);
      };
      return a(i);
    }
    function OC(e) {
      var t = e.getSnapshot, a = e.value;
      try {
        var i = t();
        return !Q(a, i);
      } catch {
        return !0;
      }
    }
    function NC(e) {
      var t = xa(e, Me);
      t !== null && er(t, e, Me, Vt);
    }
    function lm(e) {
      var t = Ll();
      typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e;
      var a = {
        pending: null,
        interleaved: null,
        lanes: $,
        dispatch: null,
        lastRenderedReducer: bg,
        lastRenderedState: e
      };
      t.queue = a;
      var i = a.dispatch = Bw.bind(null, At, a);
      return [t.memoizedState, i];
    }
    function Ng(e) {
      return Dg(bg);
    }
    function Lg(e) {
      return kg(bg);
    }
    function _p(e, t, a, i) {
      var u = {
        tag: e,
        create: t,
        destroy: a,
        deps: i,
        // Circular
        next: null
      }, s = At.updateQueue;
      if (s === null)
        s = bC(), At.updateQueue = s, s.lastEffect = u.next = u;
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
    function Mg(e) {
      var t = Ll();
      {
        var a = {
          current: e
        };
        return t.memoizedState = a, a;
      }
    }
    function um(e) {
      var t = pi();
      return t.memoizedState;
    }
    function Dp(e, t, a, i) {
      var u = Ll(), s = i === void 0 ? null : i;
      At.flags |= e, u.memoizedState = _p(Wn | t, a, void 0, s);
    }
    function om(e, t, a, i) {
      var u = pi(), s = i === void 0 ? null : i, f = void 0;
      if (qn !== null) {
        var p = qn.memoizedState;
        if (f = p.destroy, s !== null) {
          var v = p.deps;
          if (xg(s, v)) {
            u.memoizedState = _p(t, a, f, s);
            return;
          }
        }
      }
      At.flags |= e, u.memoizedState = _p(Wn | t, a, f, s);
    }
    function sm(e, t) {
      return (At.mode & Ct) !== xe ? Dp(ei | Or | wc, gr, e, t) : Dp(Or | wc, gr, e, t);
    }
    function kp(e, t) {
      return om(Or, gr, e, t);
    }
    function zg(e, t) {
      return Dp(ft, Nl, e, t);
    }
    function cm(e, t) {
      return om(ft, Nl, e, t);
    }
    function Ug(e, t) {
      var a = ft;
      return a |= Oi, (At.mode & Ct) !== xe && (a |= pl), Dp(a, Gn, e, t);
    }
    function fm(e, t) {
      return om(ft, Gn, e, t);
    }
    function LC(e, t) {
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
    function Ag(e, t, a) {
      typeof t != "function" && S("Expected useImperativeHandle() second argument to be a function that creates a handle. Instead received: %s.", t !== null ? typeof t : "null");
      var i = a != null ? a.concat([e]) : null, u = ft;
      return u |= Oi, (At.mode & Ct) !== xe && (u |= pl), Dp(u, Gn, LC.bind(null, t, e), i);
    }
    function dm(e, t, a) {
      typeof t != "function" && S("Expected useImperativeHandle() second argument to be a function that creates a handle. Instead received: %s.", t !== null ? typeof t : "null");
      var i = a != null ? a.concat([e]) : null;
      return om(ft, Gn, LC.bind(null, t, e), i);
    }
    function Fw(e, t) {
    }
    var pm = Fw;
    function Fg(e, t) {
      var a = Ll(), i = t === void 0 ? null : t;
      return a.memoizedState = [e, i], e;
    }
    function vm(e, t) {
      var a = pi(), i = t === void 0 ? null : t, u = a.memoizedState;
      if (u !== null && i !== null) {
        var s = u[1];
        if (xg(i, s))
          return u[0];
      }
      return a.memoizedState = [e, i], e;
    }
    function Hg(e, t) {
      var a = Ll(), i = t === void 0 ? null : t, u = e();
      return a.memoizedState = [u, i], u;
    }
    function hm(e, t) {
      var a = pi(), i = t === void 0 ? null : t, u = a.memoizedState;
      if (u !== null && i !== null) {
        var s = u[1];
        if (xg(i, s))
          return u[0];
      }
      var f = e();
      return a.memoizedState = [f, i], f;
    }
    function jg(e) {
      var t = Ll();
      return t.memoizedState = e, e;
    }
    function MC(e) {
      var t = pi(), a = qn, i = a.memoizedState;
      return UC(t, i, e);
    }
    function zC(e) {
      var t = pi();
      if (qn === null)
        return t.memoizedState = e, e;
      var a = qn.memoizedState;
      return UC(t, a, e);
    }
    function UC(e, t, a) {
      var i = !Nd(Is);
      if (i) {
        if (!Q(a, t)) {
          var u = zd();
          At.lanes = Ie(At.lanes, u), Wp(u), e.baseState = !0;
        }
        return t;
      } else
        return e.baseState && (e.baseState = !1, Up()), e.memoizedState = a, a;
    }
    function Hw(e, t, a) {
      var i = Ra();
      Tn(Qv(i, ai)), e(!0);
      var u = wp.transition;
      wp.transition = {};
      var s = wp.transition;
      wp.transition._updatedFibers = /* @__PURE__ */ new Set();
      try {
        e(!1), t();
      } finally {
        if (Tn(i), wp.transition = u, u === null && s._updatedFibers) {
          var f = s._updatedFibers.size;
          f > 10 && We("Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table."), s._updatedFibers.clear();
        }
      }
    }
    function Vg() {
      var e = lm(!1), t = e[0], a = e[1], i = Hw.bind(null, a), u = Ll();
      return u.memoizedState = i, [t, i];
    }
    function AC() {
      var e = Ng(), t = e[0], a = pi(), i = a.memoizedState;
      return [t, i];
    }
    function FC() {
      var e = Lg(), t = e[0], a = pi(), i = a.memoizedState;
      return [t, i];
    }
    var HC = !1;
    function jw() {
      return HC;
    }
    function Bg() {
      var e = Ll(), t = Am(), a = t.identifierPrefix, i;
      if (yr()) {
        var u = nw();
        i = ":" + a + "R" + u;
        var s = bp++;
        s > 0 && (i += "H" + s.toString(32)), i += ":";
      } else {
        var f = zw++;
        i = ":" + a + "r" + f.toString(32) + ":";
      }
      return e.memoizedState = i, i;
    }
    function mm() {
      var e = pi(), t = e.memoizedState;
      return t;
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
      if (jC(e))
        VC(t, u);
      else {
        var s = vC(e, t, u, i);
        if (s !== null) {
          var f = aa();
          er(s, e, i, f), BC(s, t, i);
        }
      }
      PC(e, i);
    }
    function Bw(e, t, a) {
      typeof arguments[3] == "function" && S("State updates from the useState() and useReducer() Hooks don't support the second callback argument. To execute a side effect after rendering, declare it in the component body with useEffect().");
      var i = ko(e), u = {
        lane: i,
        action: a,
        hasEagerState: !1,
        eagerState: null,
        next: null
      };
      if (jC(e))
        VC(t, u);
      else {
        var s = e.alternate;
        if (e.lanes === $ && (s === null || s.lanes === $)) {
          var f = t.lastRenderedReducer;
          if (f !== null) {
            var p;
            p = ue.current, ue.current = $i;
            try {
              var v = t.lastRenderedState, y = f(v, a);
              if (u.hasEagerState = !0, u.eagerState = y, Q(y, v)) {
                xw(e, t, u, i);
                return;
              }
            } catch {
            } finally {
              ue.current = p;
            }
          }
        }
        var g = vC(e, t, u, i);
        if (g !== null) {
          var x = aa();
          er(g, e, i, x), BC(g, t, i);
        }
      }
      PC(e, i);
    }
    function jC(e) {
      var t = e.alternate;
      return e === At || t !== null && t === At;
    }
    function VC(e, t) {
      xp = am = !0;
      var a = e.pending;
      a === null ? t.next = t : (t.next = a.next, a.next = t), e.pending = t;
    }
    function BC(e, t, a) {
      if (Md(a)) {
        var i = t.lanes;
        i = Ud(i, e.pendingLanes);
        var u = Ie(i, a);
        t.lanes = u, Jc(e, u);
      }
    }
    function PC(e, t, a) {
      us(e, t);
    }
    var ym = {
      readContext: Vn,
      useCallback: Pr,
      useContext: Pr,
      useEffect: Pr,
      useImperativeHandle: Pr,
      useInsertionEffect: Pr,
      useLayoutEffect: Pr,
      useMemo: Pr,
      useReducer: Pr,
      useRef: Pr,
      useState: Pr,
      useDebugValue: Pr,
      useDeferredValue: Pr,
      useTransition: Pr,
      useMutableSource: Pr,
      useSyncExternalStore: Pr,
      useId: Pr,
      unstable_isNewReconciler: K
    }, $C = null, YC = null, IC = null, QC = null, Ml = null, $i = null, gm = null;
    {
      var Pg = function() {
        S("Context can only be read while React is rendering. In classes, you can read it in the render method or getDerivedStateFromProps. In function components, you can read it directly in the function body, but not inside Hooks like useReducer() or useMemo().");
      }, Pe = function() {
        S("Do not call Hooks inside useEffect(...), useMemo(...), or other built-in Hooks. You can only call Hooks at the top level of your React function. For more information, see https://reactjs.org/link/rules-of-hooks");
      };
      $C = {
        readContext: function(e) {
          return Vn(e);
        },
        useCallback: function(e, t) {
          return V = "useCallback", bt(), Mf(t), Fg(e, t);
        },
        useContext: function(e) {
          return V = "useContext", bt(), Vn(e);
        },
        useEffect: function(e, t) {
          return V = "useEffect", bt(), Mf(t), sm(e, t);
        },
        useImperativeHandle: function(e, t, a) {
          return V = "useImperativeHandle", bt(), Mf(a), Ag(e, t, a);
        },
        useInsertionEffect: function(e, t) {
          return V = "useInsertionEffect", bt(), Mf(t), zg(e, t);
        },
        useLayoutEffect: function(e, t) {
          return V = "useLayoutEffect", bt(), Mf(t), Ug(e, t);
        },
        useMemo: function(e, t) {
          V = "useMemo", bt(), Mf(t);
          var a = ue.current;
          ue.current = Ml;
          try {
            return Hg(e, t);
          } finally {
            ue.current = a;
          }
        },
        useReducer: function(e, t, a) {
          V = "useReducer", bt();
          var i = ue.current;
          ue.current = Ml;
          try {
            return _g(e, t, a);
          } finally {
            ue.current = i;
          }
        },
        useRef: function(e) {
          return V = "useRef", bt(), Mg(e);
        },
        useState: function(e) {
          V = "useState", bt();
          var t = ue.current;
          ue.current = Ml;
          try {
            return lm(e);
          } finally {
            ue.current = t;
          }
        },
        useDebugValue: function(e, t) {
          return V = "useDebugValue", bt(), void 0;
        },
        useDeferredValue: function(e) {
          return V = "useDeferredValue", bt(), jg(e);
        },
        useTransition: function() {
          return V = "useTransition", bt(), Vg();
        },
        useMutableSource: function(e, t, a) {
          return V = "useMutableSource", bt(), void 0;
        },
        useSyncExternalStore: function(e, t, a) {
          return V = "useSyncExternalStore", bt(), Og(e, t, a);
        },
        useId: function() {
          return V = "useId", bt(), Bg();
        },
        unstable_isNewReconciler: K
      }, YC = {
        readContext: function(e) {
          return Vn(e);
        },
        useCallback: function(e, t) {
          return V = "useCallback", J(), Fg(e, t);
        },
        useContext: function(e) {
          return V = "useContext", J(), Vn(e);
        },
        useEffect: function(e, t) {
          return V = "useEffect", J(), sm(e, t);
        },
        useImperativeHandle: function(e, t, a) {
          return V = "useImperativeHandle", J(), Ag(e, t, a);
        },
        useInsertionEffect: function(e, t) {
          return V = "useInsertionEffect", J(), zg(e, t);
        },
        useLayoutEffect: function(e, t) {
          return V = "useLayoutEffect", J(), Ug(e, t);
        },
        useMemo: function(e, t) {
          V = "useMemo", J();
          var a = ue.current;
          ue.current = Ml;
          try {
            return Hg(e, t);
          } finally {
            ue.current = a;
          }
        },
        useReducer: function(e, t, a) {
          V = "useReducer", J();
          var i = ue.current;
          ue.current = Ml;
          try {
            return _g(e, t, a);
          } finally {
            ue.current = i;
          }
        },
        useRef: function(e) {
          return V = "useRef", J(), Mg(e);
        },
        useState: function(e) {
          V = "useState", J();
          var t = ue.current;
          ue.current = Ml;
          try {
            return lm(e);
          } finally {
            ue.current = t;
          }
        },
        useDebugValue: function(e, t) {
          return V = "useDebugValue", J(), void 0;
        },
        useDeferredValue: function(e) {
          return V = "useDeferredValue", J(), jg(e);
        },
        useTransition: function() {
          return V = "useTransition", J(), Vg();
        },
        useMutableSource: function(e, t, a) {
          return V = "useMutableSource", J(), void 0;
        },
        useSyncExternalStore: function(e, t, a) {
          return V = "useSyncExternalStore", J(), Og(e, t, a);
        },
        useId: function() {
          return V = "useId", J(), Bg();
        },
        unstable_isNewReconciler: K
      }, IC = {
        readContext: function(e) {
          return Vn(e);
        },
        useCallback: function(e, t) {
          return V = "useCallback", J(), vm(e, t);
        },
        useContext: function(e) {
          return V = "useContext", J(), Vn(e);
        },
        useEffect: function(e, t) {
          return V = "useEffect", J(), kp(e, t);
        },
        useImperativeHandle: function(e, t, a) {
          return V = "useImperativeHandle", J(), dm(e, t, a);
        },
        useInsertionEffect: function(e, t) {
          return V = "useInsertionEffect", J(), cm(e, t);
        },
        useLayoutEffect: function(e, t) {
          return V = "useLayoutEffect", J(), fm(e, t);
        },
        useMemo: function(e, t) {
          V = "useMemo", J();
          var a = ue.current;
          ue.current = $i;
          try {
            return hm(e, t);
          } finally {
            ue.current = a;
          }
        },
        useReducer: function(e, t, a) {
          V = "useReducer", J();
          var i = ue.current;
          ue.current = $i;
          try {
            return Dg(e, t, a);
          } finally {
            ue.current = i;
          }
        },
        useRef: function(e) {
          return V = "useRef", J(), um();
        },
        useState: function(e) {
          V = "useState", J();
          var t = ue.current;
          ue.current = $i;
          try {
            return Ng(e);
          } finally {
            ue.current = t;
          }
        },
        useDebugValue: function(e, t) {
          return V = "useDebugValue", J(), pm();
        },
        useDeferredValue: function(e) {
          return V = "useDeferredValue", J(), MC(e);
        },
        useTransition: function() {
          return V = "useTransition", J(), AC();
        },
        useMutableSource: function(e, t, a) {
          return V = "useMutableSource", J(), void 0;
        },
        useSyncExternalStore: function(e, t, a) {
          return V = "useSyncExternalStore", J(), im(e, t);
        },
        useId: function() {
          return V = "useId", J(), mm();
        },
        unstable_isNewReconciler: K
      }, QC = {
        readContext: function(e) {
          return Vn(e);
        },
        useCallback: function(e, t) {
          return V = "useCallback", J(), vm(e, t);
        },
        useContext: function(e) {
          return V = "useContext", J(), Vn(e);
        },
        useEffect: function(e, t) {
          return V = "useEffect", J(), kp(e, t);
        },
        useImperativeHandle: function(e, t, a) {
          return V = "useImperativeHandle", J(), dm(e, t, a);
        },
        useInsertionEffect: function(e, t) {
          return V = "useInsertionEffect", J(), cm(e, t);
        },
        useLayoutEffect: function(e, t) {
          return V = "useLayoutEffect", J(), fm(e, t);
        },
        useMemo: function(e, t) {
          V = "useMemo", J();
          var a = ue.current;
          ue.current = gm;
          try {
            return hm(e, t);
          } finally {
            ue.current = a;
          }
        },
        useReducer: function(e, t, a) {
          V = "useReducer", J();
          var i = ue.current;
          ue.current = gm;
          try {
            return kg(e, t, a);
          } finally {
            ue.current = i;
          }
        },
        useRef: function(e) {
          return V = "useRef", J(), um();
        },
        useState: function(e) {
          V = "useState", J();
          var t = ue.current;
          ue.current = gm;
          try {
            return Lg(e);
          } finally {
            ue.current = t;
          }
        },
        useDebugValue: function(e, t) {
          return V = "useDebugValue", J(), pm();
        },
        useDeferredValue: function(e) {
          return V = "useDeferredValue", J(), zC(e);
        },
        useTransition: function() {
          return V = "useTransition", J(), FC();
        },
        useMutableSource: function(e, t, a) {
          return V = "useMutableSource", J(), void 0;
        },
        useSyncExternalStore: function(e, t, a) {
          return V = "useSyncExternalStore", J(), im(e, t);
        },
        useId: function() {
          return V = "useId", J(), mm();
        },
        unstable_isNewReconciler: K
      }, Ml = {
        readContext: function(e) {
          return Pg(), Vn(e);
        },
        useCallback: function(e, t) {
          return V = "useCallback", Pe(), bt(), Fg(e, t);
        },
        useContext: function(e) {
          return V = "useContext", Pe(), bt(), Vn(e);
        },
        useEffect: function(e, t) {
          return V = "useEffect", Pe(), bt(), sm(e, t);
        },
        useImperativeHandle: function(e, t, a) {
          return V = "useImperativeHandle", Pe(), bt(), Ag(e, t, a);
        },
        useInsertionEffect: function(e, t) {
          return V = "useInsertionEffect", Pe(), bt(), zg(e, t);
        },
        useLayoutEffect: function(e, t) {
          return V = "useLayoutEffect", Pe(), bt(), Ug(e, t);
        },
        useMemo: function(e, t) {
          V = "useMemo", Pe(), bt();
          var a = ue.current;
          ue.current = Ml;
          try {
            return Hg(e, t);
          } finally {
            ue.current = a;
          }
        },
        useReducer: function(e, t, a) {
          V = "useReducer", Pe(), bt();
          var i = ue.current;
          ue.current = Ml;
          try {
            return _g(e, t, a);
          } finally {
            ue.current = i;
          }
        },
        useRef: function(e) {
          return V = "useRef", Pe(), bt(), Mg(e);
        },
        useState: function(e) {
          V = "useState", Pe(), bt();
          var t = ue.current;
          ue.current = Ml;
          try {
            return lm(e);
          } finally {
            ue.current = t;
          }
        },
        useDebugValue: function(e, t) {
          return V = "useDebugValue", Pe(), bt(), void 0;
        },
        useDeferredValue: function(e) {
          return V = "useDeferredValue", Pe(), bt(), jg(e);
        },
        useTransition: function() {
          return V = "useTransition", Pe(), bt(), Vg();
        },
        useMutableSource: function(e, t, a) {
          return V = "useMutableSource", Pe(), bt(), void 0;
        },
        useSyncExternalStore: function(e, t, a) {
          return V = "useSyncExternalStore", Pe(), bt(), Og(e, t, a);
        },
        useId: function() {
          return V = "useId", Pe(), bt(), Bg();
        },
        unstable_isNewReconciler: K
      }, $i = {
        readContext: function(e) {
          return Pg(), Vn(e);
        },
        useCallback: function(e, t) {
          return V = "useCallback", Pe(), J(), vm(e, t);
        },
        useContext: function(e) {
          return V = "useContext", Pe(), J(), Vn(e);
        },
        useEffect: function(e, t) {
          return V = "useEffect", Pe(), J(), kp(e, t);
        },
        useImperativeHandle: function(e, t, a) {
          return V = "useImperativeHandle", Pe(), J(), dm(e, t, a);
        },
        useInsertionEffect: function(e, t) {
          return V = "useInsertionEffect", Pe(), J(), cm(e, t);
        },
        useLayoutEffect: function(e, t) {
          return V = "useLayoutEffect", Pe(), J(), fm(e, t);
        },
        useMemo: function(e, t) {
          V = "useMemo", Pe(), J();
          var a = ue.current;
          ue.current = $i;
          try {
            return hm(e, t);
          } finally {
            ue.current = a;
          }
        },
        useReducer: function(e, t, a) {
          V = "useReducer", Pe(), J();
          var i = ue.current;
          ue.current = $i;
          try {
            return Dg(e, t, a);
          } finally {
            ue.current = i;
          }
        },
        useRef: function(e) {
          return V = "useRef", Pe(), J(), um();
        },
        useState: function(e) {
          V = "useState", Pe(), J();
          var t = ue.current;
          ue.current = $i;
          try {
            return Ng(e);
          } finally {
            ue.current = t;
          }
        },
        useDebugValue: function(e, t) {
          return V = "useDebugValue", Pe(), J(), pm();
        },
        useDeferredValue: function(e) {
          return V = "useDeferredValue", Pe(), J(), MC(e);
        },
        useTransition: function() {
          return V = "useTransition", Pe(), J(), AC();
        },
        useMutableSource: function(e, t, a) {
          return V = "useMutableSource", Pe(), J(), void 0;
        },
        useSyncExternalStore: function(e, t, a) {
          return V = "useSyncExternalStore", Pe(), J(), im(e, t);
        },
        useId: function() {
          return V = "useId", Pe(), J(), mm();
        },
        unstable_isNewReconciler: K
      }, gm = {
        readContext: function(e) {
          return Pg(), Vn(e);
        },
        useCallback: function(e, t) {
          return V = "useCallback", Pe(), J(), vm(e, t);
        },
        useContext: function(e) {
          return V = "useContext", Pe(), J(), Vn(e);
        },
        useEffect: function(e, t) {
          return V = "useEffect", Pe(), J(), kp(e, t);
        },
        useImperativeHandle: function(e, t, a) {
          return V = "useImperativeHandle", Pe(), J(), dm(e, t, a);
        },
        useInsertionEffect: function(e, t) {
          return V = "useInsertionEffect", Pe(), J(), cm(e, t);
        },
        useLayoutEffect: function(e, t) {
          return V = "useLayoutEffect", Pe(), J(), fm(e, t);
        },
        useMemo: function(e, t) {
          V = "useMemo", Pe(), J();
          var a = ue.current;
          ue.current = $i;
          try {
            return hm(e, t);
          } finally {
            ue.current = a;
          }
        },
        useReducer: function(e, t, a) {
          V = "useReducer", Pe(), J();
          var i = ue.current;
          ue.current = $i;
          try {
            return kg(e, t, a);
          } finally {
            ue.current = i;
          }
        },
        useRef: function(e) {
          return V = "useRef", Pe(), J(), um();
        },
        useState: function(e) {
          V = "useState", Pe(), J();
          var t = ue.current;
          ue.current = $i;
          try {
            return Lg(e);
          } finally {
            ue.current = t;
          }
        },
        useDebugValue: function(e, t) {
          return V = "useDebugValue", Pe(), J(), pm();
        },
        useDeferredValue: function(e) {
          return V = "useDeferredValue", Pe(), J(), zC(e);
        },
        useTransition: function() {
          return V = "useTransition", Pe(), J(), FC();
        },
        useMutableSource: function(e, t, a) {
          return V = "useMutableSource", Pe(), J(), void 0;
        },
        useSyncExternalStore: function(e, t, a) {
          return V = "useSyncExternalStore", Pe(), J(), im(e, t);
        },
        useId: function() {
          return V = "useId", Pe(), J(), mm();
        },
        unstable_isNewReconciler: K
      };
    }
    var xo = P.unstable_now, WC = 0, Sm = -1, Op = -1, Em = -1, $g = !1, Cm = !1;
    function GC() {
      return $g;
    }
    function Pw() {
      Cm = !0;
    }
    function $w() {
      $g = !1, Cm = !1;
    }
    function Yw() {
      $g = Cm, Cm = !1;
    }
    function qC() {
      return WC;
    }
    function XC() {
      WC = xo();
    }
    function Yg(e) {
      Op = xo(), e.actualStartTime < 0 && (e.actualStartTime = xo());
    }
    function KC(e) {
      Op = -1;
    }
    function Rm(e, t) {
      if (Op >= 0) {
        var a = xo() - Op;
        e.actualDuration += a, t && (e.selfBaseDuration = a), Op = -1;
      }
    }
    function zl(e) {
      if (Sm >= 0) {
        var t = xo() - Sm;
        Sm = -1;
        for (var a = e.return; a !== null; ) {
          switch (a.tag) {
            case ae:
              var i = a.stateNode;
              i.effectDuration += t;
              return;
            case Ge:
              var u = a.stateNode;
              u.effectDuration += t;
              return;
          }
          a = a.return;
        }
      }
    }
    function Ig(e) {
      if (Em >= 0) {
        var t = xo() - Em;
        Em = -1;
        for (var a = e.return; a !== null; ) {
          switch (a.tag) {
            case ae:
              var i = a.stateNode;
              i !== null && (i.passiveEffectDuration += t);
              return;
            case Ge:
              var u = a.stateNode;
              u !== null && (u.passiveEffectDuration += t);
              return;
          }
          a = a.return;
        }
      }
    }
    function Ul() {
      Sm = xo();
    }
    function Qg() {
      Em = xo();
    }
    function Wg(e) {
      for (var t = e.child; t; )
        e.actualDuration += t.actualDuration, t = t.sibling;
    }
    function Yi(e, t) {
      if (e && e.defaultProps) {
        var a = rt({}, t), i = e.defaultProps;
        for (var u in i)
          a[u] === void 0 && (a[u] = i[u]);
        return a;
      }
      return t;
    }
    var Gg = {}, qg, Xg, Kg, Zg, Jg, ZC, Tm, eS, tS, nS, Np;
    {
      qg = /* @__PURE__ */ new Set(), Xg = /* @__PURE__ */ new Set(), Kg = /* @__PURE__ */ new Set(), Zg = /* @__PURE__ */ new Set(), eS = /* @__PURE__ */ new Set(), Jg = /* @__PURE__ */ new Set(), tS = /* @__PURE__ */ new Set(), nS = /* @__PURE__ */ new Set(), Np = /* @__PURE__ */ new Set();
      var JC = /* @__PURE__ */ new Set();
      Tm = function(e, t) {
        if (!(e === null || typeof e == "function")) {
          var a = t + "_" + e;
          JC.has(a) || (JC.add(a), S("%s(...): Expected the last optional `callback` argument to be a function. Instead received: %s.", t, e));
        }
      }, ZC = function(e, t) {
        if (t === void 0) {
          var a = ht(e) || "Component";
          Jg.has(a) || (Jg.add(a), S("%s.getDerivedStateFromProps(): A valid state object (or null) must be returned. You have returned undefined.", a));
        }
      }, Object.defineProperty(Gg, "_processChildContext", {
        enumerable: !1,
        value: function() {
          throw new Error("_processChildContext is not available in React 16+. This likely means you have multiple copies of React and are attempting to nest a React 15 tree inside a React 16 tree using unstable_renderSubtreeIntoContainer, which isn't supported. Try to make sure you have only one copy of React (and ideally, switch to ReactDOM.createPortal).");
        }
      }), Object.freeze(Gg);
    }
    function rS(e, t, a, i) {
      var u = e.memoizedState, s = a(i, u);
      {
        if (e.mode & Ut) {
          nn(!0);
          try {
            s = a(i, u);
          } finally {
            nn(!1);
          }
        }
        ZC(t, s);
      }
      var f = s == null ? u : rt({}, u, s);
      if (e.memoizedState = f, e.lanes === $) {
        var p = e.updateQueue;
        p.baseState = f;
      }
    }
    var aS = {
      isMounted: Ov,
      enqueueSetState: function(e, t, a) {
        var i = Ju(e), u = aa(), s = ko(i), f = xu(u, s);
        f.payload = t, a != null && (Tm(a, "setState"), f.callback = a);
        var p = Co(i, f, s);
        p !== null && (er(p, i, s, u), Zh(p, i, s)), us(i, s);
      },
      enqueueReplaceState: function(e, t, a) {
        var i = Ju(e), u = aa(), s = ko(i), f = xu(u, s);
        f.tag = mC, f.payload = t, a != null && (Tm(a, "replaceState"), f.callback = a);
        var p = Co(i, f, s);
        p !== null && (er(p, i, s, u), Zh(p, i, s)), us(i, s);
      },
      enqueueForceUpdate: function(e, t) {
        var a = Ju(e), i = aa(), u = ko(a), s = xu(i, u);
        s.tag = qh, t != null && (Tm(t, "forceUpdate"), s.callback = t);
        var f = Co(a, s, u);
        f !== null && (er(f, a, u, i), Zh(f, a, u)), Nc(a, u);
      }
    };
    function e0(e, t, a, i, u, s, f) {
      var p = e.stateNode;
      if (typeof p.shouldComponentUpdate == "function") {
        var v = p.shouldComponentUpdate(i, s, f);
        {
          if (e.mode & Ut) {
            nn(!0);
            try {
              v = p.shouldComponentUpdate(i, s, f);
            } finally {
              nn(!1);
            }
          }
          v === void 0 && S("%s.shouldComponentUpdate(): Returned undefined instead of a boolean value. Make sure to return true or false.", ht(t) || "Component");
        }
        return v;
      }
      return t.prototype && t.prototype.isPureReactComponent ? !pe(a, i) || !pe(u, s) : !0;
    }
    function Iw(e, t, a) {
      var i = e.stateNode;
      {
        var u = ht(t) || "Component", s = i.render;
        s || (t.prototype && typeof t.prototype.render == "function" ? S("%s(...): No `render` method found on the returned component instance: did you accidentally return an object from the constructor?", u) : S("%s(...): No `render` method found on the returned component instance: you may have forgotten to define `render`.", u)), i.getInitialState && !i.getInitialState.isReactClassApproved && !i.state && S("getInitialState was defined on %s, a plain JavaScript class. This is only supported for classes created using React.createClass. Did you mean to define a state property instead?", u), i.getDefaultProps && !i.getDefaultProps.isReactClassApproved && S("getDefaultProps was defined on %s, a plain JavaScript class. This is only supported for classes created using React.createClass. Use a static property to define defaultProps instead.", u), i.propTypes && S("propTypes was defined as an instance property on %s. Use a static property to define propTypes instead.", u), i.contextType && S("contextType was defined as an instance property on %s. Use a static property to define contextType instead.", u), t.childContextTypes && !Np.has(t) && // Strict Mode has its own warning for legacy context, so we can skip
        // this one.
        (e.mode & Ut) === xe && (Np.add(t), S(`%s uses the legacy childContextTypes API which is no longer supported and will be removed in the next major release. Use React.createContext() instead

.Learn more about this warning here: https://reactjs.org/link/legacy-context`, u)), t.contextTypes && !Np.has(t) && // Strict Mode has its own warning for legacy context, so we can skip
        // this one.
        (e.mode & Ut) === xe && (Np.add(t), S(`%s uses the legacy contextTypes API which is no longer supported and will be removed in the next major release. Use React.createContext() with static contextType instead.

Learn more about this warning here: https://reactjs.org/link/legacy-context`, u)), i.contextTypes && S("contextTypes was defined as an instance property on %s. Use a static property to define contextTypes instead.", u), t.contextType && t.contextTypes && !tS.has(t) && (tS.add(t), S("%s declares both contextTypes and contextType static properties. The legacy contextTypes property will be ignored.", u)), typeof i.componentShouldUpdate == "function" && S("%s has a method called componentShouldUpdate(). Did you mean shouldComponentUpdate()? The name is phrased as a question because the function is expected to return a value.", u), t.prototype && t.prototype.isPureReactComponent && typeof i.shouldComponentUpdate < "u" && S("%s has a method called shouldComponentUpdate(). shouldComponentUpdate should not be used when extending React.PureComponent. Please extend React.Component if shouldComponentUpdate is used.", ht(t) || "A pure component"), typeof i.componentDidUnmount == "function" && S("%s has a method called componentDidUnmount(). But there is no such lifecycle method. Did you mean componentWillUnmount()?", u), typeof i.componentDidReceiveProps == "function" && S("%s has a method called componentDidReceiveProps(). But there is no such lifecycle method. If you meant to update the state in response to changing props, use componentWillReceiveProps(). If you meant to fetch data or run side-effects or mutations after React has updated the UI, use componentDidUpdate().", u), typeof i.componentWillRecieveProps == "function" && S("%s has a method called componentWillRecieveProps(). Did you mean componentWillReceiveProps()?", u), typeof i.UNSAFE_componentWillRecieveProps == "function" && S("%s has a method called UNSAFE_componentWillRecieveProps(). Did you mean UNSAFE_componentWillReceiveProps()?", u);
        var f = i.props !== a;
        i.props !== void 0 && f && S("%s(...): When calling super() in `%s`, make sure to pass up the same props that your component's constructor was passed.", u, u), i.defaultProps && S("Setting defaultProps as an instance property on %s is not supported and will be ignored. Instead, define defaultProps as a static property on %s.", u, u), typeof i.getSnapshotBeforeUpdate == "function" && typeof i.componentDidUpdate != "function" && !Kg.has(t) && (Kg.add(t), S("%s: getSnapshotBeforeUpdate() should be used with componentDidUpdate(). This component defines getSnapshotBeforeUpdate() only.", ht(t))), typeof i.getDerivedStateFromProps == "function" && S("%s: getDerivedStateFromProps() is defined as an instance method and will be ignored. Instead, declare it as a static method.", u), typeof i.getDerivedStateFromError == "function" && S("%s: getDerivedStateFromError() is defined as an instance method and will be ignored. Instead, declare it as a static method.", u), typeof t.getSnapshotBeforeUpdate == "function" && S("%s: getSnapshotBeforeUpdate() is defined as a static method and will be ignored. Instead, declare it as an instance method.", u);
        var p = i.state;
        p && (typeof p != "object" || qe(p)) && S("%s.state: must be set to an object or null", u), typeof i.getChildContext == "function" && typeof t.childContextTypes != "object" && S("%s.getChildContext(): childContextTypes must be defined in order to use getChildContext().", u);
      }
    }
    function t0(e, t) {
      t.updater = aS, e.stateNode = t, Jl(t, e), t._reactInternalInstance = Gg;
    }
    function n0(e, t, a) {
      var i = !1, u = Pa, s = Pa, f = t.contextType;
      if ("contextType" in t) {
        var p = (
          // Allow null for conditional declaration
          f === null || f !== void 0 && f.$$typeof === el && f._context === void 0
        );
        if (!p && !nS.has(t)) {
          nS.add(t);
          var v = "";
          f === void 0 ? v = " However, it is set to undefined. This can be caused by a typo or by mixing up named and default imports. This can also happen due to a circular dependency, so try moving the createContext() call to a separate file." : typeof f != "object" ? v = " However, it is set to a " + typeof f + "." : f.$$typeof === Ji ? v = " Did you accidentally pass the Context.Provider instead?" : f._context !== void 0 ? v = " Did you accidentally pass the Context.Consumer instead?" : v = " However, it is set to an object with keys {" + Object.keys(f).join(", ") + "}.", S("%s defines an invalid contextType. contextType should point to the Context object returned by React.createContext().%s", ht(t) || "Component", v);
        }
      }
      if (typeof f == "object" && f !== null)
        s = Vn(f);
      else {
        u = Cf(e, t, !0);
        var y = t.contextTypes;
        i = y != null, s = i ? Rf(e, u) : Pa;
      }
      var g = new t(a, s);
      if (e.mode & Ut) {
        nn(!0);
        try {
          g = new t(a, s);
        } finally {
          nn(!1);
        }
      }
      var x = e.memoizedState = g.state !== null && g.state !== void 0 ? g.state : null;
      t0(e, g);
      {
        if (typeof t.getDerivedStateFromProps == "function" && x === null) {
          var T = ht(t) || "Component";
          Xg.has(T) || (Xg.add(T), S("`%s` uses `getDerivedStateFromProps` but its initial state is %s. This is not recommended. Instead, define the initial state by assigning an object to `this.state` in the constructor of `%s`. This ensures that `getDerivedStateFromProps` arguments have a consistent shape.", T, g.state === null ? "null" : "undefined", T));
        }
        if (typeof t.getDerivedStateFromProps == "function" || typeof g.getSnapshotBeforeUpdate == "function") {
          var L = null, U = null, H = null;
          if (typeof g.componentWillMount == "function" && g.componentWillMount.__suppressDeprecationWarning !== !0 ? L = "componentWillMount" : typeof g.UNSAFE_componentWillMount == "function" && (L = "UNSAFE_componentWillMount"), typeof g.componentWillReceiveProps == "function" && g.componentWillReceiveProps.__suppressDeprecationWarning !== !0 ? U = "componentWillReceiveProps" : typeof g.UNSAFE_componentWillReceiveProps == "function" && (U = "UNSAFE_componentWillReceiveProps"), typeof g.componentWillUpdate == "function" && g.componentWillUpdate.__suppressDeprecationWarning !== !0 ? H = "componentWillUpdate" : typeof g.UNSAFE_componentWillUpdate == "function" && (H = "UNSAFE_componentWillUpdate"), L !== null || U !== null || H !== null) {
            var re = ht(t) || "Component", De = typeof t.getDerivedStateFromProps == "function" ? "getDerivedStateFromProps()" : "getSnapshotBeforeUpdate()";
            Zg.has(re) || (Zg.add(re), S(`Unsafe legacy lifecycles will not be called for components using new component APIs.

%s uses %s but also contains the following legacy lifecycles:%s%s%s

The above lifecycles should be removed. Learn more about this warning here:
https://reactjs.org/link/unsafe-component-lifecycles`, re, De, L !== null ? `
  ` + L : "", U !== null ? `
  ` + U : "", H !== null ? `
  ` + H : ""));
          }
        }
      }
      return i && IE(e, u, s), g;
    }
    function Qw(e, t) {
      var a = t.state;
      typeof t.componentWillMount == "function" && t.componentWillMount(), typeof t.UNSAFE_componentWillMount == "function" && t.UNSAFE_componentWillMount(), a !== t.state && (S("%s.componentWillMount(): Assigning directly to this.state is deprecated (except inside a component's constructor). Use setState instead.", He(e) || "Component"), aS.enqueueReplaceState(t, t.state, null));
    }
    function r0(e, t, a, i) {
      var u = t.state;
      if (typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(a, i), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(a, i), t.state !== u) {
        {
          var s = He(e) || "Component";
          qg.has(s) || (qg.add(s), S("%s.componentWillReceiveProps(): Assigning directly to this.state is deprecated (except inside a component's constructor). Use setState instead.", s));
        }
        aS.enqueueReplaceState(t, t.state, null);
      }
    }
    function iS(e, t, a, i) {
      Iw(e, t, a);
      var u = e.stateNode;
      u.props = a, u.state = e.memoizedState, u.refs = {}, vg(e);
      var s = t.contextType;
      if (typeof s == "object" && s !== null)
        u.context = Vn(s);
      else {
        var f = Cf(e, t, !0);
        u.context = Rf(e, f);
      }
      {
        if (u.state === a) {
          var p = ht(t) || "Component";
          eS.has(p) || (eS.add(p), S("%s: It is not recommended to assign props directly to state because updates to props won't be reflected in state. In most cases, it is better to use props directly.", p));
        }
        e.mode & Ut && Bi.recordLegacyContextWarning(e, u), Bi.recordUnsafeLifecycleWarnings(e, u);
      }
      u.state = e.memoizedState;
      var v = t.getDerivedStateFromProps;
      if (typeof v == "function" && (rS(e, t, v, a), u.state = e.memoizedState), typeof t.getDerivedStateFromProps != "function" && typeof u.getSnapshotBeforeUpdate != "function" && (typeof u.UNSAFE_componentWillMount == "function" || typeof u.componentWillMount == "function") && (Qw(e, u), Jh(e, a, u, i), u.state = e.memoizedState), typeof u.componentDidMount == "function") {
        var y = ft;
        y |= Oi, (e.mode & Ct) !== xe && (y |= pl), e.flags |= y;
      }
    }
    function Ww(e, t, a, i) {
      var u = e.stateNode, s = e.memoizedProps;
      u.props = s;
      var f = u.context, p = t.contextType, v = Pa;
      if (typeof p == "object" && p !== null)
        v = Vn(p);
      else {
        var y = Cf(e, t, !0);
        v = Rf(e, y);
      }
      var g = t.getDerivedStateFromProps, x = typeof g == "function" || typeof u.getSnapshotBeforeUpdate == "function";
      !x && (typeof u.UNSAFE_componentWillReceiveProps == "function" || typeof u.componentWillReceiveProps == "function") && (s !== a || f !== v) && r0(e, u, a, v), gC();
      var T = e.memoizedState, L = u.state = T;
      if (Jh(e, a, u, i), L = e.memoizedState, s === a && T === L && !zh() && !em()) {
        if (typeof u.componentDidMount == "function") {
          var U = ft;
          U |= Oi, (e.mode & Ct) !== xe && (U |= pl), e.flags |= U;
        }
        return !1;
      }
      typeof g == "function" && (rS(e, t, g, a), L = e.memoizedState);
      var H = em() || e0(e, t, s, a, T, L, v);
      if (H) {
        if (!x && (typeof u.UNSAFE_componentWillMount == "function" || typeof u.componentWillMount == "function") && (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function") {
          var re = ft;
          re |= Oi, (e.mode & Ct) !== xe && (re |= pl), e.flags |= re;
        }
      } else {
        if (typeof u.componentDidMount == "function") {
          var De = ft;
          De |= Oi, (e.mode & Ct) !== xe && (De |= pl), e.flags |= De;
        }
        e.memoizedProps = a, e.memoizedState = L;
      }
      return u.props = a, u.state = L, u.context = v, H;
    }
    function Gw(e, t, a, i, u) {
      var s = t.stateNode;
      yC(e, t);
      var f = t.memoizedProps, p = t.type === t.elementType ? f : Yi(t.type, f);
      s.props = p;
      var v = t.pendingProps, y = s.context, g = a.contextType, x = Pa;
      if (typeof g == "object" && g !== null)
        x = Vn(g);
      else {
        var T = Cf(t, a, !0);
        x = Rf(t, T);
      }
      var L = a.getDerivedStateFromProps, U = typeof L == "function" || typeof s.getSnapshotBeforeUpdate == "function";
      !U && (typeof s.UNSAFE_componentWillReceiveProps == "function" || typeof s.componentWillReceiveProps == "function") && (f !== v || y !== x) && r0(t, s, i, x), gC();
      var H = t.memoizedState, re = s.state = H;
      if (Jh(t, i, s, u), re = t.memoizedState, f === v && H === re && !zh() && !em() && !Te)
        return typeof s.componentDidUpdate == "function" && (f !== e.memoizedProps || H !== e.memoizedState) && (t.flags |= ft), typeof s.getSnapshotBeforeUpdate == "function" && (f !== e.memoizedProps || H !== e.memoizedState) && (t.flags |= On), !1;
      typeof L == "function" && (rS(t, a, L, i), re = t.memoizedState);
      var De = em() || e0(t, a, p, i, H, re, x) || // TODO: In some cases, we'll end up checking if context has changed twice,
      // both before and after `shouldComponentUpdate` has been called. Not ideal,
      // but I'm loath to refactor this function. This only happens for memoized
      // components so it's not that common.
      Te;
      return De ? (!U && (typeof s.UNSAFE_componentWillUpdate == "function" || typeof s.componentWillUpdate == "function") && (typeof s.componentWillUpdate == "function" && s.componentWillUpdate(i, re, x), typeof s.UNSAFE_componentWillUpdate == "function" && s.UNSAFE_componentWillUpdate(i, re, x)), typeof s.componentDidUpdate == "function" && (t.flags |= ft), typeof s.getSnapshotBeforeUpdate == "function" && (t.flags |= On)) : (typeof s.componentDidUpdate == "function" && (f !== e.memoizedProps || H !== e.memoizedState) && (t.flags |= ft), typeof s.getSnapshotBeforeUpdate == "function" && (f !== e.memoizedProps || H !== e.memoizedState) && (t.flags |= On), t.memoizedProps = i, t.memoizedState = re), s.props = i, s.state = re, s.context = x, De;
    }
    function Qs(e, t) {
      return {
        value: e,
        source: t,
        stack: wi(t),
        digest: null
      };
    }
    function lS(e, t, a) {
      return {
        value: e,
        source: null,
        stack: a ?? null,
        digest: t ?? null
      };
    }
    function qw(e, t) {
      return !0;
    }
    function uS(e, t) {
      try {
        var a = qw(e, t);
        if (a === !1)
          return;
        var i = t.value, u = t.source, s = t.stack, f = s !== null ? s : "";
        if (i != null && i._suppressLogging) {
          if (e.tag === fe)
            return;
          console.error(i);
        }
        var p = u ? He(u) : null, v = p ? "The above error occurred in the <" + p + "> component:" : "The above error occurred in one of your React components:", y;
        if (e.tag === ae)
          y = `Consider adding an error boundary to your tree to customize error handling behavior.
Visit https://reactjs.org/link/error-boundaries to learn more about error boundaries.`;
        else {
          var g = He(e) || "Anonymous";
          y = "React will try to recreate this component tree from scratch " + ("using the error boundary you provided, " + g + ".");
        }
        var x = v + `
` + f + `

` + ("" + y);
        console.error(x);
      } catch (T) {
        setTimeout(function() {
          throw T;
        });
      }
    }
    var Xw = typeof WeakMap == "function" ? WeakMap : Map;
    function a0(e, t, a) {
      var i = xu(Vt, a);
      i.tag = dg, i.payload = {
        element: null
      };
      var u = t.value;
      return i.callback = function() {
        Pb(u), uS(e, t);
      }, i;
    }
    function oS(e, t, a) {
      var i = xu(Vt, a);
      i.tag = dg;
      var u = e.type.getDerivedStateFromError;
      if (typeof u == "function") {
        var s = t.value;
        i.payload = function() {
          return u(s);
        }, i.callback = function() {
          hR(e), uS(e, t);
        };
      }
      var f = e.stateNode;
      return f !== null && typeof f.componentDidCatch == "function" && (i.callback = function() {
        hR(e), uS(e, t), typeof u != "function" && Vb(this);
        var v = t.value, y = t.stack;
        this.componentDidCatch(v, {
          componentStack: y !== null ? y : ""
        }), typeof u != "function" && (Ar(e.lanes, Me) || S("%s: Error boundaries should implement getDerivedStateFromError(). In that method, return a state update to display an error message or fallback UI.", He(e) || "Unknown"));
      }), i;
    }
    function i0(e, t, a) {
      var i = e.pingCache, u;
      if (i === null ? (i = e.pingCache = new Xw(), u = /* @__PURE__ */ new Set(), i.set(t, u)) : (u = i.get(t), u === void 0 && (u = /* @__PURE__ */ new Set(), i.set(t, u))), !u.has(a)) {
        u.add(a);
        var s = $b.bind(null, e, t, a);
        zr && Gp(e, a), t.then(s, s);
      }
    }
    function Kw(e, t, a, i) {
      var u = e.updateQueue;
      if (u === null) {
        var s = /* @__PURE__ */ new Set();
        s.add(a), e.updateQueue = s;
      } else
        u.add(a);
    }
    function Zw(e, t) {
      var a = e.tag;
      if ((e.mode & Xe) === xe && (a === ye || a === Ve || a === ze)) {
        var i = e.alternate;
        i ? (e.updateQueue = i.updateQueue, e.memoizedState = i.memoizedState, e.lanes = i.lanes) : (e.updateQueue = null, e.memoizedState = null);
      }
    }
    function l0(e) {
      var t = e;
      do {
        if (t.tag === Re && Lw(t))
          return t;
        t = t.return;
      } while (t !== null);
      return null;
    }
    function u0(e, t, a, i, u) {
      if ((e.mode & Xe) === xe) {
        if (e === t)
          e.flags |= An;
        else {
          if (e.flags |= Se, a.flags |= Tc, a.flags &= -52805, a.tag === fe) {
            var s = a.alternate;
            if (s === null)
              a.tag = be;
            else {
              var f = xu(Vt, Me);
              f.tag = qh, Co(a, f, Me);
            }
          }
          a.lanes = Ie(a.lanes, Me);
        }
        return e;
      }
      return e.flags |= An, e.lanes = u, e;
    }
    function Jw(e, t, a, i, u) {
      if (a.flags |= ts, zr && Gp(e, u), i !== null && typeof i == "object" && typeof i.then == "function") {
        var s = i;
        Zw(a), yr() && a.mode & Xe && ZE();
        var f = l0(t);
        if (f !== null) {
          f.flags &= ~rr, u0(f, t, a, e, u), f.mode & Xe && i0(e, s, u), Kw(f, e, s);
          return;
        } else {
          if (!Hv(u)) {
            i0(e, s, u), BS();
            return;
          }
          var p = new Error("A component suspended while responding to synchronous input. This will cause the UI to be replaced with a loading indicator. To fix, updates that suspend should be wrapped with startTransition.");
          i = p;
        }
      } else if (yr() && a.mode & Xe) {
        ZE();
        var v = l0(t);
        if (v !== null) {
          (v.flags & An) === we && (v.flags |= rr), u0(v, t, a, e, u), eg(Qs(i, a));
          return;
        }
      }
      i = Qs(i, a), Lb(i);
      var y = t;
      do {
        switch (y.tag) {
          case ae: {
            var g = i;
            y.flags |= An;
            var x = ms(u);
            y.lanes = Ie(y.lanes, x);
            var T = a0(y, g, x);
            hg(y, T);
            return;
          }
          case fe:
            var L = i, U = y.type, H = y.stateNode;
            if ((y.flags & Se) === we && (typeof U.getDerivedStateFromError == "function" || H !== null && typeof H.componentDidCatch == "function" && !lR(H))) {
              y.flags |= An;
              var re = ms(u);
              y.lanes = Ie(y.lanes, re);
              var De = oS(y, L, re);
              hg(y, De);
              return;
            }
            break;
        }
        y = y.return;
      } while (y !== null);
    }
    function ex() {
      return null;
    }
    var Lp = _.ReactCurrentOwner, Ii = !1, sS, Mp, cS, fS, dS, Ws, pS, wm, zp;
    sS = {}, Mp = {}, cS = {}, fS = {}, dS = {}, Ws = !1, pS = {}, wm = {}, zp = {};
    function na(e, t, a, i) {
      e === null ? t.child = cC(t, null, a, i) : t.child = bf(t, e.child, a, i);
    }
    function tx(e, t, a, i) {
      t.child = bf(t, e.child, null, i), t.child = bf(t, null, a, i);
    }
    function o0(e, t, a, i, u) {
      if (t.type !== t.elementType) {
        var s = a.propTypes;
        s && ji(
          s,
          i,
          // Resolved props
          "prop",
          ht(a)
        );
      }
      var f = a.render, p = t.ref, v, y;
      Df(t, u), Zr(t);
      {
        if (Lp.current = t, kn(!0), v = zf(e, t, f, i, p, u), y = Uf(), t.mode & Ut) {
          nn(!0);
          try {
            v = zf(e, t, f, i, p, u), y = Uf();
          } finally {
            nn(!1);
          }
        }
        kn(!1);
      }
      return Jr(), e !== null && !Ii ? (wC(e, t, u), bu(e, t, u)) : (yr() && y && Gy(t), t.flags |= Fa, na(e, t, v, u), t.child);
    }
    function s0(e, t, a, i, u) {
      if (e === null) {
        var s = a.type;
        if (l_(s) && a.compare === null && // SimpleMemoComponent codepath doesn't resolve outer props either.
        a.defaultProps === void 0) {
          var f = s;
          return f = $f(s), t.tag = ze, t.type = f, mS(t, s), c0(e, t, f, i, u);
        }
        {
          var p = s.propTypes;
          if (p && ji(
            p,
            i,
            // Resolved props
            "prop",
            ht(s)
          ), a.defaultProps !== void 0) {
            var v = ht(s) || "Unknown";
            zp[v] || (S("%s: Support for defaultProps will be removed from memo components in a future major release. Use JavaScript default parameters instead.", v), zp[v] = !0);
          }
        }
        var y = ZS(a.type, null, i, t, t.mode, u);
        return y.ref = t.ref, y.return = t, t.child = y, y;
      }
      {
        var g = a.type, x = g.propTypes;
        x && ji(
          x,
          i,
          // Resolved props
          "prop",
          ht(g)
        );
      }
      var T = e.child, L = RS(e, u);
      if (!L) {
        var U = T.memoizedProps, H = a.compare;
        if (H = H !== null ? H : pe, H(U, i) && e.ref === t.ref)
          return bu(e, t, u);
      }
      t.flags |= Fa;
      var re = Zs(T, i);
      return re.ref = t.ref, re.return = t, t.child = re, re;
    }
    function c0(e, t, a, i, u) {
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
          y && ji(
            y,
            i,
            // Resolved (SimpleMemoComponent has no defaultProps)
            "prop",
            ht(s)
          );
        }
      }
      if (e !== null) {
        var g = e.memoizedProps;
        if (pe(g, i) && e.ref === t.ref && // Prevent bailout if the implementation changed due to hot reload.
        t.type === e.type)
          if (Ii = !1, t.pendingProps = i = g, RS(e, u))
            (e.flags & Tc) !== we && (Ii = !0);
          else return t.lanes = e.lanes, bu(e, t, u);
      }
      return vS(e, t, a, i, u);
    }
    function f0(e, t, a) {
      var i = t.pendingProps, u = i.children, s = e !== null ? e.memoizedState : null;
      if (i.mode === "hidden" || te)
        if ((t.mode & Xe) === xe) {
          var f = {
            baseLanes: $,
            cachePool: null,
            transitions: null
          };
          t.memoizedState = f, Fm(t, a);
        } else if (Ar(a, Ur)) {
          var x = {
            baseLanes: $,
            cachePool: null,
            transitions: null
          };
          t.memoizedState = x;
          var T = s !== null ? s.baseLanes : a;
          Fm(t, T);
        } else {
          var p = null, v;
          if (s !== null) {
            var y = s.baseLanes;
            v = Ie(y, a);
          } else
            v = a;
          t.lanes = t.childLanes = Ur;
          var g = {
            baseLanes: v,
            cachePool: p,
            transitions: null
          };
          return t.memoizedState = g, t.updateQueue = null, Fm(t, v), null;
        }
      else {
        var L;
        s !== null ? (L = Ie(s.baseLanes, a), t.memoizedState = null) : L = a, Fm(t, L);
      }
      return na(e, t, u, a), t.child;
    }
    function nx(e, t, a) {
      var i = t.pendingProps;
      return na(e, t, i, a), t.child;
    }
    function rx(e, t, a) {
      var i = t.pendingProps.children;
      return na(e, t, i, a), t.child;
    }
    function ax(e, t, a) {
      {
        t.flags |= ft;
        {
          var i = t.stateNode;
          i.effectDuration = 0, i.passiveEffectDuration = 0;
        }
      }
      var u = t.pendingProps, s = u.children;
      return na(e, t, s, a), t.child;
    }
    function d0(e, t) {
      var a = t.ref;
      (e === null && a !== null || e !== null && e.ref !== a) && (t.flags |= un, t.flags |= to);
    }
    function vS(e, t, a, i, u) {
      if (t.type !== t.elementType) {
        var s = a.propTypes;
        s && ji(
          s,
          i,
          // Resolved props
          "prop",
          ht(a)
        );
      }
      var f;
      {
        var p = Cf(t, a, !0);
        f = Rf(t, p);
      }
      var v, y;
      Df(t, u), Zr(t);
      {
        if (Lp.current = t, kn(!0), v = zf(e, t, a, i, f, u), y = Uf(), t.mode & Ut) {
          nn(!0);
          try {
            v = zf(e, t, a, i, f, u), y = Uf();
          } finally {
            nn(!1);
          }
        }
        kn(!1);
      }
      return Jr(), e !== null && !Ii ? (wC(e, t, u), bu(e, t, u)) : (yr() && y && Gy(t), t.flags |= Fa, na(e, t, v, u), t.child);
    }
    function p0(e, t, a, i, u) {
      {
        switch (C_(t)) {
          case !1: {
            var s = t.stateNode, f = t.type, p = new f(t.memoizedProps, s.context), v = p.state;
            s.updater.enqueueSetState(s, v, null);
            break;
          }
          case !0: {
            t.flags |= Se, t.flags |= An;
            var y = new Error("Simulated error coming from DevTools"), g = ms(u);
            t.lanes = Ie(t.lanes, g);
            var x = oS(t, Qs(y, t), g);
            hg(t, x);
            break;
          }
        }
        if (t.type !== t.elementType) {
          var T = a.propTypes;
          T && ji(
            T,
            i,
            // Resolved props
            "prop",
            ht(a)
          );
        }
      }
      var L;
      Ol(a) ? (L = !0, Ah(t)) : L = !1, Df(t, u);
      var U = t.stateNode, H;
      U === null ? (bm(e, t), n0(t, a, i), iS(t, a, i, u), H = !0) : e === null ? H = Ww(t, a, i, u) : H = Gw(e, t, a, i, u);
      var re = hS(e, t, a, H, L, u);
      {
        var De = t.stateNode;
        H && De.props !== i && (Ws || S("It looks like %s is reassigning its own `this.props` while rendering. This is not supported and can lead to confusing bugs.", He(t) || "a component"), Ws = !0);
      }
      return re;
    }
    function hS(e, t, a, i, u, s) {
      d0(e, t);
      var f = (t.flags & Se) !== we;
      if (!i && !f)
        return u && GE(t, a, !1), bu(e, t, s);
      var p = t.stateNode;
      Lp.current = t;
      var v;
      if (f && typeof a.getDerivedStateFromError != "function")
        v = null, KC();
      else {
        Zr(t);
        {
          if (kn(!0), v = p.render(), t.mode & Ut) {
            nn(!0);
            try {
              p.render();
            } finally {
              nn(!1);
            }
          }
          kn(!1);
        }
        Jr();
      }
      return t.flags |= Fa, e !== null && f ? tx(e, t, v, s) : na(e, t, v, s), t.memoizedState = p.state, u && GE(t, a, !0), t.child;
    }
    function v0(e) {
      var t = e.stateNode;
      t.pendingContext ? QE(e, t.pendingContext, t.pendingContext !== t.context) : t.context && QE(e, t.context, !1), mg(e, t.containerInfo);
    }
    function ix(e, t, a) {
      if (v0(t), e === null)
        throw new Error("Should have a current fiber. This is a bug in React.");
      var i = t.pendingProps, u = t.memoizedState, s = u.element;
      yC(e, t), Jh(t, i, null, a);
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
          return h0(e, t, p, a, g);
        } else if (p !== s) {
          var x = Qs(new Error("This root received an early update, before anything was able hydrate. Switched the entire root to client rendering."), t);
          return h0(e, t, p, a, x);
        } else {
          ow(t);
          var T = cC(t, null, p, a);
          t.child = T;
          for (var L = T; L; )
            L.flags = L.flags & ~tn | Nr, L = L.sibling;
        }
      } else {
        if (xf(), p === s)
          return bu(e, t, a);
        na(e, t, p, a);
      }
      return t.child;
    }
    function h0(e, t, a, i, u) {
      return xf(), eg(u), t.flags |= rr, na(e, t, a, i), t.child;
    }
    function lx(e, t, a) {
      CC(t), e === null && Jy(t);
      var i = t.type, u = t.pendingProps, s = e !== null ? e.memoizedProps : null, f = u.children, p = zy(i, u);
      return p ? f = null : s !== null && zy(i, s) && (t.flags |= ma), d0(e, t), na(e, t, f, a), t.child;
    }
    function ux(e, t) {
      return e === null && Jy(t), null;
    }
    function ox(e, t, a, i) {
      bm(e, t);
      var u = t.pendingProps, s = a, f = s._payload, p = s._init, v = p(f);
      t.type = v;
      var y = t.tag = u_(v), g = Yi(v, u), x;
      switch (y) {
        case ye:
          return mS(t, v), t.type = v = $f(v), x = vS(null, t, v, g, i), x;
        case fe:
          return t.type = v = QS(v), x = p0(null, t, v, g, i), x;
        case Ve:
          return t.type = v = WS(v), x = o0(null, t, v, g, i), x;
        case $e: {
          if (t.type !== t.elementType) {
            var T = v.propTypes;
            T && ji(
              T,
              g,
              // Resolved for outer only
              "prop",
              ht(v)
            );
          }
          return x = s0(
            null,
            t,
            v,
            Yi(v.type, g),
            // The inner type can have defaults too
            i
          ), x;
        }
      }
      var L = "";
      throw v !== null && typeof v == "object" && v.$$typeof === Un && (L = " Did you wrap a component in React.lazy() more than once?"), new Error("Element type is invalid. Received a promise that resolves to: " + v + ". " + ("Lazy element type must resolve to a class or function." + L));
    }
    function sx(e, t, a, i, u) {
      bm(e, t), t.tag = fe;
      var s;
      return Ol(a) ? (s = !0, Ah(t)) : s = !1, Df(t, u), n0(t, a, i), iS(t, a, i, u), hS(null, t, a, !0, s, u);
    }
    function cx(e, t, a, i) {
      bm(e, t);
      var u = t.pendingProps, s;
      {
        var f = Cf(t, a, !1);
        s = Rf(t, f);
      }
      Df(t, i);
      var p, v;
      Zr(t);
      {
        if (a.prototype && typeof a.prototype.render == "function") {
          var y = ht(a) || "Unknown";
          sS[y] || (S("The <%s /> component appears to have a render method, but doesn't extend React.Component. This is likely to cause errors. Change %s to extend React.Component instead.", y, y), sS[y] = !0);
        }
        t.mode & Ut && Bi.recordLegacyContextWarning(t, null), kn(!0), Lp.current = t, p = zf(null, t, a, u, s, i), v = Uf(), kn(!1);
      }
      if (Jr(), t.flags |= Fa, typeof p == "object" && p !== null && typeof p.render == "function" && p.$$typeof === void 0) {
        var g = ht(a) || "Unknown";
        Mp[g] || (S("The <%s /> component appears to be a function component that returns a class instance. Change %s to a class that extends React.Component instead. If you can't use a class try assigning the prototype on the function as a workaround. `%s.prototype = React.Component.prototype`. Don't use an arrow function since it cannot be called with `new` by React.", g, g, g), Mp[g] = !0);
      }
      if (
        // Run these checks in production only if the flag is off.
        // Eventually we'll delete this branch altogether.
        typeof p == "object" && p !== null && typeof p.render == "function" && p.$$typeof === void 0
      ) {
        {
          var x = ht(a) || "Unknown";
          Mp[x] || (S("The <%s /> component appears to be a function component that returns a class instance. Change %s to a class that extends React.Component instead. If you can't use a class try assigning the prototype on the function as a workaround. `%s.prototype = React.Component.prototype`. Don't use an arrow function since it cannot be called with `new` by React.", x, x, x), Mp[x] = !0);
        }
        t.tag = fe, t.memoizedState = null, t.updateQueue = null;
        var T = !1;
        return Ol(a) ? (T = !0, Ah(t)) : T = !1, t.memoizedState = p.state !== null && p.state !== void 0 ? p.state : null, vg(t), t0(t, p), iS(t, a, u, i), hS(null, t, a, !0, T, i);
      } else {
        if (t.tag = ye, t.mode & Ut) {
          nn(!0);
          try {
            p = zf(null, t, a, u, s, i), v = Uf();
          } finally {
            nn(!1);
          }
        }
        return yr() && v && Gy(t), na(null, t, p, i), mS(t, a), t.child;
      }
    }
    function mS(e, t) {
      {
        if (t && t.childContextTypes && S("%s(...): childContextTypes cannot be defined on a function component.", t.displayName || t.name || "Component"), e.ref !== null) {
          var a = "", i = cr();
          i && (a += `

Check the render method of \`` + i + "`.");
          var u = i || "", s = e._debugSource;
          s && (u = s.fileName + ":" + s.lineNumber), dS[u] || (dS[u] = !0, S("Function components cannot be given refs. Attempts to access this ref will fail. Did you mean to use React.forwardRef()?%s", a));
        }
        if (t.defaultProps !== void 0) {
          var f = ht(t) || "Unknown";
          zp[f] || (S("%s: Support for defaultProps will be removed from function components in a future major release. Use JavaScript default parameters instead.", f), zp[f] = !0);
        }
        if (typeof t.getDerivedStateFromProps == "function") {
          var p = ht(t) || "Unknown";
          fS[p] || (S("%s: Function components do not support getDerivedStateFromProps.", p), fS[p] = !0);
        }
        if (typeof t.contextType == "object" && t.contextType !== null) {
          var v = ht(t) || "Unknown";
          cS[v] || (S("%s: Function components do not support contextType.", v), cS[v] = !0);
        }
      }
    }
    var yS = {
      dehydrated: null,
      treeContext: null,
      retryLane: yt
    };
    function gS(e) {
      return {
        baseLanes: e,
        cachePool: ex(),
        transitions: null
      };
    }
    function fx(e, t) {
      var a = null;
      return {
        baseLanes: Ie(e.baseLanes, t),
        cachePool: a,
        transitions: e.transitions
      };
    }
    function dx(e, t, a, i) {
      if (t !== null) {
        var u = t.memoizedState;
        if (u === null)
          return !1;
      }
      return Sg(e, Tp);
    }
    function px(e, t) {
      return ys(e.childLanes, t);
    }
    function m0(e, t, a) {
      var i = t.pendingProps;
      R_(t) && (t.flags |= Se);
      var u = Pi.current, s = !1, f = (t.flags & Se) !== we;
      if (f || dx(u, e) ? (s = !0, t.flags &= ~Se) : (e === null || e.memoizedState !== null) && (u = Nw(u, TC)), u = Of(u), To(t, u), e === null) {
        Jy(t);
        var p = t.memoizedState;
        if (p !== null) {
          var v = p.dehydrated;
          if (v !== null)
            return gx(t, v);
        }
        var y = i.children, g = i.fallback;
        if (s) {
          var x = vx(t, y, g, a), T = t.child;
          return T.memoizedState = gS(a), t.memoizedState = yS, x;
        } else
          return SS(t, y);
      } else {
        var L = e.memoizedState;
        if (L !== null) {
          var U = L.dehydrated;
          if (U !== null)
            return Sx(e, t, f, i, U, L, a);
        }
        if (s) {
          var H = i.fallback, re = i.children, De = mx(e, t, re, H, a), me = t.child, vt = e.child.memoizedState;
          return me.memoizedState = vt === null ? gS(a) : fx(vt, a), me.childLanes = px(e, a), t.memoizedState = yS, De;
        } else {
          var lt = i.children, k = hx(e, t, lt, a);
          return t.memoizedState = null, k;
        }
      }
    }
    function SS(e, t, a) {
      var i = e.mode, u = {
        mode: "visible",
        children: t
      }, s = ES(u, i);
      return s.return = e, e.child = s, s;
    }
    function vx(e, t, a, i) {
      var u = e.mode, s = e.child, f = {
        mode: "hidden",
        children: t
      }, p, v;
      return (u & Xe) === xe && s !== null ? (p = s, p.childLanes = $, p.pendingProps = f, e.mode & Et && (p.actualDuration = 0, p.actualStartTime = -1, p.selfBaseDuration = 0, p.treeBaseDuration = 0), v = No(a, u, i, null)) : (p = ES(f, u), v = No(a, u, i, null)), p.return = e, v.return = e, p.sibling = v, e.child = p, v;
    }
    function ES(e, t, a) {
      return yR(e, t, $, null);
    }
    function y0(e, t) {
      return Zs(e, t);
    }
    function hx(e, t, a, i) {
      var u = e.child, s = u.sibling, f = y0(u, {
        mode: "visible",
        children: a
      });
      if ((t.mode & Xe) === xe && (f.lanes = i), f.return = t, f.sibling = null, s !== null) {
        var p = t.deletions;
        p === null ? (t.deletions = [s], t.flags |= ha) : p.push(s);
      }
      return t.child = f, f;
    }
    function mx(e, t, a, i, u) {
      var s = t.mode, f = e.child, p = f.sibling, v = {
        mode: "hidden",
        children: a
      }, y;
      if (
        // In legacy mode, we commit the primary tree as if it successfully
        // completed, even though it's in an inconsistent state.
        (s & Xe) === xe && // Make sure we're on the second pass, i.e. the primary child fragment was
        // already cloned. In legacy mode, the only case where this isn't true is
        // when DevTools forces us to display a fallback; we skip the first render
        // pass entirely and go straight to rendering the fallback. (In Concurrent
        // Mode, SuspenseList can also trigger this scenario, but this is a legacy-
        // only codepath.)
        t.child !== f
      ) {
        var g = t.child;
        y = g, y.childLanes = $, y.pendingProps = v, t.mode & Et && (y.actualDuration = 0, y.actualStartTime = -1, y.selfBaseDuration = f.selfBaseDuration, y.treeBaseDuration = f.treeBaseDuration), t.deletions = null;
      } else
        y = y0(f, v), y.subtreeFlags = f.subtreeFlags & En;
      var x;
      return p !== null ? x = Zs(p, i) : (x = No(i, s, u, null), x.flags |= tn), x.return = t, y.return = t, y.sibling = x, t.child = y, x;
    }
    function xm(e, t, a, i) {
      i !== null && eg(i), bf(t, e.child, null, a);
      var u = t.pendingProps, s = u.children, f = SS(t, s);
      return f.flags |= tn, t.memoizedState = null, f;
    }
    function yx(e, t, a, i, u) {
      var s = t.mode, f = {
        mode: "visible",
        children: a
      }, p = ES(f, s), v = No(i, s, u, null);
      return v.flags |= tn, p.return = t, v.return = t, p.sibling = v, t.child = p, (t.mode & Xe) !== xe && bf(t, e.child, null, u), v;
    }
    function gx(e, t, a) {
      return (e.mode & Xe) === xe ? (S("Cannot hydrate Suspense in legacy mode. Switch from ReactDOM.hydrate(element, container) to ReactDOMClient.hydrateRoot(container, <App />).render(element) or remove the Suspense components from the server rendered components."), e.lanes = Me) : Hy(t) ? e.lanes = ar : e.lanes = Ur, null;
    }
    function Sx(e, t, a, i, u, s, f) {
      if (a)
        if (t.flags & rr) {
          t.flags &= ~rr;
          var k = lS(new Error("There was an error while hydrating this Suspense boundary. Switched to client rendering."));
          return xm(e, t, f, k);
        } else {
          if (t.memoizedState !== null)
            return t.child = e.child, t.flags |= Se, null;
          var j = i.children, O = i.fallback, G = yx(e, t, j, O, f), se = t.child;
          return se.memoizedState = gS(f), t.memoizedState = yS, G;
        }
      else {
        if (lw(), (t.mode & Xe) === xe)
          return xm(
            e,
            t,
            f,
            // TODO: When we delete legacy mode, we should make this error argument
            // required — every concurrent mode path that causes hydration to
            // de-opt to client rendering should have an error message.
            null
          );
        if (Hy(u)) {
          var p, v, y;
          {
            var g = T1(u);
            p = g.digest, v = g.message, y = g.stack;
          }
          var x;
          v ? x = new Error(v) : x = new Error("The server could not finish this Suspense boundary, likely due to an error during server rendering. Switched to client rendering.");
          var T = lS(x, p, y);
          return xm(e, t, f, T);
        }
        var L = Ar(f, e.childLanes);
        if (Ii || L) {
          var U = Am();
          if (U !== null) {
            var H = Fd(U, f);
            if (H !== yt && H !== s.retryLane) {
              s.retryLane = H;
              var re = Vt;
              xa(e, H), er(U, e, H, re);
            }
          }
          BS();
          var De = lS(new Error("This Suspense boundary received an update before it finished hydrating. This caused the boundary to switch to client rendering. The usual way to fix this is to wrap the original update in startTransition."));
          return xm(e, t, f, De);
        } else if (VE(u)) {
          t.flags |= Se, t.child = e.child;
          var me = Yb.bind(null, e);
          return w1(u, me), null;
        } else {
          sw(t, u, s.treeContext);
          var vt = i.children, lt = SS(t, vt);
          return lt.flags |= Nr, lt;
        }
      }
    }
    function g0(e, t, a) {
      e.lanes = Ie(e.lanes, t);
      var i = e.alternate;
      i !== null && (i.lanes = Ie(i.lanes, t)), cg(e.return, t, a);
    }
    function Ex(e, t, a) {
      for (var i = t; i !== null; ) {
        if (i.tag === Re) {
          var u = i.memoizedState;
          u !== null && g0(i, a, e);
        } else if (i.tag === Ht)
          g0(i, a, e);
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
    function Cx(e) {
      for (var t = e, a = null; t !== null; ) {
        var i = t.alternate;
        i !== null && rm(i) === null && (a = t), t = t.sibling;
      }
      return a;
    }
    function Rx(e) {
      if (e !== void 0 && e !== "forwards" && e !== "backwards" && e !== "together" && !pS[e])
        if (pS[e] = !0, typeof e == "string")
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
      e !== void 0 && !wm[e] && (e !== "collapsed" && e !== "hidden" ? (wm[e] = !0, S('"%s" is not a supported value for tail on <SuspenseList />. Did you mean "collapsed" or "hidden"?', e)) : t !== "forwards" && t !== "backwards" && (wm[e] = !0, S('<SuspenseList tail="%s" /> is only valid if revealOrder is "forwards" or "backwards". Did you mean to specify revealOrder="forwards"?', e)));
    }
    function S0(e, t) {
      {
        var a = qe(e), i = !a && typeof Ot(e) == "function";
        if (a || i) {
          var u = a ? "array" : "iterable";
          return S("A nested %s was passed to row #%s in <SuspenseList />. Wrap it in an additional SuspenseList to configure its revealOrder: <SuspenseList revealOrder=...> ... <SuspenseList revealOrder=...>{%s}</SuspenseList> ... </SuspenseList>", u, t, u), !1;
        }
      }
      return !0;
    }
    function wx(e, t) {
      if ((t === "forwards" || t === "backwards") && e !== void 0 && e !== null && e !== !1)
        if (qe(e)) {
          for (var a = 0; a < e.length; a++)
            if (!S0(e[a], a))
              return;
        } else {
          var i = Ot(e);
          if (typeof i == "function") {
            var u = i.call(e);
            if (u)
              for (var s = u.next(), f = 0; !s.done; s = u.next()) {
                if (!S0(s.value, f))
                  return;
                f++;
              }
          } else
            S('A single row was passed to a <SuspenseList revealOrder="%s" />. This is not useful since it needs multiple rows. Did you mean to pass multiple children or an array?', t);
        }
    }
    function CS(e, t, a, i, u) {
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
    function E0(e, t, a) {
      var i = t.pendingProps, u = i.revealOrder, s = i.tail, f = i.children;
      Rx(u), Tx(s, u), wx(f, u), na(e, t, f, a);
      var p = Pi.current, v = Sg(p, Tp);
      if (v)
        p = Eg(p, Tp), t.flags |= Se;
      else {
        var y = e !== null && (e.flags & Se) !== we;
        y && Ex(t, t.child, a), p = Of(p);
      }
      if (To(t, p), (t.mode & Xe) === xe)
        t.memoizedState = null;
      else
        switch (u) {
          case "forwards": {
            var g = Cx(t.child), x;
            g === null ? (x = t.child, t.child = null) : (x = g.sibling, g.sibling = null), CS(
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
            var T = null, L = t.child;
            for (t.child = null; L !== null; ) {
              var U = L.alternate;
              if (U !== null && rm(U) === null) {
                t.child = L;
                break;
              }
              var H = L.sibling;
              L.sibling = T, T = L, L = H;
            }
            CS(
              t,
              !0,
              // isBackwards
              T,
              null,
              // last
              s
            );
            break;
          }
          case "together": {
            CS(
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
    function xx(e, t, a) {
      mg(t, t.stateNode.containerInfo);
      var i = t.pendingProps;
      return e === null ? t.child = bf(t, null, i, a) : na(e, t, i, a), t.child;
    }
    var C0 = !1;
    function bx(e, t, a) {
      var i = t.type, u = i._context, s = t.pendingProps, f = t.memoizedProps, p = s.value;
      {
        "value" in s || C0 || (C0 = !0, S("The `value` prop is required for the `<Context.Provider>`. Did you misspell it or forget to pass it?"));
        var v = t.type.propTypes;
        v && ji(v, s, "prop", "Context.Provider");
      }
      if (pC(t, u, p), f !== null) {
        var y = f.value;
        if (Q(y, p)) {
          if (f.children === s.children && !zh())
            return bu(e, t, a);
        } else
          Rw(t, u, a);
      }
      var g = s.children;
      return na(e, t, g, a), t.child;
    }
    var R0 = !1;
    function _x(e, t, a) {
      var i = t.type;
      i._context === void 0 ? i !== i.Consumer && (R0 || (R0 = !0, S("Rendering <Context> directly is not supported and will be removed in a future major release. Did you mean to render <Context.Consumer> instead?"))) : i = i._context;
      var u = t.pendingProps, s = u.children;
      typeof s != "function" && S("A context consumer was rendered with multiple children, or a child that isn't a function. A context consumer expects a single child that is a function. If you did pass a function, make sure there is no trailing or leading whitespace around it."), Df(t, a);
      var f = Vn(i);
      Zr(t);
      var p;
      return Lp.current = t, kn(!0), p = s(f), kn(!1), Jr(), t.flags |= Fa, na(e, t, p, a), t.child;
    }
    function Up() {
      Ii = !0;
    }
    function bm(e, t) {
      (t.mode & Xe) === xe && e !== null && (e.alternate = null, t.alternate = null, t.flags |= tn);
    }
    function bu(e, t, a) {
      return e !== null && (t.dependencies = e.dependencies), KC(), Wp(t.lanes), Ar(a, t.childLanes) ? (Ew(e, t), t.child) : null;
    }
    function Dx(e, t, a) {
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
    function RS(e, t) {
      var a = e.lanes;
      return !!Ar(a, t);
    }
    function kx(e, t, a) {
      switch (t.tag) {
        case ae:
          v0(t), t.stateNode, xf();
          break;
        case oe:
          CC(t);
          break;
        case fe: {
          var i = t.type;
          Ol(i) && Ah(t);
          break;
        }
        case Ce:
          mg(t, t.stateNode.containerInfo);
          break;
        case Bt: {
          var u = t.memoizedProps.value, s = t.type._context;
          pC(t, s, u);
          break;
        }
        case Ge:
          {
            var f = Ar(a, t.childLanes);
            f && (t.flags |= ft);
            {
              var p = t.stateNode;
              p.effectDuration = 0, p.passiveEffectDuration = 0;
            }
          }
          break;
        case Re: {
          var v = t.memoizedState;
          if (v !== null) {
            if (v.dehydrated !== null)
              return To(t, Of(Pi.current)), t.flags |= Se, null;
            var y = t.child, g = y.childLanes;
            if (Ar(a, g))
              return m0(e, t, a);
            To(t, Of(Pi.current));
            var x = bu(e, t, a);
            return x !== null ? x.sibling : null;
          } else
            To(t, Of(Pi.current));
          break;
        }
        case Ht: {
          var T = (e.flags & Se) !== we, L = Ar(a, t.childLanes);
          if (T) {
            if (L)
              return E0(e, t, a);
            t.flags |= Se;
          }
          var U = t.memoizedState;
          if (U !== null && (U.rendering = null, U.tail = null, U.lastEffect = null), To(t, Pi.current), L)
            break;
          return null;
        }
        case ke:
        case Zt:
          return t.lanes = $, f0(e, t, a);
      }
      return bu(e, t, a);
    }
    function T0(e, t, a) {
      if (t._debugNeedsRemount && e !== null)
        return Dx(e, t, ZS(t.type, t.key, t.pendingProps, t._debugOwner || null, t.mode, t.lanes));
      if (e !== null) {
        var i = e.memoizedProps, u = t.pendingProps;
        if (i !== u || zh() || // Force a re-render if the implementation changed due to hot reload:
        t.type !== e.type)
          Ii = !0;
        else {
          var s = RS(e, a);
          if (!s && // If this is the second pass of an error or suspense boundary, there
          // may not be work scheduled on `current`, so we check for this flag.
          (t.flags & Se) === we)
            return Ii = !1, kx(e, t, a);
          (e.flags & Tc) !== we ? Ii = !0 : Ii = !1;
        }
      } else if (Ii = !1, yr() && ew(t)) {
        var f = t.index, p = tw();
        KE(t, p, f);
      }
      switch (t.lanes = $, t.tag) {
        case Nt:
          return cx(e, t, t.type, a);
        case Pt: {
          var v = t.elementType;
          return ox(e, t, v, a);
        }
        case ye: {
          var y = t.type, g = t.pendingProps, x = t.elementType === y ? g : Yi(y, g);
          return vS(e, t, y, x, a);
        }
        case fe: {
          var T = t.type, L = t.pendingProps, U = t.elementType === T ? L : Yi(T, L);
          return p0(e, t, T, U, a);
        }
        case ae:
          return ix(e, t, a);
        case oe:
          return lx(e, t, a);
        case je:
          return ux(e, t);
        case Re:
          return m0(e, t, a);
        case Ce:
          return xx(e, t, a);
        case Ve: {
          var H = t.type, re = t.pendingProps, De = t.elementType === H ? re : Yi(H, re);
          return o0(e, t, H, De, a);
        }
        case at:
          return nx(e, t, a);
        case Ke:
          return rx(e, t, a);
        case Ge:
          return ax(e, t, a);
        case Bt:
          return bx(e, t, a);
        case on:
          return _x(e, t, a);
        case $e: {
          var me = t.type, vt = t.pendingProps, lt = Yi(me, vt);
          if (t.type !== t.elementType) {
            var k = me.propTypes;
            k && ji(
              k,
              lt,
              // Resolved for outer only
              "prop",
              ht(me)
            );
          }
          return lt = Yi(me.type, lt), s0(e, t, me, lt, a);
        }
        case ze:
          return c0(e, t, t.type, t.pendingProps, a);
        case be: {
          var j = t.type, O = t.pendingProps, G = t.elementType === j ? O : Yi(j, O);
          return sx(e, t, j, G, a);
        }
        case Ht:
          return E0(e, t, a);
        case Ze:
          break;
        case ke:
          return f0(e, t, a);
      }
      throw new Error("Unknown unit of work tag (" + t.tag + "). This error is likely caused by a bug in React. Please file an issue.");
    }
    function Af(e) {
      e.flags |= ft;
    }
    function w0(e) {
      e.flags |= un, e.flags |= to;
    }
    var x0, TS, b0, _0;
    x0 = function(e, t, a, i) {
      for (var u = t.child; u !== null; ) {
        if (u.tag === oe || u.tag === je)
          KT(e, u.stateNode);
        else if (u.tag !== Ce) {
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
    }, TS = function(e, t) {
    }, b0 = function(e, t, a, i, u) {
      var s = e.memoizedProps;
      if (s !== i) {
        var f = t.stateNode, p = yg(), v = JT(f, a, s, i, u, p);
        t.updateQueue = v, v && Af(t);
      }
    }, _0 = function(e, t, a, i) {
      a !== i && Af(t);
    };
    function Ap(e, t) {
      if (!yr())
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
    function Sr(e) {
      var t = e.alternate !== null && e.alternate.child === e.child, a = $, i = we;
      if (t) {
        if ((e.mode & Et) !== xe) {
          for (var v = e.selfBaseDuration, y = e.child; y !== null; )
            a = Ie(a, Ie(y.lanes, y.childLanes)), i |= y.subtreeFlags & En, i |= y.flags & En, v += y.treeBaseDuration, y = y.sibling;
          e.treeBaseDuration = v;
        } else
          for (var g = e.child; g !== null; )
            a = Ie(a, Ie(g.lanes, g.childLanes)), i |= g.subtreeFlags & En, i |= g.flags & En, g.return = e, g = g.sibling;
        e.subtreeFlags |= i;
      } else {
        if ((e.mode & Et) !== xe) {
          for (var u = e.actualDuration, s = e.selfBaseDuration, f = e.child; f !== null; )
            a = Ie(a, Ie(f.lanes, f.childLanes)), i |= f.subtreeFlags, i |= f.flags, u += f.actualDuration, s += f.treeBaseDuration, f = f.sibling;
          e.actualDuration = u, e.treeBaseDuration = s;
        } else
          for (var p = e.child; p !== null; )
            a = Ie(a, Ie(p.lanes, p.childLanes)), i |= p.subtreeFlags, i |= p.flags, p.return = e, p = p.sibling;
        e.subtreeFlags |= i;
      }
      return e.childLanes = a, t;
    }
    function Ox(e, t, a) {
      if (vw() && (t.mode & Xe) !== xe && (t.flags & Se) === we)
        return aC(t), xf(), t.flags |= rr | ts | An, !1;
      var i = Bh(t);
      if (a !== null && a.dehydrated !== null)
        if (e === null) {
          if (!i)
            throw new Error("A dehydrated suspense component was completed without a hydrated node. This is probably a bug in React.");
          if (dw(t), Sr(t), (t.mode & Et) !== xe) {
            var u = a !== null;
            if (u) {
              var s = t.child;
              s !== null && (t.treeBaseDuration -= s.treeBaseDuration);
            }
          }
          return !1;
        } else {
          if (xf(), (t.flags & Se) === we && (t.memoizedState = null), t.flags |= ft, Sr(t), (t.mode & Et) !== xe) {
            var f = a !== null;
            if (f) {
              var p = t.child;
              p !== null && (t.treeBaseDuration -= p.treeBaseDuration);
            }
          }
          return !1;
        }
      else
        return iC(), !0;
    }
    function D0(e, t, a) {
      var i = t.pendingProps;
      switch (qy(t), t.tag) {
        case Nt:
        case Pt:
        case ze:
        case ye:
        case Ve:
        case at:
        case Ke:
        case Ge:
        case on:
        case $e:
          return Sr(t), null;
        case fe: {
          var u = t.type;
          return Ol(u) && Uh(t), Sr(t), null;
        }
        case ae: {
          var s = t.stateNode;
          if (kf(t), Iy(t), Rg(), s.pendingContext && (s.context = s.pendingContext, s.pendingContext = null), e === null || e.child === null) {
            var f = Bh(t);
            if (f)
              Af(t);
            else if (e !== null) {
              var p = e.memoizedState;
              // Check if this is a client root
              (!p.isDehydrated || // Check if we reverted to client rendering (e.g. due to an error)
              (t.flags & rr) !== we) && (t.flags |= On, iC());
            }
          }
          return TS(e, t), Sr(t), null;
        }
        case oe: {
          gg(t);
          var v = EC(), y = t.type;
          if (e !== null && t.stateNode != null)
            b0(e, t, y, i, v), e.ref !== t.ref && w0(t);
          else {
            if (!i) {
              if (t.stateNode === null)
                throw new Error("We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue.");
              return Sr(t), null;
            }
            var g = yg(), x = Bh(t);
            if (x)
              cw(t, v, g) && Af(t);
            else {
              var T = XT(y, i, v, g, t);
              x0(T, t, !1, !1), t.stateNode = T, ZT(T, y, i, v) && Af(t);
            }
            t.ref !== null && w0(t);
          }
          return Sr(t), null;
        }
        case je: {
          var L = i;
          if (e && t.stateNode != null) {
            var U = e.memoizedProps;
            _0(e, t, U, L);
          } else {
            if (typeof L != "string" && t.stateNode === null)
              throw new Error("We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue.");
            var H = EC(), re = yg(), De = Bh(t);
            De ? fw(t) && Af(t) : t.stateNode = e1(L, H, re, t);
          }
          return Sr(t), null;
        }
        case Re: {
          Nf(t);
          var me = t.memoizedState;
          if (e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
            var vt = Ox(e, t, me);
            if (!vt)
              return t.flags & An ? t : null;
          }
          if ((t.flags & Se) !== we)
            return t.lanes = a, (t.mode & Et) !== xe && Wg(t), t;
          var lt = me !== null, k = e !== null && e.memoizedState !== null;
          if (lt !== k && lt) {
            var j = t.child;
            if (j.flags |= Sn, (t.mode & Xe) !== xe) {
              var O = e === null && (t.memoizedProps.unstable_avoidThisFallback !== !0 || !0);
              O || Sg(Pi.current, TC) ? Nb() : BS();
            }
          }
          var G = t.updateQueue;
          if (G !== null && (t.flags |= ft), Sr(t), (t.mode & Et) !== xe && lt) {
            var se = t.child;
            se !== null && (t.treeBaseDuration -= se.treeBaseDuration);
          }
          return null;
        }
        case Ce:
          return kf(t), TS(e, t), e === null && W1(t.stateNode.containerInfo), Sr(t), null;
        case Bt:
          var ie = t.type._context;
          return sg(ie, t), Sr(t), null;
        case be: {
          var Ae = t.type;
          return Ol(Ae) && Uh(t), Sr(t), null;
        }
        case Ht: {
          Nf(t);
          var Ye = t.memoizedState;
          if (Ye === null)
            return Sr(t), null;
          var Ft = (t.flags & Se) !== we, Tt = Ye.rendering;
          if (Tt === null)
            if (Ft)
              Ap(Ye, !1);
            else {
              var Mn = Mb() && (e === null || (e.flags & Se) === we);
              if (!Mn)
                for (var wt = t.child; wt !== null; ) {
                  var bn = rm(wt);
                  if (bn !== null) {
                    Ft = !0, t.flags |= Se, Ap(Ye, !1);
                    var $r = bn.updateQueue;
                    return $r !== null && (t.updateQueue = $r, t.flags |= ft), t.subtreeFlags = we, Cw(t, a), To(t, Eg(Pi.current, Tp)), t.child;
                  }
                  wt = wt.sibling;
                }
              Ye.tail !== null && Nn() > q0() && (t.flags |= Se, Ft = !0, Ap(Ye, !1), t.lanes = Dd);
            }
          else {
            if (!Ft) {
              var wr = rm(Tt);
              if (wr !== null) {
                t.flags |= Se, Ft = !0;
                var Ya = wr.updateQueue;
                if (Ya !== null && (t.updateQueue = Ya, t.flags |= ft), Ap(Ye, !0), Ye.tail === null && Ye.tailMode === "hidden" && !Tt.alternate && !yr())
                  return Sr(t), null;
              } else // The time it took to render last row is greater than the remaining
              // time we have to render. So rendering one more row would likely
              // exceed it.
              Nn() * 2 - Ye.renderingStartTime > q0() && a !== Ur && (t.flags |= Se, Ft = !0, Ap(Ye, !1), t.lanes = Dd);
            }
            if (Ye.isBackwards)
              Tt.sibling = t.child, t.child = Tt;
            else {
              var ia = Ye.last;
              ia !== null ? ia.sibling = Tt : t.child = Tt, Ye.last = Tt;
            }
          }
          if (Ye.tail !== null) {
            var la = Ye.tail;
            Ye.rendering = la, Ye.tail = la.sibling, Ye.renderingStartTime = Nn(), la.sibling = null;
            var Yr = Pi.current;
            return Ft ? Yr = Eg(Yr, Tp) : Yr = Of(Yr), To(t, Yr), la;
          }
          return Sr(t), null;
        }
        case Ze:
          break;
        case ke:
        case Zt: {
          VS(t);
          var Nu = t.memoizedState, Yf = Nu !== null;
          if (e !== null) {
            var Zp = e.memoizedState, Hl = Zp !== null;
            Hl !== Yf && // LegacyHidden doesn't do any hiding — it only pre-renders.
            !te && (t.flags |= Sn);
          }
          return !Yf || (t.mode & Xe) === xe ? Sr(t) : Ar(Fl, Ur) && (Sr(t), t.subtreeFlags & (tn | ft) && (t.flags |= Sn)), null;
        }
        case jt:
          return null;
        case Dt:
          return null;
      }
      throw new Error("Unknown unit of work tag (" + t.tag + "). This error is likely caused by a bug in React. Please file an issue.");
    }
    function Nx(e, t, a) {
      switch (qy(t), t.tag) {
        case fe: {
          var i = t.type;
          Ol(i) && Uh(t);
          var u = t.flags;
          return u & An ? (t.flags = u & ~An | Se, (t.mode & Et) !== xe && Wg(t), t) : null;
        }
        case ae: {
          t.stateNode, kf(t), Iy(t), Rg();
          var s = t.flags;
          return (s & An) !== we && (s & Se) === we ? (t.flags = s & ~An | Se, t) : null;
        }
        case oe:
          return gg(t), null;
        case Re: {
          Nf(t);
          var f = t.memoizedState;
          if (f !== null && f.dehydrated !== null) {
            if (t.alternate === null)
              throw new Error("Threw in newly mounted dehydrated component. This is likely a bug in React. Please file an issue.");
            xf();
          }
          var p = t.flags;
          return p & An ? (t.flags = p & ~An | Se, (t.mode & Et) !== xe && Wg(t), t) : null;
        }
        case Ht:
          return Nf(t), null;
        case Ce:
          return kf(t), null;
        case Bt:
          var v = t.type._context;
          return sg(v, t), null;
        case ke:
        case Zt:
          return VS(t), null;
        case jt:
          return null;
        default:
          return null;
      }
    }
    function k0(e, t, a) {
      switch (qy(t), t.tag) {
        case fe: {
          var i = t.type.childContextTypes;
          i != null && Uh(t);
          break;
        }
        case ae: {
          t.stateNode, kf(t), Iy(t), Rg();
          break;
        }
        case oe: {
          gg(t);
          break;
        }
        case Ce:
          kf(t);
          break;
        case Re:
          Nf(t);
          break;
        case Ht:
          Nf(t);
          break;
        case Bt:
          var u = t.type._context;
          sg(u, t);
          break;
        case ke:
        case Zt:
          VS(t);
          break;
      }
    }
    var O0 = null;
    O0 = /* @__PURE__ */ new Set();
    var _m = !1, Er = !1, Lx = typeof WeakSet == "function" ? WeakSet : Set, ve = null, Ff = null, Hf = null;
    function Mx(e) {
      dl(null, function() {
        throw e;
      }), es();
    }
    var zx = function(e, t) {
      if (t.props = e.memoizedProps, t.state = e.memoizedState, e.mode & Et)
        try {
          Ul(), t.componentWillUnmount();
        } finally {
          zl(e);
        }
      else
        t.componentWillUnmount();
    };
    function N0(e, t) {
      try {
        bo(Gn, e);
      } catch (a) {
        Wt(e, t, a);
      }
    }
    function wS(e, t, a) {
      try {
        zx(e, a);
      } catch (i) {
        Wt(e, t, i);
      }
    }
    function Ux(e, t, a) {
      try {
        a.componentDidMount();
      } catch (i) {
        Wt(e, t, i);
      }
    }
    function L0(e, t) {
      try {
        z0(e);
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
            if (Ue && tt && e.mode & Et)
              try {
                Ul(), i = a(null);
              } finally {
                zl(e);
              }
            else
              i = a(null);
          } catch (u) {
            Wt(e, t, u);
          }
          typeof i == "function" && S("Unexpected return value from a callback ref in %s. A callback ref should not return a function.", He(e));
        } else
          a.current = null;
    }
    function Dm(e, t, a) {
      try {
        a();
      } catch (i) {
        Wt(e, t, i);
      }
    }
    var M0 = !1;
    function Ax(e, t) {
      GT(e.containerInfo), ve = t, Fx();
      var a = M0;
      return M0 = !1, a;
    }
    function Fx() {
      for (; ve !== null; ) {
        var e = ve, t = e.child;
        (e.subtreeFlags & vl) !== we && t !== null ? (t.return = e, ve = t) : Hx();
      }
    }
    function Hx() {
      for (; ve !== null; ) {
        var e = ve;
        Lt(e);
        try {
          jx(e);
        } catch (a) {
          Wt(e, e.return, a);
        }
        Qt();
        var t = e.sibling;
        if (t !== null) {
          t.return = e.return, ve = t;
          return;
        }
        ve = e.return;
      }
    }
    function jx(e) {
      var t = e.alternate, a = e.flags;
      if ((a & On) !== we) {
        switch (Lt(e), e.tag) {
          case ye:
          case Ve:
          case ze:
            break;
          case fe: {
            if (t !== null) {
              var i = t.memoizedProps, u = t.memoizedState, s = e.stateNode;
              e.type === e.elementType && !Ws && (s.props !== e.memoizedProps && S("Expected %s props to match memoized props before getSnapshotBeforeUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.", He(e) || "instance"), s.state !== e.memoizedState && S("Expected %s state to match memoized state before getSnapshotBeforeUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.", He(e) || "instance"));
              var f = s.getSnapshotBeforeUpdate(e.elementType === e.type ? i : Yi(e.type, i), u);
              {
                var p = O0;
                f === void 0 && !p.has(e.type) && (p.add(e.type), S("%s.getSnapshotBeforeUpdate(): A snapshot value (or null) must be returned. You have returned undefined.", He(e)));
              }
              s.__reactInternalSnapshotBeforeUpdate = f;
            }
            break;
          }
          case ae: {
            {
              var v = e.stateNode;
              S1(v.containerInfo);
            }
            break;
          }
          case oe:
          case je:
          case Ce:
          case be:
            break;
          default:
            throw new Error("This unit of work tag should not have side-effects. This error is likely caused by a bug in React. Please file an issue.");
        }
        Qt();
      }
    }
    function Qi(e, t, a) {
      var i = t.updateQueue, u = i !== null ? i.lastEffect : null;
      if (u !== null) {
        var s = u.next, f = s;
        do {
          if ((f.tag & e) === e) {
            var p = f.destroy;
            f.destroy = void 0, p !== void 0 && ((e & gr) !== ba ? Mi(t) : (e & Gn) !== ba && rs(t), (e & Nl) !== ba && qp(!0), Dm(t, a, p), (e & Nl) !== ba && qp(!1), (e & gr) !== ba ? gl() : (e & Gn) !== ba && bd());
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
            (e & gr) !== ba ? xd(t) : (e & Gn) !== ba && kc(t);
            var f = s.create;
            (e & Nl) !== ba && qp(!0), s.destroy = f(), (e & Nl) !== ba && qp(!1), (e & gr) !== ba ? Mv() : (e & Gn) !== ba && zv();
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
    function Vx(e, t) {
      if ((t.flags & ft) !== we)
        switch (t.tag) {
          case Ge: {
            var a = t.stateNode.passiveEffectDuration, i = t.memoizedProps, u = i.id, s = i.onPostCommit, f = qC(), p = t.alternate === null ? "mount" : "update";
            GC() && (p = "nested-update"), typeof s == "function" && s(u, p, a, f);
            var v = t.return;
            e: for (; v !== null; ) {
              switch (v.tag) {
                case ae:
                  var y = v.stateNode;
                  y.passiveEffectDuration += a;
                  break e;
                case Ge:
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
    function Bx(e, t, a, i) {
      if ((a.flags & ml) !== we)
        switch (a.tag) {
          case ye:
          case Ve:
          case ze: {
            if (!Er)
              if (a.mode & Et)
                try {
                  Ul(), bo(Gn | Wn, a);
                } finally {
                  zl(a);
                }
              else
                bo(Gn | Wn, a);
            break;
          }
          case fe: {
            var u = a.stateNode;
            if (a.flags & ft && !Er)
              if (t === null)
                if (a.type === a.elementType && !Ws && (u.props !== a.memoizedProps && S("Expected %s props to match memoized props before componentDidMount. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.", He(a) || "instance"), u.state !== a.memoizedState && S("Expected %s state to match memoized state before componentDidMount. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.", He(a) || "instance")), a.mode & Et)
                  try {
                    Ul(), u.componentDidMount();
                  } finally {
                    zl(a);
                  }
                else
                  u.componentDidMount();
              else {
                var s = a.elementType === a.type ? t.memoizedProps : Yi(a.type, t.memoizedProps), f = t.memoizedState;
                if (a.type === a.elementType && !Ws && (u.props !== a.memoizedProps && S("Expected %s props to match memoized props before componentDidUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.", He(a) || "instance"), u.state !== a.memoizedState && S("Expected %s state to match memoized state before componentDidUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.", He(a) || "instance")), a.mode & Et)
                  try {
                    Ul(), u.componentDidUpdate(s, f, u.__reactInternalSnapshotBeforeUpdate);
                  } finally {
                    zl(a);
                  }
                else
                  u.componentDidUpdate(s, f, u.__reactInternalSnapshotBeforeUpdate);
              }
            var p = a.updateQueue;
            p !== null && (a.type === a.elementType && !Ws && (u.props !== a.memoizedProps && S("Expected %s props to match memoized props before processing the update queue. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.", He(a) || "instance"), u.state !== a.memoizedState && S("Expected %s state to match memoized state before processing the update queue. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.", He(a) || "instance")), SC(a, p, u));
            break;
          }
          case ae: {
            var v = a.updateQueue;
            if (v !== null) {
              var y = null;
              if (a.child !== null)
                switch (a.child.tag) {
                  case oe:
                    y = a.child.stateNode;
                    break;
                  case fe:
                    y = a.child.stateNode;
                    break;
                }
              SC(a, v, y);
            }
            break;
          }
          case oe: {
            var g = a.stateNode;
            if (t === null && a.flags & ft) {
              var x = a.type, T = a.memoizedProps;
              i1(g, x, T);
            }
            break;
          }
          case je:
            break;
          case Ce:
            break;
          case Ge: {
            {
              var L = a.memoizedProps, U = L.onCommit, H = L.onRender, re = a.stateNode.effectDuration, De = qC(), me = t === null ? "mount" : "update";
              GC() && (me = "nested-update"), typeof H == "function" && H(a.memoizedProps.id, me, a.actualDuration, a.treeBaseDuration, a.actualStartTime, De);
              {
                typeof U == "function" && U(a.memoizedProps.id, me, re, De), Hb(a);
                var vt = a.return;
                e: for (; vt !== null; ) {
                  switch (vt.tag) {
                    case ae:
                      var lt = vt.stateNode;
                      lt.effectDuration += re;
                      break e;
                    case Ge:
                      var k = vt.stateNode;
                      k.effectDuration += re;
                      break e;
                  }
                  vt = vt.return;
                }
              }
            }
            break;
          }
          case Re: {
            qx(e, a);
            break;
          }
          case Ht:
          case be:
          case Ze:
          case ke:
          case Zt:
          case Dt:
            break;
          default:
            throw new Error("This unit of work tag should not have side-effects. This error is likely caused by a bug in React. Please file an issue.");
        }
      Er || a.flags & un && z0(a);
    }
    function Px(e) {
      switch (e.tag) {
        case ye:
        case Ve:
        case ze: {
          if (e.mode & Et)
            try {
              Ul(), N0(e, e.return);
            } finally {
              zl(e);
            }
          else
            N0(e, e.return);
          break;
        }
        case fe: {
          var t = e.stateNode;
          typeof t.componentDidMount == "function" && Ux(e, e.return, t), L0(e, e.return);
          break;
        }
        case oe: {
          L0(e, e.return);
          break;
        }
      }
    }
    function $x(e, t) {
      for (var a = null, i = e; ; ) {
        if (i.tag === oe) {
          if (a === null) {
            a = i;
            try {
              var u = i.stateNode;
              t ? h1(u) : y1(i.stateNode, i.memoizedProps);
            } catch (f) {
              Wt(e, e.return, f);
            }
          }
        } else if (i.tag === je) {
          if (a === null)
            try {
              var s = i.stateNode;
              t ? m1(s) : g1(s, i.memoizedProps);
            } catch (f) {
              Wt(e, e.return, f);
            }
        } else if (!((i.tag === ke || i.tag === Zt) && i.memoizedState !== null && i !== e)) {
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
    function z0(e) {
      var t = e.ref;
      if (t !== null) {
        var a = e.stateNode, i;
        switch (e.tag) {
          case oe:
            i = a;
            break;
          default:
            i = a;
        }
        if (typeof t == "function") {
          var u;
          if (e.mode & Et)
            try {
              Ul(), u = t(i);
            } finally {
              zl(e);
            }
          else
            u = t(i);
          typeof u == "function" && S("Unexpected return value from a callback ref in %s. A callback ref should not return a function.", He(e));
        } else
          t.hasOwnProperty("current") || S("Unexpected ref object provided for %s. Use either a ref-setter function or React.createRef().", He(e)), t.current = i;
      }
    }
    function Yx(e) {
      var t = e.alternate;
      t !== null && (t.return = null), e.return = null;
    }
    function U0(e) {
      var t = e.alternate;
      t !== null && (e.alternate = null, U0(t));
      {
        if (e.child = null, e.deletions = null, e.sibling = null, e.tag === oe) {
          var a = e.stateNode;
          a !== null && X1(a);
        }
        e.stateNode = null, e._debugOwner = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
      }
    }
    function Ix(e) {
      for (var t = e.return; t !== null; ) {
        if (A0(t))
          return t;
        t = t.return;
      }
      throw new Error("Expected to find a host parent. This error is likely caused by a bug in React. Please file an issue.");
    }
    function A0(e) {
      return e.tag === oe || e.tag === ae || e.tag === Ce;
    }
    function F0(e) {
      var t = e;
      e: for (; ; ) {
        for (; t.sibling === null; ) {
          if (t.return === null || A0(t.return))
            return null;
          t = t.return;
        }
        for (t.sibling.return = t.return, t = t.sibling; t.tag !== oe && t.tag !== je && t.tag !== _t; ) {
          if (t.flags & tn || t.child === null || t.tag === Ce)
            continue e;
          t.child.return = t, t = t.child;
        }
        if (!(t.flags & tn))
          return t.stateNode;
      }
    }
    function Qx(e) {
      var t = Ix(e);
      switch (t.tag) {
        case oe: {
          var a = t.stateNode;
          t.flags & ma && (jE(a), t.flags &= ~ma);
          var i = F0(e);
          bS(e, i, a);
          break;
        }
        case ae:
        case Ce: {
          var u = t.stateNode.containerInfo, s = F0(e);
          xS(e, s, u);
          break;
        }
        default:
          throw new Error("Invalid host parent fiber. This error is likely caused by a bug in React. Please file an issue.");
      }
    }
    function xS(e, t, a) {
      var i = e.tag, u = i === oe || i === je;
      if (u) {
        var s = e.stateNode;
        t ? f1(a, s, t) : s1(a, s);
      } else if (i !== Ce) {
        var f = e.child;
        if (f !== null) {
          xS(f, t, a);
          for (var p = f.sibling; p !== null; )
            xS(p, t, a), p = p.sibling;
        }
      }
    }
    function bS(e, t, a) {
      var i = e.tag, u = i === oe || i === je;
      if (u) {
        var s = e.stateNode;
        t ? c1(a, s, t) : o1(a, s);
      } else if (i !== Ce) {
        var f = e.child;
        if (f !== null) {
          bS(f, t, a);
          for (var p = f.sibling; p !== null; )
            bS(p, t, a), p = p.sibling;
        }
      }
    }
    var Cr = null, Wi = !1;
    function Wx(e, t, a) {
      {
        var i = t;
        e: for (; i !== null; ) {
          switch (i.tag) {
            case oe: {
              Cr = i.stateNode, Wi = !1;
              break e;
            }
            case ae: {
              Cr = i.stateNode.containerInfo, Wi = !0;
              break e;
            }
            case Ce: {
              Cr = i.stateNode.containerInfo, Wi = !0;
              break e;
            }
          }
          i = i.return;
        }
        if (Cr === null)
          throw new Error("Expected to find a host parent. This error is likely caused by a bug in React. Please file an issue.");
        H0(e, t, a), Cr = null, Wi = !1;
      }
      Yx(a);
    }
    function _o(e, t, a) {
      for (var i = a.child; i !== null; )
        H0(e, t, i), i = i.sibling;
    }
    function H0(e, t, a) {
      switch (Rd(a), a.tag) {
        case oe:
          Er || jf(a, t);
        case je: {
          {
            var i = Cr, u = Wi;
            Cr = null, _o(e, t, a), Cr = i, Wi = u, Cr !== null && (Wi ? p1(Cr, a.stateNode) : d1(Cr, a.stateNode));
          }
          return;
        }
        case _t: {
          Cr !== null && (Wi ? v1(Cr, a.stateNode) : Fy(Cr, a.stateNode));
          return;
        }
        case Ce: {
          {
            var s = Cr, f = Wi;
            Cr = a.stateNode.containerInfo, Wi = !0, _o(e, t, a), Cr = s, Wi = f;
          }
          return;
        }
        case ye:
        case Ve:
        case $e:
        case ze: {
          if (!Er) {
            var p = a.updateQueue;
            if (p !== null) {
              var v = p.lastEffect;
              if (v !== null) {
                var y = v.next, g = y;
                do {
                  var x = g, T = x.destroy, L = x.tag;
                  T !== void 0 && ((L & Nl) !== ba ? Dm(a, t, T) : (L & Gn) !== ba && (rs(a), a.mode & Et ? (Ul(), Dm(a, t, T), zl(a)) : Dm(a, t, T), bd())), g = g.next;
                } while (g !== y);
              }
            }
          }
          _o(e, t, a);
          return;
        }
        case fe: {
          if (!Er) {
            jf(a, t);
            var U = a.stateNode;
            typeof U.componentWillUnmount == "function" && wS(a, t, U);
          }
          _o(e, t, a);
          return;
        }
        case Ze: {
          _o(e, t, a);
          return;
        }
        case ke: {
          if (
            // TODO: Remove this dead flag
            a.mode & Xe
          ) {
            var H = Er;
            Er = H || a.memoizedState !== null, _o(e, t, a), Er = H;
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
    function Gx(e) {
      e.memoizedState;
    }
    function qx(e, t) {
      var a = t.memoizedState;
      if (a === null) {
        var i = t.alternate;
        if (i !== null) {
          var u = i.memoizedState;
          if (u !== null) {
            var s = u.dehydrated;
            s !== null && M1(s);
          }
        }
      }
    }
    function j0(e) {
      var t = e.updateQueue;
      if (t !== null) {
        e.updateQueue = null;
        var a = e.stateNode;
        a === null && (a = e.stateNode = new Lx()), t.forEach(function(i) {
          var u = Ib.bind(null, e, i);
          if (!a.has(i)) {
            if (a.add(i), zr)
              if (Ff !== null && Hf !== null)
                Gp(Hf, Ff);
              else
                throw Error("Expected finished root and lanes to be set. This is a bug in React.");
            i.then(u, u);
          }
        });
      }
    }
    function Xx(e, t, a) {
      Ff = a, Hf = e, Lt(t), V0(t, e), Lt(t), Ff = null, Hf = null;
    }
    function Gi(e, t, a) {
      var i = t.deletions;
      if (i !== null)
        for (var u = 0; u < i.length; u++) {
          var s = i[u];
          try {
            Wx(e, t, s);
          } catch (v) {
            Wt(s, t, v);
          }
        }
      var f = il();
      if (t.subtreeFlags & hl)
        for (var p = t.child; p !== null; )
          Lt(p), V0(p, e), p = p.sibling;
      Lt(f);
    }
    function V0(e, t, a) {
      var i = e.alternate, u = e.flags;
      switch (e.tag) {
        case ye:
        case Ve:
        case $e:
        case ze: {
          if (Gi(t, e), Al(e), u & ft) {
            try {
              Qi(Nl | Wn, e, e.return), bo(Nl | Wn, e);
            } catch (Ae) {
              Wt(e, e.return, Ae);
            }
            if (e.mode & Et) {
              try {
                Ul(), Qi(Gn | Wn, e, e.return);
              } catch (Ae) {
                Wt(e, e.return, Ae);
              }
              zl(e);
            } else
              try {
                Qi(Gn | Wn, e, e.return);
              } catch (Ae) {
                Wt(e, e.return, Ae);
              }
          }
          return;
        }
        case fe: {
          Gi(t, e), Al(e), u & un && i !== null && jf(i, i.return);
          return;
        }
        case oe: {
          Gi(t, e), Al(e), u & un && i !== null && jf(i, i.return);
          {
            if (e.flags & ma) {
              var s = e.stateNode;
              try {
                jE(s);
              } catch (Ae) {
                Wt(e, e.return, Ae);
              }
            }
            if (u & ft) {
              var f = e.stateNode;
              if (f != null) {
                var p = e.memoizedProps, v = i !== null ? i.memoizedProps : p, y = e.type, g = e.updateQueue;
                if (e.updateQueue = null, g !== null)
                  try {
                    l1(f, g, y, v, p, e);
                  } catch (Ae) {
                    Wt(e, e.return, Ae);
                  }
              }
            }
          }
          return;
        }
        case je: {
          if (Gi(t, e), Al(e), u & ft) {
            if (e.stateNode === null)
              throw new Error("This should have a text node initialized. This error is likely caused by a bug in React. Please file an issue.");
            var x = e.stateNode, T = e.memoizedProps, L = i !== null ? i.memoizedProps : T;
            try {
              u1(x, L, T);
            } catch (Ae) {
              Wt(e, e.return, Ae);
            }
          }
          return;
        }
        case ae: {
          if (Gi(t, e), Al(e), u & ft && i !== null) {
            var U = i.memoizedState;
            if (U.isDehydrated)
              try {
                L1(t.containerInfo);
              } catch (Ae) {
                Wt(e, e.return, Ae);
              }
          }
          return;
        }
        case Ce: {
          Gi(t, e), Al(e);
          return;
        }
        case Re: {
          Gi(t, e), Al(e);
          var H = e.child;
          if (H.flags & Sn) {
            var re = H.stateNode, De = H.memoizedState, me = De !== null;
            if (re.isHidden = me, me) {
              var vt = H.alternate !== null && H.alternate.memoizedState !== null;
              vt || Ob();
            }
          }
          if (u & ft) {
            try {
              Gx(e);
            } catch (Ae) {
              Wt(e, e.return, Ae);
            }
            j0(e);
          }
          return;
        }
        case ke: {
          var lt = i !== null && i.memoizedState !== null;
          if (
            // TODO: Remove this dead flag
            e.mode & Xe
          ) {
            var k = Er;
            Er = k || lt, Gi(t, e), Er = k;
          } else
            Gi(t, e);
          if (Al(e), u & Sn) {
            var j = e.stateNode, O = e.memoizedState, G = O !== null, se = e;
            if (j.isHidden = G, G && !lt && (se.mode & Xe) !== xe) {
              ve = se;
              for (var ie = se.child; ie !== null; )
                ve = ie, Zx(ie), ie = ie.sibling;
            }
            $x(se, G);
          }
          return;
        }
        case Ht: {
          Gi(t, e), Al(e), u & ft && j0(e);
          return;
        }
        case Ze:
          return;
        default: {
          Gi(t, e), Al(e);
          return;
        }
      }
    }
    function Al(e) {
      var t = e.flags;
      if (t & tn) {
        try {
          Qx(e);
        } catch (a) {
          Wt(e, e.return, a);
        }
        e.flags &= ~tn;
      }
      t & Nr && (e.flags &= ~Nr);
    }
    function Kx(e, t, a) {
      Ff = a, Hf = t, ve = e, B0(e, t, a), Ff = null, Hf = null;
    }
    function B0(e, t, a) {
      for (var i = (e.mode & Xe) !== xe; ve !== null; ) {
        var u = ve, s = u.child;
        if (u.tag === ke && i) {
          var f = u.memoizedState !== null, p = f || _m;
          if (p) {
            _S(e, t, a);
            continue;
          } else {
            var v = u.alternate, y = v !== null && v.memoizedState !== null, g = y || Er, x = _m, T = Er;
            _m = p, Er = g, Er && !T && (ve = u, Jx(u));
            for (var L = s; L !== null; )
              ve = L, B0(
                L,
                // New root; bubble back up to here and stop.
                t,
                a
              ), L = L.sibling;
            ve = u, _m = x, Er = T, _S(e, t, a);
            continue;
          }
        }
        (u.subtreeFlags & ml) !== we && s !== null ? (s.return = u, ve = s) : _S(e, t, a);
      }
    }
    function _S(e, t, a) {
      for (; ve !== null; ) {
        var i = ve;
        if ((i.flags & ml) !== we) {
          var u = i.alternate;
          Lt(i);
          try {
            Bx(t, u, i, a);
          } catch (f) {
            Wt(i, i.return, f);
          }
          Qt();
        }
        if (i === e) {
          ve = null;
          return;
        }
        var s = i.sibling;
        if (s !== null) {
          s.return = i.return, ve = s;
          return;
        }
        ve = i.return;
      }
    }
    function Zx(e) {
      for (; ve !== null; ) {
        var t = ve, a = t.child;
        switch (t.tag) {
          case ye:
          case Ve:
          case $e:
          case ze: {
            if (t.mode & Et)
              try {
                Ul(), Qi(Gn, t, t.return);
              } finally {
                zl(t);
              }
            else
              Qi(Gn, t, t.return);
            break;
          }
          case fe: {
            jf(t, t.return);
            var i = t.stateNode;
            typeof i.componentWillUnmount == "function" && wS(t, t.return, i);
            break;
          }
          case oe: {
            jf(t, t.return);
            break;
          }
          case ke: {
            var u = t.memoizedState !== null;
            if (u) {
              P0(e);
              continue;
            }
            break;
          }
        }
        a !== null ? (a.return = t, ve = a) : P0(e);
      }
    }
    function P0(e) {
      for (; ve !== null; ) {
        var t = ve;
        if (t === e) {
          ve = null;
          return;
        }
        var a = t.sibling;
        if (a !== null) {
          a.return = t.return, ve = a;
          return;
        }
        ve = t.return;
      }
    }
    function Jx(e) {
      for (; ve !== null; ) {
        var t = ve, a = t.child;
        if (t.tag === ke) {
          var i = t.memoizedState !== null;
          if (i) {
            $0(e);
            continue;
          }
        }
        a !== null ? (a.return = t, ve = a) : $0(e);
      }
    }
    function $0(e) {
      for (; ve !== null; ) {
        var t = ve;
        Lt(t);
        try {
          Px(t);
        } catch (i) {
          Wt(t, t.return, i);
        }
        if (Qt(), t === e) {
          ve = null;
          return;
        }
        var a = t.sibling;
        if (a !== null) {
          a.return = t.return, ve = a;
          return;
        }
        ve = t.return;
      }
    }
    function eb(e, t, a, i) {
      ve = t, tb(t, e, a, i);
    }
    function tb(e, t, a, i) {
      for (; ve !== null; ) {
        var u = ve, s = u.child;
        (u.subtreeFlags & Ni) !== we && s !== null ? (s.return = u, ve = s) : nb(e, t, a, i);
      }
    }
    function nb(e, t, a, i) {
      for (; ve !== null; ) {
        var u = ve;
        if ((u.flags & Or) !== we) {
          Lt(u);
          try {
            rb(t, u, a, i);
          } catch (f) {
            Wt(u, u.return, f);
          }
          Qt();
        }
        if (u === e) {
          ve = null;
          return;
        }
        var s = u.sibling;
        if (s !== null) {
          s.return = u.return, ve = s;
          return;
        }
        ve = u.return;
      }
    }
    function rb(e, t, a, i) {
      switch (t.tag) {
        case ye:
        case Ve:
        case ze: {
          if (t.mode & Et) {
            Qg();
            try {
              bo(gr | Wn, t);
            } finally {
              Ig(t);
            }
          } else
            bo(gr | Wn, t);
          break;
        }
      }
    }
    function ab(e) {
      ve = e, ib();
    }
    function ib() {
      for (; ve !== null; ) {
        var e = ve, t = e.child;
        if ((ve.flags & ha) !== we) {
          var a = e.deletions;
          if (a !== null) {
            for (var i = 0; i < a.length; i++) {
              var u = a[i];
              ve = u, ob(u, e);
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
            ve = e;
          }
        }
        (e.subtreeFlags & Ni) !== we && t !== null ? (t.return = e, ve = t) : lb();
      }
    }
    function lb() {
      for (; ve !== null; ) {
        var e = ve;
        (e.flags & Or) !== we && (Lt(e), ub(e), Qt());
        var t = e.sibling;
        if (t !== null) {
          t.return = e.return, ve = t;
          return;
        }
        ve = e.return;
      }
    }
    function ub(e) {
      switch (e.tag) {
        case ye:
        case Ve:
        case ze: {
          e.mode & Et ? (Qg(), Qi(gr | Wn, e, e.return), Ig(e)) : Qi(gr | Wn, e, e.return);
          break;
        }
      }
    }
    function ob(e, t) {
      for (; ve !== null; ) {
        var a = ve;
        Lt(a), cb(a, t), Qt();
        var i = a.child;
        i !== null ? (i.return = a, ve = i) : sb(e);
      }
    }
    function sb(e) {
      for (; ve !== null; ) {
        var t = ve, a = t.sibling, i = t.return;
        if (U0(t), t === e) {
          ve = null;
          return;
        }
        if (a !== null) {
          a.return = i, ve = a;
          return;
        }
        ve = i;
      }
    }
    function cb(e, t) {
      switch (e.tag) {
        case ye:
        case Ve:
        case ze: {
          e.mode & Et ? (Qg(), Qi(gr, e, t), Ig(e)) : Qi(gr, e, t);
          break;
        }
      }
    }
    function fb(e) {
      switch (e.tag) {
        case ye:
        case Ve:
        case ze: {
          try {
            bo(Gn | Wn, e);
          } catch (a) {
            Wt(e, e.return, a);
          }
          break;
        }
        case fe: {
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
    function db(e) {
      switch (e.tag) {
        case ye:
        case Ve:
        case ze: {
          try {
            bo(gr | Wn, e);
          } catch (t) {
            Wt(e, e.return, t);
          }
          break;
        }
      }
    }
    function pb(e) {
      switch (e.tag) {
        case ye:
        case Ve:
        case ze: {
          try {
            Qi(Gn | Wn, e, e.return);
          } catch (a) {
            Wt(e, e.return, a);
          }
          break;
        }
        case fe: {
          var t = e.stateNode;
          typeof t.componentWillUnmount == "function" && wS(e, e.return, t);
          break;
        }
      }
    }
    function vb(e) {
      switch (e.tag) {
        case ye:
        case Ve:
        case ze:
          try {
            Qi(gr | Wn, e, e.return);
          } catch (t) {
            Wt(e, e.return, t);
          }
      }
    }
    if (typeof Symbol == "function" && Symbol.for) {
      var Fp = Symbol.for;
      Fp("selector.component"), Fp("selector.has_pseudo_class"), Fp("selector.role"), Fp("selector.test_id"), Fp("selector.text");
    }
    var hb = [];
    function mb() {
      hb.forEach(function(e) {
        return e();
      });
    }
    var yb = _.ReactCurrentActQueue;
    function gb(e) {
      {
        var t = (
          // $FlowExpectedError – Flow doesn't know about IS_REACT_ACT_ENVIRONMENT global
          typeof IS_REACT_ACT_ENVIRONMENT < "u" ? IS_REACT_ACT_ENVIRONMENT : void 0
        ), a = typeof jest < "u";
        return a && t !== !1;
      }
    }
    function Y0() {
      {
        var e = (
          // $FlowExpectedError – Flow doesn't know about IS_REACT_ACT_ENVIRONMENT global
          typeof IS_REACT_ACT_ENVIRONMENT < "u" ? IS_REACT_ACT_ENVIRONMENT : void 0
        );
        return !e && yb.current !== null && S("The current testing environment is not configured to support act(...)"), e;
      }
    }
    var Sb = Math.ceil, DS = _.ReactCurrentDispatcher, kS = _.ReactCurrentOwner, Rr = _.ReactCurrentBatchConfig, qi = _.ReactCurrentActQueue, Kn = (
      /*             */
      0
    ), I0 = (
      /*               */
      1
    ), Tr = (
      /*                */
      2
    ), vi = (
      /*                */
      4
    ), _u = 0, Hp = 1, Gs = 2, km = 3, jp = 4, Q0 = 5, OS = 6, pt = Kn, ra = null, mn = null, Zn = $, Fl = $, NS = yo($), Jn = _u, Vp = null, Om = $, Bp = $, Nm = $, Pp = null, _a = null, LS = 0, W0 = 500, G0 = 1 / 0, Eb = 500, Du = null;
    function $p() {
      G0 = Nn() + Eb;
    }
    function q0() {
      return G0;
    }
    var Lm = !1, MS = null, Vf = null, qs = !1, Do = null, Yp = $, zS = [], US = null, Cb = 50, Ip = 0, AS = null, FS = !1, Mm = !1, Rb = 50, Bf = 0, zm = null, Qp = Vt, Um = $, X0 = !1;
    function Am() {
      return ra;
    }
    function aa() {
      return (pt & (Tr | vi)) !== Kn ? Nn() : (Qp !== Vt || (Qp = Nn()), Qp);
    }
    function ko(e) {
      var t = e.mode;
      if ((t & Xe) === xe)
        return Me;
      if ((pt & Tr) !== Kn && Zn !== $)
        return ms(Zn);
      var a = yw() !== mw;
      if (a) {
        if (Rr.transition !== null) {
          var i = Rr.transition;
          i._updatedFibers || (i._updatedFibers = /* @__PURE__ */ new Set()), i._updatedFibers.add(e);
        }
        return Um === yt && (Um = zd()), Um;
      }
      var u = Ra();
      if (u !== yt)
        return u;
      var s = t1();
      return s;
    }
    function Tb(e) {
      var t = e.mode;
      return (t & Xe) === xe ? Me : Vv();
    }
    function er(e, t, a, i) {
      Wb(), X0 && S("useInsertionEffect must not schedule updates."), FS && (Mm = !0), io(e, a, i), (pt & Tr) !== $ && e === ra ? Xb(t) : (zr && Ss(e, t, a), Kb(t), e === ra && ((pt & Tr) === Kn && (Bp = Ie(Bp, a)), Jn === jp && Oo(e, Zn)), Da(e, i), a === Me && pt === Kn && (t.mode & Xe) === xe && // Treat `act` as if it's inside `batchedUpdates`, even in legacy mode.
      !qi.isBatchingLegacy && ($p(), XE()));
    }
    function wb(e, t, a) {
      var i = e.current;
      i.lanes = t, io(e, t, a), Da(e, a);
    }
    function xb(e) {
      return (
        // TODO: Remove outdated deferRenderPhaseUpdateToNextBatch experiment. We
        // decided not to enable it.
        (pt & Tr) !== Kn
      );
    }
    function Da(e, t) {
      var a = e.callbackNode;
      qc(e, t);
      var i = Gc(e, e === ra ? Zn : $);
      if (i === $) {
        a !== null && dR(a), e.callbackNode = null, e.callbackPriority = yt;
        return;
      }
      var u = Cl(i), s = e.callbackPriority;
      if (s === u && // Special case related to `act`. If the currently scheduled task is a
      // Scheduler task, rather than an `act` task, cancel it and re-scheduled
      // on the `act` queue.
      !(qi.current !== null && a !== YS)) {
        a == null && s !== Me && S("Expected scheduled callback to exist. This error is likely caused by a bug in React. Please file an issue.");
        return;
      }
      a != null && dR(a);
      var f;
      if (u === Me)
        e.tag === go ? (qi.isBatchingLegacy !== null && (qi.didScheduleLegacyUpdate = !0), J1(J0.bind(null, e))) : qE(J0.bind(null, e)), qi.current !== null ? qi.current.push(So) : r1(function() {
          (pt & (Tr | vi)) === Kn && So();
        }), f = null;
      else {
        var p;
        switch (Wv(i)) {
          case dr:
            p = ns;
            break;
          case ai:
            p = yl;
            break;
          case Ea:
            p = Li;
            break;
          case Ca:
            p = tu;
            break;
          default:
            p = Li;
            break;
        }
        f = IS(p, K0.bind(null, e));
      }
      e.callbackPriority = u, e.callbackNode = f;
    }
    function K0(e, t) {
      if ($w(), Qp = Vt, Um = $, (pt & (Tr | vi)) !== Kn)
        throw new Error("Should not already be working.");
      var a = e.callbackNode, i = Ou();
      if (i && e.callbackNode !== a)
        return null;
      var u = Gc(e, e === ra ? Zn : $);
      if (u === $)
        return null;
      var s = !Kc(e, u) && !jv(e, u) && !t, f = s ? Ub(e, u) : Hm(e, u);
      if (f !== _u) {
        if (f === Gs) {
          var p = Xc(e);
          p !== $ && (u = p, f = HS(e, p));
        }
        if (f === Hp) {
          var v = Vp;
          throw Xs(e, $), Oo(e, u), Da(e, Nn()), v;
        }
        if (f === OS)
          Oo(e, u);
        else {
          var y = !Kc(e, u), g = e.current.alternate;
          if (y && !_b(g)) {
            if (f = Hm(e, u), f === Gs) {
              var x = Xc(e);
              x !== $ && (u = x, f = HS(e, x));
            }
            if (f === Hp) {
              var T = Vp;
              throw Xs(e, $), Oo(e, u), Da(e, Nn()), T;
            }
          }
          e.finishedWork = g, e.finishedLanes = u, bb(e, f, u);
        }
      }
      return Da(e, Nn()), e.callbackNode === a ? K0.bind(null, e) : null;
    }
    function HS(e, t) {
      var a = Pp;
      if (ef(e)) {
        var i = Xs(e, t);
        i.flags |= rr, Q1(e.containerInfo);
      }
      var u = Hm(e, t);
      if (u !== Gs) {
        var s = _a;
        _a = a, s !== null && Z0(s);
      }
      return u;
    }
    function Z0(e) {
      _a === null ? _a = e : _a.push.apply(_a, e);
    }
    function bb(e, t, a) {
      switch (t) {
        case _u:
        case Hp:
          throw new Error("Root did not complete. This is a bug in React.");
        case Gs: {
          Ks(e, _a, Du);
          break;
        }
        case km: {
          if (Oo(e, a), du(a) && // do not delay if we're inside an act() scope
          !pR()) {
            var i = LS + W0 - Nn();
            if (i > 10) {
              var u = Gc(e, $);
              if (u !== $)
                break;
              var s = e.suspendedLanes;
              if (!pu(s, a)) {
                aa(), Zc(e, s);
                break;
              }
              e.timeoutHandle = Uy(Ks.bind(null, e, _a, Du), i);
              break;
            }
          }
          Ks(e, _a, Du);
          break;
        }
        case jp: {
          if (Oo(e, a), Ld(a))
            break;
          if (!pR()) {
            var f = ja(e, a), p = f, v = Nn() - p, y = Qb(v) - v;
            if (y > 10) {
              e.timeoutHandle = Uy(Ks.bind(null, e, _a, Du), y);
              break;
            }
          }
          Ks(e, _a, Du);
          break;
        }
        case Q0: {
          Ks(e, _a, Du);
          break;
        }
        default:
          throw new Error("Unknown root exit status.");
      }
    }
    function _b(e) {
      for (var t = e; ; ) {
        if (t.flags & eo) {
          var a = t.updateQueue;
          if (a !== null) {
            var i = a.stores;
            if (i !== null)
              for (var u = 0; u < i.length; u++) {
                var s = i[u], f = s.getSnapshot, p = s.value;
                try {
                  if (!Q(f(), p))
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
      t = ys(t, Nm), t = ys(t, Bp), $v(e, t);
    }
    function J0(e) {
      if (Yw(), (pt & (Tr | vi)) !== Kn)
        throw new Error("Should not already be working.");
      Ou();
      var t = Gc(e, $);
      if (!Ar(t, Me))
        return Da(e, Nn()), null;
      var a = Hm(e, t);
      if (e.tag !== go && a === Gs) {
        var i = Xc(e);
        i !== $ && (t = i, a = HS(e, i));
      }
      if (a === Hp) {
        var u = Vp;
        throw Xs(e, $), Oo(e, t), Da(e, Nn()), u;
      }
      if (a === OS)
        throw new Error("Root did not complete. This is a bug in React.");
      var s = e.current.alternate;
      return e.finishedWork = s, e.finishedLanes = t, Ks(e, _a, Du), Da(e, Nn()), null;
    }
    function Db(e, t) {
      t !== $ && (Jc(e, Ie(t, Me)), Da(e, Nn()), (pt & (Tr | vi)) === Kn && ($p(), So()));
    }
    function jS(e, t) {
      var a = pt;
      pt |= I0;
      try {
        return e(t);
      } finally {
        pt = a, pt === Kn && // Treat `act` as if it's inside `batchedUpdates`, even in legacy mode.
        !qi.isBatchingLegacy && ($p(), XE());
      }
    }
    function kb(e, t, a, i, u) {
      var s = Ra(), f = Rr.transition;
      try {
        return Rr.transition = null, Tn(dr), e(t, a, i, u);
      } finally {
        Tn(s), Rr.transition = f, pt === Kn && $p();
      }
    }
    function ku(e) {
      Do !== null && Do.tag === go && (pt & (Tr | vi)) === Kn && Ou();
      var t = pt;
      pt |= I0;
      var a = Rr.transition, i = Ra();
      try {
        return Rr.transition = null, Tn(dr), e ? e() : void 0;
      } finally {
        Tn(i), Rr.transition = a, pt = t, (pt & (Tr | vi)) === Kn && So();
      }
    }
    function eR() {
      return (pt & (Tr | vi)) !== Kn;
    }
    function Fm(e, t) {
      Br(NS, Fl, e), Fl = Ie(Fl, t);
    }
    function VS(e) {
      Fl = NS.current, Vr(NS, e);
    }
    function Xs(e, t) {
      e.finishedWork = null, e.finishedLanes = $;
      var a = e.timeoutHandle;
      if (a !== Ay && (e.timeoutHandle = Ay, n1(a)), mn !== null)
        for (var i = mn.return; i !== null; ) {
          var u = i.alternate;
          k0(u, i), i = i.return;
        }
      ra = e;
      var s = Zs(e.current, null);
      return mn = s, Zn = Fl = t, Jn = _u, Vp = null, Om = $, Bp = $, Nm = $, Pp = null, _a = null, ww(), Bi.discardPendingWarnings(), s;
    }
    function tR(e, t) {
      do {
        var a = mn;
        try {
          if (Wh(), xC(), Qt(), kS.current = null, a === null || a.return === null) {
            Jn = Hp, Vp = t, mn = null;
            return;
          }
          if (Ue && a.mode & Et && Rm(a, !0), Be)
            if (Jr(), t !== null && typeof t == "object" && typeof t.then == "function") {
              var i = t;
              ri(a, i, Zn);
            } else
              as(a, t, Zn);
          Jw(e, a.return, a, t, Zn), iR(a);
        } catch (u) {
          t = u, mn === a && a !== null ? (a = a.return, mn = a) : a = mn;
          continue;
        }
        return;
      } while (!0);
    }
    function nR() {
      var e = DS.current;
      return DS.current = ym, e === null ? ym : e;
    }
    function rR(e) {
      DS.current = e;
    }
    function Ob() {
      LS = Nn();
    }
    function Wp(e) {
      Om = Ie(e, Om);
    }
    function Nb() {
      Jn === _u && (Jn = km);
    }
    function BS() {
      (Jn === _u || Jn === km || Jn === Gs) && (Jn = jp), ra !== null && (hs(Om) || hs(Bp)) && Oo(ra, Zn);
    }
    function Lb(e) {
      Jn !== jp && (Jn = Gs), Pp === null ? Pp = [e] : Pp.push(e);
    }
    function Mb() {
      return Jn === _u;
    }
    function Hm(e, t) {
      var a = pt;
      pt |= Tr;
      var i = nR();
      if (ra !== e || Zn !== t) {
        if (zr) {
          var u = e.memoizedUpdaters;
          u.size > 0 && (Gp(e, Zn), u.clear()), Yv(e, t);
        }
        Du = Hd(), Xs(e, t);
      }
      iu(t);
      do
        try {
          zb();
          break;
        } catch (s) {
          tR(e, s);
        }
      while (!0);
      if (Wh(), pt = a, rR(i), mn !== null)
        throw new Error("Cannot commit an incomplete root. This error is likely caused by a bug in React. Please file an issue.");
      return Oc(), ra = null, Zn = $, Jn;
    }
    function zb() {
      for (; mn !== null; )
        aR(mn);
    }
    function Ub(e, t) {
      var a = pt;
      pt |= Tr;
      var i = nR();
      if (ra !== e || Zn !== t) {
        if (zr) {
          var u = e.memoizedUpdaters;
          u.size > 0 && (Gp(e, Zn), u.clear()), Yv(e, t);
        }
        Du = Hd(), $p(), Xs(e, t);
      }
      iu(t);
      do
        try {
          Ab();
          break;
        } catch (s) {
          tR(e, s);
        }
      while (!0);
      return Wh(), rR(i), pt = a, mn !== null ? (Uv(), _u) : (Oc(), ra = null, Zn = $, Jn);
    }
    function Ab() {
      for (; mn !== null && !yd(); )
        aR(mn);
    }
    function aR(e) {
      var t = e.alternate;
      Lt(e);
      var a;
      (e.mode & Et) !== xe ? (Yg(e), a = PS(t, e, Fl), Rm(e, !0)) : a = PS(t, e, Fl), Qt(), e.memoizedProps = e.pendingProps, a === null ? iR(e) : mn = a, kS.current = null;
    }
    function iR(e) {
      var t = e;
      do {
        var a = t.alternate, i = t.return;
        if ((t.flags & ts) === we) {
          Lt(t);
          var u = void 0;
          if ((t.mode & Et) === xe ? u = D0(a, t, Fl) : (Yg(t), u = D0(a, t, Fl), Rm(t, !1)), Qt(), u !== null) {
            mn = u;
            return;
          }
        } else {
          var s = Nx(a, t);
          if (s !== null) {
            s.flags &= kv, mn = s;
            return;
          }
          if ((t.mode & Et) !== xe) {
            Rm(t, !1);
            for (var f = t.actualDuration, p = t.child; p !== null; )
              f += p.actualDuration, p = p.sibling;
            t.actualDuration = f;
          }
          if (i !== null)
            i.flags |= ts, i.subtreeFlags = we, i.deletions = null;
          else {
            Jn = OS, mn = null;
            return;
          }
        }
        var v = t.sibling;
        if (v !== null) {
          mn = v;
          return;
        }
        t = i, mn = t;
      } while (t !== null);
      Jn === _u && (Jn = Q0);
    }
    function Ks(e, t, a) {
      var i = Ra(), u = Rr.transition;
      try {
        Rr.transition = null, Tn(dr), Fb(e, t, a, i);
      } finally {
        Rr.transition = u, Tn(i);
      }
      return null;
    }
    function Fb(e, t, a, i) {
      do
        Ou();
      while (Do !== null);
      if (Gb(), (pt & (Tr | vi)) !== Kn)
        throw new Error("Should not already be working.");
      var u = e.finishedWork, s = e.finishedLanes;
      if (Td(s), u === null)
        return wd(), null;
      if (s === $ && S("root.finishedLanes should not be empty during a commit. This is a bug in React."), e.finishedWork = null, e.finishedLanes = $, u === e.current)
        throw new Error("Cannot commit the same tree as before. This error is likely caused by a bug in React. Please file an issue.");
      e.callbackNode = null, e.callbackPriority = yt;
      var f = Ie(u.lanes, u.childLanes);
      Ad(e, f), e === ra && (ra = null, mn = null, Zn = $), ((u.subtreeFlags & Ni) !== we || (u.flags & Ni) !== we) && (qs || (qs = !0, US = a, IS(Li, function() {
        return Ou(), null;
      })));
      var p = (u.subtreeFlags & (vl | hl | ml | Ni)) !== we, v = (u.flags & (vl | hl | ml | Ni)) !== we;
      if (p || v) {
        var y = Rr.transition;
        Rr.transition = null;
        var g = Ra();
        Tn(dr);
        var x = pt;
        pt |= vi, kS.current = null, Ax(e, u), XC(), Xx(e, u, s), qT(e.containerInfo), e.current = u, is(s), Kx(u, e, s), ls(), gd(), pt = x, Tn(g), Rr.transition = y;
      } else
        e.current = u, XC();
      var T = qs;
      if (qs ? (qs = !1, Do = e, Yp = s) : (Bf = 0, zm = null), f = e.pendingLanes, f === $ && (Vf = null), T || sR(e.current, !1), Ed(u.stateNode, i), zr && e.memoizedUpdaters.clear(), mb(), Da(e, Nn()), t !== null)
        for (var L = e.onRecoverableError, U = 0; U < t.length; U++) {
          var H = t[U], re = H.stack, De = H.digest;
          L(H.value, {
            componentStack: re,
            digest: De
          });
        }
      if (Lm) {
        Lm = !1;
        var me = MS;
        throw MS = null, me;
      }
      return Ar(Yp, Me) && e.tag !== go && Ou(), f = e.pendingLanes, Ar(f, Me) ? (Pw(), e === AS ? Ip++ : (Ip = 0, AS = e)) : Ip = 0, So(), wd(), null;
    }
    function Ou() {
      if (Do !== null) {
        var e = Wv(Yp), t = Cs(Ea, e), a = Rr.transition, i = Ra();
        try {
          return Rr.transition = null, Tn(t), jb();
        } finally {
          Tn(i), Rr.transition = a;
        }
      }
      return !1;
    }
    function Hb(e) {
      zS.push(e), qs || (qs = !0, IS(Li, function() {
        return Ou(), null;
      }));
    }
    function jb() {
      if (Do === null)
        return !1;
      var e = US;
      US = null;
      var t = Do, a = Yp;
      if (Do = null, Yp = $, (pt & (Tr | vi)) !== Kn)
        throw new Error("Cannot flush passive effects while already rendering.");
      FS = !0, Mm = !1, au(a);
      var i = pt;
      pt |= vi, ab(t.current), eb(t, t.current, a, e);
      {
        var u = zS;
        zS = [];
        for (var s = 0; s < u.length; s++) {
          var f = u[s];
          Vx(t, f);
        }
      }
      _d(), sR(t.current, !0), pt = i, So(), Mm ? t === zm ? Bf++ : (Bf = 0, zm = t) : Bf = 0, FS = !1, Mm = !1, Cd(t);
      {
        var p = t.current.stateNode;
        p.effectDuration = 0, p.passiveEffectDuration = 0;
      }
      return !0;
    }
    function lR(e) {
      return Vf !== null && Vf.has(e);
    }
    function Vb(e) {
      Vf === null ? Vf = /* @__PURE__ */ new Set([e]) : Vf.add(e);
    }
    function Bb(e) {
      Lm || (Lm = !0, MS = e);
    }
    var Pb = Bb;
    function uR(e, t, a) {
      var i = Qs(a, t), u = a0(e, i, Me), s = Co(e, u, Me), f = aa();
      s !== null && (io(s, Me, f), Da(s, f));
    }
    function Wt(e, t, a) {
      if (Mx(a), qp(!1), e.tag === ae) {
        uR(e, e, a);
        return;
      }
      var i = null;
      for (i = t; i !== null; ) {
        if (i.tag === ae) {
          uR(i, e, a);
          return;
        } else if (i.tag === fe) {
          var u = i.type, s = i.stateNode;
          if (typeof u.getDerivedStateFromError == "function" || typeof s.componentDidCatch == "function" && !lR(s)) {
            var f = Qs(a, e), p = oS(i, f, Me), v = Co(i, p, Me), y = aa();
            v !== null && (io(v, Me, y), Da(v, y));
            return;
          }
        }
        i = i.return;
      }
      S(`Internal React error: Attempted to capture a commit phase error inside a detached tree. This indicates a bug in React. Likely causes include deleting the same fiber more than once, committing an already-finished tree, or an inconsistent return pointer.

Error message:

%s`, a);
    }
    function $b(e, t, a) {
      var i = e.pingCache;
      i !== null && i.delete(t);
      var u = aa();
      Zc(e, a), Zb(e), ra === e && pu(Zn, a) && (Jn === jp || Jn === km && du(Zn) && Nn() - LS < W0 ? Xs(e, $) : Nm = Ie(Nm, a)), Da(e, u);
    }
    function oR(e, t) {
      t === yt && (t = Tb(e));
      var a = aa(), i = xa(e, t);
      i !== null && (io(i, t, a), Da(i, a));
    }
    function Yb(e) {
      var t = e.memoizedState, a = yt;
      t !== null && (a = t.retryLane), oR(e, a);
    }
    function Ib(e, t) {
      var a = yt, i;
      switch (e.tag) {
        case Re:
          i = e.stateNode;
          var u = e.memoizedState;
          u !== null && (a = u.retryLane);
          break;
        case Ht:
          i = e.stateNode;
          break;
        default:
          throw new Error("Pinged unknown suspense boundary type. This is probably a bug in React.");
      }
      i !== null && i.delete(t), oR(e, a);
    }
    function Qb(e) {
      return e < 120 ? 120 : e < 480 ? 480 : e < 1080 ? 1080 : e < 1920 ? 1920 : e < 3e3 ? 3e3 : e < 4320 ? 4320 : Sb(e / 1960) * 1960;
    }
    function Wb() {
      if (Ip > Cb)
        throw Ip = 0, AS = null, new Error("Maximum update depth exceeded. This can happen when a component repeatedly calls setState inside componentWillUpdate or componentDidUpdate. React limits the number of nested updates to prevent infinite loops.");
      Bf > Rb && (Bf = 0, zm = null, S("Maximum update depth exceeded. This can happen when a component calls setState inside useEffect, but useEffect either doesn't have a dependency array, or one of the dependencies changes on every render."));
    }
    function Gb() {
      Bi.flushLegacyContextWarning(), Bi.flushPendingUnsafeLifecycleWarnings();
    }
    function sR(e, t) {
      Lt(e), jm(e, pl, pb), t && jm(e, ei, vb), jm(e, pl, fb), t && jm(e, ei, db), Qt();
    }
    function jm(e, t, a) {
      for (var i = e, u = null; i !== null; ) {
        var s = i.subtreeFlags & t;
        i !== u && i.child !== null && s !== we ? i = i.child : ((i.flags & t) !== we && a(i), i.sibling !== null ? i = i.sibling : i = u = i.return);
      }
    }
    var Vm = null;
    function cR(e) {
      {
        if ((pt & Tr) !== Kn || !(e.mode & Xe))
          return;
        var t = e.tag;
        if (t !== Nt && t !== ae && t !== fe && t !== ye && t !== Ve && t !== $e && t !== ze)
          return;
        var a = He(e) || "ReactComponent";
        if (Vm !== null) {
          if (Vm.has(a))
            return;
          Vm.add(a);
        } else
          Vm = /* @__PURE__ */ new Set([a]);
        var i = Pn;
        try {
          Lt(e), S("Can't perform a React state update on a component that hasn't mounted yet. This indicates that you have a side-effect in your render function that asynchronously later calls tries to update the component. Move this work to useEffect instead.");
        } finally {
          i ? Lt(e) : Qt();
        }
      }
    }
    var PS;
    {
      var qb = null;
      PS = function(e, t, a) {
        var i = gR(qb, t);
        try {
          return T0(e, t, a);
        } catch (s) {
          if (uw() || s !== null && typeof s == "object" && typeof s.then == "function")
            throw s;
          if (Wh(), xC(), k0(e, t), gR(t, i), t.mode & Et && Yg(t), dl(null, T0, null, e, t, a), ki()) {
            var u = es();
            typeof u == "object" && u !== null && u._suppressLogging && typeof s == "object" && s !== null && !s._suppressLogging && (s._suppressLogging = !0);
          }
          throw s;
        }
      };
    }
    var fR = !1, $S;
    $S = /* @__PURE__ */ new Set();
    function Xb(e) {
      if (Wa && !jw())
        switch (e.tag) {
          case ye:
          case Ve:
          case ze: {
            var t = mn && He(mn) || "Unknown", a = t;
            if (!$S.has(a)) {
              $S.add(a);
              var i = He(e) || "Unknown";
              S("Cannot update a component (`%s`) while rendering a different component (`%s`). To locate the bad setState() call inside `%s`, follow the stack trace as described in https://reactjs.org/link/setstate-in-render", i, t, t);
            }
            break;
          }
          case fe: {
            fR || (S("Cannot update during an existing state transition (such as within `render`). Render methods should be a pure function of props and state."), fR = !0);
            break;
          }
        }
    }
    function Gp(e, t) {
      if (zr) {
        var a = e.memoizedUpdaters;
        a.forEach(function(i) {
          Ss(e, i, t);
        });
      }
    }
    var YS = {};
    function IS(e, t) {
      {
        var a = qi.current;
        return a !== null ? (a.push(t), YS) : md(e, t);
      }
    }
    function dR(e) {
      if (e !== YS)
        return Nv(e);
    }
    function pR() {
      return qi.current !== null;
    }
    function Kb(e) {
      {
        if (e.mode & Xe) {
          if (!Y0())
            return;
        } else if (!gb() || pt !== Kn || e.tag !== ye && e.tag !== Ve && e.tag !== ze)
          return;
        if (qi.current === null) {
          var t = Pn;
          try {
            Lt(e), S(`An update to %s inside a test was not wrapped in act(...).

When testing, code that causes React state updates should be wrapped into act(...):

act(() => {
  /* fire events that update state */
});
/* assert on the output */

This ensures that you're testing the behavior the user would see in the browser. Learn more at https://reactjs.org/link/wrap-tests-with-act`, He(e));
          } finally {
            t ? Lt(e) : Qt();
          }
        }
      }
    }
    function Zb(e) {
      e.tag !== go && Y0() && qi.current === null && S(`A suspended resource finished loading inside a test, but the event was not wrapped in act(...).

When testing, code that resolves suspended data should be wrapped into act(...):

act(() => {
  /* finish loading suspended data */
});
/* assert on the output */

This ensures that you're testing the behavior the user would see in the browser. Learn more at https://reactjs.org/link/wrap-tests-with-act`);
    }
    function qp(e) {
      X0 = e;
    }
    var hi = null, Pf = null, Jb = function(e) {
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
    function QS(e) {
      return $f(e);
    }
    function WS(e) {
      {
        if (hi === null)
          return e;
        var t = hi(e);
        if (t === void 0) {
          if (e != null && typeof e.render == "function") {
            var a = $f(e.render);
            if (e.render !== a) {
              var i = {
                $$typeof: Ci,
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
    function vR(e, t) {
      {
        if (hi === null)
          return !1;
        var a = e.elementType, i = t.type, u = !1, s = typeof i == "object" && i !== null ? i.$$typeof : null;
        switch (e.tag) {
          case fe: {
            typeof i == "function" && (u = !0);
            break;
          }
          case ye: {
            (typeof i == "function" || s === Un) && (u = !0);
            break;
          }
          case Ve: {
            (s === Ci || s === Un) && (u = !0);
            break;
          }
          case $e:
          case ze: {
            (s === Gr || s === Un) && (u = !0);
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
    function hR(e) {
      {
        if (hi === null || typeof WeakSet != "function")
          return;
        Pf === null && (Pf = /* @__PURE__ */ new WeakSet()), Pf.add(e);
      }
    }
    var e_ = function(e, t) {
      {
        if (hi === null)
          return;
        var a = t.staleFamilies, i = t.updatedFamilies;
        Ou(), ku(function() {
          GS(e.current, i, a);
        });
      }
    }, t_ = function(e, t) {
      {
        if (e.context !== Pa)
          return;
        Ou(), ku(function() {
          Xp(t, e, null, null);
        });
      }
    };
    function GS(e, t, a) {
      {
        var i = e.alternate, u = e.child, s = e.sibling, f = e.tag, p = e.type, v = null;
        switch (f) {
          case ye:
          case ze:
          case fe:
            v = p;
            break;
          case Ve:
            v = p.render;
            break;
        }
        if (hi === null)
          throw new Error("Expected resolveFamily to be set during hot reload.");
        var y = !1, g = !1;
        if (v !== null) {
          var x = hi(v);
          x !== void 0 && (a.has(x) ? g = !0 : t.has(x) && (f === fe ? g = !0 : y = !0));
        }
        if (Pf !== null && (Pf.has(e) || i !== null && Pf.has(i)) && (g = !0), g && (e._debugNeedsRemount = !0), g || y) {
          var T = xa(e, Me);
          T !== null && er(T, e, Me, Vt);
        }
        u !== null && !g && GS(u, t, a), s !== null && GS(s, t, a);
      }
    }
    var n_ = function(e, t) {
      {
        var a = /* @__PURE__ */ new Set(), i = new Set(t.map(function(u) {
          return u.current;
        }));
        return qS(e.current, i, a), a;
      }
    };
    function qS(e, t, a) {
      {
        var i = e.child, u = e.sibling, s = e.tag, f = e.type, p = null;
        switch (s) {
          case ye:
          case ze:
          case fe:
            p = f;
            break;
          case Ve:
            p = f.render;
            break;
        }
        var v = !1;
        p !== null && t.has(p) && (v = !0), v ? r_(e, a) : i !== null && qS(i, t, a), u !== null && qS(u, t, a);
      }
    }
    function r_(e, t) {
      {
        var a = a_(e, t);
        if (a)
          return;
        for (var i = e; ; ) {
          switch (i.tag) {
            case oe:
              t.add(i.stateNode);
              return;
            case Ce:
              t.add(i.stateNode.containerInfo);
              return;
            case ae:
              t.add(i.stateNode.containerInfo);
              return;
          }
          if (i.return === null)
            throw new Error("Expected to reach root first.");
          i = i.return;
        }
      }
    }
    function a_(e, t) {
      for (var a = e, i = !1; ; ) {
        if (a.tag === oe)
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
    var XS;
    {
      XS = !1;
      try {
        var mR = Object.preventExtensions({});
      } catch {
        XS = !0;
      }
    }
    function i_(e, t, a, i) {
      this.tag = e, this.key = a, this.elementType = null, this.type = null, this.stateNode = null, this.return = null, this.child = null, this.sibling = null, this.index = 0, this.ref = null, this.pendingProps = t, this.memoizedProps = null, this.updateQueue = null, this.memoizedState = null, this.dependencies = null, this.mode = i, this.flags = we, this.subtreeFlags = we, this.deletions = null, this.lanes = $, this.childLanes = $, this.alternate = null, this.actualDuration = Number.NaN, this.actualStartTime = Number.NaN, this.selfBaseDuration = Number.NaN, this.treeBaseDuration = Number.NaN, this.actualDuration = 0, this.actualStartTime = -1, this.selfBaseDuration = 0, this.treeBaseDuration = 0, this._debugSource = null, this._debugOwner = null, this._debugNeedsRemount = !1, this._debugHookTypes = null, !XS && typeof Object.preventExtensions == "function" && Object.preventExtensions(this);
    }
    var $a = function(e, t, a, i) {
      return new i_(e, t, a, i);
    };
    function KS(e) {
      var t = e.prototype;
      return !!(t && t.isReactComponent);
    }
    function l_(e) {
      return typeof e == "function" && !KS(e) && e.defaultProps === void 0;
    }
    function u_(e) {
      if (typeof e == "function")
        return KS(e) ? fe : ye;
      if (e != null) {
        var t = e.$$typeof;
        if (t === Ci)
          return Ve;
        if (t === Gr)
          return $e;
      }
      return Nt;
    }
    function Zs(e, t) {
      var a = e.alternate;
      a === null ? (a = $a(e.tag, t, e.key, e.mode), a.elementType = e.elementType, a.type = e.type, a.stateNode = e.stateNode, a._debugSource = e._debugSource, a._debugOwner = e._debugOwner, a._debugHookTypes = e._debugHookTypes, a.alternate = e, e.alternate = a) : (a.pendingProps = t, a.type = e.type, a.flags = we, a.subtreeFlags = we, a.deletions = null, a.actualDuration = 0, a.actualStartTime = -1), a.flags = e.flags & En, a.childLanes = e.childLanes, a.lanes = e.lanes, a.child = e.child, a.memoizedProps = e.memoizedProps, a.memoizedState = e.memoizedState, a.updateQueue = e.updateQueue;
      var i = e.dependencies;
      switch (a.dependencies = i === null ? null : {
        lanes: i.lanes,
        firstContext: i.firstContext
      }, a.sibling = e.sibling, a.index = e.index, a.ref = e.ref, a.selfBaseDuration = e.selfBaseDuration, a.treeBaseDuration = e.treeBaseDuration, a._debugNeedsRemount = e._debugNeedsRemount, a.tag) {
        case Nt:
        case ye:
        case ze:
          a.type = $f(e.type);
          break;
        case fe:
          a.type = QS(e.type);
          break;
        case Ve:
          a.type = WS(e.type);
          break;
      }
      return a;
    }
    function o_(e, t) {
      e.flags &= En | tn;
      var a = e.alternate;
      if (a === null)
        e.childLanes = $, e.lanes = t, e.child = null, e.subtreeFlags = we, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null, e.selfBaseDuration = 0, e.treeBaseDuration = 0;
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
    function s_(e, t, a) {
      var i;
      return e === Fh ? (i = Xe, t === !0 && (i |= Ut, i |= Ct)) : i = xe, zr && (i |= Et), $a(ae, null, null, i);
    }
    function ZS(e, t, a, i, u, s) {
      var f = Nt, p = e;
      if (typeof e == "function")
        KS(e) ? (f = fe, p = QS(p)) : p = $f(p);
      else if (typeof e == "string")
        f = oe;
      else
        e: switch (e) {
          case Ki:
            return No(a.children, u, s, t);
          case Ei:
            f = Ke, u |= Ut, (u & Xe) !== xe && (u |= Ct);
            break;
          case Zi:
            return c_(a, u, s, t);
          case Mu:
            return f_(a, u, s, t);
          case yn:
            return d_(a, u, s, t);
          case Ao:
            return yR(a, u, s, t);
          case tc:
          case ec:
          case nc:
          case rc:
          case Qf:
          default: {
            if (typeof e == "object" && e !== null)
              switch (e.$$typeof) {
                case Ji:
                  f = Bt;
                  break e;
                case el:
                  f = on;
                  break e;
                case Ci:
                  f = Ve, p = WS(p);
                  break e;
                case Gr:
                  f = $e;
                  break e;
                case Un:
                  f = Pt, p = null;
                  break e;
              }
            var v = "";
            {
              (e === void 0 || typeof e == "object" && e !== null && Object.keys(e).length === 0) && (v += " You likely forgot to export your component from the file it's defined in, or you might have mixed up default and named imports.");
              var y = i ? He(i) : null;
              y && (v += `

Check the render method of \`` + y + "`.");
            }
            throw new Error("Element type is invalid: expected a string (for built-in components) or a class/function (for composite components) " + ("but got: " + (e == null ? e : typeof e) + "." + v));
          }
        }
      var g = $a(f, a, t, u);
      return g.elementType = e, g.type = p, g.lanes = s, g._debugOwner = i, g;
    }
    function JS(e, t, a) {
      var i = null;
      i = e._owner;
      var u = e.type, s = e.key, f = e.props, p = ZS(u, s, f, i, t, a);
      return p._debugSource = e._source, p._debugOwner = e._owner, p;
    }
    function No(e, t, a, i) {
      var u = $a(at, e, i, t);
      return u.lanes = a, u;
    }
    function c_(e, t, a, i) {
      typeof e.id != "string" && S('Profiler must specify an "id" of type `string` as a prop. Received the type `%s` instead.', typeof e.id);
      var u = $a(Ge, e, i, t | Et);
      return u.elementType = Zi, u.lanes = a, u.stateNode = {
        effectDuration: 0,
        passiveEffectDuration: 0
      }, u;
    }
    function f_(e, t, a, i) {
      var u = $a(Re, e, i, t);
      return u.elementType = Mu, u.lanes = a, u;
    }
    function d_(e, t, a, i) {
      var u = $a(Ht, e, i, t);
      return u.elementType = yn, u.lanes = a, u;
    }
    function yR(e, t, a, i) {
      var u = $a(ke, e, i, t);
      u.elementType = Ao, u.lanes = a;
      var s = {
        isHidden: !1
      };
      return u.stateNode = s, u;
    }
    function eE(e, t, a) {
      var i = $a(je, e, null, t);
      return i.lanes = a, i;
    }
    function p_() {
      var e = $a(oe, null, null, xe);
      return e.elementType = "DELETED", e;
    }
    function v_(e) {
      var t = $a(_t, null, null, xe);
      return t.stateNode = e, t;
    }
    function tE(e, t, a) {
      var i = e.children !== null ? e.children : [], u = $a(Ce, i, e.key, t);
      return u.lanes = a, u.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        // Used by persistent updates
        implementation: e.implementation
      }, u;
    }
    function gR(e, t) {
      return e === null && (e = $a(Nt, null, null, xe)), e.tag = t.tag, e.key = t.key, e.elementType = t.elementType, e.type = t.type, e.stateNode = t.stateNode, e.return = t.return, e.child = t.child, e.sibling = t.sibling, e.index = t.index, e.ref = t.ref, e.pendingProps = t.pendingProps, e.memoizedProps = t.memoizedProps, e.updateQueue = t.updateQueue, e.memoizedState = t.memoizedState, e.dependencies = t.dependencies, e.mode = t.mode, e.flags = t.flags, e.subtreeFlags = t.subtreeFlags, e.deletions = t.deletions, e.lanes = t.lanes, e.childLanes = t.childLanes, e.alternate = t.alternate, e.actualDuration = t.actualDuration, e.actualStartTime = t.actualStartTime, e.selfBaseDuration = t.selfBaseDuration, e.treeBaseDuration = t.treeBaseDuration, e._debugSource = t._debugSource, e._debugOwner = t._debugOwner, e._debugNeedsRemount = t._debugNeedsRemount, e._debugHookTypes = t._debugHookTypes, e;
    }
    function h_(e, t, a, i, u) {
      this.tag = t, this.containerInfo = e, this.pendingChildren = null, this.current = null, this.pingCache = null, this.finishedWork = null, this.timeoutHandle = Ay, this.context = null, this.pendingContext = null, this.callbackNode = null, this.callbackPriority = yt, this.eventTimes = gs($), this.expirationTimes = gs(Vt), this.pendingLanes = $, this.suspendedLanes = $, this.pingedLanes = $, this.expiredLanes = $, this.mutableReadLanes = $, this.finishedLanes = $, this.entangledLanes = $, this.entanglements = gs($), this.identifierPrefix = i, this.onRecoverableError = u, this.mutableSourceEagerHydrationData = null, this.effectDuration = 0, this.passiveEffectDuration = 0;
      {
        this.memoizedUpdaters = /* @__PURE__ */ new Set();
        for (var s = this.pendingUpdatersLaneMap = [], f = 0; f < lu; f++)
          s.push(/* @__PURE__ */ new Set());
      }
      switch (t) {
        case Fh:
          this._debugRootType = a ? "hydrateRoot()" : "createRoot()";
          break;
        case go:
          this._debugRootType = a ? "hydrate()" : "render()";
          break;
      }
    }
    function SR(e, t, a, i, u, s, f, p, v, y) {
      var g = new h_(e, t, a, p, v), x = s_(t, s);
      g.current = x, x.stateNode = g;
      {
        var T = {
          element: i,
          isDehydrated: a,
          cache: null,
          // not enabled yet
          transitions: null,
          pendingSuspenseBoundaries: null
        };
        x.memoizedState = T;
      }
      return vg(x), g;
    }
    var nE = "18.3.1";
    function m_(e, t, a) {
      var i = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : null;
      return Na(i), {
        // This tag allow us to uniquely identify this as a React Portal
        $$typeof: _r,
        key: i == null ? null : "" + i,
        children: e,
        containerInfo: t,
        implementation: a
      };
    }
    var rE, aE;
    rE = !1, aE = {};
    function ER(e) {
      if (!e)
        return Pa;
      var t = Ju(e), a = Z1(t);
      if (t.tag === fe) {
        var i = t.type;
        if (Ol(i))
          return WE(t, i, a);
      }
      return a;
    }
    function y_(e, t) {
      {
        var a = Ju(e);
        if (a === void 0) {
          if (typeof e.render == "function")
            throw new Error("Unable to find node on an unmounted component.");
          var i = Object.keys(e).join(",");
          throw new Error("Argument appears to not be a ReactComponent. Keys: " + i);
        }
        var u = Lr(a);
        if (u === null)
          return null;
        if (u.mode & Ut) {
          var s = He(a) || "Component";
          if (!aE[s]) {
            aE[s] = !0;
            var f = Pn;
            try {
              Lt(u), a.mode & Ut ? S("%s is deprecated in StrictMode. %s was passed an instance of %s which is inside StrictMode. Instead, add a ref directly to the element you want to reference. Learn more about using refs safely here: https://reactjs.org/link/strict-mode-find-node", t, t, s) : S("%s is deprecated in StrictMode. %s was passed an instance of %s which renders StrictMode children. Instead, add a ref directly to the element you want to reference. Learn more about using refs safely here: https://reactjs.org/link/strict-mode-find-node", t, t, s);
            } finally {
              f ? Lt(f) : Qt();
            }
          }
        }
        return u.stateNode;
      }
    }
    function CR(e, t, a, i, u, s, f, p) {
      var v = !1, y = null;
      return SR(e, t, v, y, a, i, u, s, f);
    }
    function RR(e, t, a, i, u, s, f, p, v, y) {
      var g = !0, x = SR(a, i, g, e, u, s, f, p, v);
      x.context = ER(null);
      var T = x.current, L = aa(), U = ko(T), H = xu(L, U);
      return H.callback = t ?? null, Co(T, H, U), wb(x, U, L), x;
    }
    function Xp(e, t, a, i) {
      Sd(t, e);
      var u = t.current, s = aa(), f = ko(u);
      rn(f);
      var p = ER(a);
      t.context === null ? t.context = p : t.pendingContext = p, Wa && Pn !== null && !rE && (rE = !0, S(`Render methods should be a pure function of props and state; triggering nested component updates from render is not allowed. If necessary, trigger nested updates in componentDidUpdate.

Check the render method of %s.`, He(Pn) || "Unknown"));
      var v = xu(s, f);
      v.payload = {
        element: e
      }, i = i === void 0 ? null : i, i !== null && (typeof i != "function" && S("render(...): Expected the last optional `callback` argument to be a function. Instead received: %s.", i), v.callback = i);
      var y = Co(u, v, f);
      return y !== null && (er(y, u, f, s), Zh(y, u, f)), f;
    }
    function Bm(e) {
      var t = e.current;
      if (!t.child)
        return null;
      switch (t.child.tag) {
        case oe:
          return t.child.stateNode;
        default:
          return t.child.stateNode;
      }
    }
    function g_(e) {
      switch (e.tag) {
        case ae: {
          var t = e.stateNode;
          if (ef(t)) {
            var a = Fv(t);
            Db(t, a);
          }
          break;
        }
        case Re: {
          ku(function() {
            var u = xa(e, Me);
            if (u !== null) {
              var s = aa();
              er(u, e, Me, s);
            }
          });
          var i = Me;
          iE(e, i);
          break;
        }
      }
    }
    function TR(e, t) {
      var a = e.memoizedState;
      a !== null && a.dehydrated !== null && (a.retryLane = Pv(a.retryLane, t));
    }
    function iE(e, t) {
      TR(e, t);
      var a = e.alternate;
      a && TR(a, t);
    }
    function S_(e) {
      if (e.tag === Re) {
        var t = ds, a = xa(e, t);
        if (a !== null) {
          var i = aa();
          er(a, e, t, i);
        }
        iE(e, t);
      }
    }
    function E_(e) {
      if (e.tag === Re) {
        var t = ko(e), a = xa(e, t);
        if (a !== null) {
          var i = aa();
          er(a, e, t, i);
        }
        iE(e, t);
      }
    }
    function wR(e) {
      var t = Xt(e);
      return t === null ? null : t.stateNode;
    }
    var xR = function(e) {
      return null;
    };
    function C_(e) {
      return xR(e);
    }
    var bR = function(e) {
      return !1;
    };
    function R_(e) {
      return bR(e);
    }
    var _R = null, DR = null, kR = null, OR = null, NR = null, LR = null, MR = null, zR = null, UR = null;
    {
      var AR = function(e, t, a) {
        var i = t[a], u = qe(e) ? e.slice() : rt({}, e);
        return a + 1 === t.length ? (qe(u) ? u.splice(i, 1) : delete u[i], u) : (u[i] = AR(e[i], t, a + 1), u);
      }, FR = function(e, t) {
        return AR(e, t, 0);
      }, HR = function(e, t, a, i) {
        var u = t[i], s = qe(e) ? e.slice() : rt({}, e);
        if (i + 1 === t.length) {
          var f = a[i];
          s[f] = s[u], qe(s) ? s.splice(u, 1) : delete s[u];
        } else
          s[u] = HR(
            // $FlowFixMe number or string is fine here
            e[u],
            t,
            a,
            i + 1
          );
        return s;
      }, jR = function(e, t, a) {
        if (t.length !== a.length) {
          We("copyWithRename() expects paths of the same length");
          return;
        } else
          for (var i = 0; i < a.length - 1; i++)
            if (t[i] !== a[i]) {
              We("copyWithRename() expects paths to be the same except for the deepest key");
              return;
            }
        return HR(e, t, a, 0);
      }, VR = function(e, t, a, i) {
        if (a >= t.length)
          return i;
        var u = t[a], s = qe(e) ? e.slice() : rt({}, e);
        return s[u] = VR(e[u], t, a + 1, i), s;
      }, BR = function(e, t, a) {
        return VR(e, t, 0, a);
      }, lE = function(e, t) {
        for (var a = e.memoizedState; a !== null && t > 0; )
          a = a.next, t--;
        return a;
      };
      _R = function(e, t, a, i) {
        var u = lE(e, t);
        if (u !== null) {
          var s = BR(u.memoizedState, a, i);
          u.memoizedState = s, u.baseState = s, e.memoizedProps = rt({}, e.memoizedProps);
          var f = xa(e, Me);
          f !== null && er(f, e, Me, Vt);
        }
      }, DR = function(e, t, a) {
        var i = lE(e, t);
        if (i !== null) {
          var u = FR(i.memoizedState, a);
          i.memoizedState = u, i.baseState = u, e.memoizedProps = rt({}, e.memoizedProps);
          var s = xa(e, Me);
          s !== null && er(s, e, Me, Vt);
        }
      }, kR = function(e, t, a, i) {
        var u = lE(e, t);
        if (u !== null) {
          var s = jR(u.memoizedState, a, i);
          u.memoizedState = s, u.baseState = s, e.memoizedProps = rt({}, e.memoizedProps);
          var f = xa(e, Me);
          f !== null && er(f, e, Me, Vt);
        }
      }, OR = function(e, t, a) {
        e.pendingProps = BR(e.memoizedProps, t, a), e.alternate && (e.alternate.pendingProps = e.pendingProps);
        var i = xa(e, Me);
        i !== null && er(i, e, Me, Vt);
      }, NR = function(e, t) {
        e.pendingProps = FR(e.memoizedProps, t), e.alternate && (e.alternate.pendingProps = e.pendingProps);
        var a = xa(e, Me);
        a !== null && er(a, e, Me, Vt);
      }, LR = function(e, t, a) {
        e.pendingProps = jR(e.memoizedProps, t, a), e.alternate && (e.alternate.pendingProps = e.pendingProps);
        var i = xa(e, Me);
        i !== null && er(i, e, Me, Vt);
      }, MR = function(e) {
        var t = xa(e, Me);
        t !== null && er(t, e, Me, Vt);
      }, zR = function(e) {
        xR = e;
      }, UR = function(e) {
        bR = e;
      };
    }
    function T_(e) {
      var t = Lr(e);
      return t === null ? null : t.stateNode;
    }
    function w_(e) {
      return null;
    }
    function x_() {
      return Pn;
    }
    function b_(e) {
      var t = e.findFiberByHostInstance, a = _.ReactCurrentDispatcher;
      return no({
        bundleType: e.bundleType,
        version: e.version,
        rendererPackageName: e.rendererPackageName,
        rendererConfig: e.rendererConfig,
        overrideHookState: _R,
        overrideHookStateDeletePath: DR,
        overrideHookStateRenamePath: kR,
        overrideProps: OR,
        overridePropsDeletePath: NR,
        overridePropsRenamePath: LR,
        setErrorHandler: zR,
        setSuspenseHandler: UR,
        scheduleUpdate: MR,
        currentDispatcherRef: a,
        findHostInstanceByFiber: T_,
        findFiberByHostInstance: t || w_,
        // React Refresh
        findHostInstancesForRefresh: n_,
        scheduleRefresh: e_,
        scheduleRoot: t_,
        setRefreshHandler: Jb,
        // Enables DevTools to append owner stacks to error messages in DEV mode.
        getCurrentFiber: x_,
        // Enables DevTools to detect reconciler version rather than renderer version
        // which may not match for third party renderers.
        reconcilerVersion: nE
      });
    }
    var PR = typeof reportError == "function" ? (
      // In modern browsers, reportError will dispatch an error event,
      // emulating an uncaught JavaScript error.
      reportError
    ) : function(e) {
      console.error(e);
    };
    function uE(e) {
      this._internalRoot = e;
    }
    Pm.prototype.render = uE.prototype.render = function(e) {
      var t = this._internalRoot;
      if (t === null)
        throw new Error("Cannot update an unmounted root.");
      {
        typeof arguments[1] == "function" ? S("render(...): does not support the second callback argument. To execute a side effect after rendering, declare it in a component body with useEffect().") : $m(arguments[1]) ? S("You passed a container to the second argument of root.render(...). You don't need to pass it again since you already passed it to create the root.") : typeof arguments[1] < "u" && S("You passed a second argument to root.render(...) but it only accepts one argument.");
        var a = t.containerInfo;
        if (a.nodeType !== gn) {
          var i = wR(t.current);
          i && i.parentNode !== a && S("render(...): It looks like the React-rendered content of the root container was removed without using React. This is not supported and will cause errors. Instead, call root.unmount() to empty a root's container.");
        }
      }
      Xp(e, t, null, null);
    }, Pm.prototype.unmount = uE.prototype.unmount = function() {
      typeof arguments[0] == "function" && S("unmount(...): does not support a callback argument. To execute a side effect after rendering, declare it in a component body with useEffect().");
      var e = this._internalRoot;
      if (e !== null) {
        this._internalRoot = null;
        var t = e.containerInfo;
        eR() && S("Attempted to synchronously unmount a root while React was already rendering. React cannot finish unmounting the root until the current render has completed, which may lead to a race condition."), ku(function() {
          Xp(null, e, null, null);
        }), PE(t);
      }
    };
    function __(e, t) {
      if (!$m(e))
        throw new Error("createRoot(...): Target container is not a DOM element.");
      $R(e);
      var a = !1, i = !1, u = "", s = PR;
      t != null && (t.hydrate ? We("hydrate through createRoot is deprecated. Use ReactDOMClient.hydrateRoot(container, <App />) instead.") : typeof t == "object" && t !== null && t.$$typeof === ca && S(`You passed a JSX element to createRoot. You probably meant to call root.render instead. Example usage:

  let root = createRoot(domContainer);
  root.render(<App />);`), t.unstable_strictMode === !0 && (a = !0), t.identifierPrefix !== void 0 && (u = t.identifierPrefix), t.onRecoverableError !== void 0 && (s = t.onRecoverableError), t.transitionCallbacks !== void 0 && t.transitionCallbacks);
      var f = CR(e, Fh, null, a, i, u, s);
      Oh(f.current, e);
      var p = e.nodeType === gn ? e.parentNode : e;
      return np(p), new uE(f);
    }
    function Pm(e) {
      this._internalRoot = e;
    }
    function D_(e) {
      e && Zv(e);
    }
    Pm.prototype.unstable_scheduleHydration = D_;
    function k_(e, t, a) {
      if (!$m(e))
        throw new Error("hydrateRoot(...): Target container is not a DOM element.");
      $R(e), t === void 0 && S("Must provide initial children as second argument to hydrateRoot. Example usage: hydrateRoot(domContainer, <App />)");
      var i = a ?? null, u = a != null && a.hydratedSources || null, s = !1, f = !1, p = "", v = PR;
      a != null && (a.unstable_strictMode === !0 && (s = !0), a.identifierPrefix !== void 0 && (p = a.identifierPrefix), a.onRecoverableError !== void 0 && (v = a.onRecoverableError));
      var y = RR(t, null, e, Fh, i, s, f, p, v);
      if (Oh(y.current, e), np(e), u)
        for (var g = 0; g < u.length; g++) {
          var x = u[g];
          Mw(y, x);
        }
      return new Pm(y);
    }
    function $m(e) {
      return !!(e && (e.nodeType === kr || e.nodeType === Di || e.nodeType === ad));
    }
    function Kp(e) {
      return !!(e && (e.nodeType === kr || e.nodeType === Di || e.nodeType === ad || e.nodeType === gn && e.nodeValue === " react-mount-point-unstable "));
    }
    function $R(e) {
      e.nodeType === kr && e.tagName && e.tagName.toUpperCase() === "BODY" && S("createRoot(): Creating roots directly with document.body is discouraged, since its children are often manipulated by third-party scripts and browser extensions. This may lead to subtle reconciliation issues. Try using a container element created for your app."), pp(e) && (e._reactRootContainer ? S("You are calling ReactDOMClient.createRoot() on a container that was previously passed to ReactDOM.render(). This is not supported.") : S("You are calling ReactDOMClient.createRoot() on a container that has already been passed to createRoot() before. Instead, call root.render() on the existing root instead if you want to update it."));
    }
    var O_ = _.ReactCurrentOwner, YR;
    YR = function(e) {
      if (e._reactRootContainer && e.nodeType !== gn) {
        var t = wR(e._reactRootContainer.current);
        t && t.parentNode !== e && S("render(...): It looks like the React-rendered content of this container was removed without using React. This is not supported and will cause errors. Instead, call ReactDOM.unmountComponentAtNode to empty a container.");
      }
      var a = !!e._reactRootContainer, i = oE(e), u = !!(i && mo(i));
      u && !a && S("render(...): Replacing React-rendered children with a new root component. If you intended to update the children of this node, you should instead have the existing children update their state and render the new components instead of calling ReactDOM.render."), e.nodeType === kr && e.tagName && e.tagName.toUpperCase() === "BODY" && S("render(): Rendering components directly into document.body is discouraged, since its children are often manipulated by third-party scripts and browser extensions. This may lead to subtle reconciliation issues. Try rendering into a container element created for your app.");
    };
    function oE(e) {
      return e ? e.nodeType === Di ? e.documentElement : e.firstChild : null;
    }
    function IR() {
    }
    function N_(e, t, a, i, u) {
      if (u) {
        if (typeof i == "function") {
          var s = i;
          i = function() {
            var T = Bm(f);
            s.call(T);
          };
        }
        var f = RR(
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
          IR
        );
        e._reactRootContainer = f, Oh(f.current, e);
        var p = e.nodeType === gn ? e.parentNode : e;
        return np(p), ku(), f;
      } else {
        for (var v; v = e.lastChild; )
          e.removeChild(v);
        if (typeof i == "function") {
          var y = i;
          i = function() {
            var T = Bm(g);
            y.call(T);
          };
        }
        var g = CR(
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
          IR
        );
        e._reactRootContainer = g, Oh(g.current, e);
        var x = e.nodeType === gn ? e.parentNode : e;
        return np(x), ku(function() {
          Xp(t, g, a, i);
        }), g;
      }
    }
    function L_(e, t) {
      e !== null && typeof e != "function" && S("%s(...): Expected the last optional `callback` argument to be a function. Instead received: %s.", t, e);
    }
    function Ym(e, t, a, i, u) {
      YR(a), L_(u === void 0 ? null : u, "render");
      var s = a._reactRootContainer, f;
      if (!s)
        f = N_(a, t, e, u, i);
      else {
        if (f = s, typeof u == "function") {
          var p = u;
          u = function() {
            var v = Bm(f);
            p.call(v);
          };
        }
        Xp(t, f, e, u);
      }
      return Bm(f);
    }
    var QR = !1;
    function M_(e) {
      {
        QR || (QR = !0, S("findDOMNode is deprecated and will be removed in the next major release. Instead, add a ref directly to the element you want to reference. Learn more about using refs safely here: https://reactjs.org/link/strict-mode-find-node"));
        var t = O_.current;
        if (t !== null && t.stateNode !== null) {
          var a = t.stateNode._warnedAboutRefsInRender;
          a || S("%s is accessing findDOMNode inside its render(). render() should be a pure function of props and state. It should never access something that requires stale data from the previous render, such as refs. Move this logic to componentDidMount and componentDidUpdate instead.", ht(t.type) || "A component"), t.stateNode._warnedAboutRefsInRender = !0;
        }
      }
      return e == null ? null : e.nodeType === kr ? e : y_(e, "findDOMNode");
    }
    function z_(e, t, a) {
      if (S("ReactDOM.hydrate is no longer supported in React 18. Use hydrateRoot instead. Until you switch to the new API, your app will behave as if it's running React 17. Learn more: https://reactjs.org/link/switch-to-createroot"), !Kp(t))
        throw new Error("Target container is not a DOM element.");
      {
        var i = pp(t) && t._reactRootContainer === void 0;
        i && S("You are calling ReactDOM.hydrate() on a container that was previously passed to ReactDOMClient.createRoot(). This is not supported. Did you mean to call hydrateRoot(container, element)?");
      }
      return Ym(null, e, t, !0, a);
    }
    function U_(e, t, a) {
      if (S("ReactDOM.render is no longer supported in React 18. Use createRoot instead. Until you switch to the new API, your app will behave as if it's running React 17. Learn more: https://reactjs.org/link/switch-to-createroot"), !Kp(t))
        throw new Error("Target container is not a DOM element.");
      {
        var i = pp(t) && t._reactRootContainer === void 0;
        i && S("You are calling ReactDOM.render() on a container that was previously passed to ReactDOMClient.createRoot(). This is not supported. Did you mean to call root.render(element)?");
      }
      return Ym(null, e, t, !1, a);
    }
    function A_(e, t, a, i) {
      if (S("ReactDOM.unstable_renderSubtreeIntoContainer() is no longer supported in React 18. Consider using a portal instead. Until you switch to the createRoot API, your app will behave as if it's running React 17. Learn more: https://reactjs.org/link/switch-to-createroot"), !Kp(a))
        throw new Error("Target container is not a DOM element.");
      if (e == null || !iy(e))
        throw new Error("parentComponent must be a valid React Component");
      return Ym(e, t, a, !1, i);
    }
    var WR = !1;
    function F_(e) {
      if (WR || (WR = !0, S("unmountComponentAtNode is deprecated and will be removed in the next major release. Switch to the createRoot API. Learn more: https://reactjs.org/link/switch-to-createroot")), !Kp(e))
        throw new Error("unmountComponentAtNode(...): Target container is not a DOM element.");
      {
        var t = pp(e) && e._reactRootContainer === void 0;
        t && S("You are calling ReactDOM.unmountComponentAtNode() on a container that was previously passed to ReactDOMClient.createRoot(). This is not supported. Did you mean to call root.unmount()?");
      }
      if (e._reactRootContainer) {
        {
          var a = oE(e), i = a && !mo(a);
          i && S("unmountComponentAtNode(): The node you're attempting to unmount was rendered by another copy of React.");
        }
        return ku(function() {
          Ym(null, null, e, !1, function() {
            e._reactRootContainer = null, PE(e);
          });
        }), !0;
      } else {
        {
          var u = oE(e), s = !!(u && mo(u)), f = e.nodeType === kr && Kp(e.parentNode) && !!e.parentNode._reactRootContainer;
          s && S("unmountComponentAtNode(): The node you're attempting to unmount was rendered by React and is not a top-level container. %s", f ? "You may have accidentally passed in a React root node instead of its container." : "Instead, have the parent component update its state and rerender in order to remove this component.");
        }
        return !1;
      }
    }
    ir(g_), lo(S_), Gv(E_), Ts(Ra), jd(Iv), (typeof Map != "function" || // $FlowIssue Flow incorrectly thinks Map has no prototype
    Map.prototype == null || typeof Map.prototype.forEach != "function" || typeof Set != "function" || // $FlowIssue Flow incorrectly thinks Set has no prototype
    Set.prototype == null || typeof Set.prototype.clear != "function" || typeof Set.prototype.forEach != "function") && S("React depends on Map and Set built-in types. Make sure that you load a polyfill in older browsers. https://reactjs.org/link/react-polyfills"), yc(jT), ay(jS, kb, ku);
    function H_(e, t) {
      var a = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : null;
      if (!$m(t))
        throw new Error("Target container is not a DOM element.");
      return m_(e, t, null, a);
    }
    function j_(e, t, a, i) {
      return A_(e, t, a, i);
    }
    var sE = {
      usingClientEntryPoint: !1,
      // Keep in sync with ReactTestUtils.js.
      // This is an array for better minification.
      Events: [mo, Ef, Nh, qu, gc, jS]
    };
    function V_(e, t) {
      return sE.usingClientEntryPoint || S('You are importing createRoot from "react-dom" which is not supported. You should instead import it from "react-dom/client".'), __(e, t);
    }
    function B_(e, t, a) {
      return sE.usingClientEntryPoint || S('You are importing hydrateRoot from "react-dom" which is not supported. You should instead import it from "react-dom/client".'), k_(e, t, a);
    }
    function P_(e) {
      return eR() && S("flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task."), ku(e);
    }
    var $_ = b_({
      findFiberByHostInstance: Fs,
      bundleType: 1,
      version: nE,
      rendererPackageName: "react-dom"
    });
    if (!$_ && zn && window.top === window.self && (navigator.userAgent.indexOf("Chrome") > -1 && navigator.userAgent.indexOf("Edge") === -1 || navigator.userAgent.indexOf("Firefox") > -1)) {
      var GR = window.location.protocol;
      /^(https?|file):$/.test(GR) && console.info("%cDownload the React DevTools for a better development experience: https://reactjs.org/link/react-devtools" + (GR === "file:" ? `
You might need to use a local HTTP server (instead of file://): https://reactjs.org/link/react-devtools-faq` : ""), "font-weight:bold");
    }
    Oa.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = sE, Oa.createPortal = H_, Oa.createRoot = V_, Oa.findDOMNode = M_, Oa.flushSync = P_, Oa.hydrate = z_, Oa.hydrateRoot = B_, Oa.render = U_, Oa.unmountComponentAtNode = F_, Oa.unstable_batchedUpdates = jS, Oa.unstable_renderSubtreeIntoContainer = j_, Oa.version = nE, typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(new Error());
  }()), Oa;
}
function iT() {
  if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) {
    if (process.env.NODE_ENV !== "production")
      throw new Error("^_^");
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(iT);
    } catch (A) {
      console.error(A);
    }
  }
}
process.env.NODE_ENV === "production" ? (iT(), pE.exports = K_()) : pE.exports = Z_();
var J_ = pE.exports, vE, Qm = J_;
if (process.env.NODE_ENV === "production")
  vE = Qm.createRoot, Qm.hydrateRoot;
else {
  var nT = Qm.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
  vE = function(A, P) {
    nT.usingClientEntryPoint = !0;
    try {
      return Qm.createRoot(A, P);
    } finally {
      nT.usingClientEntryPoint = !1;
    }
  };
}
const Lu = document.getElementById("research-library-react-root"), If = document.getElementById("research-library-legacy");
Lu && (document.documentElement.dataset.researchLibrary = "react-booting", Lu.style.display = "", If && (If.hidden = !0));
function Wm(A, P = 500) {
  const [_, ct] = ua.useState(A);
  return ua.useEffect(() => {
    const Qe = window.setTimeout(() => ct(A), P);
    return () => window.clearTimeout(Qe);
  }, [A, P]), _;
}
function rT(A) {
  if (!A) return "";
  const P = new Date(String(A).replace(" ", "T"));
  return Number.isNaN(P.getTime()) ? A : P.toLocaleDateString(void 0, { year: "numeric", month: "short", day: "numeric" });
}
function eD(A, P = 1) {
  const _ = new URLSearchParams(), ct = { ...A, page: P };
  return Object.entries(ct).forEach(([Qe, We]) => {
    We !== "" && We !== null && We !== void 0 && !(Qe === "sort" && We === "newest") && !(Qe === "page" && Number(We) === 1) && _.set(Qe, String(We));
  }), _;
}
function tD({ active: A }) {
  return /* @__PURE__ */ X.createElement("div", { className: `rv-library-loadingbar ${A ? "active" : ""}`, "aria-hidden": "true" }, /* @__PURE__ */ X.createElement("span", null));
}
function nD({ corrections: A }) {
  const P = A == null ? void 0 : A.search, _ = A == null ? void 0 : A.author;
  return !(P != null && P.changed) && !(_ != null && _.changed) ? null : /* @__PURE__ */ X.createElement("div", { className: "rv-library-correction", role: "status" }, /* @__PURE__ */ X.createElement("span", { className: "font-semibold" }, "✨ Typo-tolerant search:"), " ", (P == null ? void 0 : P.changed) && /* @__PURE__ */ X.createElement(X.Fragment, null, "interpreted ", /* @__PURE__ */ X.createElement("strong", null, P.original), " as ", /* @__PURE__ */ X.createElement("strong", null, P.corrected), ". "), (_ == null ? void 0 : _.changed) && /* @__PURE__ */ X.createElement(X.Fragment, null, "Author interpreted ", /* @__PURE__ */ X.createElement("strong", null, _.original), " as ", /* @__PURE__ */ X.createElement("strong", null, _.corrected), "."));
}
function rD({ item: A }) {
  const P = A.doi ? `${A.doi.slice(0, 15)}${A.doi.length > 15 ? "…" : ""}` : "Research Vault", _ = A.abstract || "", ct = _.length > 150 ? `${_.slice(0, 150)}…` : _;
  return /* @__PURE__ */ X.createElement("article", { className: "modal-research-item rv-library-card" }, /* @__PURE__ */ X.createElement("div", { className: "flex flex-col md:flex-row gap-4" }, /* @__PURE__ */ X.createElement("div", { className: "flex-1 min-w-0" }, /* @__PURE__ */ X.createElement("span", { className: "badge", style: { background: "rgba(34, 197, 94, 0.15)", color: "#22c55e", borderColor: "rgba(34, 197, 94, 0.3)" } }, "🔑 ", P), /* @__PURE__ */ X.createElement("h4", null, A.title), /* @__PURE__ */ X.createElement("div", { className: "flex flex-wrap gap-2 mb-2" }, A.strand && /* @__PURE__ */ X.createElement("span", { className: "badge badge-purple" }, "🎓 ", A.strand), A.uploaded_at && /* @__PURE__ */ X.createElement("span", { className: "badge badge-yellow" }, "📅 Uploaded: ", rT(A.uploaded_at)), A.year && /* @__PURE__ */ X.createElement("span", { className: "badge", style: { background: "rgba(59, 130, 246, 0.15)", color: "#3b82f6", borderColor: "rgba(59, 130, 246, 0.3)" } }, "📅 Year: ", A.year), A.date_published && /* @__PURE__ */ X.createElement("span", { className: "badge", style: { background: "rgba(16, 185, 129, 0.15)", color: "#10b981", borderColor: "rgba(16, 185, 129, 0.3)" } }, "🗓️ Published: ", rT(A.date_published))), A.uploader && /* @__PURE__ */ X.createElement("p", null, /* @__PURE__ */ X.createElement("span", { style: { color: "var(--primary-color)" } }, "👤"), " ", A.uploader), A.authors && /* @__PURE__ */ X.createElement("p", null, /* @__PURE__ */ X.createElement("span", { style: { color: "var(--primary-color)" } }, "✍️"), " ", A.authors), ct && /* @__PURE__ */ X.createElement("p", { className: "mt-2 line-clamp-2" }, ct)), /* @__PURE__ */ X.createElement("div", { className: "flex md:flex-col gap-2 shrink-0" }, /* @__PURE__ */ X.createElement("a", { href: `research.php?doi=${encodeURIComponent(A.doi)}`, className: "btn-action px-4 py-2 rounded-lg font-medium text-sm flex items-center justify-center gap-2 no-underline" }, "👁️ View"), A.can_admin_download && /* @__PURE__ */ X.createElement("a", { href: `download_pdf.php?doi=${encodeURIComponent(A.doi)}`, className: "btn-action px-4 py-2 rounded-lg font-medium text-sm flex items-center justify-center gap-2 no-underline" }, "📥 Admin Download"))));
}
function aD({ page: A, totalPages: P, onPage: _ }) {
  if (P <= 1) return null;
  const ct = 5;
  let Qe = Math.max(1, A - Math.floor(ct / 2)), We = Math.min(P, Qe + ct - 1);
  We - Qe + 1 < ct && (Qe = Math.max(1, We - ct + 1));
  const S = [];
  for (let gt = Qe; gt <= We; gt += 1) S.push(gt);
  return /* @__PURE__ */ X.createElement("nav", { className: "pagination mt-8", "aria-label": "Research pages" }, A > 1 && /* @__PURE__ */ X.createElement(X.Fragment, null, /* @__PURE__ */ X.createElement("button", { type: "button", className: "page-btn", onClick: () => _(1) }, "« First"), /* @__PURE__ */ X.createElement("button", { type: "button", className: "page-btn", onClick: () => _(A - 1) }, "‹ Prev")), S.map((gt) => /* @__PURE__ */ X.createElement("button", { type: "button", key: gt, className: `page-btn ${gt === A ? "active" : ""}`, "aria-current": gt === A ? "page" : void 0, onClick: () => _(gt) }, gt)), A < P && /* @__PURE__ */ X.createElement(X.Fragment, null, /* @__PURE__ */ X.createElement("button", { type: "button", className: "page-btn", onClick: () => _(A + 1) }, "Next ›"), /* @__PURE__ */ X.createElement("button", { type: "button", className: "page-btn", onClick: () => _(P) }, "Last »")));
}
function iD({ config: A }) {
  var Pt;
  const P = A.initialFilters || {}, [_, ct] = ua.useState({
    search: P.search || "",
    strand: P.strand || "",
    author: P.author || "",
    year_from: P.year_from || "",
    year_to: P.year_to || "",
    sort: P.sort || "newest"
  }), [Qe, We] = ua.useState(Number(P.page || 1)), [S, gt] = ua.useState(null), [ye, fe] = ua.useState(!0), [Nt, ae] = ua.useState(""), [Ce, oe] = ua.useState(!!(_.author || _.year_from || _.year_to)), je = ua.useRef(0), at = Wm(_.search, 500), Ke = Wm(_.author, 450), on = Wm(_.year_from, 300), Bt = Wm(_.year_to, 300), Ve = ua.useMemo(() => ({
    ..._,
    search: at,
    author: Ke,
    year_from: on,
    year_to: Bt
  }), [_, at, Ke, on, Bt]);
  ua.useEffect(() => {
    We(1);
  }, [at, Ke, on, Bt, _.strand, _.sort]), ua.useEffect(() => {
    const be = new AbortController(), _t = ++je.current, Ht = eD(Ve, Qe);
    return fe(!0), ae(""), fetch(`${A.apiUrl}?${Ht.toString()}`, { credentials: "same-origin", signal: be.signal, headers: { Accept: "application/json" } }).then(async (Ze) => {
      const ke = await Ze.json().catch(() => null);
      if (!Ze.ok || !(ke != null && ke.success)) throw new Error((ke == null ? void 0 : ke.message) || "Could not load research papers.");
      return ke;
    }).then((Ze) => {
      _t === je.current && (gt(Ze), fe(!1), If && (If.hidden = !0), Lu && (Lu.style.display = ""), document.documentElement.dataset.researchLibrary = "react", console.info("[Research Vault] React research library v3 mounted — no navigation on typing."));
    }).catch((Ze) => {
      Ze.name !== "AbortError" && _t === je.current && (fe(!1), ae(Ze.message || "Could not load research papers."), S || (If && (If.hidden = !1), Lu && (Lu.style.display = "none"), document.documentElement.dataset.researchLibrary = "failed", console.warn("[Research Vault] React research library failed; classic PHP library remains active. Typing will not auto-submit.", Ze)));
    }), () => be.abort();
  }, [A.apiUrl, Ve, Qe]);
  function Ge(be, _t) {
    ct((Ht) => ({ ...Ht, [be]: _t }));
  }
  function Re() {
    ct({ search: "", strand: "", author: "", year_from: "", year_to: "", sort: "newest" }), We(1);
  }
  const $e = (S == null ? void 0 : S.pagination) || { page: Qe, total_pages: 1, total: 0, from: 0, to: 0 }, ze = (S == null ? void 0 : S.strands) || A.initialStrands || [];
  return /* @__PURE__ */ X.createElement("section", { className: "rv-react-library", "aria-busy": ye ? "true" : "false" }, /* @__PURE__ */ X.createElement(tD, { active: ye }), /* @__PURE__ */ X.createElement("div", { className: "modal-filter-section mb-6" }, /* @__PURE__ */ X.createElement("form", { className: "space-y-4", onSubmit: (be) => be.preventDefault() }, /* @__PURE__ */ X.createElement("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3" }, /* @__PURE__ */ X.createElement("div", { className: "lg:col-span-2" }, /* @__PURE__ */ X.createElement("label", { htmlFor: "rvReactSearch", className: "block text-sm font-medium mb-1" }, "Keywords or ResearchVault ID"), /* @__PURE__ */ X.createElement("input", { id: "rvReactSearch", className: "form-input w-full", value: _.search, onChange: (be) => Ge("search", be.target.value), placeholder: "🔍 Title, abstract, author, uploader, ID...", autoComplete: "off" }), /* @__PURE__ */ X.createElement("span", { className: "rv-live-hint" }, ye ? "Searching…" : "Results update while you type")), /* @__PURE__ */ X.createElement("div", null, /* @__PURE__ */ X.createElement("label", { htmlFor: "rvReactStrand", className: "block text-sm font-medium mb-1" }, "Strand"), /* @__PURE__ */ X.createElement("select", { id: "rvReactStrand", className: "form-input w-full", value: _.strand, onChange: (be) => Ge("strand", be.target.value) }, /* @__PURE__ */ X.createElement("option", { value: "" }, "🎓 All Strands"), ze.map((be) => /* @__PURE__ */ X.createElement("option", { key: be, value: be }, be)))), /* @__PURE__ */ X.createElement("div", null, /* @__PURE__ */ X.createElement("label", { htmlFor: "rvReactSort", className: "block text-sm font-medium mb-1" }, "Sort by"), /* @__PURE__ */ X.createElement("select", { id: "rvReactSort", className: "form-input w-full", value: _.sort, onChange: (be) => Ge("sort", be.target.value) }, /* @__PURE__ */ X.createElement("option", { value: "newest" }, "Newest uploads"), /* @__PURE__ */ X.createElement("option", { value: "oldest" }, "Oldest uploads"), /* @__PURE__ */ X.createElement("option", { value: "title_az" }, "Title A–Z"), /* @__PURE__ */ X.createElement("option", { value: "title_za" }, "Title Z–A"), /* @__PURE__ */ X.createElement("option", { value: "most_downloaded" }, "Most downloaded"), /* @__PURE__ */ X.createElement("option", { value: "highest_rated" }, "Highest rated")))), /* @__PURE__ */ X.createElement("div", { className: "rounded-xl border p-4", style: { borderColor: "var(--border-color)" } }, /* @__PURE__ */ X.createElement("button", { type: "button", className: "rv-advanced-toggle", "aria-expanded": Ce, onClick: () => oe((be) => !be) }, "⚙️ Advanced Filters ", /* @__PURE__ */ X.createElement("span", null, Ce ? "▴" : "▾")), Ce && /* @__PURE__ */ X.createElement("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-3 mt-4" }, /* @__PURE__ */ X.createElement("div", null, /* @__PURE__ */ X.createElement("label", { htmlFor: "rvReactAuthor", className: "block text-sm font-medium mb-1" }, "Research author"), /* @__PURE__ */ X.createElement("input", { id: "rvReactAuthor", className: "form-input w-full", value: _.author, onChange: (be) => Ge("author", be.target.value), placeholder: "e.g. Juan Dela Cruz" })), /* @__PURE__ */ X.createElement("div", null, /* @__PURE__ */ X.createElement("label", { htmlFor: "rvReactYearFrom", className: "block text-sm font-medium mb-1" }, "Year from"), /* @__PURE__ */ X.createElement("input", { id: "rvReactYearFrom", type: "number", min: "1900", max: A.maxYear, className: "form-input w-full", value: _.year_from, onChange: (be) => Ge("year_from", be.target.value), placeholder: "2022" })), /* @__PURE__ */ X.createElement("div", null, /* @__PURE__ */ X.createElement("label", { htmlFor: "rvReactYearTo", className: "block text-sm font-medium mb-1" }, "Year to"), /* @__PURE__ */ X.createElement("input", { id: "rvReactYearTo", type: "number", min: "1900", max: A.maxYear, className: "form-input w-full", value: _.year_to, onChange: (be) => Ge("year_to", be.target.value), placeholder: "2026" })))), /* @__PURE__ */ X.createElement("div", { className: "flex flex-wrap gap-3 items-center" }, /* @__PURE__ */ X.createElement("button", { type: "button", onClick: Re, className: "btn-action px-6 py-3 rounded-lg font-medium flex items-center justify-center gap-2" }, "🔄 Clear Filters"), /* @__PURE__ */ X.createElement("a", { href: `${A.semanticUrl}${_.search ? `?q=${encodeURIComponent(_.search)}` : ""}`, className: "btn-action px-6 py-3 rounded-lg font-medium flex items-center justify-center gap-2 no-underline", style: { background: "linear-gradient(135deg, #7C3AED, #4F46E5)", color: "white" } }, "🧠 Search by Meaning"), /* @__PURE__ */ X.createElement("span", { className: "rv-live-status", role: "status", "aria-live": "polite" }, ye ? "Updating library…" : `${$e.total} paper${$e.total === 1 ? "" : "s"} found`)))), Nt && /* @__PURE__ */ X.createElement("div", { className: "rv-library-error" }, "⚠️ ", Nt), /* @__PURE__ */ X.createElement(nD, { corrections: S == null ? void 0 : S.corrections }), /* @__PURE__ */ X.createElement("div", { className: "modal-research-list space-y-4 rv-library-results" }, (Pt = S == null ? void 0 : S.items) != null && Pt.length ? S.items.map((be) => /* @__PURE__ */ X.createElement(rD, { key: be.id, item: be })) : !ye && /* @__PURE__ */ X.createElement("div", { className: "text-center py-8", style: { color: "var(--text-secondary)" } }, /* @__PURE__ */ X.createElement("div", { className: "text-5xl mb-4" }, "📭"), /* @__PURE__ */ X.createElement("p", null, "No research papers found"), /* @__PURE__ */ X.createElement("p", { className: "mt-2" }, "Try adjusting your search filters"))), /* @__PURE__ */ X.createElement(aD, { page: Number($e.page || 1), totalPages: Number($e.total_pages || 1), onPage: We }), /* @__PURE__ */ X.createElement("div", { className: "text-center mt-6 text-sm", style: { color: "var(--text-secondary)" } }, "Showing ", $e.from || 0, " to ", $e.to || 0, " of ", $e.total || 0, " research papers"));
}
if (Lu) {
  let A = {};
  try {
    A = JSON.parse(Lu.dataset.config || "{}");
  } catch (P) {
    console.error("[Research Vault] Could not parse research library configuration.", P);
  }
  vE(Lu).render(/* @__PURE__ */ X.createElement(iD, { config: A }));
}
