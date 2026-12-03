var ChartEngine = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/engine.ts
  var engine_exports = {};
  __export(engine_exports, {
    AreaSeries: () => Ue,
    BarSeries: () => Ye,
    BaselineSeries: () => Fe,
    CandlestickSeries: () => Ge,
    ColorType: () => $i,
    CrosshairMode: () => K,
    HistogramSeries: () => Qe,
    LastPriceAnimationMode: () => Hi,
    LineSeries: () => Ce,
    LineStyle: () => h,
    LineToolsCorePlugin: () => LineToolsCorePlugin,
    LineType: () => r,
    MismatchDirection: () => It,
    PriceLineSource: () => Ui,
    PriceScaleMode: () => bi,
    TickMarkType: () => ji,
    TrackingModeExitMode: () => Wi,
    createChart: () => ae,
    createChartEx: () => he,
    createImageWatermark: () => mr,
    createLineToolsPlugin: () => createLineToolsPlugin,
    createOptionsChart: () => Be,
    createSeriesMarkers: () => Lr,
    createTextWatermark: () => _r,
    createUpDownMarkers: () => jr,
    createYieldCurveChart: () => De,
    customSeriesDefaultOptions: () => qr,
    defaultHorzScaleBehavior: () => le,
    drawingToolCount: () => drawingToolCount,
    isBusinessDay: () => Ki,
    isUTCTimestamp: () => Zi,
    registerAllTools: () => registerAllTools,
    registerLinesPlugin: () => registerLinesPlugin,
    version: () => Yr
  });

  // node_modules/fancy-canvas/size.mjs
  function size(_a) {
    var width = _a.width, height = _a.height;
    if (width < 0) {
      throw new Error("Negative width is not allowed for Size");
    }
    if (height < 0) {
      throw new Error("Negative height is not allowed for Size");
    }
    return {
      width,
      height
    };
  }
  function equalSizes(first, second) {
    return first.width === second.width && first.height === second.height;
  }

  // node_modules/fancy-canvas/device-pixel-ratio.mjs
  var Observable = (
    /** @class */
    function() {
      function Observable2(win) {
        var _this = this;
        this._resolutionListener = function() {
          return _this._onResolutionChanged();
        };
        this._resolutionMediaQueryList = null;
        this._observers = [];
        this._window = win;
        this._installResolutionListener();
      }
      Observable2.prototype.dispose = function() {
        this._uninstallResolutionListener();
        this._window = null;
      };
      Object.defineProperty(Observable2.prototype, "value", {
        get: function() {
          return this._window.devicePixelRatio;
        },
        enumerable: false,
        configurable: true
      });
      Observable2.prototype.subscribe = function(next) {
        var _this = this;
        var observer = { next };
        this._observers.push(observer);
        return {
          unsubscribe: function() {
            _this._observers = _this._observers.filter(function(o2) {
              return o2 !== observer;
            });
          }
        };
      };
      Observable2.prototype._installResolutionListener = function() {
        if (this._resolutionMediaQueryList !== null) {
          throw new Error("Resolution listener is already installed");
        }
        var dppx = this._window.devicePixelRatio;
        this._resolutionMediaQueryList = this._window.matchMedia("all and (resolution: ".concat(dppx, "dppx)"));
        this._resolutionMediaQueryList.addListener(this._resolutionListener);
      };
      Observable2.prototype._uninstallResolutionListener = function() {
        if (this._resolutionMediaQueryList !== null) {
          this._resolutionMediaQueryList.removeListener(this._resolutionListener);
          this._resolutionMediaQueryList = null;
        }
      };
      Observable2.prototype._reinstallResolutionListener = function() {
        this._uninstallResolutionListener();
        this._installResolutionListener();
      };
      Observable2.prototype._onResolutionChanged = function() {
        var _this = this;
        this._observers.forEach(function(observer) {
          return observer.next(_this._window.devicePixelRatio);
        });
        this._reinstallResolutionListener();
      };
      return Observable2;
    }()
  );
  function createObservable(win) {
    return new Observable(win);
  }

  // node_modules/fancy-canvas/canvas-element-bitmap-size.mjs
  var DevicePixelContentBoxBinding = (
    /** @class */
    function() {
      function DevicePixelContentBoxBinding2(canvasElement, transformBitmapSize, options) {
        var _a;
        this._canvasElement = null;
        this._bitmapSizeChangedListeners = [];
        this._suggestedBitmapSize = null;
        this._suggestedBitmapSizeChangedListeners = [];
        this._devicePixelRatioObservable = null;
        this._canvasElementResizeObserver = null;
        this._canvasElement = canvasElement;
        this._canvasElementClientSize = size({
          width: this._canvasElement.clientWidth,
          height: this._canvasElement.clientHeight
        });
        this._transformBitmapSize = transformBitmapSize !== null && transformBitmapSize !== void 0 ? transformBitmapSize : function(size2) {
          return size2;
        };
        this._allowResizeObserver = (_a = options === null || options === void 0 ? void 0 : options.allowResizeObserver) !== null && _a !== void 0 ? _a : true;
        this._chooseAndInitObserver();
      }
      DevicePixelContentBoxBinding2.prototype.dispose = function() {
        var _a, _b;
        if (this._canvasElement === null) {
          throw new Error("Object is disposed");
        }
        (_a = this._canvasElementResizeObserver) === null || _a === void 0 ? void 0 : _a.disconnect();
        this._canvasElementResizeObserver = null;
        (_b = this._devicePixelRatioObservable) === null || _b === void 0 ? void 0 : _b.dispose();
        this._devicePixelRatioObservable = null;
        this._suggestedBitmapSizeChangedListeners.length = 0;
        this._bitmapSizeChangedListeners.length = 0;
        this._canvasElement = null;
      };
      Object.defineProperty(DevicePixelContentBoxBinding2.prototype, "canvasElement", {
        get: function() {
          if (this._canvasElement === null) {
            throw new Error("Object is disposed");
          }
          return this._canvasElement;
        },
        enumerable: false,
        configurable: true
      });
      Object.defineProperty(DevicePixelContentBoxBinding2.prototype, "canvasElementClientSize", {
        get: function() {
          return this._canvasElementClientSize;
        },
        enumerable: false,
        configurable: true
      });
      Object.defineProperty(DevicePixelContentBoxBinding2.prototype, "bitmapSize", {
        get: function() {
          return size({
            width: this.canvasElement.width,
            height: this.canvasElement.height
          });
        },
        enumerable: false,
        configurable: true
      });
      DevicePixelContentBoxBinding2.prototype.resizeCanvasElement = function(clientSize) {
        this._canvasElementClientSize = size(clientSize);
        this.canvasElement.style.width = "".concat(this._canvasElementClientSize.width, "px");
        this.canvasElement.style.height = "".concat(this._canvasElementClientSize.height, "px");
        this._invalidateBitmapSize();
      };
      DevicePixelContentBoxBinding2.prototype.subscribeBitmapSizeChanged = function(listener) {
        this._bitmapSizeChangedListeners.push(listener);
      };
      DevicePixelContentBoxBinding2.prototype.unsubscribeBitmapSizeChanged = function(listener) {
        this._bitmapSizeChangedListeners = this._bitmapSizeChangedListeners.filter(function(l2) {
          return l2 !== listener;
        });
      };
      Object.defineProperty(DevicePixelContentBoxBinding2.prototype, "suggestedBitmapSize", {
        get: function() {
          return this._suggestedBitmapSize;
        },
        enumerable: false,
        configurable: true
      });
      DevicePixelContentBoxBinding2.prototype.subscribeSuggestedBitmapSizeChanged = function(listener) {
        this._suggestedBitmapSizeChangedListeners.push(listener);
      };
      DevicePixelContentBoxBinding2.prototype.unsubscribeSuggestedBitmapSizeChanged = function(listener) {
        this._suggestedBitmapSizeChangedListeners = this._suggestedBitmapSizeChangedListeners.filter(function(l2) {
          return l2 !== listener;
        });
      };
      DevicePixelContentBoxBinding2.prototype.applySuggestedBitmapSize = function() {
        if (this._suggestedBitmapSize === null) {
          return;
        }
        var oldSuggestedSize = this._suggestedBitmapSize;
        this._suggestedBitmapSize = null;
        this._resizeBitmap(oldSuggestedSize);
        this._emitSuggestedBitmapSizeChanged(oldSuggestedSize, this._suggestedBitmapSize);
      };
      DevicePixelContentBoxBinding2.prototype._resizeBitmap = function(newSize) {
        var oldSize = this.bitmapSize;
        if (equalSizes(oldSize, newSize)) {
          return;
        }
        this.canvasElement.width = newSize.width;
        this.canvasElement.height = newSize.height;
        this._emitBitmapSizeChanged(oldSize, newSize);
      };
      DevicePixelContentBoxBinding2.prototype._emitBitmapSizeChanged = function(oldSize, newSize) {
        var _this = this;
        this._bitmapSizeChangedListeners.forEach(function(listener) {
          return listener.call(_this, oldSize, newSize);
        });
      };
      DevicePixelContentBoxBinding2.prototype._suggestNewBitmapSize = function(newSize) {
        var oldSuggestedSize = this._suggestedBitmapSize;
        var finalNewSize = size(this._transformBitmapSize(newSize, this._canvasElementClientSize));
        var newSuggestedSize = equalSizes(this.bitmapSize, finalNewSize) ? null : finalNewSize;
        if (oldSuggestedSize === null && newSuggestedSize === null) {
          return;
        }
        if (oldSuggestedSize !== null && newSuggestedSize !== null && equalSizes(oldSuggestedSize, newSuggestedSize)) {
          return;
        }
        this._suggestedBitmapSize = newSuggestedSize;
        this._emitSuggestedBitmapSizeChanged(oldSuggestedSize, newSuggestedSize);
      };
      DevicePixelContentBoxBinding2.prototype._emitSuggestedBitmapSizeChanged = function(oldSize, newSize) {
        var _this = this;
        this._suggestedBitmapSizeChangedListeners.forEach(function(listener) {
          return listener.call(_this, oldSize, newSize);
        });
      };
      DevicePixelContentBoxBinding2.prototype._chooseAndInitObserver = function() {
        var _this = this;
        if (!this._allowResizeObserver) {
          this._initDevicePixelRatioObservable();
          return;
        }
        isDevicePixelContentBoxSupported().then(function(isSupported) {
          return isSupported ? _this._initResizeObserver() : _this._initDevicePixelRatioObservable();
        });
      };
      DevicePixelContentBoxBinding2.prototype._initDevicePixelRatioObservable = function() {
        var _this = this;
        if (this._canvasElement === null) {
          return;
        }
        var win = canvasElementWindow(this._canvasElement);
        if (win === null) {
          throw new Error("No window is associated with the canvas");
        }
        this._devicePixelRatioObservable = createObservable(win);
        this._devicePixelRatioObservable.subscribe(function() {
          return _this._invalidateBitmapSize();
        });
        this._invalidateBitmapSize();
      };
      DevicePixelContentBoxBinding2.prototype._invalidateBitmapSize = function() {
        var _a, _b;
        if (this._canvasElement === null) {
          return;
        }
        var win = canvasElementWindow(this._canvasElement);
        if (win === null) {
          return;
        }
        var ratio = (_b = (_a = this._devicePixelRatioObservable) === null || _a === void 0 ? void 0 : _a.value) !== null && _b !== void 0 ? _b : win.devicePixelRatio;
        var canvasRects = this._canvasElement.getClientRects();
        var newSize = (
          // eslint-disable-next-line no-negated-condition
          canvasRects[0] !== void 0 ? predictedBitmapSize(canvasRects[0], ratio) : size({
            width: this._canvasElementClientSize.width * ratio,
            height: this._canvasElementClientSize.height * ratio
          })
        );
        this._suggestNewBitmapSize(newSize);
      };
      DevicePixelContentBoxBinding2.prototype._initResizeObserver = function() {
        var _this = this;
        if (this._canvasElement === null) {
          return;
        }
        this._canvasElementResizeObserver = new ResizeObserver(function(entries) {
          var entry = entries.find(function(entry2) {
            return entry2.target === _this._canvasElement;
          });
          if (!entry || !entry.devicePixelContentBoxSize || !entry.devicePixelContentBoxSize[0]) {
            return;
          }
          var entrySize = entry.devicePixelContentBoxSize[0];
          var newSize = size({
            width: entrySize.inlineSize,
            height: entrySize.blockSize
          });
          _this._suggestNewBitmapSize(newSize);
        });
        this._canvasElementResizeObserver.observe(this._canvasElement, { box: "device-pixel-content-box" });
      };
      return DevicePixelContentBoxBinding2;
    }()
  );
  function bindTo(canvasElement, target) {
    if (target.type === "device-pixel-content-box") {
      return new DevicePixelContentBoxBinding(canvasElement, target.transform, target.options);
    }
    throw new Error("Unsupported binding target");
  }
  function canvasElementWindow(canvasElement) {
    return canvasElement.ownerDocument.defaultView;
  }
  function isDevicePixelContentBoxSupported() {
    return new Promise(function(resolve) {
      var ro = new ResizeObserver(function(entries) {
        resolve(entries.every(function(entry) {
          return "devicePixelContentBoxSize" in entry;
        }));
        ro.disconnect();
      });
      ro.observe(document.body, { box: "device-pixel-content-box" });
    }).catch(function() {
      return false;
    });
  }
  function predictedBitmapSize(canvasRect, ratio) {
    return size({
      width: Math.round(canvasRect.left * ratio + canvasRect.width * ratio) - Math.round(canvasRect.left * ratio),
      height: Math.round(canvasRect.top * ratio + canvasRect.height * ratio) - Math.round(canvasRect.top * ratio)
    });
  }

  // node_modules/fancy-canvas/canvas-rendering-target.mjs
  var CanvasRenderingTarget2D = (
    /** @class */
    function() {
      function CanvasRenderingTarget2D6(context, mediaSize, bitmapSize) {
        if (mediaSize.width === 0 || mediaSize.height === 0) {
          throw new TypeError("Rendering target could only be created on a media with positive width and height");
        }
        this._mediaSize = mediaSize;
        if (bitmapSize.width === 0 || bitmapSize.height === 0) {
          throw new TypeError("Rendering target could only be created using a bitmap with positive integer width and height");
        }
        this._bitmapSize = bitmapSize;
        this._context = context;
      }
      CanvasRenderingTarget2D6.prototype.useMediaCoordinateSpace = function(f2) {
        try {
          this._context.save();
          this._context.setTransform(1, 0, 0, 1, 0, 0);
          this._context.scale(this._horizontalPixelRatio, this._verticalPixelRatio);
          return f2({
            context: this._context,
            mediaSize: this._mediaSize
          });
        } finally {
          this._context.restore();
        }
      };
      CanvasRenderingTarget2D6.prototype.useBitmapCoordinateSpace = function(f2) {
        try {
          this._context.save();
          this._context.setTransform(1, 0, 0, 1, 0, 0);
          return f2({
            context: this._context,
            mediaSize: this._mediaSize,
            bitmapSize: this._bitmapSize,
            horizontalPixelRatio: this._horizontalPixelRatio,
            verticalPixelRatio: this._verticalPixelRatio
          });
        } finally {
          this._context.restore();
        }
      };
      Object.defineProperty(CanvasRenderingTarget2D6.prototype, "_horizontalPixelRatio", {
        get: function() {
          return this._bitmapSize.width / this._mediaSize.width;
        },
        enumerable: false,
        configurable: true
      });
      Object.defineProperty(CanvasRenderingTarget2D6.prototype, "_verticalPixelRatio", {
        get: function() {
          return this._bitmapSize.height / this._mediaSize.height;
        },
        enumerable: false,
        configurable: true
      });
      return CanvasRenderingTarget2D6;
    }()
  );
  function tryCreateCanvasRenderingTarget2D(binding, contextOptions) {
    var mediaSize = binding.canvasElementClientSize;
    if (mediaSize.width === 0 || mediaSize.height === 0) {
      return null;
    }
    var bitmapSize = binding.bitmapSize;
    if (bitmapSize.width === 0 || bitmapSize.height === 0) {
      return null;
    }
    var context = binding.canvasElement.getContext("2d", contextOptions);
    if (context === null) {
      return null;
    }
    return new CanvasRenderingTarget2D(context, mediaSize, bitmapSize);
  }

  // node_modules/lightweight-charts/dist/lightweight-charts.production.mjs
  /*!
   * @license
   * TradingView Lightweight Charts™ v5.2.0
   * Copyright (c) 2026 TradingView, Inc.
   * Licensed under Apache License 2.0 https://www.apache.org/licenses/LICENSE-2.0
   */
  var e = { title: "", visible: true, hitTestTolerance: 3, lastValueVisible: true, priceLineVisible: true, priceLineSource: 0, priceLineWidth: 1, priceLineColor: "", priceLineStyle: 2, baseLineVisible: true, baseLineWidth: 1, baseLineColor: "#B2B5BE", baseLineStyle: 0, priceFormat: { type: "price", precision: 2, minMove: 0.01 } };
  var r;
  var h;
  function a(t, i) {
    const n = function(t2, i2) {
      switch (t2) {
        case 0:
        default:
          return [];
        case 1:
          return [i2, i2];
        case 2:
          return [2 * i2, 2 * i2];
        case 3:
          return [6 * i2, 6 * i2];
        case 4:
          return [i2, 4 * i2];
      }
    }(i, t.lineWidth);
    return t.setLineDash(n), n;
  }
  function l(t, i, n, s) {
    t.beginPath();
    const e2 = t.lineWidth % 2 ? 0.5 : 0;
    t.moveTo(n, i + e2), t.lineTo(s, i + e2), t.stroke();
  }
  function o(t, i) {
    if (!t) throw new Error("Assertion failed" + (i ? ": " + i : ""));
  }
  function _(t) {
    if (void 0 === t) throw new Error("Value is undefined");
    return t;
  }
  function u(t) {
    if (null === t) throw new Error("Value is null");
    return t;
  }
  function c(t) {
    return u(_(t));
  }
  !function(t) {
    t[t.Simple = 0] = "Simple", t[t.WithSteps = 1] = "WithSteps", t[t.Curved = 2] = "Curved";
  }(r || (r = {})), function(t) {
    t[t.Solid = 0] = "Solid", t[t.Dotted = 1] = "Dotted", t[t.Dashed = 2] = "Dashed", t[t.LargeDashed = 3] = "LargeDashed", t[t.SparseDotted = 4] = "SparseDotted";
  }(h || (h = {}));
  var d = class {
    constructor() {
      this.t = [];
    }
    i(t, i, n) {
      const s = { h: t, l: i, o: true === n };
      this.t.push(s);
    }
    _(t) {
      const i = this.t.findIndex((i2) => t === i2.h);
      i > -1 && this.t.splice(i, 1);
    }
    u(t) {
      this.t = this.t.filter((i) => i.l !== t);
    }
    p(t, i, n) {
      const s = [...this.t];
      this.t = this.t.filter((t2) => !t2.o), s.forEach((s2) => s2.h(t, i, n));
    }
    v() {
      return this.t.length > 0;
    }
    m() {
      this.t = [];
    }
  };
  function f(t, ...i) {
    for (const n of i) for (const i2 in n) void 0 !== n[i2] && Object.prototype.hasOwnProperty.call(n, i2) && !["__proto__", "constructor", "prototype"].includes(i2) && ("object" != typeof n[i2] || void 0 === t[i2] || Array.isArray(n[i2]) ? t[i2] = n[i2] : f(t[i2], n[i2]));
    return t;
  }
  function p(t) {
    return "number" == typeof t && isFinite(t);
  }
  function v(t) {
    return "number" == typeof t && t % 1 == 0;
  }
  function m(t) {
    return "string" == typeof t;
  }
  function w(t) {
    return "boolean" == typeof t;
  }
  function M(t) {
    const i = t;
    if (!i || "object" != typeof i) return i;
    let n, s, e2;
    for (s in n = Array.isArray(i) ? [] : {}, i) i.hasOwnProperty(s) && (e2 = i[s], n[s] = e2 && "object" == typeof e2 ? M(e2) : e2);
    return n;
  }
  function g(t) {
    return null !== t;
  }
  function b(t) {
    return null === t ? void 0 : t;
  }
  var S = "-apple-system, BlinkMacSystemFont, 'Trebuchet MS', Roboto, Ubuntu, sans-serif";
  function x(t, i, n) {
    return void 0 === i && (i = S), `${n = void 0 !== n ? `${n} ` : ""}${t}px ${i}`;
  }
  var C = class {
    constructor(t) {
      this.M = { S: 1, C: 5, k: NaN, P: "", T: "", R: "", D: "", I: 0, V: 0, B: 0, A: 0, L: 0 }, this.O = t;
    }
    N() {
      const t = this.M, i = this.F(), n = this.W();
      return t.k === i && t.T === n || (t.k = i, t.T = n, t.P = x(i, n), t.A = 2.5 / 12 * i, t.I = t.A, t.V = i / 12 * t.C, t.B = i / 12 * t.C, t.L = 0), t.R = this.H(), t.D = this.U(), this.M;
    }
    H() {
      return this.O.N().layout.textColor;
    }
    U() {
      return this.O.$();
    }
    F() {
      return this.O.N().layout.fontSize;
    }
    W() {
      return this.O.N().layout.fontFamily;
    }
  };
  function y(t) {
    return t < 0 ? 0 : t > 255 ? 255 : Math.round(t) || 0;
  }
  function k(t) {
    return 0.199 * t[0] + 0.687 * t[1] + 0.114 * t[2];
  }
  var P = class {
    constructor(t, i) {
      this.j = /* @__PURE__ */ new Map(), this.q = t, i && (this.j = i);
    }
    Y(t, i) {
      if ("transparent" === t) return t;
      const n = this.K(t), s = n[3];
      return `rgba(${n[0]}, ${n[1]}, ${n[2]}, ${i * s})`;
    }
    Z(t) {
      const i = this.K(t);
      return { G: `rgb(${i[0]}, ${i[1]}, ${i[2]})`, X: k(i) > 160 ? "black" : "white" };
    }
    J(t) {
      return k(this.K(t));
    }
    tt(t, i, n) {
      const [s, e2, r2, h2] = this.K(t), [a2, l2, o2, _2] = this.K(i), u2 = [y(s + n * (a2 - s)), y(e2 + n * (l2 - e2)), y(r2 + n * (o2 - r2)), (c2 = h2 + n * (_2 - h2), c2 <= 0 || c2 > 1 ? Math.min(Math.max(c2, 0), 1) : Math.round(1e4 * c2) / 1e4)];
      var c2;
      return `rgba(${u2[0]}, ${u2[1]}, ${u2[2]}, ${u2[3]})`;
    }
    K(t) {
      const i = this.j.get(t);
      if (i) return i;
      const n = function(t2) {
        const i2 = document.createElement("div");
        i2.style.display = "none", document.body.appendChild(i2), i2.style.color = t2;
        const n2 = window.getComputedStyle(i2).color;
        return document.body.removeChild(i2), n2;
      }(t), s = n.match(/^rgba?\s*\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d*\.?\d+))?\)$/);
      if (!s) {
        if (this.q.length) for (const i2 of this.q) {
          const n2 = i2(t);
          if (n2) return this.j.set(t, n2), n2;
        }
        throw new Error(`Failed to parse color: ${t}`);
      }
      const e2 = [parseInt(s[1], 10), parseInt(s[2], 10), parseInt(s[3], 10), s[4] ? parseFloat(s[4]) : 1];
      return this.j.set(t, e2), e2;
    }
  };
  var T = class {
    constructor() {
      this.it = [];
    }
    nt(t) {
      this.it = t;
    }
    st(t, i, n) {
      this.it.forEach((s) => {
        s.st(t, i, n);
      });
    }
  };
  var R = class {
    st(t, i, n) {
      t.useBitmapCoordinateSpace((t2) => this.et(t2, i, n));
    }
  };
  var D = class extends R {
    constructor() {
      super(...arguments), this.rt = null;
    }
    ht(t) {
      this.rt = t;
    }
    et({ context: t, horizontalPixelRatio: i, verticalPixelRatio: n }) {
      if (null === this.rt || null === this.rt.lt) return;
      const s = this.rt.lt, e2 = this.rt, r2 = Math.max(1, Math.floor(i)) % 2 / 2, h2 = (h3) => {
        t.beginPath();
        for (let a2 = s.to - 1; a2 >= s.from; --a2) {
          const s2 = e2.ot[a2], l2 = Math.round(s2._t * i) + r2, o2 = s2.ut * n, _2 = h3 * n + r2;
          t.moveTo(l2, o2), t.arc(l2, o2, _2, 0, 2 * Math.PI);
        }
        t.fill();
      };
      e2.ct > 0 && (t.fillStyle = e2.dt, h2(e2.ft + e2.ct)), t.fillStyle = e2.vt, h2(e2.ft);
    }
  };
  function I() {
    return { ot: [{ _t: 0, ut: 0, wt: 0, Mt: 0 }], vt: "", dt: "", ft: 0, ct: 0, lt: null };
  }
  var V = { from: 0, to: 1 };
  var B = class {
    constructor(t, i, n) {
      this.gt = new T(), this.bt = [], this.St = [], this.xt = true, this.O = t, this.Ct = i, this.yt = n, this.gt.nt(this.bt);
    }
    kt(t) {
      this.Pt(), this.xt = true;
    }
    Tt() {
      return this.xt && (this.Rt(), this.xt = false), this.gt;
    }
    Pt() {
      const t = this.yt.Dt();
      t.length !== this.bt.length && (this.St = t.map(I), this.bt = this.St.map((t2) => {
        const i = new D();
        return i.ht(t2), i;
      }), this.gt.nt(this.bt));
    }
    Rt() {
      const t = 2 === this.Ct.N().mode || !this.Ct.It(), i = this.yt.Vt(), n = this.Ct.Bt(), s = this.O.Et();
      this.Pt(), i.forEach((i2, e2) => {
        const r2 = this.St[e2], h2 = i2.At(n), a2 = i2.Lt();
        !t && null !== h2 && i2.It() && null !== a2 ? (r2.vt = h2.zt, r2.ft = h2.ft, r2.ct = h2.Ot, r2.ot[0].Mt = h2.Mt, r2.ot[0].ut = i2.Ft().Nt(h2.Mt, a2.Wt), r2.dt = h2.Ht ?? this.O.Ut(r2.ot[0].ut / i2.Ft().$t()), r2.ot[0].wt = n, r2.ot[0]._t = s.jt(n), r2.lt = V) : r2.lt = null;
      });
    }
  };
  var E = class extends R {
    constructor(t) {
      super(), this.qt = t;
    }
    et({ context: t, bitmapSize: i, horizontalPixelRatio: n, verticalPixelRatio: s }) {
      if (null === this.qt) return;
      const e2 = this.qt.Yt.It, r2 = this.qt.Kt.It;
      if (!e2 && !r2) return;
      const h2 = Math.round(this.qt._t * n), o2 = Math.round(this.qt.ut * s);
      t.lineCap = "butt", e2 && h2 >= 0 && (t.lineWidth = Math.floor(this.qt.Yt.ct * n), t.strokeStyle = this.qt.Yt.R, t.fillStyle = this.qt.Yt.R, a(t, this.qt.Yt.Zt), function(t2, i2, n2, s2) {
        t2.beginPath();
        const e3 = t2.lineWidth % 2 ? 0.5 : 0;
        t2.moveTo(i2 + e3, n2), t2.lineTo(i2 + e3, s2), t2.stroke();
      }(t, h2, 0, i.height)), r2 && o2 >= 0 && (t.lineWidth = Math.floor(this.qt.Kt.ct * s), t.strokeStyle = this.qt.Kt.R, t.fillStyle = this.qt.Kt.R, a(t, this.qt.Kt.Zt), l(t, o2, 0, i.width));
    }
  };
  var A = class {
    constructor(t, i) {
      this.xt = true, this.Gt = { Yt: { ct: 1, Zt: 0, R: "", It: false }, Kt: { ct: 1, Zt: 0, R: "", It: false }, _t: 0, ut: 0 }, this.Xt = new E(this.Gt), this.Jt = t, this.yt = i;
    }
    kt() {
      this.xt = true;
    }
    Tt(t) {
      return this.xt && (this.Rt(), this.xt = false), this.Xt;
    }
    Rt() {
      const t = this.Jt.It(), i = this.yt.Qt().N().crosshair, n = this.Gt;
      if (2 === i.mode) return n.Kt.It = false, void (n.Yt.It = false);
      n.Kt.It = t && this.Jt.ti(this.yt), n.Yt.It = t && this.Jt.ii(), n.Kt.ct = i.horzLine.width, n.Kt.Zt = i.horzLine.style, n.Kt.R = i.horzLine.color, n.Yt.ct = i.vertLine.width, n.Yt.Zt = i.vertLine.style, n.Yt.R = i.vertLine.color, n._t = this.Jt.ni(), n.ut = this.Jt.si();
    }
  };
  function L(t, i, n, s, e2, r2) {
    t.fillRect(i + r2, n, s - 2 * r2, r2), t.fillRect(i + r2, n + e2 - r2, s - 2 * r2, r2), t.fillRect(i, n, r2, e2), t.fillRect(i + s - r2, n, r2, e2);
  }
  function z(t, i, n, s, e2, r2) {
    t.save(), t.globalCompositeOperation = "copy", t.fillStyle = r2, t.fillRect(i, n, s, e2), t.restore();
  }
  function O(t, i, n, s, e2, r2) {
    t.beginPath(), t.roundRect ? t.roundRect(i, n, s, e2, r2) : (t.lineTo(i + s - r2[1], n), 0 !== r2[1] && t.arcTo(i + s, n, i + s, n + r2[1], r2[1]), t.lineTo(i + s, n + e2 - r2[2]), 0 !== r2[2] && t.arcTo(i + s, n + e2, i + s - r2[2], n + e2, r2[2]), t.lineTo(i + r2[3], n + e2), 0 !== r2[3] && t.arcTo(i, n + e2, i, n + e2 - r2[3], r2[3]), t.lineTo(i, n + r2[0]), 0 !== r2[0] && t.arcTo(i, n, i + r2[0], n, r2[0]));
  }
  function N(t, i, n, s, e2, r2, h2 = 0, a2 = [0, 0, 0, 0], l2 = "") {
    if (t.save(), !h2 || !l2 || l2 === r2) return O(t, i, n, s, e2, a2), t.fillStyle = r2, t.fill(), void t.restore();
    const o2 = h2 / 2;
    var _2;
    O(t, i + o2, n + o2, s - h2, e2 - h2, (_2 = -o2, a2.map((t2) => 0 === t2 ? t2 : t2 + _2))), "transparent" !== r2 && (t.fillStyle = r2, t.fill()), "transparent" !== l2 && (t.lineWidth = h2, t.strokeStyle = l2, t.closePath(), t.stroke()), t.restore();
  }
  function F(t, i, n, s, e2, r2, h2) {
    t.save(), t.globalCompositeOperation = "copy";
    const a2 = t.createLinearGradient(0, 0, 0, e2);
    a2.addColorStop(0, r2), a2.addColorStop(1, h2), t.fillStyle = a2, t.fillRect(i, n, s, e2), t.restore();
  }
  var W = class {
    constructor(t, i) {
      this.ht(t, i);
    }
    ht(t, i) {
      this.qt = t, this.ei = i;
    }
    $t(t, i) {
      return this.qt.It ? t.k + t.A + t.I : 0;
    }
    st(t, i, n, s) {
      if (!this.qt.It || 0 === this.qt.ri.length) return;
      const e2 = this.qt.R, r2 = this.ei.G, h2 = t.useBitmapCoordinateSpace((t2) => {
        const h3 = t2.context;
        h3.font = i.P;
        const a2 = this.hi(t2, i, n, s), l2 = a2.ai;
        return a2.li ? N(h3, l2.oi, l2._i, l2.ui, l2.ci, r2, l2.di, [l2.ft, 0, 0, l2.ft], r2) : N(h3, l2.fi, l2._i, l2.ui, l2.ci, r2, l2.di, [0, l2.ft, l2.ft, 0], r2), this.qt.pi && (h3.fillStyle = e2, h3.fillRect(l2.fi, l2.mi, l2.wi - l2.fi, l2.Mi)), this.qt.gi && (h3.fillStyle = i.D, h3.fillRect(a2.li ? l2.bi - l2.di : 0, l2._i, l2.di, l2.Si - l2._i)), a2;
      });
      t.useMediaCoordinateSpace(({ context: t2 }) => {
        const n2 = h2.xi;
        t2.font = i.P, t2.textAlign = h2.li ? "right" : "left", t2.textBaseline = "middle", t2.fillStyle = e2, t2.fillText(this.qt.ri, n2.Ci, (n2._i + n2.Si) / 2 + n2.yi);
      });
    }
    hi(t, i, n, s) {
      const { context: e2, bitmapSize: r2, mediaSize: h2, horizontalPixelRatio: a2, verticalPixelRatio: l2 } = t, o2 = this.qt.pi || !this.qt.ki ? i.C : 0, _2 = this.qt.Pi ? i.S : 0, u2 = i.A + this.ei.Ti, c2 = i.I + this.ei.Ri, d2 = i.V, f2 = i.B, p2 = this.qt.ri, v2 = i.k, m2 = n.Di(e2, p2), w2 = Math.ceil(n.Ii(e2, p2)), M2 = v2 + u2 + c2, g2 = i.S + d2 + f2 + w2 + o2, b2 = Math.max(1, Math.floor(l2));
      let S2 = Math.round(M2 * l2);
      S2 % 2 != b2 % 2 && (S2 += 1);
      const x2 = _2 > 0 ? Math.max(1, Math.floor(_2 * a2)) : 0, C2 = Math.round(g2 * a2), y2 = Math.round(o2 * a2), k2 = this.ei.Vi ?? this.ei.Bi ?? this.ei.Ei, P2 = Math.round(k2 * l2) - Math.floor(0.5 * l2), T2 = Math.floor(P2 + b2 / 2 - S2 / 2), R2 = T2 + S2, D2 = "right" === s, I2 = D2 ? h2.width - _2 : _2, V2 = D2 ? r2.width - x2 : x2;
      let B2, E2, A2;
      return D2 ? (B2 = V2 - C2, E2 = V2 - y2, A2 = I2 - o2 - d2 - _2) : (B2 = V2 + C2, E2 = V2 + y2, A2 = I2 + o2 + d2), { li: D2, ai: { _i: T2, mi: P2, Si: R2, ui: C2, ci: S2, ft: 2 * a2, di: x2, oi: B2, fi: V2, wi: E2, Mi: b2, bi: r2.width }, xi: { _i: T2 / l2, Si: R2 / l2, Ci: A2, yi: m2 } };
    }
  };
  var H = class {
    constructor(t) {
      this.Ai = { Ei: 0, G: "#000", Ri: 0, Ti: 0 }, this.Li = { ri: "", It: false, pi: true, ki: false, Ht: "", R: "#FFF", gi: false, Pi: false }, this.zi = { ri: "", It: false, pi: false, ki: true, Ht: "", R: "#FFF", gi: true, Pi: true }, this.xt = true, this.Oi = new (t || W)(this.Li, this.Ai), this.Ni = new (t || W)(this.zi, this.Ai);
    }
    ri() {
      return this.Fi(), this.Li.ri;
    }
    Ei() {
      return this.Fi(), this.Ai.Ei;
    }
    kt() {
      this.xt = true;
    }
    $t(t, i = false) {
      return Math.max(this.Oi.$t(t, i), this.Ni.$t(t, i));
    }
    Wi() {
      return this.Ai.Vi ?? null;
    }
    Hi() {
      return this.Ai.Vi ?? this.Ai.Bi ?? this.Ei();
    }
    Ui(t) {
      this.Ai.Bi = t ?? void 0;
    }
    $i() {
      return this.Fi(), this.Li.It || this.zi.It;
    }
    ji() {
      return this.Fi(), this.Li.It;
    }
    Tt(t) {
      return this.Fi(), this.Li.pi = this.Li.pi && t.N().ticksVisible, this.zi.pi = this.zi.pi && t.N().ticksVisible, this.Oi.ht(this.Li, this.Ai), this.Ni.ht(this.zi, this.Ai), this.Oi;
    }
    qi() {
      return this.Fi(), this.Oi.ht(this.Li, this.Ai), this.Ni.ht(this.zi, this.Ai), this.Ni;
    }
    Fi() {
      this.xt && (this.Li.pi = true, this.zi.pi = false, this.Yi(this.Li, this.zi, this.Ai));
    }
  };
  var U = class extends H {
    constructor(t, i, n) {
      super(), this.Jt = t, this.Ki = i, this.Zi = n;
    }
    Yi(t, i, n) {
      if (t.It = false, 2 === this.Jt.N().mode) return;
      const s = this.Jt.N().horzLine;
      if (!s.labelVisible) return;
      const e2 = this.Ki.Lt();
      if (!this.Jt.It() || this.Ki.Gi() || null === e2) return;
      const r2 = this.Ki.Xi().Z(s.labelBackgroundColor);
      n.G = r2.G, t.R = r2.X;
      const h2 = 2 / 12 * this.Ki.k();
      n.Ti = h2, n.Ri = h2;
      const a2 = this.Zi(this.Ki);
      n.Ei = a2.Ei, t.ri = this.Ki.Ji(a2.Mt, e2), t.It = true;
    }
  };
  var $ = /[1-9]/g;
  var j = class {
    constructor() {
      this.qt = null;
    }
    ht(t) {
      this.qt = t;
    }
    st(t, i) {
      if (null === this.qt || false === this.qt.It || 0 === this.qt.ri.length) return;
      const n = t.useMediaCoordinateSpace(({ context: t2 }) => (t2.font = i.P, Math.round(i.Qi.Ii(t2, u(this.qt).ri, $))));
      if (n <= 0) return;
      const s = i.tn, e2 = n + 2 * s, r2 = e2 / 2, h2 = this.qt.nn;
      let a2 = this.qt.Ei, l2 = Math.floor(a2 - r2) + 0.5;
      l2 < 0 ? (a2 += Math.abs(0 - l2), l2 = Math.floor(a2 - r2) + 0.5) : l2 + e2 > h2 && (a2 -= Math.abs(h2 - (l2 + e2)), l2 = Math.floor(a2 - r2) + 0.5);
      const o2 = l2 + e2, _2 = Math.ceil(0 + i.S + i.C + i.A + i.k + i.I);
      t.useBitmapCoordinateSpace(({ context: t2, horizontalPixelRatio: n2, verticalPixelRatio: s2 }) => {
        const e3 = u(this.qt);
        t2.fillStyle = e3.G;
        const r3 = Math.round(l2 * n2), h3 = Math.round(0 * s2), a3 = Math.round(o2 * n2), c2 = Math.round(_2 * s2), d2 = Math.round(2 * n2);
        if (t2.beginPath(), t2.moveTo(r3, h3), t2.lineTo(r3, c2 - d2), t2.arcTo(r3, c2, r3 + d2, c2, d2), t2.lineTo(a3 - d2, c2), t2.arcTo(a3, c2, a3, c2 - d2, d2), t2.lineTo(a3, h3), t2.fill(), e3.pi) {
          const r4 = Math.round(e3.Ei * n2), a4 = h3, l3 = Math.round((a4 + i.C) * s2);
          t2.fillStyle = e3.R;
          const o3 = Math.max(1, Math.floor(n2)), _3 = Math.floor(0.5 * n2);
          t2.fillRect(r4 - _3, a4, o3, l3 - a4);
        }
      }), t.useMediaCoordinateSpace(({ context: t2 }) => {
        const n2 = u(this.qt), e3 = 0 + i.S + i.C + i.A + i.k / 2;
        t2.font = i.P, t2.textAlign = "left", t2.textBaseline = "middle", t2.fillStyle = n2.R;
        const r3 = i.Qi.Di(t2, "Apr0");
        t2.translate(l2 + s, e3 + r3), t2.fillText(n2.ri, 0, 0);
      });
    }
  };
  var q = class {
    constructor(t, i, n) {
      this.xt = true, this.Xt = new j(), this.Gt = { It: false, G: "#4c525e", R: "white", ri: "", nn: 0, Ei: NaN, pi: true }, this.Ct = t, this.sn = i, this.Zi = n;
    }
    kt() {
      this.xt = true;
    }
    Tt() {
      return this.xt && (this.Rt(), this.xt = false), this.Xt.ht(this.Gt), this.Xt;
    }
    Rt() {
      const t = this.Gt;
      if (t.It = false, 2 === this.Ct.N().mode) return;
      const i = this.Ct.N().vertLine;
      if (!i.labelVisible) return;
      const n = this.sn.Et();
      if (n.Gi()) return;
      t.nn = n.nn();
      const s = this.Zi();
      if (null === s) return;
      t.Ei = s.Ei;
      const e2 = n.en(this.Ct.Bt());
      t.ri = n.rn(u(e2)), t.It = true;
      const r2 = this.sn.Xi().Z(i.labelBackgroundColor);
      t.G = r2.G, t.R = r2.X, t.pi = n.N().ticksVisible;
    }
  };
  var Y = class {
    constructor() {
      this.hn = null, this.an = 0;
    }
    ln() {
      return this.an;
    }
    _n(t) {
      this.an = t;
    }
    Ft() {
      return this.hn;
    }
    un(t) {
      this.hn = t;
    }
    cn(t) {
      return [];
    }
    dn() {
      return [];
    }
    It() {
      return true;
    }
  };
  var K;
  !function(t) {
    t[t.Normal = 0] = "Normal", t[t.Magnet = 1] = "Magnet", t[t.Hidden = 2] = "Hidden", t[t.MagnetOHLC = 3] = "MagnetOHLC";
  }(K || (K = {}));
  var Z = class extends Y {
    constructor(t, i) {
      super(), this.yt = null, this.fn = NaN, this.pn = 0, this.vn = false, this.mn = /* @__PURE__ */ new Map(), this.wn = false, this.Mn = /* @__PURE__ */ new WeakMap(), this.gn = /* @__PURE__ */ new WeakMap(), this.bn = NaN, this.Sn = NaN, this.xn = NaN, this.Cn = NaN, this.sn = t, this.yn = i;
      this.kn = /* @__PURE__ */ ((t2, i2) => (n2) => {
        const s = i2(), e2 = t2();
        if (n2 === u(this.yt).Pn()) return { Mt: e2, Ei: s };
        {
          const t3 = u(n2.Lt());
          return { Mt: n2.Tn(s, t3), Ei: s };
        }
      })(() => this.fn, () => this.Sn);
      const n = /* @__PURE__ */ ((t2, i2) => () => {
        const n2 = this.sn.Et().Rn(t2()), s = i2();
        return n2 && Number.isFinite(s) ? { wt: n2, Ei: s } : null;
      })(() => this.pn, () => this.ni());
      this.Dn = new q(this, t, n);
    }
    N() {
      return this.yn;
    }
    In(t, i) {
      this.xn = t, this.Cn = i;
    }
    Vn() {
      this.xn = NaN, this.Cn = NaN;
    }
    Bn() {
      return this.xn;
    }
    En() {
      return this.Cn;
    }
    An(t, i, n) {
      this.wn || (this.wn = true), this.vn = true, this.Ln(t, i, n);
    }
    Bt() {
      return this.pn;
    }
    ni() {
      return this.bn;
    }
    si() {
      return this.Sn;
    }
    It() {
      return this.vn;
    }
    zn() {
      this.vn = false, this.On(), this.fn = NaN, this.bn = NaN, this.Sn = NaN, this.yt = null, this.Vn(), this.Nn();
    }
    Fn(t) {
      if (!this.yn.doNotSnapToHiddenSeriesIndices) return t;
      const i = this.sn, n = i.Et();
      let s = null, e2 = null;
      for (const n2 of i.Wn()) {
        const i2 = n2.Un().Hn(t, -1);
        if (i2) {
          if (i2.$n === t) return t;
          (null === s || i2.$n > s) && (s = i2.$n);
        }
        const r3 = n2.Un().Hn(t, 1);
        if (r3) {
          if (r3.$n === t) return t;
          (null === e2 || r3.$n < e2) && (e2 = r3.$n);
        }
      }
      const r2 = [s, e2].filter(g);
      if (0 === r2.length) return t;
      const h2 = n.jt(t), a2 = r2.map((t2) => Math.abs(h2 - n.jt(t2)));
      return r2[a2.indexOf(Math.min(...a2))];
    }
    jn(t) {
      let i = this.Mn.get(t);
      i || (i = new A(this, t), this.Mn.set(t, i));
      let n = this.gn.get(t);
      return n || (n = new B(this.sn, this, t), this.gn.set(t, n)), [i, n];
    }
    ti(t) {
      return t === this.yt && this.yn.horzLine.visible;
    }
    ii() {
      return this.yn.vertLine.visible;
    }
    qn(t, i) {
      this.vn && this.yt === t || this.mn.clear();
      const n = [];
      return this.yt === t && n.push(this.Yn(this.mn, i, this.kn)), n;
    }
    dn() {
      return this.vn ? [this.Dn] : [];
    }
    Kn() {
      return this.yt;
    }
    Nn() {
      this.sn.Zn().forEach((t) => {
        this.Mn.get(t)?.kt(), this.gn.get(t)?.kt();
      }), this.mn.forEach((t) => t.kt()), this.Dn.kt();
    }
    Gn(t) {
      return t && !t.Pn().Gi() ? t.Pn() : null;
    }
    Ln(t, i, n) {
      this.Xn(t, i, n) && this.Nn();
    }
    Xn(t, i, n) {
      const s = this.bn, e2 = this.Sn, r2 = this.fn, h2 = this.pn, a2 = this.yt, l2 = this.Gn(n);
      this.pn = t, this.bn = isNaN(t) ? NaN : this.sn.Et().jt(t), this.yt = n;
      const o2 = null !== l2 ? l2.Lt() : null;
      return null !== l2 && null !== o2 ? (this.fn = i, this.Sn = l2.Nt(i, o2)) : (this.fn = NaN, this.Sn = NaN), s !== this.bn || e2 !== this.Sn || h2 !== this.pn || r2 !== this.fn || a2 !== this.yt;
    }
    On() {
      const t = this.sn.Jn().map((t2) => t2.Un().Qn()).filter(g), i = 0 === t.length ? null : Math.max(...t);
      this.pn = null !== i ? i : NaN;
    }
    Yn(t, i, n) {
      let s = t.get(i);
      return void 0 === s && (s = new U(this, i, n), t.set(i, s)), s;
    }
  };
  function G(t) {
    return "left" === t || "right" === t;
  }
  var X = class _X {
    constructor(t) {
      this.ts = /* @__PURE__ */ new Map(), this.ns = [], this.ss = t;
    }
    es(t, i) {
      const n = function(t2, i2) {
        return void 0 === t2 ? i2 : { rs: Math.max(t2.rs, i2.rs), hs: t2.hs || i2.hs };
      }(this.ts.get(t), i);
      this.ts.set(t, n);
    }
    ls() {
      return this.ss;
    }
    _s(t) {
      const i = this.ts.get(t);
      return void 0 === i ? { rs: this.ss } : { rs: Math.max(this.ss, i.rs), hs: i.hs };
    }
    us() {
      this.cs(), this.ns = [{ ds: 0 }];
    }
    fs(t) {
      this.cs(), this.ns = [{ ds: 1, Wt: t }];
    }
    ps(t) {
      this.vs(), this.ns.push({ ds: 5, Wt: t });
    }
    cs() {
      this.vs(), this.ns.push({ ds: 6 });
    }
    ws() {
      this.cs(), this.ns = [{ ds: 4 }];
    }
    Ms(t) {
      this.cs(), this.ns.push({ ds: 2, Wt: t });
    }
    gs(t) {
      this.cs(), this.ns.push({ ds: 3, Wt: t });
    }
    bs() {
      return this.ns;
    }
    Ss(t) {
      for (const i of t.ns) this.xs(i);
      this.ss = Math.max(this.ss, t.ss), t.ts.forEach((t2, i) => {
        this.es(i, t2);
      });
    }
    static Cs() {
      return new _X(2);
    }
    static ys() {
      return new _X(3);
    }
    xs(t) {
      switch (t.ds) {
        case 0:
          this.us();
          break;
        case 1:
          this.fs(t.Wt);
          break;
        case 2:
          this.Ms(t.Wt);
          break;
        case 3:
          this.gs(t.Wt);
          break;
        case 4:
          this.ws();
          break;
        case 5:
          this.ps(t.Wt);
          break;
        case 6:
          this.vs();
      }
    }
    vs() {
      const t = this.ns.findIndex((t2) => 5 === t2.ds);
      -1 !== t && this.ns.splice(t, 1);
    }
  };
  var J = class {
    formatTickmarks(t) {
      return t.map((t2) => this.format(t2));
    }
  };
  var Q = ".";
  function tt(t, i) {
    if (!p(t)) return "n/a";
    if (!v(i)) throw new TypeError("invalid length");
    if (i < 0 || i > 16) throw new TypeError("invalid length");
    if (0 === i) return t.toString();
    return ("0000000000000000" + t.toString()).slice(-i);
  }
  var it = class extends J {
    constructor(t, i) {
      if (super(), i || (i = 1), p(t) && v(t) || (t = 100), t < 0) throw new TypeError("invalid base");
      this.Ki = t, this.ks = i, this.Ps();
    }
    format(t) {
      const i = t < 0 ? "\u2212" : "";
      return t = Math.abs(t), i + this.Ts(t);
    }
    Ps() {
      if (this.Rs = 0, this.Ki > 0 && this.ks > 0) {
        let t = this.Ki;
        for (; t > 1; ) t /= 10, this.Rs++;
      }
    }
    Ts(t) {
      const i = this.Ki / this.ks;
      let n = Math.floor(t), s = "";
      const e2 = void 0 !== this.Rs ? this.Rs : NaN;
      if (i > 1) {
        let r2 = +(Math.round(t * i) - n * i).toFixed(this.Rs);
        r2 >= i && (r2 -= i, n += 1), s = Q + tt(+r2.toFixed(this.Rs) * this.ks, e2);
      } else n = Math.round(n * i) / i, e2 > 0 && (s = Q + tt(0, e2));
      return n.toFixed(0) + s;
    }
  };
  var nt = class extends it {
    constructor(t = 100) {
      super(t);
    }
    format(t) {
      return `${super.format(t)}%`;
    }
  };
  var st = class extends J {
    constructor(t) {
      super(), this.Ds = t;
    }
    format(t) {
      let i = "";
      return t < 0 && (i = "-", t = -t), t < 995 ? i + this.Is(t) : t < 999995 ? i + this.Is(t / 1e3) + "K" : t < 999999995 ? (t = 1e3 * Math.round(t / 1e3), i + this.Is(t / 1e6) + "M") : (t = 1e6 * Math.round(t / 1e6), i + this.Is(t / 1e9) + "B");
    }
    Is(t) {
      let i;
      const n = Math.pow(10, this.Ds);
      return i = (t = Math.round(t * n) / n) >= 1e-15 && t < 1 ? t.toFixed(this.Ds).replace(/\.?0+$/, "") : String(t), i.replace(/(\.[1-9]*)0+$/, (t2, i2) => i2);
    }
  };
  var et = /[2-9]/g;
  var rt = class {
    constructor(t = 50) {
      this.Vs = 0, this.Bs = 1, this.Es = 1, this.As = {}, this.Ls = /* @__PURE__ */ new Map(), this.zs = t;
    }
    Os() {
      this.Vs = 0, this.Ls.clear(), this.Bs = 1, this.Es = 1, this.As = {};
    }
    Ii(t, i, n) {
      return this.Ns(t, i, n).width;
    }
    Di(t, i, n) {
      const s = this.Ns(t, i, n);
      return ((s.actualBoundingBoxAscent || 0) - (s.actualBoundingBoxDescent || 0)) / 2;
    }
    Ns(t, i, n) {
      const s = n || et, e2 = String(i).replace(s, "0");
      if (this.Ls.has(e2)) return _(this.Ls.get(e2)).Fs;
      if (this.Vs === this.zs) {
        const t2 = this.As[this.Es];
        delete this.As[this.Es], this.Ls.delete(t2), this.Es++, this.Vs--;
      }
      t.save(), t.textBaseline = "middle";
      const r2 = t.measureText(e2);
      return t.restore(), 0 === r2.width && i.length || (this.Ls.set(e2, { Fs: r2, Ws: this.Bs }), this.As[this.Bs] = e2, this.Vs++, this.Bs++), r2;
    }
  };
  var ht = class {
    constructor(t) {
      this.Hs = null, this.M = null, this.Us = "right", this.$s = t;
    }
    js(t, i, n) {
      this.Hs = t, this.M = i, this.Us = n;
    }
    st(t) {
      null !== this.M && null !== this.Hs && this.Hs.st(t, this.M, this.$s, this.Us);
    }
  };
  var at = class {
    constructor(t, i, n) {
      this.qs = t, this.$s = new rt(50), this.Ys = i, this.O = n, this.F = -1, this.Xt = new ht(this.$s);
    }
    Tt() {
      const t = this.O.Ks(this.Ys);
      if (null === t) return null;
      const i = t.Zs(this.Ys) ? t.Gs() : this.Ys.Ft();
      if (null === i) return null;
      const n = t.Xs(i);
      if ("overlay" === n) return null;
      const s = this.O.Js();
      return s.k !== this.F && (this.F = s.k, this.$s.Os()), this.Xt.js(this.qs.qi(), s, n), this.Xt;
    }
  };
  var lt = class extends R {
    constructor() {
      super(...arguments), this.qt = null;
    }
    ht(t) {
      this.qt = t;
    }
    Qs(t, i) {
      if (!this.qt?.It) return null;
      const { ut: n, ct: s, te: e2 } = this.qt;
      return i >= n - s - 7 && i <= n + s + 7 ? { ie: this.qt, ne: Math.abs(i - n), se: 2, ee: "price-line", te: e2 } : null;
    }
    et({ context: t, bitmapSize: i, horizontalPixelRatio: n, verticalPixelRatio: s }) {
      if (null === this.qt) return;
      if (false === this.qt.It) return;
      const e2 = Math.round(this.qt.ut * s);
      e2 < 0 || e2 > i.height || (t.lineCap = "butt", t.strokeStyle = this.qt.R, t.lineWidth = Math.floor(this.qt.ct * n), a(t, this.qt.Zt), l(t, e2, 0, i.width));
    }
  };
  var ot = class {
    constructor(t) {
      this.re = { ut: 0, R: "rgba(0, 0, 0, 0)", ct: 1, Zt: 0, It: false }, this.he = new lt(), this.xt = true, this.ae = t, this.le = t.Qt(), this.he.ht(this.re);
    }
    kt() {
      this.xt = true;
    }
    Tt() {
      return this.ae.It() ? (this.xt && (this.oe(), this.xt = false), this.he) : null;
    }
  };
  var _t = class extends ot {
    constructor(t) {
      super(t);
    }
    oe() {
      this.re.It = false;
      const t = this.ae.Ft(), i = t._e()._e;
      if (2 !== i && 3 !== i) return;
      const n = this.ae.N();
      if (!n.baseLineVisible || !this.ae.It()) return;
      const s = this.ae.Lt();
      null !== s && (this.re.It = true, this.re.ut = t.Nt(s.Wt, s.Wt), this.re.R = n.baseLineColor, this.re.ct = n.baseLineWidth, this.re.Zt = n.baseLineStyle);
    }
  };
  var ut = class extends R {
    constructor() {
      super(...arguments), this.qt = null;
    }
    ht(t) {
      this.qt = t;
    }
    ue() {
      return this.qt;
    }
    et({ context: t, horizontalPixelRatio: i, verticalPixelRatio: n }) {
      const s = this.qt;
      if (null === s) return;
      const e2 = Math.max(1, Math.floor(i)), r2 = e2 % 2 / 2, h2 = Math.round(s.ce.x * i) + r2, a2 = s.ce.y * n;
      t.fillStyle = s.de, t.beginPath();
      const l2 = Math.max(2, 1.5 * s.fe) * i;
      t.arc(h2, a2, l2, 0, 2 * Math.PI, false), t.fill(), t.fillStyle = s.pe, t.beginPath(), t.arc(h2, a2, s.ft * i, 0, 2 * Math.PI, false), t.fill(), t.lineWidth = e2, t.strokeStyle = s.ve, t.beginPath(), t.arc(h2, a2, s.ft * i + e2 / 2, 0, 2 * Math.PI, false), t.stroke();
    }
  };
  var ct = [{ me: 0, we: 0.25, Me: 4, ge: 10, be: 0.25, Se: 0, xe: 0.4, Ce: 0.8 }, { me: 0.25, we: 0.525, Me: 10, ge: 14, be: 0, Se: 0, xe: 0.8, Ce: 0 }, { me: 0.525, we: 1, Me: 14, ge: 14, be: 0, Se: 0, xe: 0, Ce: 0 }];
  var dt = class {
    constructor(t) {
      this.Xt = new ut(), this.xt = true, this.ye = true, this.ke = performance.now(), this.Pe = this.ke - 1, this.Te = t;
    }
    Re() {
      this.Pe = this.ke - 1, this.kt();
    }
    De() {
      if (this.kt(), 2 === this.Te.N().lastPriceAnimation) {
        const t = performance.now(), i = this.Pe - t;
        if (i > 0) return void (i < 650 && (this.Pe += 2600));
        this.ke = t, this.Pe = t + 2600;
      }
    }
    kt() {
      this.xt = true;
    }
    Ie() {
      this.ye = true;
    }
    It() {
      return 0 !== this.Te.N().lastPriceAnimation;
    }
    Ve() {
      switch (this.Te.N().lastPriceAnimation) {
        case 0:
          return false;
        case 1:
          return true;
        case 2:
          return performance.now() <= this.Pe;
      }
    }
    Tt() {
      return this.xt ? (this.Rt(), this.xt = false, this.ye = false) : this.ye && (this.Be(), this.ye = false), this.Xt;
    }
    Rt() {
      this.Xt.ht(null);
      const t = this.Te.Qt().Et(), i = t.Ee(), n = this.Te.Lt();
      if (null === i || null === n) return;
      const s = this.Te.Ae(true);
      if (s.Le || !i.ze(s.$n)) return;
      const e2 = { x: t.jt(s.$n), y: this.Te.Ft().Nt(s.Mt, n.Wt) }, r2 = s.R, h2 = this.Te.N().lineWidth, a2 = this.Oe(this.Ne(), r2);
      this.Xt.ht({ de: r2, fe: h2, pe: a2.pe, ve: a2.ve, ft: a2.ft, ce: e2 });
    }
    Be() {
      const t = this.Xt.ue();
      if (null !== t) {
        const i = this.Oe(this.Ne(), t.de);
        t.pe = i.pe, t.ve = i.ve, t.ft = i.ft;
      }
    }
    Ne() {
      return this.Ve() ? performance.now() - this.ke : 2599;
    }
    Fe(t, i, n, s) {
      const e2 = n + (s - n) * i;
      return this.Te.Qt().Xi().Y(t, e2);
    }
    Oe(t, i) {
      const n = t % 2600 / 2600;
      let s;
      for (const t2 of ct) if (n >= t2.me && n <= t2.we) {
        s = t2;
        break;
      }
      o(void 0 !== s, "Last price animation internal logic error");
      const e2 = (n - s.me) / (s.we - s.me);
      return { pe: this.Fe(i, e2, s.be, s.Se), ve: this.Fe(i, e2, s.xe, s.Ce), ft: (r2 = e2, h2 = s.Me, a2 = s.ge, h2 + (a2 - h2) * r2) };
      var r2, h2, a2;
    }
  };
  var ft = class extends ot {
    constructor(t) {
      super(t);
    }
    oe() {
      const t = this.re;
      t.It = false;
      const i = this.ae.N();
      if (!i.priceLineVisible || !this.ae.It()) return;
      const n = this.ae.Ae(0 === i.priceLineSource);
      n.Le || (t.It = true, t.ut = n.Ei, t.R = this.ae.We(n.R), t.ct = i.priceLineWidth, t.Zt = i.priceLineStyle);
    }
  };
  var pt = class extends H {
    constructor(t) {
      super(), this.Jt = t;
    }
    Yi(t, i, n) {
      t.It = false, i.It = false;
      const s = this.Jt;
      if (!s.It()) return;
      const e2 = s.N(), r2 = e2.lastValueVisible, h2 = "" !== s.He(), a2 = 0 === e2.seriesLastValueMode, l2 = s.Ae(false);
      if (l2.Le) return;
      r2 && (t.ri = this.Ue(l2, r2, a2), t.It = 0 !== t.ri.length), (h2 || a2) && (i.ri = this.$e(l2, r2, h2, a2), i.It = i.ri.length > 0);
      const o2 = s.We(l2.R), _2 = this.Jt.Qt().Xi().Z(o2);
      n.G = _2.G, n.Ei = l2.Ei, i.Ht = s.Qt().Ut(l2.Ei / s.Ft().$t()), t.Ht = o2, t.R = _2.X, i.R = _2.X;
    }
    $e(t, i, n, s) {
      let e2 = "";
      const r2 = this.Jt.He();
      return n && 0 !== r2.length && (e2 += `${r2} `), i && s && (e2 += this.Jt.Ft().je() ? t.qe : t.Ye), e2.trim();
    }
    Ue(t, i, n) {
      return i ? n ? this.Jt.Ft().je() ? t.Ye : t.qe : t.ri : "";
    }
  };
  function vt(t, i, n, s) {
    const e2 = Number.isFinite(i), r2 = Number.isFinite(n);
    return e2 && r2 ? t(i, n) : e2 || r2 ? e2 ? i : n : s;
  }
  var mt = class _mt {
    constructor(t, i) {
      this.Ke = t, this.Ze = i;
    }
    Ge(t) {
      return null !== t && (this.Ke === t.Ke && this.Ze === t.Ze);
    }
    Xe() {
      return new _mt(this.Ke, this.Ze);
    }
    Je() {
      return this.Ke;
    }
    Qe() {
      return this.Ze;
    }
    tr() {
      return this.Ze - this.Ke;
    }
    Gi() {
      return this.Ze === this.Ke || Number.isNaN(this.Ze) || Number.isNaN(this.Ke);
    }
    Ss(t) {
      return null === t ? this : new _mt(vt(Math.min, this.Je(), t.Je(), -1 / 0), vt(Math.max, this.Qe(), t.Qe(), 1 / 0));
    }
    ir(t) {
      if (!p(t)) return;
      if (0 === this.Ze - this.Ke) return;
      const i = 0.5 * (this.Ze + this.Ke);
      let n = this.Ze - i, s = this.Ke - i;
      n *= t, s *= t, this.Ze = i + n, this.Ke = i + s;
    }
    nr(t) {
      p(t) && (this.Ze += t, this.Ke += t);
    }
    sr() {
      return { minValue: this.Ke, maxValue: this.Ze };
    }
    static er(t) {
      return null === t ? null : new _mt(t.minValue, t.maxValue);
    }
  };
  var wt = class _wt {
    constructor(t, i) {
      this.rr = t, this.hr = i || null;
    }
    ar() {
      return this.rr;
    }
    lr() {
      return this.hr;
    }
    sr() {
      return { priceRange: null === this.rr ? null : this.rr.sr(), margins: this.hr || void 0 };
    }
    static er(t) {
      return null === t ? null : new _wt(mt.er(t.priceRange), t.margins);
    }
  };
  var Mt = [2, 4, 8, 16, 32, 64, 128, 256, 512];
  var gt = "Custom series with conflation reducer must have a priceValueBuilder method";
  var bt = class extends ot {
    constructor(t, i) {
      super(t), this._r = i;
    }
    oe() {
      const t = this.re;
      t.It = false;
      const i = this._r.N();
      if (!this.ae.It() || !i.lineVisible) return;
      const n = this._r.ur();
      null !== n && (t.It = true, t.ut = n, t.R = i.color, t.ct = i.lineWidth, t.Zt = i.lineStyle, t.te = this._r.N().id);
    }
  };
  var St = class extends H {
    constructor(t, i) {
      super(), this.Te = t, this._r = i;
    }
    Yi(t, i, n) {
      t.It = false, i.It = false;
      const s = this._r.N(), e2 = s.axisLabelVisible, r2 = "" !== s.title, h2 = this.Te;
      if (!e2 || !h2.It()) return;
      const a2 = this._r.ur();
      if (null === a2) return;
      r2 && (i.ri = s.title, i.It = true), i.Ht = h2.Qt().Ut(a2 / h2.Ft().$t()), t.ri = this.cr(s.price), t.It = true;
      const l2 = this.Te.Qt().Xi().Z(s.axisLabelColor || s.color);
      n.G = l2.G;
      const o2 = s.axisLabelTextColor || l2.X;
      t.R = o2, i.R = o2, n.Ei = a2;
    }
    cr(t) {
      const i = this.Te.Lt();
      return null === i ? "" : this.Te.Ft().Ji(t, i.Wt);
    }
  };
  var xt = class {
    constructor(t, i) {
      this.Te = t, this.yn = i, this.dr = new bt(t, this), this.qs = new St(t, this), this.pr = new at(this.qs, t, t.Qt());
    }
    vr(t) {
      f(this.yn, t), this.kt(), this.Te.Qt().mr();
    }
    N() {
      return this.yn;
    }
    wr() {
      return this.dr;
    }
    Mr() {
      return this.pr;
    }
    gr() {
      return this.qs;
    }
    kt() {
      this.dr.kt(), this.qs.kt();
    }
    ur() {
      const t = this.Te, i = t.Ft();
      if (t.Qt().Et().Gi() || i.Gi()) return null;
      const n = t.Lt();
      return null === n ? null : i.Nt(this.yn.price, n.Wt);
    }
  };
  var Ct = class {
    constructor() {
      this.br = /* @__PURE__ */ new WeakMap();
    }
    Sr(t, i, n) {
      const s = 1 / i * n;
      if (t >= s) return 1;
      const e2 = s / t, r2 = Math.pow(2, Math.floor(Math.log2(e2)));
      return Math.min(r2, 512);
    }
    Cr(t, i, n, s = false, e2) {
      if (0 === t.length || i <= 1) return t;
      const r2 = this.yr(i);
      if (r2 <= 1) return t;
      const h2 = this.kr(t);
      let a2 = h2.Pr.get(r2);
      return void 0 !== a2 || (a2 = this.Tr(t, r2, n, s, e2, h2.Pr), h2.Pr.set(r2, a2)), a2;
    }
    Rr(t, i, n, s, e2 = false, r2) {
      if (n < 1 || 0 === t.length) return t;
      const h2 = this.kr(t), a2 = h2.Pr.get(n);
      if (!a2) return this.Cr(t, n, s, e2, r2);
      const l2 = this.Dr(t, i, n, a2, e2, s, r2);
      return h2.Pr.set(n, l2), l2;
    }
    yr(t) {
      if (t <= 2) return 2;
      for (const i of Mt) if (t <= i) return i;
      return 512;
    }
    Ir(t) {
      if (0 === t.length) return 0;
      const i = t[0], n = t[t.length - 1];
      return 31 * t.length + 17 * i.$n + 13 * n.$n;
    }
    Tr(t, i, n, s = false, e2, r2 = /* @__PURE__ */ new Map()) {
      if (2 === i) return this.Vr(t, 2, n, s, e2);
      const h2 = i / 2;
      let a2 = r2.get(h2);
      return a2 || (a2 = this.Tr(t, h2, n, s, e2, r2), r2.set(h2, a2)), this.Br(a2, n, s, e2);
    }
    Vr(t, i, n, s = false, e2) {
      const r2 = this.Er(t, i, n, s, e2);
      return this.Ar(r2, s);
    }
    Br(t, i, n = false, s) {
      const e2 = this.Er(t, 2, i, n, s);
      return this.Ar(e2, n);
    }
    Er(t, i, n, s = false, e2) {
      const r2 = [];
      for (let h2 = 0; h2 < t.length; h2 += i) {
        if (t.length - h2 >= i) {
          const i2 = this.Lr(t[h2], t[h2 + 1], n, s, e2);
          i2.zr = false, r2.push(i2);
        } else if (0 === r2.length) r2.push(this.Or(t[h2], true));
        else {
          const i2 = r2[r2.length - 1];
          r2[r2.length - 1] = this.Nr(i2, t[h2], n, s, e2);
        }
      }
      return r2;
    }
    Fr(t, i) {
      return (t ?? 1) + (i ?? 1);
    }
    Lr(t, i, n, s = false, e2) {
      if (!s || !n || !e2) {
        const n2 = t.Wt[1] > i.Wt[1] ? t.Wt[1] : i.Wt[1], s2 = t.Wt[2] < i.Wt[2] ? t.Wt[2] : i.Wt[2];
        return { Wr: t.$n, Hr: i.$n, Ur: t.wt, $r: i.wt, jr: t.Wt[0], qr: n2, Yr: s2, Kr: i.Wt[3], Zr: this.Fr(t.Zr, i.Zr), Gr: void 0, zr: false };
      }
      const r2 = n(this.Xr(t, e2), this.Xr(i, e2)), h2 = e2(r2), a2 = h2.length ? h2[h2.length - 1] : 0;
      return { Wr: t.$n, Hr: i.$n, Ur: t.wt, $r: i.wt, jr: t.Wt[0], qr: Math.max(t.Wt[1], a2), Yr: Math.min(t.Wt[2], a2), Kr: a2, Zr: this.Fr(t.Zr, i.Zr), Gr: r2, zr: false };
    }
    Nr(t, i, n, s = false, e2) {
      if (!s || !n || !e2) return { Wr: t.Wr, Hr: i.$n, Ur: t.Ur, $r: i.wt, jr: t.jr, qr: t.qr > i.Wt[1] ? t.qr : i.Wt[1], Yr: t.Yr < i.Wt[2] ? t.Yr : i.Wt[2], Kr: i.Wt[3], Zr: t.Zr + (i.Zr ?? 1), Gr: t.Gr, zr: false };
      const r2 = t.Gr, h2 = this.Xr(i, e2), a2 = r2 ? { data: r2, index: t.Wr, originalTime: t.Ur, time: t.Ur, priceValues: e2(r2) } : null, l2 = a2 ? n(a2, h2) : h2.data, o2 = a2 ? e2(l2) : h2.priceValues, _2 = o2.length ? o2[o2.length - 1] : 0;
      return { Wr: t.Wr, Hr: i.$n, Ur: t.Ur, $r: i.wt, jr: t.jr, qr: Math.max(t.qr, _2), Yr: Math.min(t.Yr, _2), Kr: _2, Zr: t.Zr + (i.Zr ?? 1), Gr: l2, zr: false };
    }
    Jr(t, i, n, s, e2, r2, h2 = false, a2) {
      const l2 = i === s ? e2 : t[i];
      if (n - i == 1) return this.Or(l2, true);
      const o2 = i + 1 === s ? e2 : t[i + 1];
      let _2 = this.Lr(l2, o2, r2, h2, a2);
      for (let l3 = i + 2; l3 < n; l3++) {
        const i2 = l3 === s ? e2 : t[l3];
        _2 = this.Nr(_2, i2, r2, h2, a2);
      }
      return _2;
    }
    Xr(t, i) {
      const n = t.ue ?? {};
      return { data: t.ue, index: t.$n, originalTime: t.Qr, time: t.wt, priceValues: i(n) };
    }
    th(t, i = false) {
      const n = true === i, s = !!t.Gr;
      return { ...{ $n: t.Wr, wt: t.Ur, Qr: t.Ur, Wt: [n ? t.Kr : t.jr, t.qr, t.Yr, t.Kr], Zr: t.Zr }, ue: n ? s ? t.Gr : { wt: t.Ur } : void 0 };
    }
    Ar(t, i = false) {
      return t.map((t2) => this.th(t2, i));
    }
    Dr(t, i, n, s, e2 = false, r2, h2) {
      if (0 === s.length) return s;
      const a2 = t.length - 1, l2 = Math.floor(a2 / n) * n;
      if (Math.min(l2 + n, t.length) - l2 < n && t.length > n) {
        const s2 = t.slice();
        return s2[s2.length - 1] = i, this.Cr(s2, n, r2, e2, h2);
      }
      if (Math.floor((a2 - 1) / n) === Math.floor(a2 / n) || 1 === s.length) {
        const o2 = Math.min(l2 + n, t.length), _2 = o2 - l2;
        if (_2 <= 0) return s;
        const u2 = 1 === _2 ? this.Or(l2 === a2 ? i : t[l2], true) : this.Jr(t, l2, o2, a2, i, r2, e2, h2);
        return s[s.length - 1] = this.th(u2, e2), s;
      }
      {
        const s2 = t.slice();
        return s2[s2.length - 1] = i, this.Cr(s2, n, r2, e2, h2);
      }
    }
    Or(t, i = false) {
      return { Wr: t.$n, Hr: t.$n, Ur: t.wt, $r: t.wt, jr: t.Wt[0], qr: t.Wt[1], Yr: t.Wt[2], Kr: t.Wt[3], Zr: t.Zr ?? 1, Gr: t.ue, zr: i };
    }
    kr(t) {
      const i = this.ih(t), n = this.Ir(t);
      return i.nh !== n && (i.Pr.clear(), i.nh = n), i;
    }
    ih(t) {
      let i = this.br.get(t);
      return void 0 === i && (i = { nh: this.Ir(t), Pr: /* @__PURE__ */ new Map() }, this.br.set(t, i)), i;
    }
  };
  var yt = class extends Y {
    constructor(t) {
      super(), this.sn = t;
    }
    Qt() {
      return this.sn;
    }
  };
  var kt = { Bar: (t, i, n, s) => {
    const e2 = i.upColor, r2 = i.downColor, h2 = u(t(n, s)), a2 = c(h2.Wt[0]) <= c(h2.Wt[3]);
    return { sh: h2.R ?? (a2 ? e2 : r2) };
  }, Candlestick: (t, i, n, s) => {
    const e2 = i.upColor, r2 = i.downColor, h2 = i.borderUpColor, a2 = i.borderDownColor, l2 = i.wickUpColor, o2 = i.wickDownColor, _2 = u(t(n, s)), d2 = c(_2.Wt[0]) <= c(_2.Wt[3]);
    return { sh: _2.R ?? (d2 ? e2 : r2), eh: _2.Ht ?? (d2 ? h2 : a2), rh: _2.hh ?? (d2 ? l2 : o2) };
  }, Custom: (t, i, n, s) => ({ sh: u(t(n, s)).R ?? i.color }), Area: (t, i, n, s) => {
    const e2 = u(t(n, s));
    return { sh: e2.vt ?? i.lineColor, vt: e2.vt ?? i.lineColor, ah: e2.ah ?? i.topColor, oh: e2.oh ?? i.bottomColor };
  }, Baseline: (t, i, n, s) => {
    const e2 = u(t(n, s));
    return { sh: e2.Wt[3] >= i.baseValue.price ? i.topLineColor : i.bottomLineColor, _h: e2._h ?? i.topLineColor, uh: e2.uh ?? i.bottomLineColor, dh: e2.dh ?? i.topFillColor1, fh: e2.fh ?? i.topFillColor2, ph: e2.ph ?? i.bottomFillColor1, mh: e2.mh ?? i.bottomFillColor2 };
  }, Line: (t, i, n, s) => {
    const e2 = u(t(n, s));
    return { sh: e2.R ?? i.color, vt: e2.R ?? i.color };
  }, Histogram: (t, i, n, s) => ({ sh: u(t(n, s)).R ?? i.color }) };
  var Pt = class {
    constructor(t) {
      this.wh = (t2, i) => void 0 !== i ? i.Wt : this.Te.Un().Mh(t2), this.Te = t, this.gh = kt[t.bh()];
    }
    Sh(t, i) {
      return this.gh(this.wh, this.Te.N(), t, i);
    }
  };
  function Tt(t, i, n, s, e2 = 0, r2 = i.length) {
    let h2 = r2 - e2;
    for (; 0 < h2; ) {
      const r3 = h2 >> 1, a2 = e2 + r3;
      s(i[a2], n) === t ? (e2 = a2 + 1, h2 -= r3 + 1) : h2 = r3;
    }
    return e2;
  }
  var Rt = Tt.bind(null, true);
  var Dt = Tt.bind(null, false);
  var It;
  !function(t) {
    t[t.NearestLeft = -1] = "NearestLeft", t[t.None = 0] = "None", t[t.NearestRight = 1] = "NearestRight";
  }(It || (It = {}));
  var Vt = 30;
  var Bt = class {
    constructor() {
      this.xh = [], this.Ch = /* @__PURE__ */ new Map(), this.yh = /* @__PURE__ */ new Map(), this.kh = [];
    }
    Ph() {
      return this.Th() > 0 ? this.xh[this.xh.length - 1] : null;
    }
    Rh() {
      return this.Th() > 0 ? this.Dh(0) : null;
    }
    Qn() {
      return this.Th() > 0 ? this.Dh(this.xh.length - 1) : null;
    }
    Th() {
      return this.xh.length;
    }
    Gi() {
      return 0 === this.Th();
    }
    ze(t) {
      return null !== this.Ih(t, 0);
    }
    Mh(t) {
      return this.Hn(t);
    }
    Hn(t, i = 0) {
      const n = this.Ih(t, i);
      return null === n ? null : { ...this.Vh(n), $n: this.Dh(n) };
    }
    Bh() {
      return this.xh;
    }
    Eh(t, i, n) {
      if (this.Gi()) return null;
      let s = null;
      for (const e2 of n) {
        s = Et(s, this.Ah(t, i, e2));
      }
      return s;
    }
    ht(t) {
      this.yh.clear(), this.Ch.clear(), this.xh = t, this.kh = t.map((t2) => t2.$n);
    }
    Lh() {
      return this.kh;
    }
    Dh(t) {
      return this.xh[t].$n;
    }
    Vh(t) {
      return this.xh[t];
    }
    Ih(t, i) {
      const n = this.zh(t);
      if (null === n && 0 !== i) switch (i) {
        case -1:
          return this.Oh(t);
        case 1:
          return this.Nh(t);
        default:
          throw new TypeError("Unknown search mode");
      }
      return n;
    }
    Oh(t) {
      let i = this.Fh(t);
      return i > 0 && (i -= 1), i !== this.xh.length && this.Dh(i) < t ? i : null;
    }
    Nh(t) {
      const i = this.Wh(t);
      return i !== this.xh.length && t < this.Dh(i) ? i : null;
    }
    zh(t) {
      const i = this.Fh(t);
      return i === this.xh.length || t < this.xh[i].$n ? null : i;
    }
    Fh(t) {
      return Rt(this.xh, t, (t2, i) => t2.$n < i);
    }
    Wh(t) {
      return Dt(this.xh, t, (t2, i) => t2.$n > i);
    }
    Hh(t, i, n) {
      let s = null;
      for (let e2 = t; e2 < i; e2++) {
        const t2 = this.xh[e2].Wt[n];
        Number.isNaN(t2) || (null === s ? s = { Uh: t2, $h: t2 } : (t2 < s.Uh && (s.Uh = t2), t2 > s.$h && (s.$h = t2)));
      }
      return s;
    }
    Ah(t, i, n) {
      if (this.Gi()) return null;
      let s = null;
      const e2 = u(this.Rh()), r2 = u(this.Qn()), h2 = Math.max(t, e2), a2 = Math.min(i, r2), l2 = Math.ceil(h2 / Vt) * Vt, o2 = Math.max(l2, Math.floor(a2 / Vt) * Vt);
      {
        const t2 = this.Fh(h2), e3 = this.Wh(Math.min(a2, l2, i));
        s = Et(s, this.Hh(t2, e3, n));
      }
      let _2 = this.Ch.get(n);
      void 0 === _2 && (_2 = /* @__PURE__ */ new Map(), this.Ch.set(n, _2));
      for (let t2 = Math.max(l2 + 1, h2); t2 < o2; t2 += Vt) {
        const i2 = Math.floor(t2 / Vt);
        let e3 = _2.get(i2);
        if (void 0 === e3) {
          const t3 = this.Fh(i2 * Vt), s2 = this.Wh((i2 + 1) * Vt - 1);
          e3 = this.Hh(t3, s2, n), _2.set(i2, e3);
        }
        s = Et(s, e3);
      }
      {
        const t2 = this.Fh(o2), i2 = this.Wh(a2);
        s = Et(s, this.Hh(t2, i2, n));
      }
      return s;
    }
  };
  function Et(t, i) {
    if (null === t) return i;
    if (null === i) return t;
    return { Uh: Math.min(t.Uh, i.Uh), $h: Math.max(t.$h, i.$h) };
  }
  function At() {
    return new Bt();
  }
  var Lt = { setLineStyle: a };
  var zt = class {
    constructor(t) {
      this.jh = t;
    }
    st(t, i, n) {
      this.jh.draw(t, Lt);
    }
    qh(t, i, n) {
      this.jh.drawBackground?.(t, Lt);
    }
  };
  var Ot = class {
    constructor(t) {
      this.Ls = null, this.Yh = t;
    }
    Tt() {
      const t = this.Yh.renderer();
      if (null === t) return null;
      if (this.Ls?.Kh === t) return this.Ls.Zh;
      const i = new zt(t);
      return this.Ls = { Kh: t, Zh: i }, i;
    }
    Gh() {
      return this.Yh.zOrder?.() ?? "normal";
    }
  };
  var Nt = class {
    constructor(t) {
      this.Xh = null, this.Jh = t;
    }
    Qh() {
      return this.Jh;
    }
    Nn() {
      this.Jh.updateAllViews?.();
    }
    jn() {
      const t = this.Jh.paneViews?.() ?? [];
      if (this.Xh?.Kh === t) return this.Xh.Zh;
      const i = t.map((t2) => new Ot(t2));
      return this.Xh = { Kh: t, Zh: i }, i;
    }
    Qs(t, i) {
      return this.Jh.hitTest?.(t, i) ?? null;
    }
  };
  var Ft = class extends Nt {
    cn() {
      return [];
    }
  };
  var Wt = class {
    constructor(t) {
      this.jh = t;
    }
    st(t, i, n) {
      this.jh.draw(t, Lt);
    }
    qh(t, i, n) {
      this.jh.drawBackground?.(t, Lt);
    }
  };
  var Ht = class {
    constructor(t) {
      this.Ls = null, this.Yh = t;
    }
    Tt() {
      const t = this.Yh.renderer();
      if (null === t) return null;
      if (this.Ls?.Kh === t) return this.Ls.Zh;
      const i = new Wt(t);
      return this.Ls = { Kh: t, Zh: i }, i;
    }
    Gh() {
      return this.Yh.zOrder?.() ?? "normal";
    }
  };
  function Ut(t) {
    return { ri: t.text(), Ei: t.coordinate(), Vi: t.fixedCoordinate?.(), R: t.textColor(), G: t.backColor(), It: t.visible?.() ?? true, pi: t.tickVisible?.() ?? true };
  }
  var $t = class {
    constructor(t, i) {
      this.Xt = new j(), this.ta = t, this.ia = i;
    }
    Tt() {
      return this.Xt.ht({ nn: this.ia.nn(), ...Ut(this.ta) }), this.Xt;
    }
  };
  var jt = class extends H {
    constructor(t, i) {
      super(), this.ta = t, this.Ki = i;
    }
    Yi(t, i, n) {
      const s = Ut(this.ta);
      n.G = s.G, t.R = s.R;
      const e2 = 2 / 12 * this.Ki.k();
      n.Ti = e2, n.Ri = e2, n.Ei = s.Ei, n.Vi = s.Vi, t.ri = s.ri, t.It = s.It, t.pi = s.pi;
    }
  };
  var qt = class extends Nt {
    constructor(t, i) {
      super(t), this.na = null, this.sa = null, this.ea = null, this.ra = null, this.Te = i;
    }
    dn() {
      const t = this.Jh.timeAxisViews?.() ?? [];
      if (this.na?.Kh === t) return this.na.Zh;
      const i = this.Te.Qt().Et(), n = t.map((t2) => new $t(t2, i));
      return this.na = { Kh: t, Zh: n }, n;
    }
    qn() {
      const t = this.Jh.priceAxisViews?.() ?? [];
      if (this.sa?.Kh === t) return this.sa.Zh;
      const i = this.Te.Ft(), n = t.map((t2) => new jt(t2, i));
      return this.sa = { Kh: t, Zh: n }, n;
    }
    ha() {
      const t = this.Jh.priceAxisPaneViews?.() ?? [];
      if (this.ea?.Kh === t) return this.ea.Zh;
      const i = t.map((t2) => new Ht(t2));
      return this.ea = { Kh: t, Zh: i }, i;
    }
    aa() {
      const t = this.Jh.timeAxisPaneViews?.() ?? [];
      if (this.ra?.Kh === t) return this.ra.Zh;
      const i = t.map((t2) => new Ht(t2));
      return this.ra = { Kh: t, Zh: i }, i;
    }
    la(t, i) {
      return this.Jh.autoscaleInfo?.(t, i) ?? null;
    }
  };
  function Yt(t, i, n, s) {
    t.forEach((t2) => {
      i(t2).forEach((t3) => {
        t3.Gh() === n && s.push(t3);
      });
    });
  }
  function Kt(t) {
    return t.jn();
  }
  function Zt(t) {
    return t.ha();
  }
  function Gt(t) {
    return t.aa();
  }
  var Xt = ["Area", "Line", "Baseline"];
  var Jt = class extends yt {
    constructor(t, i, n, s, e2) {
      super(t), this.qt = At(), this.dr = new ft(this), this.oa = [], this._a = new _t(this), this.ua = null, this.ca = null, this.da = null, this.fa = [], this.pa = new Ct(), this.va = /* @__PURE__ */ new Map(), this.ma = null, this.yn = n, this.wa = i;
      const r2 = new pt(this);
      if (this.mn = [r2], this.pr = new at(r2, this, t), Xt.includes(this.wa) && (this.ua = new dt(this)), this.Ma(), this.Yh = s(this, this.Qt(), e2), "Custom" === this.wa) {
        const t2 = this.Yh;
        t2.ga && this.ba(t2.ga);
      }
    }
    m() {
      null !== this.da && clearTimeout(this.da);
    }
    We(t) {
      return this.yn.priceLineColor || t;
    }
    Ae(t) {
      const i = { Le: true }, n = this.Ft();
      if (this.Qt().Et().Gi() || n.Gi() || this.qt.Gi()) return i;
      const s = this.Qt().Et().Ee(), e2 = this.Lt();
      if (null === s || null === e2) return i;
      let r2, h2;
      if (t) {
        const t2 = this.qt.Ph();
        if (null === t2) return i;
        r2 = t2, h2 = t2.$n;
      } else {
        const t2 = this.qt.Hn(s.bi(), -1);
        if (null === t2) return i;
        if (r2 = this.qt.Mh(t2.$n), null === r2) return i;
        h2 = t2.$n;
      }
      const a2 = r2.Wt[3], l2 = this.Sa().Sh(h2, { Wt: r2 }), o2 = n.Nt(a2, e2.Wt);
      return { Le: false, Mt: a2, ri: n.Ji(a2, e2.Wt), qe: n.xa(a2), Ye: n.Ca(a2, e2.Wt), R: l2.sh, Ei: o2, $n: h2 };
    }
    Sa() {
      return null !== this.ca || (this.ca = new Pt(this)), this.ca;
    }
    N() {
      return this.yn;
    }
    vr(t) {
      const i = this.Qt(), { priceScaleId: n, visible: s, priceFormat: e2 } = t;
      void 0 !== n && n !== this.yn.priceScaleId && i.ya(this, n), void 0 !== s && s !== this.yn.visible && i.ka();
      const r2 = void 0 !== t.conflationThresholdFactor;
      f(this.yn, t), r2 && (this.va.clear(), this.Qt().mr()), void 0 !== e2 && (this.Ma(), i.Pa()), i.Ta(this), i.Ra(), this.Yh.kt("options");
    }
    ht(t, i) {
      this.qt.ht(t), this.va.clear();
      const n = this.Qt().Et().N();
      n.enableConflation && n.precomputeConflationOnInit && this.Da(n.precomputeConflationPriority), this.Yh.kt("data"), null !== this.ua && (i && i.Ia ? this.ua.De() : 0 === t.length && this.ua.Re());
      const s = this.Qt().Ks(this);
      this.Qt().Va(s), this.Qt().Ta(this), this.Qt().Ra(), this.Qt().mr();
    }
    Ba(t) {
      const i = new xt(this, t);
      return this.oa.push(i), this.Qt().Ta(this), i;
    }
    Ea(t) {
      const i = this.oa.indexOf(t);
      -1 !== i && this.oa.splice(i, 1), this.Qt().Ta(this);
    }
    Aa() {
      return this.oa;
    }
    bh() {
      return this.wa;
    }
    Lt() {
      const t = this.La();
      return null === t ? null : { Wt: t.Wt[3], za: t.wt };
    }
    La() {
      const t = this.Qt().Et().Ee();
      if (null === t) return null;
      const i = t.Oa();
      return this.qt.Hn(i, 1);
    }
    Un() {
      return this.qt;
    }
    ba(t) {
      this.ma = t, this.va.clear();
    }
    Na() {
      return !!this.Qt().Et().N().enableConflation && this.Fa() > 1;
    }
    Rr(t) {
      if (!this.Na()) return;
      const i = this.Fa();
      if (!this.va.has(i)) return;
      const n = "Custom" === this.wa, s = n && this.ma || void 0, e2 = n && this.Yh.Wa ? (t2) => {
        const i2 = t2, n2 = this.Yh.Wa(i2);
        return Array.isArray(n2) ? n2 : ["number" == typeof n2 ? n2 : 0];
      } : void 0, r2 = this.pa.Rr(this.qt.Bh(), t, i, s, n, e2), h2 = At();
      h2.ht(r2), this.va.set(i, h2);
    }
    Ha() {
      const t = this.Qt().Et().N().enableConflation;
      if ("Custom" === this.wa && null === this.ma) return this.qt;
      if (!t) return this.qt;
      const i = this.Fa(), n = this.va.get(i);
      if (n) return n;
      this.Ua(i);
      return this.va.get(i) ?? this.qt;
    }
    $a(t) {
      const i = this.qt.Mh(t);
      return null === i ? null : "Bar" === this.wa || "Candlestick" === this.wa || "Custom" === this.wa ? { jr: i.Wt[0], qr: i.Wt[1], Yr: i.Wt[2], Kr: i.Wt[3] } : i.Wt[3];
    }
    ja(t) {
      const i = [];
      Yt(this.fa, Kt, "top", i);
      const n = this.ua;
      return null !== n && n.It() ? (null === this.da && n.Ve() && (this.da = setTimeout(() => {
        this.da = null, this.Qt().qa();
      }, 0)), n.Ie(), i.unshift(n), i) : i;
    }
    jn() {
      const t = [];
      this.Ya() || t.push(this._a), t.push(this.Yh, this.dr);
      const i = this.oa.map((t2) => t2.wr());
      return t.push(...i), Yt(this.fa, Kt, "normal", t), t;
    }
    Ka() {
      return this.Za(Kt, "bottom");
    }
    Ga(t) {
      return this.Za(Zt, t);
    }
    Xa(t) {
      return this.Za(Gt, t);
    }
    Ja(t, i) {
      return this.fa.map((n) => n.Qs(t, i)).filter((t2) => null !== t2);
    }
    cn() {
      return [this.pr, ...this.oa.map((t) => t.Mr())];
    }
    qn(t, i) {
      if (i !== this.hn && !this.Ya()) return [];
      const n = [...this.mn];
      for (const t2 of this.oa) n.push(t2.gr());
      return this.fa.forEach((t2) => {
        n.push(...t2.qn());
      }), n;
    }
    dn() {
      const t = [];
      return this.fa.forEach((i) => {
        t.push(...i.dn());
      }), t;
    }
    la(t, i) {
      if (void 0 !== this.yn.autoscaleInfoProvider) {
        const n = this.yn.autoscaleInfoProvider(() => {
          const n2 = this.Qa(t, i);
          return null === n2 ? null : n2.sr();
        });
        return wt.er(n);
      }
      return this.Qa(t, i);
    }
    Kh() {
      const t = this.yn.priceFormat;
      return t.base ?? 1 / t.minMove;
    }
    tl() {
      return this.il;
    }
    Nn() {
      this.Yh.kt();
      for (const t of this.mn) t.kt();
      for (const t of this.oa) t.kt();
      this.dr.kt(), this._a.kt(), this.ua?.kt(), this.fa.forEach((t) => t.Nn());
    }
    Ft() {
      return u(super.Ft());
    }
    At(t) {
      if (!(("Line" === this.wa || "Area" === this.wa || "Baseline" === this.wa) && this.yn.crosshairMarkerVisible)) return null;
      const i = this.qt.Mh(t);
      if (null === i) return null;
      return { Mt: i.Wt[3], ft: this.nl(), Ht: this.sl(), Ot: this.el(), zt: this.rl(t) };
    }
    He() {
      return this.yn.title;
    }
    It() {
      return this.yn.visible;
    }
    hl(t) {
      this.fa.push(new qt(t, this));
    }
    al(t) {
      this.fa = this.fa.filter((i) => i.Qh() !== t);
    }
    ll() {
      if ("Custom" === this.wa) return (t) => this.Yh.Wa(t);
    }
    ol() {
      if ("Custom" === this.wa) return (t) => this.Yh._l(t);
    }
    ul() {
      return this.qt.Lh();
    }
    Ya() {
      return !G(this.Ft().cl());
    }
    Qa(t, i) {
      if (!v(t) || !v(i) || this.qt.Gi()) return null;
      const n = "Line" === this.wa || "Area" === this.wa || "Baseline" === this.wa || "Histogram" === this.wa ? [3] : [2, 1], s = this.qt.Eh(t, i, n);
      let e2 = null !== s ? new mt(s.Uh, s.$h) : null, r2 = null;
      if ("Histogram" === this.bh()) {
        const t2 = this.yn.base, i2 = new mt(t2, t2);
        e2 = null !== e2 ? e2.Ss(i2) : i2;
      }
      return this.fa.forEach((n2) => {
        const s2 = n2.la(t, i);
        if (s2?.priceRange) {
          const t2 = new mt(s2.priceRange.minValue, s2.priceRange.maxValue);
          e2 = null !== e2 ? e2.Ss(t2) : t2;
        }
        s2?.margins && (r2 = s2.margins);
      }), new wt(e2, r2);
    }
    nl() {
      switch (this.wa) {
        case "Line":
        case "Area":
        case "Baseline":
          return this.yn.crosshairMarkerRadius;
      }
      return 0;
    }
    sl() {
      switch (this.wa) {
        case "Line":
        case "Area":
        case "Baseline": {
          const t = this.yn.crosshairMarkerBorderColor;
          if (0 !== t.length) return t;
        }
      }
      return null;
    }
    el() {
      switch (this.wa) {
        case "Line":
        case "Area":
        case "Baseline":
          return this.yn.crosshairMarkerBorderWidth;
      }
      return 0;
    }
    rl(t) {
      switch (this.wa) {
        case "Line":
        case "Area":
        case "Baseline": {
          const t2 = this.yn.crosshairMarkerBackgroundColor;
          if (0 !== t2.length) return t2;
        }
      }
      return this.Sa().Sh(t).sh;
    }
    Ma() {
      switch (this.yn.priceFormat.type) {
        case "custom": {
          const t = this.yn.priceFormat.formatter;
          this.il = { format: t, formatTickmarks: this.yn.priceFormat.tickmarksFormatter ?? ((i) => i.map(t)) };
          break;
        }
        case "volume":
          this.il = new st(this.yn.priceFormat.precision);
          break;
        case "percent":
          this.il = new nt(this.yn.priceFormat.precision);
          break;
        default: {
          const t = Math.pow(10, this.yn.priceFormat.precision);
          this.il = new it(t, this.yn.priceFormat.minMove * t);
        }
      }
      null !== this.hn && this.hn.dl();
    }
    Za(t, i) {
      const n = [];
      return Yt(this.fa, t, i, n), n;
    }
    Fa() {
      const { fl: t, pl: i, vl: n } = this.ml();
      return this.pa.Sr(t, i, n);
    }
    ml() {
      const t = this.Qt().Et(), i = t.fl(), n = window.devicePixelRatio || 1, s = t.N().conflationThresholdFactor;
      return { fl: i, pl: n, vl: this.yn.conflationThresholdFactor ?? s ?? 1 };
    }
    wl(t) {
      const i = this.qt.Bh();
      let n;
      if ("Custom" === this.wa && null !== this.ma) {
        const s2 = this.ll();
        if (!s2) throw new Error(gt);
        n = this.pa.Cr(i, t, this.ma, true, (t2) => s2(t2));
      } else n = this.pa.Cr(i, t);
      const s = At();
      return s.ht(n), s;
    }
    Ua(t) {
      const i = this.wl(t);
      this.va.set(t, i);
    }
    Da(t) {
      if ("Custom" === this.wa && (null === this.ma || !this.ll())) return;
      this.va.clear();
      const i = this.Qt().Et().Ml();
      for (const n of i) {
        const i2 = () => {
          this.gl(n);
        }, s = "object" == typeof window && window || "object" == typeof self && self;
        s?.Sl?.bl ? s.Sl.bl(() => {
          i2();
        }, { se: t }) : Promise.resolve().then(() => i2());
      }
    }
    gl(t) {
      if (this.va.has(t)) return;
      if (0 === this.qt.Bh().length) return;
      const i = this.wl(t);
      this.va.set(t, i);
    }
  };
  var Qt = [3];
  var ti = [0, 1, 2, 3];
  var ii = class {
    constructor(t) {
      this.yn = t;
    }
    xl(t, i, n) {
      let s = t;
      if (0 === this.yn.mode) return s;
      const e2 = n.Pn(), r2 = e2.Lt();
      if (null === r2) return s;
      const h2 = e2.Nt(t, r2), a2 = n.Cl().filter((t2) => t2 instanceof Jt).reduce((t2, s2) => {
        if (n.Zs(s2) || !s2.It()) return t2;
        const e3 = s2.Ft(), r3 = s2.Un();
        if (e3.Gi() || !r3.ze(i)) return t2;
        const h3 = r3.Mh(i);
        if (null === h3) return t2;
        const a3 = c(s2.Lt()), l3 = 3 === this.yn.mode ? ti : Qt;
        return t2.concat(l3.map((t3) => e3.Nt(h3.Wt[t3], a3.Wt)));
      }, []);
      if (0 === a2.length) return s;
      a2.sort((t2, i2) => Math.abs(t2 - h2) - Math.abs(i2 - h2));
      const l2 = a2[0];
      return s = e2.Tn(l2, r2), s;
    }
  };
  function ni(t, i, n) {
    return Math.min(Math.max(t, i), n);
  }
  function si(t, i, n) {
    return i - t <= n;
  }
  function ei(t) {
    const i = Math.ceil(t);
    return i % 2 == 0 ? i - 1 : i;
  }
  var ri = class extends R {
    constructor() {
      super(...arguments), this.qt = null;
    }
    ht(t) {
      this.qt = t;
    }
    et({ context: t, bitmapSize: i, horizontalPixelRatio: n, verticalPixelRatio: s }) {
      if (null === this.qt) return;
      const e2 = Math.max(1, Math.floor(n));
      t.lineWidth = e2, function(t2, i2) {
        t2.save(), t2.lineWidth % 2 && t2.translate(0.5, 0.5), i2(), t2.restore();
      }(t, () => {
        const r2 = u(this.qt);
        if (r2.yl) {
          t.strokeStyle = r2.kl, a(t, r2.Pl), t.beginPath();
          for (const s2 of r2.Tl) {
            const r3 = Math.round(s2.Rl * n);
            t.moveTo(r3, -e2), t.lineTo(r3, i.height + e2);
          }
          t.stroke();
        }
        if (r2.Dl) {
          t.strokeStyle = r2.Il, a(t, r2.Vl), t.beginPath();
          for (const n2 of r2.Bl) {
            const r3 = Math.round(n2.Rl * s);
            t.moveTo(-e2, r3), t.lineTo(i.width + e2, r3);
          }
          t.stroke();
        }
      });
    }
  };
  var hi = class {
    constructor(t) {
      this.Xt = new ri(), this.xt = true, this.yt = t;
    }
    kt() {
      this.xt = true;
    }
    Tt() {
      if (this.xt) {
        const t = this.yt.Qt().N().grid, i = { Dl: t.horzLines.visible, yl: t.vertLines.visible, Il: t.horzLines.color, kl: t.vertLines.color, Vl: t.horzLines.style, Pl: t.vertLines.style, Bl: this.yt.Pn().El(), Tl: (this.yt.Qt().Et().El() || []).map((t2) => ({ Rl: t2.coord })) };
        this.Xt.ht(i), this.xt = false;
      }
      return this.Xt;
    }
  };
  var ai = class {
    constructor(t) {
      this.Yh = new hi(t);
    }
    wr() {
      return this.Yh;
    }
  };
  var li = { Al: 4, Ll: 1e-4 };
  function oi(t, i) {
    const n = 100 * (t - i) / i;
    return i < 0 ? -n : n;
  }
  function _i(t, i) {
    const n = oi(t.Je(), i), s = oi(t.Qe(), i);
    return new mt(n, s);
  }
  function ui(t, i) {
    const n = 100 * (t - i) / i + 100;
    return i < 0 ? -n : n;
  }
  function ci(t, i) {
    const n = ui(t.Je(), i), s = ui(t.Qe(), i);
    return new mt(n, s);
  }
  function di(t, i) {
    const n = Math.abs(t);
    if (n < 1e-15) return 0;
    const s = Math.log10(n + i.Ll) + i.Al;
    return t < 0 ? -s : s;
  }
  function fi(t, i) {
    const n = Math.abs(t);
    if (n < 1e-15) return 0;
    const s = Math.pow(10, n - i.Al) - i.Ll;
    return t < 0 ? -s : s;
  }
  function pi(t, i) {
    if (null === t) return null;
    const n = di(t.Je(), i), s = di(t.Qe(), i);
    return new mt(n, s);
  }
  function vi(t, i) {
    if (null === t) return null;
    const n = fi(t.Je(), i), s = fi(t.Qe(), i);
    return new mt(n, s);
  }
  function mi(t) {
    if (null === t) return li;
    const i = Math.abs(t.Qe() - t.Je());
    if (i >= 1 || i < 1e-15) return li;
    const n = Math.ceil(Math.abs(Math.log10(i))), s = li.Al + n;
    return { Al: s, Ll: 1 / Math.pow(10, s) };
  }
  var wi = class {
    constructor(t, i) {
      if (this.zl = t, this.Ol = i, function(t2) {
        if (t2 < 0) return false;
        if (t2 > 1e18) return true;
        for (let i2 = t2; i2 > 1; i2 /= 10) if (i2 % 10 != 0) return false;
        return true;
      }(this.zl)) this.Nl = [2, 2.5, 2];
      else {
        this.Nl = [];
        for (let t2 = this.zl; 1 !== t2; ) {
          if (t2 % 2 == 0) this.Nl.push(2), t2 /= 2;
          else {
            if (t2 % 5 != 0) throw new Error("unexpected base");
            this.Nl.push(2, 2.5), t2 /= 5;
          }
          if (this.Nl.length > 100) throw new Error("something wrong with base");
        }
      }
    }
    Fl(t, i, n) {
      const s = 0 === this.zl ? 0 : 1 / this.zl;
      let e2 = Math.pow(10, Math.max(0, Math.ceil(Math.log10(t - i)))), r2 = 0, h2 = this.Ol[0];
      for (; ; ) {
        const t2 = si(e2, s, 1e-14) && e2 > s + 1e-14, i2 = si(e2, n * h2, 1e-14), a3 = si(e2, 1, 1e-14);
        if (!(t2 && i2 && a3)) break;
        e2 /= h2, h2 = this.Ol[++r2 % this.Ol.length];
      }
      if (e2 <= s + 1e-14 && (e2 = s), e2 = Math.max(1, e2), this.Nl.length > 0 && (a2 = e2, l2 = 1, o2 = 1e-14, Math.abs(a2 - l2) < o2)) for (r2 = 0, h2 = this.Nl[0]; si(e2, n * h2, 1e-14) && e2 > s + 1e-14; ) e2 /= h2, h2 = this.Nl[++r2 % this.Nl.length];
      var a2, l2, o2;
      return e2;
    }
  };
  var Mi = class {
    constructor(t, i, n, s) {
      this.Wl = [], this.Ki = t, this.zl = i, this.Hl = n, this.Ul = s;
    }
    Fl(t, i) {
      if (t < i) throw new Error("high < low");
      const n = this.Ki.$t(), s = (t - i) * this.$l() / n, e2 = new wi(this.zl, [2, 2.5, 2]), r2 = new wi(this.zl, [2, 2, 2.5]), h2 = new wi(this.zl, [2.5, 2, 2]), a2 = [];
      return a2.push(e2.Fl(t, i, s), r2.Fl(t, i, s), h2.Fl(t, i, s)), function(t2) {
        if (t2.length < 1) throw Error("array is empty");
        let i2 = t2[0];
        for (let n2 = 1; n2 < t2.length; ++n2) t2[n2] < i2 && (i2 = t2[n2]);
        return i2;
      }(a2);
    }
    jl() {
      const t = this.Ki, i = t.Lt();
      if (null === i) return void (this.Wl = []);
      const n = t.$t(), s = this.Hl(n - 1, i), e2 = this.Hl(0, i), r2 = this.Ki.N().entireTextOnly ? this.ql() / 2 : 0, h2 = r2, a2 = n - 1 - r2, l2 = Math.max(s, e2), o2 = Math.min(s, e2);
      if (l2 === o2) return void (this.Wl = []);
      const _2 = this.Fl(l2, o2);
      if (this.Yl(i, _2, l2, o2, h2, a2), t.Kl() && this.Zl(_2, o2, l2)) {
        const t2 = this.Ki.Gl();
        this.Xl(i, _2, h2, a2, t2, 2 * t2);
      }
      const u2 = this.Wl.map((t2) => t2.Jl), c2 = this.Ki.Ql(u2);
      for (let t2 = 0; t2 < this.Wl.length; t2++) this.Wl[t2].io = c2[t2];
    }
    El() {
      return this.Wl;
    }
    ql() {
      return this.Ki.k();
    }
    $l() {
      return Math.ceil(this.ql() * this.Ki.N().tickMarkDensity);
    }
    Yl(t, i, n, s, e2, r2) {
      const h2 = this.Wl, a2 = this.Ki;
      let l2 = n % i;
      l2 += l2 < 0 ? i : 0;
      const o2 = n >= s ? 1 : -1;
      let _2 = null, u2 = 0;
      for (let c2 = n - l2; c2 > s; c2 -= i) {
        const n2 = this.Ul(c2, t, true);
        null !== _2 && Math.abs(n2 - _2) < this.$l() || (n2 < e2 || n2 > r2 || (u2 < h2.length ? (h2[u2].Rl = n2, h2[u2].io = a2.no(c2), h2[u2].Jl = c2) : h2.push({ Rl: n2, io: a2.no(c2), Jl: c2 }), u2++, _2 = n2, a2.so() && (i = this.Fl(c2 * o2, s))));
      }
      h2.length = u2;
    }
    Xl(t, i, n, s, e2, r2) {
      const h2 = this.Wl, a2 = this.eo(t, n, e2, r2), l2 = this.eo(t, s, -r2, -e2), o2 = this.Ul(0, t, true) - this.Ul(i, t, true);
      h2.length > 0 && h2[0].Rl - a2.Rl < o2 / 2 && h2.shift(), h2.length > 0 && l2.Rl - h2[h2.length - 1].Rl < o2 / 2 && h2.pop(), h2.unshift(a2), h2.push(l2);
    }
    eo(t, i, n, s) {
      const e2 = (n + s) / 2, r2 = this.Hl(i + n, t), h2 = this.Hl(i + s, t), a2 = Math.min(r2, h2), l2 = Math.max(r2, h2), o2 = Math.max(0.1, this.Fl(l2, a2)), _2 = this.Hl(i + e2, t), u2 = _2 - _2 % o2, c2 = this.Ul(u2, t, true);
      return { io: this.Ki.no(u2), Rl: c2, Jl: u2 };
    }
    Zl(t, i, n) {
      let s = c(this.Ki.ar());
      return this.Ki.so() && (s = vi(s, this.Ki.ro())), s.Je() - i < t && n - s.Qe() < t;
    }
  };
  function gi(t) {
    return t.slice().sort((t2, i) => u(t2.ln()) - u(i.ln()));
  }
  var bi;
  !function(t) {
    t[t.Normal = 0] = "Normal", t[t.Logarithmic = 1] = "Logarithmic", t[t.Percentage = 2] = "Percentage", t[t.IndexedTo100 = 3] = "IndexedTo100";
  }(bi || (bi = {}));
  var Si = new nt();
  var xi = new it(100, 1);
  var Ci = class {
    constructor(t, i, n, s, e2) {
      this.ho = 0, this.ao = null, this.rr = null, this.lo = null, this.oo = { _o: false, uo: null }, this.co = false, this.do = 0, this.fo = 0, this.po = new d(), this.vo = new d(), this.mo = [], this.wo = null, this.Mo = null, this.bo = null, this.So = null, this.xo = null, this.il = xi, this.Co = mi(null), this.yo = t, this.yn = i, this.ko = n, this.Po = s, this.To = e2, this.Ro = new Mi(this, 100, this.Do.bind(this), this.Io.bind(this));
    }
    cl() {
      return this.yo;
    }
    N() {
      return this.yn;
    }
    vr(t) {
      if (f(this.yn, t), this.dl(), void 0 !== t.mode && this.Vo({ _e: t.mode }), void 0 !== t.scaleMargins) {
        const i = _(t.scaleMargins.top), n = _(t.scaleMargins.bottom);
        if (i < 0 || i > 1) throw new Error(`Invalid top margin - expect value between 0 and 1, given=${i}`);
        if (n < 0 || n > 1) throw new Error(`Invalid bottom margin - expect value between 0 and 1, given=${n}`);
        if (i + n > 1) throw new Error(`Invalid margins - sum of margins must be less than 1, given=${i + n}`);
        this.Bo(), this.bo = null;
      }
    }
    Eo() {
      return this.yn.autoScale;
    }
    Ao() {
      return this.co;
    }
    so() {
      return 1 === this.yn.mode;
    }
    je() {
      return 2 === this.yn.mode;
    }
    Lo() {
      return 3 === this.yn.mode;
    }
    ro() {
      return this.Co;
    }
    _e() {
      return { hs: this.yn.autoScale, zo: this.yn.invertScale, _e: this.yn.mode };
    }
    Vo(t) {
      const i = this._e();
      let n = null;
      void 0 !== t.hs && (this.yn.autoScale = t.hs), void 0 !== t._e && (this.yn.mode = t._e, 2 !== t._e && 3 !== t._e || (this.yn.autoScale = true), this.oo._o = false), 1 === i._e && t._e !== i._e && (!function(t2, i2) {
        if (null === t2) return false;
        const n2 = fi(t2.Je(), i2), s2 = fi(t2.Qe(), i2);
        return isFinite(n2) && isFinite(s2);
      }(this.rr, this.Co) ? this.yn.autoScale = true : (n = vi(this.rr, this.Co), null !== n && this.Oo(n))), 1 === t._e && t._e !== i._e && (n = pi(this.rr, this.Co), null !== n && this.Oo(n));
      const s = i._e !== this.yn.mode;
      s && (2 === i._e || this.je()) && this.dl(), s && (3 === i._e || this.Lo()) && this.dl(), void 0 !== t.zo && i.zo !== t.zo && (this.yn.invertScale = t.zo, this.No()), this.vo.p(i, this._e());
    }
    Fo() {
      return this.vo;
    }
    k() {
      return this.ko.fontSize;
    }
    $t() {
      return this.ho;
    }
    Wo(t) {
      this.ho !== t && (this.ho = t, this.Bo(), this.bo = null);
    }
    Ho() {
      if (this.ao) return this.ao;
      const t = this.$t() - this.Uo() - this.$o();
      return this.ao = t, t;
    }
    ar() {
      return this.jo(), this.rr;
    }
    Oo(t, i) {
      const n = this.rr;
      (i || null === n && null !== t || null !== n && !n.Ge(t)) && (this.bo = null, this.rr = t);
    }
    qo(t) {
      this.Oo(t), this.Yo(null !== t);
    }
    Gi() {
      return this.jo(), 0 === this.ho || !this.rr || this.rr.Gi();
    }
    Ko(t) {
      return this.zo() ? t : this.$t() - 1 - t;
    }
    Nt(t, i) {
      return this.je() ? t = oi(t, i) : this.Lo() && (t = ui(t, i)), this.Io(t, i);
    }
    Zo(t, i, n) {
      this.jo();
      const s = this.$o(), e2 = u(this.ar()), r2 = e2.Je(), h2 = e2.Qe(), a2 = this.Ho() - 1, l2 = this.zo(), o2 = a2 / (h2 - r2), _2 = void 0 === n ? 0 : n.from, c2 = void 0 === n ? t.length : n.to, d2 = this.Go();
      for (let n2 = _2; n2 < c2; n2++) {
        const e3 = t[n2], h3 = e3.Mt;
        if (isNaN(h3)) continue;
        let a3 = h3;
        null !== d2 && (a3 = d2(e3.Mt, i));
        const _3 = s + o2 * (a3 - r2), u2 = l2 ? _3 : this.ho - 1 - _3;
        e3.ut = u2;
      }
    }
    Xo(t, i, n) {
      this.jo();
      const s = this.$o(), e2 = u(this.ar()), r2 = e2.Je(), h2 = e2.Qe(), a2 = this.Ho() - 1, l2 = this.zo(), o2 = a2 / (h2 - r2), _2 = void 0 === n ? 0 : n.from, c2 = void 0 === n ? t.length : n.to, d2 = this.Go();
      for (let n2 = _2; n2 < c2; n2++) {
        const e3 = t[n2];
        let h3 = e3.jr, a3 = e3.qr, _3 = e3.Yr, u2 = e3.Kr;
        null !== d2 && (h3 = d2(e3.jr, i), a3 = d2(e3.qr, i), _3 = d2(e3.Yr, i), u2 = d2(e3.Kr, i));
        let c3 = s + o2 * (h3 - r2), f2 = l2 ? c3 : this.ho - 1 - c3;
        e3.Jo = f2, c3 = s + o2 * (a3 - r2), f2 = l2 ? c3 : this.ho - 1 - c3, e3.Qo = f2, c3 = s + o2 * (_3 - r2), f2 = l2 ? c3 : this.ho - 1 - c3, e3.t_ = f2, c3 = s + o2 * (u2 - r2), f2 = l2 ? c3 : this.ho - 1 - c3, e3.i_ = f2;
      }
    }
    Tn(t, i) {
      const n = this.Do(t, i);
      return this.n_(n, i);
    }
    n_(t, i) {
      let n = t;
      return this.je() ? n = function(t2, i2) {
        return i2 < 0 && (t2 = -t2), t2 / 100 * i2 + i2;
      }(n, i) : this.Lo() && (n = function(t2, i2) {
        return t2 -= 100, i2 < 0 && (t2 = -t2), t2 / 100 * i2 + i2;
      }(n, i)), n;
    }
    Cl() {
      return this.mo;
    }
    Dt() {
      return this.Mo || (this.Mo = gi(this.mo)), this.Mo;
    }
    s_(t) {
      -1 === this.mo.indexOf(t) && (this.mo.push(t), this.dl(), this.e_());
    }
    r_(t) {
      const i = this.mo.indexOf(t);
      if (-1 === i) throw new Error("source is not attached to scale");
      this.mo.splice(i, 1), 0 === this.mo.length && (this.Vo({ hs: true }), this.Oo(null)), this.dl(), this.e_();
    }
    Lt() {
      let t = null;
      for (const i of this.mo) {
        const n = i.Lt();
        null !== n && ((null === t || n.za < t.za) && (t = n));
      }
      return null === t ? null : t.Wt;
    }
    zo() {
      return this.yn.invertScale;
    }
    El() {
      const t = null === this.Lt();
      if (null !== this.bo && (t || this.bo.h_ === t)) return this.bo.El;
      this.Ro.jl();
      const i = this.Ro.El();
      return this.bo = { El: i, h_: t }, this.po.p(), i;
    }
    a_() {
      return this.po;
    }
    l_(t) {
      this.je() || this.Lo() || null === this.So && null === this.lo && (this.Gi() || (this.So = this.ho - t, this.lo = u(this.ar()).Xe()));
    }
    o_(t) {
      if (this.je() || this.Lo()) return;
      if (null === this.So) return;
      this.Vo({ hs: false }), (t = this.ho - t) < 0 && (t = 0);
      let i = (this.So + 0.2 * (this.ho - 1)) / (t + 0.2 * (this.ho - 1));
      const n = u(this.lo).Xe();
      i = Math.max(i, 0.1), n.ir(i), this.Oo(n);
    }
    __() {
      this.je() || this.Lo() || (this.So = null, this.lo = null);
    }
    u_(t) {
      this.Eo() || null === this.xo && null === this.lo && (this.Gi() || (this.xo = t, this.lo = u(this.ar()).Xe()));
    }
    c_(t) {
      if (this.Eo()) return;
      if (null === this.xo) return;
      const i = u(this.ar()).tr() / (this.Ho() - 1);
      let n = t - this.xo;
      this.zo() && (n *= -1);
      const s = n * i, e2 = u(this.lo).Xe();
      e2.nr(s), this.Oo(e2, true), this.bo = null;
    }
    d_() {
      this.Eo() || null !== this.xo && (this.xo = null, this.lo = null);
    }
    tl() {
      return this.il || this.dl(), this.il;
    }
    Ji(t, i) {
      switch (this.yn.mode) {
        case 2:
          return this.f_(oi(t, i));
        case 3:
          return this.tl().format(ui(t, i));
        default:
          return this.cr(t);
      }
    }
    no(t) {
      switch (this.yn.mode) {
        case 2:
          return this.f_(t);
        case 3:
          return this.tl().format(t);
        default:
          return this.cr(t);
      }
    }
    Ql(t) {
      switch (this.yn.mode) {
        case 2:
          return this.p_(t);
        case 3:
          return this.tl().formatTickmarks(t);
        default:
          return this.v_(t);
      }
    }
    xa(t) {
      return this.cr(t, u(this.wo).tl());
    }
    Ca(t, i) {
      return t = oi(t, i), this.f_(t, Si);
    }
    m_() {
      return this.mo;
    }
    w_(t) {
      this.oo = { uo: t, _o: false };
    }
    Nn() {
      this.mo.forEach((t) => t.Nn());
    }
    Kl() {
      return this.yn.ensureEdgeTickMarksVisible && this.Eo();
    }
    Gl() {
      return this.k() / 2;
    }
    dl() {
      this.bo = null;
      let t = 1 / 0;
      this.wo = null;
      for (const i2 of this.mo) i2.ln() < t && (t = i2.ln(), this.wo = i2);
      let i = 100;
      null !== this.wo && (i = Math.round(this.wo.Kh())), this.il = xi, this.je() ? (this.il = Si, i = 100) : this.Lo() ? (this.il = new it(100, 1), i = 100) : null !== this.wo && (this.il = this.wo.tl()), this.Ro = new Mi(this, i, this.Do.bind(this), this.Io.bind(this)), this.Ro.jl();
    }
    e_() {
      this.Mo = null;
    }
    M_() {
      return null === this.wo || this.je() || this.Lo() ? 1 : 1 / this.wo.Kh();
    }
    Xi() {
      return this.To;
    }
    Yo(t) {
      this.co = t;
    }
    Uo() {
      return this.zo() ? this.yn.scaleMargins.bottom * this.$t() + this.fo : this.yn.scaleMargins.top * this.$t() + this.do;
    }
    $o() {
      return this.zo() ? this.yn.scaleMargins.top * this.$t() + this.do : this.yn.scaleMargins.bottom * this.$t() + this.fo;
    }
    jo() {
      this.oo._o || (this.oo._o = true, this.g_());
    }
    Bo() {
      this.ao = null;
    }
    Io(t, i) {
      if (this.jo(), this.Gi()) return 0;
      t = this.so() && t ? di(t, this.Co) : t;
      const n = u(this.ar()), s = this.$o() + (this.Ho() - 1) * (t - n.Je()) / n.tr();
      return this.Ko(s);
    }
    Do(t, i) {
      if (this.jo(), this.Gi()) return 0;
      const n = this.Ko(t), s = u(this.ar()), e2 = s.Je() + s.tr() * ((n - this.$o()) / (this.Ho() - 1));
      return this.so() ? fi(e2, this.Co) : e2;
    }
    No() {
      this.bo = null, this.Ro.jl();
    }
    g_() {
      if (this.Ao() && !this.Eo()) return;
      const t = this.oo.uo;
      if (null === t) return;
      let i = null;
      const n = this.m_();
      let s = 0, e2 = 0;
      for (const r3 of n) {
        if (!r3.It()) continue;
        const n2 = r3.Lt();
        if (null === n2) continue;
        const h3 = r3.la(t.Oa(), t.bi());
        let a2 = h3 && h3.ar();
        if (null !== a2) {
          switch (this.yn.mode) {
            case 1:
              a2 = pi(a2, this.Co);
              break;
            case 2:
              a2 = _i(a2, n2.Wt);
              break;
            case 3:
              a2 = ci(a2, n2.Wt);
          }
          if (i = null === i ? a2 : i.Ss(u(a2)), null !== h3) {
            const t2 = h3.lr();
            null !== t2 && (s = Math.max(s, t2.above), e2 = Math.max(e2, t2.below));
          }
        }
      }
      if (this.Kl() && (s = Math.max(s, this.Gl()), e2 = Math.max(e2, this.Gl())), s === this.do && e2 === this.fo || (this.do = s, this.fo = e2, this.bo = null, this.Bo()), null !== i) {
        if (i.Je() === i.Qe()) {
          const t2 = 5 * this.M_();
          this.so() && (i = vi(i, this.Co)), i = new mt(i.Je() - t2, i.Qe() + t2), this.so() && (i = pi(i, this.Co));
        }
        if (this.so()) {
          const t2 = vi(i, this.Co), n2 = mi(t2);
          if (r2 = n2, h2 = this.Co, r2.Al !== h2.Al || r2.Ll !== h2.Ll) {
            const s2 = null !== this.lo ? vi(this.lo, this.Co) : null;
            this.Co = n2, i = pi(t2, n2), null !== s2 && (this.lo = pi(s2, n2));
          }
        }
        this.Oo(i);
      } else null === this.rr && (this.Oo(new mt(-0.5, 0.5)), this.Co = mi(null));
      var r2, h2;
    }
    Go() {
      return this.je() ? oi : this.Lo() ? ui : this.so() ? (t) => di(t, this.Co) : null;
    }
    b_(t, i, n) {
      return void 0 === i ? (void 0 === n && (n = this.tl()), n.format(t)) : i(t);
    }
    S_(t, i, n) {
      return void 0 === i ? (void 0 === n && (n = this.tl()), n.formatTickmarks(t)) : i(t);
    }
    cr(t, i) {
      return this.b_(t, this.Po.priceFormatter, i);
    }
    v_(t, i) {
      const n = this.Po.priceFormatter;
      return this.S_(t, this.Po.tickmarksPriceFormatter ?? (n ? (t2) => t2.map(n) : void 0), i);
    }
    f_(t, i) {
      return this.b_(t, this.Po.percentageFormatter, i);
    }
    p_(t, i) {
      const n = this.Po.percentageFormatter;
      return this.S_(t, this.Po.tickmarksPercentageFormatter ?? (n ? (t2) => t2.map(n) : void 0), i);
    }
  };
  function yi(t) {
    return t instanceof Jt;
  }
  var ki = class {
    constructor(t, i) {
      this.mo = [], this.x_ = /* @__PURE__ */ new Map(), this.ho = 0, this.C_ = 0, this.y_ = 1, this.Mo = null, this.k_ = null, this.P_ = false, this.T_ = new d(), this.fa = [], this.ia = t, this.sn = i, this.R_ = new ai(this);
      const n = i.N();
      this.D_ = this.I_("left", n.leftPriceScale), this.V_ = this.I_("right", n.rightPriceScale), this.D_.Fo().i(this.B_.bind(this, this.D_), this), this.V_.Fo().i(this.B_.bind(this, this.V_), this), this.E_(n);
    }
    E_(t) {
      if (t.leftPriceScale && this.D_.vr(t.leftPriceScale), t.rightPriceScale && this.V_.vr(t.rightPriceScale), t.localization && (this.D_.dl(), this.V_.dl()), t.overlayPriceScales) {
        const i = Array.from(this.x_.values());
        for (const n of i) {
          const i2 = u(n[0].Ft());
          i2.vr(t.overlayPriceScales), t.localization && i2.dl();
        }
      }
    }
    A_(t) {
      switch (t) {
        case "left":
          return this.D_;
        case "right":
          return this.V_;
      }
      return this.x_.has(t) ? _(this.x_.get(t))[0].Ft() : null;
    }
    m() {
      this.Qt().L_().u(this), this.D_.Fo().u(this), this.V_.Fo().u(this), this.mo.forEach((t) => {
        t.m && t.m();
      }), this.fa = this.fa.filter((t) => {
        const i = t.Qh();
        return i.detached && i.detached(), false;
      }), this.T_.p();
    }
    z_() {
      return this.y_;
    }
    O_(t) {
      this.y_ = t;
    }
    Qt() {
      return this.sn;
    }
    nn() {
      return this.C_;
    }
    $t() {
      return this.ho;
    }
    N_(t) {
      this.C_ = t, this.F_();
    }
    Wo(t) {
      this.ho = t, this.D_.Wo(t), this.V_.Wo(t), this.mo.forEach((i) => {
        if (this.Zs(i)) {
          const n = i.Ft();
          null !== n && n.Wo(t);
        }
      }), this.F_();
    }
    W_(t) {
      this.P_ = t;
    }
    H_() {
      return this.P_;
    }
    U_() {
      return this.mo.filter(yi);
    }
    Cl() {
      return this.mo;
    }
    Zs(t) {
      const i = t.Ft();
      return null === i || this.D_ !== i && this.V_ !== i;
    }
    s_(t, i, n) {
      this.j_(t, i, n ? t.ln() : this.mo.length);
    }
    r_(t, i) {
      const n = this.mo.indexOf(t);
      o(-1 !== n, "removeDataSource: invalid data source"), this.mo.splice(n, 1), i || this.mo.forEach((t2, i2) => t2._n(i2));
      const s = u(t.Ft()).cl();
      if (this.x_.has(s)) {
        const i2 = _(this.x_.get(s)), n2 = i2.indexOf(t);
        -1 !== n2 && (i2.splice(n2, 1), 0 === i2.length && this.x_.delete(s));
      }
      const e2 = t.Ft();
      e2 && e2.Cl().indexOf(t) >= 0 && (e2.r_(t), this.q_(e2)), this.Y_();
    }
    Xs(t) {
      return t === this.D_ ? "left" : t === this.V_ ? "right" : "overlay";
    }
    K_() {
      return this.D_;
    }
    Z_() {
      return this.V_;
    }
    G_(t, i) {
      t.l_(i);
    }
    X_(t, i) {
      t.o_(i), this.F_();
    }
    J_(t) {
      t.__();
    }
    Q_(t, i) {
      t.u_(i);
    }
    tu(t, i) {
      t.c_(i), this.F_();
    }
    iu(t) {
      t.d_();
    }
    F_() {
      this.mo.forEach((t) => {
        t.Nn();
      });
    }
    Pn() {
      const [t, i] = this.nu();
      let n = null;
      return t.N().visible && 0 !== t.Cl().length ? n = t : i.N().visible && 0 !== i.Cl().length ? n = i : 0 !== this.mo.length && (n = this.mo[0].Ft()), null === n && (n = this.Gs() ?? t), n;
    }
    Gs() {
      const [t, i] = this.nu();
      return t.N().visible ? t : i.N().visible ? i : null;
    }
    q_(t) {
      null !== t && t.Eo() && this.su(t);
    }
    eu(t) {
      const i = this.ia.Ee();
      t.Vo({ hs: true }), null !== i && t.w_(i), this.F_();
    }
    ru() {
      this.su(this.D_), this.su(this.V_);
    }
    hu() {
      this.q_(this.D_), this.q_(this.V_), this.mo.forEach((t) => {
        this.Zs(t) && this.q_(t.Ft());
      }), this.F_(), this.sn.mr();
    }
    Dt() {
      return null === this.Mo && (this.Mo = gi(this.mo)), this.Mo;
    }
    au() {
      const t = this.Dt(), i = this.sn.ou()?.lu, n = this.sn.N().hoveredSeriesOnTop, s = this.k_;
      if (null !== s && s.Kh === t && s._u === i && s.uu === n) return s.cu;
      const e2 = function(t2, i2, n2) {
        if (!n2) return t2;
        const s2 = t2.indexOf(i2);
        if (-1 === s2 || s2 === t2.length - 1) return t2;
        const e3 = [];
        for (let i3 = 0; i3 < t2.length; i3++) i3 !== s2 && e3.push(t2[i3]);
        return e3.push(t2[s2]), e3;
      }(t, i, n);
      return this.k_ = { Kh: t, _u: i, uu: n, cu: e2 }, e2;
    }
    du(t, i) {
      i = ni(i, 0, this.mo.length - 1);
      const n = this.mo.indexOf(t);
      o(-1 !== n, "setSeriesOrder: invalid data source"), this.mo.splice(n, 1), this.mo.splice(i, 0, t), this.mo.forEach((t2, i2) => t2._n(i2)), this.Y_();
      for (const t2 of [this.D_, this.V_]) t2.e_(), t2.dl();
      this.sn.mr();
    }
    Vt() {
      return this.Dt().filter(yi);
    }
    fu() {
      return this.T_;
    }
    pu() {
      return this.R_;
    }
    hl(t) {
      this.fa.push(new Ft(t));
    }
    al(t) {
      this.fa = this.fa.filter((i) => i.Qh() !== t), t.detached && t.detached(), this.sn.mr();
    }
    vu() {
      return this.fa;
    }
    Ja(t, i) {
      return this.fa.map((n) => n.Qs(t, i)).filter((t2) => null !== t2);
    }
    su(t) {
      const i = t.m_();
      if (i && i.length > 0 && !this.ia.Gi()) {
        const i2 = this.ia.Ee();
        null !== i2 && t.w_(i2);
      }
      t.Nn();
    }
    j_(t, i, n) {
      let s = this.A_(i);
      if (null === s && (s = this.I_(i, this.sn.N().overlayPriceScales)), this.mo.splice(n, 0, t), !G(i)) {
        const n2 = this.x_.get(i) || [];
        n2.push(t), this.x_.set(i, n2);
      }
      t._n(n), s.s_(t), t.un(s), this.q_(s), this.Y_();
    }
    Y_() {
      this.Mo = null, this.k_ = null;
    }
    nu() {
      return "left" === this.sn.N().defaultVisiblePriceScaleId ? [this.D_, this.V_] : [this.V_, this.D_];
    }
    B_(t, i, n) {
      i._e !== n._e && this.su(t);
    }
    I_(t, i) {
      const n = { visible: true, autoScale: true, ...M(i) }, s = new Ci(t, n, this.sn.N().layout, this.sn.N().localization, this.sn.Xi());
      return s.Wo(this.$t()), s;
    }
  };
  function Pi(t, i) {
    return null === i || (2 === t.se && 2 !== i.se || (2 !== i.se || 2 === t.se) && (t.ne !== i.ne && t.ne < i.ne));
  }
  function Ti(t) {
    return { te: t.te, ie: t.ie };
  }
  function Ri(t) {
    return { ne: t.distance ?? 0, se: t.hitTestPriority ?? ("marker" === t.itemType ? 2 : 0), ee: t.itemType ?? "primitive", mu: t.cursorStyle, te: t.externalId };
  }
  function Di(t) {
    return { lu: t.lu, wu: Ti(t.Mu), mu: t.Mu.mu, ee: t.Mu.ee ?? "primitive" };
  }
  function Ii(t, i, n, s) {
    let e2 = null;
    for (const r2 of t) {
      let t2 = r2.Qs?.(i, n, s) ?? null;
      if (null === t2) {
        const e3 = r2.Tt(s);
        t2 = null !== e3 && e3.Qs ? e3.Qs(i, n) : null;
      }
      if (null !== t2) {
        const i2 = { gu: r2, Mu: t2 };
        (null === e2 || Pi(i2.Mu, e2.Mu)) && (e2 = i2);
      }
    }
    return e2;
  }
  function Vi(t) {
    return void 0 !== t.jn;
  }
  function Bi(t, i, n) {
    const s = [t, ...t.Dt()].reverse(), e2 = function(t2, i2, n2) {
      let s2, e3, r3;
      for (const l2 of t2) {
        const t3 = l2.Ja?.(i2, n2) ?? [];
        for (const i3 of t3) {
          const t4 = Ri(i3);
          h3 = i3.zOrder, a2 = s2?.zOrder, (!a2 || "top" === h3 && "top" !== a2 || "normal" === h3 && "bottom" === a2 || i3.zOrder === s2?.zOrder && void 0 !== e3 && Pi(t4, e3) || i3.zOrder === s2?.zOrder && void 0 === e3) && (s2 = i3, e3 = t4, r3 = l2);
        }
      }
      var h3, a2;
      return s2 && r3 && e3 ? { Mu: e3, bu: s2, lu: r3 } : null;
    }(s, i, n);
    if ("top" === e2?.bu.zOrder) return Di(e2);
    let r2 = null, h2 = null;
    for (const a2 of s) {
      if (e2 && e2.lu === a2 && "bottom" !== e2.bu.zOrder && !e2.bu.isBackground) return r2 ?? Di(e2);
      if (Vi(a2)) {
        const s2 = Ii(a2.jn(t), i, n, t);
        if (null !== s2) {
          const t2 = { lu: a2, gu: s2.gu, wu: Ti(s2.Mu), mu: s2.Mu.mu, ee: s2.Mu.ee ?? "primitive" };
          (null === r2 || Pi(s2.Mu, h2)) && (r2 = t2, h2 = s2.Mu);
        }
      }
      if (e2 && e2.lu === a2 && "bottom" !== e2.bu.zOrder && e2.bu.isBackground) return r2 ?? Di(e2);
    }
    return null !== r2 ? r2 : e2?.bu ? Di(e2) : null;
  }
  var Ei = class {
    constructor(t, i, n = 50) {
      this.Vs = 0, this.Bs = 1, this.Es = 1, this.Ls = /* @__PURE__ */ new Map(), this.As = /* @__PURE__ */ new Map(), this.Su = t, this.xu = i, this.zs = n;
    }
    Cu(t) {
      const i = t.time, n = this.xu.cacheKey(i), s = this.Ls.get(n);
      if (void 0 !== s) return s.yu;
      if (this.Vs === this.zs) {
        const t2 = this.As.get(this.Es);
        this.As.delete(this.Es), this.Ls.delete(_(t2)), this.Es++, this.Vs--;
      }
      const e2 = this.Su(t);
      return this.Ls.set(n, { yu: e2, Ws: this.Bs }), this.As.set(this.Bs, n), this.Vs++, this.Bs++, e2;
    }
  };
  var Ai = class {
    constructor(t, i) {
      o(t <= i, "right should be >= left"), this.ku = t, this.Pu = i;
    }
    Oa() {
      return this.ku;
    }
    bi() {
      return this.Pu;
    }
    Tu() {
      return this.Pu - this.ku + 1;
    }
    ze(t) {
      return this.ku <= t && t <= this.Pu;
    }
    Ge(t) {
      return this.ku === t.Oa() && this.Pu === t.bi();
    }
  };
  function Li(t, i) {
    return null === t || null === i ? t === i : t.Ge(i);
  }
  var zi = class {
    constructor() {
      this.Ru = /* @__PURE__ */ new Map(), this.Ls = null, this.Du = false;
    }
    Iu(t) {
      this.Du = t, this.Ls = null;
    }
    Vu(t, i) {
      this.Bu(i), this.Ls = null;
      for (let n = i; n < t.length; ++n) {
        const i2 = t[n];
        let s = this.Ru.get(i2.timeWeight);
        void 0 === s && (s = [], this.Ru.set(i2.timeWeight, s)), s.push({ index: n, time: i2.time, weight: i2.timeWeight, originalTime: i2.originalTime });
      }
    }
    Eu(t, i, n, s, e2) {
      const r2 = Math.ceil(i / t);
      return null !== this.Ls && this.Ls.Au === r2 && e2 === this.Ls.Lu && n === this.Ls.zu || (this.Ls = { Lu: e2, zu: n, El: this.Ou(r2, n, s), Au: r2 }), this.Ls.El;
    }
    Bu(t) {
      if (0 === t) return void this.Ru.clear();
      const i = [];
      this.Ru.forEach((n, s) => {
        t <= n[0].index ? i.push(s) : n.splice(Rt(n, t, (i2) => i2.index < t), 1 / 0);
      });
      for (const t2 of i) this.Ru.delete(t2);
    }
    Ou(t, i, n) {
      let s = [];
      const e2 = (t2) => !i || n.has(t2.index);
      for (const i2 of Array.from(this.Ru.keys()).sort((t2, i3) => i3 - t2)) {
        if (!this.Ru.get(i2)) continue;
        const n2 = s;
        s = [];
        const r2 = n2.length;
        let h2 = 0;
        const a2 = _(this.Ru.get(i2)), l2 = a2.length;
        let o2 = 1 / 0, u2 = -1 / 0;
        for (let i3 = 0; i3 < l2; i3++) {
          const l3 = a2[i3], _2 = l3.index;
          for (; h2 < r2; ) {
            const t2 = n2[h2], i4 = t2.index;
            if (!(i4 < _2 && e2(t2))) {
              o2 = i4;
              break;
            }
            h2++, s.push(t2), u2 = i4, o2 = 1 / 0;
          }
          if (o2 - _2 >= t && _2 - u2 >= t && e2(l3)) s.push(l3), u2 = _2;
          else if (this.Du) return n2;
        }
        for (; h2 < r2; h2++) e2(n2[h2]) && s.push(n2[h2]);
      }
      return s;
    }
  };
  var Oi = class _Oi {
    constructor(t) {
      this.Nu = t;
    }
    Fu() {
      return null === this.Nu ? null : new Ai(Math.floor(this.Nu.Oa()), Math.ceil(this.Nu.bi()));
    }
    Wu() {
      return this.Nu;
    }
    static Hu() {
      return new _Oi(null);
    }
  };
  function Ni(t, i) {
    return t.weight > i.weight ? t : i;
  }
  var Fi = class {
    constructor(t, i, n, s) {
      this.C_ = 0, this.Uu = null, this.$u = [], this.xo = null, this.So = null, this.ju = new zi(), this.qu = /* @__PURE__ */ new Map(), this.Yu = Oi.Hu(), this.Ku = true, this.Zu = new d(), this.Gu = new d(), this.Xu = new d(), this.Ju = null, this.Qu = null, this.tc = /* @__PURE__ */ new Map(), this.nc = -1, this.sc = [], this.ec = 1, this.yn = i, this.Po = n, this.rc = i.rightOffset, this.hc = i.barSpacing, this.sn = t, this.ac(i), this.xu = s, this.lc(), this.ju.Iu(i.uniformDistribution), this.oc(), this._c();
    }
    N() {
      return this.yn;
    }
    uc(t) {
      f(this.Po, t), this.cc(), this.lc();
    }
    vr(t, i) {
      f(this.yn, t), this.yn.fixLeftEdge && this.dc(), this.yn.fixRightEdge && this.fc(), void 0 !== t.barSpacing && this.sn.Ms(t.barSpacing), void 0 !== t.rightOffset && this.sn.gs(t.rightOffset), this.ac(t), void 0 === t.minBarSpacing && void 0 === t.maxBarSpacing || this.sn.Ms(t.barSpacing ?? this.hc), void 0 !== t.ignoreWhitespaceIndices && t.ignoreWhitespaceIndices !== this.yn.ignoreWhitespaceIndices && this._c(), this.cc(), this.lc(), void 0 === t.enableConflation && void 0 === t.conflationThresholdFactor || this.oc(), this.Xu.p();
    }
    Rn(t) {
      return this.$u[t]?.time ?? null;
    }
    en(t) {
      return this.$u[t] ?? null;
    }
    vc(t, i) {
      if (this.$u.length < 1) return null;
      if (this.xu.key(t) > this.xu.key(this.$u[this.$u.length - 1].time)) return i ? this.$u.length - 1 : null;
      const n = Rt(this.$u, this.xu.key(t), (t2, i2) => this.xu.key(t2.time) < i2);
      return this.xu.key(t) < this.xu.key(this.$u[n].time) ? i ? n : null : n;
    }
    Gi() {
      return 0 === this.C_ || 0 === this.$u.length || null === this.Uu;
    }
    mc() {
      return this.$u.length > 0;
    }
    Ee() {
      return this.wc(), this.Yu.Fu();
    }
    Mc() {
      return this.wc(), this.Yu.Wu();
    }
    gc() {
      const t = this.Ee();
      if (null === t) return null;
      const i = { from: t.Oa(), to: t.bi() };
      return this.bc(i);
    }
    bc(t) {
      const i = Math.round(t.from), n = Math.round(t.to), s = u(this.Sc()), e2 = u(this.xc());
      return { from: u(this.en(Math.max(s, i))), to: u(this.en(Math.min(e2, n))) };
    }
    Cc(t) {
      return { from: u(this.vc(t.from, true)), to: u(this.vc(t.to, true)) };
    }
    nn() {
      return this.C_;
    }
    N_(t) {
      if (!isFinite(t) || t <= 0) return;
      if (this.C_ === t) return;
      const i = this.Mc(), n = this.C_;
      if (this.C_ = t, this.Ku = true, this.yn.lockVisibleTimeRangeOnResize && 0 !== n) {
        const i2 = this.hc * t / n;
        this.hc = i2;
      }
      if (this.yn.fixLeftEdge && null !== i && i.Oa() <= 0) {
        const i2 = n - t;
        this.rc -= Math.round(i2 / this.hc) + 1, this.Ku = true;
      }
      this.yc(), this.kc();
    }
    jt(t) {
      if (this.Gi() || !v(t)) return 0;
      const i = this.Pc() + this.rc - t;
      return this.C_ - (i + 0.5) * this.hc - 1;
    }
    Tc(t, i) {
      const n = this.Pc(), s = void 0 === i ? 0 : i.from, e2 = void 0 === i ? t.length : i.to;
      for (let i2 = s; i2 < e2; i2++) {
        const s2 = t[i2].wt, e3 = n + this.rc - s2, r2 = this.C_ - (e3 + 0.5) * this.hc - 1;
        t[i2]._t = r2;
      }
    }
    Rc(t, i) {
      const n = Math.ceil(this.Dc(t));
      return i && this.yn.ignoreWhitespaceIndices && !this.Ic(n) ? this.Vc(n) : n;
    }
    gs(t) {
      this.Ku = true, this.rc = t, this.kc(), this.sn.Bc(), this.sn.mr();
    }
    fl() {
      return this.hc;
    }
    Ms(t) {
      const i = this.hc;
      if (this.Ec(t), void 0 !== this.yn.rightOffsetPixels && 0 !== i) {
        const t2 = this.rc * i / this.hc;
        this.rc = t2;
      }
      this.kc(), this.sn.Bc(), this.sn.mr();
    }
    Ac() {
      return this.rc;
    }
    El() {
      if (this.Gi()) return null;
      if (null !== this.Qu) return this.Qu;
      const t = this.hc, i = 5 * (this.sn.N().layout.fontSize + 4) / 8 * (this.yn.tickMarkMaxCharacterLength || 8), n = Math.round(i / t), s = u(this.Ee()), e2 = Math.max(s.Oa(), s.Oa() - n), r2 = Math.max(s.bi(), s.bi() - n), h2 = this.ju.Eu(t, i, this.yn.ignoreWhitespaceIndices, this.tc, this.nc), a2 = this.Sc() + n, l2 = this.xc() - n, o2 = this.Lc(), _2 = this.yn.fixLeftEdge || o2, c2 = this.yn.fixRightEdge || o2;
      let d2 = 0;
      for (const t2 of h2) {
        if (!(e2 <= t2.index && t2.index <= r2)) continue;
        let n2;
        d2 < this.sc.length ? (n2 = this.sc[d2], n2.coord = this.jt(t2.index), n2.label = this.zc(t2), n2.weight = t2.weight) : (n2 = { needAlignCoordinate: false, coord: this.jt(t2.index), label: this.zc(t2), weight: t2.weight }, this.sc.push(n2)), this.hc > i / 2 && !o2 ? n2.needAlignCoordinate = false : n2.needAlignCoordinate = _2 && t2.index <= a2 || c2 && t2.index >= l2, d2++;
      }
      return this.sc.length = d2, this.Qu = this.sc, this.sc;
    }
    Oc() {
      let t;
      this.Ku = true, this.Ms(this.yn.barSpacing), t = void 0 !== this.yn.rightOffsetPixels ? this.yn.rightOffsetPixels / this.fl() : this.yn.rightOffset, this.gs(t);
    }
    Nc(t) {
      this.Ku = true, this.Uu = t, this.kc(), this.dc();
    }
    Fc(t, i) {
      const n = this.Dc(t), s = this.fl(), e2 = s + i * (s / 10);
      this.Ms(e2), this.yn.rightBarStaysOnScroll || this.gs(this.Ac() + (n - this.Dc(t)));
    }
    l_(t) {
      this.xo && this.d_(), null === this.So && null === this.Ju && (this.Gi() || (this.So = t, this.Wc()));
    }
    o_(t) {
      if (null === this.Ju) return;
      const i = ni(this.C_ - t, 0, this.C_), n = ni(this.C_ - u(this.So), 0, this.C_);
      0 !== i && 0 !== n && this.Ms(this.Ju.fl * i / n);
    }
    __() {
      null !== this.So && (this.So = null, this.Hc());
    }
    u_(t) {
      null === this.xo && null === this.Ju && (this.Gi() || (this.xo = t, this.Wc()));
    }
    c_(t) {
      if (null === this.xo) return;
      const i = (this.xo - t) / this.fl();
      this.rc = u(this.Ju).Ac + i, this.Ku = true, this.kc();
    }
    d_() {
      null !== this.xo && (this.xo = null, this.Hc());
    }
    Uc() {
      this.$c(this.yn.rightOffset);
    }
    $c(t, i = 400) {
      if (!isFinite(t)) throw new RangeError("offset is required and must be finite number");
      if (!isFinite(i) || i <= 0) throw new RangeError("animationDuration (optional) must be finite positive number");
      const n = this.rc, s = performance.now();
      this.sn.ps({ jc: (t2) => (t2 - s) / i >= 1, qc: (e2) => {
        const r2 = (e2 - s) / i;
        return r2 >= 1 ? t : n + (t - n) * r2;
      } });
    }
    kt(t, i) {
      this.Ku = true, this.$u = t, this.ju.Vu(t, i), this.kc();
    }
    Yc() {
      return this.Zu;
    }
    Kc() {
      return this.Gu;
    }
    Zc() {
      return this.Xu;
    }
    Pc() {
      return this.Uu || 0;
    }
    Gc(t, i) {
      const n = t.Tu(), s = i && this.yn.rightOffsetPixels || 0;
      this.Ec((this.C_ - s) / n), this.rc = t.bi() - this.Pc(), i && (this.rc = s ? s / this.fl() : this.yn.rightOffset), this.kc(), this.Ku = true, this.sn.Bc(), this.sn.mr();
    }
    Xc() {
      const t = this.Sc(), i = this.xc();
      if (null === t || null === i) return;
      const n = !this.yn.rightOffsetPixels && this.yn.rightOffset || 0;
      this.Gc(new Ai(t, i + n), true);
    }
    Jc(t) {
      const i = new Ai(t.from, t.to);
      this.Gc(i);
    }
    rn(t) {
      return void 0 !== this.Po.timeFormatter ? this.Po.timeFormatter(t.originalTime) : this.xu.formatHorzItem(t.time);
    }
    _c() {
      if (!this.yn.ignoreWhitespaceIndices) return;
      this.tc.clear();
      const t = this.sn.Jn();
      for (const i of t) for (const t2 of i.ul()) this.tc.set(t2, true);
      this.nc++;
    }
    Qc() {
      return this.ec;
    }
    Ml() {
      const t = 1 / (window.devicePixelRatio || 1), i = this.yn.minBarSpacing;
      if (i >= t) return [1];
      const n = [1];
      let s = 2;
      for (; s <= 512; ) {
        i < t / s && n.push(s), s *= 2;
      }
      return n;
    }
    Lc() {
      const t = this.sn.N().handleScroll, i = this.sn.N().handleScale;
      return !(t.horzTouchDrag || t.mouseWheel || t.pressedMouseMove || t.vertTouchDrag || i.axisDoubleClickReset.time || i.axisPressedMouseMove.time || i.mouseWheel || i.pinch);
    }
    Sc() {
      return 0 === this.$u.length ? null : 0;
    }
    xc() {
      return 0 === this.$u.length ? null : this.$u.length - 1;
    }
    td(t) {
      return (this.C_ - 1 - t) / this.hc;
    }
    Dc(t) {
      const i = this.td(t), n = this.Pc() + this.rc - i;
      return Math.round(1e6 * n) / 1e6;
    }
    Ec(t) {
      const i = this.hc;
      this.hc = t, this.yc(), i !== this.hc && (this.Ku = true, this.nd(), this.oc());
    }
    wc() {
      if (!this.Ku) return;
      if (this.Ku = false, this.Gi()) return void this.sd(Oi.Hu());
      const t = this.Pc(), i = this.C_ / this.hc, n = this.rc + t, s = new Ai(n - i + 1, n);
      this.sd(new Oi(s));
    }
    yc() {
      const t = ni(this.hc, this.ed(), this.rd());
      this.hc !== t && (this.hc = t, this.Ku = true);
    }
    rd() {
      return this.yn.maxBarSpacing > 0 ? this.yn.maxBarSpacing : 0.5 * this.C_;
    }
    ed() {
      return this.yn.fixLeftEdge && this.yn.fixRightEdge && 0 !== this.$u.length ? this.C_ / this.$u.length : this.yn.minBarSpacing;
    }
    oc() {
      if (!this.yn.enableConflation) return void (this.ec = 1);
      const t = 1 / (window.devicePixelRatio || 1) * (this.yn.conflationThresholdFactor ?? 1);
      if (this.hc >= t) return void (this.ec = 1);
      const i = t / this.hc, n = Math.pow(2, Math.floor(Math.log2(i)));
      this.ec = Math.min(n, 512);
    }
    kc() {
      const t = this.hd();
      null !== t && this.rc < t && (this.rc = t, this.Ku = true);
      const i = this.ad();
      this.rc > i && (this.rc = i, this.Ku = true);
    }
    hd() {
      const t = this.Sc(), i = this.Uu;
      if (null === t || null === i) return null;
      return t - i - 1 + (this.yn.fixLeftEdge ? this.C_ / this.hc : Math.min(2, this.$u.length));
    }
    ad() {
      return this.yn.fixRightEdge ? 0 : this.C_ / this.hc - Math.min(2, this.$u.length);
    }
    Wc() {
      this.Ju = { fl: this.fl(), Ac: this.Ac() };
    }
    Hc() {
      this.Ju = null;
    }
    zc(t) {
      let i = this.qu.get(t.weight);
      return void 0 === i && (i = new Ei((t2) => this.ld(t2), this.xu), this.qu.set(t.weight, i)), i.Cu(t);
    }
    ld(t) {
      return this.xu.formatTickmark(t, this.Po);
    }
    sd(t) {
      const i = this.Yu;
      this.Yu = t, Li(i.Fu(), this.Yu.Fu()) || this.Zu.p(), Li(i.Wu(), this.Yu.Wu()) || this.Gu.p(), this.nd();
    }
    nd() {
      this.Qu = null;
    }
    cc() {
      this.nd(), this.qu.clear();
    }
    lc() {
      this.xu.updateFormatter(this.Po);
    }
    dc() {
      if (!this.yn.fixLeftEdge) return;
      const t = this.Sc();
      if (null === t) return;
      const i = this.Ee();
      if (null === i) return;
      const n = i.Oa() - t;
      if (n < 0) {
        const t2 = this.rc - n - 1;
        this.gs(t2);
      }
      this.yc();
    }
    fc() {
      this.kc(), this.yc();
    }
    Ic(t) {
      return !this.yn.ignoreWhitespaceIndices || (this.tc.get(t) || false);
    }
    Vc(t) {
      const i = function* (t2) {
        const i2 = Math.round(t2), n2 = i2 < t2;
        let s = 1;
        for (; ; ) n2 ? (yield i2 + s, yield i2 - s) : (yield i2 - s, yield i2 + s), s++;
      }(t), n = this.xc();
      for (; n; ) {
        const t2 = i.next().value;
        if (this.tc.get(t2)) return t2;
        if (t2 < 0 || t2 > n) break;
      }
      return t;
    }
    ac(t) {
      if (void 0 !== t.rightOffsetPixels) {
        const i = t.rightOffsetPixels / (t.barSpacing || this.hc);
        this.sn.gs(i);
      }
    }
  };
  var Wi;
  var Hi;
  var Ui;
  var $i;
  var ji;
  !function(t) {
    t[t.OnTouchEnd = 0] = "OnTouchEnd", t[t.OnNextTap = 1] = "OnNextTap";
  }(Wi || (Wi = {}));
  var qi = class {
    constructor(t, i, n) {
      this.od = [], this._d = [], this.ud = null, this.C_ = 0, this.dd = null, this.fd = new d(), this.pd = new d(), this.vd = null, this.md = t, this.yn = i, this.xu = n, this.To = new P(this.yn.layout.colorParsers), this.wd = new C(this), this.ia = new Fi(this, i.timeScale, this.yn.localization, n), this.Ct = new Z(this, i.crosshair), this.Md = new ii(i.crosshair), i.addDefaultPane && (this.gd(0), this.od[0].O_(2)), this.bd = this.Sd(0), this.xd = this.Sd(1);
    }
    Pa() {
      this.Cd(X.ys());
    }
    mr() {
      this.Cd(X.Cs());
    }
    qa() {
      this.Cd(new X(1));
    }
    Ta(t) {
      const i = this.yd(t);
      this.Cd(i);
    }
    ou() {
      return this.dd;
    }
    kd(t) {
      if (this.dd?.lu === t?.lu && this.dd?.wu?.te === t?.wu?.te && this.dd?.wu?.ie === t?.wu?.ie && this.dd?.mu === t?.mu && this.dd?.ee === t?.ee) return;
      const i = this.dd;
      this.dd = t, null !== i && this.Ta(i.lu), null !== t && t.lu !== i?.lu && this.Ta(t.lu);
    }
    N() {
      return this.yn;
    }
    vr(t) {
      f(this.yn, t), this.od.forEach((i) => i.E_(t)), void 0 !== t.timeScale && this.ia.vr(t.timeScale), void 0 !== t.localization && this.ia.uc(t.localization), (t.leftPriceScale || t.rightPriceScale) && this.fd.p(), this.bd = this.Sd(0), this.xd = this.Sd(1), this.Pa();
    }
    Pd(t, i, n = 0) {
      const s = this.od[n];
      if (void 0 === s) return;
      if ("left" === t) return f(this.yn, { leftPriceScale: i }), s.E_({ leftPriceScale: i }), this.fd.p(), void this.Pa();
      if ("right" === t) return f(this.yn, { rightPriceScale: i }), s.E_({ rightPriceScale: i }), this.fd.p(), void this.Pa();
      const e2 = this.Td(t, n);
      null !== e2 && (e2.Ft.vr(i), this.fd.p());
    }
    Td(t, i) {
      const n = this.od[i];
      if (void 0 === n) return null;
      const s = n.A_(t);
      return null !== s ? { Kn: n, Ft: s } : null;
    }
    Et() {
      return this.ia;
    }
    Zn() {
      return this.od;
    }
    Rd() {
      return this.Ct;
    }
    Dd() {
      return this.pd;
    }
    Id(t, i) {
      t.Wo(i), this.Bc();
    }
    N_(t) {
      this.C_ = t, this.ia.N_(this.C_), this.od.forEach((i) => i.N_(t)), this.Bc();
    }
    Vd(t) {
      1 !== this.od.length && (o(t >= 0 && t < this.od.length, "Invalid pane index"), this.od.splice(t, 1), this.Pa());
    }
    Bd(t, i) {
      if (this.od.length < 2) return;
      o(t >= 0 && t < this.od.length, "Invalid pane index");
      const n = this.od[t], s = this.od.reduce((t2, i2) => t2 + i2.z_(), 0), e2 = this.od.reduce((t2, i2) => t2 + i2.$t(), 0), r2 = e2 - 30 * (this.od.length - 1);
      i = Math.min(r2, Math.max(30, i));
      const h2 = s / e2, a2 = n.$t();
      n.O_(i * h2);
      let l2 = i - a2, _2 = this.od.length - 1;
      for (const t2 of this.od) if (t2 !== n) {
        const i2 = Math.min(r2, Math.max(30, t2.$t() - l2 / _2));
        l2 -= t2.$t() - i2, _2 -= 1;
        const n2 = i2 * h2;
        t2.O_(n2);
      }
      this.Pa();
    }
    Ed(t, i) {
      o(t >= 0 && t < this.od.length && i >= 0 && i < this.od.length, "Invalid pane index");
      const n = this.od[t], s = this.od[i];
      this.od[t] = s, this.od[i] = n, this.Pa();
    }
    Ad(t, i) {
      if (o(t >= 0 && t < this.od.length && i >= 0 && i < this.od.length, "Invalid pane index"), t === i) return;
      const [n] = this.od.splice(t, 1);
      this.od.splice(i, 0, n), this.Pa();
    }
    G_(t, i, n) {
      t.G_(i, n);
    }
    X_(t, i, n) {
      t.X_(i, n), this.Ra(), this.Cd(this.Ld(t, 2));
    }
    J_(t, i) {
      t.J_(i), this.Cd(this.Ld(t, 2));
    }
    Q_(t, i, n) {
      i.Eo() || t.Q_(i, n);
    }
    tu(t, i, n) {
      i.Eo() || (t.tu(i, n), this.Ra(), this.Cd(this.Ld(t, 2)));
    }
    iu(t, i) {
      i.Eo() || (t.iu(i), this.Cd(this.Ld(t, 2)));
    }
    eu(t, i) {
      t.eu(i), this.Cd(this.Ld(t, 2));
    }
    zd(t) {
      this.ia.l_(t);
    }
    Od(t, i) {
      const n = this.Et();
      if (n.Gi() || 0 === i) return;
      const s = n.nn();
      t = Math.max(1, Math.min(t, s)), n.Fc(t, i), this.Bc();
    }
    Nd(t) {
      this.Fd(0), this.Wd(t), this.Hd();
    }
    Ud(t) {
      this.ia.o_(t), this.Bc();
    }
    $d() {
      this.ia.__(), this.mr();
    }
    Fd(t) {
      this.ia.u_(t);
    }
    Wd(t) {
      this.ia.c_(t), this.Bc();
    }
    Hd() {
      this.ia.d_(), this.mr();
    }
    Jn() {
      return this._d;
    }
    Wn() {
      return null === this.ud && (this.ud = this._d.filter((t) => t.It())), this.ud;
    }
    ka() {
      this.ud = null;
    }
    jd(t, i, n, s, e2) {
      this.Ct.In(t, i);
      let r2 = NaN, h2 = this.ia.Rc(t, true);
      const a2 = this.ia.Ee();
      null !== a2 && (h2 = Math.min(Math.max(a2.Oa(), h2), a2.bi())), h2 = this.Ct.Fn(h2);
      const l2 = s.Pn(), o2 = l2.Lt();
      if (null !== o2 && (r2 = l2.Tn(i, o2)), r2 = this.Md.xl(r2, h2, s), this.Ct.An(h2, r2, s), this.qa(), !e2) {
        const e3 = Bi(s, t, i);
        this.kd(e3 && { lu: e3.lu, wu: e3.wu, mu: e3.mu || null, ee: e3.ee }), this.pd.p(this.Ct.Bt(), { x: t, y: i }, n);
      }
    }
    qd(t, i, n) {
      const s = n.Pn(), e2 = s.Lt(), r2 = s.Nt(t, u(e2)), h2 = this.ia.vc(i, true), a2 = this.ia.jt(u(h2));
      this.jd(a2, r2, null, n, true);
    }
    Yd(t) {
      this.Rd().zn(), this.qa(), t || this.pd.p(null, null, null);
    }
    Ra() {
      const t = this.Ct.Kn();
      if (null !== t) {
        const i = this.Ct.Bn(), n = this.Ct.En();
        this.jd(i, n, null, t);
      }
      this.Ct.Nn();
    }
    Kd(t, i, n) {
      const s = this.ia.Rn(0);
      void 0 !== i && void 0 !== n && this.ia.kt(i, n);
      const e2 = this.ia.Rn(0), r2 = this.ia.Pc(), h2 = this.ia.Ee();
      if (null !== h2 && null !== s && null !== e2) {
        const i2 = h2.ze(r2), a2 = this.xu.key(s) > this.xu.key(e2), l2 = null !== t && t > r2 && !a2, o2 = this.ia.N().allowShiftVisibleRangeOnWhitespaceReplacement, _2 = i2 && (!(void 0 === n) || o2) && this.ia.N().shiftVisibleRangeOnNewBar;
        if (l2 && !_2) {
          const i3 = t - r2;
          this.ia.gs(this.ia.Ac() - i3);
        }
      }
      this.ia.Nc(t);
    }
    Va(t) {
      null !== t && t.hu();
    }
    Ks(t) {
      if (function(t2) {
        return t2 instanceof ki;
      }(t)) return t;
      const i = this.od.find((i2) => i2.Dt().includes(t));
      return void 0 === i ? null : i;
    }
    Bc() {
      this.od.forEach((t) => t.hu()), this.Ra();
    }
    m() {
      this.od.forEach((t) => t.m()), this.od.length = 0, this.yn.localization.priceFormatter = void 0, this.yn.localization.percentageFormatter = void 0, this.yn.localization.timeFormatter = void 0;
    }
    Zd() {
      return this.wd;
    }
    Js() {
      return this.wd.N();
    }
    L_() {
      return this.fd;
    }
    Gd(t, i) {
      const n = this.gd(i);
      this.Xd(t, n), this._d.push(t), this.ka(), 1 === this._d.length ? this.Pa() : this.mr();
    }
    Jd(t) {
      const i = this.Ks(t), n = this._d.indexOf(t);
      o(-1 !== n, "Series not found");
      const s = u(i);
      this._d.splice(n, 1), s.r_(t), t.m && t.m(), this.ka(), this.ia._c(), this.Qd(s);
    }
    ya(t, i) {
      const n = u(this.Ks(t));
      n.r_(t, true), n.s_(t, i, true);
    }
    Xc() {
      const t = X.Cs();
      t.us(), this.Cd(t);
    }
    tf(t) {
      const i = X.Cs();
      i.fs(t), this.Cd(i);
    }
    ws() {
      const t = X.Cs();
      t.ws(), this.Cd(t);
    }
    Ms(t) {
      const i = X.Cs();
      i.Ms(t), this.Cd(i);
    }
    gs(t) {
      const i = X.Cs();
      i.gs(t), this.Cd(i);
    }
    ps(t) {
      const i = X.Cs();
      i.ps(t), this.Cd(i);
    }
    cs() {
      const t = X.Cs();
      t.cs(), this.Cd(t);
    }
    if() {
      const t = this.yn.defaultVisiblePriceScaleId, i = this.yn.leftPriceScale.visible;
      return i !== this.yn.rightPriceScale.visible ? i ? "left" : "right" : t;
    }
    nf(t, i) {
      o(i >= 0, "Index should be greater or equal to 0");
      if (i === this.sf(t)) return;
      const n = u(this.Ks(t));
      n.r_(t);
      const s = this.gd(i);
      this.Xd(t, s);
      let e2 = false;
      0 === n.Cl().length && (e2 = this.Qd(n)), e2 || this.Pa();
    }
    ef() {
      return this.xd;
    }
    $() {
      return this.bd;
    }
    Ut(t) {
      const i = this.xd, n = this.bd;
      if (i === n) return i;
      if (t = Math.max(0, Math.min(100, Math.round(100 * t))), null === this.vd || this.vd.ah !== n || this.vd.oh !== i) this.vd = { ah: n, oh: i, rf: /* @__PURE__ */ new Map() };
      else {
        const i2 = this.vd.rf.get(t);
        if (void 0 !== i2) return i2;
      }
      const s = this.To.tt(n, i, t / 100);
      return this.vd.rf.set(t, s), s;
    }
    hf(t) {
      return this.od.indexOf(t);
    }
    Xi() {
      return this.To;
    }
    af() {
      return this.lf();
    }
    lf(t) {
      const i = new ki(this.ia, this);
      this.od.push(i);
      const n = t ?? this.od.length - 1, s = X.ys();
      return s.es(n, { rs: 0, hs: true }), this.Cd(s), i;
    }
    gd(t) {
      return o(t >= 0, "Index should be greater or equal to 0"), (t = Math.min(this.od.length, t)) < this.od.length ? this.od[t] : this.lf(t);
    }
    sf(t) {
      return this.od.findIndex((i) => i.U_().includes(t));
    }
    Ld(t, i) {
      const n = new X(i);
      if (null !== t) {
        const s = this.od.indexOf(t);
        n.es(s, { rs: i });
      }
      return n;
    }
    yd(t, i) {
      return void 0 === i && (i = 2), this.Ld(this.Ks(t), i);
    }
    Cd(t) {
      this.md && this.md(t), this.od.forEach((t2) => t2.pu().wr().kt());
    }
    Xd(t, i) {
      const n = t.N().priceScaleId, s = void 0 !== n ? n : this.if();
      i.s_(t, s), G(s) || t.vr(t.N());
    }
    Sd(t) {
      const i = this.yn.layout;
      return "gradient" === i.background.type ? 0 === t ? i.background.topColor : i.background.bottomColor : i.background.color;
    }
    Qd(t) {
      return !t.H_() && 0 === t.Cl().length && this.od.length > 1 && (this.od.splice(this.hf(t), 1), this.Pa(), true);
    }
  };
  function Yi(t) {
    if (t >= 1) return 0;
    let i = 0;
    for (; i < 8; i++) {
      const n = Math.round(t);
      if (Math.abs(n - t) < 1e-8) return i;
      t *= 10;
    }
    return i;
  }
  function Ki(t) {
    return !p(t) && !m(t);
  }
  function Zi(t) {
    return p(t);
  }
  !function(t) {
    t[t.Disabled = 0] = "Disabled", t[t.Continuous = 1] = "Continuous", t[t.OnDataUpdate = 2] = "OnDataUpdate";
  }(Hi || (Hi = {})), function(t) {
    t[t.LastBar = 0] = "LastBar", t[t.LastVisible = 1] = "LastVisible";
  }(Ui || (Ui = {})), function(t) {
    t.Solid = "solid", t.VerticalGradient = "gradient";
  }($i || ($i = {})), function(t) {
    t[t.Year = 0] = "Year", t[t.Month = 1] = "Month", t[t.DayOfMonth = 2] = "DayOfMonth", t[t.Time = 3] = "Time", t[t.TimeWithSeconds = 4] = "TimeWithSeconds";
  }(ji || (ji = {}));
  var Gi = (t) => t.getUTCFullYear();
  function Xi(t, i, n) {
    return i.replace(/yyyy/g, ((t2) => tt(Gi(t2), 4))(t)).replace(/yy/g, ((t2) => tt(Gi(t2) % 100, 2))(t)).replace(/MMMM/g, ((t2, i2) => new Date(t2.getUTCFullYear(), t2.getUTCMonth(), 1).toLocaleString(i2, { month: "long" }))(t, n)).replace(/MMM/g, ((t2, i2) => new Date(t2.getUTCFullYear(), t2.getUTCMonth(), 1).toLocaleString(i2, { month: "short" }))(t, n)).replace(/MM/g, ((t2) => tt(((t3) => t3.getUTCMonth() + 1)(t2), 2))(t)).replace(/dd/g, ((t2) => tt(((t3) => t3.getUTCDate())(t2), 2))(t));
  }
  var Ji = class {
    constructor(t = "yyyy-MM-dd", i = "default") {
      this._f = t, this.uf = i;
    }
    Cu(t) {
      return Xi(t, this._f, this.uf);
    }
  };
  var Qi = class {
    constructor(t) {
      this.cf = t || "%h:%m:%s";
    }
    Cu(t) {
      return this.cf.replace("%h", tt(t.getUTCHours(), 2)).replace("%m", tt(t.getUTCMinutes(), 2)).replace("%s", tt(t.getUTCSeconds(), 2));
    }
  };
  var tn = { df: "yyyy-MM-dd", ff: "%h:%m:%s", pf: " ", vf: "default" };
  var nn = class {
    constructor(t = {}) {
      const i = { ...tn, ...t };
      this.mf = new Ji(i.df, i.vf), this.wf = new Qi(i.ff), this.Mf = i.pf;
    }
    Cu(t) {
      return `${this.mf.Cu(t)}${this.Mf}${this.wf.Cu(t)}`;
    }
  };
  function sn(t) {
    return 60 * t * 60 * 1e3;
  }
  function en(t) {
    return 60 * t * 1e3;
  }
  var rn = [{ gf: (hn = 1, 1e3 * hn), bf: 10 }, { gf: en(1), bf: 20 }, { gf: en(5), bf: 21 }, { gf: en(30), bf: 22 }, { gf: sn(1), bf: 30 }, { gf: sn(3), bf: 31 }, { gf: sn(6), bf: 32 }, { gf: sn(12), bf: 33 }];
  var hn;
  function an(t, i) {
    if (t.getUTCFullYear() !== i.getUTCFullYear()) return 70;
    if (t.getUTCMonth() !== i.getUTCMonth()) return 60;
    if (t.getUTCDate() !== i.getUTCDate()) return 50;
    for (let n = rn.length - 1; n >= 0; --n) if (Math.floor(i.getTime() / rn[n].gf) !== Math.floor(t.getTime() / rn[n].gf)) return rn[n].bf;
    return 0;
  }
  function ln(t) {
    let i = t;
    if (m(t) && (i = _n(t)), !Ki(i)) throw new Error("time must be of type BusinessDay");
    const n = new Date(Date.UTC(i.year, i.month - 1, i.day, 0, 0, 0, 0));
    return { Sf: Math.round(n.getTime() / 1e3), xf: i };
  }
  function on(t) {
    if (!Zi(t)) throw new Error("time must be of type isUTCTimestamp");
    return { Sf: t };
  }
  function _n(t) {
    const i = new Date(t);
    if (isNaN(i.getTime())) throw new Error(`Invalid date string=${t}, expected format=yyyy-mm-dd`);
    return { day: i.getUTCDate(), month: i.getUTCMonth() + 1, year: i.getUTCFullYear() };
  }
  function un(t) {
    m(t.time) && (t.time = _n(t.time));
  }
  var cn = class {
    options() {
      return this.yn;
    }
    setOptions(t) {
      this.yn = t, this.updateFormatter(t.localization);
    }
    preprocessData(t) {
      Array.isArray(t) ? function(t2) {
        t2.forEach(un);
      }(t) : un(t);
    }
    createConverterToInternalObj(t) {
      return u(function(t2) {
        return 0 === t2.length ? null : Ki(t2[0].time) || m(t2[0].time) ? ln : on;
      }(t));
    }
    key(t) {
      return "object" == typeof t && "Sf" in t ? t.Sf : this.key(this.convertHorzItemToInternal(t));
    }
    cacheKey(t) {
      const i = t;
      return void 0 === i.xf ? new Date(1e3 * i.Sf).getTime() : new Date(Date.UTC(i.xf.year, i.xf.month - 1, i.xf.day)).getTime();
    }
    convertHorzItemToInternal(t) {
      return Zi(i = t) ? on(i) : Ki(i) ? ln(i) : ln(_n(i));
      var i;
    }
    updateFormatter(t) {
      if (!this.yn) return;
      const i = t.dateFormat;
      this.yn.timeScale.timeVisible ? this.Cf = new nn({ df: i, ff: this.yn.timeScale.secondsVisible ? "%h:%m:%s" : "%h:%m", pf: "   ", vf: t.locale }) : this.Cf = new Ji(i, t.locale);
    }
    formatHorzItem(t) {
      const i = t;
      return this.Cf.Cu(new Date(1e3 * i.Sf));
    }
    formatTickmark(t, i) {
      const n = function(t2, i2, n2) {
        switch (t2) {
          case 0:
          case 10:
            return i2 ? n2 ? 4 : 3 : 2;
          case 20:
          case 21:
          case 22:
          case 30:
          case 31:
          case 32:
          case 33:
            return i2 ? 3 : 2;
          case 50:
            return 2;
          case 60:
            return 1;
          case 70:
            return 0;
        }
      }(t.weight, this.yn.timeScale.timeVisible, this.yn.timeScale.secondsVisible), s = this.yn.timeScale;
      if (void 0 !== s.tickMarkFormatter) {
        const e2 = s.tickMarkFormatter(t.originalTime, n, i.locale);
        if (null !== e2) return e2;
      }
      return function(t2, i2, n2) {
        const s2 = {};
        switch (i2) {
          case 0:
            s2.year = "numeric";
            break;
          case 1:
            s2.month = "short";
            break;
          case 2:
            s2.day = "numeric";
            break;
          case 3:
            s2.hour12 = false, s2.hour = "2-digit", s2.minute = "2-digit";
            break;
          case 4:
            s2.hour12 = false, s2.hour = "2-digit", s2.minute = "2-digit", s2.second = "2-digit";
        }
        const e2 = void 0 === t2.xf ? new Date(1e3 * t2.Sf) : new Date(Date.UTC(t2.xf.year, t2.xf.month - 1, t2.xf.day));
        return new Date(e2.getUTCFullYear(), e2.getUTCMonth(), e2.getUTCDate(), e2.getUTCHours(), e2.getUTCMinutes(), e2.getUTCSeconds(), e2.getUTCMilliseconds()).toLocaleString(n2, s2);
      }(t.time, n, i.locale);
    }
    maxTickMarkWeight(t) {
      let i = t.reduce(Ni, t[0]).weight;
      return i > 30 && i < 50 && (i = 30), i;
    }
    fillWeightsForPoints(t, i) {
      !function(t2, i2 = 0) {
        if (0 === t2.length) return;
        let n = 0 === i2 ? null : t2[i2 - 1].time.Sf, s = null !== n ? new Date(1e3 * n) : null, e2 = 0;
        for (let r2 = i2; r2 < t2.length; ++r2) {
          const i3 = t2[r2], h2 = new Date(1e3 * i3.time.Sf);
          null !== s && (i3.timeWeight = an(h2, s)), e2 += i3.time.Sf - (n || i3.time.Sf), n = i3.time.Sf, s = h2;
        }
        if (0 === i2 && t2.length > 1) {
          const i3 = Math.ceil(e2 / (t2.length - 1)), n2 = new Date(1e3 * (t2[0].time.Sf - i3));
          t2[0].timeWeight = an(new Date(1e3 * t2[0].time.Sf), n2);
        }
      }(t, i);
    }
    static yf(t) {
      return f({ localization: { dateFormat: "dd MMM 'yy" } }, t ?? {});
    }
  };
  var dn = "undefined" != typeof window;
  function fn() {
    return !!dn && window.navigator.userAgent.toLowerCase().indexOf("firefox") > -1;
  }
  function pn() {
    return !!dn && /iPhone|iPad|iPod/.test(window.navigator.platform);
  }
  function vn(t, i) {
    switch (t) {
      case "custom":
        return void 0 !== i ? "custom-object" : "series";
      case "price-line":
        return "custom-price-line";
      case "marker":
        return "series-marker";
      case "primitive":
        return "primitive";
      default:
        return "series";
    }
  }
  function mn(t) {
    return t + t % 2;
  }
  function wn(t) {
    dn && void 0 !== window.chrome && t.addEventListener("mousedown", (t2) => {
      if (1 === t2.button) return t2.preventDefault(), false;
    });
  }
  var Mn = class {
    constructor(t, i, n) {
      this.kf = 0, this.Pf = null, this.Tf = { _t: Number.NEGATIVE_INFINITY, ut: Number.POSITIVE_INFINITY }, this.Rf = 0, this.Df = null, this.If = { _t: Number.NEGATIVE_INFINITY, ut: Number.POSITIVE_INFINITY }, this.Vf = null, this.Bf = false, this.Ef = null, this.Af = null, this.Lf = false, this.zf = false, this.Of = false, this.Nf = null, this.Ff = null, this.Wf = null, this.Hf = null, this.Uf = null, this.$f = null, this.jf = null, this.qf = 0, this.Yf = false, this.Kf = false, this.Zf = false, this.Gf = 0, this.Xf = null, this.Jf = !pn(), this.Qf = (t2) => {
        this.tp(t2);
      }, this.ip = (t2) => {
        if (this.np(t2)) {
          const i2 = this.sp(t2);
          if (++this.Rf, this.Df && this.Rf > 1) {
            const { ep: n2 } = this.rp(Sn(t2), this.If);
            n2 < 30 && !this.Of && this.hp(i2, this.lp.ap), this.op();
          }
        } else {
          const i2 = this.sp(t2);
          if (++this.kf, this.Pf && this.kf > 1) {
            const { ep: n2 } = this.rp(Sn(t2), this.Tf);
            n2 < 5 && !this.zf && this._p(i2, this.lp.up), this.cp();
          }
        }
      }, this.dp = t, this.lp = i, this.yn = n, this.fp();
    }
    m() {
      null !== this.Nf && (this.Nf(), this.Nf = null), null !== this.Ff && (this.Ff(), this.Ff = null), null !== this.Hf && (this.Hf(), this.Hf = null), null !== this.Uf && (this.Uf(), this.Uf = null), null !== this.$f && (this.$f(), this.$f = null), null !== this.Wf && (this.Wf(), this.Wf = null), this.pp(), this.cp();
    }
    vp(t) {
      this.Hf && this.Hf();
      const i = this.mp.bind(this);
      if (this.Hf = () => {
        this.dp.removeEventListener("mousemove", i);
      }, this.dp.addEventListener("mousemove", i), this.np(t)) return;
      const n = this.sp(t);
      this._p(n, this.lp.wp), this.Jf = true;
    }
    cp() {
      null !== this.Pf && clearTimeout(this.Pf), this.kf = 0, this.Pf = null, this.Tf = { _t: Number.NEGATIVE_INFINITY, ut: Number.POSITIVE_INFINITY };
    }
    op() {
      null !== this.Df && clearTimeout(this.Df), this.Rf = 0, this.Df = null, this.If = { _t: Number.NEGATIVE_INFINITY, ut: Number.POSITIVE_INFINITY };
    }
    mp(t) {
      if (this.Zf || null !== this.Af) return;
      if (this.np(t)) return;
      const i = this.sp(t);
      this._p(i, this.lp.Mp), this.Jf = true;
    }
    gp(t) {
      const i = Cn(t.changedTouches, u(this.Xf));
      if (null === i) return;
      if (this.Gf = xn(t), null !== this.jf) return;
      if (this.Kf) return;
      this.Yf = true;
      const n = this.rp(Sn(i), u(this.Af)), { bp: s, Sp: e2, ep: r2 } = n;
      if (this.Lf || !(r2 < 5)) {
        if (!this.Lf) {
          const t2 = 0.5 * s, i2 = e2 >= t2 && !this.yn.xp(), n2 = t2 > e2 && !this.yn.Cp();
          i2 || n2 || (this.Kf = true), this.Lf = true, this.Of = true, this.pp(), this.op();
        }
        if (!this.Kf) {
          const n2 = this.sp(t, i);
          this.hp(n2, this.lp.yp), bn(t);
        }
      }
    }
    kp(t) {
      if (0 !== t.button) return;
      const i = this.rp(Sn(t), u(this.Ef)), { ep: n } = i;
      if (n >= 5 && (this.zf = true, this.cp()), this.zf) {
        const i2 = this.sp(t);
        this._p(i2, this.lp.Pp);
      }
    }
    rp(t, i) {
      const n = Math.abs(i._t - t._t), s = Math.abs(i.ut - t.ut);
      return { bp: n, Sp: s, ep: n + s };
    }
    Tp(t) {
      let i = Cn(t.changedTouches, u(this.Xf));
      if (null === i && 0 === t.touches.length && (i = t.changedTouches[0]), null === i) return;
      this.Xf = null, this.Gf = xn(t), this.pp(), this.Af = null, this.$f && (this.$f(), this.$f = null);
      const n = this.sp(t, i);
      if (this.hp(n, this.lp.Rp), ++this.Rf, this.Df && this.Rf > 1) {
        const { ep: t2 } = this.rp(Sn(i), this.If);
        t2 < 30 && !this.Of && this.hp(n, this.lp.ap), this.op();
      } else this.Of || (this.hp(n, this.lp.Dp), this.lp.Dp && bn(t));
      0 === this.Rf && bn(t), 0 === t.touches.length && this.Bf && (this.Bf = false, bn(t));
    }
    tp(t) {
      if (0 !== t.button) return;
      const i = this.sp(t);
      if (this.Ef = null, this.Zf = false, this.Uf && (this.Uf(), this.Uf = null), fn()) {
        this.dp.ownerDocument.documentElement.removeEventListener("mouseleave", this.Qf);
      }
      if (!this.np(t)) if (this._p(i, this.lp.Ip), ++this.kf, this.Pf && this.kf > 1) {
        const { ep: n } = this.rp(Sn(t), this.Tf);
        n < 5 && !this.zf && this._p(i, this.lp.up), this.cp();
      } else this.zf || this._p(i, this.lp.Vp);
    }
    pp() {
      null !== this.Vf && (clearTimeout(this.Vf), this.Vf = null);
    }
    Bp(t) {
      if (null !== this.Xf) return;
      const i = t.changedTouches[0];
      this.Xf = i.identifier, this.Gf = xn(t);
      const n = this.dp.ownerDocument.documentElement;
      this.Of = false, this.Lf = false, this.Kf = false, this.Af = Sn(i), this.$f && (this.$f(), this.$f = null);
      {
        const i2 = this.gp.bind(this), s2 = this.Tp.bind(this);
        this.$f = () => {
          n.removeEventListener("touchmove", i2), n.removeEventListener("touchend", s2);
        }, n.addEventListener("touchmove", i2, { passive: false }), n.addEventListener("touchend", s2, { passive: false }), this.pp(), this.Vf = setTimeout(this.Ep.bind(this, t), 240);
      }
      const s = this.sp(t, i);
      this.hp(s, this.lp.Ap), this.Df || (this.Rf = 0, this.Df = setTimeout(this.op.bind(this), 500), this.If = Sn(i));
    }
    Lp(t) {
      if (0 !== t.button) return;
      const i = this.dp.ownerDocument.documentElement;
      fn() && i.addEventListener("mouseleave", this.Qf), this.zf = false, this.Ef = Sn(t), this.Uf && (this.Uf(), this.Uf = null);
      {
        const t2 = this.kp.bind(this), n2 = this.tp.bind(this);
        this.Uf = () => {
          i.removeEventListener("mousemove", t2), i.removeEventListener("mouseup", n2);
        }, i.addEventListener("mousemove", t2), i.addEventListener("mouseup", n2);
      }
      if (this.Zf = true, this.np(t)) return;
      const n = this.sp(t);
      this._p(n, this.lp.zp), this.Pf || (this.kf = 0, this.Pf = setTimeout(this.cp.bind(this), 500), this.Tf = Sn(t));
    }
    fp() {
      this.dp.addEventListener("mouseenter", this.vp.bind(this)), this.dp.addEventListener("touchcancel", this.pp.bind(this));
      {
        const t = this.dp.ownerDocument, i = (t2) => {
          this.lp.Op && (t2.composed && this.dp.contains(t2.composedPath()[0]) || t2.target && this.dp.contains(t2.target) || this.lp.Op());
        };
        this.Ff = () => {
          t.removeEventListener("touchstart", i);
        }, this.Nf = () => {
          t.removeEventListener("mousedown", i);
        }, t.addEventListener("mousedown", i), t.addEventListener("touchstart", i, { passive: true });
      }
      pn() && (this.Wf = () => {
        this.dp.removeEventListener("dblclick", this.ip);
      }, this.dp.addEventListener("dblclick", this.ip)), this.dp.addEventListener("mouseleave", this.Np.bind(this)), this.dp.addEventListener("touchstart", this.Bp.bind(this), { passive: true }), wn(this.dp), this.dp.addEventListener("mousedown", this.Lp.bind(this)), this.Fp(), this.dp.addEventListener("touchmove", () => {
      }, { passive: false });
    }
    Fp() {
      void 0 === this.lp.Wp && void 0 === this.lp.Hp && void 0 === this.lp.Up || (this.dp.addEventListener("touchstart", (t) => this.$p(t.touches), { passive: true }), this.dp.addEventListener("touchmove", (t) => {
        if (2 === t.touches.length && null !== this.jf && void 0 !== this.lp.Hp) {
          const i = gn(t.touches[0], t.touches[1]) / this.qf;
          this.lp.Hp(this.jf, i), bn(t);
        }
      }, { passive: false }), this.dp.addEventListener("touchend", (t) => {
        this.$p(t.touches);
      }));
    }
    $p(t) {
      1 === t.length && (this.Yf = false), 2 !== t.length || this.Yf || this.Bf ? this.jp() : this.qp(t);
    }
    qp(t) {
      const i = this.dp.getBoundingClientRect() || { left: 0, top: 0 };
      this.jf = { _t: (t[0].clientX - i.left + (t[1].clientX - i.left)) / 2, ut: (t[0].clientY - i.top + (t[1].clientY - i.top)) / 2 }, this.qf = gn(t[0], t[1]), void 0 !== this.lp.Wp && this.lp.Wp(), this.pp();
    }
    jp() {
      null !== this.jf && (this.jf = null, void 0 !== this.lp.Up && this.lp.Up());
    }
    Np(t) {
      if (this.Hf && this.Hf(), this.np(t)) return;
      if (!this.Jf) return;
      const i = this.sp(t);
      this._p(i, this.lp.Yp), this.Jf = !pn();
    }
    Ep(t) {
      const i = Cn(t.touches, u(this.Xf));
      if (null === i) return;
      const n = this.sp(t, i);
      this.hp(n, this.lp.Kp), this.Of = true, this.Bf = true;
    }
    np(t) {
      return t.sourceCapabilities && void 0 !== t.sourceCapabilities.firesTouchEvents ? t.sourceCapabilities.firesTouchEvents : xn(t) < this.Gf + 500;
    }
    hp(t, i) {
      i && i.call(this.lp, t);
    }
    _p(t, i) {
      i && i.call(this.lp, t);
    }
    sp(t, i) {
      const n = i || t, s = this.dp.getBoundingClientRect() || { left: 0, top: 0 };
      return { clientX: n.clientX, clientY: n.clientY, pageX: n.pageX, pageY: n.pageY, screenX: n.screenX, screenY: n.screenY, localX: n.clientX - s.left, localY: n.clientY - s.top, ctrlKey: t.ctrlKey, altKey: t.altKey, shiftKey: t.shiftKey, metaKey: t.metaKey, Zp: !t.type.startsWith("mouse") && "contextmenu" !== t.type && "click" !== t.type, Gp: t.type, Xp: n.target, gu: t.view, Jp: () => {
        "touchstart" !== t.type && bn(t);
      } };
    }
  };
  function gn(t, i) {
    const n = t.clientX - i.clientX, s = t.clientY - i.clientY;
    return Math.sqrt(n * n + s * s);
  }
  function bn(t) {
    t.cancelable && t.preventDefault();
  }
  function Sn(t) {
    return { _t: t.pageX, ut: t.pageY };
  }
  function xn(t) {
    return t.timeStamp || performance.now();
  }
  function Cn(t, i) {
    for (let n = 0; n < t.length; ++n) if (t[n].identifier === i) return t[n];
    return null;
  }
  var yn = class {
    constructor(t, i, n) {
      this.Qp = null, this.tv = null, this.iv = true, this.nv = null, this.sv = t, this.ev = t.rv()[i], this.hv = t.rv()[n], this.av = document.createElement("tr"), this.av.style.height = "1px", this.lv = document.createElement("td"), this.lv.style.position = "relative", this.lv.style.padding = "0", this.lv.style.margin = "0", this.lv.setAttribute("colspan", "3"), this.ov(), this.av.appendChild(this.lv), this.iv = this.sv.N().layout.panes.enableResize, this.iv ? this._v() : (this.Qp = null, this.tv = null);
    }
    m() {
      null !== this.tv && this.tv.m();
    }
    uv() {
      return this.av;
    }
    cv() {
      return size({ width: this.ev.cv().width, height: 1 });
    }
    dv() {
      return size({ width: this.ev.dv().width, height: 1 * window.devicePixelRatio });
    }
    fv(t, i, n) {
      const s = this.dv();
      t.fillStyle = this.sv.N().layout.panes.separatorColor, t.fillRect(i, n, s.width, s.height);
    }
    kt() {
      this.ov(), this.sv.N().layout.panes.enableResize !== this.iv && (this.iv = this.sv.N().layout.panes.enableResize, this.iv ? this._v() : (null !== this.Qp && (this.lv.removeChild(this.Qp.pv), this.lv.removeChild(this.Qp.vv), this.Qp = null), null !== this.tv && (this.tv.m(), this.tv = null)));
    }
    _v() {
      const t = document.createElement("div"), i = t.style;
      i.position = "fixed", i.display = "none", i.zIndex = "49", i.top = "0", i.left = "0", i.width = "100%", i.height = "100%", i.cursor = "row-resize", this.lv.appendChild(t);
      const n = document.createElement("div"), s = n.style;
      s.position = "absolute", s.zIndex = "50", s.top = "-4px", s.height = "9px", s.width = "100%", s.backgroundColor = "", s.cursor = "row-resize", this.lv.appendChild(n);
      const e2 = { wp: this.mv.bind(this), Yp: this.wv.bind(this), zp: this.Mv.bind(this), Ap: this.Mv.bind(this), Pp: this.gv.bind(this), yp: this.gv.bind(this), Ip: this.bv.bind(this), Rp: this.bv.bind(this) };
      this.tv = new Mn(n, e2, { xp: () => false, Cp: () => true }), this.Qp = { vv: n, pv: t };
    }
    ov() {
      this.lv.style.background = this.sv.N().layout.panes.separatorColor;
    }
    mv(t) {
      null !== this.Qp && (this.Qp.vv.style.backgroundColor = this.sv.N().layout.panes.separatorHoverColor);
    }
    wv(t) {
      null !== this.Qp && null === this.nv && (this.Qp.vv.style.backgroundColor = "");
    }
    Mv(t) {
      if (null === this.Qp) return;
      const i = this.ev.Sv().z_() + this.hv.Sv().z_(), n = i / (this.ev.cv().height + this.hv.cv().height), s = 30 * n;
      i <= 2 * s || (this.nv = { xv: t.pageY, Cv: this.ev.Sv().z_(), yv: i - s, kv: i, Pv: n, Tv: s }, this.Qp.pv.style.display = "block");
    }
    gv(t) {
      const i = this.nv;
      if (null === i) return;
      const n = (t.pageY - i.xv) * i.Pv, s = ni(i.Cv + n, i.Tv, i.yv);
      this.ev.Sv().O_(s), this.hv.Sv().O_(i.kv - s), this.sv.Qt().Pa();
    }
    bv(t) {
      null !== this.nv && null !== this.Qp && (this.nv = null, this.Qp.pv.style.display = "none");
    }
  };
  function kn(t, i) {
    return t.Rv - i.Rv;
  }
  function Pn(t, i, n) {
    const s = (t.Rv - i.Rv) / (t.wt - i.wt);
    return Math.sign(s) * Math.min(Math.abs(s), n);
  }
  var Tn = class {
    constructor(t, i, n, s) {
      this.Dv = null, this.Iv = null, this.Vv = null, this.Bv = null, this.Ev = null, this.Av = 0, this.Lv = 0, this.zv = t, this.Ov = i, this.Nv = n, this.ks = s;
    }
    Fv(t, i) {
      if (null !== this.Dv) {
        if (this.Dv.wt === i) return void (this.Dv.Rv = t);
        if (Math.abs(this.Dv.Rv - t) < this.ks) return;
      }
      this.Bv = this.Vv, this.Vv = this.Iv, this.Iv = this.Dv, this.Dv = { wt: i, Rv: t };
    }
    me(t, i) {
      if (null === this.Dv || null === this.Iv) return;
      if (i - this.Dv.wt > 50) return;
      let n = 0;
      const s = Pn(this.Dv, this.Iv, this.Ov), e2 = kn(this.Dv, this.Iv), r2 = [s], h2 = [e2];
      if (n += e2, null !== this.Vv) {
        const t2 = Pn(this.Iv, this.Vv, this.Ov);
        if (Math.sign(t2) === Math.sign(s)) {
          const i2 = kn(this.Iv, this.Vv);
          if (r2.push(t2), h2.push(i2), n += i2, null !== this.Bv) {
            const t3 = Pn(this.Vv, this.Bv, this.Ov);
            if (Math.sign(t3) === Math.sign(s)) {
              const i3 = kn(this.Vv, this.Bv);
              r2.push(t3), h2.push(i3), n += i3;
            }
          }
        }
      }
      let a2 = 0;
      for (let t2 = 0; t2 < r2.length; ++t2) a2 += h2[t2] / n * r2[t2];
      Math.abs(a2) < this.zv || (this.Ev = { Rv: t, wt: i }, this.Lv = a2, this.Av = function(t2, i2) {
        const n2 = Math.log(i2);
        return Math.log(1 * n2 / -t2) / n2;
      }(Math.abs(a2), this.Nv));
    }
    qc(t) {
      const i = u(this.Ev), n = t - i.wt;
      return i.Rv + this.Lv * (Math.pow(this.Nv, n) - 1) / Math.log(this.Nv);
    }
    jc(t) {
      return null === this.Ev || this.Wv(t) === this.Av;
    }
    Wv(t) {
      const i = t - u(this.Ev).wt;
      return Math.min(i, this.Av);
    }
  };
  var Rn = class {
    constructor(t, i) {
      this.Hv = void 0, this.Uv = void 0, this.$v = void 0, this.vn = false, this.jv = t, this.qv = i, this.Yv();
    }
    kt() {
      this.Yv();
    }
    Kv() {
      this.Hv && this.jv.removeChild(this.Hv), this.Uv && this.jv.removeChild(this.Uv), this.Hv = void 0, this.Uv = void 0;
    }
    Zv() {
      return this.vn !== this.Gv() || this.$v !== this.Xv();
    }
    Xv() {
      return this.qv.Qt().Xi().J(this.qv.N().layout.textColor) > 160 ? "dark" : "light";
    }
    Gv() {
      return this.qv.N().layout.attributionLogo;
    }
    Jv() {
      const t = new URL(location.href);
      return t.hostname ? "&utm_source=" + t.hostname + t.pathname : "";
    }
    Yv() {
      this.Zv() && (this.Kv(), this.vn = this.Gv(), this.vn && (this.$v = this.Xv(), this.Uv = document.createElement("style"), this.Uv.innerText = "a#tv-attr-logo{--fill:#131722;--stroke:#fff;position:absolute;left:10px;bottom:10px;height:19px;width:35px;margin:0;padding:0;border:0;z-index:3;}a#tv-attr-logo[data-dark]{--fill:#D1D4DC;--stroke:#131722;}", this.Hv = document.createElement("a"), this.Hv.href = `https://www.tradingview.com/?utm_medium=lwc-link&utm_campaign=lwc-chart${this.Jv()}`, this.Hv.title = "Charting by TradingView", this.Hv.id = "tv-attr-logo", this.Hv.target = "_blank", this.Hv.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="35" height="19" fill="none"><g fill-rule="evenodd" clip-path="url(#a)" clip-rule="evenodd"><path fill="var(--stroke)" d="M2 0H0v10h6v9h21.4l.5-1.3 6-15 1-2.7H23.7l-.5 1.3-.2.6a5 5 0 0 0-7-.9V0H2Zm20 17h4l5.2-13 .8-2h-7l-1 2.5-.2.5-1.5 3.8-.3.7V17Zm-.8-10a3 3 0 0 0 .7-2.7A3 3 0 1 0 16.8 7h4.4ZM14 7V2H2v6h6v9h4V7h2Z"/><path fill="var(--fill)" d="M14 2H2v6h6v9h6V2Zm12 15h-7l6-15h7l-6 15Zm-7-9a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"/></g><defs><clipPath id="a"><path fill="var(--stroke)" d="M0 0h35v19H0z"/></clipPath></defs></svg>', this.Hv.toggleAttribute("data-dark", "dark" === this.$v), this.jv.appendChild(this.Uv), this.jv.appendChild(this.Hv)));
    }
  };
  function Dn(t, n) {
    const s = u(t.ownerDocument).createElement("canvas");
    t.appendChild(s);
    const e2 = bindTo(s, { type: "device-pixel-content-box", options: { allowResizeObserver: true }, transform: (t2, i) => ({ width: Math.max(t2.width, i.width), height: Math.max(t2.height, i.height) }) });
    return e2.resizeCanvasElement(n), e2;
  }
  function In(t) {
    t.width = 1, t.height = 1, t.getContext("2d")?.clearRect(0, 0, 1, 1);
  }
  function Vn(t, i, n, s) {
    t.qh && t.qh(i, n, s);
  }
  function Bn(t, i, n, s) {
    t.st(i, n, s);
  }
  function En(t, i, n, s) {
    const e2 = t(n, s);
    for (const t2 of e2) {
      const n2 = t2.Tt(s);
      null !== n2 && i(n2);
    }
  }
  function An(t, i) {
    return (n) => {
      if (!function(t2) {
        return void 0 !== t2.Ft;
      }(n)) return [];
      return (n.Ft()?.cl() ?? "") !== i ? [] : n.Ga?.(t) ?? [];
    };
  }
  function Ln(t, i, n, s) {
    if (!t.length) return;
    let e2 = 0;
    const r2 = t[0].$t(s, true);
    let h2 = 1 === i ? n / 2 - (t[0].Hi() - r2 / 2) : t[0].Hi() - r2 / 2 - n / 2;
    h2 = Math.max(0, h2);
    for (let r3 = 1; r3 < t.length; r3++) {
      const a2 = t[r3], l2 = t[r3 - 1], o2 = l2.$t(s, false), _2 = a2.Hi(), u2 = l2.Hi();
      if (1 === i ? _2 > u2 - o2 : _2 < u2 + o2) {
        const s2 = u2 - o2 * i;
        a2.Ui(s2);
        const r4 = s2 - i * o2 / 2;
        if ((1 === i ? r4 < 0 : r4 > n) && h2 > 0) {
          const s3 = 1 === i ? -1 - r4 : r4 - n, a3 = Math.min(s3, h2);
          for (let n2 = e2; n2 < t.length; n2++) t[n2].Ui(t[n2].Hi() + i * a3);
          h2 -= a3;
        }
      } else e2 = r3, h2 = 1 === i ? u2 - o2 - _2 : _2 - (u2 + o2);
    }
  }
  var zn = class {
    constructor(i, n, s, e2) {
      this.Ki = null, this.Qv = null, this.tm = false, this.im = new rt(200), this.nm = null, this.sm = 0, this.rm = false, this.hm = () => {
        this.rm || this.yt.am().Qt().mr();
      }, this.lm = () => {
        this.rm || this.yt.am().Qt().mr();
      }, this.yt = i, this.yn = n, this.ko = n.layout, this.wd = s, this.om = "left" === e2, this._m = An("normal", e2), this.um = An("top", e2), this.dm = An("bottom", e2), this.lv = document.createElement("div"), this.lv.style.height = "100%", this.lv.style.overflow = "hidden", this.lv.style.width = "25px", this.lv.style.left = "0", this.lv.style.position = "relative", this.fm = Dn(this.lv, size({ width: 16, height: 16 })), this.fm.subscribeSuggestedBitmapSizeChanged(this.hm);
      const r2 = this.fm.canvasElement;
      r2.style.position = "absolute", r2.style.zIndex = "1", r2.style.left = "0", r2.style.top = "0", this.pm = Dn(this.lv, size({ width: 16, height: 16 })), this.pm.subscribeSuggestedBitmapSizeChanged(this.lm);
      const h2 = this.pm.canvasElement;
      h2.style.position = "absolute", h2.style.zIndex = "2", h2.style.left = "0", h2.style.top = "0";
      const a2 = { zp: this.Mv.bind(this), Ap: this.Mv.bind(this), Pp: this.gv.bind(this), yp: this.gv.bind(this), Op: this.vm.bind(this), Ip: this.bv.bind(this), Rp: this.bv.bind(this), up: this.wm.bind(this), ap: this.wm.bind(this), wp: this.Mm.bind(this), Yp: this.wv.bind(this) };
      this.tv = new Mn(this.pm.canvasElement, a2, { xp: () => !this.yn.handleScroll.vertTouchDrag, Cp: () => true });
    }
    m() {
      this.tv.m(), this.pm.unsubscribeSuggestedBitmapSizeChanged(this.lm), In(this.pm.canvasElement), this.pm.dispose(), this.fm.unsubscribeSuggestedBitmapSizeChanged(this.hm), In(this.fm.canvasElement), this.fm.dispose(), null !== this.Ki && this.Ki.a_().u(this), this.Ki = null;
    }
    uv() {
      return this.lv;
    }
    k() {
      return this.ko.fontSize;
    }
    gm() {
      const t = this.wd.N();
      return this.nm !== t.P && (this.im.Os(), this.nm = t.P), t;
    }
    bm() {
      if (null === this.Ki) return 0;
      let t = 0;
      const i = this.gm(), n = u(this.fm.canvasElement.getContext("2d", { colorSpace: this.yt.am().N().layout.colorSpace }));
      n.save();
      const s = this.Ki.El();
      n.font = this.Sm(), s.length > 0 && (t = Math.max(this.im.Ii(n, s[0].io), this.im.Ii(n, s[s.length - 1].io)));
      const e2 = this.xm();
      for (let i2 = e2.length; i2--; ) {
        const s2 = this.im.Ii(n, e2[i2].ri());
        s2 > t && (t = s2);
      }
      const r2 = this.Ki.Lt();
      if (null !== r2 && null !== this.Qv && (2 !== (h2 = this.yn.crosshair).mode && h2.horzLine.visible && h2.horzLine.labelVisible)) {
        const i2 = this.Ki.Tn(1, r2), s2 = this.Ki.Tn(this.Qv.height - 2, r2);
        t = Math.max(t, this.im.Ii(n, this.Ki.Ji(Math.floor(Math.min(i2, s2)) + 0.11111111111111, r2)), this.im.Ii(n, this.Ki.Ji(Math.ceil(Math.max(i2, s2)) - 0.11111111111111, r2)));
      }
      var h2;
      n.restore();
      const a2 = t || 34;
      return mn(Math.ceil(i.S + i.C + i.V + i.B + 5 + a2));
    }
    Cm(t) {
      null !== this.Qv && equalSizes(this.Qv, t) || (this.Qv = t, this.rm = true, this.fm.resizeCanvasElement(t), this.pm.resizeCanvasElement(t), this.rm = false, this.lv.style.width = `${t.width}px`, this.lv.style.height = `${t.height}px`);
    }
    ym() {
      return u(this.Qv).width;
    }
    un(t) {
      this.Ki !== t && (null !== this.Ki && this.Ki.a_().u(this), this.Ki = t, t.a_().i(this.po.bind(this), this));
    }
    Ft() {
      return this.Ki;
    }
    Os() {
      const t = this.yt.Sv();
      this.yt.am().Qt().eu(t, u(this.Ft()));
    }
    km(t) {
      if (null === this.Qv) return;
      const i = { colorSpace: this.yt.am().N().layout.colorSpace };
      if (1 !== t) {
        this.Pm(), this.fm.applySuggestedBitmapSize();
        const t2 = tryCreateCanvasRenderingTarget2D(this.fm, i);
        null !== t2 && (t2.useBitmapCoordinateSpace((t3) => {
          this.Tm(t3), this.Rm(t3);
        }), this.yt.Dm(t2, this.dm), this.Im(t2), this.yt.Dm(t2, this._m), this.Vm(t2));
      }
      this.pm.applySuggestedBitmapSize();
      const n = tryCreateCanvasRenderingTarget2D(this.pm, i);
      null !== n && (n.useBitmapCoordinateSpace(({ context: t2, bitmapSize: i2 }) => {
        t2.clearRect(0, 0, i2.width, i2.height);
      }), this.Bm(n), this.yt.Dm(n, this.um));
    }
    dv() {
      return this.fm.bitmapSize;
    }
    fv(t, i, n, s) {
      const e2 = this.dv();
      if (e2.width > 0 && e2.height > 0 && (t.drawImage(this.fm.canvasElement, i, n), s)) {
        const s2 = this.pm.canvasElement;
        t.drawImage(s2, i, n);
      }
    }
    kt() {
      this.Ki?.El();
    }
    Mv(t) {
      if (null === this.Ki || this.Ki.Gi() || !this.yn.handleScale.axisPressedMouseMove.price) return;
      const i = this.yt.am().Qt(), n = this.yt.Sv();
      this.tm = true, i.G_(n, this.Ki, t.localY);
    }
    gv(t) {
      if (null === this.Ki || !this.yn.handleScale.axisPressedMouseMove.price) return;
      const i = this.yt.am().Qt(), n = this.yt.Sv(), s = this.Ki;
      i.X_(n, s, t.localY);
    }
    vm() {
      if (null === this.Ki || !this.yn.handleScale.axisPressedMouseMove.price) return;
      const t = this.yt.am().Qt(), i = this.yt.Sv(), n = this.Ki;
      this.tm && (this.tm = false, t.J_(i, n));
    }
    bv(t) {
      if (null === this.Ki || !this.yn.handleScale.axisPressedMouseMove.price) return;
      const i = this.yt.am().Qt(), n = this.yt.Sv();
      this.tm = false, i.J_(n, this.Ki);
    }
    wm(t) {
      this.yn.handleScale.axisDoubleClickReset.price && this.Os();
    }
    Mm(t) {
      if (null === this.Ki) return;
      !this.yt.am().Qt().N().handleScale.axisPressedMouseMove.price || this.Ki.je() || this.Ki.Lo() || this.Em(1);
    }
    wv(t) {
      this.Em(0);
    }
    xm() {
      const t = [], i = null === this.Ki ? void 0 : this.Ki;
      return ((n) => {
        for (let s = 0; s < n.length; ++s) {
          const e2 = n[s].qn(this.yt.Sv(), i);
          for (let i2 = 0; i2 < e2.length; i2++) t.push(e2[i2]);
        }
      })(this.yt.Sv().Dt()), t;
    }
    Tm({ context: t, bitmapSize: i }) {
      const { width: n, height: s } = i, e2 = this.yt.Sv().Qt(), r2 = e2.$(), h2 = e2.ef();
      r2 === h2 ? z(t, 0, 0, n, s, r2) : F(t, 0, 0, n, s, r2, h2);
    }
    Rm({ context: t, bitmapSize: i, horizontalPixelRatio: n }) {
      if (null === this.Qv || null === this.Ki || !this.Ki.N().borderVisible) return;
      t.fillStyle = this.Ki.N().borderColor;
      const s = Math.max(1, Math.floor(this.gm().S * n));
      let e2;
      e2 = this.om ? i.width - s : 0, t.fillRect(e2, 0, s, i.height);
    }
    Im(t) {
      if (null === this.Qv || null === this.Ki) return;
      const i = this.Ki.El(), n = this.Ki.N(), s = this.gm(), e2 = this.om ? this.Qv.width - s.C : 0;
      n.borderVisible && n.ticksVisible && t.useBitmapCoordinateSpace(({ context: t2, horizontalPixelRatio: r2, verticalPixelRatio: h2 }) => {
        t2.fillStyle = n.borderColor;
        const a2 = Math.max(1, Math.floor(h2)), l2 = Math.floor(0.5 * h2), o2 = Math.round(s.C * r2);
        t2.beginPath();
        for (const n2 of i) t2.rect(Math.floor(e2 * r2), Math.round(n2.Rl * h2) - l2, o2, a2);
        t2.fill();
      }), t.useMediaCoordinateSpace(({ context: t2 }) => {
        t2.font = this.Sm(), t2.fillStyle = n.textColor ?? this.ko.textColor, t2.textAlign = this.om ? "right" : "left", t2.textBaseline = "middle";
        const r2 = this.om ? Math.round(e2 - s.V) : Math.round(e2 + s.C + s.V), h2 = i.map((i2) => this.im.Di(t2, i2.io));
        for (let n2 = i.length; n2--; ) {
          const s2 = i[n2];
          t2.fillText(s2.io, r2, s2.Rl + h2[n2]);
        }
      });
    }
    Pm() {
      if (null === this.Qv || null === this.Ki) return;
      let t = this.Qv.height / 2;
      const i = [], n = this.Ki.Dt().slice(), s = this.yt.Sv(), e2 = this.gm();
      this.Ki === s.Gs() && this.yt.Sv().Dt().forEach((t2) => {
        s.Zs(t2) && n.push(t2);
      });
      const r2 = this.Ki.Cl()[0], h2 = this.Ki;
      n.forEach((n2) => {
        const e3 = n2.qn(s, h2);
        e3.forEach((t2) => {
          t2.$i() && null === t2.Wi() && (t2.Ui(null), i.push(t2));
        }), r2 === n2 && e3.length > 0 && (t = e3[0].Ei());
      });
      this.Ki.N().alignLabels && this.Am(i, e2, t);
    }
    Am(t, i, n) {
      if (null === this.Qv) return;
      const s = t.filter((t2) => t2.Ei() <= n), e2 = t.filter((t2) => t2.Ei() > n);
      s.sort((t2, i2) => i2.Ei() - t2.Ei()), s.length && e2.length && e2.push(s[0]), e2.sort((t2, i2) => t2.Ei() - i2.Ei());
      for (const n2 of t) {
        const t2 = Math.floor(n2.$t(i) / 2), s2 = n2.Ei();
        s2 > -t2 && s2 < t2 && n2.Ui(t2), s2 > this.Qv.height - t2 && s2 < this.Qv.height + t2 && n2.Ui(this.Qv.height - t2);
      }
      Ln(s, 1, this.Qv.height, i), Ln(e2, -1, this.Qv.height, i);
    }
    Vm(t) {
      if (null === this.Qv) return;
      const i = this.xm(), n = this.gm(), s = this.om ? "right" : "left";
      i.forEach((i2) => {
        if (i2.ji()) {
          i2.Tt(u(this.Ki)).st(t, n, this.im, s);
        }
      });
    }
    Bm(t) {
      if (null === this.Qv || null === this.Ki) return;
      const i = this.yt.am().Qt(), n = [], s = this.yt.Sv(), e2 = i.Rd().qn(s, this.Ki);
      e2.length && n.push(e2);
      const r2 = this.gm(), h2 = this.om ? "right" : "left";
      n.forEach((i2) => {
        i2.forEach((i3) => {
          i3.Tt(u(this.Ki)).st(t, r2, this.im, h2);
        });
      });
    }
    Em(t) {
      this.lv.style.cursor = 1 === t ? "ns-resize" : "default";
    }
    po() {
      const t = this.bm();
      this.sm < t && this.yt.am().Qt().Pa(), this.sm = t;
    }
    Sm() {
      return x(this.ko.fontSize, this.ko.fontFamily);
    }
  };
  function On(t, i) {
    return t.Ka?.(i) ?? [];
  }
  function Nn(t, i) {
    return t.jn?.(i) ?? [];
  }
  function Fn(t, i) {
    return t.cn?.(i) ?? [];
  }
  function Wn(t, i) {
    return t.ja?.(i) ?? [];
  }
  var Hn = class _Hn {
    constructor(i, n) {
      this.Qv = size({ width: 0, height: 0 }), this.Lm = null, this.zm = null, this.Om = null, this.Nm = null, this.Fm = false, this.Wm = new d(), this.Hm = new d(), this.Um = 0, this.$m = false, this.jm = null, this.qm = false, this.Ym = null, this.Km = null, this.rm = false, this.hm = () => {
        this.rm || null === this.Zm || this.sn().mr();
      }, this.lm = () => {
        this.rm || null === this.Zm || this.sn().mr();
      }, this.qv = i, this.Zm = n, this.Zm.fu().i(this.Gm.bind(this), this, true), this.Xm = document.createElement("td"), this.Xm.style.padding = "0", this.Xm.style.position = "relative";
      const s = document.createElement("div");
      s.style.width = "100%", s.style.height = "100%", s.style.position = "relative", s.style.overflow = "hidden", this.Jm = document.createElement("td"), this.Jm.style.padding = "0", this.Qm = document.createElement("td"), this.Qm.style.padding = "0", this.Xm.appendChild(s), this.fm = Dn(s, size({ width: 16, height: 16 })), this.fm.subscribeSuggestedBitmapSizeChanged(this.hm);
      const e2 = this.fm.canvasElement;
      e2.style.position = "absolute", e2.style.zIndex = "1", e2.style.left = "0", e2.style.top = "0", this.pm = Dn(s, size({ width: 16, height: 16 })), this.pm.subscribeSuggestedBitmapSizeChanged(this.lm);
      const r2 = this.pm.canvasElement;
      r2.style.position = "absolute", r2.style.zIndex = "2", r2.style.left = "0", r2.style.top = "0", this.av = document.createElement("tr"), this.av.appendChild(this.Jm), this.av.appendChild(this.Xm), this.av.appendChild(this.Qm), this.tw(), this.tv = new Mn(this.pm.canvasElement, this, { xp: () => null === this.jm && !this.qv.N().handleScroll.vertTouchDrag, Cp: () => null === this.jm && !this.qv.N().handleScroll.horzTouchDrag });
    }
    m() {
      null !== this.Lm && this.Lm.m(), null !== this.zm && this.zm.m(), this.Om = null, this.pm.unsubscribeSuggestedBitmapSizeChanged(this.lm), In(this.pm.canvasElement), this.pm.dispose(), this.fm.unsubscribeSuggestedBitmapSizeChanged(this.hm), In(this.fm.canvasElement), this.fm.dispose(), null !== this.Zm && (this.Zm.fu().u(this), this.Zm.m()), this.tv.m();
    }
    Sv() {
      return u(this.Zm);
    }
    iw(t) {
      null !== this.Zm && this.Zm.fu().u(this), this.Zm = t, null !== this.Zm && this.Zm.fu().i(_Hn.prototype.Gm.bind(this), this, true), this.tw(), this.qv.rv().indexOf(this) === this.qv.rv().length - 1 ? (this.Om = this.Om ?? new Rn(this.Xm, this.qv), this.Om.kt()) : (this.Om?.Kv(), this.Om = null);
    }
    am() {
      return this.qv;
    }
    uv() {
      return this.av;
    }
    tw() {
      if (null !== this.Zm && (this.nw(), 0 !== this.sn().Jn().length)) {
        if (null !== this.Lm) {
          const t = this.Zm.K_();
          this.Lm.un(u(t));
        }
        if (null !== this.zm) {
          const t = this.Zm.Z_();
          this.zm.un(u(t));
        }
      }
    }
    sw() {
      null !== this.Lm && this.Lm.kt(), null !== this.zm && this.zm.kt();
    }
    z_() {
      return null !== this.Zm ? this.Zm.z_() : 0;
    }
    O_(t) {
      this.Zm && this.Zm.O_(t);
    }
    wp(t) {
      if (!this.Zm) return;
      this.ew();
      const i = t.localX, n = t.localY;
      this.rw(i, n, t);
    }
    zp(t) {
      this.ew(), this.hw(), this.rw(t.localX, t.localY, t);
    }
    Mp(t) {
      if (!this.Zm) return;
      this.ew();
      const i = t.localX, n = t.localY;
      this.rw(i, n, t);
    }
    Vp(t) {
      null !== this.Zm && (this.ew(), this.rw(t.localX, t.localY, t), this.aw(t));
    }
    up(t) {
      null !== this.Zm && this.lw(this.Hm, t);
    }
    ap(t) {
      this.up(t);
    }
    Pp(t) {
      this.ew(), this.ow(t), this.rw(t.localX, t.localY, t);
    }
    Ip(t) {
      null !== this.Zm && (this.ew(), this.$m = false, this._w(t));
    }
    Dp(t) {
      null !== this.Zm && this.aw(t);
    }
    Kp(t) {
      if (this.$m = true, null === this.jm) {
        const i = { x: t.localX, y: t.localY };
        this.uw(i, i, t);
      }
    }
    Yp(t) {
      null !== this.Zm && (this.ew(), this.Zm.Qt().kd(null), this.cw());
    }
    dw() {
      return this.Wm;
    }
    fw() {
      return this.Hm;
    }
    Wp() {
      this.Um = 1, this.sn().cs();
    }
    Hp(t, i) {
      if (!this.qv.N().handleScale.pinch) return;
      const n = 5 * (i - this.Um);
      this.Um = i, this.sn().Od(t._t, n);
    }
    Ap(t) {
      this.$m = false, this.qm = null !== this.jm, this.hw();
      const i = this.sn().Rd();
      null !== this.jm && i.It() && (this.Ym = { x: i.ni(), y: i.si() }, this.jm = { x: t.localX, y: t.localY });
    }
    yp(t) {
      if (null === this.Zm) return;
      const i = t.localX, n = t.localY;
      if (null === this.jm) this.ow(t);
      else {
        this.qm = false;
        const s = u(this.Ym), e2 = s.x + (i - this.jm.x), r2 = s.y + (n - this.jm.y);
        this.rw(e2, r2, t);
      }
    }
    Rp(t) {
      0 === this.am().N().trackingMode.exitMode && (this.qm = true), this.pw(), this._w(t);
    }
    Qs(t, i) {
      const n = this.Zm;
      return null === n ? null : Bi(n, t, i);
    }
    mw(i, n) {
      u("left" === n ? this.Lm : this.zm).Cm(size({ width: i, height: this.Qv.height }));
    }
    cv() {
      return this.Qv;
    }
    Cm(t) {
      equalSizes(this.Qv, t) || (this.Qv = t, this.rm = true, this.fm.resizeCanvasElement(t), this.pm.resizeCanvasElement(t), this.rm = false, this.Xm.style.width = t.width + "px", this.Xm.style.height = t.height + "px");
    }
    ww() {
      const t = u(this.Zm);
      t.q_(t.K_()), t.q_(t.Z_());
      for (const i of t.Cl()) if (t.Zs(i)) {
        const n = i.Ft();
        null !== n && t.q_(n), i.Nn();
      }
      for (const i of t.vu()) i.Nn();
    }
    dv() {
      return this.fm.bitmapSize;
    }
    fv(t, i, n, s) {
      const e2 = this.dv();
      if (e2.width > 0 && e2.height > 0 && (t.drawImage(this.fm.canvasElement, i, n), s)) {
        const s2 = this.pm.canvasElement;
        null !== t && t.drawImage(s2, i, n);
      }
    }
    km(t) {
      if (0 === t) return;
      if (null === this.Zm) return;
      t > 1 && this.ww(), null !== this.Lm && this.Lm.km(t), null !== this.zm && this.zm.km(t);
      const i = { colorSpace: this.qv.N().layout.colorSpace };
      if (1 !== t) {
        this.fm.applySuggestedBitmapSize();
        const t2 = tryCreateCanvasRenderingTarget2D(this.fm, i);
        null !== t2 && (t2.useBitmapCoordinateSpace((t3) => {
          this.Tm(t3);
        }), this.Zm && (this.Mw(t2, On), this.gw(t2), this.Mw(t2, Nn), this.Mw(t2, Fn)));
      }
      this.pm.applySuggestedBitmapSize();
      const n = tryCreateCanvasRenderingTarget2D(this.pm, i);
      null !== n && (n.useBitmapCoordinateSpace(({ context: t2, bitmapSize: i2 }) => {
        t2.clearRect(0, 0, i2.width, i2.height);
      }), this.bw(n), this.Mw(n, Wn), this.Mw(n, Fn));
    }
    Sw() {
      return this.Lm;
    }
    xw() {
      return this.zm;
    }
    Dm(t, i) {
      this.Mw(t, i);
    }
    Gm() {
      null !== this.Zm && this.Zm.fu().u(this), this.Zm = null;
    }
    aw(t) {
      this.lw(this.Wm, t);
    }
    lw(t, i) {
      const n = i.localX, s = i.localY;
      t.v() && t.p(this.sn().Et().Rc(n), { x: n, y: s }, i);
    }
    Tm({ context: t, bitmapSize: i }) {
      const { width: n, height: s } = i, e2 = this.sn(), r2 = e2.$(), h2 = e2.ef();
      r2 === h2 ? z(t, 0, 0, n, s, h2) : F(t, 0, 0, n, s, r2, h2);
    }
    gw(t) {
      const i = u(this.Zm), n = i.pu().wr().Tt(i);
      null !== n && n.st(t, false);
    }
    bw(t) {
      this.Cw(t, Nn, Bn, this.sn().Rd());
    }
    Mw(t, i) {
      const n = u(this.Zm), s = n.au(), e2 = n.vu();
      for (const n2 of e2) this.Cw(t, i, Vn, n2);
      for (const n2 of s) this.Cw(t, i, Vn, n2);
      for (const n2 of e2) this.Cw(t, i, Bn, n2);
      for (const n2 of s) this.Cw(t, i, Bn, n2);
    }
    Cw(t, i, n, s) {
      const e2 = u(this.Zm), r2 = e2.Qt().ou(), h2 = null !== r2 && r2.lu === s, a2 = null !== r2 && h2 && void 0 !== r2.wu ? r2.wu.ie : void 0;
      En(i, (i2) => n(i2, t, h2, a2), s, e2);
    }
    nw() {
      if (null === this.Zm) return;
      const t = this.qv, i = this.Zm.K_().N().visible, n = this.Zm.Z_().N().visible;
      i || null === this.Lm || (this.Jm.removeChild(this.Lm.uv()), this.Lm.m(), this.Lm = null), n || null === this.zm || (this.Qm.removeChild(this.zm.uv()), this.zm.m(), this.zm = null);
      const s = t.Qt().Zd();
      i && null === this.Lm && (this.Lm = new zn(this, t.N(), s, "left"), this.Jm.appendChild(this.Lm.uv())), n && null === this.zm && (this.zm = new zn(this, t.N(), s, "right"), this.Qm.appendChild(this.zm.uv()));
    }
    yw(t) {
      return t.Zp && this.$m || null !== this.jm;
    }
    rw(t, i, n) {
      t = Math.max(0, Math.min(t, this.Qv.width - 1)), i = Math.max(0, Math.min(i, this.Qv.height - 1)), this.sn().jd(t, i, n, u(this.Zm));
    }
    cw() {
      this.sn().Yd();
    }
    pw() {
      this.qm && (this.jm = null, this.cw());
    }
    uw(t, i, n) {
      this.jm = t, this.qm = false, this.rw(i.x, i.y, n);
      const s = this.sn().Rd();
      this.Ym = { x: s.ni(), y: s.si() };
    }
    sn() {
      return this.qv.Qt();
    }
    _w(t) {
      if (!this.Fm) return;
      const i = this.sn(), n = this.Sv();
      if (i.iu(n, n.Pn()), this.Nm = null, this.Fm = false, i.Hd(), null !== this.Km) {
        const t2 = performance.now(), n2 = i.Et();
        this.Km.me(n2.Ac(), t2), this.Km.jc(t2) || i.ps(this.Km);
      }
    }
    ew() {
      this.jm = null;
    }
    hw() {
      if (!this.Zm) return;
      if (this.sn().cs(), document.activeElement !== document.body && document.activeElement !== document.documentElement) u(document.activeElement).blur();
      else {
        const t = document.getSelection();
        null !== t && t.removeAllRanges();
      }
      !this.Zm.Pn().Gi() && this.sn().Et().Gi();
    }
    ow(t) {
      if (null === this.Zm) return;
      const i = this.sn(), n = i.Et();
      if (n.Gi()) return;
      const s = this.qv.N(), e2 = s.handleScroll, r2 = s.kineticScroll;
      if ((!e2.pressedMouseMove || t.Zp) && (!e2.horzTouchDrag && !e2.vertTouchDrag || !t.Zp)) return;
      const h2 = this.Zm.Pn(), a2 = performance.now();
      if (null !== this.Nm || this.yw(t) || (this.Nm = { x: t.clientX, y: t.clientY, Sf: a2, kw: t.localX, Pw: t.localY }), null !== this.Nm && !this.Fm && (this.Nm.x !== t.clientX || this.Nm.y !== t.clientY)) {
        if (t.Zp && r2.touch || !t.Zp && r2.mouse) {
          const t2 = n.fl();
          this.Km = new Tn(0.2 / t2, 7 / t2, 0.997, 15 / t2), this.Km.Fv(n.Ac(), this.Nm.Sf);
        } else this.Km = null;
        h2.Gi() || i.Q_(this.Zm, h2, t.localY), i.Fd(t.localX), this.Fm = true;
      }
      this.Fm && (h2.Gi() || i.tu(this.Zm, h2, t.localY), i.Wd(t.localX), null !== this.Km && this.Km.Fv(n.Ac(), a2));
    }
  };
  var Un = class {
    constructor(i, n, s, e2, r2) {
      this.xt = true, this.Qv = size({ width: 0, height: 0 }), this.hm = () => this.km(3), this.om = "left" === i, this.wd = s.Zd, this.yn = n, this.Tw = e2, this.Rw = r2, this.lv = document.createElement("div"), this.lv.style.width = "25px", this.lv.style.height = "100%", this.lv.style.overflow = "hidden", this.fm = Dn(this.lv, size({ width: 16, height: 16 })), this.fm.subscribeSuggestedBitmapSizeChanged(this.hm);
    }
    m() {
      this.fm.unsubscribeSuggestedBitmapSizeChanged(this.hm), In(this.fm.canvasElement), this.fm.dispose();
    }
    uv() {
      return this.lv;
    }
    cv() {
      return this.Qv;
    }
    Cm(t) {
      equalSizes(this.Qv, t) || (this.Qv = t, this.fm.resizeCanvasElement(t), this.lv.style.width = `${t.width}px`, this.lv.style.height = `${t.height}px`, this.xt = true);
    }
    km(t) {
      if (t < 3 && !this.xt) return;
      if (0 === this.Qv.width || 0 === this.Qv.height) return;
      this.xt = false, this.fm.applySuggestedBitmapSize();
      const i = tryCreateCanvasRenderingTarget2D(this.fm, { colorSpace: this.yn.layout.colorSpace });
      null !== i && i.useBitmapCoordinateSpace((t2) => {
        this.Tm(t2), this.Rm(t2);
      });
    }
    dv() {
      return this.fm.bitmapSize;
    }
    fv(t, i, n) {
      const s = this.dv();
      s.width > 0 && s.height > 0 && t.drawImage(this.fm.canvasElement, i, n);
    }
    Rm({ context: t, bitmapSize: i, horizontalPixelRatio: n, verticalPixelRatio: s }) {
      if (!this.Tw()) return;
      t.fillStyle = this.yn.timeScale.borderColor;
      const e2 = Math.floor(this.wd.N().S * n), r2 = Math.floor(this.wd.N().S * s), h2 = this.om ? i.width - e2 : 0;
      t.fillRect(h2, 0, e2, r2);
    }
    Tm({ context: t, bitmapSize: i }) {
      z(t, 0, 0, i.width, i.height, this.Rw());
    }
  };
  function $n(t) {
    return (i) => i.Xa?.(t) ?? [];
  }
  var jn = $n("normal");
  var qn = $n("top");
  var Yn = $n("bottom");
  var Kn = class {
    constructor(i, n) {
      this.Dw = null, this.Iw = null, this.M = null, this.Vw = false, this.Qv = size({ width: 0, height: 0 }), this.Bw = new d(), this.im = new rt(5), this.rm = false, this.hm = () => {
        this.rm || this.qv.Qt().mr();
      }, this.lm = () => {
        this.rm || this.qv.Qt().mr();
      }, this.qv = i, this.xu = n, this.yn = i.N().layout, this.Hv = document.createElement("tr"), this.Ew = document.createElement("td"), this.Ew.style.padding = "0", this.Aw = document.createElement("td"), this.Aw.style.padding = "0", this.lv = document.createElement("td"), this.lv.style.height = "25px", this.lv.style.padding = "0", this.Lw = document.createElement("div"), this.Lw.style.width = "100%", this.Lw.style.height = "100%", this.Lw.style.position = "relative", this.Lw.style.overflow = "hidden", this.lv.appendChild(this.Lw), this.fm = Dn(this.Lw, size({ width: 16, height: 16 })), this.fm.subscribeSuggestedBitmapSizeChanged(this.hm);
      const s = this.fm.canvasElement;
      s.style.position = "absolute", s.style.zIndex = "1", s.style.left = "0", s.style.top = "0", this.pm = Dn(this.Lw, size({ width: 16, height: 16 })), this.pm.subscribeSuggestedBitmapSizeChanged(this.lm);
      const e2 = this.pm.canvasElement;
      e2.style.position = "absolute", e2.style.zIndex = "2", e2.style.left = "0", e2.style.top = "0", this.Hv.appendChild(this.Ew), this.Hv.appendChild(this.lv), this.Hv.appendChild(this.Aw), this.zw(), this.qv.Qt().L_().i(this.zw.bind(this), this), this.tv = new Mn(this.pm.canvasElement, this, { xp: () => true, Cp: () => !this.qv.N().handleScroll.horzTouchDrag });
    }
    m() {
      this.tv.m(), null !== this.Dw && this.Dw.m(), null !== this.Iw && this.Iw.m(), this.pm.unsubscribeSuggestedBitmapSizeChanged(this.lm), In(this.pm.canvasElement), this.pm.dispose(), this.fm.unsubscribeSuggestedBitmapSizeChanged(this.hm), In(this.fm.canvasElement), this.fm.dispose();
    }
    uv() {
      return this.Hv;
    }
    Ow() {
      return this.Dw;
    }
    Nw() {
      return this.Iw;
    }
    zp(t) {
      if (this.Vw) return;
      this.Vw = true;
      const i = this.qv.Qt();
      !i.Et().Gi() && this.qv.N().handleScale.axisPressedMouseMove.time && i.zd(t.localX);
    }
    Ap(t) {
      this.zp(t);
    }
    Op() {
      const t = this.qv.Qt();
      !t.Et().Gi() && this.Vw && (this.Vw = false, this.qv.N().handleScale.axisPressedMouseMove.time && t.$d());
    }
    Pp(t) {
      const i = this.qv.Qt();
      !i.Et().Gi() && this.qv.N().handleScale.axisPressedMouseMove.time && i.Ud(t.localX);
    }
    yp(t) {
      this.Pp(t);
    }
    Ip() {
      this.Vw = false;
      const t = this.qv.Qt();
      t.Et().Gi() && !this.qv.N().handleScale.axisPressedMouseMove.time || t.$d();
    }
    Rp() {
      this.Ip();
    }
    up() {
      this.qv.N().handleScale.axisDoubleClickReset.time && this.qv.Qt().ws();
    }
    ap() {
      this.up();
    }
    wp() {
      this.qv.Qt().N().handleScale.axisPressedMouseMove.time && this.Em(1);
    }
    Yp() {
      this.Em(0);
    }
    cv() {
      return this.Qv;
    }
    Fw() {
      return this.Bw;
    }
    Ww(i, s, e2) {
      equalSizes(this.Qv, i) || (this.Qv = i, this.rm = true, this.fm.resizeCanvasElement(i), this.pm.resizeCanvasElement(i), this.rm = false, this.lv.style.width = `${i.width}px`, this.lv.style.height = `${i.height}px`, this.Bw.p(i)), null !== this.Dw && this.Dw.Cm(size({ width: s, height: i.height })), null !== this.Iw && this.Iw.Cm(size({ width: e2, height: i.height }));
    }
    Hw() {
      const t = this.Uw();
      return Math.ceil(t.S + t.C + t.k + t.A + t.I + t.$w);
    }
    kt() {
      this.qv.Qt().Et().El();
    }
    dv() {
      return this.fm.bitmapSize;
    }
    fv(t, i, n, s) {
      const e2 = this.dv();
      if (e2.width > 0 && e2.height > 0 && (t.drawImage(this.fm.canvasElement, i, n), s)) {
        const s2 = this.pm.canvasElement;
        t.drawImage(s2, i, n);
      }
    }
    km(t) {
      if (0 === t) return;
      const i = { colorSpace: this.yn.colorSpace };
      if (1 !== t) {
        this.fm.applySuggestedBitmapSize();
        const n2 = tryCreateCanvasRenderingTarget2D(this.fm, i);
        null !== n2 && (n2.useBitmapCoordinateSpace((t2) => {
          this.Tm(t2), this.Rm(t2), this.jw(n2, Yn);
        }), this.Im(n2), this.jw(n2, jn)), null !== this.Dw && this.Dw.km(t), null !== this.Iw && this.Iw.km(t);
      }
      this.pm.applySuggestedBitmapSize();
      const n = tryCreateCanvasRenderingTarget2D(this.pm, i);
      null !== n && (n.useBitmapCoordinateSpace(({ context: t2, bitmapSize: i2 }) => {
        t2.clearRect(0, 0, i2.width, i2.height);
      }), this.qw([...this.qv.Qt().Jn(), this.qv.Qt().Rd()], n), this.jw(n, qn));
    }
    jw(t, i) {
      const n = this.qv.Qt().Jn();
      for (const s of n) En(i, (i2) => Vn(i2, t, false, void 0), s, void 0);
      for (const s of n) En(i, (i2) => Bn(i2, t, false, void 0), s, void 0);
    }
    Tm({ context: t, bitmapSize: i }) {
      z(t, 0, 0, i.width, i.height, this.qv.Qt().ef());
    }
    Rm({ context: t, bitmapSize: i, verticalPixelRatio: n }) {
      if (this.qv.N().timeScale.borderVisible) {
        t.fillStyle = this.Yw();
        const s = Math.max(1, Math.floor(this.Uw().S * n));
        t.fillRect(0, 0, i.width, s);
      }
    }
    Im(t) {
      const i = this.qv.Qt().Et(), n = i.El();
      if (!n || 0 === n.length) return;
      const s = this.xu.maxTickMarkWeight(n), e2 = this.Uw(), r2 = i.N();
      r2.borderVisible && r2.ticksVisible && t.useBitmapCoordinateSpace(({ context: t2, horizontalPixelRatio: i2, verticalPixelRatio: s2 }) => {
        t2.strokeStyle = this.Yw(), t2.fillStyle = this.Yw();
        const r3 = Math.max(1, Math.floor(i2)), h2 = Math.floor(0.5 * i2);
        t2.beginPath();
        const a2 = Math.round(e2.C * s2);
        for (let s3 = n.length; s3--; ) {
          const e3 = Math.round(n[s3].coord * i2);
          t2.rect(e3 - h2, 0, r3, a2);
        }
        t2.fill();
      }), t.useMediaCoordinateSpace(({ context: t2 }) => {
        const i2 = e2.S + e2.C + e2.A + e2.k / 2;
        t2.textAlign = "center", t2.textBaseline = "middle", t2.fillStyle = this.H(), t2.font = this.Sm();
        for (const e3 of n) if (e3.weight < s) {
          const n2 = e3.needAlignCoordinate ? this.Kw(t2, e3.coord, e3.label) : e3.coord;
          t2.fillText(e3.label, n2, i2);
        }
        this.qv.N().timeScale.allowBoldLabels && (t2.font = this.Zw());
        for (const e3 of n) if (e3.weight >= s) {
          const n2 = e3.needAlignCoordinate ? this.Kw(t2, e3.coord, e3.label) : e3.coord;
          t2.fillText(e3.label, n2, i2);
        }
      });
    }
    Kw(t, i, n) {
      const s = this.im.Ii(t, n), e2 = s / 2, r2 = Math.floor(i - e2) + 0.5;
      return r2 < 0 ? i += Math.abs(0 - r2) : r2 + s > this.Qv.width && (i -= Math.abs(this.Qv.width - (r2 + s))), i;
    }
    qw(t, i) {
      const n = this.Uw();
      for (const s of t) for (const t2 of s.dn()) t2.Tt().st(i, n);
    }
    Yw() {
      return this.qv.N().timeScale.borderColor;
    }
    H() {
      return this.yn.textColor;
    }
    F() {
      return this.yn.fontSize;
    }
    Sm() {
      return x(this.F(), this.yn.fontFamily);
    }
    Zw() {
      return x(this.F(), this.yn.fontFamily, "bold");
    }
    Uw() {
      null === this.M && (this.M = { S: 1, L: NaN, A: NaN, I: NaN, tn: NaN, C: 5, k: NaN, P: "", Qi: new rt(), $w: 0 });
      const t = this.M, i = this.Sm();
      if (t.P !== i) {
        const n = this.F();
        t.k = n, t.P = i, t.A = 3 * n / 12, t.I = 3 * n / 12, t.tn = 9 * n / 12, t.L = 0, t.$w = 4 * n / 12, t.Qi.Os();
      }
      return this.M;
    }
    Em(t) {
      this.lv.style.cursor = 1 === t ? "ew-resize" : "default";
    }
    zw() {
      const t = this.qv.Qt(), i = t.N();
      i.leftPriceScale.visible || null === this.Dw || (this.Ew.removeChild(this.Dw.uv()), this.Dw.m(), this.Dw = null), i.rightPriceScale.visible || null === this.Iw || (this.Aw.removeChild(this.Iw.uv()), this.Iw.m(), this.Iw = null);
      const n = { Zd: this.qv.Qt().Zd() }, s = () => i.leftPriceScale.borderVisible && t.Et().N().borderVisible, e2 = () => t.ef();
      i.leftPriceScale.visible && null === this.Dw && (this.Dw = new Un("left", i, n, s, e2), this.Ew.appendChild(this.Dw.uv())), i.rightPriceScale.visible && null === this.Iw && (this.Iw = new Un("right", i, n, s, e2), this.Aw.appendChild(this.Iw.uv()));
    }
  };
  var Zn = !!dn && !!navigator.userAgentData && navigator.userAgentData.brands.some((t) => t.brand.includes("Chromium")) && !!dn && (navigator?.userAgentData?.platform ? "Windows" === navigator.userAgentData.platform : navigator.userAgent.toLowerCase().indexOf("win") >= 0);
  var Gn = class {
    constructor(t, i, n) {
      var s;
      this.Gw = [], this.Xw = [], this.Jw = 0, this.ho = 0, this.C_ = 0, this.Qw = 0, this.tM = 0, this.iM = null, this.nM = false, this.Wm = new d(), this.Hm = new d(), this.pd = new d(), this.sM = null, this.eM = null, this.jv = t, this.yn = i, this.xu = n, this.Hv = document.createElement("div"), this.Hv.classList.add("tv-lightweight-charts"), this.Hv.style.overflow = "hidden", this.Hv.style.direction = "ltr", this.Hv.style.width = "100%", this.Hv.style.height = "100%", (s = this.Hv).style.userSelect = "none", s.style.webkitUserSelect = "none", s.style.msUserSelect = "none", s.style.MozUserSelect = "none", s.style.webkitTapHighlightColor = "transparent", this.rM = document.createElement("table"), this.rM.setAttribute("cellspacing", "0"), this.Hv.appendChild(this.rM), this.hM = this.aM.bind(this), Xn(this.yn) && this.lM(true), this.sn = new qi(this.md.bind(this), this.yn, n), this.Qt().Dd().i(this.oM.bind(this), this), this._M = new Kn(this, this.xu), this.rM.appendChild(this._M.uv());
      const e2 = i.autoSize && this.uM();
      let r2 = this.yn.width, h2 = this.yn.height;
      if (e2 || 0 === r2 || 0 === h2) {
        const i2 = t.getBoundingClientRect();
        r2 = r2 || i2.width, h2 = h2 || i2.height;
      }
      this.cM(r2, h2), this.dM(), t.appendChild(this.Hv), this.fM(), this.sn.Et().Zc().i(this.sn.Pa.bind(this.sn), this), this.sn.L_().i(this.sn.Pa.bind(this.sn), this);
    }
    Qt() {
      return this.sn;
    }
    N() {
      return this.yn;
    }
    rv() {
      return this.Gw;
    }
    pM() {
      return this._M;
    }
    m() {
      this.lM(false), 0 !== this.Jw && window.cancelAnimationFrame(this.Jw), this.sn.Dd().u(this), this.sn.Et().Zc().u(this), this.sn.L_().u(this), this.sn.m();
      for (const t of this.Gw) this.rM.removeChild(t.uv()), t.dw().u(this), t.fw().u(this), t.m();
      this.Gw = [];
      for (const t of this.Xw) this.vM(t);
      this.Xw = [], u(this._M).m(), null !== this.Hv.parentElement && this.Hv.parentElement.removeChild(this.Hv), this.pd.m(), this.Wm.m(), this.Hm.m(), this.mM();
    }
    cM(i, n, s = false) {
      if (this.ho === n && this.C_ === i) return;
      const e2 = function(i2) {
        const n2 = Math.floor(i2.width), s2 = Math.floor(i2.height);
        return size({ width: n2 - n2 % 2, height: s2 - s2 % 2 });
      }(size({ width: i, height: n }));
      this.ho = e2.height, this.C_ = e2.width;
      const r2 = this.ho + "px", h2 = this.C_ + "px";
      if (this.wM() || (u(this.Hv).style.height = r2, u(this.Hv).style.width = h2), this.rM.style.height = r2, this.rM.style.width = h2, s) {
        0 !== this.Jw && (window.cancelAnimationFrame(this.Jw), this.Jw = 0), this.nM = false;
        const t = X.ys();
        null !== this.iM && (t.Ss(this.iM), this.iM = null), this.MM(t, performance.now());
      } else this.sn.Pa();
    }
    km(t) {
      void 0 === t && (t = X.ys());
      for (let i = 0; i < this.Gw.length; i++) this.Gw[i].km(t._s(i).rs);
      this.yn.timeScale.visible && this._M.km(t.ls());
    }
    vr(t) {
      const i = Xn(this.yn);
      this.sn.vr(t);
      const n = Xn(this.yn);
      n !== i && this.lM(n), t.layout?.panes && this.gM(), this.fM(), this.bM(t);
    }
    dw() {
      return this.Wm;
    }
    fw() {
      return this.Hm;
    }
    Dd() {
      return this.pd;
    }
    SM(t = false) {
      null !== this.iM && (this.MM(this.iM, performance.now()), this.iM = null);
      const i = this.xM(null), n = document.createElement("canvas");
      n.width = i.width, n.height = i.height;
      const s = u(n.getContext("2d"));
      return this.xM(s, t), n;
    }
    CM(t) {
      if ("left" === t && !this.yM()) return 0;
      if ("right" === t && !this.kM()) return 0;
      if (0 === this.Gw.length) return 0;
      return u("left" === t ? this.Gw[0].Sw() : this.Gw[0].xw()).ym();
    }
    wM() {
      return this.yn.autoSize && null !== this.sM;
    }
    vv() {
      return this.Hv;
    }
    PM(t) {
      this.eM = t, this.eM ? this.vv().style.setProperty("cursor", t) : this.vv().style.removeProperty("cursor");
    }
    TM() {
      return this.eM;
    }
    RM(t) {
      return _(this.Gw[t]).cv();
    }
    gM() {
      this.Xw.forEach((t) => {
        t.kt();
      });
    }
    bM(t) {
      (void 0 !== t.autoSize || !this.sM || void 0 === t.width && void 0 === t.height) && (t.autoSize && !this.sM && this.uM(), false === t.autoSize && null !== this.sM && this.mM(), t.autoSize || void 0 === t.width && void 0 === t.height || this.cM(t.width || this.C_, t.height || this.ho));
    }
    xM(i, n) {
      let s = 0, e2 = 0;
      const r2 = this.Gw[0], h2 = (t, s2) => {
        let e3 = 0;
        for (let r3 = 0; r3 < this.Gw.length; r3++) {
          const h3 = this.Gw[r3], a3 = u("left" === t ? h3.Sw() : h3.xw()), l2 = a3.dv();
          if (null !== i && a3.fv(i, s2, e3, n), e3 += l2.height, r3 < this.Gw.length - 1) {
            const t2 = this.Xw[r3], n2 = t2.dv();
            null !== i && t2.fv(i, s2, e3), e3 += n2.height;
          }
        }
      };
      if (this.yM()) {
        h2("left", 0);
        s += u(r2.Sw()).dv().width;
      }
      for (let t = 0; t < this.Gw.length; t++) {
        const r3 = this.Gw[t], h3 = r3.dv();
        if (null !== i && r3.fv(i, s, e2, n), e2 += h3.height, t < this.Gw.length - 1) {
          const n2 = this.Xw[t], r4 = n2.dv();
          null !== i && n2.fv(i, s, e2), e2 += r4.height;
        }
      }
      if (s += r2.dv().width, this.kM()) {
        h2("right", s);
        s += u(r2.xw()).dv().width;
      }
      const a2 = (t, n2, s2) => {
        u("left" === t ? this._M.Ow() : this._M.Nw()).fv(u(i), n2, s2);
      };
      if (this.yn.timeScale.visible) {
        const t = this._M.dv();
        if (null !== i) {
          let s2 = 0;
          this.yM() && (a2("left", s2, e2), s2 = u(r2.Sw()).dv().width), this._M.fv(i, s2, e2, n), s2 += t.width, this.kM() && a2("right", s2, e2);
        }
        e2 += t.height;
      }
      return size({ width: s, height: e2 });
    }
    DM() {
      let i = 0, n = 0, s = 0;
      for (const t of this.Gw) this.yM() && (n = Math.max(n, u(t.Sw()).bm(), this.yn.leftPriceScale.minimumWidth)), this.kM() && (s = Math.max(s, u(t.xw()).bm(), this.yn.rightPriceScale.minimumWidth)), i += t.z_();
      n = mn(n), s = mn(s);
      const e2 = this.C_, r2 = this.ho, h2 = Math.max(e2 - n - s, 0), a2 = 1 * this.Xw.length, l2 = this.yn.timeScale.visible;
      let o2 = l2 ? Math.max(this._M.Hw(), this.yn.timeScale.minimumHeight) : 0;
      var _2;
      o2 = (_2 = o2) + _2 % 2;
      const c2 = a2 + o2, d2 = r2 < c2 ? 0 : r2 - c2, f2 = d2 / i;
      let p2 = 0;
      const v2 = window.devicePixelRatio || 1;
      for (let i2 = 0; i2 < this.Gw.length; ++i2) {
        const e3 = this.Gw[i2];
        e3.iw(this.sn.Zn()[i2]);
        let r3 = 0, a3 = 0;
        a3 = i2 === this.Gw.length - 1 ? Math.ceil((d2 - p2) * v2) / v2 : Math.round(e3.z_() * f2 * v2) / v2, r3 = Math.max(a3, 2), p2 += r3, e3.Cm(size({ width: h2, height: r3 })), this.yM() && e3.mw(n, "left"), this.kM() && e3.mw(s, "right"), e3.Sv() && this.sn.Id(e3.Sv(), r3);
      }
      this._M.Ww(size({ width: l2 ? h2 : 0, height: o2 }), l2 ? n : 0, l2 ? s : 0), this.sn.N_(h2), this.Qw !== n && (this.Qw = n), this.tM !== s && (this.tM = s);
    }
    lM(t) {
      t ? this.Hv.addEventListener("wheel", this.hM, { passive: false }) : this.Hv.removeEventListener("wheel", this.hM);
    }
    IM(t) {
      switch (t.deltaMode) {
        case t.DOM_DELTA_PAGE:
          return 120;
        case t.DOM_DELTA_LINE:
          return 32;
      }
      return Zn ? 1 / window.devicePixelRatio : 1;
    }
    aM(t) {
      if (!(0 !== t.deltaX && this.yn.handleScroll.mouseWheel || 0 !== t.deltaY && this.yn.handleScale.mouseWheel)) return;
      const i = this.IM(t), n = i * t.deltaX / 100, s = -i * t.deltaY / 100;
      if (t.cancelable && t.preventDefault(), 0 !== s && this.yn.handleScale.mouseWheel) {
        const i2 = Math.sign(s) * Math.min(1, Math.abs(s)), n2 = t.clientX - this.Hv.getBoundingClientRect().left;
        this.Qt().Od(n2, i2);
      }
      0 !== n && this.yn.handleScroll.mouseWheel && this.Qt().Nd(-80 * n);
    }
    MM(t, i) {
      const n = t.ls();
      3 === n && this.VM(), 3 !== n && 2 !== n || (this.BM(t), this.EM(t, i), this._M.kt(), this.Gw.forEach((t2) => {
        t2.sw();
      }), 3 === this.iM?.ls() && (this.iM.Ss(t), this.VM(), this.BM(this.iM), this.EM(this.iM, i), t = this.iM, this.iM = null)), this.km(t);
    }
    EM(t, i) {
      for (const n of t.bs()) this.xs(n, i);
    }
    BM(t) {
      const i = this.sn.Zn();
      for (let n = 0; n < i.length; n++) t._s(n).hs && i[n].ru();
    }
    xs(t, i) {
      const n = this.sn.Et();
      switch (t.ds) {
        case 0:
          n.Xc();
          break;
        case 1:
          n.Jc(t.Wt);
          break;
        case 2:
          n.Ms(t.Wt);
          break;
        case 3:
          n.gs(t.Wt);
          break;
        case 4:
          n.Oc();
          break;
        case 5:
          t.Wt.jc(i) || n.gs(t.Wt.qc(i));
      }
    }
    md(t) {
      null !== this.iM ? this.iM.Ss(t) : this.iM = t, this.nM || (this.nM = true, this.Jw = window.requestAnimationFrame((t2) => {
        if (this.nM = false, this.Jw = 0, null !== this.iM) {
          const i = this.iM;
          this.iM = null, this.MM(i, t2);
          for (const n of i.bs()) if (5 === n.ds && !n.Wt.jc(t2)) {
            this.Qt().ps(n.Wt);
            break;
          }
        }
      }));
    }
    VM() {
      this.dM();
    }
    vM(t) {
      this.rM.removeChild(t.uv()), t.m();
    }
    dM() {
      const t = this.sn.Zn(), i = t.length, n = this.Gw.length;
      for (let t2 = i; t2 < n; t2++) {
        const t3 = _(this.Gw.pop());
        this.rM.removeChild(t3.uv()), t3.dw().u(this), t3.fw().u(this), t3.m();
        const i2 = this.Xw.pop();
        void 0 !== i2 && this.vM(i2);
      }
      for (let s = n; s < i; s++) {
        const i2 = new Hn(this, t[s]);
        if (i2.dw().i(this.AM.bind(this, i2), this), i2.fw().i(this.LM.bind(this, i2), this), this.Gw.push(i2), s > 0) {
          const t2 = new yn(this, s - 1, s);
          this.Xw.push(t2), this.rM.insertBefore(t2.uv(), this._M.uv());
        }
        this.rM.insertBefore(i2.uv(), this._M.uv());
      }
      for (let n2 = 0; n2 < i; n2++) {
        const i2 = t[n2], s = this.Gw[n2];
        s.Sv() !== i2 ? s.iw(i2) : s.tw();
      }
      this.fM(), this.DM();
    }
    zM(t, i, n, s) {
      const e2 = /* @__PURE__ */ new Map();
      if (null !== t) {
        this.sn.Jn().forEach((i2) => {
          const n2 = i2.Un().Hn(t);
          null !== n2 && e2.set(i2, n2);
        });
      }
      let r2;
      if (null !== t) {
        const i2 = this.sn.Et().en(t)?.originalTime;
        void 0 !== i2 && (r2 = i2);
      }
      const h2 = this.Qt().ou(), a2 = this.OM(s), l2 = function(t2, i2) {
        const n2 = null !== t2 && t2.lu instanceof Jt ? t2.lu : void 0, s2 = t2?.wu?.te, e3 = void 0 !== i2 && -1 !== i2 ? i2 : void 0;
        return null === t2 || void 0 === t2.ee ? { NM: n2, FM: s2 } : { NM: n2, FM: s2, WM: { ds: t2.ee, HM: (r3 = t2.lu, h3 = t2.ee, r3 instanceof ki ? "pane-primitive" : "marker" === h3 || "primitive" === h3 ? "series-primitive" : "series"), UM: vn(t2.ee, s2), U_: n2, $M: s2, jM: e3 } };
        var r3, h3;
      }(h2, a2);
      return { Qr: r2, $n: t ?? void 0, qM: i ?? void 0, jM: -1 !== a2 ? a2 : void 0, NM: l2.NM, YM: e2, FM: l2.FM, WM: l2.WM, KM: n ?? void 0 };
    }
    OM(t) {
      let i = -1;
      if (t) i = this.Gw.indexOf(t);
      else {
        const t2 = this.Qt().Rd().Kn();
        null !== t2 && (i = this.Qt().Zn().indexOf(t2));
      }
      return i;
    }
    AM(t, i, n, s) {
      this.Wm.p(() => this.zM(i, n, s, t));
    }
    LM(t, i, n, s) {
      this.Hm.p(() => this.zM(i, n, s, t));
    }
    oM(t, i, n) {
      this.PM(this.Qt().ou()?.mu ?? null), this.pd.p(() => this.zM(t, i, n));
    }
    fM() {
      const t = this.yn.timeScale.visible ? "" : "none";
      this._M.uv().style.display = t;
    }
    yM() {
      return this.Gw[0].Sv().K_().N().visible;
    }
    kM() {
      return this.Gw[0].Sv().Z_().N().visible;
    }
    uM() {
      return "ResizeObserver" in window && (this.sM = new ResizeObserver((t) => {
        const i = t[t.length - 1];
        if (!i) return;
        const n = i.contentRect.width, s = i.contentRect.height;
        this.cM(n, s, true);
      }), this.sM.observe(this.jv, { box: "border-box" }), true);
    }
    mM() {
      null !== this.sM && this.sM.disconnect(), this.sM = null;
    }
  };
  function Xn(t) {
    return Boolean(t.handleScroll.mouseWheel || t.handleScale.mouseWheel);
  }
  function Jn(t) {
    return void 0 === t.open && void 0 === t.value;
  }
  function Qn(t) {
    return function(t2) {
      return void 0 !== t2.open;
    }(t) || function(t2) {
      return void 0 !== t2.value;
    }(t);
  }
  function ts(t, i, n, s) {
    const e2 = n.value, r2 = { $n: i, wt: t, Wt: [e2, e2, e2, e2], Qr: s };
    return void 0 !== n.color && (r2.R = n.color), r2;
  }
  function is(t, i, n, s) {
    const e2 = n.value, r2 = { $n: i, wt: t, Wt: [e2, e2, e2, e2], Qr: s };
    return void 0 !== n.lineColor && (r2.vt = n.lineColor), void 0 !== n.topColor && (r2.ah = n.topColor), void 0 !== n.bottomColor && (r2.oh = n.bottomColor), r2;
  }
  function ns(t, i, n, s) {
    const e2 = n.value, r2 = { $n: i, wt: t, Wt: [e2, e2, e2, e2], Qr: s };
    return void 0 !== n.topLineColor && (r2._h = n.topLineColor), void 0 !== n.bottomLineColor && (r2.uh = n.bottomLineColor), void 0 !== n.topFillColor1 && (r2.dh = n.topFillColor1), void 0 !== n.topFillColor2 && (r2.fh = n.topFillColor2), void 0 !== n.bottomFillColor1 && (r2.ph = n.bottomFillColor1), void 0 !== n.bottomFillColor2 && (r2.mh = n.bottomFillColor2), r2;
  }
  function ss(t, i, n, s) {
    const e2 = { $n: i, wt: t, Wt: [n.open, n.high, n.low, n.close], Qr: s };
    return void 0 !== n.color && (e2.R = n.color), e2;
  }
  function es(t, i, n, s) {
    const e2 = { $n: i, wt: t, Wt: [n.open, n.high, n.low, n.close], Qr: s };
    return void 0 !== n.color && (e2.R = n.color), void 0 !== n.borderColor && (e2.Ht = n.borderColor), void 0 !== n.wickColor && (e2.hh = n.wickColor), e2;
  }
  function rs(t, i, n, s, e2) {
    const r2 = _(e2)(n), h2 = Math.max(...r2), a2 = Math.min(...r2), l2 = r2[r2.length - 1], o2 = [l2, h2, a2, l2], { time: u2, color: c2, ...d2 } = n;
    return { $n: i, wt: t, Wt: o2, Qr: s, ue: d2, R: c2 };
  }
  function hs(t) {
    return void 0 !== t.Wt;
  }
  function as(t, i) {
    return void 0 !== i.customValues && (t.ZM = i.customValues), t;
  }
  function ls(t) {
    return (i, n, s, e2, r2, h2) => function(t2, i2) {
      return i2 ? i2(t2) : Jn(t2);
    }(s, h2) ? as({ wt: i, $n: n, Qr: e2 }, s) : as(t(i, n, s, e2, r2), s);
  }
  function os(t) {
    return { Candlestick: ls(es), Bar: ls(ss), Area: ls(is), Baseline: ls(ns), Histogram: ls(ts), Line: ls(ts), Custom: ls(rs) }[t];
  }
  function _s(t) {
    return { $n: 0, GM: /* @__PURE__ */ new Map(), za: t };
  }
  function us(t, i) {
    if (void 0 !== t && 0 !== t.length) return { XM: i.key(t[0].wt), JM: i.key(t[t.length - 1].wt) };
  }
  function cs(t) {
    let i;
    return t.forEach((t2) => {
      void 0 === i && (i = t2.Qr);
    }), _(i);
  }
  var ds = class {
    constructor(t) {
      this.QM = /* @__PURE__ */ new Map(), this.tg = /* @__PURE__ */ new Map(), this.ig = /* @__PURE__ */ new Map(), this.ng = [], this.xu = t;
    }
    m() {
      this.QM.clear(), this.tg.clear(), this.ig.clear(), this.ng = [];
    }
    sg(t, i) {
      let n = 0 !== this.QM.size, s = false;
      const e2 = this.tg.get(t);
      if (void 0 !== e2) if (1 === this.tg.size) n = false, s = true, this.QM.clear();
      else for (const i2 of this.ng) i2.pointData.GM.delete(t) && (s = true);
      let r2 = [];
      if (0 !== i.length) {
        const n2 = i.map((t2) => t2.time), e3 = this.xu.createConverterToInternalObj(i), h3 = os(t.bh()), a2 = t.ll(), l2 = t.ol();
        r2 = i.map((i2, r3) => {
          const o2 = e3(i2.time), _2 = this.xu.key(o2);
          let u2 = this.QM.get(_2);
          void 0 === u2 && (u2 = _s(o2), this.QM.set(_2, u2), s = true);
          const c2 = h3(o2, u2.$n, i2, n2[r3], a2, l2);
          return u2.GM.set(t, c2), c2;
        });
      }
      n && this.eg(), this.rg(t, r2);
      let h2 = -1;
      if (s) {
        const t2 = [];
        this.QM.forEach((i2) => {
          t2.push({ timeWeight: 0, time: i2.za, pointData: i2, originalTime: cs(i2.GM) });
        }), t2.sort((t3, i2) => this.xu.key(t3.time) - this.xu.key(i2.time)), h2 = this.hg(t2);
      }
      return this.ag(t, h2, function(t2, i2, n2) {
        const s2 = us(t2, n2), e3 = us(i2, n2);
        if (void 0 !== s2 && void 0 !== e3) return { lg: false, Ia: s2.JM >= e3.JM && s2.XM >= e3.XM };
      }(this.tg.get(t), e2, this.xu));
    }
    Jd(t) {
      return this.sg(t, []);
    }
    og(t, i, n) {
      if (n && t.Na()) throw new Error("Historical updates are not supported when conflation is enabled. Conflation requires data to be processed in order.");
      const s = i;
      !function(t2) {
        void 0 === t2.Qr && (t2.Qr = t2.time);
      }(s), this.xu.preprocessData(i);
      const e2 = this.xu.createConverterToInternalObj([i])(i.time), r2 = this.ig.get(t);
      if (!n && void 0 !== r2 && this.xu.key(e2) < this.xu.key(r2)) throw new Error(`Cannot update oldest data, last time=${r2}, new time=${e2}`);
      let h2 = this.QM.get(this.xu.key(e2));
      if (n && void 0 === h2) throw new Error("Cannot update non-existing data point when historicalUpdate is true");
      const a2 = void 0 === h2;
      void 0 === h2 && (h2 = _s(e2), this.QM.set(this.xu.key(e2), h2));
      const l2 = os(t.bh()), o2 = t.ll(), _2 = t.ol(), u2 = l2(e2, h2.$n, i, s.Qr, o2, _2), c2 = !n && !a2 && void 0 !== r2 && this.xu.key(e2) === this.xu.key(r2);
      h2.GM.set(t, u2), n ? this._g(t, u2, h2.$n) : c2 && t.Na() && hs(u2) ? (t.Rr(u2), this.ug(t, u2)) : this.ug(t, u2);
      const d2 = { Ia: hs(u2), lg: n };
      if (!a2) return this.ag(t, -1, d2);
      const f2 = { timeWeight: 0, time: h2.za, pointData: h2, originalTime: cs(h2.GM) }, p2 = Rt(this.ng, this.xu.key(f2.time), (t2, i2) => this.xu.key(t2.time) < i2);
      this.ng.splice(p2, 0, f2);
      for (let t2 = p2; t2 < this.ng.length; ++t2) fs(this.ng[t2].pointData, t2);
      return this.xu.fillWeightsForPoints(this.ng, p2), this.ag(t, p2, d2);
    }
    cg(t, i) {
      const n = this.tg.get(t);
      if (void 0 === n || i <= 0) return [[], this.dg()];
      i = Math.min(i, n.length);
      const s = n.splice(-i).reverse();
      0 === n.length ? this.ig.delete(t) : this.ig.set(t, n[n.length - 1].wt);
      for (const i2 of s) {
        const n2 = this.QM.get(this.xu.key(i2.wt));
        if (n2 && (n2.GM.delete(t), 0 === n2.GM.size)) {
          this.QM.delete(this.xu.key(n2.za)), this.ng.splice(n2.$n, 1);
          for (let t2 = n2.$n; t2 < this.ng.length; ++t2) fs(this.ng[t2].pointData, t2);
        }
      }
      return [s, this.ag(t, this.ng.length - 1, { lg: false, Ia: false })];
    }
    ug(t, i) {
      let n = this.tg.get(t);
      void 0 === n && (n = [], this.tg.set(t, n));
      const s = 0 !== n.length ? n[n.length - 1] : null;
      null === s || this.xu.key(i.wt) > this.xu.key(s.wt) ? hs(i) && n.push(i) : hs(i) ? n[n.length - 1] = i : n.splice(-1, 1), this.ig.set(t, i.wt);
    }
    _g(t, i, n) {
      const s = this.tg.get(t);
      if (void 0 === s) return;
      const e2 = Rt(s, n, (t2, i2) => t2.$n < i2);
      hs(i) ? s[e2] = i : s.splice(e2, 1);
    }
    rg(t, i) {
      0 !== i.length ? (this.tg.set(t, i.filter(hs)), this.ig.set(t, i[i.length - 1].wt)) : (this.tg.delete(t), this.ig.delete(t));
    }
    eg() {
      for (const t of this.ng) 0 === t.pointData.GM.size && this.QM.delete(this.xu.key(t.time));
    }
    hg(t) {
      let i = -1;
      for (let n = 0; n < this.ng.length && n < t.length; ++n) {
        const s = this.ng[n], e2 = t[n];
        if (this.xu.key(s.time) !== this.xu.key(e2.time)) {
          i = n;
          break;
        }
        e2.timeWeight = s.timeWeight, fs(e2.pointData, n);
      }
      if (-1 === i && this.ng.length !== t.length && (i = Math.min(this.ng.length, t.length)), -1 === i) return -1;
      for (let n = i; n < t.length; ++n) fs(t[n].pointData, n);
      return this.xu.fillWeightsForPoints(t, i), this.ng = t, i;
    }
    fg() {
      if (0 === this.tg.size) return null;
      let t = 0;
      return this.tg.forEach((i) => {
        0 !== i.length && (t = Math.max(t, i[i.length - 1].$n));
      }), t;
    }
    ag(t, i, n) {
      const s = this.dg();
      if (-1 !== i) this.tg.forEach((i2, e2) => {
        s.U_.set(e2, { ue: i2, pg: e2 === t ? n : void 0 });
      }), this.tg.has(t) || s.U_.set(t, { ue: [], pg: n }), s.Et.vg = this.ng, s.Et.mg = i;
      else {
        const i2 = this.tg.get(t);
        s.U_.set(t, { ue: i2 || [], pg: n });
      }
      return s;
    }
    dg() {
      return { U_: /* @__PURE__ */ new Map(), Et: { Pc: this.fg() } };
    }
  };
  function fs(t, i) {
    t.$n = i, t.GM.forEach((t2) => {
      t2.$n = i;
    });
  }
  function ps(t, i) {
    return t._t < i;
  }
  function vs(t, i) {
    return i < t._t;
  }
  function ms(t, i, n, s) {
    return Rt(t, i, ps, n, s);
  }
  function ws(t, i, n, s) {
    return Dt(t, i, vs, n, s);
  }
  function Ms(t, i, n) {
    return { ne: t, se: i, ee: n };
  }
  function gs(t, i, n, s) {
    return t >= i - s && t <= n + s;
  }
  function bs(t, i, n, s, e2, r2) {
    const h2 = e2 - n, a2 = r2 - s;
    if (0 === h2 && 0 === a2) return Math.hypot(t - n, i - s);
    const l2 = ((t - n) * h2 + (i - s) * a2) / (h2 * h2 + a2 * a2), o2 = Math.max(0, Math.min(1, l2)), _2 = n + h2 * o2, u2 = s + a2 * o2;
    return Math.hypot(t - _2, i - u2);
  }
  var Ss = [0, 0];
  function xs(t, i, n) {
    return void 0 === i || i.wt !== t.wt - 1 ? t._t - n / 2 : (i._t + t._t) / 2;
  }
  function Cs(t, i, n) {
    return void 0 === i || i.wt !== t.wt + 1 ? t._t + n / 2 : (t._t + i._t) / 2;
  }
  function ys(t, i, n, s, e2, r2, h2) {
    if (null === i || i.from >= i.to || 0 === t.length) return null;
    const a2 = e2 / 2 + r2, l2 = ms(t, n - a2, i.from, i.to), o2 = ws(t, n + a2, l2, i.to);
    if (l2 >= o2) return null;
    let _2 = Number.POSITIVE_INFINITY;
    for (let a3 = l2; a3 < o2; a3++) {
      const l3 = t[a3], o3 = a3 > i.from ? t[a3 - 1] : void 0, u2 = a3 < i.to - 1 ? t[a3 + 1] : void 0, c2 = xs(l3, o3, e2) - r2, d2 = Cs(l3, u2, e2) + r2;
      if (n < c2 || n > d2) continue;
      h2(l3, Ss);
      const f2 = Ss[0], p2 = Ss[1], v2 = Math.min(f2, p2), m2 = Math.max(f2, p2), w2 = v2 - r2, M2 = m2 + r2;
      if (s >= v2 && s <= m2) _2 = Math.min(_2, 0);
      else if (s >= w2 && s <= M2) {
        const t2 = Math.min(Math.abs(s - v2), Math.abs(m2 - s));
        _2 = Math.min(_2, t2);
      }
    }
    return Number.isFinite(_2) ? Ms(_2, 0, "series-range") : null;
  }
  function ks(t, i) {
    return t.wt < i;
  }
  function Ps(t, i) {
    return i < t.wt;
  }
  function Ts(t, i, n) {
    const s = i.Oa(), e2 = i.bi(), r2 = Rt(t, s, ks), h2 = Dt(t, e2, Ps);
    if (!n) return { from: r2, to: h2 };
    let a2 = r2, l2 = h2;
    return r2 > 0 && r2 < t.length && t[r2].wt >= s && (a2 = r2 - 1), h2 > 0 && h2 < t.length && t[h2 - 1].wt <= e2 && (l2 = h2 + 1), { from: a2, to: l2 };
  }
  var Rs = class {
    constructor(t, i, n) {
      this.wg = true, this.Mg = true, this.gg = true, this.bg = [], this.Sg = null, this.xg = -1, this.ae = t, this.le = i, this.Cg = n;
    }
    kt(t) {
      this.wg = true, "data" === t && (this.Mg = true), "options" === t && (this.gg = true);
    }
    Tt() {
      return this.ae.It() ? (this.yg(), null === this.Sg ? null : this.kg) : null;
    }
    Qs(t, i) {
      return this.ae.It() ? (this.yg(), null === this.Sg ? null : this.Pg(t, i)) : null;
    }
    Pg(t, i) {
      return null;
    }
    Tg() {
      this.bg = this.bg.map((t) => ({ ...t, ...this.ae.Sa().Sh(t.wt) }));
    }
    Rg() {
      this.Sg = null;
    }
    yg() {
      const t = this.le.Et(), i = t.N().enableConflation ? t.Qc() : 0;
      i !== this.xg && (this.Mg = true, this.xg = i), this.Mg && (this.Dg(), this.Mg = false), this.gg && (this.Tg(), this.gg = false), this.wg && (this.Ig(), this.wg = false);
    }
    Ig() {
      const t = this.ae.Ft(), i = this.le.Et();
      if (this.Rg(), i.Gi() || t.Gi()) return;
      const n = i.Ee();
      if (null === n) return;
      if (0 === this.ae.Un().Th()) return;
      const s = this.ae.Lt();
      null !== s && (this.Sg = Ts(this.bg, n, this.Cg), this.Vg(t, i, s.Wt), this.Bg());
    }
  };
  var Ds = class {
    constructor(t, i) {
      this.Eg = t, this.Ki = i;
    }
    st(t, i, n) {
      this.Eg.draw(t, this.Ki, i, n);
    }
  };
  function Is(t) {
    switch (t) {
      case "point":
        return 2;
      case "range":
        return 0;
      default:
        return 1;
    }
  }
  var Vs = class extends Rs {
    constructor(t, i, n) {
      super(t, i, false), this.Yh = n, this.Eg = this.Yh.renderer(), this.kg = new Ds(this.Eg, (t2) => this.Ag(t2));
    }
    get ga() {
      return this.Yh.conflationReducer;
    }
    Wa(t) {
      return this.Yh.priceValueBuilder(t);
    }
    _l(t) {
      return this.Yh.isWhitespace(t);
    }
    Pg(t, i) {
      const n = this.Eg.hitTest?.(t, i, (t2) => this.Ag(t2));
      if (null != n) return { ne: (s = n).distance, se: Is(s.type), ee: "custom", mu: s.cursorStyle, te: s.objectId, ie: s.hitTestData };
      var s;
      const e2 = ys(this.bg, this.Sg, t, i, this.le.Et().fl(), this.ae.N().hitTestTolerance, (t2, i2) => {
        const n2 = t2.Lg;
        let s2 = NaN, e3 = NaN;
        if (void 0 !== n2 && !this.Yh.isWhitespace(n2)) for (const t3 of this.Yh.priceValueBuilder(n2)) {
          const i3 = this.Ag(t3);
          null !== i3 && (s2 = Number.isNaN(s2) ? i3 : Math.min(s2, i3), e3 = Number.isNaN(e3) ? i3 : Math.max(e3, i3));
        }
        i2[0] = s2, i2[1] = e3;
      });
      return null === e2 ? null : { ...e2, ee: "custom" };
    }
    Dg() {
      const t = this.ae.Sa();
      this.bg = this.ae.Ha().Bh().map((i) => ({ wt: i.$n, _t: NaN, ...t.Sh(i.$n), Lg: i.ue }));
    }
    Vg(t, i) {
      i.Tc(this.bg, b(this.Sg));
    }
    Bg() {
      this.Yh.update({ bars: this.bg.map(Bs), barSpacing: this.le.Et().fl(), visibleRange: this.Sg, conflationFactor: this.le.Et().Qc() }, this.ae.N());
    }
    Ag(t) {
      const i = this.ae.Lt();
      return null === i ? null : this.ae.Ft().Nt(t, i.Wt);
    }
  };
  function Bs(t) {
    return { x: t._t, time: t.wt, originalData: t.Lg, barColor: t.sh };
  }
  var Es = { color: "#2196f3" };
  var As = (t, i, n) => {
    const s = c(n);
    return new Vs(t, i, s);
  };
  function Ls(t) {
    const i = { value: t.Wt[3], time: t.Qr };
    return void 0 !== t.ZM && (i.customValues = t.ZM), i;
  }
  function zs(t) {
    const i = Ls(t);
    return void 0 !== t.R && (i.color = t.R), i;
  }
  function Os(t) {
    const i = Ls(t);
    return void 0 !== t.vt && (i.lineColor = t.vt), void 0 !== t.ah && (i.topColor = t.ah), void 0 !== t.oh && (i.bottomColor = t.oh), i;
  }
  function Ns(t) {
    const i = Ls(t);
    return void 0 !== t._h && (i.topLineColor = t._h), void 0 !== t.uh && (i.bottomLineColor = t.uh), void 0 !== t.dh && (i.topFillColor1 = t.dh), void 0 !== t.fh && (i.topFillColor2 = t.fh), void 0 !== t.ph && (i.bottomFillColor1 = t.ph), void 0 !== t.mh && (i.bottomFillColor2 = t.mh), i;
  }
  function Fs(t) {
    const i = { open: t.Wt[0], high: t.Wt[1], low: t.Wt[2], close: t.Wt[3], time: t.Qr };
    return void 0 !== t.ZM && (i.customValues = t.ZM), i;
  }
  function Ws(t) {
    const i = Fs(t);
    return void 0 !== t.R && (i.color = t.R), i;
  }
  function Hs(t) {
    const i = Fs(t), { R: n, Ht: s, hh: e2 } = t;
    return void 0 !== n && (i.color = n), void 0 !== s && (i.borderColor = s), void 0 !== e2 && (i.wickColor = e2), i;
  }
  function Us(t) {
    return { Area: Os, Line: zs, Baseline: Ns, Histogram: zs, Bar: Ws, Candlestick: Hs, Custom: $s }[t];
  }
  function $s(t) {
    const i = t.Qr;
    return { ...t.ue, time: i };
  }
  var js = { vertLine: { color: "#9598A1", width: 1, style: 3, visible: true, labelVisible: true, labelBackgroundColor: "#131722" }, horzLine: { color: "#9598A1", width: 1, style: 3, visible: true, labelVisible: true, labelBackgroundColor: "#131722" }, mode: 1, doNotSnapToHiddenSeriesIndices: false };
  var qs = { vertLines: { color: "#D6DCDE", style: 0, visible: true }, horzLines: { color: "#D6DCDE", style: 0, visible: true } };
  var Ys = { background: { type: "solid", color: "#FFFFFF" }, textColor: "#191919", fontSize: 12, fontFamily: S, panes: { enableResize: true, separatorColor: "#E0E3EB", separatorHoverColor: "rgba(178, 181, 189, 0.2)" }, attributionLogo: true, colorSpace: "srgb", colorParsers: [] };
  var Ks = { autoScale: true, mode: 0, invertScale: false, alignLabels: true, borderVisible: true, borderColor: "#2B2B43", entireTextOnly: false, visible: false, ticksVisible: false, scaleMargins: { bottom: 0.1, top: 0.2 }, minimumWidth: 0, ensureEdgeTickMarksVisible: false, tickMarkDensity: 2.5 };
  var Zs = { rightOffset: 0, barSpacing: 6, minBarSpacing: 0.5, maxBarSpacing: 0, fixLeftEdge: false, fixRightEdge: false, lockVisibleTimeRangeOnResize: false, rightBarStaysOnScroll: false, borderVisible: true, borderColor: "#2B2B43", visible: true, timeVisible: false, secondsVisible: true, shiftVisibleRangeOnNewBar: true, allowShiftVisibleRangeOnWhitespaceReplacement: false, ticksVisible: false, uniformDistribution: false, minimumHeight: 0, allowBoldLabels: true, ignoreWhitespaceIndices: false, enableConflation: false, conflationThresholdFactor: 1, precomputeConflationOnInit: false, precomputeConflationPriority: "background" };
  function Gs() {
    return { addDefaultPane: true, hoveredSeriesOnTop: true, width: 0, height: 0, autoSize: false, layout: Ys, crosshair: js, grid: qs, overlayPriceScales: { ...Ks }, leftPriceScale: { ...Ks, visible: false }, rightPriceScale: { ...Ks, visible: true }, defaultVisiblePriceScaleId: "right", timeScale: Zs, localization: { locale: dn ? navigator.language : "", dateFormat: "dd MMM 'yy" }, handleScroll: { mouseWheel: true, pressedMouseMove: true, horzTouchDrag: true, vertTouchDrag: true }, handleScale: { axisPressedMouseMove: { time: true, price: true }, axisDoubleClickReset: { time: true, price: true }, mouseWheel: true, pinch: true }, kineticScroll: { mouse: false, touch: true }, trackingMode: { exitMode: 1 } };
  }
  var Xs = class {
    constructor(t, i, n) {
      this.sv = t, this.zg = i, this.Og = n ?? 0;
    }
    applyOptions(t) {
      this.sv.Qt().Pd(this.zg, t, this.Og);
    }
    options() {
      return this.Ki().N();
    }
    width() {
      return G(this.zg) ? this.sv.CM(this.zg) : 0;
    }
    setVisibleRange(t) {
      this.setAutoScale(false), this.Ki().qo(new mt(t.from, t.to));
    }
    getVisibleRange() {
      let t, i, n = this.Ki().ar();
      if (null === n) return null;
      if (this.Ki().so()) {
        const s = this.Ki().M_(), e2 = Yi(s);
        n = vi(n, this.Ki().ro()), t = Number((Math.round(n.Je() / s) * s).toFixed(e2)), i = Number((Math.round(n.Qe() / s) * s).toFixed(e2));
      } else t = n.Je(), i = n.Qe();
      return { from: t, to: i };
    }
    setAutoScale(t) {
      this.applyOptions({ autoScale: t });
    }
    Ki() {
      return u(this.sv.Qt().Td(this.zg, this.Og)).Ft;
    }
  };
  var Js = class {
    constructor(t, i, n, s) {
      this.sv = t, this.yt = n, this.Ng = i, this.Fg = s;
    }
    getHeight() {
      return this.yt.$t();
    }
    setHeight(t) {
      const i = this.sv.Qt(), n = i.hf(this.yt);
      i.Bd(n, t);
    }
    getStretchFactor() {
      return this.yt.z_();
    }
    setStretchFactor(t) {
      this.yt.O_(t), this.sv.Qt().Pa();
    }
    paneIndex() {
      return this.sv.Qt().hf(this.yt);
    }
    moveTo(t) {
      const i = this.paneIndex();
      i !== t && (o(t >= 0 && t < this.sv.rv().length, "Invalid pane index"), this.sv.Qt().Ad(i, t));
    }
    getSeries() {
      return this.yt.U_().map((t) => this.Ng(t)) ?? [];
    }
    getHTMLElement() {
      const t = this.sv.rv();
      return t && 0 !== t.length && t[this.paneIndex()] ? t[this.paneIndex()].uv() : null;
    }
    attachPrimitive(t) {
      this.yt.hl(t), t.attached && t.attached({ chart: this.Fg, requestUpdate: () => this.yt.Qt().Pa() });
    }
    detachPrimitive(t) {
      this.yt.al(t);
    }
    priceScale(t) {
      if (null === this.yt.A_(t)) throw new Error(`Cannot find price scale with id: ${t}`);
      return new Xs(this.sv, t, this.paneIndex());
    }
    setPreserveEmptyPane(t) {
      this.yt.W_(t);
    }
    preserveEmptyPane() {
      return this.yt.H_();
    }
    addCustomSeries(t, i = {}, n = 0) {
      return this.Fg.addCustomSeries(t, i, n);
    }
    addSeries(t, i = {}) {
      return this.Fg.addSeries(t, i, this.paneIndex());
    }
  };
  var Qs = { color: "#FF0000", price: 0, lineStyle: 2, lineWidth: 1, lineVisible: true, axisLabelVisible: true, title: "", axisLabelColor: "", axisLabelTextColor: "" };
  var te = class {
    constructor(t) {
      this._r = t;
    }
    applyOptions(t) {
      this._r.vr(t);
    }
    options() {
      return this._r.N();
    }
    Wg() {
      return this._r;
    }
  };
  var ie = class {
    constructor(t, i, n, s, e2, r2) {
      this.Hg = new d(), this.ae = t, this.Ug = i, this.$g = n, this.xu = e2, this.Fg = s, this.jg = r2;
    }
    m() {
      this.Hg.m();
    }
    priceFormatter() {
      return this.ae.tl();
    }
    priceToCoordinate(t) {
      const i = this.ae.Lt();
      return null === i ? null : this.ae.Ft().Nt(t, i.Wt);
    }
    coordinateToPrice(t) {
      const i = this.ae.Lt();
      return null === i ? null : this.ae.Ft().Tn(t, i.Wt);
    }
    barsInLogicalRange(t) {
      if (null === t) return null;
      const i = new Oi(new Ai(t.from, t.to)).Fu(), n = this.ae.Un();
      if (n.Gi()) return null;
      const s = n.Hn(i.Oa(), 1), e2 = n.Hn(i.bi(), -1), r2 = u(n.Rh()), h2 = u(n.Qn());
      if (null !== s && null !== e2 && s.$n > e2.$n) return { barsBefore: t.from - r2, barsAfter: h2 - t.to };
      const a2 = { barsBefore: null === s || s.$n === r2 ? t.from - r2 : s.$n - r2, barsAfter: null === e2 || e2.$n === h2 ? h2 - t.to : h2 - e2.$n };
      return null !== s && null !== e2 && (a2.from = s.Qr, a2.to = e2.Qr), a2;
    }
    setData(t) {
      this.xu, this.ae.bh(), this.Ug.qg(this.ae, t), this.Yg("full");
    }
    update(t, i = false) {
      this.ae.bh(), this.Ug.Kg(this.ae, t, i), this.Yg("update");
    }
    pop(t = 1) {
      const i = this.Ug.Zg(this.ae, t);
      0 !== i.length && this.Yg("update");
      const n = Us(this.seriesType());
      return i.map((t2) => n(t2));
    }
    dataByIndex(t, i) {
      const n = this.ae.Un().Hn(t, i);
      if (null === n) return null;
      return Us(this.seriesType())(n);
    }
    data() {
      const t = Us(this.seriesType());
      return this.ae.Un().Bh().map((i) => t(i));
    }
    subscribeDataChanged(t) {
      this.Hg.i(t);
    }
    unsubscribeDataChanged(t) {
      this.Hg._(t);
    }
    applyOptions(t) {
      this.ae.vr(t);
    }
    options() {
      return M(this.ae.N());
    }
    priceScale() {
      return this.$g.priceScale(this.ae.Ft().cl(), this.getPane().paneIndex());
    }
    createPriceLine(t) {
      const i = f(M(Qs), t), n = this.ae.Ba(i);
      return new te(n);
    }
    removePriceLine(t) {
      this.ae.Ea(t.Wg());
    }
    priceLines() {
      return this.ae.Aa().map((t) => new te(t));
    }
    seriesType() {
      return this.ae.bh();
    }
    lastValueData(t) {
      const i = this.ae.Ae(t);
      return i.Le ? { noData: true } : { noData: false, price: i.Mt, color: i.R };
    }
    attachPrimitive(t) {
      this.ae.hl(t), t.attached && t.attached({ chart: this.Fg, series: this, requestUpdate: () => this.ae.Qt().Pa(), horzScaleBehavior: this.xu });
    }
    detachPrimitive(t) {
      this.ae.al(t), t.detached && t.detached(), this.ae.Qt().Pa();
    }
    getPane() {
      const t = this.ae, i = u(this.ae.Qt().Ks(t));
      return this.jg(i);
    }
    moveToPane(t) {
      this.ae.Qt().nf(this.ae, t);
    }
    seriesOrder() {
      const t = this.ae.Qt().Ks(this.ae);
      return null === t ? -1 : t.U_().indexOf(this.ae);
    }
    setSeriesOrder(t) {
      const i = this.ae.Qt().Ks(this.ae);
      null !== i && i.du(this.ae, t);
    }
    Yg(t) {
      this.Hg.v() && this.Hg.p(t);
    }
  };
  var ne = class {
    constructor(t, i, n) {
      this.Gg = new d(), this.Gu = new d(), this.Bw = new d(), this.sn = t, this.ia = t.Et(), this._M = i, this.ia.Yc().i(this.Xg.bind(this)), this.ia.Kc().i(this.Jg.bind(this)), this._M.Fw().i(this.Qg.bind(this)), this.xu = n;
    }
    m() {
      this.ia.Yc().u(this), this.ia.Kc().u(this), this._M.Fw().u(this), this.Gg.m(), this.Gu.m(), this.Bw.m();
    }
    scrollPosition() {
      return this.ia.Ac();
    }
    scrollToPosition(t, i) {
      i ? this.ia.$c(t, 1e3) : this.sn.gs(t);
    }
    scrollToRealTime() {
      this.ia.Uc();
    }
    getVisibleRange() {
      const t = this.ia.gc();
      return null === t ? null : { from: t.from.originalTime, to: t.to.originalTime };
    }
    setVisibleRange(t) {
      const i = { from: this.xu.convertHorzItemToInternal(t.from), to: this.xu.convertHorzItemToInternal(t.to) }, n = this.ia.Cc(i);
      this.sn.tf(n);
    }
    getVisibleLogicalRange() {
      const t = this.ia.Mc();
      return null === t ? null : { from: t.Oa(), to: t.bi() };
    }
    setVisibleLogicalRange(t) {
      o(t.from <= t.to, "The from index cannot be after the to index."), this.sn.tf(t);
    }
    resetTimeScale() {
      this.sn.ws();
    }
    fitContent() {
      this.sn.Xc();
    }
    logicalToCoordinate(t) {
      const i = this.sn.Et();
      return i.Gi() ? null : i.jt(t);
    }
    coordinateToLogical(t) {
      return this.ia.Gi() ? null : this.ia.Rc(t);
    }
    timeToIndex(t, i) {
      const n = this.xu.convertHorzItemToInternal(t);
      return this.ia.vc(n, i);
    }
    timeToCoordinate(t) {
      const i = this.timeToIndex(t, false);
      return null === i ? null : this.ia.jt(i);
    }
    coordinateToTime(t) {
      const i = this.sn.Et(), n = i.Rc(t), s = i.en(n);
      return null === s ? null : s.originalTime;
    }
    width() {
      return this._M.cv().width;
    }
    height() {
      return this._M.cv().height;
    }
    subscribeVisibleTimeRangeChange(t) {
      this.Gg.i(t);
    }
    unsubscribeVisibleTimeRangeChange(t) {
      this.Gg._(t);
    }
    subscribeVisibleLogicalRangeChange(t) {
      this.Gu.i(t);
    }
    unsubscribeVisibleLogicalRangeChange(t) {
      this.Gu._(t);
    }
    subscribeSizeChange(t) {
      this.Bw.i(t);
    }
    unsubscribeSizeChange(t) {
      this.Bw._(t);
    }
    applyOptions(t) {
      this.ia.vr(t);
    }
    options() {
      return { ...M(this.ia.N()), barSpacing: this.ia.fl() };
    }
    Xg() {
      this.Gg.v() && this.Gg.p(this.getVisibleRange());
    }
    Jg() {
      this.Gu.v() && this.Gu.p(this.getVisibleLogicalRange());
    }
    Qg(t) {
      this.Bw.p(t.width, t.height);
    }
  };
  function se(t) {
    return function(t2) {
      if (w(t2.handleScale)) {
        const i2 = t2.handleScale;
        t2.handleScale = { axisDoubleClickReset: { time: i2, price: i2 }, axisPressedMouseMove: { time: i2, price: i2 }, mouseWheel: i2, pinch: i2 };
      } else if (void 0 !== t2.handleScale) {
        const { axisPressedMouseMove: i2, axisDoubleClickReset: n } = t2.handleScale;
        w(i2) && (t2.handleScale.axisPressedMouseMove = { time: i2, price: i2 }), w(n) && (t2.handleScale.axisDoubleClickReset = { time: n, price: n });
      }
      const i = t2.handleScroll;
      w(i) && (t2.handleScroll = { horzTouchDrag: i, vertTouchDrag: i, mouseWheel: i, pressedMouseMove: i });
    }(t), t;
  }
  var ee = class {
    constructor(t, i, n) {
      this.tb = /* @__PURE__ */ new Map(), this.ib = /* @__PURE__ */ new Map(), this.nb = new d(), this.sb = new d(), this.eb = new d(), this.od = /* @__PURE__ */ new WeakMap(), this.rb = new ds(i);
      const s = void 0 === n ? M(Gs()) : f(M(Gs()), se(n));
      this.hb = i, this.sv = new Gn(t, s, i), this.sv.dw().i((t2) => {
        this.nb.v() && this.nb.p(this.ab(t2()));
      }, this), this.sv.fw().i((t2) => {
        this.sb.v() && this.sb.p(this.ab(t2()));
      }, this), this.sv.Dd().i((t2) => {
        this.eb.v() && this.eb.p(this.ab(t2()));
      }, this);
      const e2 = this.sv.Qt();
      this.lb = new ne(e2, this.sv.pM(), this.hb);
    }
    remove() {
      this.sv.dw().u(this), this.sv.fw().u(this), this.sv.Dd().u(this), this.lb.m(), this.sv.m(), this.tb.clear(), this.ib.clear(), this.nb.m(), this.sb.m(), this.eb.m(), this.rb.m();
    }
    resize(t, i, n) {
      this.autoSizeActive() || this.sv.cM(t, i, n);
    }
    addCustomSeries(t, i = {}, n = 0) {
      const s = ((t2) => ({ type: "Custom", isBuiltIn: false, defaultOptions: { ...Es, ...t2.defaultOptions() }, ob: As, _b: t2 }))(c(t));
      return this.ub(s, i, n);
    }
    addSeries(t, i = {}, n = 0) {
      return this.ub(t, i, n);
    }
    removeSeries(t) {
      const i = _(this.tb.get(t)), n = this.rb.Jd(i);
      this.sv.Qt().Jd(i), this.cb(n), this.tb.delete(t), this.ib.delete(i);
    }
    qg(t, i) {
      this.cb(this.rb.sg(t, i));
    }
    Kg(t, i, n) {
      this.cb(this.rb.og(t, i, n));
    }
    Zg(t, i) {
      const [n, s] = this.rb.cg(t, i);
      return 0 !== n.length && this.cb(s), n;
    }
    subscribeClick(t) {
      this.nb.i(t);
    }
    unsubscribeClick(t) {
      this.nb._(t);
    }
    subscribeCrosshairMove(t) {
      this.eb.i(t);
    }
    unsubscribeCrosshairMove(t) {
      this.eb._(t);
    }
    subscribeDblClick(t) {
      this.sb.i(t);
    }
    unsubscribeDblClick(t) {
      this.sb._(t);
    }
    priceScale(t, i = 0) {
      return new Xs(this.sv, t, i);
    }
    timeScale() {
      return this.lb;
    }
    applyOptions(t) {
      this.sv.vr(se(t));
    }
    options() {
      return this.sv.N();
    }
    takeScreenshot(t = false, i = false) {
      let n, s;
      try {
        i || (n = this.sv.Qt().N().crosshair.mode, this.sv.vr({ crosshair: { mode: 2 } })), s = this.sv.SM(t);
      } finally {
        i || void 0 === n || this.sv.Qt().vr({ crosshair: { mode: n } });
      }
      return s;
    }
    addPane(t = false) {
      const i = this.sv.Qt().af();
      return i.W_(t), this.fb(i);
    }
    removePane(t) {
      this.sv.Qt().Vd(t);
    }
    swapPanes(t, i) {
      this.sv.Qt().Ed(t, i);
    }
    autoSizeActive() {
      return this.sv.wM();
    }
    chartElement() {
      return this.sv.vv();
    }
    panes() {
      return this.sv.Qt().Zn().map((t) => this.fb(t));
    }
    paneSize(t = 0) {
      const i = this.sv.RM(t);
      return { height: i.height, width: i.width };
    }
    setCrosshairPosition(t, i, n) {
      const s = this.tb.get(n);
      if (void 0 === s) return;
      const e2 = this.sv.Qt().Ks(s);
      null !== e2 && this.sv.Qt().qd(t, i, e2);
    }
    clearCrosshairPosition() {
      this.sv.Qt().Yd(true);
    }
    horzBehaviour() {
      return this.hb;
    }
    ub(t, i = {}, n = 0) {
      o(void 0 !== t.ob), function(t2) {
        if (void 0 === t2 || "custom" === t2.type) return;
        const i2 = t2;
        void 0 !== i2.minMove && void 0 === i2.precision && (i2.precision = Yi(i2.minMove));
      }(i.priceFormat), "Candlestick" === t.type && function(t2) {
        void 0 !== t2.borderColor && (t2.borderUpColor = t2.borderColor, t2.borderDownColor = t2.borderColor), void 0 !== t2.wickColor && (t2.wickUpColor = t2.wickColor, t2.wickDownColor = t2.wickColor);
      }(i);
      const s = f(M(e), M(t.defaultOptions), i), r2 = t.ob, h2 = new Jt(this.sv.Qt(), t.type, s, r2, t._b);
      this.sv.Qt().Gd(h2, n);
      const a2 = new ie(h2, this, this, this, this.hb, (t2) => this.fb(t2));
      return this.tb.set(a2, h2), this.ib.set(h2, a2), a2;
    }
    cb(t) {
      const i = this.sv.Qt();
      i.Kd(t.Et.Pc, t.Et.vg, t.Et.mg), t.U_.forEach((t2, i2) => i2.ht(t2.ue, t2.pg)), i.Et()._c(), i.Bc();
    }
    pb(t) {
      return _(this.ib.get(t));
    }
    mb(t) {
      return void 0 !== t && this.ib.has(t) ? this.pb(t) : void 0;
    }
    ab(t) {
      const i = /* @__PURE__ */ new Map();
      t.YM.forEach((t2, n2) => {
        const s2 = n2.bh(), e2 = Us(s2)(t2);
        if ("Custom" !== s2) o(Qn(e2));
        else {
          const t3 = n2.ol();
          o(!t3 || false === t3(e2));
        }
        i.set(this.pb(n2), e2);
      });
      const n = this.mb(t.NM), s = void 0 === t.WM ? void 0 : { type: t.WM.ds, sourceKind: t.WM.HM, objectKind: t.WM.UM, series: this.mb(t.WM.U_), objectId: t.WM.$M, paneIndex: t.WM.jM };
      return { time: t.Qr, logical: t.$n, point: t.qM, paneIndex: t.jM, hoveredInfo: s, hoveredSeries: n, hoveredObjectId: t.FM, seriesData: i, sourceEvent: t.KM };
    }
    fb(t) {
      let i = this.od.get(t);
      return i || (i = new Js(this.sv, (t2) => this.pb(t2), t, this), this.od.set(t, i)), i;
    }
  };
  function re(t) {
    if (m(t)) {
      const i = document.getElementById(t);
      return o(null !== i, `Cannot find element in DOM with id=${t}`), i;
    }
    return t;
  }
  function he(t, i, n) {
    const s = re(t), e2 = new ee(s, i, n);
    return i.setOptions(e2.options()), e2;
  }
  function ae(t, i) {
    return he(t, new cn(), cn.yf(i));
  }
  function le() {
    return cn;
  }
  function oe(t, i, n, s) {
    return Math.hypot(n - t, s - i);
  }
  function _e(t, i, n, s, e2, r2, h2, a2 = 0) {
    if (0 === i.length || s.from >= i.length || s.to <= 0) return;
    const { context: l2, horizontalPixelRatio: o2, verticalPixelRatio: _2 } = t, u2 = i[s.from];
    let c2 = r2(t, u2), d2 = u2;
    if (s.to - s.from < 2) {
      const i2 = e2 / 2;
      l2.beginPath();
      const n2 = { _t: u2._t - i2, ut: u2.ut }, s2 = { _t: u2._t + i2, ut: u2.ut };
      l2.moveTo(n2._t * o2, n2.ut * _2), l2.lineTo(s2._t * o2, s2.ut * _2), h2(t, c2, n2, s2);
    } else {
      const e3 = a2 > 0;
      let f2 = 0;
      const p2 = (i2, n2) => {
        if (h2(t, c2, d2, n2), l2.beginPath(), c2 = i2, d2 = n2, e3) {
          const t2 = f2 % a2;
          l2.lineDashOffset = t2, f2 = t2;
        }
      };
      let v2 = d2;
      l2.beginPath(), l2.moveTo(u2._t * o2, u2.ut * _2);
      for (let h3 = s.from + 1; h3 < s.to; ++h3) {
        v2 = i[h3];
        const s2 = v2._t * o2, a3 = v2.ut * _2, u3 = r2(t, v2);
        switch (n) {
          case 0:
            if (l2.lineTo(s2, a3), e3) {
              const t2 = i[h3 - 1], n2 = t2._t * o2, e4 = t2.ut * _2;
              f2 += oe(n2, e4, s2, a3);
            }
            break;
          case 1: {
            const t2 = i[h3 - 1], n2 = t2.ut * _2;
            l2.lineTo(s2, n2), e3 && (f2 += Math.abs(v2._t - t2._t) * o2), u3 !== c2 && (p2(u3, v2), l2.lineTo(s2, n2)), l2.lineTo(s2, a3), e3 && (f2 += Math.abs(v2.ut - t2.ut) * _2);
            break;
          }
          case 2: {
            const [t2, n2] = fe(i, h3 - 1, h3), r3 = t2._t * o2, u4 = t2.ut * _2, c3 = n2._t * o2, d3 = n2.ut * _2;
            if (l2.bezierCurveTo(r3, u4, c3, d3, s2, a3), e3) {
              const t3 = i[h3 - 1], n3 = t3._t * o2, e4 = t3.ut * _2, l3 = oe(n3, e4, s2, a3), p3 = oe(n3, e4, r3, u4) + oe(r3, u4, c3, d3) + oe(c3, d3, s2, a3);
              f2 += (l3 + p3) / 2;
            }
            break;
          }
        }
        1 !== n && u3 !== c2 && (p2(u3, v2), l2.moveTo(s2, a3));
      }
      (d2 !== v2 || d2 === v2 && 1 === n) && h2(t, c2, d2, v2), e3 && (l2.lineDashOffset = 0);
    }
  }
  var ue = 6;
  function ce(t, i) {
    return { _t: t._t - i._t, ut: t.ut - i.ut };
  }
  function de(t, i) {
    return { _t: t._t / i, ut: t.ut / i };
  }
  function fe(t, i, n) {
    const s = Math.max(0, i - 1), e2 = Math.min(t.length - 1, n + 1);
    var r2, h2;
    return [(r2 = t[i], h2 = de(ce(t[n], t[s]), ue), { _t: r2._t + h2._t, ut: r2.ut + h2.ut }), ce(t[n], de(ce(t[e2], t[i]), ue))];
  }
  function pe(t, i) {
    const n = t.context;
    n.strokeStyle = i, n.stroke();
  }
  var ve = class extends R {
    constructor() {
      super(...arguments), this.rt = null;
    }
    ht(t) {
      this.rt = t;
    }
    et(t) {
      if (null === this.rt) return;
      const { ot: i, lt: n, wb: s, Mb: e2, ct: r2, Zt: h2, gb: l2 } = this.rt;
      if (null === n) return;
      const o2 = t.context;
      o2.lineCap = "butt", o2.lineWidth = r2 * t.verticalPixelRatio;
      const _2 = a(o2, h2);
      o2.lineJoin = "round";
      const u2 = this.bb.bind(this), c2 = function(t2) {
        return t2.reduce((t3, i2) => t3 + i2, 0);
      }(_2);
      void 0 !== e2 && _e(t, i, e2, n, s, u2, pe, c2), l2 && function(t2, i2, n2, s2, e3) {
        if (s2.to - s2.from <= 0) return;
        const { horizontalPixelRatio: r3, verticalPixelRatio: h3, context: a2 } = t2;
        let l3 = null;
        const o3 = Math.max(1, Math.floor(r3)) % 2 / 2, _3 = n2 * h3 + o3;
        for (let n3 = s2.to - 1; n3 >= s2.from; --n3) {
          const s3 = i2[n3];
          if (s3) {
            const i3 = e3(t2, s3);
            i3 !== l3 && (null !== l3 && a2.fill(), a2.beginPath(), a2.fillStyle = i3, l3 = i3);
            const n4 = Math.round(s3._t * r3) + o3, u3 = s3.ut * h3;
            a2.moveTo(n4, u3), a2.arc(n4, u3, _3, 0, 2 * Math.PI);
          }
        }
        a2.fill();
      }(t, i, l2, n, u2);
    }
  };
  var me = class extends ve {
    bb(t, i) {
      return i.vt;
    }
  };
  function we(t, i, n, s, e2) {
    const r2 = 1 - e2;
    return r2 * r2 * r2 * t + 3 * r2 * r2 * e2 * i + 3 * r2 * e2 * e2 * n + e2 * e2 * e2 * s;
  }
  function Me(t, i, n, s, e2) {
    if (2 === n) {
      const [n2, r2] = fe(s, e2 - 1, e2);
      return [Math.min(t._t, i._t, n2._t, r2._t), Math.max(t._t, i._t, n2._t, r2._t)];
    }
    return [Math.min(t._t, i._t), Math.max(t._t, i._t)];
  }
  function ge(t, i, n, s, e2, r2, h2, a2) {
    switch (e2) {
      case 1: {
        const e3 = bs(t, i, n._t, n.ut, s._t, n.ut), r3 = bs(t, i, s._t, n.ut, s._t, s.ut), h3 = Math.min(e3, r3);
        return h3 <= a2 ? h3 : null;
      }
      case 2: {
        const [e3, l2] = fe(r2, h2 - 1, h2), o2 = function(t2, i2, n2) {
          let s2 = Number.POSITIVE_INFINITY, e4 = n2[0];
          for (let r3 = 1; r3 <= 12; r3++) {
            const h3 = r3 / 12, a3 = { _t: we(n2[0]._t, n2[1]._t, n2[2]._t, n2[3]._t, h3), ut: we(n2[0].ut, n2[1].ut, n2[2].ut, n2[3].ut, h3) };
            s2 = Math.min(s2, bs(t2, i2, e4._t, e4.ut, a3._t, a3.ut)), e4 = a3;
          }
          return s2;
        }(t, i, [n, e3, l2, s]);
        return o2 <= a2 ? o2 : null;
      }
      default: {
        const e3 = bs(t, i, n._t, n.ut, s._t, s.ut);
        return e3 <= a2 ? e3 : null;
      }
    }
  }
  var be = class extends Rs {
    constructor(t, i) {
      super(t, i, true);
    }
    Vg(t, i, n) {
      i.Tc(this.bg, b(this.Sg)), t.Zo(this.bg, n, b(this.Sg));
    }
    Sb(t, i) {
      return { wt: t, Mt: i, _t: NaN, ut: NaN };
    }
    Dg() {
      const t = this.ae.Sa();
      this.bg = this.ae.Ha().Bh().map((i) => {
        let n;
        if ((i.Zr ?? 1) > 1) {
          const t2 = i.Wt[1], s = i.Wt[2], e2 = i.Wt[3];
          n = Math.abs(t2 - e2) > Math.abs(s - e2) ? t2 : s;
        } else n = i.Wt[3];
        return this.xb(i.$n, n, t);
      });
    }
  };
  var Se = class extends be {
    Pg(t, i) {
      const n = this.ae.N();
      return function(t2, i2, n2, s, e2, r2, h2, a2 = 0, l2 = 0) {
        if (null === i2 || i2.from >= i2.to || 0 === t2.length) return null;
        const o2 = Math.max(r2 / 2, h2 ?? 0) + l2;
        let _2 = Number.POSITIVE_INFINITY;
        if (void 0 !== h2) {
          const e3 = h2 + l2, r3 = ms(t2, n2 - e3, i2.from, i2.to), a3 = ws(t2, n2 + e3, r3, i2.to);
          for (let i3 = r3; i3 < a3; i3++) {
            const e4 = t2[i3];
            if (!gs(n2, e4._t, e4._t, h2 + l2)) continue;
            const r4 = Math.hypot(n2 - e4._t, s - e4.ut);
            r4 <= h2 + l2 && (_2 = Math.min(_2, r4));
          }
        }
        if (i2.to - i2.from < 2) {
          const e3 = t2[i2.from], r3 = Math.max(a2 / 2, o2), h3 = bs(n2, s, e3._t - r3, e3.ut, e3._t + r3, e3.ut);
          return h3 <= o2 && (_2 = Math.min(_2, h3)), Number.isFinite(_2) ? Ms(_2, 2, "series-point") : null;
        }
        let u2 = Number.POSITIVE_INFINITY;
        const c2 = ms(t2, n2 - o2, i2.from, i2.to), d2 = ws(t2, n2 + o2, c2, i2.to), f2 = Math.max(i2.from + 1, c2), p2 = Math.min(i2.to, d2 + 1);
        for (let i3 = f2; i3 < p2; i3++) {
          const r3 = t2[i3 - 1], h3 = t2[i3], [a3, l3] = Me(r3, h3, e2, t2, i3);
          if (!gs(n2, a3, l3, o2)) continue;
          const _3 = ge(n2, s, r3, h3, e2, t2, i3, o2);
          null !== _3 && (u2 = Math.min(u2, _3));
        }
        return Number.isFinite(_2) ? Ms(_2, 2, "series-point") : Number.isFinite(u2) ? Ms(u2, 1, "series-line") : null;
      }(this.bg, this.Sg, t, i, n.lineType, n.lineVisible ? n.lineWidth : 1, n.pointMarkersVisible ? n.pointMarkersRadius || n.lineWidth / 2 + 2 : void 0, this.le.Et().fl(), n.hitTestTolerance);
    }
  };
  var xe = class extends Se {
    constructor() {
      super(...arguments), this.kg = new me();
    }
    xb(t, i, n) {
      return { ...this.Sb(t, i), ...n.Sh(t) };
    }
    Bg() {
      const t = this.ae.N(), i = { ot: this.bg, Zt: t.lineStyle, Mb: t.lineVisible ? t.lineType : void 0, ct: t.lineWidth, gb: t.pointMarkersVisible ? t.pointMarkersRadius || t.lineWidth / 2 + 2 : void 0, lt: this.Sg, wb: this.le.Et().fl() };
      this.kg.ht(i);
    }
  };
  var Ce = { type: "Line", isBuiltIn: true, defaultOptions: { color: "#2196f3", lineStyle: 0, lineWidth: 3, lineType: 0, lineVisible: true, crosshairMarkerVisible: true, crosshairMarkerRadius: 4, crosshairMarkerBorderColor: "", crosshairMarkerBorderWidth: 2, crosshairMarkerBackgroundColor: "", lastPriceAnimation: 0, pointMarkersVisible: false }, ob: (t, i) => new xe(t, i) };
  function ye(t, i) {
    return t.weight > i.weight ? t : i;
  }
  var ke = class {
    constructor() {
      this.Cb = new d(), this.yb = /* @__PURE__ */ function(t) {
        let i = false;
        return function(...n) {
          i || (i = true, queueMicrotask(() => {
            t(...n), i = false;
          }));
        };
      }(() => this.Cb.p(this.kb)), this.kb = 0;
    }
    Pb() {
      return this.Cb;
    }
    m() {
      this.Cb.m();
    }
    options() {
      return this.yn;
    }
    setOptions(t) {
      this.yn = t;
    }
    preprocessData(t) {
    }
    updateFormatter(t) {
      this.yn && (this.yn.localization = t);
    }
    createConverterToInternalObj(t) {
      return this.yb(), (t2) => (t2 > this.kb && (this.kb = t2), t2);
    }
    key(t) {
      return t;
    }
    cacheKey(t) {
      return t;
    }
    convertHorzItemToInternal(t) {
      return t;
    }
    formatHorzItem(t) {
      return this.Tb(t);
    }
    formatTickmark(t) {
      return this.Tb(t.time);
    }
    maxTickMarkWeight(t) {
      return t.reduce(ye, t[0]).weight;
    }
    fillWeightsForPoints(t, i) {
      for (let s = i; s < t.length; ++s) t[s].timeWeight = (n = t[s].time) % 120 == 0 ? 10 : n % 60 == 0 ? 9 : n % 36 == 0 ? 8 : n % 12 == 0 ? 7 : n % 6 == 0 ? 6 : n % 3 == 0 ? 5 : n % 1 == 0 ? 4 : 0;
      var n;
      this.kb = t[t.length - 1].time, this.yb();
    }
    Tb(t) {
      if (this.yn.localization?.timeFormatter) return this.yn.localization.timeFormatter(t);
      if (t < 12) return `${t}M`;
      const i = Math.floor(t / 12), n = t % 12;
      return 0 === n ? `${i}Y` : `${i}Y${n}M`;
    }
  };
  var Pe = { yieldCurve: { baseResolution: 1, minimumTimeRange: 120, startTimeRange: 0 }, timeScale: { ignoreWhitespaceIndices: true }, leftPriceScale: { visible: true }, rightPriceScale: { visible: false }, localization: { priceFormatter: (t) => t.toFixed(3) + "%" } };
  var Te = { lastValueVisible: false, priceLineVisible: false };
  var Re = class extends ee {
    constructor(t, i) {
      const n = f(Pe, i || {}), s = new ke();
      super(t, s, n), s.setOptions(this.options()), this._initWhitespaceSeries();
    }
    addSeries(t, i = {}, n = 0) {
      if (t.isBuiltIn && false === ["Area", "Line"].includes(t.type)) throw new Error("Yield curve only support Area and Line series");
      const s = { ...Te, ...i };
      return super.addSeries(t, s, n);
    }
    _initWhitespaceSeries() {
      const t = this.horzBehaviour(), i = this.addSeries(Ce);
      let n;
      function s(s2) {
        const e2 = function(t2, i2) {
          return { me: Math.max(0, t2.startTimeRange), we: Math.max(0, t2.minimumTimeRange, i2 || 0), Rb: Math.max(1, t2.baseResolution) };
        }(t.options().yieldCurve, s2), r2 = (({ me: t2, we: i2, Rb: n2 }) => `${t2}~${i2}~${n2}`)(e2);
        r2 !== n && (n = r2, i.setData(function({ me: t2, we: i2, Rb: n2 }) {
          return Array.from({ length: Math.floor((i2 - t2) / n2) + 1 }, (i3, s3) => ({ time: t2 + s3 * n2 }));
        }(e2)));
      }
      s(0), t.Pb().i(s);
    }
  };
  function De(t, i) {
    const n = re(t);
    return new Re(n, i);
  }
  function Ie(t, i) {
    return t.weight > i.weight ? t : i;
  }
  var Ve = class {
    options() {
      return this.yn;
    }
    setOptions(t) {
      this.yn = t;
    }
    preprocessData(t) {
    }
    updateFormatter(t) {
      this.yn && (this.yn.localization = t);
    }
    createConverterToInternalObj(t) {
      return (t2) => t2;
    }
    key(t) {
      return t;
    }
    cacheKey(t) {
      return t;
    }
    convertHorzItemToInternal(t) {
      return t;
    }
    formatHorzItem(t) {
      return t.toFixed(this.Ds());
    }
    formatTickmark(t, i) {
      return t.time.toFixed(this.Ds());
    }
    maxTickMarkWeight(t) {
      return t.reduce(Ie, t[0]).weight;
    }
    fillWeightsForPoints(t, i) {
      for (let s = i; s < t.length; ++s) t[s].timeWeight = (n = t[s].time) === 100 * Math.ceil(n / 100) ? 8 : n === 50 * Math.ceil(n / 50) ? 7 : n === 25 * Math.ceil(n / 25) ? 6 : n === 10 * Math.ceil(n / 10) ? 5 : n === 5 * Math.ceil(n / 5) ? 4 : n === Math.ceil(n) ? 3 : 2 * n === Math.ceil(2 * n) ? 1 : 0;
      var n;
    }
    Ds() {
      return this.yn.localization.precision;
    }
  };
  function Be(t, i) {
    return he(t, new Ve(), i);
  }
  function Ee(t, i, n, s, e2) {
    const { context: r2, horizontalPixelRatio: h2, verticalPixelRatio: a2 } = i;
    r2.lineTo(e2._t * h2, t * a2), r2.lineTo(s._t * h2, t * a2), r2.closePath(), r2.fillStyle = n, r2.fill();
  }
  var Ae = class extends R {
    constructor() {
      super(...arguments), this.rt = null;
    }
    ht(t) {
      this.rt = t;
    }
    et(t) {
      if (null === this.rt) return;
      const { ot: i, lt: n, wb: s, ct: e2, Zt: r2, Mb: h2 } = this.rt, l2 = this.rt.Db ?? (this.rt.Ib ? 0 : t.mediaSize.height);
      if (null === n) return;
      const o2 = t.context;
      o2.lineCap = "butt", o2.lineJoin = "round", o2.lineWidth = e2, a(o2, r2), o2.lineWidth = 1, _e(t, i, h2, n, s, this.Vb.bind(this), Ee.bind(null, l2));
    }
  };
  var Le = class {
    Bb(t, i) {
      const n = this.Eb, { Ab: s, Lb: e2, zb: r2, Ob: h2, Db: a2, Nb: l2, Fb: o2 } = i;
      if (void 0 === this.Wb || void 0 === n || n.Ab !== s || n.Lb !== e2 || n.zb !== r2 || n.Ob !== h2 || n.Db !== a2 || n.Nb !== l2 || n.Fb !== o2) {
        const { verticalPixelRatio: n2 } = t, _2 = a2 || l2 > 0 ? n2 : 1, u2 = l2 * _2, c2 = o2 === t.bitmapSize.height ? o2 : o2 * _2, d2 = (a2 ?? 0) * _2, f2 = t.context.createLinearGradient(0, u2, 0, c2);
        if (f2.addColorStop(0, s), null != a2) {
          const t2 = ni((d2 - u2) / (c2 - u2), 0, 1);
          f2.addColorStop(t2, e2), f2.addColorStop(t2, r2);
        }
        f2.addColorStop(1, h2), this.Wb = f2, this.Eb = i;
      }
      return this.Wb;
    }
  };
  var ze = class extends Ae {
    constructor() {
      super(...arguments), this.Hb = new Le();
    }
    Vb(t, i) {
      const n = this.rt;
      return this.Hb.Bb(t, { Ab: i.dh, Lb: i.fh, zb: i.ph, Ob: i.mh, Db: n.Db, Nb: n.Nb ?? 0, Fb: n.Fb ?? t.bitmapSize.height });
    }
  };
  var Oe = class extends ve {
    constructor() {
      super(...arguments), this.Ub = new Le();
    }
    bb(t, i) {
      const n = this.rt;
      return this.Ub.Bb(t, { Ab: i._h, Lb: i._h, zb: i.uh, Ob: i.uh, Db: n.Db, Nb: n.Nb ?? 0, Fb: n.Fb ?? t.bitmapSize.height });
    }
  };
  var Ne = class extends Se {
    constructor(t, i) {
      super(t, i), this.kg = new T(), this.$b = new ze(), this.jb = new Oe(), this.kg.nt([this.$b, this.jb]);
    }
    xb(t, i, n) {
      return { ...this.Sb(t, i), ...n.Sh(t) };
    }
    Bg() {
      const t = this.ae.Lt();
      if (null === t) return;
      const i = this.ae.N(), n = this.ae.Ft().Nt(i.baseValue.price, t.Wt), s = this.le.Et().fl();
      if (null === this.Sg || 0 === this.bg.length) return;
      let e2, r2;
      if (i.relativeGradient) {
        e2 = this.bg[this.Sg.from].ut, r2 = this.bg[this.Sg.from].ut;
        for (let t2 = this.Sg.from; t2 < this.Sg.to; t2++) {
          const i2 = this.bg[t2];
          i2.ut < e2 && (e2 = i2.ut), i2.ut > r2 && (r2 = i2.ut);
        }
      }
      this.$b.ht({ ot: this.bg, ct: i.lineWidth, Zt: i.lineStyle, Mb: i.lineType, Db: n, Nb: e2, Fb: r2, Ib: false, lt: this.Sg, wb: s }), this.jb.ht({ ot: this.bg, ct: i.lineWidth, Zt: i.lineStyle, Mb: i.lineVisible ? i.lineType : void 0, gb: i.pointMarkersVisible ? i.pointMarkersRadius || i.lineWidth / 2 + 2 : void 0, Db: n, Nb: e2, Fb: r2, lt: this.Sg, wb: s });
    }
  };
  var Fe = { type: "Baseline", isBuiltIn: true, defaultOptions: { baseValue: { type: "price", price: 0 }, relativeGradient: false, topFillColor1: "rgba(38, 166, 154, 0.28)", topFillColor2: "rgba(38, 166, 154, 0.05)", topLineColor: "rgba(38, 166, 154, 1)", bottomFillColor1: "rgba(239, 83, 80, 0.05)", bottomFillColor2: "rgba(239, 83, 80, 0.28)", bottomLineColor: "rgba(239, 83, 80, 1)", lineWidth: 3, lineStyle: 0, lineType: 0, lineVisible: true, crosshairMarkerVisible: true, crosshairMarkerRadius: 4, crosshairMarkerBorderColor: "", crosshairMarkerBorderWidth: 2, crosshairMarkerBackgroundColor: "", lastPriceAnimation: 0, pointMarkersVisible: false }, ob: (t, i) => new Ne(t, i) };
  var We = class extends Ae {
    constructor() {
      super(...arguments), this.Hb = new Le();
    }
    Vb(t, i) {
      return this.Hb.Bb(t, { Ab: i.ah, Lb: "", zb: "", Ob: i.oh, Nb: this.rt?.Nb ?? 0, Fb: t.bitmapSize.height });
    }
  };
  var He = class extends Se {
    constructor(t, i) {
      super(t, i), this.kg = new T(), this.qb = new We(), this.Yb = new me(), this.kg.nt([this.qb, this.Yb]);
    }
    xb(t, i, n) {
      return { ...this.Sb(t, i), ...n.Sh(t) };
    }
    Bg() {
      const t = this.ae.N();
      if (null === this.Sg || 0 === this.bg.length) return;
      let i;
      if (t.relativeGradient) {
        i = this.bg[this.Sg.from].ut;
        for (let t2 = this.Sg.from; t2 < this.Sg.to; t2++) {
          const n = this.bg[t2];
          n.ut < i && (i = n.ut);
        }
      }
      this.qb.ht({ Mb: t.lineType, ot: this.bg, Zt: t.lineStyle, ct: t.lineWidth, Db: null, Nb: i, Ib: t.invertFilledArea, lt: this.Sg, wb: this.le.Et().fl() }), this.Yb.ht({ Mb: t.lineVisible ? t.lineType : void 0, ot: this.bg, Zt: t.lineStyle, ct: t.lineWidth, lt: this.Sg, wb: this.le.Et().fl(), gb: t.pointMarkersVisible ? t.pointMarkersRadius || t.lineWidth / 2 + 2 : void 0 });
    }
  };
  var Ue = { type: "Area", isBuiltIn: true, defaultOptions: { topColor: "rgba( 46, 220, 135, 0.4)", bottomColor: "rgba( 40, 221, 100, 0)", invertFilledArea: false, relativeGradient: false, lineColor: "#33D778", lineStyle: 0, lineWidth: 3, lineType: 0, lineVisible: true, crosshairMarkerVisible: true, crosshairMarkerRadius: 4, crosshairMarkerBorderColor: "", crosshairMarkerBorderWidth: 2, crosshairMarkerBackgroundColor: "", lastPriceAnimation: 0, pointMarkersVisible: false }, ob: (t, i) => new He(t, i) };
  var $e = class extends R {
    constructor() {
      super(...arguments), this.qt = null, this.Kb = 0, this.Zb = 0;
    }
    ht(t) {
      this.qt = t;
    }
    et({ context: t, horizontalPixelRatio: i, verticalPixelRatio: n }) {
      if (null === this.qt || 0 === this.qt.Un.length || null === this.qt.lt) return;
      if (this.Kb = this.Gb(i), this.Kb >= 2) {
        Math.max(1, Math.floor(i)) % 2 != this.Kb % 2 && this.Kb--;
      }
      this.Zb = this.qt.Xb ? Math.min(this.Kb, Math.floor(i)) : this.Kb;
      let s = null;
      const e2 = this.Zb <= this.Kb && this.qt.fl >= Math.floor(1.5 * i);
      for (let r2 = this.qt.lt.from; r2 < this.qt.lt.to; ++r2) {
        const h2 = this.qt.Un[r2];
        s !== h2.sh && (t.fillStyle = h2.sh, s = h2.sh);
        const a2 = Math.floor(0.5 * this.Zb), l2 = Math.round(h2._t * i), o2 = l2 - a2, _2 = this.Zb, u2 = o2 + _2 - 1, c2 = Math.min(h2.Qo, h2.t_), d2 = Math.max(h2.Qo, h2.t_), f2 = Math.round(c2 * n) - a2, p2 = Math.round(d2 * n) + a2, v2 = Math.max(p2 - f2, this.Zb);
        t.fillRect(o2, f2, _2, v2);
        const m2 = Math.ceil(1.5 * this.Kb);
        if (e2) {
          if (this.qt.Jb) {
            const i3 = l2 - m2;
            let s3 = Math.max(f2, Math.round(h2.Jo * n) - a2), e4 = s3 + _2 - 1;
            e4 > f2 + v2 - 1 && (e4 = f2 + v2 - 1, s3 = e4 - _2 + 1), t.fillRect(i3, s3, o2 - i3, e4 - s3 + 1);
          }
          const i2 = l2 + m2;
          let s2 = Math.max(f2, Math.round(h2.i_ * n) - a2), e3 = s2 + _2 - 1;
          e3 > f2 + v2 - 1 && (e3 = f2 + v2 - 1, s2 = e3 - _2 + 1), t.fillRect(u2 + 1, s2, i2 - u2, e3 - s2 + 1);
        }
      }
    }
    Gb(t) {
      const i = Math.floor(t);
      return Math.max(i, Math.floor(function(t2, i2) {
        return Math.floor(0.3 * t2 * i2);
      }(u(this.qt).fl, t)));
    }
  };
  var je = class extends Rs {
    constructor(t, i) {
      super(t, i, false);
    }
    Pg(t, i) {
      return ys(this.bg, this.Sg, t, i, this.le.Et().fl(), this.ae.N().hitTestTolerance, (t2, i2) => {
        i2[0] = t2.Qo, i2[1] = t2.t_;
      });
    }
    Vg(t, i, n) {
      i.Tc(this.bg, b(this.Sg)), t.Xo(this.bg, n, b(this.Sg));
    }
    Qb(t, i, n) {
      return { wt: t, jr: i.Wt[0], qr: i.Wt[1], Yr: i.Wt[2], Kr: i.Wt[3], _t: NaN, Jo: NaN, Qo: NaN, t_: NaN, i_: NaN };
    }
    Dg() {
      const t = this.ae.Sa();
      this.bg = this.ae.Ha().Bh().map((i) => this.xb(i.$n, i, t));
    }
  };
  var qe = class extends je {
    constructor() {
      super(...arguments), this.kg = new $e();
    }
    xb(t, i, n) {
      return { ...this.Qb(t, i, n), ...n.Sh(t) };
    }
    Bg() {
      const t = this.ae.N();
      this.kg.ht({ Un: this.bg, fl: this.le.Et().fl(), Jb: t.openVisible, Xb: t.thinBars, lt: this.Sg });
    }
  };
  var Ye = { type: "Bar", isBuiltIn: true, defaultOptions: { upColor: "#26a69a", downColor: "#ef5350", openVisible: true, thinBars: true }, ob: (t, i) => new qe(t, i) };
  var Ke = class extends R {
    constructor() {
      super(...arguments), this.qt = null, this.Kb = 0;
    }
    ht(t) {
      this.qt = t;
    }
    et(t) {
      if (null === this.qt || 0 === this.qt.Un.length || null === this.qt.lt) return;
      const { horizontalPixelRatio: i } = t;
      if (this.Kb = function(t2, i2) {
        if (t2 >= 2.5 && t2 <= 4) return Math.floor(3 * i2);
        const n2 = 1 - 0.2 * Math.atan(Math.max(4, t2) - 4) / (0.5 * Math.PI), s2 = Math.floor(t2 * n2 * i2), e2 = Math.floor(t2 * i2), r2 = Math.min(s2, e2);
        return Math.max(Math.floor(i2), r2);
      }(this.qt.fl, i), this.Kb >= 2) {
        Math.floor(i) % 2 != this.Kb % 2 && this.Kb--;
      }
      const n = this.qt.Un;
      this.qt.tS && this.iS(t, n, this.qt.lt), this.qt.gi && this.Rm(t, n, this.qt.lt);
      const s = this.nS(i);
      (!this.qt.gi || this.Kb > 2 * s) && this.sS(t, n, this.qt.lt);
    }
    iS(t, i, n) {
      if (null === this.qt) return;
      const { context: s, horizontalPixelRatio: e2, verticalPixelRatio: r2 } = t;
      let h2 = "", a2 = Math.min(Math.floor(e2), Math.floor(this.qt.fl * e2));
      a2 = Math.max(Math.floor(e2), Math.min(a2, this.Kb));
      const l2 = Math.floor(0.5 * a2);
      let o2 = null;
      for (let t2 = n.from; t2 < n.to; t2++) {
        const n2 = i[t2];
        n2.rh !== h2 && (s.fillStyle = n2.rh, h2 = n2.rh);
        const _2 = Math.round(Math.min(n2.Jo, n2.i_) * r2), u2 = Math.round(Math.max(n2.Jo, n2.i_) * r2), c2 = Math.round(n2.Qo * r2), d2 = Math.round(n2.t_ * r2);
        let f2 = Math.round(e2 * n2._t) - l2;
        const p2 = f2 + a2 - 1;
        null !== o2 && (f2 = Math.max(o2 + 1, f2), f2 = Math.min(f2, p2));
        const v2 = p2 - f2 + 1;
        s.fillRect(f2, c2, v2, _2 - c2), s.fillRect(f2, u2 + 1, v2, d2 - u2), o2 = p2;
      }
    }
    nS(t) {
      let i = Math.floor(1 * t);
      this.Kb <= 2 * i && (i = Math.floor(0.5 * (this.Kb - 1)));
      const n = Math.max(Math.floor(t), i);
      return this.Kb <= 2 * n ? Math.max(Math.floor(t), Math.floor(1 * t)) : n;
    }
    Rm(t, i, n) {
      if (null === this.qt) return;
      const { context: s, horizontalPixelRatio: e2, verticalPixelRatio: r2 } = t;
      let h2 = "";
      const a2 = this.nS(e2);
      let l2 = null;
      for (let t2 = n.from; t2 < n.to; t2++) {
        const n2 = i[t2];
        n2.eh !== h2 && (s.fillStyle = n2.eh, h2 = n2.eh);
        let o2 = Math.round(n2._t * e2) - Math.floor(0.5 * this.Kb);
        const _2 = o2 + this.Kb - 1, u2 = Math.round(Math.min(n2.Jo, n2.i_) * r2), c2 = Math.round(Math.max(n2.Jo, n2.i_) * r2);
        if (null !== l2 && (o2 = Math.max(l2 + 1, o2), o2 = Math.min(o2, _2)), this.qt.fl * e2 > 2 * a2) L(s, o2, u2, _2 - o2 + 1, c2 - u2 + 1, a2);
        else {
          const t3 = _2 - o2 + 1;
          s.fillRect(o2, u2, t3, c2 - u2 + 1);
        }
        l2 = _2;
      }
    }
    sS(t, i, n) {
      if (null === this.qt) return;
      const { context: s, horizontalPixelRatio: e2, verticalPixelRatio: r2 } = t;
      let h2 = "";
      const a2 = this.nS(e2);
      for (let t2 = n.from; t2 < n.to; t2++) {
        const n2 = i[t2];
        let l2 = Math.round(Math.min(n2.Jo, n2.i_) * r2), o2 = Math.round(Math.max(n2.Jo, n2.i_) * r2), _2 = Math.round(n2._t * e2) - Math.floor(0.5 * this.Kb), u2 = _2 + this.Kb - 1;
        if (n2.sh !== h2) {
          const t3 = n2.sh;
          s.fillStyle = t3, h2 = t3;
        }
        this.qt.gi && (_2 += a2, l2 += a2, u2 -= a2, o2 -= a2), l2 > o2 || s.fillRect(_2, l2, u2 - _2 + 1, o2 - l2 + 1);
      }
    }
  };
  var Ze = class extends je {
    constructor() {
      super(...arguments), this.kg = new Ke();
    }
    xb(t, i, n) {
      return { ...this.Qb(t, i, n), ...n.Sh(t) };
    }
    Bg() {
      const t = this.ae.N();
      this.kg.ht({ Un: this.bg, fl: this.le.Et().fl(), tS: t.wickVisible, gi: t.borderVisible, lt: this.Sg });
    }
  };
  var Ge = { type: "Candlestick", isBuiltIn: true, defaultOptions: { upColor: "#26a69a", downColor: "#ef5350", wickVisible: true, borderVisible: true, borderColor: "#378658", borderUpColor: "#26a69a", borderDownColor: "#ef5350", wickColor: "#737375", wickUpColor: "#26a69a", wickDownColor: "#ef5350" }, ob: (t, i) => new Ze(t, i) };
  var Xe = class extends R {
    constructor() {
      super(...arguments), this.qt = null, this.eS = [];
    }
    ht(t) {
      this.qt = t, this.eS = [];
    }
    et({ context: t, horizontalPixelRatio: i, verticalPixelRatio: n }) {
      if (null === this.qt || 0 === this.qt.ot.length || null === this.qt.lt) return;
      this.eS.length || this.rS(i);
      const s = Math.max(1, Math.floor(n)), e2 = Math.round(this.qt.hS * n) - Math.floor(s / 2), r2 = e2 + s;
      for (let i2 = this.qt.lt.from; i2 < this.qt.lt.to; i2++) {
        const h2 = this.qt.ot[i2], a2 = this.eS[i2 - this.qt.lt.from], l2 = Math.round(h2.ut * n);
        let o2, _2;
        t.fillStyle = h2.sh, l2 <= e2 ? (o2 = l2, _2 = r2) : (o2 = e2, _2 = l2 - Math.floor(s / 2) + s), t.fillRect(a2.Oa, o2, a2.bi - a2.Oa + 1, _2 - o2);
      }
    }
    rS(t) {
      if (null === this.qt || 0 === this.qt.ot.length || null === this.qt.lt) return void (this.eS = []);
      const i = Math.ceil(this.qt.fl * t) <= 1 ? 0 : Math.max(1, Math.floor(t)), n = Math.round(this.qt.fl * t) - i;
      this.eS = new Array(this.qt.lt.to - this.qt.lt.from);
      for (let i2 = this.qt.lt.from; i2 < this.qt.lt.to; i2++) {
        const s2 = this.qt.ot[i2], e2 = Math.round(s2._t * t);
        let r2, h2;
        if (n % 2) {
          const t2 = (n - 1) / 2;
          r2 = e2 - t2, h2 = e2 + t2;
        } else {
          const t2 = n / 2;
          r2 = e2 - t2, h2 = e2 + t2 - 1;
        }
        this.eS[i2 - this.qt.lt.from] = { Oa: r2, bi: h2, aS: e2, ce: s2._t * t, wt: s2.wt };
      }
      for (let t2 = this.qt.lt.from + 1; t2 < this.qt.lt.to; t2++) {
        const n2 = this.eS[t2 - this.qt.lt.from], s2 = this.eS[t2 - this.qt.lt.from - 1];
        n2.wt === s2.wt + 1 && (n2.Oa - s2.bi !== i + 1 && (s2.aS > s2.ce ? s2.bi = n2.Oa - i - 1 : n2.Oa = s2.bi + i + 1));
      }
      let s = Math.ceil(this.qt.fl * t);
      for (let t2 = this.qt.lt.from; t2 < this.qt.lt.to; t2++) {
        const i2 = this.eS[t2 - this.qt.lt.from];
        i2.bi < i2.Oa && (i2.bi = i2.Oa);
        const n2 = i2.bi - i2.Oa + 1;
        s = Math.min(n2, s);
      }
      if (i > 0 && s < 4) for (let t2 = this.qt.lt.from; t2 < this.qt.lt.to; t2++) {
        const i2 = this.eS[t2 - this.qt.lt.from];
        i2.bi - i2.Oa + 1 > s && (i2.aS > i2.ce ? i2.bi -= 1 : i2.Oa += 1);
      }
    }
  };
  var Je = class extends be {
    constructor() {
      super(...arguments), this.kg = new Xe();
    }
    Pg(t, i) {
      const n = this.ae.Ft().Nt(this.ae.N().base, u(this.ae.Lt()).Wt);
      return null === n ? null : ys(this.bg, this.Sg, t, i, this.le.Et().fl(), this.ae.N().hitTestTolerance, (t2, i2) => {
        i2[0] = t2.ut, i2[1] = n;
      });
    }
    xb(t, i, n) {
      return { ...this.Sb(t, i), ...n.Sh(t) };
    }
    Bg() {
      const t = { ot: this.bg, fl: this.le.Et().fl(), lt: this.Sg, hS: this.ae.Ft().Nt(this.ae.N().base, u(this.ae.Lt()).Wt) };
      this.kg.ht(t);
    }
  };
  var Qe = { type: "Histogram", isBuiltIn: true, defaultOptions: { color: "#26a69a", base: 0 }, ob: (t, i) => new Je(t, i) };
  var tr = class {
    constructor(t, i) {
      this.yt = t, this.lS = i, this.oS();
    }
    detach() {
      this.yt.detachPrimitive(this.lS);
    }
    getPane() {
      return this.yt;
    }
    applyOptions(t) {
      this.lS.vr?.(t);
    }
    oS() {
      this.yt.attachPrimitive(this.lS);
    }
  };
  var ir = { visible: true, horzAlign: "center", vertAlign: "center", lines: [] };
  var nr = { color: "rgba(0, 0, 0, 0.5)", fontSize: 48, fontFamily: S, fontStyle: "", text: "" };
  var sr = class {
    constructor(t) {
      this._S = /* @__PURE__ */ new Map(), this.qt = t;
    }
    draw(t) {
      t.useMediaCoordinateSpace((t2) => {
        if (!this.qt.visible) return;
        const { context: i, mediaSize: n } = t2;
        let s = 0;
        for (const t3 of this.qt.lines) {
          if (0 === t3.text.length) continue;
          i.font = t3.P;
          const e3 = this.uS(i, t3.text);
          e3 > n.width ? t3.Fc = n.width / e3 : t3.Fc = 1, s += t3.lineHeight * t3.Fc;
        }
        let e2 = 0;
        switch (this.qt.vertAlign) {
          case "top":
            e2 = 0;
            break;
          case "center":
            e2 = Math.max((n.height - s) / 2, 0);
            break;
          case "bottom":
            e2 = Math.max(n.height - s, 0);
        }
        for (const t3 of this.qt.lines) {
          i.save(), i.fillStyle = t3.color;
          let s2 = 0;
          switch (this.qt.horzAlign) {
            case "left":
              i.textAlign = "left", s2 = t3.lineHeight / 2;
              break;
            case "center":
              i.textAlign = "center", s2 = n.width / 2;
              break;
            case "right":
              i.textAlign = "right", s2 = n.width - 1 - t3.lineHeight / 2;
          }
          i.translate(s2, e2), i.textBaseline = "top", i.font = t3.P, i.scale(t3.Fc, t3.Fc), i.fillText(t3.text, 0, t3.cS), i.restore(), e2 += t3.lineHeight * t3.Fc;
        }
      });
    }
    uS(t, i) {
      const n = this.dS(t.font);
      let s = n.get(i);
      return void 0 === s && (s = t.measureText(i).width, n.set(i, s)), s;
    }
    dS(t) {
      let i = this._S.get(t);
      return void 0 === i && (i = /* @__PURE__ */ new Map(), this._S.set(t, i)), i;
    }
  };
  var er = class {
    constructor(t) {
      this.yn = hr(t);
    }
    kt(t) {
      this.yn = hr(t);
    }
    renderer() {
      return new sr(this.yn);
    }
  };
  function rr(t) {
    return { ...t, P: x(t.fontSize, t.fontFamily, t.fontStyle), lineHeight: t.lineHeight || 1.2 * t.fontSize, cS: 0, Fc: 0 };
  }
  function hr(t) {
    return { ...t, lines: t.lines.map(rr) };
  }
  function ar(t) {
    return { ...nr, ...t };
  }
  function lr(t) {
    return { ...ir, ...t, lines: t.lines?.map(ar) ?? [] };
  }
  var or = class {
    constructor(t) {
      this.yn = lr(t), this.fS = [new er(this.yn)];
    }
    updateAllViews() {
      this.fS.forEach((t) => t.kt(this.yn));
    }
    paneViews() {
      return this.fS;
    }
    attached({ requestUpdate: t }) {
      this.pS = t;
    }
    detached() {
      this.pS = void 0;
    }
    vr(t) {
      this.yn = lr({ ...this.yn, ...t }), this.pS && this.pS();
    }
  };
  function _r(t, i) {
    return new tr(t, new or(i));
  }
  var ur = { alpha: 1, padding: 0 };
  var cr = class {
    constructor(t) {
      this.qt = t;
    }
    draw(t) {
      t.useMediaCoordinateSpace((t2) => {
        const i = t2.context, n = this.vS(this.qt, t2.mediaSize);
        n && this.qt.mS && (i.globalAlpha = this.qt.alpha ?? 1, i.drawImage(this.qt.mS, n._t, n.ut, n.nn, n.$t));
      });
    }
    vS(t, i) {
      const { maxHeight: n, maxWidth: s, wS: e2, MS: r2, padding: h2 } = t, a2 = Math.round(i.width / 2), l2 = Math.round(i.height / 2), o2 = h2 ?? 0;
      let _2 = i.width - 2 * o2, u2 = i.height - 2 * o2;
      n && (u2 = Math.min(u2, n)), s && (_2 = Math.min(_2, s));
      const c2 = _2 / r2, d2 = u2 / e2, f2 = Math.min(c2, d2), p2 = r2 * f2, v2 = e2 * f2;
      return { _t: a2 - 0.5 * p2, ut: l2 - 0.5 * v2, $t: v2, nn: p2 };
    }
  };
  var dr = class {
    constructor(t) {
      this.gS = null, this.bS = 0, this.SS = 0, this.yn = t, this.M = fr(this.yn, this.gS, this.bS, this.SS);
    }
    xS(t) {
      void 0 !== t.CS && (this.bS = t.CS), void 0 !== t.yS && (this.SS = t.yS), void 0 !== t.kS && (this.gS = t.kS), this.kt();
    }
    PS(t) {
      this.yn = t, this.kt();
    }
    zOrder() {
      return "bottom";
    }
    kt() {
      this.M = fr(this.yn, this.gS, this.bS, this.SS);
    }
    renderer() {
      return new cr(this.M);
    }
  };
  function fr(t, i, n, s) {
    return { ...t, mS: i, MS: n, wS: s };
  }
  function pr(t) {
    return { ...ur, ...t };
  }
  var vr = class {
    constructor(t, i) {
      this.TS = null, this.RS = t, this.yn = pr(i), this.fS = [new dr(this.yn)];
    }
    updateAllViews() {
      this.fS.forEach((t) => t.kt());
    }
    paneViews() {
      return this.fS;
    }
    attached(t) {
      const { requestUpdate: i } = t;
      this.DS = i, this.TS = new Image(), this.TS.onload = () => {
        const t2 = this.TS?.naturalHeight ?? 1, i2 = this.TS?.naturalWidth ?? 1;
        this.fS.forEach((n) => n.xS({ yS: t2, CS: i2, kS: this.TS })), this.DS && this.DS();
      }, this.TS.src = this.RS;
    }
    detached() {
      this.DS = void 0, this.TS = null;
    }
    vr(t) {
      this.yn = pr({ ...this.yn, ...t }), this.IS(), this.pS && this.pS();
    }
    pS() {
      this.DS && this.DS();
    }
    IS() {
      this.fS.forEach((t) => t.PS(this.yn));
    }
  };
  function mr(t, i, n) {
    return new tr(t, new vr(i, n));
  }
  var wr = class {
    constructor(t, i) {
      this.ae = t, this.Jh = i, this.oS();
    }
    detach() {
      this.ae.detachPrimitive(this.Jh);
    }
    getSeries() {
      return this.ae;
    }
    applyOptions(t) {
      this.Jh && this.Jh.vr && this.Jh.vr(t);
    }
    oS() {
      this.ae.attachPrimitive(this.Jh);
    }
  };
  var Mr = { autoScale: true, zOrder: "normal" };
  function gr(t, i) {
    return ei(Math.min(Math.max(t, 12), 30) * i);
  }
  function br(t, i) {
    switch (t) {
      case "arrowDown":
      case "arrowUp":
        return gr(i, 1);
      case "circle":
        return gr(i, 0.8);
      case "square":
        return gr(i, 0.7);
    }
  }
  function Sr(t) {
    return function(t2) {
      const i = Math.ceil(t2);
      return i % 2 != 0 ? i - 1 : i;
    }(gr(t, 1));
  }
  function xr(t) {
    return Math.max(gr(t, 0.1), 3);
  }
  function Cr(t, i, n) {
    return i ? t : n ? Math.ceil(t / 2) : 0;
  }
  function yr(t, i, n, s) {
    const e2 = (br("arrowUp", s) - 1) / 2 * n.VS, r2 = (ei(s / 2) - 1) / 2 * n.VS;
    i.beginPath(), t ? (i.moveTo(n._t - e2, n.ut), i.lineTo(n._t, n.ut - e2), i.lineTo(n._t + e2, n.ut), i.lineTo(n._t + r2, n.ut), i.lineTo(n._t + r2, n.ut + e2), i.lineTo(n._t - r2, n.ut + e2), i.lineTo(n._t - r2, n.ut)) : (i.moveTo(n._t - e2, n.ut), i.lineTo(n._t, n.ut + e2), i.lineTo(n._t + e2, n.ut), i.lineTo(n._t + r2, n.ut), i.lineTo(n._t + r2, n.ut - e2), i.lineTo(n._t - r2, n.ut - e2), i.lineTo(n._t - r2, n.ut)), i.fill();
  }
  function kr(t, i, n, s, e2, r2) {
    const h2 = (br("arrowUp", s) - 1) / 2, a2 = (ei(s / 2) - 1) / 2;
    if (e2 >= i - a2 - 2 && e2 <= i + a2 + 2 && r2 >= (t ? n : n - h2) - 2 && r2 <= (t ? n + h2 : n) + 2) return true;
    return (() => {
      if (e2 < i - h2 - 3 || e2 > i + h2 + 3 || r2 < (t ? n - h2 - 3 : n) || r2 > (t ? n : n + h2 + 3)) return false;
      const s2 = Math.abs(e2 - i);
      return Math.abs(r2 - n) + 3 >= s2 / 2;
    })();
  }
  var Pr = class {
    constructor() {
      this.qt = null, this.$s = new rt(), this.F = -1, this.W = "", this.nm = "", this.BS = "normal";
    }
    ht(t) {
      this.qt = t;
    }
    js(t, i, n) {
      this.F === t && this.W === i || (this.F = t, this.W = i, this.nm = x(t, i), this.$s.Os()), this.BS = n;
    }
    Qs(t, i) {
      if (null === this.qt || null === this.qt.lt) return null;
      for (let n = this.qt.lt.from; n < this.qt.lt.to; n++) {
        const s = this.qt.ot[n];
        if (s && Rr(s, t, i)) return { zOrder: "normal", externalId: s.te ?? "", itemType: "marker" };
      }
      return null;
    }
    draw(t) {
      "aboveSeries" !== this.BS && t.useBitmapCoordinateSpace((t2) => {
        this.et(t2);
      });
    }
    drawBackground(t) {
      "aboveSeries" === this.BS && t.useBitmapCoordinateSpace((t2) => {
        this.et(t2);
      });
    }
    et({ context: t, horizontalPixelRatio: i, verticalPixelRatio: n }) {
      if (null !== this.qt && null !== this.qt.lt) {
        t.textBaseline = "middle", t.font = this.nm;
        for (let s = this.qt.lt.from; s < this.qt.lt.to; s++) {
          const e2 = this.qt.ot[s];
          void 0 !== e2.ri && (e2.ri.nn = this.$s.Ii(t, e2.ri.ES), e2.ri.$t = this.F, e2.ri._t = e2._t - e2.ri.nn / 2), Tr(e2, t, i, n);
        }
      }
    }
  };
  function Tr(t, i, n, s) {
    i.fillStyle = t.R, void 0 !== t.ri && function(t2, i2, n2, s2, e2, r2) {
      t2.save(), t2.scale(e2, r2), t2.fillText(i2, n2, s2), t2.restore();
    }(i, t.ri.ES, t.ri._t, t.ri.ut, n, s), function(t2, i2, n2) {
      if (0 === t2.Th) return;
      switch (t2.AS) {
        case "arrowDown":
          return void yr(false, i2, n2, t2.Th);
        case "arrowUp":
          return void yr(true, i2, n2, t2.Th);
        case "circle":
          return void function(t3, i3, n3) {
            const s2 = (br("circle", n3) - 1) / 2;
            t3.beginPath(), t3.arc(i3._t, i3.ut, s2 * i3.VS, 0, 2 * Math.PI, false), t3.fill();
          }(i2, n2, t2.Th);
        case "square":
          return void function(t3, i3, n3) {
            const s2 = br("square", n3), e2 = (s2 - 1) * i3.VS / 2, r2 = i3._t - e2, h2 = i3.ut - e2;
            t3.fillRect(r2, h2, s2 * i3.VS, s2 * i3.VS);
          }(i2, n2, t2.Th);
      }
      t2.AS;
    }(t, i, function(t2, i2, n2) {
      const s2 = Math.max(1, Math.floor(i2)) % 2 / 2;
      return { _t: Math.round(t2._t * i2) + s2, ut: t2.ut * n2, VS: i2 };
    }(t, n, s));
  }
  function Rr(t, i, n) {
    return !(void 0 === t.ri || !function(t2, i2, n2, s, e2, r2) {
      const h2 = s / 2;
      return e2 >= t2 && e2 <= t2 + n2 && r2 >= i2 - h2 && r2 <= i2 + h2;
    }(t.ri._t, t.ri.ut, t.ri.nn, t.ri.$t, i, n)) || function(t2, i2, n2) {
      if (0 === t2.Th) return false;
      switch (t2.AS) {
        case "arrowDown":
          return kr(true, t2._t, t2.ut, t2.Th, i2, n2);
        case "arrowUp":
          return kr(false, t2._t, t2.ut, t2.Th, i2, n2);
        case "circle":
          return function(t3, i3, n3, s, e2) {
            const r2 = 2 + br("circle", n3) / 2, h2 = t3 - s, a2 = i3 - e2;
            return Math.sqrt(h2 * h2 + a2 * a2) <= r2;
          }(t2._t, t2.ut, t2.Th, i2, n2);
        case "square":
          return function(t3, i3, n3, s, e2) {
            const r2 = br("square", n3), h2 = (r2 - 1) / 2, a2 = t3 - h2, l2 = i3 - h2;
            return s >= a2 && s <= a2 + r2 && e2 >= l2 && e2 <= l2 + r2;
          }(t2._t, t2.ut, t2.Th, i2, n2);
      }
    }(t, i, n);
  }
  function Dr(t) {
    return "atPriceTop" === t || "atPriceBottom" === t || "atPriceMiddle" === t;
  }
  function Ir(t, i, n, s, e2, r2, h2, a2) {
    const l2 = function(t2, i2, n2) {
      if (Dr(i2.position) && void 0 !== i2.price) return i2.price;
      if ("value" in (s2 = t2) && "number" == typeof s2.value) return t2.value;
      var s2;
      if (function(t3) {
        return "open" in t3 && "high" in t3 && "low" in t3 && "close" in t3;
      }(t2)) {
        if ("inBar" === i2.position) return t2.close;
        if ("aboveBar" === i2.position) return n2 ? t2.low : t2.high;
        if ("belowBar" === i2.position) return n2 ? t2.high : t2.low;
      }
    }(n, i, h2.priceScale().options().invertScale);
    if (void 0 === l2) return;
    const o2 = Dr(i.position), _2 = a2.timeScale(), c2 = p(i.size) ? Math.max(i.size, 0) : 1, d2 = Sr(_2.options().barSpacing) * c2, f2 = d2 / 2;
    t.Th = d2;
    switch (i.position) {
      case "inBar":
      case "atPriceMiddle":
        return t.ut = u(h2.priceToCoordinate(l2)), void (void 0 !== t.ri && (t.ri.ut = t.ut + f2 + r2 + 0.6 * e2));
      case "aboveBar":
      case "atPriceTop": {
        const i2 = o2 ? 0 : s.LS;
        return t.ut = u(h2.priceToCoordinate(l2)) - f2 - i2, void 0 !== t.ri && (t.ri.ut = t.ut - f2 - 0.6 * e2, s.LS += 1.2 * e2), void (o2 || (s.LS += d2 + r2));
      }
      case "belowBar":
      case "atPriceBottom": {
        const i2 = o2 ? 0 : s.zS;
        return t.ut = u(h2.priceToCoordinate(l2)) + f2 + i2, void 0 !== t.ri && (t.ri.ut = t.ut + f2 + r2 + 0.6 * e2, s.zS += 1.2 * e2), void (o2 || (s.zS += d2 + r2));
      }
    }
  }
  var Vr = class {
    constructor(t, i, n) {
      this.OS = [], this.xt = true, this.NS = true, this.Xt = new Pr(), this.Te = t, this.qv = i, this.qt = { ot: [], lt: null }, this.yn = n;
    }
    renderer() {
      if (!this.Te.options().visible) return null;
      this.xt && this.yg();
      const t = this.qv.options().layout;
      return this.Xt.js(t.fontSize, t.fontFamily, this.yn.zOrder), this.Xt.ht(this.qt), this.Xt;
    }
    FS(t) {
      this.OS = t, this.kt("data");
    }
    kt(t) {
      this.xt = true, "data" === t && (this.NS = true);
    }
    WS(t) {
      this.xt = true, this.yn = t;
    }
    zOrder() {
      return "aboveSeries" === this.yn.zOrder ? "top" : this.yn.zOrder;
    }
    yg() {
      const t = this.qv.timeScale(), i = this.OS;
      this.NS && (this.qt.ot = i.map((t2) => ({ wt: t2.time, _t: 0, ut: 0, Th: 0, AS: t2.shape, R: t2.color, te: t2.id, HS: t2.HS, ri: void 0 })), this.NS = false);
      const n = this.qv.options().layout;
      this.qt.lt = null;
      const s = t.getVisibleLogicalRange();
      if (null === s) return;
      const e2 = new Ai(Math.floor(s.from), Math.ceil(s.to));
      if (null === this.Te.data()[0]) return;
      if (0 === this.qt.ot.length) return;
      let r2 = NaN;
      const h2 = xr(t.options().barSpacing), a2 = { LS: h2, zS: h2 };
      this.qt.lt = Ts(this.qt.ot, e2, true);
      for (let s2 = this.qt.lt.from; s2 < this.qt.lt.to; s2++) {
        const e3 = i[s2];
        e3.time !== r2 && (a2.LS = h2, a2.zS = h2, r2 = e3.time);
        const l2 = this.qt.ot[s2];
        l2._t = u(t.logicalToCoordinate(e3.time)), void 0 !== e3.text && e3.text.length > 0 && (l2.ri = { ES: e3.text, _t: 0, ut: 0, nn: 0, $t: 0 });
        const o2 = this.Te.dataByIndex(e3.time, 0);
        null !== o2 && Ir(l2, e3, o2, a2, n.fontSize, h2, this.Te, this.qv);
      }
      this.xt = false;
    }
  };
  function Br(t) {
    return { ...Mr, ...t };
  }
  var Er = class {
    constructor(t) {
      this.Yh = null, this.OS = [], this.US = [], this.$S = null, this.Te = null, this.qv = null, this.jS = true, this.qS = null, this.YS = null, this.KS = null, this.ZS = true, this.yn = Br(t);
    }
    attached(t) {
      this.GS(), this.qv = t.chart, this.Te = t.series, this.Yh = new Vr(this.Te, u(this.qv), this.yn), this.DS = t.requestUpdate, this.Te.subscribeDataChanged((t2) => this.Yg(t2)), this.ZS = true, this.pS();
    }
    pS() {
      this.DS && this.DS();
    }
    detached() {
      this.Te && this.$S && this.Te.unsubscribeDataChanged(this.$S), this.qv = null, this.Te = null, this.Yh = null, this.$S = null;
    }
    FS(t) {
      this.ZS = true, this.OS = t, this.GS(), this.jS = true, this.YS = null, this.pS();
    }
    XS() {
      return this.OS;
    }
    paneViews() {
      return this.Yh ? [this.Yh] : [];
    }
    updateAllViews() {
      this.JS();
    }
    hitTest(t, i) {
      return this.Yh ? this.Yh.renderer()?.Qs(t, i) ?? null : null;
    }
    autoscaleInfo(t, i) {
      if (this.yn.autoScale && this.Yh) {
        const t2 = this.QS();
        if (t2) return { priceRange: null, margins: t2 };
      }
      return null;
    }
    vr(t) {
      this.yn = Br({ ...this.yn, ...t }), this.pS && this.pS();
    }
    QS() {
      const t = u(this.qv).timeScale().options().barSpacing;
      if (this.jS || t !== this.KS) {
        if (this.KS = t, this.OS.length > 0) {
          const i = xr(t), n = 1.5 * Sr(t) + 2 * i, s = this.tx();
          this.qS = { above: Cr(n, s.aboveBar, s.inBar), below: Cr(n, s.belowBar, s.inBar) };
        } else this.qS = null;
        this.jS = false;
      }
      return this.qS;
    }
    tx() {
      return null === this.YS && (this.YS = this.OS.reduce((t, i) => (t[i.position] || (t[i.position] = true), t), { inBar: false, aboveBar: false, belowBar: false, atPriceTop: false, atPriceBottom: false, atPriceMiddle: false })), this.YS;
    }
    GS() {
      if (!this.ZS || !this.qv || !this.Te) return;
      const t = this.qv.timeScale(), i = this.Te?.data();
      if (null == t.getVisibleLogicalRange() || !this.Te || 0 === i.length) return void (this.US = []);
      const n = t.timeToIndex(u(i[0].time), true);
      this.US = this.OS.map((i2, s) => {
        const e2 = t.timeToIndex(i2.time, true), r2 = e2 < n ? 1 : -1, h2 = u(this.Te).dataByIndex(e2, r2), a2 = { time: t.timeToIndex(u(h2).time, false), position: i2.position, shape: i2.shape, color: i2.color, id: i2.id, HS: s, text: i2.text, size: i2.size, price: i2.price, Qr: i2.time };
        if ("atPriceTop" === i2.position || "atPriceBottom" === i2.position || "atPriceMiddle" === i2.position) {
          if (void 0 === i2.price) throw new Error(`Price is required for position ${i2.position}`);
          return { ...a2, position: i2.position, price: i2.price };
        }
        return { ...a2, position: i2.position, price: i2.price };
      }), this.ZS = false;
    }
    JS(t) {
      this.Yh && (this.GS(), this.Yh.FS(this.US), this.Yh.WS(this.yn), this.Yh.kt(t));
    }
    Yg(t) {
      this.ZS = true, this.pS();
    }
  };
  var Ar = class extends wr {
    constructor(t, i, n) {
      super(t, i), n && this.setMarkers(n);
    }
    setMarkers(t) {
      this.Jh.FS(t);
    }
    markers() {
      return this.Jh.XS();
    }
  };
  function Lr(t, i, n) {
    const s = new Ar(t, new Er(n ?? {}));
    return i && s.setMarkers(i), s;
  }
  var zr = class {
    constructor(t) {
      this.OS = /* @__PURE__ */ new Map(), this.ix = t;
    }
    nx(t, i, n) {
      if (this.sx(i), void 0 !== n) {
        const s = window.setTimeout(() => {
          this.OS.delete(i), this.hx();
        }, n), e2 = { ...t, lx: s, ox: Date.now() + n };
        this.OS.set(i, e2);
      } else this.OS.set(i, { ...t, lx: void 0, ox: void 0 });
      this.hx();
    }
    sx(t) {
      const i = this.OS.get(t);
      i && void 0 !== i.lx && window.clearTimeout(i.lx), this.OS.delete(t), this.hx();
    }
    _x() {
      for (const [t] of this.OS) this.sx(t);
    }
    ux() {
      const t = Date.now(), i = [];
      for (const [n, s] of this.OS) !s.ox || s.ox > t ? i.push({ time: s.time, sign: s.sign, value: s.value }) : this.sx(n);
      return i;
    }
    vx(t) {
      this.ix = t;
    }
    hx() {
      this.ix && this.ix();
    }
  };
  var Or = { positiveColor: "#22AB94", negativeColor: "#F7525F", updateVisibilityDuration: 5e3 };
  var Nr = class {
    constructor(t, i, n, s) {
      this.qt = t, this.mx = i, this.wx = n, this.Mx = s;
    }
    draw(t) {
      t.useBitmapCoordinateSpace((t2) => {
        const i = t2.context, n = Math.max(1, Math.floor(t2.horizontalPixelRatio)) % 2 / 2, s = 4 * t2.verticalPixelRatio + n;
        this.qt.forEach((e2) => {
          const r2 = Math.round(e2._t * t2.horizontalPixelRatio) + n;
          i.beginPath();
          const h2 = this.gx(e2.bx);
          i.fillStyle = h2, i.arc(r2, e2.ut * t2.verticalPixelRatio, s, 0, 2 * Math.PI, false), i.fill(), e2.bx && (i.strokeStyle = h2, i.lineWidth = Math.floor(2 * t2.horizontalPixelRatio), i.beginPath(), i.moveTo((e2._t - 4.7) * t2.horizontalPixelRatio + n, (e2.ut - 7 * e2.bx) * t2.verticalPixelRatio), i.lineTo(e2._t * t2.horizontalPixelRatio + n, (e2.ut - 7 * e2.bx - 7 * e2.bx * 0.5) * t2.verticalPixelRatio), i.lineTo((e2._t + 4.7) * t2.horizontalPixelRatio + n, (e2.ut - 7 * e2.bx) * t2.verticalPixelRatio), i.stroke());
        });
      });
    }
    gx(t) {
      return 0 === t ? this.mx : t > 0 ? this.Mx : this.wx;
    }
  };
  var Fr = class {
    constructor(t, i, n) {
      this.qt = [], this.Te = t, this.ia = i, this.yn = n;
    }
    kt(t) {
      this.qt = t.map((t2) => {
        const i = this.Te.priceToCoordinate(t2.value);
        if (null === i) return null;
        return { _t: u(this.ia.timeToCoordinate(t2.time)), ut: i, bx: t2.sign };
      }).filter(g);
    }
    renderer() {
      const t = function(t2, i) {
        return /* @__PURE__ */ function(t3, i2) {
          return "Area" === i2;
        }(0, i) ? t2.lineColor : t2.color;
      }(this.Te.options(), this.Te.seriesType());
      return new Nr(this.qt, t, this.yn.negativeColor, this.yn.positiveColor);
    }
  };
  function Wr(t, i) {
    return "Line" === i || "Area" === i;
  }
  var Hr = class {
    constructor(t) {
      this.qv = void 0, this.Te = void 0, this.fS = [], this.xu = null, this.Sx = /* @__PURE__ */ new Map(), this.xx = new zr(() => this.pS()), this.yn = { ...Or, ...t };
    }
    vr(t) {
      this.yn = { ...this.yn, ...t }, this.pS();
    }
    FS(t) {
      this.xx._x();
      const i = this.xu;
      i && t.forEach((t2) => {
        this.xx.nx(t2, i.key(t2.time));
      });
    }
    XS() {
      return this.xx.ux();
    }
    pS() {
      this.DS?.();
    }
    attached(t) {
      const { chart: i, series: n, requestUpdate: s, horzScaleBehavior: e2 } = t;
      this.qv = i, this.Te = n, this.xu = e2;
      const r2 = this.Te.seriesType();
      if ("Area" !== r2 && "Line" !== r2) throw new Error("UpDownMarkersPrimitive is only supported for Area and Line series types");
      this.fS = [new Fr(this.Te, this.qv.timeScale(), this.yn)], this.DS = s, this.pS();
    }
    detached() {
      this.qv = void 0, this.Te = void 0, this.DS = void 0;
    }
    am() {
      return _(this.qv);
    }
    U_() {
      return _(this.Te);
    }
    updateAllViews() {
      this.fS.forEach((t) => t.kt(this.XS()));
    }
    paneViews() {
      return this.fS;
    }
    ht(t) {
      if (!this.Te) throw new Error("Primitive not attached to series");
      const i = this.Te.seriesType();
      this.Sx.clear();
      const n = this.xu;
      n && t.forEach((t2) => {
        Qn(t2) && Wr(0, i) && this.Sx.set(n.key(t2.time), t2.value);
      }), _(this.Te).setData(t);
    }
    kt(t, i) {
      if (!this.Te || !this.xu) throw new Error("Primitive not attached to series");
      const n = this.Te.seriesType(), s = this.xu.key(t.time);
      if (Jn(t) && this.Sx.delete(s), Qn(t) && Wr(0, n)) {
        const i2 = this.Sx.get(s);
        i2 && this.xx.nx({ time: t.time, value: t.value, sign: Ur(t.value, i2) }, s, this.yn.updateVisibilityDuration);
      }
      _(this.Te).update(t, i);
    }
    Cx() {
      this.xx._x();
    }
  };
  function Ur(t, i) {
    return t === i ? 0 : t - i > 0 ? 1 : -1;
  }
  var $r = class extends wr {
    setData(t) {
      return this.Jh.ht(t);
    }
    update(t, i) {
      return this.Jh.kt(t, i);
    }
    markers() {
      return this.Jh.XS();
    }
    setMarkers(t) {
      return this.Jh.FS(t);
    }
    clearMarkers() {
      return this.Jh.Cx();
    }
  };
  function jr(t, i = {}) {
    return new $r(t, new Hr(i));
  }
  var qr = { ...e, color: "#2196f3" };
  function Yr() {
    return "5.2.0";
  }

  // upstream/core/src/api/dummy-api.ts
  function createDummyPluginApi() {
    const dummyFn = () => {
      console.error("Line Tools Plugin: Method called on a destroyed or uninitialized instance.");
    };
    const dummyFnString = () => {
      console.error("Line Tools Plugin: Method called on a destroyed or uninitialized instance.");
      return "[]";
    };
    const dummyFnBoolean = () => {
      console.error("Line Tools Plugin: Method called on a destroyed or uninitialized instance.");
      return false;
    };
    const dummyFnNull = () => {
      console.error("Line Tools Plugin: Method called on a destroyed or uninitialized instance.");
      return null;
    };
    const dummyFnArray = () => {
      console.error("Line Tools Plugin: Method called on a destroyed or uninitialized instance.");
      return [];
    };
    return {
      registerLineTool: dummyFn,
      addLineTool: () => {
        console.error("Line Tools Plugin: Method called on a destroyed or uninitialized instance.");
        return "";
      },
      createOrUpdateLineTool: dummyFn,
      removeLineToolsById: dummyFn,
      removeLineToolsByIdRegex: dummyFn,
      removeSelectedLineTools: dummyFn,
      removeAllLineTools: dummyFn,
      getSelectedLineTools: dummyFnString,
      getLineToolByID: dummyFnString,
      getLineToolsByIdRegex: dummyFnString,
      applyLineToolOptions: dummyFnBoolean,
      exportLineTools: dummyFnString,
      importLineTools: dummyFnBoolean,
      getDataInRange: dummyFnArray,
      getBarAtTime: dummyFnNull,
      getClosestBar: dummyFnNull,
      getBarAtCoordinate: dummyFnNull,
      getEarliestBar: dummyFnNull,
      getLatestBar: dummyFnNull,
      getFullTimeRange: dummyFnNull,
      subscribeLineToolsDoubleClick: dummyFn,
      unsubscribeLineToolsDoubleClick: dummyFn,
      subscribeLineToolsAfterEdit: dummyFn,
      unsubscribeLineToolsAfterEdit: dummyFn,
      subscribeLineToolsSingleClick: dummyFn,
      unsubscribeLineToolsSingleClick: dummyFn,
      setCrossHairXY: dummyFn,
      clearCrossHair: dummyFn,
      setMagnetThreshold: dummyFn,
      setTimeFormatter: dummyFn,
      setLocked: dummyFn,
      isLocked: dummyFnBoolean,
      destroy: dummyFn
    };
  }

  // upstream/core/src/utils/helpers.ts
  function colorStringToRgba(colorString) {
    colorString = colorString.toLowerCase();
    if (colorString === "transparent") {
      return [0, 0, 0, 0];
    }
    const rgbaRe = /^rgba\(\s*(-?\d{1,10})\s*,\s*(-?\d{1,10})\s*,\s*(-?\d{1,10})\s*,\s*(-?[\d]{0,10}(?:\.\d+)?)\s*\)$/;
    let matches = rgbaRe.exec(colorString);
    if (matches) {
      return [
        parseInt(matches[1], 10),
        parseInt(matches[2], 10),
        parseInt(matches[3], 10),
        parseFloat(matches[4])
      ];
    }
    const rgbRe = /^rgb\(\s*(-?\d{1,10})\s*,\s*(-?\d{1,10})\s*,\s*(-?\d{1,10})\s*\)$/;
    matches = rgbRe.exec(colorString);
    if (matches) {
      return [
        parseInt(matches[1], 10),
        parseInt(matches[2], 10),
        parseInt(matches[3], 10),
        1
      ];
    }
    const hexRe = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i;
    matches = hexRe.exec(colorString);
    if (matches) {
      return [
        parseInt(matches[1], 16),
        parseInt(matches[2], 16),
        parseInt(matches[3], 16),
        1
      ];
    }
    const shortHexRe = /^#([0-9a-f])([0-9a-f])([0-9a-f])$/i;
    matches = shortHexRe.exec(colorString);
    if (matches) {
      return [
        parseInt(matches[1] + matches[1], 16),
        parseInt(matches[2] + matches[2], 16),
        parseInt(matches[3] + matches[3], 16),
        1
      ];
    }
    if (colorString.includes("white") || colorString === "#fff") {
      return [255, 255, 255, 1];
    }
    console.warn(`[helpers.ts]Could not parse color: ${colorString}. Defaulting to transparent.`);
    return [0, 0, 0, 0];
  }
  function rgbaToGrayscale(rgbValue) {
    const redComponentGrayscaleWeight = 0.199;
    const greenComponentGrayscaleWeight = 0.687;
    const blueComponentGrayscaleWeight = 0.114;
    return redComponentGrayscaleWeight * rgbValue[0] + greenComponentGrayscaleWeight * rgbValue[1] + blueComponentGrayscaleWeight * rgbValue[2];
  }
  function generateContrastColors(backgroundColor) {
    const rgb = colorStringToRgba(backgroundColor);
    if (rgb[3] === 0) {
      return {
        background: `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${rgb[3]})`,
        foreground: "white"
      };
    }
    return {
      background: `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`,
      foreground: rgbaToGrayscale(rgb) > 160 ? "black" : "white"
    };
  }
  function ensureNotNull(value) {
    if (value === null) {
      throw new Error("Value is null");
    }
    return value;
  }
  function ensureDefined(value) {
    if (value === void 0) {
      throw new Error("Value is undefined");
    }
    return value;
  }
  function deepCopy(object) {
    if (typeof object !== "object" || object === null) {
      return object;
    }
    if (object instanceof Date) {
      return new Date(object.getTime());
    }
    if (Array.isArray(object)) {
      return object.map((item) => deepCopy(item));
    }
    const copy = {};
    for (const key in object) {
      if (Object.prototype.hasOwnProperty.call(object, key)) {
        copy[key] = deepCopy(object[key]);
      }
    }
    return copy;
  }
  function merge(dst, ...sources) {
    for (const src of sources) {
      for (const key in src) {
        if (src[key] === void 0) {
          continue;
        }
        const srcValue = src[key];
        const dstValue = dst[key];
        if (Array.isArray(srcValue) && Array.isArray(dstValue)) {
          if (srcValue.length < dstValue.length) {
            dstValue.length = srcValue.length;
          }
          for (let i = 0; i < srcValue.length; i++) {
            const srcElement = srcValue[i];
            const dstElement = dstValue[i];
            if (typeof srcElement !== "object" || srcElement === null || dstElement === void 0) {
              dstValue[i] = srcElement;
            } else if (typeof dstElement === "object" && dstElement !== null) {
              merge(dstValue[i], srcValue[i]);
            } else {
              dstValue[i] = srcElement;
            }
          }
        } else if (typeof srcValue === "object" && srcValue !== null && typeof dstValue === "object" && dstValue !== null) {
          merge(dstValue, srcValue);
        } else {
          dst[key] = srcValue;
        }
      }
    }
    return dst;
  }
  var HASH_SOURCE = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
  function randomHash(count = 12) {
    let hash = "";
    for (let i = 0; i < count; ++i) {
      const index = Math.floor(Math.random() * HASH_SOURCE.length);
      hash += HASH_SOURCE[index];
    }
    return hash;
  }
  var Delegate = class {
    constructor() {
      /**
          * Internal list of active subscribers.
          * @private
          */
      this._listeners = [];
    }
    /**
     * Subscribes a callback function to the delegate.
        * 
        * When the event is fired, this callback will be executed with the provided arguments.
     * 
     * @param callback - The function to call when the event fires.
     * @param linkedObject - An optional object to link the subscription to. This allows removing multiple unrelated subscriptions at once via {@link unsubscribeAll}.
     * @param singleshot - If `true`, the subscription is automatically removed after the first time it is called.
     */
    subscribe(callback, linkedObject, singleshot) {
      const listener = {
        callback,
        linkedObject,
        singleshot: singleshot === true
      };
      this._listeners.push(listener);
    }
    /**
     * Unsubscribes a specific callback function from the delegate.
        * 
        * If the callback was added multiple times, this typically removes the first occurrence 
        * depending on implementation, though delegates usually enforce unique callback references per subscription context.
     * 
     * @param callback - The specific function reference to remove.
     */
    unsubscribe(callback) {
      const index = this._listeners.findIndex((listener) => callback === listener.callback);
      if (index > -1) {
        this._listeners.splice(index, 1);
      }
    }
    /**
     * Unsubscribes all callbacks that were registered with a specific `linkedObject`.
        * 
        * This is useful for cleaning up all event listeners associated with a specific UI component 
        * or tool instance when it is destroyed.
     * 
     * @param linkedObject - The object key used during subscription.
     */
    unsubscribeAll(linkedObject) {
      this._listeners = this._listeners.filter((listener) => listener.linkedObject !== linkedObject);
    }
    /**
     * Fires the event, calling all subscribed callbacks with the provided arguments.
        * 
        * This method takes a snapshot of the listeners array before iterating to ensure that 
        * if a listener unsubscribes itself during execution, the iteration remains stable.
        * 
        * @param param1 - The first event argument.
        * @param param2 - The second event argument.
        * @param param3 - The third event argument.
     */
    fire(param1, param2, param3) {
      const listenersSnapshot = [...this._listeners];
      this._listeners = this._listeners.filter((listener) => !listener.singleshot);
      listenersSnapshot.forEach((listener) => listener.callback(param1, param2, param3));
    }
    /**
     * Checks if the delegate has any active listeners.
        * 
        * This is useful for avoiding expensive calculations if no one is listening to the event.
        * 
     * @returns `true` if there is at least one active subscriber, `false` otherwise.
     */
    hasListeners() {
      return this._listeners.length > 0;
    }
    /**
     * Clears all listeners and frees up resources.
        * 
        * This should be called when the owner of the Delegate (e.g., the Plugin or a Tool) 
        * is being destroyed to prevent memory leaks.
     */
    destroy() {
      this._listeners = [];
    }
  };
  function roundPriceToStep(price, minMove) {
    if (!isFinite(price) || minMove <= 0) {
      return price;
    }
    const inv = 1 / minMove;
    const alignedPrice = Math.round(price * inv) / inv;
    const minMoveStr = minMove.toString();
    let precision = 0;
    if (minMoveStr.includes("e")) {
      const parts = minMoveStr.split("e");
      precision = Math.abs(Number(parts[1]));
    } else if (minMoveStr.includes(".")) {
      precision = minMoveStr.split(".")[1].length;
    }
    return Number(alignedPrice.toFixed(precision));
  }

  // upstream/core/src/model/tool-registry.ts
  var ToolRegistry = class {
    constructor() {
      /**
       * Private map to store the registered tool classes.
       * Key: {@link LineToolType} string (e.g., 'Rectangle')
       * Value: Constructor of a class that extends {@link BaseLineTool}
       * @private
       */
      this._toolConstructors = /* @__PURE__ */ new Map();
    }
    /**
     * Registers a new line tool class with the registry.
     *
     * This method is typically called via the public {@link LineToolsCorePlugin.registerLineTool} API
     * to make a custom tool available for creation.
     *
     * @param type - The string identifier for the tool (e.g., 'Rectangle').
     * @param toolClass - The constructor of the class that extends {@link BaseLineTool}.
     * @returns void
     */
    registerTool(type, toolClass) {
      if (this._toolConstructors.has(type)) {
        console.warn(`Line tool type "${type}" is already registered and will be overwritten.`);
      }
      this._toolConstructors.set(type, toolClass);
    }
    /**
     * Checks if a line tool of a specific type has been registered.
     *
     * @param type - The line tool type to check.
     * @returns `true` if the tool is registered, otherwise `false`.
     */
    isRegistered(type) {
      return this._toolConstructors.has(type);
    }
    /**
     * Retrieves the constructor for a specific line tool type.
     *
     * @param type - The line tool type to retrieve.
     * @returns The class constructor if found.
     * @throws Will throw an error if the tool type is not registered.
     */
    getToolClass(type) {
      const toolClass = this._toolConstructors.get(type);
      if (!toolClass) {
        throw new Error(`Line tool type "${type}" is not registered. Ensure you have imported and registered the tool.`);
      }
      return toolClass;
    }
  };

  // upstream/core/src/types.ts
  var HitTestResult = class {
    constructor(type, data) {
      this._type = type;
      this._data = data || null;
    }
    type() {
      return this._type;
    }
    data() {
      return this._data;
    }
  };

  // upstream/core/src/utils/geometry.ts
  var Point = class _Point {
    constructor(x2, y2) {
      this.x = x2;
      this.y = y2;
    }
    /**
        * Adds another point/vector to this one.
        * @param point - The point to add.
        * @returns A new Point representing the sum (`this + point`).
        */
    add(point) {
      return new _Point(this.x + point.x, this.y + point.y);
    }
    /**
     * Adds a scaled version of another point/vector to this one.
     * Useful for linear interpolations or projections.
     * 
     * @param point - The direction vector to add.
     * @param scale - The scalar factor to multiply `point` by before adding.
     * @returns A new Point representing (`this + (point * scale)`).
     */
    addScaled(point, scale) {
      return new _Point(this.x + scale * point.x, this.y + scale * point.y);
    }
    /**
     * Subtracts another point/vector from this one.
     * @param point - The point to subtract.
     * @returns A new Point representing the difference (`this - point`).
     */
    subtract(point) {
      return new _Point(this.x - point.x, this.y - point.y);
    }
    /**
     * Calculates the dot product of this vector and another.
     * Formula: `x1*x2 + y1*y2`.
     * 
     * @param point - The other vector.
     * @returns The scalar dot product.
     */
    dotProduct(point) {
      return this.x * point.x + this.y * point.y;
    }
    /**
     * Calculates the 2D cross product (determinant) magnitude of this vector and another.
     * Formula: `x1*y2 - y1*x2`.
     * 
     * @param point - The other vector.
     * @returns The scalar cross product.
     */
    crossProduct(point) {
      return this.x * point.y - this.y * point.x;
    }
    /**
     * Calculates the signed angle between this vector and another.
     * 
     * @param point - The other vector.
     * @returns The angle in radians (range -π to π).
     */
    signedAngle(point) {
      return Math.atan2(this.crossProduct(point), this.dotProduct(point));
    }
    /**
     * Calculates the unsigned angle between this vector and another.
     * 
     * @param point - The other vector.
     * @returns The angle in radians (range 0 to π).
     */
    angle(point) {
      return Math.acos(this.dotProduct(point) / (this.length() * point.length()));
    }
    /**
     * Calculates the Euclidean length (magnitude) of the vector.
     * @returns The length of the vector.
     */
    length() {
      return Math.sqrt(this.x * this.x + this.y * this.y);
    }
    /**
     * Multiplies the vector by a scalar value.
     * @param scale - The scaling factor.
     * @returns A new scaled Point.
     */
    scaled(scale) {
      return new _Point(this.x * scale, this.y * scale);
    }
    /**
      * Returns a normalized version of the vector (unit vector with length 1).
      * @returns A new Point with the same direction but length 1. Returns (0,0) if original length is 0.
      */
    normalized() {
      const len = this.length();
      if (len === 0) return new _Point(0, 0);
      return new _Point(this.x / len, this.y / len);
    }
    /**
     * Returns a perpendicular vector rotated 90 degrees counter-clockwise.
     * Maps `(x, y)` to `(-y, x)`.
     * 
     * @returns A new transposed Point.
     */
    transposed() {
      return new _Point(-this.y, this.x);
    }
    /**
     * Creates a deep copy of this Point.
     * @returns A new Point instance with identical coordinates.
     */
    clone() {
      return new _Point(this.x, this.y);
    }
  };
  var Box = class {
    constructor(a2, b2) {
      this.min = new Point(Math.min(a2.x, b2.x), Math.min(a2.y, b2.y));
      this.max = new Point(Math.max(a2.x, b2.x), Math.max(a2.y, b2.y));
    }
  };
  var HalfPlane = class {
    constructor(edge, isPositive) {
      this.edge = edge;
      this.isPositive = isPositive;
    }
  };
  function equalPoints(a2, b2) {
    return a2.x === b2.x && a2.y === b2.y;
  }
  function line(a2, b2, c2) {
    return { a: a2, b: b2, c: c2 };
  }
  function lineThroughPoints(a2, b2) {
    return line(a2.y - b2.y, b2.x - a2.x, a2.x * b2.y - b2.x * a2.y);
  }
  function lineSegment(a2, b2) {
    if (equalPoints(a2, b2)) {
      throw new Error("Points of a segment should be distinct");
    }
    return [a2, b2];
  }
  function halfPlaneThroughPoint(edge, point) {
    return new HalfPlane(edge, edge.a * point.x + edge.b * point.y + edge.c > 0);
  }
  function pointInHalfPlane(point, halfPlane) {
    const edge = halfPlane.edge;
    return edge.a * point.x + edge.b * point.y + edge.c > 0 === halfPlane.isPositive;
  }
  function clipPolygonToViewport(points, W2, H2) {
    if (points.length < 3) return null;
    let clippedPoints = points;
    const clipPlanes = [];
    clipPlanes.push(halfPlaneThroughPoint(line(1, 0, 0), new Point(1, 1)));
    clipPlanes.push(halfPlaneThroughPoint(line(1, 0, -W2), new Point(W2 - 1, 1)));
    clipPlanes.push(halfPlaneThroughPoint(line(0, 1, 0), new Point(1, 1)));
    clipPlanes.push(halfPlaneThroughPoint(line(0, 1, -H2), new Point(1, H2 - 1)));
    for (const plane of clipPlanes) {
      const nextClipped = intersectPolygonAndHalfPlane(clippedPoints, plane);
      if (nextClipped === null || nextClipped.length < 3) {
        return null;
      }
      clippedPoints = nextClipped;
    }
    return clippedPoints;
  }
  function addPoint(array, point) {
    for (let i = 0; i < array.length; i++) {
      if (equalPoints(array[i], point)) {
        return false;
      }
    }
    array.push(point);
    return true;
  }
  function intersectLineAndBox(line2, box) {
    if (line2.a === 0) {
      const l2 = -line2.c / line2.b;
      return box.min.y <= l2 && l2 <= box.max.y ? lineSegment(new Point(box.min.x, l2), new Point(box.max.x, l2)) : null;
    }
    if (line2.b === 0) {
      const h2 = -line2.c / line2.a;
      return box.min.x <= h2 && h2 <= box.max.x ? lineSegment(new Point(h2, box.min.y), new Point(h2, box.max.y)) : null;
    }
    const points = [];
    const u2 = function(value) {
      const i = -(line2.c + line2.a * value) / line2.b;
      if (box.min.y <= i && i <= box.max.y) {
        addPoint(points, new Point(value, i));
      }
    };
    const p2 = function(value) {
      const s = -(line2.c + line2.b * value) / line2.a;
      if (box.min.x <= s && s <= box.max.x) {
        addPoint(points, new Point(s, value));
      }
    };
    u2(box.min.x);
    p2(box.min.y);
    u2(box.max.x);
    p2(box.max.y);
    switch (points.length) {
      case 0:
        return null;
      case 1:
        return points[0];
      case 2:
        return equalPoints(points[0], points[1]) ? points[0] : lineSegment(points[0], points[1]);
    }
    throw new Error("We should have at most two intersection points");
  }
  function intersectRayAndBox(point0, point1, box) {
    const s = intersectLineSegments(point0, point1, box.min, new Point(box.max.x, box.min.y));
    const n = intersectLineSegments(point0, point1, new Point(box.max.x, box.min.y), box.max);
    const a2 = intersectLineSegments(point0, point1, box.max, new Point(box.min.x, box.max.y));
    const c2 = intersectLineSegments(point0, point1, new Point(box.min.x, box.max.y), box.min);
    const h2 = [];
    if (s !== null && s >= 0) {
      h2.push(s);
    }
    if (n !== null && n >= 0) {
      h2.push(n);
    }
    if (a2 !== null && a2 >= 0) {
      h2.push(a2);
    }
    if (c2 !== null && c2 >= 0) {
      h2.push(c2);
    }
    if (h2.length === 0) {
      return null;
    }
    h2.sort((e2, t) => e2 - t);
    const d2 = pointInBox(point0, box) ? h2[0] : h2[h2.length - 1];
    return point0.addScaled(point1.subtract(point0), d2);
  }
  function intersectLineSegments(point0, point1, point2, point3) {
    const z2 = function(e2, t, i, s) {
      const r2 = t.subtract(e2);
      const n = s.subtract(i);
      const o3 = r2.x * n.y - r2.y * n.x;
      if (Math.abs(o3) < 1e-6) {
        return null;
      }
      const a3 = e2.subtract(i);
      return (a3.y * n.x - a3.x * n.y) / o3;
    }(point0, point1, point2, point3);
    if (z2 === null) {
      return null;
    }
    const o2 = point1.subtract(point0).scaled(z2).add(point0);
    const a2 = distanceToSegment(point2, point3, o2);
    return Math.abs(a2.distance) < 1e-6 ? z2 : null;
  }
  function intersectLineSegmentAndBox(segment, box) {
    let x0 = segment[0].x;
    let y0 = segment[0].y;
    let x1 = segment[1].x;
    let y1 = segment[1].y;
    const minX = box.min.x;
    const minY = box.min.y;
    const maxX = box.max.x;
    const maxY = box.max.y;
    function outcode(n1, n2) {
      let z2 = 0;
      if (n1 < minX) z2 |= 1;
      else if (n1 > maxX) z2 |= 2;
      if (n2 < minY) z2 |= 4;
      else if (n2 > maxY) z2 |= 8;
      return z2;
    }
    let accept = false;
    let outcode0 = outcode(x0, y0);
    let outcode1 = outcode(x1, y1);
    while (true) {
      if (!(outcode0 | outcode1)) {
        accept = true;
        break;
      } else if (outcode0 & outcode1) {
        break;
      } else {
        const currentOutcode = outcode0 || outcode1;
        let x2 = 0;
        let y2 = 0;
        if (currentOutcode & 8) {
          x2 = x0 + (x1 - x0) * (maxY - y0) / (y1 - y0);
          y2 = maxY;
        } else if (currentOutcode & 4) {
          x2 = x0 + (x1 - x0) * (minY - y0) / (y1 - y0);
          y2 = minY;
        } else if (currentOutcode & 2) {
          y2 = y0 + (y1 - y0) * (maxX - x0) / (x1 - x0);
          x2 = maxX;
        } else if (currentOutcode & 1) {
          y2 = y0 + (y1 - y0) * (minX - x0) / (x1 - x0);
          x2 = minX;
        }
        if (currentOutcode === outcode0) {
          x0 = x2;
          y0 = y2;
          outcode0 = outcode(x0, y0);
        } else {
          x1 = x2;
          y1 = y2;
          outcode1 = outcode(x1, y1);
        }
      }
    }
    return accept ? equalPoints(new Point(x0, y0), new Point(x1, y1)) ? new Point(x0, y0) : lineSegment(new Point(x0, y0), new Point(x1, y1)) : null;
  }
  function distanceToLine(point0, point1, point2) {
    const s = point1.subtract(point0);
    const r2 = point2.subtract(point0).dotProduct(s) / s.dotProduct(s);
    return { coeff: r2, distance: point0.addScaled(s, r2).subtract(point2).length() };
  }
  function distanceToSegment(point0, point1, point2) {
    const lineDist = distanceToLine(point0, point1, point2);
    if (lineDist.coeff >= 0 && lineDist.coeff <= 1) {
      return lineDist;
    }
    const n = point0.subtract(point2).length();
    const o2 = point1.subtract(point2).length();
    return n < o2 ? { coeff: 0, distance: n } : { coeff: 1, distance: o2 };
  }
  function pointInBox(point, box) {
    return point.x >= box.min.x && point.x <= box.max.x && point.y >= box.min.y && point.y <= box.max.y;
  }
  function pointInPolygon(point, polygon) {
    const x2 = point.x;
    const y2 = point.y;
    let isInside = false;
    for (let i = 0, j2 = polygon.length - 1; i < polygon.length; j2 = i++) {
      const xi2 = polygon[i].x, yi2 = polygon[i].y;
      const xj = polygon[j2].x, yj = polygon[j2].y;
      const intersect = yi2 > y2 !== yj > y2 && x2 < (xj - xi2) * (y2 - yi2) / (yj - yi2) + xi2;
      if (intersect) isInside = !isInside;
    }
    return isInside;
  }
  function intersectLines(line0, line1) {
    const c2 = line0.a * line1.b - line1.a * line0.b;
    if (Math.abs(c2) < 1e-6) {
      return null;
    }
    const x2 = (line0.b * line1.c - line1.b * line0.c) / c2;
    const y2 = (line1.a * line0.c - line0.a * line1.c) / c2;
    return new Point(x2, y2);
  }
  function intersectPolygonAndHalfPlane(points, halfPlane) {
    const intersectionPoints = [];
    for (let i = 0; i < points.length; ++i) {
      const current = points[i];
      const next = points[(i + 1) % points.length];
      const segmentLine = lineThroughPoints(current, next);
      if (segmentLine === null) {
        continue;
      }
      const line2 = segmentLine;
      if (pointInHalfPlane(current, halfPlane)) {
        addPointToPointsSet(intersectionPoints, current);
        if (!pointInHalfPlane(next, halfPlane)) {
          const lineIntersection = intersectLines(line2, halfPlane.edge);
          if (lineIntersection !== null) {
            addPointToPointsSet(intersectionPoints, lineIntersection);
          }
        }
      } else if (pointInHalfPlane(next, halfPlane)) {
        const lineIntersection = intersectLines(line2, halfPlane.edge);
        if (lineIntersection !== null) {
          addPointToPointsSet(intersectionPoints, lineIntersection);
        }
      }
    }
    return intersectionPoints.length >= 3 ? intersectionPoints : null;
  }
  function addPointToPointsSet(points, point) {
    if (points.length > 0 && equalPoints(points[points.length - 1], point)) {
      return false;
    }
    if (points.length > 1 && equalPoints(points[0], point)) {
      return false;
    }
    points.push(point);
    return true;
  }
  function extendAndClipLineSegment(point0, point1, width, height, extendLeft, extendRight) {
    if (equalPoints(point0, point1)) {
      return null;
    }
    const topLeft = new Point(0, 0);
    const bottomRight = new Point(width, height);
    const clippingBox = new Box(topLeft, bottomRight);
    if (extendLeft) {
      if (extendRight) {
        const lineThrough = lineThroughPoints(point0, point1);
        if (lineThrough === null) {
          return null;
        }
        const intersection = intersectLineAndBox(lineThrough, clippingBox);
        return intersection;
      } else {
        const intersection = intersectRayAndBox(point1, point0, clippingBox);
        return intersection === null || equalPoints(point1, intersection) ? null : lineSegment(point1, intersection);
      }
    }
    if (extendRight) {
      const intersection = intersectRayAndBox(point0, point1, clippingBox);
      return intersection === null || equalPoints(point0, intersection) ? null : lineSegment(point0, intersection);
    } else {
      const intersection = intersectLineSegmentAndBox(lineSegment(point0, point1), clippingBox);
      return intersection;
    }
  }
  var _dateStringCache = /* @__PURE__ */ new Map();
  function convertDateStringToUTCTimestamp(dateString) {
    const cached = _dateStringCache.get(dateString);
    if (cached !== void 0) {
      return cached;
    }
    const date = new Date(dateString);
    const timestamp = Math.floor(date.getTime() / 1e3);
    _dateStringCache.set(dateString, timestamp);
    return timestamp;
  }
  function convertUTCTimestampToDateString(timestamp) {
    const date = new Date(timestamp * 1e3);
    return date.toISOString().split("T")[0];
  }
  var _seriesIntervalCache = /* @__PURE__ */ new WeakMap();
  function _getVerifiedBarInterval(series, direction, firstLogical, lastLogical) {
    const maxChecks = 10;
    const startIndex = direction === "last" ? lastLogical : firstLogical;
    const step = direction === "last" ? -1 : 1;
    const cacheRecord = _seriesIntervalCache.get(series);
    if (cacheRecord && cacheRecord.direction === direction && cacheRecord.start === startIndex) {
      return cacheRecord.interval;
    }
    let prevInterval = null;
    for (let i = 0; i < maxChecks; i++) {
      const barA = series.dataByIndex(startIndex + i * step, 0);
      const barB = series.dataByIndex(startIndex + (i + 1) * step, 0);
      if (!barA || !barB) break;
      const tA = typeof barA.time === "string" ? convertDateStringToUTCTimestamp(barA.time) : Number(barA.time);
      const tB = typeof barB.time === "string" ? convertDateStringToUTCTimestamp(barB.time) : Number(barB.time);
      const interval = Math.abs(tA - tB);
      if (prevInterval !== null && interval === prevInterval) {
        _seriesIntervalCache.set(series, { direction, start: startIndex, interval });
        return interval;
      }
      prevInterval = interval;
    }
    if (prevInterval !== null) {
      _seriesIntervalCache.set(series, { direction, start: startIndex, interval: prevInterval });
    }
    return prevInterval;
  }
  function logicalIndexToCoordinate(timeScale, index) {
    const leftLogical = Math.floor(index);
    const rightLogical = Math.ceil(index);
    if (leftLogical === rightLogical) {
      return timeScale.logicalToCoordinate(leftLogical);
    }
    const xLeft = timeScale.logicalToCoordinate(leftLogical);
    const xRight = timeScale.logicalToCoordinate(rightLogical);
    if (xLeft !== null && xRight !== null) {
      const fraction = index - leftLogical;
      return xLeft + fraction * (xRight - xLeft);
    }
    return timeScale.logicalToCoordinate(Math.round(index));
  }
  function interpolateTimeFromLogicalIndex(chart, series, logicalIndex) {
    if (!chart || !series) return null;
    const timeScale = chart.timeScale();
    const firstBar = series.dataByIndex(-Number.MAX_SAFE_INTEGER, 1);
    const lastBar = series.dataByIndex(Number.MAX_SAFE_INTEGER, -1);
    if (!firstBar || !lastBar) return null;
    const firstCoord = timeScale.timeToCoordinate(firstBar.time);
    const lastCoord = timeScale.timeToCoordinate(lastBar.time);
    if (firstCoord === null || lastCoord === null) return null;
    const firstLogical = Math.round(timeScale.coordinateToLogical(firstCoord));
    const lastLogical = Math.round(timeScale.coordinateToLogical(lastCoord));
    const firstTimeNum = typeof firstBar.time === "string" ? convertDateStringToUTCTimestamp(firstBar.time) : Number(firstBar.time);
    const lastTimeNum = typeof lastBar.time === "string" ? convertDateStringToUTCTimestamp(lastBar.time) : Number(lastBar.time);
    let interpolatedTime;
    if (logicalIndex >= firstLogical && logicalIndex <= lastLogical) {
      if (Number.isInteger(logicalIndex)) {
        const exactBar = series.dataByIndex(logicalIndex, 0);
        if (exactBar) return exactBar.time;
      }
      const leftIndex = Math.floor(logicalIndex);
      let rightIndex = Math.ceil(logicalIndex);
      if (leftIndex === rightIndex) rightIndex = leftIndex + 1;
      const leftBar = series.dataByIndex(leftIndex, 0);
      const rightBar = series.dataByIndex(rightIndex, 0);
      if (!leftBar || !rightBar) return null;
      const tLeft = typeof leftBar.time === "string" ? convertDateStringToUTCTimestamp(leftBar.time) : Number(leftBar.time);
      const tRight = typeof rightBar.time === "string" ? convertDateStringToUTCTimestamp(rightBar.time) : Number(rightBar.time);
      const fraction = logicalIndex - leftIndex;
      interpolatedTime = tLeft + fraction * (tRight - tLeft);
    } else {
      const isFuture = logicalIndex > lastLogical;
      const verifiedInterval = _getVerifiedBarInterval(series, isFuture ? "last" : "first", firstLogical, lastLogical);
      if (verifiedInterval === null || verifiedInterval === 0) return null;
      if (isFuture) {
        const logicalDelta = logicalIndex - lastLogical;
        interpolatedTime = lastTimeNum + logicalDelta * verifiedInterval;
      } else {
        const logicalDelta = firstLogical - logicalIndex;
        interpolatedTime = firstTimeNum - logicalDelta * verifiedInterval;
      }
    }
    if (typeof firstBar.time === "string") {
      return convertUTCTimestampToDateString(interpolatedTime);
    } else {
      return Math.round(interpolatedTime);
    }
  }
  function getExtendedVisiblePriceRange(tool) {
    const series = tool.getSeries();
    const paneHeight = tool.getChartDrawingHeight();
    return {
      from: series.coordinateToPrice(paneHeight),
      // Bottom Price
      to: series.coordinateToPrice(0)
      // Top Price
    };
  }
  function interpolateLogicalIndexFromTime(chart, series, timestamp) {
    if (!series || !chart) return null;
    const targetTimeNum = typeof timestamp === "string" ? convertDateStringToUTCTimestamp(timestamp) : Number(timestamp);
    const firstBar = series.dataByIndex(-Number.MAX_SAFE_INTEGER, 1);
    const lastBar = series.dataByIndex(Number.MAX_SAFE_INTEGER, -1);
    if (!firstBar || !lastBar) return null;
    const timeScale = chart.timeScale();
    const firstCoord = timeScale.timeToCoordinate(firstBar.time);
    const lastCoord = timeScale.timeToCoordinate(lastBar.time);
    if (firstCoord === null || lastCoord === null) return null;
    const firstLogical = Math.round(timeScale.coordinateToLogical(firstCoord));
    const lastLogical = Math.round(timeScale.coordinateToLogical(lastCoord));
    const firstTimeNum = typeof firstBar.time === "string" ? convertDateStringToUTCTimestamp(firstBar.time) : Number(firstBar.time);
    const lastTimeNum = typeof lastBar.time === "string" ? convertDateStringToUTCTimestamp(lastBar.time) : Number(lastBar.time);
    const coordinate = timeScale.timeToCoordinate(timestamp);
    if (coordinate !== null) {
      const logicalRaw = timeScale.coordinateToLogical(coordinate);
      if (logicalRaw !== null) {
        const logical = Math.round(logicalRaw);
        const checkBar = series.dataByIndex(logical, 0);
        if (checkBar) {
          const checkTimeNum = typeof checkBar.time === "string" ? convertDateStringToUTCTimestamp(checkBar.time) : Number(checkBar.time);
          if (checkTimeNum === targetTimeNum) {
            return logical;
          }
        }
      }
    }
    if (targetTimeNum >= firstTimeNum && targetTimeNum <= lastTimeNum) {
      let low = firstLogical;
      let high = lastLogical;
      let leftNeighborIndex = firstLogical;
      while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        const midBar = series.dataByIndex(mid, 0);
        if (!midBar) break;
        const midTimeNum = typeof midBar.time === "string" ? convertDateStringToUTCTimestamp(midBar.time) : Number(midBar.time);
        if (midTimeNum === targetTimeNum) {
          return mid;
        } else if (midTimeNum < targetTimeNum) {
          leftNeighborIndex = mid;
          low = mid + 1;
        } else {
          high = mid - 1;
        }
      }
      const rightNeighborIndex = leftNeighborIndex + 1;
      const leftBar = series.dataByIndex(leftNeighborIndex, 0);
      const rightBar = series.dataByIndex(rightNeighborIndex, 0);
      if (leftBar && rightBar) {
        const tLeft = typeof leftBar.time === "string" ? convertDateStringToUTCTimestamp(leftBar.time) : Number(leftBar.time);
        const tRight = typeof rightBar.time === "string" ? convertDateStringToUTCTimestamp(rightBar.time) : Number(rightBar.time);
        const interval = tRight - tLeft;
        if (interval > 0) {
          const fraction = (targetTimeNum - tLeft) / interval;
          return leftNeighborIndex + fraction;
        }
      }
    }
    const isFuture = targetTimeNum > lastTimeNum;
    const verifiedInterval = _getVerifiedBarInterval(series, isFuture ? "last" : "first", firstLogical, lastLogical);
    if (verifiedInterval === null || verifiedInterval === 0) return null;
    if (isFuture) {
      const timeDelta = targetTimeNum - lastTimeNum;
      const logicalDelta = timeDelta / verifiedInterval;
      return lastLogical + logicalDelta;
    } else {
      const timeDelta = firstTimeNum - targetTimeNum;
      const logicalDelta = timeDelta / verifiedInterval;
      return firstLogical - logicalDelta;
    }
  }
  function rotatePoint(point, pivot, angle) {
    if (angle === 0) {
      return point.clone();
    }
    const x2 = (point.x - pivot.x) * Math.cos(angle) - (point.y - pivot.y) * Math.sin(angle) + pivot.x;
    const y2 = (point.x - pivot.x) * Math.sin(angle) + (point.y - pivot.y) * Math.cos(angle) + pivot.y;
    return new Point(x2, y2);
  }

  // upstream/core/src/interaction/interaction-manager.ts
  var DRAG_THRESHOLD = 10;
  var CLICK_TIMEOUT = 300;
  var InteractionManager = class {
    /**
     * Initializes the Interaction Manager, setting up all internal references and subscribing
     * to necessary DOM and Lightweight Charts events.
     *
     * This class serves as the central event handler, converting low-level mouse and touch
     * events into logical interaction commands for line tools (e.g., drag, select, create).
     *
     * @param plugin - The root {@link LineToolsCorePlugin} instance for internal updates and event firing.
     * @param chart - The Lightweight Charts chart API instance.
     * @param series - The primary series API instance.
     * @param tools - The map of all registered line tools.
     * @param toolRegistry - The registry for looking up tool constructors.
     */
    constructor(plugin, chart, series, tools, toolRegistry) {
      // State Management
      this._currentToolCreating = null;
      this._selectedTool = null;
      this._hoveredTool = null;
      // Interaction State (Editing)
      this._isEditing = false;
      this._draggedTool = null;
      this._draggedPointIndex = null;
      this._originalDragPoints = null;
      this._dragStartPoint = null;
      // Cache for logical indices to ensure gap-proof translation
      this._originalDragLogicalIndices = null;
      // Store the cursor that started the interaction
      this._activeDragCursor = null;
      // Interaction State (Creation - Raw DOM Listeners)
      this._isCreationGesture = false;
      this._creationTool = null;
      this._mouseDownPoint = null;
      this._mouseDownTime = 0;
      this._isDrag = false;
      this._isShiftKeyDown = false;
      this._lastCrosshairText = "";
      this._lastCrosshairX = null;
      this._lastSnapLogical = null;
      this._lastSnapCandidates = [];
      /**
       * Lock State — when true, all mouse interactions are suppressed.
       * Tools remain visible but cannot be selected, moved, or drawn.
       * @private
       */
      this._locked = false;
      /**
       * Tracks the last known chart-relative mouse position.
       * Used to accurately determine which pane the mouse is hovering over,
       * bypassing the resetting Y-coordinates of native crosshair events.
       * @private
       */
      this._currentGlobalPoint = null;
      /**
       * Flag used to track if our supplemental crosshair time label is currently visible.
       * This is used to throttle requestUpdate() calls, ensuring we only trigger a 
       * chart repaint when the label's state actually changes.
       * @private
       */
      this._crosshairSupplementalVisible = false;
      // --- Stable Event Listener References for Cleanup ---
      this._isDestroyed = false;
      this._boundHandleMouseDown = (event) => this._handleMouseDown(event);
      this._boundHandleMouseMove = (event) => this._handleMouseMove(event);
      this._boundHandleMouseUp = (event) => this._handleMouseUp(event);
      this._boundHandleMouseLeave = (event) => this._handleMouseLeave(event);
      this._boundHandleDblClick = (params) => this._handleDblClick(params);
      this._boundHandleCrosshairMove = (params) => this._handleCrosshairMove(params);
      this._boundHandleKeyDown = (event) => this._handleKey(event);
      this._boundHandleKeyUp = (event) => this._handleKey(event);
      this._plugin = plugin;
      this._chart = chart;
      this._series = series;
      this._tools = tools;
      this._toolRegistry = toolRegistry;
      this._horzScaleBehavior = chart.horzBehaviour();
      this._subscribeToChartEvents();
    }
    // Add an optional bypass parameter to keep magnet active for unconstrained points
    screenPointToLineToolPoint(screenPoint, bypassMagnet = false) {
      const timeScale = this._chart.timeScale();
      let targetY = screenPoint.y;
      let snappedPrice = void 0;
      if (!bypassMagnet) {
        const snapResult = this._getSnappedY(screenPoint.x, screenPoint.y);
        targetY = snapResult.y;
        snappedPrice = snapResult.price;
      }
      let normalizedY = targetY - this._getActivePaneYOffset();
      const paneHeight = this._getActivePaneHeight();
      if (snappedPrice === void 0) {
        if (normalizedY < 0) {
          normalizedY = 0;
        } else if (normalizedY > paneHeight) {
          normalizedY = paneHeight;
        }
      }
      const rawPrice = this._series.coordinateToPrice(normalizedY);
      const logical = timeScale.coordinateToLogical(screenPoint.x);
      if (logical === null || rawPrice === null) {
        return null;
      }
      let finalPrice;
      if (snappedPrice !== void 0) {
        finalPrice = snappedPrice;
      } else {
        const options = this._series.options();
        const minMove = options?.priceFormat?.minMove || 0.01;
        finalPrice = roundPriceToStep(rawPrice, minMove);
      }
      let finalTime = null;
      const barAtCoordinate = this._plugin.getBarAtCoordinate(screenPoint.x);
      if (barAtCoordinate) {
        finalTime = barAtCoordinate.time;
      } else {
        finalTime = interpolateTimeFromLogicalIndex(this._chart, this._series, logical);
      }
      if (finalTime === null) {
        return null;
      }
      return {
        timestamp: this._horzScaleBehavior.key(finalTime),
        price: finalPrice
      };
    }
    /**
     * Sets the specific tool instance that is currently being drawn interactively by the user.
     *
     * This is called by the {@link LineToolsCorePlugin.addLineTool} method when initiating an
     * interactive creation gesture. This tool instance becomes the target for subsequent mouse clicks.
     *
     * @param tool - The {@link BaseLineTool} instance currently in creation mode, or `null` to clear.
     * @internal
     */
    setCurrentToolCreating(tool) {
      this._currentToolCreating = tool;
    }
    /**
     * Sets the global lock state for all drawing interactions.
     *
     * When locked, all mouse interactions (creation, selection, editing, dragging,
     * hovering) are instantly suppressed. If an interaction is currently in progress
     * when the lock is engaged, it is safely aborted to prevent "ghost" tools from
     * remaining stuck on the screen.
     *
     * @param locked - `true` to lock all interactions, `false` to unlock.
     */
    setLocked(locked) {
      this._locked = locked;
      if (locked) {
        this._resetInteractionStateFully();
      }
    }
    /**
     * Returns the current lock state of the Interaction Manager.
     * 
     * @returns `true` if interactions are locked, `false` otherwise.
     */
    isLocked() {
      return this._locked;
    }
    /**
     * Attaches a line tool primitive to the main series for rendering.
     *
     * This is an internal helper called by the {@link LineToolsCorePlugin} immediately after a tool is constructed.
     *
     * @param tool - The {@link BaseLineTool} to attach.
     * @private
     */
    attachTool(tool) {
      this._series.attachPrimitive(tool);
    }
    /**
     * Subscribes to all necessary browser DOM events (`mousedown`, `mousemove`, `mouseup`, `keydown`, `keyup`)
     * and Lightweight Charts API events (`subscribeDblClick`, `subscribeCrosshairMove`) to capture user input.
     *
     * @private
     */
    _subscribeToChartEvents() {
      const chartElement = this._chart.chartElement();
      chartElement.addEventListener("mousedown", this._boundHandleMouseDown, true);
      chartElement.addEventListener("mousemove", this._boundHandleMouseMove, true);
      chartElement.addEventListener("mouseleave", this._boundHandleMouseLeave, true);
      window.addEventListener("mouseup", this._boundHandleMouseUp);
      this._chart.subscribeDblClick(this._boundHandleDblClick);
      this._chart.subscribeCrosshairMove(this._boundHandleCrosshairMove);
      window.addEventListener("keydown", this._boundHandleKeyDown);
      window.addEventListener("keyup", this._boundHandleKeyUp);
    }
    /**
     * Releases all chart, window, and DOM listeners owned by this interaction manager.
     *
     * This method ensures that all event listeners are removed using the exact same 
     * references and capturing flags that were used during registration. It also 
     * resets active interaction states and severs internal API references to 
     * ensure the chart and series can be fully garbage collected.
     *
     * @returns void
     */
    destroy() {
      if (this._isDestroyed) {
        return;
      }
      this._isDestroyed = true;
      const chartElement = this._chart.chartElement();
      chartElement.removeEventListener("mousedown", this._boundHandleMouseDown, true);
      chartElement.removeEventListener("mousemove", this._boundHandleMouseMove, true);
      chartElement.removeEventListener("mouseleave", this._boundHandleMouseLeave, true);
      window.removeEventListener("mouseup", this._boundHandleMouseUp);
      window.removeEventListener("keydown", this._boundHandleKeyDown);
      window.removeEventListener("keyup", this._boundHandleKeyUp);
      this._chart.unsubscribeDblClick(this._boundHandleDblClick);
      this._chart.unsubscribeCrosshairMove(this._boundHandleCrosshairMove);
      this._resetInteractionStateFully();
      this._chart = null;
      this._series = null;
      this._horzScaleBehavior = null;
      this._plugin = null;
      this._tools = null;
      this._toolRegistry = null;
      this._hoveredTool = null;
      this._selectedTool = null;
      this._currentToolCreating = null;
      this._currentGlobalPoint = null;
    }
    /**
     * Handles global `keydown` and `keyup` events, specifically tracking the state of the 'Shift' key.
     *
     * The Shift key state is critical for enabling constraint-based drawing (e.g., 45-degree angle locking).
     *
     * @param event - The browser's KeyboardEvent.
     * @private
     */
    _handleKey(event) {
      if (event.key === "Shift") {
        const newState = event.type === "keydown";
        if (this._isShiftKeyDown !== newState) {
          this._isShiftKeyDown = newState;
          if (this._currentToolCreating || this._selectedTool) {
          }
        }
      }
    }
    /**
     * Detaches a line tool primitive from the chart's rendering pipeline and cleans up all internal references to it.
     *
     * This method is called by the {@link LineToolsCorePlugin} when a tool is removed.
     *
     * @param tool - The {@link BaseLineTool} to detach and clean up.
     * @internal
     */
    detachTool(tool) {
      try {
        tool.getPane().detachPrimitive(tool);
      } catch (e2) {
        console.error(`[InteractionManager] Error detaching primitive for tool ${tool.id()}:`, e2.message);
      }
      if (this._currentToolCreating === tool) {
        this._currentToolCreating = null;
      }
      if (this._selectedTool === tool) {
        this._plugin.fireSingleClickEvent(this._selectedTool, "deselected");
        this._selectedTool = null;
      }
      if (this._hoveredTool === tool) {
        this._hoveredTool = null;
      }
      if (this._draggedTool === tool || this._creationTool === tool) {
        this._isEditing = false;
        this._isCreationGesture = false;
        this._draggedTool = null;
        this._creationTool = null;
        this._draggedPointIndex = null;
        this._originalDragLogicalIndices = null;
        this._mouseDownPoint = null;
        this._mouseDownTime = 0;
        this._isDrag = false;
        this._chart.applyOptions({
          handleScroll: {
            pressedMouseMove: true
          }
        });
      }
    }
    /**
     * Calculates the "Snapped" Y-coordinate and exact price based on data in the active pane, 
     * utilizing a high-performance column cache with a "Live Candle Bypass."
     * 
     * ### Precision Fix: The "Native Truth" Pattern
     * To prevent line tools from storing weird floats (e.g., 12.3123 instead of 12.25), 
     * this engine now captures the exact numeric price directly from the series data 
     * before it is converted to pixels. This object is returned to the caller so 
     * that the "Round Trip" (Price -> Pixel -> Price) conversion—which is prone to 
     * floating point math errors—is bypassed entirely.
     * 
     * ### Efficiency & Real-Time Accuracy
     * To maintain high performance during vertical mouse wiggles, this engine caches 
     * candidate snap points for historical candles. However, it explicitly detects 
     * if the mouse is over the latest (live) candle in the series. 
     * 
     * If the candle is "Live," the cache is bypassed, and series data is fetched 
     * fresh on every pixel move. This ensures that intra-bar price updates 
     * (e.g., a wick growing in real-time) are reflected in the magnet snapping 
     * without latency.
     * 
     * ### Priority Hierarchy
     * 1. Active Tool `magnetThreshold` (if > 0)
     * 2. Global Plugin `magnetThreshold`
     * 
     * @param x - The global screen X coordinate in pixels.
     * @param y - The global screen Y coordinate in pixels.
     * @returns An object containing the snapped Y Coordinate and the exact Price value.
     * @private
     */
    _getSnappedY(x2, y2) {
      const activeTool = this._draggedTool || this._currentToolCreating;
      const toolThreshold = activeTool?.options().magnetThreshold;
      const effectiveThreshold = toolThreshold !== void 0 && toolThreshold > 0 ? toolThreshold : this._plugin.getMagnetThreshold();
      if (effectiveThreshold <= 0) return { y: y2 };
      const layout = this._plugin.getLayout();
      const targetPane = layout.panes.find((p2) => y2 >= p2.top && y2 <= p2.top + p2.height);
      if (!targetPane) return { y: y2 };
      const timeScale = this._chart.timeScale();
      const logical = timeScale.coordinateToLogical(x2);
      if (logical === null) return { y: y2 };
      const roundedLogical = Math.round(logical);
      const latestBar = this._plugin.getLatestBar();
      let isLiveCandle = false;
      if (latestBar) {
        const latestLogical = timeScale.coordinateToLogical(timeScale.timeToCoordinate(latestBar.time));
        if (latestLogical !== null && roundedLogical === Math.round(latestLogical)) {
          isLiveCandle = true;
        }
      }
      let candidateSources = [];
      if (!isLiveCandle && this._lastSnapLogical === roundedLogical) {
        candidateSources = this._lastSnapCandidates;
      } else {
        targetPane.series.forEach((s) => {
          const dataAtTime = s.dataByIndex(roundedLogical, 0);
          if (!dataAtTime) return;
          if (dataAtTime.close !== void 0) {
            const ohlc = [dataAtTime.open, dataAtTime.high, dataAtTime.low, dataAtTime.close];
            for (const val of ohlc) {
              if (val !== void 0) {
                candidateSources.push({ price: val, series: s });
              }
            }
          } else if (dataAtTime.value !== void 0) {
            candidateSources.push({ price: dataAtTime.value, series: s });
          }
        });
        if (!isLiveCandle) {
          this._lastSnapLogical = roundedLogical;
          this._lastSnapCandidates = candidateSources;
        }
      }
      const paneTop = targetPane.top;
      const candidates = [];
      candidateSources.forEach((source) => {
        const localY = source.series.priceToCoordinate(source.price);
        if (localY !== null) {
          candidates.push({ y: localY + paneTop, price: source.price });
        }
      });
      if (candidates.length === 0) return { y: y2 };
      let nearestY = y2;
      let nearestPrice = void 0;
      let minDistance = Infinity;
      for (let i = 0; i < candidates.length; i++) {
        const cand = candidates[i];
        const dist = Math.abs(y2 - cand.y);
        if (dist < minDistance) {
          minDistance = dist;
          nearestY = cand.y;
          nearestPrice = cand.price;
        }
      }
      if (minDistance <= effectiveThreshold) {
        return {
          y: nearestY,
          price: nearestPrice
        };
      }
      return { y: y2 };
    }
    /**
     * Finalizes the interactive creation of a tool once its required number of points have been placed.
     *
     * This method performs state cleanup, deselects all other tools, selects the new tool,
     * calls the tool's optional `normalize()` method, and fires the `afterEdit` event.
     *
     * @param tool - The {@link BaseLineTool} that has completed its creation.
     * @private
     */
    _finalizeToolCreation(tool) {
      tool.tryFinish();
      tool.clearGhostPoint();
      this._plugin.fireAfterEditEvent(tool, "lineToolFinished");
      this.deselectAllTools();
      this._selectedTool = tool;
      this._selectedTool.setSelected(true);
      this._plugin.fireSingleClickEvent(this._selectedTool, "selected");
      const toolWithNormalize = tool;
      if (toolWithNormalize.normalize) {
        toolWithNormalize.normalize();
        console.log(`[InteractionManager] Normalized tool after creation: ${tool.id()}`);
      }
      this._isCreationGesture = false;
      this._creationTool = null;
      this._isDrag = false;
      this._mouseDownPoint = null;
      this._mouseDownTime = 0;
      this.setCurrentToolCreating(null);
      this._chart.applyOptions({ handleScroll: { pressedMouseMove: true } });
      this._plugin.requestUpdate();
    }
    /**
     * Handles the initial `mousedown` event on the chart canvas.
     *
     * This is the crucial entry point for an interaction gesture, determining if the action is:
     * 1. The start of an interactive tool creation.
     * 2. The start of a drag/edit gesture on an existing tool (dragged anchor or body).
     * 3. An initial click that leads to selection.
     *
     * @param event - The browser's MouseEvent.
     * @private
     */
    _handleMouseDown(event) {
      if (this._locked) {
        return;
      }
      this._isShiftKeyDown = event.shiftKey;
      const point = this._eventToPoint(event);
      if (!point) {
        return;
      }
      this._isDrag = false;
      this._mouseDownPoint = point;
      this._mouseDownTime = performance.now();
      if (this._currentToolCreating) {
        this._creationTool = this._currentToolCreating;
        this._isCreationGesture = true;
        this._chart.applyOptions({ handleScroll: { pressedMouseMove: false } });
        return;
      }
      const hitResult = this._hitTest(point);
      if (hitResult && hitResult.tool) {
        if (!hitResult.tool.options().editable) {
          return;
        }
        if (!hitResult.tool.isSelected()) {
          this.deselectAllTools();
          this._selectedTool = hitResult.tool;
          this._selectedTool.setSelected(true);
          this._plugin.fireSingleClickEvent(this._selectedTool, "selected");
        }
        this._draggedTool = hitResult.tool;
        this._draggedPointIndex = hitResult.pointIndex;
        let capturedCursor = hitResult.suggestedCursor || "default" /* Default */;
        if (capturedCursor === "pointer" /* Pointer */ || capturedCursor === "default" /* Default */) {
          const toolDragCursor = hitResult.tool.options().defaultDragCursor;
          capturedCursor = toolDragCursor || "grabbing" /* Grabbing */;
        }
        this._activeDragCursor = capturedCursor;
        let allOriginalPoints = [];
        if (this._draggedTool.pointsCount === -1) {
          allOriginalPoints = deepCopy(this._draggedTool.getPermanentPointsForTranslation());
          if (this._draggedTool.anchor0TriggersTranslation() && this._draggedPointIndex === 0) {
            this._draggedPointIndex = null;
          }
        } else {
          const maxAnchorIndex = hitResult.tool.maxAnchorIndex ? hitResult.tool.maxAnchorIndex() : hitResult.tool.pointsCount - 1;
          const originalPointsArray = [];
          for (let i = 0; i <= maxAnchorIndex; i++) {
            const p2 = hitResult.tool.getPoint(i);
            originalPointsArray.push(p2 ? deepCopy(p2) : null);
          }
          allOriginalPoints = originalPointsArray.filter((p2) => p2 !== null);
        }
        this._originalDragPoints = allOriginalPoints;
        this._originalDragLogicalIndices = allOriginalPoints.map(
          (p2) => interpolateLogicalIndexFromTime(this._chart, this._series, p2.timestamp)
        );
        this._dragStartPoint = point;
        this._chart.applyOptions({ handleScroll: { pressedMouseMove: false } });
      }
    }
    /**
     * Handles the `mousemove` event, which primarily manages dragging/editing or ghost-point drawing.
     *
     * This logic handles:
     * 1. Applying drag/edit updates to a selected tool's points, including calculating **Shift-key constraints**.
     * 2. Translating the entire tool if the drag started on the body.
     * 3. Updating the "ghost" point of a tool currently in `Creation` phase.
     * 4. Applying the correct custom cursor style during the drag.
     *
     * @param event - The browser's MouseEvent.
     * @private
     */
    _handleMouseMove(event) {
      if (this._locked) {
        return;
      }
      this._isShiftKeyDown = event.shiftKey;
      const point = this._eventToPoint(event);
      if (!point) {
        return;
      }
      this._currentGlobalPoint = point;
      if (this._isCreationGesture || this._draggedTool) {
        if (this._mouseDownPoint && point.subtract(this._mouseDownPoint).length() > DRAG_THRESHOLD) {
          this._isDrag = true;
        }
      }
      if (this._isCreationGesture && this._creationTool && this._mouseDownPoint) {
        const tool = this._creationTool;
        const isDragCreationSupported = tool.supportsClickDragCreation?.() === true;
        const isShiftConstraintSupported = tool.supportsShiftClickDragConstraint?.() === true;
        if (!isDragCreationSupported && !this._isDrag) {
          return;
        }
        if (this._isDrag && isDragCreationSupported) {
          const p0LocationLogical = this.screenPointToLineToolPoint(this._mouseDownPoint, false);
          let constrainedScreenPoint = point;
          let snapAxis = "none";
          if (this._isShiftKeyDown && isShiftConstraintSupported) {
            const anchorIndexBeingDragged = 1;
            const phase = "creation" /* Creation */;
            const originalP0 = p0LocationLogical;
            if (originalP0 && tool.getShiftConstrainedPoint) {
              const allOriginalLogicalPointsForCreation = this._originalDragPoints || (originalP0 ? [originalP0] : []);
              const constraintResult = tool.getShiftConstrainedPoint(
                anchorIndexBeingDragged,
                point,
                phase,
                originalP0,
                // P0's original position is the constraint source
                allOriginalLogicalPointsForCreation
              );
              constrainedScreenPoint = constraintResult.point;
              snapAxis = constraintResult.snapAxis;
              if (snapAxis === "price") {
                constrainedScreenPoint.y = constrainedScreenPoint.y + this._getActivePaneYOffset();
              }
            }
          }
          let constrainedLogicalPoint = this.screenPointToLineToolPoint(constrainedScreenPoint, this._isShiftKeyDown);
          if (constrainedLogicalPoint && snapAxis !== "none") {
            const P0 = tool.getPoint(0) || p0LocationLogical;
            if (P0) {
              if (snapAxis === "time") {
                constrainedLogicalPoint = {
                  timestamp: P0.timestamp,
                  price: constrainedLogicalPoint.price
                };
              } else if (snapAxis === "price") {
                constrainedLogicalPoint = {
                  timestamp: constrainedLogicalPoint.timestamp,
                  price: P0.price
                  // Bypass lossy round-trip converting back from screen pixel
                };
              }
            }
          }
          if (p0LocationLogical && constrainedLogicalPoint) {
            const toolPoints = tool.points();
            if (tool.pointsCount === -1) {
              tool.addPoint(constrainedLogicalPoint);
            } else {
              if (tool.points().length === 0) {
                tool.addPoint(p0LocationLogical);
                tool.addPoint(constrainedLogicalPoint);
              } else if (tool.points().length === 2) {
                tool.setPoint(1, constrainedLogicalPoint);
              }
            }
          }
        }
        this._creationTool.updateAllViews();
        this._plugin.requestUpdate();
        return;
      }
      if (this._draggedTool && this._dragStartPoint) {
        if (this._isDrag) {
          this._isEditing = true;
          if (this._activeDragCursor) {
            this._draggedTool.setOverrideCursor(this._activeDragCursor);
          }
        }
        if (this._isEditing) {
          const tool = this._draggedTool;
          const isAnchorDrag = this._draggedPointIndex !== null;
          const phase = isAnchorDrag ? "editing" /* Editing */ : "move" /* Move */;
          if (isAnchorDrag) {
            const anchorIndex = ensureNotNull(this._draggedPointIndex);
            let constrainedScreenPoint = point;
            let snapAxis = "none";
            if (this._isShiftKeyDown) {
              const originalLogicalPoint = this._originalDragPoints[anchorIndex];
              if (originalLogicalPoint && tool.getShiftConstrainedPoint) {
                const constraintResult = tool.getShiftConstrainedPoint(
                  // <<< CHANGE 3: Capture ConstraintResult
                  anchorIndex,
                  point,
                  phase,
                  originalLogicalPoint,
                  this._originalDragPoints
                );
                constrainedScreenPoint = constraintResult.point;
                snapAxis = constraintResult.snapAxis;
                if (constraintResult.snapAxis === "price") {
                  constrainedScreenPoint.y = constrainedScreenPoint.y + this._getActivePaneYOffset();
                }
              }
            }
            let targetLogicalPoint = this.screenPointToLineToolPoint(constrainedScreenPoint);
            if (targetLogicalPoint && snapAxis !== "none") {
              const constraintSourceIndex = anchorIndex === 0 ? 1 : 0;
              const referenceLogicalPoint = this._originalDragPoints[constraintSourceIndex];
              if (referenceLogicalPoint) {
                if (snapAxis === "time") {
                  targetLogicalPoint.timestamp = referenceLogicalPoint.timestamp;
                } else if (snapAxis === "price") {
                  targetLogicalPoint.price = referenceLogicalPoint.price;
                }
              }
            }
            if (targetLogicalPoint) {
              tool.setPoint(anchorIndex, targetLogicalPoint);
            }
          } else {
            if (!this._originalDragPoints || this._originalDragPoints.length === 0) return;
            const delta = point.subtract(this._dragStartPoint);
            const tool2 = this._draggedTool;
            const initialLogicalP0 = this._originalDragPoints[0];
            const initialScreenP0 = tool2.pointToScreenPoint(initialLogicalP0);
            if (!initialScreenP0) return;
            const newScreenP0 = initialScreenP0.add(delta);
            const newLogicalP0 = tool2.screenPointToPoint(newScreenP0);
            if (!newLogicalP0) {
              console.warn(`[InteractionManager] Failed to determine new logical P0.`);
              return;
            }
            const initialP0LogicalIndex = this._originalDragLogicalIndices[0];
            const newP0LogicalIndex = this._chart.timeScale().coordinateToLogical(newScreenP0.x);
            if (initialP0LogicalIndex === null || newP0LogicalIndex === null) {
              console.warn(`[InteractionManager] Failed to determine logical indices for translation.`);
              return;
            }
            const logicalIndexDelta = newP0LogicalIndex - initialP0LogicalIndex;
            const rawPriceTranslationVector = newLogicalP0.price - initialLogicalP0.price;
            const newLogicalPoints = [];
            const seriesOptions = this._series.options();
            const minMove = seriesOptions?.priceFormat?.minMove || 0.01;
            const priceTranslationVector = roundPriceToStep(rawPriceTranslationVector, minMove);
            for (let i = 0; i < this._originalDragPoints.length; i++) {
              const originalLogicalPoint = this._originalDragPoints[i];
              const originalIndex = this._originalDragLogicalIndices[i];
              let newTimestamp = originalLogicalPoint.timestamp;
              if (originalIndex !== null) {
                const targetLogicalIndex = originalIndex + logicalIndexDelta;
                const interpolatedTime = interpolateTimeFromLogicalIndex(this._chart, this._series, targetLogicalIndex);
                if (interpolatedTime !== null) {
                  newTimestamp = this._horzScaleBehavior.key(interpolatedTime);
                }
              }
              const translatedLogicalPoint = {
                timestamp: newTimestamp,
                // --- ROUNDING INJECTION: Clean the arithmetic result ---
                price: roundPriceToStep(originalLogicalPoint.price + priceTranslationVector, minMove)
              };
              newLogicalPoints.push(translatedLogicalPoint);
            }
            tool2.setPoints(newLogicalPoints);
          }
          this._draggedTool.updateAllViews();
          this._plugin.requestUpdate();
        }
      }
    }
    /**
     * Handles the `mouseup` event, finalizing any active interaction (creation or editing).
     *
     * This method is responsible for:
     * 1. Committing the final point in a click-click creation sequence.
     * 2. Finalizing a drag-based creation (e.g., Rectangle, Brush).
     * 3. Finalizing an editing drag (resizing or translation) and resetting the editing state.
     * 4. Handling standalone clicks for selection/deselection.
     *
     * @param event - The browser's MouseEvent.
     * @private
     */
    _handleMouseUp(event) {
      if (this._locked) {
        return;
      }
      this._isShiftKeyDown = event.shiftKey;
      const point = this._eventToPoint(event);
      const chartElement = this._chart.chartElement();
      const clickedInsideChartElement = chartElement.contains(event.target);
      if (!clickedInsideChartElement && !this._isDrag && !this._isCreationGesture && !this._draggedTool) {
        this._resetCommonGestureState();
        return;
      }
      let handledInteraction = false;
      if (this._isCreationGesture && this._creationTool && this._mouseDownPoint) {
        handledInteraction = true;
        const tool = this._creationTool;
        const timeDelta = performance.now() - this._mouseDownTime;
        const distanceMoved = point ? point.subtract(this._mouseDownPoint).length() : 0;
        const finalizationMethod = tool.getFinalizationMethod();
        const endPoint = point || this._mouseDownPoint;
        let finalScreenPoint = endPoint;
        let isDiscreteClick = timeDelta < CLICK_TIMEOUT && distanceMoved <= DRAG_THRESHOLD && !this._isDrag;
        if (tool.pointsCount === 1) {
          const finalScreenPoint2 = endPoint;
          const finalLogicalPoint = this.screenPointToLineToolPoint(finalScreenPoint2);
          if (finalLogicalPoint) {
            tool.addPoint(finalLogicalPoint);
            this._finalizeToolCreation(tool);
            return;
          } else {
            this.detachTool(tool);
            this._tools.delete(tool.id());
            this.setCurrentToolCreating(null);
            this._resetCreationGestureStateOnly();
            return;
          }
        }
        if (this._creationTool && !isDiscreteClick) {
          const tool2 = this._creationTool;
          const permanentPointsCount = tool2.getPermanentPointsCount();
          const isFixedPointTool = tool2.pointsCount > 0;
          const isSubsequentPointOfFixedTool = isFixedPointTool && permanentPointsCount > 0;
          if (isSubsequentPointOfFixedTool || tool2.supportsClickDragCreation?.() === false) {
            isDiscreteClick = true;
          }
        }
        const supportsClickClick = tool.supportsClickClickCreation?.() !== false;
        const supportsClickDrag = tool.supportsClickDragCreation?.() === true;
        if (finalizationMethod === "mouseUp" /* MouseUp */) {
          if (supportsClickDrag) {
            if (tool.getPermanentPointsCount() >= 2) {
              this._finalizeToolCreation(tool);
            } else {
              this.detachTool(tool);
              this._tools.delete(tool.id());
            }
            this._resetCreationGestureStateOnly();
            return;
          }
        }
        if (isDiscreteClick) {
          if (!supportsClickClick) {
            console.warn(`[InteractionManager] Tool ${tool.toolType} does not support click-click creation.`);
            this.setCurrentToolCreating(null);
            this.deselectAllTools();
            this._plugin.requestUpdate();
            this._resetCreationGestureStateOnly();
            return;
          }
          const isShiftKeyDown = this._isShiftKeyDown;
          const isShiftConstraintSupported = tool.supportsShiftClickClickConstraint?.() === true;
          let snapAxis = "none";
          if (isShiftKeyDown && isShiftConstraintSupported) {
            const anchorIndexBeingAdded = tool.getPermanentPointsCount();
            const anchorIndexUsedForConstraint = 0;
            const originalLogicalPoint = tool.getPoint(anchorIndexUsedForConstraint);
            const allOriginalLogicalPoints = [originalLogicalPoint];
            if (originalLogicalPoint && tool.getShiftConstrainedPoint) {
              const constraintResult = tool.getShiftConstrainedPoint(
                anchorIndexBeingAdded,
                endPoint,
                // Pass the raw mouse point
                "creation" /* Creation */,
                originalLogicalPoint,
                // P0's original position
                allOriginalLogicalPoints
              );
              finalScreenPoint = constraintResult.point;
              snapAxis = constraintResult.snapAxis;
              if (snapAxis === "price") {
                finalScreenPoint.y = finalScreenPoint.y + this._getActivePaneYOffset();
              }
            }
          }
          const isConstrained = this._isShiftKeyDown && tool.getPermanentPointsCount() > 0;
          let finalLogicalPoint = this.screenPointToLineToolPoint(finalScreenPoint, isConstrained);
          const isP1Click = tool.getPermanentPointsCount() === 1;
          if (finalLogicalPoint && isP1Click && snapAxis !== "none") {
            tool.setLastPoint(null);
            const P0 = tool.getPoint(0);
            if (P0) {
              if (snapAxis === "time") {
                finalLogicalPoint = {
                  timestamp: P0.timestamp,
                  price: finalLogicalPoint.price
                  // Keep the interpolated price
                };
              } else if (snapAxis === "price") {
                finalLogicalPoint = {
                  timestamp: finalLogicalPoint.timestamp,
                  // Keep the interpolated time
                  price: P0.price
                };
              }
            }
          } else {
            if (finalLogicalPoint) {
              tool.setLastPoint(null);
            }
          }
          if (finalLogicalPoint) {
            tool.addPoint(finalLogicalPoint);
          } else {
            console.warn(`[InteractionManager] Final logical point conversion failed. Click discarded.`);
          }
          if (finalizationMethod === "pointCount" /* PointCount */ && tool.isFinished()) {
            this._finalizeToolCreation(tool);
            return;
          } else {
          }
        } else if (this._isDrag) {
          if (!supportsClickDrag) {
            console.warn(`[InteractionManager] Tool ${tool.toolType} does not support click-drag creation.`);
            this.setCurrentToolCreating(null);
            this.deselectAllTools();
            this._plugin.requestUpdate();
            this._resetCreationGestureStateOnly();
            return;
          }
          if (finalizationMethod === "pointCount" /* PointCount */ && tool.pointsCount === 2) {
            if (tool.points().length === 2) {
              this._finalizeToolCreation(tool);
              return;
            }
          }
        }
        this._resetCreationGestureStateOnly();
        return;
      }
      if (this._draggedTool && this._dragStartPoint) {
        if (this._isEditing) {
          this._plugin.fireAfterEditEvent(this._draggedTool, "lineToolEdited");
          const tool = this._draggedTool;
          if (tool.normalize) {
            tool.normalize();
          }
        } else {
          this._handleStandaloneClick(this._dragStartPoint);
        }
        this._resetEditingGestureStateOnly();
        return;
      }
      const timeDeltaFinal = performance.now() - this._mouseDownTime;
      const distanceMovedFinal = this._mouseDownPoint && point ? point.subtract(this._mouseDownPoint).length() : 0;
      const wasAShortClick = timeDeltaFinal < CLICK_TIMEOUT && distanceMovedFinal <= DRAG_THRESHOLD && point;
      if (wasAShortClick) {
        const chartElement2 = this._chart.chartElement();
        const clickedInsideChartElement2 = chartElement2.contains(event.target);
        if (clickedInsideChartElement2) {
          handledInteraction = true;
          this._handleStandaloneClick(point);
        } else {
          handledInteraction = true;
        }
      } else {
        if (this._isDrag) {
          handledInteraction = true;
          this.deselectAllTools();
          this._plugin.requestUpdate();
        }
      }
      if (!handledInteraction) {
        this._resetInteractionStateFully();
      } else {
        this._resetCommonGestureState();
      }
    }
    /**
     * Clears flags related only to a one-time mouse gesture (drag state, mouse position/time).
     *
     * This is used during multi-point creation to reset the interaction flags *without* ending the
     * overall `_currentToolCreating` process.
     *
     * @private
     */
    /*
    private _resetCreationGestureStateOnly(): void {
    	this._isDrag = false;
    	this._mouseDownPoint = null;
    	this._mouseDownTime = 0;
    	this._isCreationGesture = false;
    	// IMPORTANT: Does NOT touch _currentToolCreating or _activeTool
    }
    */
    _resetCreationGestureStateOnly() {
      this._isCreationGesture = false;
      this._resetCommonGestureState();
    }
    /**
     * Clears flags and state related to an active tool editing/dragging session.
     *
     * This includes clearing the dragged tool reference, clearing the cursor override, and
     * re-enabling the chart's built-in scroll/pan functionality.
     *
     * @private
     */
    _resetEditingGestureStateOnly() {
      if (this._draggedTool) {
        this._draggedTool.setOverrideCursor(null);
      }
      this._activeDragCursor = null;
      this._isEditing = false;
      this._draggedTool = null;
      this._draggedPointIndex = null;
      this._dragStartPoint = null;
      this._originalDragLogicalIndices = null;
      this._originalDragPoints = null;
      this._chart.applyOptions({ handleScroll: { pressedMouseMove: true } });
      this._resetCommonGestureState();
    }
    /**
     * Clears the most fundamental mouse gesture state variables: drag flag, mouse down point, and time.
     *
     * @private
     */
    _resetCommonGestureState() {
      this._isDrag = false;
      this._mouseDownPoint = null;
      this._mouseDownTime = 0;
    }
    /**
     * Performs a complete reset of all interaction state flags, including clearing the tool in creation,
     * deselecting all tools, and requesting a chart update.
     *
     * This is typically used as a fallback for unhandled interactions or external API calls (e.g., context menus).
     *
     * @private
     */
    _resetInteractionStateFully() {
      this._resetCreationGestureStateOnly();
      this._resetEditingGestureStateOnly();
      this.setCurrentToolCreating(null);
      this.deselectAllTools();
      this._plugin.requestUpdate();
    }
    /**
     * Processes a discrete click that occurred outside of an active creation or editing gesture.
     *
     * This logic handles selection: if a tool was clicked, it becomes selected; otherwise, all tools are deselected.
     *
     * @param point - The screen coordinates of the click event.
     * @private
     */
    _handleStandaloneClick(point) {
      const clickedTool = point ? this._hitTest(point)?.tool : null;
      if (clickedTool) {
        if (this._selectedTool === clickedTool) return;
        this.deselectAllTools();
        this._selectedTool = clickedTool;
        this._selectedTool.setSelected(true);
        this._plugin.fireSingleClickEvent(this._selectedTool, "selected");
      } else {
        this.deselectAllTools();
      }
    }
    /**
     * Handles the chart's double-click event broadcast.
     *
     * This method checks for two conditions:
     * 1. **Creation Finalization:** Ends the drawing process for tools that use `FinalizationMethod.DoubleClick` (e.g., Path tool).
     * 2. **Event Firing:** Triggers the public `fireDoubleClickEvent` if an existing tool was hit.
     *
     * @param params - The event parameters provided by Lightweight Charts.
     * @private
     */
    _handleDblClick(params) {
      if (this._locked) {
        return;
      }
      const point = params.point ? new Point(params.point.x, params.point.y) : null;
      if (!point) return;
      if (this._currentToolCreating) {
        const tool = this._currentToolCreating;
        if (tool.getFinalizationMethod() === "doubleClick" /* DoubleClick */) {
          if (tool.getPermanentPointsCount() > 0) {
            tool.handleDoubleClickFinalization();
            this._finalizeToolCreation(tool);
            this._resetCreationGestureStateOnly();
          } else {
            this.detachTool(tool);
            this._tools.delete(tool.id());
            this.setCurrentToolCreating(null);
          }
          return;
        }
      }
      const hitResult = this._hitTest(point);
      if (hitResult && hitResult.tool) {
        this._plugin.fireDoubleClickEvent(hitResult.tool);
      }
    }
    /**
     * Handles the chart's crosshair move event, used for hover state and ghost-point drawing.
     *
     * This method:
     * 1. Manages the visual state of the tool currently being created (the "ghosting" point), applying Shift-key constraints.
     * 2. Updates the `_hoveredTool` property and sets its hover state, allowing views to draw hover effects.
     *
     * @param params - The event parameters provided by Lightweight Charts.
     * @private
     */
    _handleCrosshairMove(params) {
      if (this._locked) {
        return;
      }
      if (this._plugin.getMagnetThreshold() > 0 && !this._isShiftKeyDown && !this._currentToolCreating) {
        if (params.point && params.time) {
          const globalY = this._currentGlobalPoint ? this._currentGlobalPoint.y : -1;
          if (this._isMouseInActivePane(globalY)) {
            const globalX = this._currentGlobalPoint ? this._currentGlobalPoint.x : params.point.x;
            this._plugin.setCrossHairXY(globalX, globalY, true, params.time);
          }
        }
      }
      if (params.point && !params.time) {
        const logical = this._chart.timeScale().coordinateToLogical(params.point.x);
        if (logical !== null) {
          const interpolatedTime = interpolateTimeFromLogicalIndex(this._chart, this._series, logical);
          if (interpolatedTime !== null) {
            const timeAsHorzScaleItem = interpolatedTime;
            const pluginFormatter = this._plugin.getTimeFormatter();
            const chartFormatter = this._chart.options().localization.timeFormatter;
            let text = "";
            if (pluginFormatter) {
              text = pluginFormatter(timeAsHorzScaleItem);
            } else if (chartFormatter) {
              text = chartFormatter(timeAsHorzScaleItem);
            } else {
              const internalItem = this._horzScaleBehavior.convertHorzItemToInternal(timeAsHorzScaleItem);
              text = this._horzScaleBehavior.formatHorzItem(internalItem);
            }
            const snappedLogical = Math.round(logical);
            const snappedX = this._chart.timeScale().logicalToCoordinate(snappedLogical);
            if (snappedX !== null) {
              if (this._lastCrosshairX !== snappedX || this._lastCrosshairText !== text || !this._crosshairSupplementalVisible) {
                this._lastCrosshairX = snappedX;
                this._lastCrosshairText = text;
                this._plugin.updateCrosshairTimeLabel(text, snappedX, true);
                this._crosshairSupplementalVisible = true;
                this._plugin.requestUpdate();
              }
            }
          } else {
            if (this._crosshairSupplementalVisible) {
              this._lastCrosshairX = null;
              this._lastCrosshairText = "";
              this._plugin.updateCrosshairTimeLabel("", 0, false);
              this._crosshairSupplementalVisible = false;
              this._plugin.requestUpdate();
            }
          }
        }
      } else {
        if (this._crosshairSupplementalVisible) {
          this._lastCrosshairX = null;
          this._lastCrosshairText = "";
          this._plugin.updateCrosshairTimeLabel("", 0, false);
          this._crosshairSupplementalVisible = false;
          this._plugin.requestUpdate();
        }
      }
      const toolBeingCreated = this._currentToolCreating;
      if (toolBeingCreated) {
        const rawScreenPoint = this._currentGlobalPoint ? this._currentGlobalPoint.clone() : null;
        if (rawScreenPoint && toolBeingCreated.pointsCount === 1) {
          const logicalPoint = this.screenPointToLineToolPoint(rawScreenPoint);
          if (logicalPoint) {
            if (params.time && this._isMouseInActivePane(rawScreenPoint.y)) {
              this._plugin.setCrossHairXY(rawScreenPoint.x, rawScreenPoint.y, true, params.time);
            }
            toolBeingCreated.setLastPoint(logicalPoint);
            this._plugin.requestUpdate();
          }
          return;
        }
        const isShiftKeyDown = this._isShiftKeyDown;
        let finalScreenPoint = rawScreenPoint;
        let snapAxis = "none";
        const supportsClickClick = toolBeingCreated.supportsClickClickCreation?.() !== false;
        if (!supportsClickClick) {
          toolBeingCreated.setLastPoint(null);
          this._plugin.requestUpdate();
          return;
        }
        if (toolBeingCreated.points().length > 0 && rawScreenPoint && isShiftKeyDown && toolBeingCreated.supportsShiftClickClickConstraint?.() === true) {
          const anchorIndexBeingDragged = 1;
          const phase = "creation" /* Creation */;
          const anchorIndexUsedForConstraint = 0;
          const originalLogicalPoint = toolBeingCreated.getPoint(anchorIndexUsedForConstraint);
          const allOriginalLogicalPoints = [originalLogicalPoint];
          if (toolBeingCreated.getShiftConstrainedPoint && originalLogicalPoint) {
            const constraintResult = toolBeingCreated.getShiftConstrainedPoint(
              // <<< CHANGE: Capture ConstraintResult
              anchorIndexBeingDragged,
              rawScreenPoint,
              phase,
              originalLogicalPoint,
              allOriginalLogicalPoints
            );
            finalScreenPoint = constraintResult.point;
            snapAxis = constraintResult.snapAxis;
            if (constraintResult.snapAxis === "price") {
              finalScreenPoint.y = finalScreenPoint.y + this._getActivePaneYOffset();
            }
          }
        }
        if (finalScreenPoint) {
          const logicalPoint = this.screenPointToLineToolPoint(finalScreenPoint, isShiftKeyDown);
          if (logicalPoint) {
            if (toolBeingCreated.points().length > 0 && snapAxis !== "none") {
              const P0 = toolBeingCreated.getPoint(0);
              if (P0) {
                if (snapAxis === "time") {
                  logicalPoint.timestamp = P0.timestamp;
                } else if (snapAxis === "price") {
                  logicalPoint.price = P0.price;
                }
              }
            }
            if (params.time && rawScreenPoint && this._isMouseInActivePane(rawScreenPoint.y)) {
              this._plugin.setCrossHairXY(rawScreenPoint.x, rawScreenPoint.y, true, params.time);
            }
            if (toolBeingCreated.points().length > 0) {
              toolBeingCreated.setLastPoint(logicalPoint);
            }
          } else {
            toolBeingCreated.setLastPoint(null);
          }
        } else {
          toolBeingCreated.setLastPoint(null);
        }
        this._plugin.requestUpdate();
        return;
      }
      const point = this._currentGlobalPoint ? this._currentGlobalPoint.clone() : null;
      const hitResult = point ? this._hitTest(point) : null;
      const hoveredTool = hitResult ? hitResult.tool : null;
      if (this._hoveredTool && this._hoveredTool !== hoveredTool) {
        this._hoveredTool.setHovered(false);
      }
      this._hoveredTool = hoveredTool;
      if (hoveredTool) {
        hoveredTool.setHovered(true);
      }
    }
    /**
     * Performs a hit test on all visible line tools, iterating them in reverse Z-order (top-most first).
     *
     * @param point - The screen coordinates to test against all tools.
     * @returns An object containing the hit tool, the hit point index, and the suggested cursor type, or `null` if no tool was hit.
     * @private
     */
    _hitTest(point) {
      const tools = Array.from(this._tools.values()).reverse();
      for (const tool of tools) {
        if (!tool.options().visible) {
          continue;
        }
        const toolPaneOffset = this._getPaneYOffsetForTool(tool);
        const normalizedY = point.y - toolPaneOffset;
        const hitResult = tool._internalHitTest(point.x, normalizedY);
        if (hitResult) {
          return {
            tool,
            // The data() method gives us the payload, which is { pointIndex, cursorType }
            pointIndex: hitResult.data()?.pointIndex ?? null,
            // [NEW] Pass the cursor through
            suggestedCursor: hitResult.data()?.suggestedCursor ?? null
          };
        }
      }
      return null;
    }
    /**
     * Clears the selection state of the currently selected tool, if one exists.
     *
     * This is a public utility often called by the {@link LineToolsCorePlugin} or by the `InteractionManager`'s internal logic.
     *
     * @returns void
     */
    deselectAllTools() {
      if (this._selectedTool) {
        const toolToDeselect = this._selectedTool;
        this._selectedTool.setSelected(false);
        this._selectedTool = null;
        this._plugin.fireSingleClickEvent(toolToDeselect, "deselected");
        this._plugin.requestUpdate();
      }
    }
    /**
     * Converts a raw browser `MouseEvent` (which uses screen coordinates) into a chart-relative
     * {@link Point} object (CSS pixels relative to the chart canvas).
     *
     * @param event - The browser's MouseEvent.
     * @returns A chart-relative {@link Point} object, or `null` if the chart element bounding box cannot be retrieved.
     * @private
     */
    _eventToPoint(event) {
      const rect = this._chart.chartElement().getBoundingClientRect();
      return new Point(event.clientX - rect.left, event.clientY - rect.top);
    }
    /**
     * Handles the 'mouseleave' event on the chart container.
     * 
     * This is critical for crosshair synchronization. It ensures that when the mouse 
     * moves to another chart, this instance's "last known position" is cleared, 
     * preventing the passive magnet engine from using stale coordinates.
     * 
     * @param event - The browser's MouseEvent.
     * @private
     */
    _handleMouseLeave(event) {
      this._isShiftKeyDown = event.shiftKey;
      this._currentGlobalPoint = null;
      if (!this._currentToolCreating) {
        this._plugin.clearCrossHair();
      }
    }
    /**
     * Determines the vertical offset of the current series' pane.
     * 
     * @private
     * @returns The vertical offset in pixels.
     */
    _getActivePaneYOffset() {
      const layout = this._plugin.getLayout();
      const myPane = layout.panes.find((p2) => p2.series.indexOf(this._series) !== -1);
      return myPane ? myPane.top : 0;
    }
    /**
     * Determines the height of the current series' pane.
     * 
     * @private
     * @returns The pane height in pixels.
     */
    _getActivePaneHeight() {
      const layout = this._plugin.getLayout();
      const myPane = layout.panes.find((p2) => p2.series.indexOf(this._series) !== -1);
      return myPane ? myPane.height : 1e4;
    }
    /**
     * Validates if a global Y-coordinate is within the drawing bounds of the active pane.
     * 
     * @private
     * @param y - The global Y coordinate relative to the chart container.
     * @returns True if the mouse is in the active pane.
     */
    _isMouseInActivePane(y2) {
      const layout = this._plugin.getLayout();
      const myPane = layout.panes.find((p2) => p2.series.indexOf(this._series) !== -1);
      if (!myPane) return true;
      return y2 >= myPane.top && y2 <= myPane.top + myPane.height;
    }
    /**
     * Determines the vertical offset for a specific tool's pane.
     * 
     * @private
     * @param tool - The specific tool instance being evaluated.
     * @returns The vertical offset in pixels.
     */
    _getPaneYOffsetForTool(tool) {
      const layout = this._plugin.getLayout();
      const toolPane = layout.panes.find((p2) => p2.series.indexOf(tool.getSeries()) !== -1);
      return toolPane ? toolPane.top : 0;
    }
  };

  // upstream/core/src/model/price-axis-label-stacking-manager.ts
  var LABEL_MARGIN_PX = 2;
  var PriceAxisLabelStackingManager = class {
    /**
     * Initializes the stacking manager and sets up the default renderer options based on chart and series settings.
     *
     * @param chart - The Lightweight Charts chart API instance.
     * @param series - The primary series API instance.
     */
    constructor(chart, series) {
      this._labels = /* @__PURE__ */ new Map();
      this._priceAxisRendererOptions = null;
      this._currentPriceScale = null;
      this._chart = chart;
      this._series = series;
      console.log("[PriceAxisLabelStackingManager] Initializing...");
      const chartOptions = this._chart.options();
      const layoutOptions = chartOptions.layout;
      const priceScaleOptions = this._series.priceScale().options();
      this._priceAxisRendererOptions = {
        font: `${layoutOptions.fontSize || 12}px ${layoutOptions.fontFamily || "sans-serif"}`,
        fontFamily: layoutOptions.fontFamily || "sans-serif",
        color: layoutOptions.textColor || "#FFFFFF",
        fontSize: layoutOptions.fontSize || 12,
        baselineOffset: 0,
        borderSize: priceScaleOptions.borderVisible ? 1 : 0,
        paddingBottom: 2,
        paddingInner: 2,
        paddingOuter: 2,
        paddingTop: 2,
        tickLength: priceScaleOptions.ticksVisible ? 4 : 0
      };
      console.log("[PriceAxisLabelStackingManager] Initial PriceAxisViewRendererOptions set from chart/series defaults.");
    }
    /**
     * Converts a Y-coordinate (pixel) to a price value using the current price scale.
     *
     * @param coordinate - The Y-coordinate in pixels.
     * @returns The corresponding price value, or `null` if the price scale is not available.
     * @private
     */
    _coordinateToPrice(coordinate) {
      if (this._currentPriceScale) {
        return this._series.coordinateToPrice(coordinate);
      }
      return null;
    }
    /**
     * Registers a new label or updates an existing one for collision detection.
     *
     * Each label provides its desired coordinate, height, and a callback function for the manager
     * to apply the final, collision-free coordinate.
     *
     * @param labelData - The {@link LabelDataForStacking} object containing the label's required information.
     * @returns void
     */
    registerLabel(labelData) {
      const isNew = !this._labels.has(labelData.id);
      this._labels.set(labelData.id, labelData);
    }
    /**
     * Removes a label from the tracking system.
     *
     * This is called when a tool is destroyed or when a label becomes structurally invalid/invisible.
     * It also clears any fixed coordinate that was previously applied to the label.
     *
     * @param id - The unique identifier of the label to unregister (e.g., `toolId + '-p' + pointIndex`).
     * @returns void
     */
    unregisterLabel(id) {
      const label = this._labels.get(id);
      if (label) {
        label.setFixedCoordinate(void 0);
        this._labels.delete(id);
      }
    }
    /**
     * Updates the rendering options that define the size and padding of price axis labels.
     *
     * This information is critical for accurate height calculation during the collision detection process.
     *
     * @param options - The new {@link PriceAxisViewRendererOptions} object.
     * @returns void
     */
    setPriceAxisRendererOptions(options) {
      this._priceAxisRendererOptions = options;
    }
    /**
     * Executes the core stacking algorithm.
     *
     * 1. Collects all currently active and valid labels.
     * 2. Sorts them by their original Y-coordinate (top-to-bottom).
     * 3. Iterates through the sorted list, calculating and applying a new `fixedCoordinate`
     *    to any label that collides with a previously processed label.
     *
     * This method must be called synchronously whenever a tool's position changes to ensure
     * the labels are correctly positioned before the chart redraws.
     *
     * @returns void
     */
    updateStacking() {
      if (!this._priceAxisRendererOptions) {
        console.warn("[PALSManager] Cannot update stacking: PriceAxisViewRendererOptions not set. Skipping stacking adjustment.");
        this._labels.forEach((label) => label.setFixedCoordinate(void 0));
        return;
      }
      const priceScale = this._series.priceScale();
      if (!priceScale) {
        console.warn("[PALSManager] No price scale available. Skipping stacking adjustment.");
        this._labels.forEach((label) => label.setFixedCoordinate(void 0));
        return;
      }
      this._currentPriceScale = priceScale;
      const activeLabels = [];
      this._labels.forEach((label) => {
        if (label.isVisible() && isFinite(label.originalCoordinate) && label.height > 0) {
          activeLabels.push(label);
        } else {
          label.setFixedCoordinate(void 0);
        }
      });
      if (activeLabels.length < 2) {
        activeLabels.forEach((label) => label.setFixedCoordinate(void 0));
        return;
      }
      activeLabels.sort((a2, b2) => a2.originalCoordinate - b2.originalCoordinate);
      let lastOccupiedBottomCoord = void 0;
      for (let i = 0; i < activeLabels.length; i++) {
        const currentLabel = activeLabels[i];
        let newFixedCoord = currentLabel.originalCoordinate;
        const currentLabelHalfHeight = currentLabel.height / 2;
        const currentLabelTop = currentLabel.originalCoordinate - currentLabelHalfHeight;
        if (lastOccupiedBottomCoord !== void 0) {
          const collisionThreshold = lastOccupiedBottomCoord + LABEL_MARGIN_PX;
          if (currentLabelTop < collisionThreshold) {
            const newTop = collisionThreshold;
            newFixedCoord = newTop + currentLabelHalfHeight;
          } else {
          }
        }
        if (newFixedCoord !== currentLabel.originalCoordinate) {
          currentLabel.setFixedCoordinate(newFixedCoord);
        } else {
          currentLabel.setFixedCoordinate(void 0);
        }
        const finalCenterY = newFixedCoord !== currentLabel.originalCoordinate ? newFixedCoord : currentLabel.originalCoordinate;
        lastOccupiedBottomCoord = finalCenterY + currentLabelHalfHeight;
      }
    }
  };

  // upstream/core/src/utils/text-width-cache.ts
  var defaultReplacementRe = /[2-9]/g;
  var TextWidthCache = class {
    // Maps cacheString to metrics and usage tick
    /**
        * Initializes the cache with a specific capacity.
        * 
        * @param size - The maximum number of text metrics to store before evicting the oldest entries. Default is 50.
        */
    constructor(size2 = 50) {
      this._actualSize = 0;
      this._usageTick = 1;
      this._oldestTick = 1;
      this._tick2Labels = {};
      // Maps usage tick to cacheString
      this._cache = /* @__PURE__ */ new Map();
      this._maxSize = size2;
    }
    /**
        * Clears all cached entries and resets the usage tracking.
        * 
        * This should be called when font settings change (e.g., font size or family updates),
        * as previous measurements would be invalid.
        */
    reset() {
      this._actualSize = 0;
      this._cache.clear();
      this._usageTick = 1;
      this._oldestTick = 1;
      this._tick2Labels = {};
    }
    /**
        * Measures the width of the provided text, using the cache if available.
        * 
        * If the text (after optimization replacement) is in the cache, the stored width is returned.
        * Otherwise, the text is measured using the provided context, stored in the cache, and returned.
        * 
        * @param ctx - The canvas context to use for measurement if the cache misses.
        * @param text - The text string to measure.
        * @param optimizationReplacementRe - Optional regex to normalize the text (e.g., replacing digits with '0') to increase cache hits.
        * @returns The width of the text in pixels.
        */
    measureText(ctx, text, optimizationReplacementRe2) {
      return this._getMetrics(ctx, text, optimizationReplacementRe2).width;
    }
    /**
        * Calculates the vertical offset required to center text accurately.
        * 
        * Canvas `textBaseline = 'middle'` often results in slight visual misalignment depending on the font.
        * This method uses `actualBoundingBoxAscent` and `actualBoundingBoxDescent` (if supported) 
        * to calculate a pixel-perfect vertical correction.
        * 
        * @param ctx - The canvas context.
        * @param text - The text string to measure.
        * @param optimizationReplacementRe - Optional optimization regex.
        * @returns The y-axis offset in pixels.
        */
    yMidCorrection(ctx, text, optimizationReplacementRe2) {
      const metrics = this._getMetrics(ctx, text, optimizationReplacementRe2);
      return ((metrics.actualBoundingBoxAscent || 0) - (metrics.actualBoundingBoxDescent || 0)) / 2;
    }
    /**
        * Internal method to retrieve or compute `TextMetrics` for a string.
        * 
        * Handles the core LRU logic:
        * 1. Applies the optimization regex to the input text key.
        * 2. Checks the cache. If found, updates the usage tick and returns.
        * 3. If missing, evicts the oldest entry if the cache is full.
        * 4. Measures the text and stores the result.
        * 
        * @param ctx - The canvas context.
        * @param text - The text to measure.
        * @param optimizationReplacementRe - Regex for digit normalization.
        * @returns The standard `TextMetrics` object.
        * @private
        */
    _getMetrics(ctx, text, optimizationReplacementRe2) {
      const re2 = optimizationReplacementRe2 || defaultReplacementRe;
      const cacheString = String(text).replace(re2, "0");
      if (this._cache.has(cacheString)) {
        const cacheEntry = ensureDefined(this._cache.get(cacheString));
        cacheEntry.tick = this._usageTick++;
        return cacheEntry.metrics;
      }
      if (this._actualSize === this._maxSize) {
        const oldestValueString = this._tick2Labels[this._oldestTick];
        delete this._tick2Labels[this._oldestTick];
        this._cache.delete(oldestValueString);
        this._oldestTick++;
        this._actualSize--;
      }
      ctx.save();
      ctx.textBaseline = "middle";
      const metrics = ctx.measureText(cacheString);
      ctx.restore();
      if (metrics.width === 0 && !!text.length) {
        return metrics;
      }
      this._cache.set(cacheString, { metrics, tick: this._usageTick });
      this._tick2Labels[this._usageTick] = cacheString;
      this._actualSize++;
      this._usageTick++;
      return metrics;
    }
  };

  // upstream/core/src/rendering/time-axis-view-renderer.ts
  var optimizationReplacementRe = /[1-9]/g;
  var TimeAxisViewRenderer = class {
    // NEW: Fallback cache
    /**
     * Initializes the renderer. Data is set later via `setData`.
     */
    constructor() {
      this._data = null;
      this._fallbackTextWidthCache = null;
    }
    /**
     * Updates the data payload required to draw the time axis label.
     *
     * @param data - The {@link TimeAxisViewRendererData} containing the text, coordinate, and style.
     * @returns void
     */
    setData(data) {
      this._data = data;
    }
    /**
     * Draws the time axis label onto the chart's time scale area.
     *
     * This method calculates the label's required width, adjusts its final X-coordinate to ensure
     * it stays within the visible time scale bounds, and then draws the background, tick mark, and text.
     *
     * @param target - The {@link CanvasRenderingTarget2D} provided by Lightweight Charts.
     * @param rendererOptions - The {@link TimeAxisViewRendererOptions} for styling and dimensions.
     * @returns void
     */
    draw(target, rendererOptions) {
      if (this._data === null || this._data.visible === false || this._data.text.length === 0) {
        return;
      }
      target.useMediaCoordinateSpace(({ context: ctx, mediaSize }) => {
        const pixelRatio = 1;
        ctx.font = rendererOptions.font;
        const textWidthCacheToUse = rendererOptions.widthCache || this._ensureFallbackTextWidthCache();
        const textWidth = Math.round(textWidthCacheToUse.measureText(ctx, this._data.text, optimizationReplacementRe));
        if (textWidth <= 0) {
          return;
        }
        const horzMargin = rendererOptions.paddingHorizontal;
        const labelWidth = textWidth + 2 * horzMargin;
        const labelWidthHalf = labelWidth / 2;
        const timeScaleWidth = this._data.width;
        let coordinate = this._data.coordinate;
        let x1 = Math.floor(coordinate - labelWidthHalf) + 0.5;
        const x2 = x1 + labelWidth;
        const y1 = 0;
        const y2 = y1 + rendererOptions.borderSize + rendererOptions.paddingTop + rendererOptions.fontSize + rendererOptions.paddingBottom;
        ctx.fillStyle = this._data.background;
        ctx.fillRect(Math.round(x1), Math.round(y1), Math.round(x2 - x1), Math.round(y2 - y1));
        if (this._data.tickVisible !== false) {
          const tickX = Math.round(this._data.coordinate);
          const tickTop = Math.round(y1);
          const tickBottom = Math.round(y2 + rendererOptions.tickLength);
          ctx.fillStyle = this._data.color;
          const tickWidth = 1;
          const tickOffset = 0.5;
          ctx.fillRect(tickX - tickOffset, tickTop, tickWidth, tickBottom - tickTop);
        }
        const yText = y2 - rendererOptions.baselineOffset - rendererOptions.paddingBottom;
        ctx.textAlign = "left";
        ctx.fillStyle = this._data.color;
        ctx.fillText(this._data.text, x1 + horzMargin, yText);
      });
    }
    /**
     * Calculates the total pixel height required to draw the label.
     *
     * This height includes font size, vertical padding, and border size.
     *
     * @param rendererOptions - The {@link TimeAxisViewRendererOptions} for dimensions.
     * @returns The calculated height in pixels.
     */
    height(rendererOptions) {
      return rendererOptions.borderSize + rendererOptions.paddingTop + rendererOptions.fontSize + rendererOptions.paddingBottom;
    }
    /**
     * Ensures a fallback {@link TextWidthCache} instance exists if one is not provided in `rendererOptions`.
     *
     * @returns The active {@link ITextWidthCache} instance.
     * @private
     */
    _ensureFallbackTextWidthCache() {
      if (this._fallbackTextWidthCache === null) {
        this._fallbackTextWidthCache = new TextWidthCache();
      }
      return this._fallbackTextWidthCache;
    }
  };

  // upstream/core/src/views/crosshair-time-axis-label-view.ts
  var CrosshairTimeAxisLabelView = class {
    /**
     * Initializes the crosshair time axis label view.
     * 
     * @param chart - The chart API instance for accessing options and formatting.
     */
    constructor(chart) {
      // Internal state storage for the renderer
      this._rendererData = {
        visible: false,
        background: "#4c525e",
        color: "white",
        text: "",
        width: 0,
        coordinate: 0,
        // Disable the vertical tick mark for the supplemental crosshair 
        // label to ensure it matches the native chart's clean aesthetic.
        tickVisible: false
      };
      this._invalidated = true;
      this._chart = chart;
      this._timeScale = chart.timeScale();
      this._renderer = new TimeAxisViewRenderer();
    }
    /**
     * Updates the visual state of the supplemental label.
     * 
     * @param text - The formatted date/time string to display.
     * @param coordinate - The pixel X-coordinate where the label should be centered.
     * @param visible - Whether the supplemental label should be drawn.
     */
    updateState(text, coordinate, visible) {
      const data = this._rendererData;
      if (data.visible === visible && data.text === text && data.coordinate === coordinate) {
        return;
      }
      data.visible = visible;
      data.text = text;
      data.coordinate = coordinate;
      if (visible) {
        const chartOptions = this._chart.options();
        const backgroundColor = chartOptions.crosshair.vertLine.labelBackgroundColor;
        const colors = generateContrastColors(backgroundColor);
        data.background = colors.background;
        data.color = colors.foreground;
        data.width = this._timeScale.width();
      }
      this._invalidated = true;
    }
    /**
    * Defines the Z-Order for this specific view.
    * By returning 'top', we ensure the supplemental crosshair label sits 
    * above line tools and series data, matching the native crosshair behavior.
    */
    zOrder() {
      return "top";
    }
    /**
     * Implementation of ITimeAxisView. Returns the renderer.
     */
    getRenderer() {
      this._renderer.setData(this._rendererData);
      return this._renderer;
    }
    /**
     * Implementation of ITimeAxisView. Notifies the view that data is dirty.
     */
    update() {
      this._invalidated = true;
    }
    // #region ISeriesPrimitiveAxisView Requirements
    /**
     * Returns the current text content of the label.
     */
    text() {
      return this._rendererData.text;
    }
    /**
     * Returns the X-coordinate of the label.
     */
    coordinate() {
      return this._rendererData.coordinate;
    }
    /**
     * Returns the calculated text color.
     */
    textColor() {
      return this._rendererData.color;
    }
    /**
     * Returns the background color of the label tag.
     */
    backColor() {
      return this._rendererData.background;
    }
    /**
     * Returns whether the supplemental label is currently visible.
     */
    visible() {
      return this._rendererData.visible;
    }
    // #endregion
  };

  // upstream/core/src/core-plugin.ts
  var LineToolsCorePlugin = class {
    // Flag to block logic after destruction
    constructor(chart, series, horzScaleBehavior) {
      this._tools = /* @__PURE__ */ new Map();
      this._layoutSnapshot = null;
      /**
       * Optional user-provided function for formatting time axis labels.
       * @private
       */
      this._customTimeFormatter = null;
      /**
       * The pixel tolerance for the magnetic snapping engine (0 = disabled).
       * This value acts as the global default for all line tools.
       * @private
       */
      this._magnetThreshold = 0;
      // Delegates for broadcasting V3.8-compatible events
      this._doubleClickDelegate = new Delegate();
      this._afterEditDelegate = new Delegate();
      this._selectSingleClickDelegate = new Delegate();
      // Throttled Stacking Update
      this._stackingUpdateScheduled = false;
      this._isDestroyed = false;
      this._chart = chart;
      this._series = series;
      this._horzScaleBehavior = horzScaleBehavior;
      this._toolRegistry = new ToolRegistry();
      this._interactionManager = new InteractionManager(this, this._chart, this._series, this._tools, this._toolRegistry);
      this._priceAxisLabelStackingManager = new PriceAxisLabelStackingManager(this._chart, this._series);
      this._crosshairTimeView = new CrosshairTimeAxisLabelView(this._chart);
      this._series.attachPrimitive(this);
      console.log("Line Tools Core Plugin initialized.");
    }
    /**
     * Retrieves a unified layout snapshot of the entire chart.
     * 
     * ### Performance
     * If the snapshot is less than 16ms old (approx. 1 frame), it returns the 
     * cached version. Otherwise, it performs a single, holistic measurement 
     * of all panes and dimensions.
     * 
     * @returns The current {@link ChartLayoutSnapshot}.
     */
    getLayout() {
      const now = performance.now();
      if (this._layoutSnapshot && now - this._layoutSnapshot.timestamp < 100) {
        return this._layoutSnapshot;
      }
      const chartElement = this._chart.chartElement();
      const chartRect = chartElement.getBoundingClientRect();
      const drawingWidth = this._chart.paneSize().width;
      const snapshot = {
        timestamp: now,
        width: drawingWidth,
        panes: []
      };
      try {
        const panes = this._chart.panes?.();
        if (panes) {
          panes.forEach((pane) => {
            const paneEl = pane.getHTMLElement?.();
            if (paneEl) {
              const rect = paneEl.getBoundingClientRect();
              snapshot.panes.push({
                paneApi: pane,
                top: rect.top - chartRect.top,
                height: paneEl.clientHeight,
                series: pane.getSeries?.() || []
              });
            }
          });
        }
      } catch (e2) {
      }
      this._layoutSnapshot = snapshot;
      return snapshot;
    }
    /**
     * Requests a redraw of the chart.
     *
     * This method is the primary mechanism for internal components (like the {@link InteractionManager} or individual tools)
     * to trigger a render cycle after state changes (e.g., hovering, selecting, or modifying a tool).
     * It effectively calls `chart.applyOptions({})` to signal that the primitives need repainting.
     *
     * @internal
     * @returns void
     */
    requestUpdate() {
      this._chart.applyOptions({});
    }
    /**
     * Registers a custom line tool class with the plugin.
     *
     * Before a specific tool type (e.g., 'Rectangle', 'FibRetracement') can be created via
     * {@link addLineTool} or {@link importLineTools}, its class constructor must be registered here.
     * This maps a string identifier to the actual class implementation.
     *
     * @param type - The unique string identifier for the tool type (e.g., 'Rectangle').
     * @param toolClass - The class constructor for the tool, which must extend {@link BaseLineTool}.
     * @returns void
     *
     * @example
     * import { LineToolRectangle } from './my-tools/rectangle';
     * plugin.registerLineTool('Rectangle', LineToolRectangle);
     */
    registerLineTool(type, toolClass) {
      this._toolRegistry.registerTool(type, toolClass);
      console.log(`Registered line tool: ${type}`);
    }
    // #region ILineToolsApi Implementation
    /**
     * Adds a new line tool to the chart.
     *
     * If `points` is provided, the tool is drawn immediately at those coordinates.
     * If `points` is an empty array, `null`, or undefined, the plugin enters
     * **interactive creation mode**, allowing the user to click on the chart to draw the tool.
     *
     * @param type - The type of line tool to create (e.g., 'TrendLine', 'Rectangle').
     * @param points - An array of logical points (timestamp/price) to define the tool. Pass `[]` to start interactive drawing.
     * @param options - Optional configuration object to customize the tool's appearance (line color, width, etc.).
     * @returns The unique string ID of the newly created tool.
     *
     * @example
     * // Start drawing a Trend Line interactively (user clicks to place points)
     * plugin.addLineTool('TrendLine');
     *
     * @example
     * // Programmatically add a Rectangle at specific coordinates
     * plugin.addLineTool('Rectangle', [
     *   { timestamp: 1620000000, price: 100 },
     *   { timestamp: 1620086400, price: 120 }
     * ], {
     *   line: { color: '#ff0000', width: 2 },
     *   background: { color: 'rgba(255, 0, 0, 0.2)' }
     * });
     */
    addLineTool(type, points, options) {
      try {
        const initiateInteractive = points === null || points === void 0 || points.length === 0;
        const tool = this._createAndAddTool(type, points || [], options, void 0, initiateInteractive);
        return tool.id();
      } catch (e2) {
        console.error(e2.message);
        return "";
      }
    }
    /**
     * Creates a new line tool with a specific ID, or updates it if that ID already exists.
     *
     * Unlike `addLineTool`, this method requires a specific ID. It is primarily used for
     * state synchronization (e.g., `importLineTools`) where preserving the original tool ID is critical.
     *
     * @param type - The type of the line tool.
     * @param points - The points defining the tool.
     * @param options - The configuration options.
     * @param id - The unique ID to assign to the tool (or the ID of the tool to update).
     * @returns void
     */
    createOrUpdateLineTool(type, points, options, id) {
      const existingTool = this._tools.get(id);
      if (existingTool) {
        existingTool.setPoints(points);
        existingTool.applyOptions(options);
      } else {
        try {
          this._createAndAddTool(type, points, options, id);
        } catch (e2) {
          console.error(e2.message);
        }
      }
    }
    /**
     * Removes one or more line tools from the chart based on their unique IDs.
     *
     * @param ids - An array of unique string IDs representing the tools to remove.
     * @returns void
     *
     * @example
     * plugin.removeLineToolsById(['tool-id-1', 'tool-id-2']);
     */
    removeLineToolsById(ids) {
      let needsUpdate = false;
      ids.forEach((id) => {
        const tool = this._tools.get(id);
        if (tool) {
          this._interactionManager.detachTool(tool);
          tool.destroy();
          this._tools.delete(id);
          needsUpdate = true;
        }
      });
      if (needsUpdate) {
        this._chart.applyOptions({});
      }
    }
    /**
     * Removes all line tools whose IDs match the provided Regular Expression.
     *
     * This allows for bulk deletion of tools based on naming patterns (e.g., removing all tools tagged with 'temp-').
     *
     * @param regex - The Regular Expression to match against tool IDs.
     * @returns void
     *
     * @example
     * // Remove all tools starting with "drawing-"
     * plugin.removeLineToolsByIdRegex(/^drawing-/);
     */
    removeLineToolsByIdRegex(regex) {
      const idsToRemove = [];
      this._tools.forEach((tool) => {
        if (regex.test(tool.id())) {
          idsToRemove.push(tool.id());
        }
      });
      if (idsToRemove.length > 0) {
        this.removeLineToolsById(idsToRemove);
      }
    }
    /**
     * Removes the currently selected line tool(s) from the chart.
     *
     * This is typically wired to a keyboard shortcut (like the Delete key) or a UI button
     * to allow users to delete the specific tool they are interacting with.
     *
     * @returns void
     */
    removeSelectedLineTools() {
      const selectedIds = [];
      this._tools.forEach((tool) => {
        if (tool.isSelected()) {
          selectedIds.push(tool.id());
        }
      });
      if (selectedIds.length > 0) {
        this.removeLineToolsById(selectedIds);
      }
    }
    /**
     * Removes all line tools managed by this plugin from the chart.
     *
     * This performs a full cleanup, detaching every tool from the chart's series and
     * releasing associated resources.
     *
     * @returns void
     */
    removeAllLineTools() {
      const allIds = Array.from(this._tools.keys());
      if (allIds.length > 0) {
        this.removeLineToolsById(allIds);
      }
      console.log(`[CorePlugin] All tools removed. Final total tool count: ${this._tools.size}`);
    }
    /**
     * Retrieves the data for all line tools that are currently selected by the user.
     *
     * @returns A JSON string representing an array of the selected tools' data.
     *
     * @example
     * const selected = JSON.parse(plugin.getSelectedLineTools());
     * console.log(`User has selected ${selected.length} tools.`);
     */
    getSelectedLineTools() {
      const selectedTools = [];
      this._tools.forEach((tool) => {
        if (tool.isSelected()) {
          selectedTools.push(tool.getExportData());
        }
      });
      return JSON.stringify(selectedTools);
    }
    /**
     * Retrieves the data for a specific line tool by its unique ID.
     *
     * @param id - The unique identifier of the tool to retrieve.
     * @returns A JSON string representing an array containing the single tool's data, or an empty array `[]` if the ID was not found.
     *
     * @remarks
     * The return type is a JSON string to maintain compatibility with the V3.8 API structure.
     * You will typically need to `JSON.parse()` the result to work with the data programmatically.
     */
    getLineToolByID(id) {
      const tool = this._tools.get(id);
      return tool ? JSON.stringify([tool.getExportData()]) : JSON.stringify([]);
    }
    /**
     * Retrieves a list of line tools whose IDs match a specific Regular Expression.
     *
     * This is useful for grouping tools by naming convention (e.g., fetching all tools with IDs starting with 'trend-').
     *
     * @param regex - The Regular Expression to match against tool IDs.
     * @returns A JSON string representing an array of all matching line tools.
     *
     * @example
     * // Get all tools with IDs starting with "fib-"
     * const tools = plugin.getLineToolsByIdRegex(/^fib-/);
     */
    getLineToolsByIdRegex(regex) {
      const matchingTools = [];
      this._tools.forEach((tool) => {
        if (regex.test(tool.id())) {
          matchingTools.push(tool.getExportData());
        }
      });
      return JSON.stringify(matchingTools);
    }
    /**
     * Applies new configuration options or points to an existing line tool.
     *
     * This method is used to dynamically update a tool's appearance or position after it
     * has been created. It performs a partial merge, so you only need to provide the properties
     * you wish to change.
     *
     * Note: If the tool is currently selected, it will be deselected upon update to ensure visual consistency.
     *
     * @param toolData - An object containing the tool's `id`, `toolType`, and the `options` or `points` to update.
     * @returns `true` if the tool was found and updated, `false` otherwise (e.g., ID not found or type mismatch).
     *
     * @example
     * // Change the color of an existing tool to blue
     * plugin.applyLineToolOptions({
     *   id: 'existing-tool-id',
     *   toolType: 'TrendLine',
     *   options: {
     *     line: { color: 'blue' }
     *   },
     *   points: [] // Points can be omitted if not changing
     * });
     */
    applyLineToolOptions(toolData) {
      const tool = this._tools.get(toolData.id);
      if (!tool || tool.toolType !== toolData.toolType) {
        console.error(`Cannot apply options: Tool with ID "${toolData.id}" not found or type mismatch.`);
        return false;
      }
      if (tool.isSelected()) {
        tool.setSelected(false);
        this.fireSingleClickEvent(tool, "deselected");
      }
      if (toolData.options) {
        tool.applyOptions(toolData.options);
      }
      if (toolData.points) {
        const seriesOptions = this._series.options();
        const minMove = seriesOptions?.priceFormat?.minMove || 0.01;
        const sanitizedPoints = toolData.points.map((p2) => ({
          ...p2,
          price: roundPriceToStep(p2.price, minMove)
        }));
        tool.setPoints(sanitizedPoints);
      }
      this._chart.applyOptions({});
      return true;
    }
    /**
     * Serializes the state of all currently drawn line tools into a JSON string.
     *
     * This export format is compatible with `importLineTools` and the V3.8 line tools plugin,
     * making it suitable for saving chart state to a database or local storage.
     *
     * @returns A JSON string representing an array of all line tools and their current state.
     *
     * @example
     * const savedState = plugin.exportLineTools();
     * localStorage.setItem('my-chart-tools', savedState);
     */
    exportLineTools() {
      const allToolsData = Array.from(this._tools.values()).map((tool) => tool.getExportData());
      console.log("Exporting all line tools:", allToolsData);
      return JSON.stringify(allToolsData);
    }
    /**
     * Imports a set of line tools from a JSON string.
     *
     * This method parses the provided JSON (typically generated by {@link exportLineTools}) and
     * creates or updates the tools on the chart.
     *
     * **Note:** This is a non-destructive import. It will not remove existing tools unless
     * the imported data overwrites them by ID. It creates new tools if the IDs do not exist
     * and updates existing ones if they do.
     *
     * @param json - A JSON string containing an array of line tool export data.
     * @returns `true` if the import process completed successfully, `false` if the JSON was invalid.
     */
    importLineTools(json) {
      try {
        const parsedTools = JSON.parse(json);
        if (!Array.isArray(parsedTools)) {
          throw new Error("Import data is not a valid array of line tools.");
        }
        parsedTools.forEach((toolData) => {
          this.createOrUpdateLineTool(toolData.toolType, toolData.points, toolData.options, toolData.id);
        });
        this.requestUpdate();
        return true;
      } catch (e2) {
        console.error("Failed to import line tools:", e2.message);
        return false;
      }
    }
    /**
     * Retrieves the series data rows within a specified time range.
     *
     * @param range - An object containing the 'from' and 'to' timestamps or date strings.
     * @returns An array of native series data objects (e.g., OHLC) found within the requested range.
     */
    getDataInRange(range) {
      const seriesData = this._series.data();
      if (seriesData.length === 0) return [];
      const fromKey = typeof range.from === "number" ? range.from : this._horzScaleBehavior.key(range.from);
      const toKey = typeof range.to === "number" ? range.to : this._horzScaleBehavior.key(range.to);
      const startIndex = this._findBarIndex(fromKey, "ceil");
      const endIndex = this._findBarIndex(toKey, "floor");
      if (startIndex === -1 || endIndex === -1 || startIndex > endIndex) return [];
      return seriesData.slice(startIndex, endIndex + 1);
    }
    /**
     * Retrieves a single data row at a specific timestamp.
     *
     * @param time - The timestamp or business day string to look up.
     * @returns The data object if an exact match is found, otherwise `null`.
     */
    getBarAtTime(time) {
      const targetKey = typeof time === "number" ? time : this._horzScaleBehavior.key(time);
      const index = this._findBarIndex(targetKey, "exact");
      return index !== -1 ? this._series.dataByIndex(index, 0) : null;
    }
    /**
     * Finds the data row closest to a target timestamp based on the provided search mode.
     * Useful for cross-timeframe syncing (e.g., finding a 15m candle from a 1m timestamp).
     *
     * @param time - The target timestamp or business day string.
     * @param mode - The search strategy ('exact', 'floor', 'ceil', or 'nearest').
     * @returns The data object matching the criteria, or `null`.
     */
    getClosestBar(time, mode) {
      const targetKey = typeof time === "number" ? time : this._horzScaleBehavior.key(time);
      const index = this._findBarIndex(targetKey, mode);
      return index !== -1 ? this._series.dataByIndex(index, 0) : null;
    }
    /**
     * Retrieves the data row located at a specific pixel coordinate on the chart.
     *
     * @param x - The X-coordinate (in pixels) relative to the chart canvas.
     * @returns The data object corresponding to the bar under the coordinate, or `null`.
     */
    getBarAtCoordinate(x2) {
      const timeScale = this._chart.timeScale();
      const logical = timeScale.coordinateToLogical(x2);
      if (logical === null) return null;
      const time = timeScale.logicalToCoordinate(logical);
      return this._series.dataByIndex(Math.round(logical)) || null;
    }
    /**
     * Retrieves the first (earliest) data row currently loaded in the series.
     * 
     * ### Performance Note:
     * Uses $O(1)$ lookup via `dataByIndex` with `MismatchDirection.NearestRight` (1).
     * This completely avoids loading the series data array into memory, maintaining 144+ FPS.
     *
     * @returns The earliest data object, or `null` if the series is empty.
     */
    getEarliestBar() {
      return this._series.dataByIndex(-Number.MAX_SAFE_INTEGER, 1) || null;
    }
    /**
     * Retrieves the last (most recent) data row currently loaded in the series.
     * 
     * ### Performance Note:
     * Uses $O(1)$ lookup via `dataByIndex` with `MismatchDirection.NearestLeft` (-1).
     *
     * @returns The most recent data object, or `null` if the series is empty.
     */
    getLatestBar() {
      return this._series.dataByIndex(Number.MAX_SAFE_INTEGER, -1) || null;
    }
    /**
     * Retrieves the full time range covered by the currently loaded series data.
     * 
     * ### Performance Note:
     * Uses the optimized endpoint lookups to instantly determine the bounds 
     * without iterating or allocating the dataset.
     *
     * @returns An object with 'from' and 'to' timestamps, or `null` if the series is empty.
     */
    getFullTimeRange() {
      const firstBar = this.getEarliestBar();
      const lastBar = this.getLatestBar();
      if (!firstBar || !lastBar) return null;
      return {
        from: firstBar.time,
        to: lastBar.time
      };
    }
    /**
     * Subscribes a callback function to the "Double Click" event.
     *
     * This event fires whenever a user double-clicks on an existing line tool.
     * It is often used to open custom settings modals or perform specific actions on the tool.
     *
     * @param handler - The function to execute when the event fires. Receives {@link LineToolsDoubleClickEventParams}.
     * @returns void
     */
    subscribeLineToolsDoubleClick(handler) {
      this._doubleClickDelegate.subscribe(handler);
    }
    /**
     * Unsubscribes a previously registered callback from the "Double Click" event.
     *
     * @param handler - The specific callback function that was passed to {@link subscribeLineToolsDoubleClick}.
     * @returns void
     */
    unsubscribeLineToolsDoubleClick(handler) {
      this._doubleClickDelegate.unsubscribe(handler);
    }
    /**
     * Subscribes a callback function to the "After Edit" event.
     *
     * This event fires whenever a line tool is:
     * 1. Modified (points moved or properties changed).
     * 2. Finished creating (the final point was placed).
     *
     * @param handler - The function to execute when the event fires. Receives {@link LineToolsAfterEditEventParams}.
     * @returns void
     *
     * @example
     * plugin.subscribeLineToolsAfterEdit((params) => {
     *   console.log('Tool edited:', params.selectedLineTool.id);
     *   console.log('Edit stage:', params.stage);
     * });
     */
    subscribeLineToolsAfterEdit(handler) {
      this._afterEditDelegate.subscribe(handler);
    }
    /**
     * Unsubscribes a previously registered callback from the "After Edit" event.
     *
     * Use this to stop listening for tool creation or modification events, typically during
     * component cleanup or when the chart is being destroyed.
     *
     * @param handler - The specific callback function that was passed to {@link subscribeLineToolsAfterEdit}.
     * @returns void
     */
    unsubscribeLineToolsAfterEdit(handler) {
      this._afterEditDelegate.unsubscribe(handler);
    }
    /**
     * Subscribes a callback function to the "Single Click" selection event.
     * 
     * This event fires when a tool is selected or when the current selection is cleared.
     *
     * @param handler - The function to execute when the event fires. Receives {@link LineToolsSingleClickEventParams}.
     * @returns void
     */
    subscribeLineToolsSingleClick(handler) {
      this._selectSingleClickDelegate.subscribe(handler);
    }
    /**
     * Unsubscribes a previously registered callback from the "Single Click" selection event.
     *
     * @param handler - The specific callback function that was passed to {@link subscribeLineToolsSingleClick}.
     * @returns void
     */
    unsubscribeLineToolsSingleClick(handler) {
      this._selectSingleClickDelegate.unsubscribe(handler);
    }
    /**
     * Sets the crosshair position to a specific pixel coordinate (x, y) on the chart.
     *
     * @param x - The x-coordinate (in pixels).
     * @param y - The y-coordinate (in pixels).
     * @param visible - Controls the visibility.
     * @param providedTime - Optional. The logical time value.
     * @param providedPrice - Optional. The logical price value.
     * @returns void
     */
    setCrossHairXY(x2, y2, visible, providedTime, providedPrice) {
      if (!visible) {
        this.clearCrossHair();
        return;
      }
      const chart = this._chart;
      const mainSeries = this._series;
      if (providedTime !== void 0 && providedPrice !== void 0) {
        chart.setCrosshairPosition(
          providedPrice,
          providedTime,
          mainSeries
        );
        if (x2 !== null) {
          this._crosshairTimeView.update();
        }
        return;
      }
      if (x2 !== null && y2 !== null) {
        const lineToolPoint = this._interactionManager.screenPointToLineToolPoint(new Point(x2, y2));
        if (lineToolPoint) {
          const horizontalPosition = providedTime ? providedTime : lineToolPoint.timestamp;
          chart.setCrosshairPosition(
            lineToolPoint.price,
            horizontalPosition,
            mainSeries
          );
        } else {
          this.clearCrossHair();
        }
      }
    }
    /**
    * Clears the chart's crosshair, making it invisible.
    *
    * This acts as a proxy for the underlying Lightweight Charts API `clearCrosshairPosition()`.
    * Use this to programmatically hide the crosshair (e.g., when the mouse leaves a custom container).
    *
    * @returns void
    */
    /*
       public clearCrossHair(): void {
           this._chart.clearCrosshairPosition();
       }
    */
    clearCrossHair() {
      this._chart.clearCrosshairPosition();
      this._crosshairTimeView.updateState("", 0, false);
    }
    /**
     * Updates the state of the supplemental crosshair time axis label.
     * 
     * This is used internally by the InteractionManager to draw the crosshair 
     * label in the "blank space" where Lightweight Charts natively hides it.
     * 
     * @param text - The formatted time string.
     * @param x - The X coordinate in pixels.
     * @param visible - Whether the supplemental label should be shown.
     * @internal
     */
    updateCrosshairTimeLabel(text, x2, visible) {
      this._crosshairTimeView.updateState(text, x2, visible);
    }
    /**
     * Sets the magnet threshold in pixels for snapping to price data.
     * 
     * This value serves as the global default. Setting this will trigger a redraw 
     * to ensure any active ghost points or crosshairs immediate reflect the new 
     * snapping strength.
     *
     * @param pixels - The snapping tolerance in pixels.
     */
    setMagnetThreshold(pixels) {
      this._magnetThreshold = pixels;
      this.requestUpdate();
    }
    /**
     * Retrieves the current global magnet threshold.
     * 
     * This is used by the InteractionManager to determine the default 
     * snapping behavior when a tool does not provide its own override.
     * 
     * @internal
     * @returns The threshold in pixels.
     */
    getMagnetThreshold() {
      return this._magnetThreshold;
    }
    /**
     * Converts screen coordinates to logical time and price using the plugin's
     * internal interpolation and snapping engine.
     * 
     * @param x - Pixel X.
     * @param y - Pixel Y.
     * @returns The logical point.
     */
    getLogicalPoint(x2, y2) {
      return this._interactionManager.screenPointToLineToolPoint(new Point(x2, y2));
    }
    /**
     * Configures a custom formatter for the time labels.
     * 
     * [v1.1 MASTER SETTER]
     * This method acts as a synchronization proxy. It updates the chart's native 
     * localization while storing the formatter for the plugin's internal 
     * "Gap Repair" engine. By updating both, we ensure that the crosshair 
     * looks identical over data candles (handled by the chart) and in the 
     * blank space (handled by the plugin).
     * 
     * @param formatter - The formatting function, or null to revert to defaults.
     */
    setTimeFormatter(formatter) {
      this._customTimeFormatter = formatter;
      this._chart.applyOptions({
        localization: {
          timeFormatter: formatter
        }
      });
      this.requestUpdate();
    }
    /**
     * Retrieves the currently active custom time formatter.
     * 
     * @internal
     * @returns The formatter function, or `null` if none is set.
     */
    getTimeFormatter() {
      return this._customTimeFormatter;
    }
    /**
     * Sets the global interaction lock state for the plugin.
     * 
     * This implementation delegates the state management to the InteractionManager. 
     * If the chart is being locked, the manager will also handle the safety cleanup 
     * of any currently selected tools or active drawing gestures to ensure the 
     * UI doesn't get "stuck."
     * 
     * @param locked - `true` to disable all drawing and editing, `false` to restore interaction.
     */
    setLocked(locked) {
      this._interactionManager.setLocked(locked);
    }
    /**
     * Returns the current interaction lock state of the plugin.
     * 
     * @returns `true` if drawings are currently in read-only mode.
     */
    isLocked() {
      return this._interactionManager.isLocked();
    }
    /**
     * Completely destroys the line tools plugin instance and cleans up all associated memory.
     * 
     * This orchestrates a "Full Uninstall" sequence:
     * 1. Safely removes all active drawing tools and clears their individual states.
     * 2. Unbinds all internal mouse/keyboard event listeners in the Interaction Manager.
     * 3. Clears all event delegates to release user-provided callbacks from memory.
     * 4. Detaches the core plugin itself from the rendering engine.
     * 5. Transforms the instance into a no-op dummy by overwriting its own API methods.
     * 6. Severs all internal references to the chart and series to allow garbage collection.
     * 
     * @returns void
     */
    destroy() {
      if (this._isDestroyed) {
        return;
      }
      console.log("[CorePlugin] Initiating logical destruction...");
      this._isDestroyed = true;
      this.removeAllLineTools();
      this._tools.clear();
      this._interactionManager.destroy();
      this._doubleClickDelegate.destroy();
      this._afterEditDelegate.destroy();
      this._selectSingleClickDelegate.destroy();
      try {
        this._series.detachPrimitive(this);
      } catch (e2) {
      }
      const dummyApi = createDummyPluginApi();
      Object.keys(dummyApi).forEach((key) => {
        const member = dummyApi[key];
        if (typeof member === "function") {
          this[key] = member;
        }
      });
      this._chart = null;
      this._series = null;
      this._horzScaleBehavior = null;
      this._priceAxisLabelStackingManager = null;
      this._crosshairTimeView = null;
      this._customTimeFormatter = null;
      console.log("[CorePlugin] Plugin has been fully uninstalled and destroyed.");
    }
    // #endregion
    /**
     * Broadcasts an event indicating that a line tool has been double-clicked.
     *
     * This method is called internally by the {@link InteractionManager} upon detecting a double-click
     * interaction on a tool. It triggers listeners subscribed via {@link subscribeLineToolsDoubleClick}.
     *
     * @internal
     * @param tool - The tool instance that was double-clicked.
     * @returns void
     */
    fireDoubleClickEvent(tool) {
      const eventParams = {
        selectedLineTool: tool.getExportData()
      };
      this._doubleClickDelegate.fire(eventParams);
    }
    /**
     * Broadcasts an event indicating that a line tool's selection state has changed.
     * 
     * This method constructs a predictive payload where keys are always present,
     * but geometric and style data is set to null during a 'deselected' state 
     * to ensure the payload remains lightweight.
     *
     * @internal
     * @param tool - The tool instance whose state changed.
     * @param selectionState - The new state of the tool ('selected' or 'deselected').
     * @returns void
     */
    fireSingleClickEvent(tool, selectionState) {
      const eventParams = {
        selectionState,
        selectedLineTool: {
          id: tool.id(),
          toolType: tool.toolType,
          // Include points and options only if the tool is being selected
          points: selectionState === "selected" ? tool.points() : null,
          options: selectionState === "selected" ? tool.options() : null
        }
      };
      this._selectSingleClickDelegate.fire(eventParams);
    }
    /**
     * Broadcasts an event indicating that a line tool has been modified or created.
     *
     * This method is primarily called internally by the {@link InteractionManager} when a user
     * finishes drawing or editing a tool. It triggers any listeners subscribed via
     * {@link subscribeLineToolsAfterEdit}.
     *
     * @internal
     * @param tool - The tool instance that was edited.
     * @param stage - The stage of the edit action (e.g., 'lineToolEdited' for modification, 'lineToolFinished' for creation).
     * @returns void
     */
    fireAfterEditEvent(tool, stage) {
      const eventParams = {
        selectedLineTool: tool.getExportData(),
        stage
      };
      this._afterEditDelegate.fire(eventParams);
    }
    /**
     * Retrieves the instance of the Price Axis Label Stacking Manager.
     *
     * This manager is responsible for preventing overlap between the price labels of different tools
     * on the Y-axis. This accessor is primarily used internally by {@link BaseLineTool} to register its labels.
     *
     * @internal
     * @returns The shared {@link PriceAxisLabelStackingManager} instance.
     */
    getPriceAxisLabelStackingManager() {
      return this._priceAxisLabelStackingManager;
    }
    /**
     * Implementation of ISeriesPrimitive. Returns the views for the time axis.
     */
    timeAxisViews() {
      return [this._crosshairTimeView];
    }
    /**
    * Optional Z-Order implementation for the plugin primitive.
    * This ensures our injected crosshair label stays on the topmost layer.
    */
    zOrder() {
      return "top";
    }
    /**
     * Implementation of ISeriesPrimitive. We don't render anything on the price axis for the core itself.
     */
    priceAxisViews() {
      return [];
    }
    /**
     * Implementation of ISeriesPrimitive. We don't render anything on the main pane.
     */
    paneViews() {
      return [];
    }
    /**
     * Implementation of ISeriesPrimitive. The core itself does not capture mouse hits.
     */
    hitTest() {
      return null;
    }
    /**
     * Implementation of ISeriesPrimitive. Triggers when attached to a series.
     */
    attached(param) {
    }
    /**
     * Implementation of ISeriesPrimitive. Triggers when detached.
     */
    detached() {
    }
    /**
     * Implementation of ISeriesPrimitive. Signals that views need updating.
     */
    updateAllViews() {
      this._crosshairTimeView.update();
    }
    /**
     * Internal factory method to instantiate and register a new tool.
     *
     * This handles the common logic for `addLineTool`, `createOrUpdateLineTool`, and `importLineTools`,
     * including checking the registry, creating the instance, attaching it to the series, and
     * managing interactive state if required.
     *
     * @param type - The tool type identifier.
     * @param points - The initial points for the tool.
     * @param options - Optional configuration options.
     * @param id - Optional specific ID (if not provided, the tool generates its own).
     * @param initiateInteractive - If `true`, sets the tool to "Creating" mode and updates the InteractionManager.
     * @returns The newly created `BaseLineTool` instance.
     * @throws Error if the tool type is not registered.
     * @private
     */
    _createAndAddTool(type, points, options, id, initiateInteractive = false) {
      if (!this._toolRegistry.isRegistered(type)) {
        throw new Error(`Cannot create tool: Line tool type "${type}" is not registered.`);
      }
      if (initiateInteractive) {
        this._interactionManager.deselectAllTools();
      }
      const ToolClass = this._toolRegistry.getToolClass(type);
      const seriesOptions = this._series.options();
      const minMove = seriesOptions?.priceFormat?.minMove || 0.01;
      const sanitizedPoints = points.map((p2) => ({
        ...p2,
        price: roundPriceToStep(p2.price, minMove)
      }));
      const newTool = new ToolClass(
        this,
        this._chart,
        this._series,
        this._horzScaleBehavior,
        options,
        sanitizedPoints,
        // Pass sanitized array instead of raw points
        this._priceAxisLabelStackingManager
      );
      if (id) {
        newTool.setId(id);
      }
      this._tools.set(newTool.id(), newTool);
      this._series.attachPrimitive(newTool);
      if (initiateInteractive) {
        newTool.setCreating(true);
        this._interactionManager.setCurrentToolCreating(newTool);
      }
      this._chart.applyOptions({});
      return newTool;
    }
    /**
     * Core Binary Search Engine: Finds the index of a bar based on its timestamp key.
     * 
     * Supports optimized lookup modes for crosshair synchronization and range fetching.
     * Time complexity: O(log n)
     *
     * @private
     * @param targetKey - The numeric timestamp key to search for.
     * @param mode - The search mode ('exact', 'floor', 'ceil', or 'nearest').
     * @returns The index of the matching bar in the series data array, or -1 if not found.
     */
    _findBarIndex(targetKey, mode) {
      const lastBar = this.getLatestBar();
      if (!lastBar) return -1;
      const timeScale = this._chart.timeScale();
      const lastLogical = timeScale.coordinateToLogical(timeScale.timeToCoordinate(lastBar.time));
      if (lastLogical === null) return -1;
      let low = 0;
      let high = Math.round(lastLogical);
      let lastValidIndex = -1;
      while (low <= high) {
        const mid = low + high >> 1;
        const midBar = this._series.dataByIndex(mid, 0);
        if (!midBar) break;
        const midKey = this._horzScaleBehavior.key(midBar.time);
        if (midKey === targetKey) return mid;
        if (midKey < targetKey) {
          if (mode === "floor" || mode === "nearest") lastValidIndex = mid;
          low = mid + 1;
        } else {
          if (mode === "ceil" || mode === "nearest") lastValidIndex = mid;
          high = mid - 1;
        }
      }
      if (mode === "exact" || lastValidIndex === -1) return -1;
      if (mode === "nearest") {
        const bar1 = this._series.dataByIndex(lastValidIndex, 0);
        if (bar1) {
          const k1 = this._horzScaleBehavior.key(bar1.time);
          const otherIndex = k1 < targetKey ? lastValidIndex + 1 : lastValidIndex - 1;
          const bar2 = this._series.dataByIndex(otherIndex, 0);
          if (bar2) {
            const k2 = this._horzScaleBehavior.key(bar2.time);
            if (Math.abs(targetKey - k2) < Math.abs(targetKey - k1)) {
              return otherIndex;
            }
          }
        }
      }
      return lastValidIndex;
    }
  };

  // upstream/core/src/utils/canvas-helpers.ts
  function computeDashPattern(ctx, style) {
    const width = ctx.lineWidth;
    const isCapped = ctx.lineCap !== "butt";
    const capExtra = isCapped ? width : 0;
    let dash;
    let gap;
    switch (style) {
      case 1:
        dash = width === 1 ? 1 : width;
        gap = width === 1 ? 2 : width;
        break;
      case 2:
        dash = width === 1 ? 4 : 2 * width;
        gap = width === 1 ? 3 : 2 * width;
        break;
      case 3:
        dash = width === 1 ? 8 : 6 * width;
        gap = width === 1 ? 4 : 6 * width;
        break;
      case 4:
        dash = width === 1 ? 1 : width;
        gap = width === 1 ? 8 : 4 * width;
        break;
      case 0:
      // LineStyle.Solid
      default:
        return [];
    }
    return [Math.max(0.1, dash - capExtra), gap + capExtra];
  }
  function setLineDash(ctx, dashPattern) {
    if (ctx.setLineDash) {
      ctx.setLineDash(dashPattern);
    } else {
      ctx.mozDash = dashPattern;
      ctx.webkitLineDash = dashPattern;
    }
  }
  function setLineStyle(ctx, style) {
    ctx.lineDashOffset = 0;
    const dashPattern = computeDashPattern(ctx, style);
    setLineDash(ctx, dashPattern);
  }
  function computeEndLineSize(lineWidth) {
    switch (lineWidth) {
      case 1:
        return 3.5;
      case 2:
        return 2;
      case 3:
        return 1.5;
      case 4:
        return 1.25;
      default:
        return 1;
    }
  }
  function drawHorizontalLine(ctx, y2, left, right) {
    ctx.beginPath();
    const correction = ctx.lineWidth % 2 ? 0.5 : 0;
    ctx.moveTo(left, y2 + correction);
    ctx.lineTo(right, y2 + correction);
    ctx.stroke();
  }
  function drawVerticalLine(ctx, x2, top, bottom) {
    ctx.beginPath();
    const correction = ctx.lineWidth % 2 ? 0.5 : 0;
    ctx.moveTo(x2 + correction, top);
    ctx.lineTo(x2 + correction, bottom);
    ctx.stroke();
  }
  function drawLine(ctx, x1, y1, x2, y2, style) {
    if (!isFinite(x1) || !isFinite(y1) || !isFinite(x2) || !isFinite(y2)) {
      return;
    }
    if (style !== h.Solid) {
      drawDashedLine(ctx, x1, y1, x2, y2, style);
    } else {
      drawSolidLine(ctx, x1, y1, x2, y2);
    }
  }
  function drawSolidLine(ctx, x1, y1, x2, y2) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }
  function drawDashedLine(ctx, x1, y1, x2, y2, style) {
    ctx.save();
    ctx.beginPath();
    setLineStyle(ctx, style);
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.restore();
  }
  function drawCircleEnd(point, ctx, width) {
    const circleEndMultiplier = computeEndLineSize(width);
    ctx.save();
    ctx.fillStyle = ctx.strokeStyle;
    ctx.beginPath();
    ctx.arc(point.x, point.y, width * circleEndMultiplier, 0, 2 * Math.PI, false);
    ctx.fill();
    ctx.restore();
  }
  function getArrowPoints(point0, point1, width) {
    const r2 = 0.5 * width;
    const n = Math.sqrt(2);
    const o2 = point1.subtract(point0);
    const a2 = o2.normalized();
    const arrowheadMultiplier = computeEndLineSize(width);
    const l2 = 5 * width * arrowheadMultiplier;
    const c2 = 1 * r2;
    if (o2.length() < l2 * 0.1) {
      return [];
    }
    const h2 = a2.scaled(l2);
    const d2 = point1.subtract(h2);
    const u2 = a2.transposed();
    const p2 = 1 * l2;
    const z2 = u2.scaled(p2);
    const m2 = d2.add(z2);
    const g2 = d2.subtract(z2);
    const f2 = m2.subtract(point1).normalized().scaled(c2);
    const v2 = g2.subtract(point1).normalized().scaled(c2);
    const S2 = point1.add(f2);
    const y2 = point1.add(v2);
    const b_val = r2 * (n - 1);
    const w2 = u2.scaled(b_val);
    const C_val = Math.min(l2 - r2 / n, r2 * n * 1);
    const P2 = a2.scaled(C_val);
    const T2 = point1.subtract(P2).subtract(w2);
    const x_val = point1.subtract(P2).add(w2);
    return [[m2, S2], [g2, y2], [T2, x_val]];
  }
  function drawArrowEnd(point0, point1, ctx, width, style) {
    if (point1.subtract(point0).length() < 1) {
      return;
    }
    const arrowPoints = getArrowPoints(point0, point1, width);
    for (const segment of arrowPoints) {
      drawLine(ctx, segment[0].x, segment[0].y, segment[1].x, segment[1].y, style);
    }
  }
  function drawPathRoundRect(ctx, x2, y2, w2, h2, radii) {
    ctx.beginPath();
    ctx.moveTo(x2 + radii[0], y2);
    ctx.lineTo(x2 + w2 - radii[1], y2);
    if (radii[1] !== 0) {
      ctx.arcTo(x2 + w2, y2, x2 + w2, y2 + radii[1], radii[1]);
    }
    ctx.lineTo(x2 + w2, y2 + h2 - radii[2]);
    if (radii[2] !== 0) {
      ctx.arcTo(x2 + w2, y2 + h2, x2 + w2 - radii[2], y2 + h2, radii[2]);
    }
    ctx.lineTo(x2 + radii[3], y2 + h2);
    if (radii[3] !== 0) {
      ctx.arcTo(x2, y2 + h2, x2, y2 + h2 - radii[3], radii[3]);
    }
    ctx.lineTo(x2, y2 + radii[0]);
    if (radii[0] !== 0) {
      ctx.arcTo(x2, y2, x2 + radii[0], y2, radii[0]);
    }
    ctx.closePath();
  }
  function drawRoundRect(ctx, x2, y2, width, height, radius, borderStyle) {
    let r2;
    if (Array.isArray(radius)) {
      if (radius.length === 2) {
        r2 = [radius[0], radius[1], radius[0], radius[1]];
      } else if (radius.length === 4) {
        r2 = radius;
      } else {
        console.warn("Invalid radius array length. Expected 1, 2, or 4 elements. Defaulting to 0.");
        r2 = [0, 0, 0, 0];
      }
    } else {
      r2 = [radius, radius, radius, radius];
    }
    drawPathRoundRect(ctx, x2, y2, width, height, r2);
    setLineStyle(ctx, borderStyle);
    ctx.stroke();
  }
  function fillRectWithBorder(ctx, point0, point1, backgroundColor, borderColor, borderWidth = 0, borderStyle, radius, borderAlign, extendLeft, extendRight, containerWidth) {
    const minX = Math.min(point0.x, point1.x);
    const maxX = Math.max(point0.x, point1.x);
    const minY = Math.min(point0.y, point1.y);
    const maxY = Math.max(point0.y, point1.y);
    const x1 = extendLeft ? 0 : minX;
    const x2 = extendRight ? containerWidth : maxX;
    const y1 = minY;
    const width = x2 - x1;
    const height = maxY - minY;
    let fillRadii;
    if (Array.isArray(radius)) {
      if (radius.length === 2) {
        fillRadii = [radius[0], radius[1], radius[0], radius[1]];
      } else if (radius.length === 4) {
        fillRadii = radius;
      } else {
        fillRadii = [0, 0, 0, 0];
      }
    } else {
      fillRadii = [radius, radius, radius, radius];
    }
    if (backgroundColor !== void 0) {
      ctx.fillStyle = backgroundColor;
      drawPathRoundRect(ctx, x1, y1, width, height, fillRadii);
      ctx.fill();
    }
    if (borderColor !== void 0 && borderWidth > 0) {
      setLineStyle(ctx, borderStyle || h.Solid);
      let offsetLeft = 0;
      let offsetRight = 0;
      let offsetTop = 0;
      let offsetBottom = 0;
      switch (borderAlign) {
        case "outer":
          offsetLeft = -borderWidth / 2;
          offsetRight = borderWidth / 2;
          offsetTop = -borderWidth / 2;
          offsetBottom = borderWidth / 2;
          break;
        case "center":
          offsetLeft = -borderWidth / 2;
          offsetRight = borderWidth / 2;
          offsetTop = -borderWidth / 2;
          offsetBottom = borderWidth / 2;
          break;
        case "inner":
          offsetLeft = borderWidth / 2;
          offsetRight = -borderWidth / 2;
          offsetTop = borderWidth / 2;
          offsetBottom = -borderWidth / 2;
          break;
      }
      ctx.lineWidth = borderWidth;
      ctx.strokeStyle = borderColor;
      drawPathRoundRect(ctx, x1 + offsetLeft, y1 + offsetTop, width - offsetLeft + offsetRight, height - offsetTop + offsetBottom, fillRadii);
      ctx.stroke();
    }
  }

  // upstream/core/src/utils/text-helpers.ts
  var MINIMUM_PADDING_PIXELS = 5;
  var cacheCanvas = null;
  function createCacheCanvas() {
    if (cacheCanvas === null) {
      const canvas = document.createElement("canvas");
      canvas.width = 0;
      canvas.height = 0;
      cacheCanvas = ensureNotNull(canvas.getContext("2d"));
    }
  }
  function getBoxWidth(data, maxLineWidth) {
    return maxLineWidth + 2 * getScaledBackgroundInflationX(data) + 2 * getScaledBoxPaddingX(data);
  }
  function getBoxHeight(data, linesCount) {
    const scaledFontSize = getScaledFontSize(data);
    const scaledPadding = getScaledPadding(data);
    return scaledFontSize * linesCount + scaledPadding * (linesCount - 1) + 2 * getScaledBackgroundInflationY(data) + 2 * getScaledBoxPaddingY(data);
  }
  function getScaledBoxPaddingY(data) {
    const userDefinedPadding = data.text?.box?.padding?.y || 0;
    const scaledUserPadding = userDefinedPadding * getFontAwareScale(data);
    return scaledUserPadding + MINIMUM_PADDING_PIXELS;
  }
  function getScaledBoxPaddingX(data) {
    const userDefinedPadding = data.text?.box?.padding?.x || 0;
    const scaledUserPadding = userDefinedPadding * getFontAwareScale(data);
    return scaledUserPadding + MINIMUM_PADDING_PIXELS;
  }
  function getScaledBackgroundInflationY(data) {
    return (data.text?.box?.background?.inflation?.y || 0) * getFontAwareScale(data);
  }
  function getScaledBackgroundInflationX(data) {
    return (data.text?.box?.background?.inflation?.x || 0) * getFontAwareScale(data);
  }
  function getScaledPadding(data) {
    return (data.text?.padding || 0) * getFontAwareScale(data);
  }
  function getScaledFontSize(data) {
    return Math.ceil(getFontSize(data) * getFontAwareScale(data));
  }
  function getFontSize(data) {
    return data.text?.font?.size || 30;
  }
  function getFontAwareScale(data) {
    const scale = Math.max(0.01, data.text?.box?.scale || 1);
    if (scale === 1) {
      return scale;
    }
    const fontSize = getFontSize(data);
    return Math.ceil(scale * fontSize) / fontSize;
  }
  function isRtl() {
    return typeof window !== "undefined" && "rtl" === window.document.dir;
  }
  function textWrap(text, font, lineWrapWidth) {
    createCacheCanvas();
    const ctx = ensureNotNull(cacheCanvas);
    let wrapWidthNum;
    if (typeof lineWrapWidth === "string") {
      wrapWidthNum = parseInt(lineWrapWidth);
    } else if (typeof lineWrapWidth === "number") {
      wrapWidthNum = lineWrapWidth;
    } else {
      wrapWidthNum = 0;
    }
    text += "";
    const lines = !Number.isInteger(wrapWidthNum) || !isFinite(wrapWidthNum) || wrapWidthNum <= 0 ? text.split(/\r\n|\r|\n|$/) : text.split(/[^\S\r\n]*(?:\r\n|\r|\n|$)/);
    if (lines.length > 0 && !lines[lines.length - 1]) {
      lines.pop();
    }
    if (!Number.isInteger(wrapWidthNum) || !isFinite(wrapWidthNum) || wrapWidthNum <= 0) {
      return lines;
    }
    ctx.font = font;
    const wrappedLines = [];
    for (let i = 0; i < lines.length; i++) {
      const line2 = lines[i];
      const lineWidth = ctx.measureText(line2).width;
      if (lineWidth <= wrapWidthNum) {
        wrappedLines.push(line2);
        continue;
      }
      const splitWordsAndSeparators = line2.split(/([-)\]},.!?:;])|(\s+)/);
      const currentLineWords = [];
      let currentLineWidth = 0;
      for (let j2 = 0; j2 < splitWordsAndSeparators.length; j2++) {
        const segment = splitWordsAndSeparators[j2];
        if (segment === void 0 || segment === "") continue;
        const segmentWidth = ctx.measureText(segment).width;
        if (currentLineWidth + segmentWidth <= wrapWidthNum) {
          currentLineWords.push(segment);
          currentLineWidth += segmentWidth;
        } else {
          if (currentLineWords.length > 0) {
            wrappedLines.push(currentLineWords.join(""));
            currentLineWords.length = 0;
            currentLineWidth = 0;
          }
          if (segmentWidth > wrapWidthNum) {
            let tempWord = "";
            for (let k2 = 0; k2 < segment.length; k2++) {
              const char = segment[k2];
              const charWidth = ctx.measureText(char).width;
              if (currentLineWidth + charWidth <= wrapWidthNum) {
                tempWord += char;
                currentLineWidth += charWidth;
              } else {
                if (tempWord.length > 0) {
                  wrappedLines.push(tempWord);
                }
                tempWord = char;
                currentLineWidth = charWidth;
              }
            }
            if (tempWord.length > 0) {
              currentLineWords.push(tempWord);
              currentLineWidth = ctx.measureText(tempWord).width;
            }
          } else {
            currentLineWords.push(segment);
            currentLineWidth += segmentWidth;
          }
        }
      }
      if (currentLineWords.length > 0) {
        wrappedLines.push(currentLineWords.join(""));
      }
    }
    return wrappedLines;
  }
  function isFullyTransparent(color) {
    if (typeof color !== "string") {
      return false;
    }
    color = color.toLowerCase().trim();
    if (color === "transparent") {
      return true;
    }
    const alphaRegex = /(?:rgba|hsla)\((?:\s*\d+\s*,){3}\s*(\d*\.?\d+)\s*\)/;
    const match = color.match(alphaRegex);
    if (match && match[1]) {
      const alpha = parseFloat(match[1]);
      return alpha === 0;
    }
    return false;
  }

  // upstream/core/src/utils/culling-helpers.ts
  function getToolBoundingBox(points) {
    if (points.length === 0) return null;
    let minTime = points[0].timestamp;
    let maxTime = points[0].timestamp;
    let minPrice = points[0].price;
    let maxPrice = points[0].price;
    for (const point of points) {
      minTime = Math.min(minTime, point.timestamp);
      maxTime = Math.max(maxTime, point.timestamp);
      minPrice = Math.min(minPrice, point.price);
      maxPrice = Math.max(maxPrice, point.price);
    }
    return { minTime, maxTime, minPrice, maxPrice };
  }
  function getViewportBounds(tool) {
    try {
      const chart = tool.getChart();
      const series = tool.getSeries();
      const timeScale = chart.timeScale();
      const priceRangeResult = getExtendedVisiblePriceRange(tool);
      if (!priceRangeResult || priceRangeResult.from === null || priceRangeResult.to === null) {
        return null;
      }
      const logicalRange = timeScale.getVisibleLogicalRange();
      if (!logicalRange) {
        return null;
      }
      const BUFFER = 1;
      const leftLogical = logicalRange.from - BUFFER;
      const rightLogical = logicalRange.to + BUFFER;
      const rawMinTime = interpolateTimeFromLogicalIndex(chart, series, leftLogical);
      const rawMaxTime = interpolateTimeFromLogicalIndex(chart, series, rightLogical);
      if (rawMinTime === null || rawMaxTime === null) {
        return null;
      }
      const minTimeNum = Number(rawMinTime);
      const maxTimeNum = Number(rawMaxTime);
      let minTime = Math.ceil(minTimeNum);
      let maxTime = Math.floor(maxTimeNum);
      if (minTime >= maxTime) {
        maxTime = minTime + 1;
      }
      const minPriceRaw = Math.min(priceRangeResult.from, priceRangeResult.to);
      const maxPriceRaw = Math.max(priceRangeResult.from, priceRangeResult.to);
      const viewportBounds = {
        minTime,
        maxTime,
        minPrice: minPriceRaw,
        maxPrice: maxPriceRaw
      };
      return viewportBounds;
    } catch (e2) {
      return null;
    }
  }
  function getCullingStateWithExtensions(points, viewportBounds, extendOptions) {
    const timeDegenerate = viewportBounds.minTime === viewportBounds.maxTime;
    let p1;
    let p2;
    const origP0 = points[0];
    const origP1 = points[1];
    if (points[0].timestamp > points[1].timestamp) {
      p1 = points[1];
      p2 = points[0];
    } else {
      p1 = points[0];
      p2 = points[1];
    }
    const [t_enter, t_exit] = calculateInfiniteLineClip(p1, p2, viewportBounds);
    if (t_enter > t_exit) {
      const toolBounds2 = getToolBoundingBox(points);
      if (toolBounds2.minPrice > viewportBounds.maxPrice) {
        return "top" /* OffScreenTop */;
      }
      if (toolBounds2.maxPrice < viewportBounds.minPrice) {
        return "bottom" /* OffScreenBottom */;
      }
      if (toolBounds2.maxTime < viewportBounds.minTime) {
        return "left" /* OffScreenLeft */;
      }
      if (toolBounds2.minTime > viewportBounds.maxTime) {
        return "right" /* OffScreenRight */;
      }
      return "fullyOffScreen" /* FullyOffScreen */;
    } else {
    }
    const t_start = extendOptions.left ? -Infinity : 0;
    const t_end = extendOptions.right ? Infinity : 1;
    const overlap_start = Math.max(t_start, t_enter);
    const overlap_end = Math.min(t_end, t_exit);
    if (overlap_start <= overlap_end) {
      return "visible" /* Visible */;
    } else {
    }
    const toolBounds = getToolBoundingBox(points);
    if (toolBounds.minPrice > viewportBounds.maxPrice) {
      return "top" /* OffScreenTop */;
    }
    if (toolBounds.maxPrice < viewportBounds.minPrice) {
      return "bottom" /* OffScreenBottom */;
    }
    if (toolBounds.maxTime < viewportBounds.minTime) {
      return "left" /* OffScreenLeft */;
    }
    if (toolBounds.minTime > viewportBounds.maxTime) {
      return "right" /* OffScreenRight */;
    }
    return "fullyOffScreen" /* FullyOffScreen */;
  }
  function calculateInfiniteLineClip(p1, p2, viewport) {
    const timeDegenerate = viewport.minTime === viewport.maxTime;
    const dx = p2.timestamp - p1.timestamp;
    const dy = p2.price - p1.price;
    let t_enter = -Infinity;
    let t_exit = Infinity;
    if (dx === 0) {
      if (p1.timestamp < viewport.minTime || p1.timestamp > viewport.maxTime) {
        return [Infinity, -Infinity];
      }
    } else {
      if (timeDegenerate) {
        const t_single = (viewport.minTime - p1.timestamp) / dx;
        t_enter = Math.max(t_enter, t_single);
        t_exit = Math.min(t_exit, t_single);
      } else {
        let t1 = (viewport.minTime - p1.timestamp) / dx;
        let t2 = (viewport.maxTime - p1.timestamp) / dx;
        if (t1 > t2) {
          [t1, t2] = [t2, t1];
        }
        t_enter = Math.max(t_enter, t1);
        t_exit = Math.min(t_exit, t2);
      }
    }
    if (dy === 0) {
      if (p1.price < viewport.minPrice || p1.price > viewport.maxPrice) {
        return [Infinity, -Infinity];
      }
    } else {
      let t1 = (viewport.minPrice - p1.price) / dy;
      let t2 = (viewport.maxPrice - p1.price) / dy;
      if (t1 > t2) {
        [t1, t2] = [t2, t1];
      }
      t_enter = Math.max(t_enter, t1);
      t_exit = Math.min(t_exit, t2);
    }
    if (t_enter > t_exit) {
      return [Infinity, -Infinity];
    }
    return [t_enter, t_exit];
  }
  function getToolCullingState(points, tool, extendOptions, singlePointOrientation, cullingInfo, isAreaBased = false) {
    if (points.length === 0) {
      return "fullyOffScreen" /* FullyOffScreen */;
    }
    const viewportBounds = getViewportBounds(tool);
    if (!viewportBounds) {
      return "visible" /* Visible */;
    }
    if (isAreaBased) {
      const toolBounds2 = getToolBoundingBox(points);
      if (!toolBounds2) return "fullyOffScreen" /* FullyOffScreen */;
      const toolMinT = extendOptions?.left ? -Infinity : toolBounds2.minTime;
      const toolMaxT = extendOptions?.right ? Infinity : toolBounds2.maxTime;
      const overlapsTime = viewportBounds.maxTime >= toolMinT && viewportBounds.minTime <= toolMaxT;
      const overlapsPrice = viewportBounds.maxPrice >= toolBounds2.minPrice && viewportBounds.minPrice <= toolBounds2.maxPrice;
      if (overlapsTime && overlapsPrice) {
        return "visible" /* Visible */;
      }
      if (toolBounds2.minPrice > viewportBounds.maxPrice) return "top" /* OffScreenTop */;
      if (toolBounds2.maxPrice < viewportBounds.minPrice) return "bottom" /* OffScreenBottom */;
      if (toolMaxT < viewportBounds.minTime) return "left" /* OffScreenLeft */;
      if (toolMinT > viewportBounds.maxTime) return "right" /* OffScreenRight */;
      return "fullyOffScreen" /* FullyOffScreen */;
    }
    const hasExtensions = extendOptions && (extendOptions.left || extendOptions.right);
    const callTwoPointCuller = (pA, pB, extend) => {
      return getCullingStateWithExtensions([pA, pB], viewportBounds, extend);
    };
    if (points.length >= 3 && cullingInfo?.subSegments && extendOptions) {
      let isAnySegmentVisible = false;
      for (const [indexA, indexB] of cullingInfo.subSegments) {
        if (points[indexA] && points[indexB]) {
          if (callTwoPointCuller(points[indexA], points[indexB], extendOptions) === "visible" /* Visible */) {
            isAnySegmentVisible = true;
            break;
          }
        }
      }
      if (isAnySegmentVisible) {
        return "visible" /* Visible */;
      } else {
        return "fullyOffScreen" /* FullyOffScreen */;
      }
    }
    if (points.length === 1) {
      const p2 = points[0];
      const isLeftActive = extendOptions?.left ?? false;
      const isRightActive = extendOptions?.right ?? false;
      const orientation = singlePointOrientation;
      const isHorizontalLineActive = hasExtensions && (orientation?.horizontal ?? false);
      const isVerticalLineActive = hasExtensions && (orientation?.vertical ?? false);
      if (!isHorizontalLineActive && !isVerticalLineActive) {
        if (p2.timestamp >= viewportBounds.minTime && p2.timestamp <= viewportBounds.maxTime && p2.price >= viewportBounds.minPrice && p2.price <= viewportBounds.maxPrice) {
          return "visible" /* Visible */;
        }
        if (p2.price > viewportBounds.maxPrice) return "top" /* OffScreenTop */;
        if (p2.price < viewportBounds.minPrice) return "bottom" /* OffScreenBottom */;
        if (p2.timestamp < viewportBounds.minTime) return "left" /* OffScreenLeft */;
        if (p2.timestamp > viewportBounds.maxTime) return "right" /* OffScreenRight */;
        return "fullyOffScreen" /* FullyOffScreen */;
      }
      let isToolVisible = false;
      if (isHorizontalLineActive) {
        const isAlignedVertically = p2.price >= viewportBounds.minPrice && p2.price <= viewportBounds.maxPrice;
        if (isAlignedVertically) {
          if (isLeftActive && p2.timestamp >= viewportBounds.minTime) {
            isToolVisible = true;
          }
          if (isRightActive && p2.timestamp <= viewportBounds.maxTime) {
            isToolVisible = true;
          }
        }
      }
      if (isVerticalLineActive) {
        const isAlignedHorizontally = p2.timestamp >= viewportBounds.minTime && p2.timestamp <= viewportBounds.maxTime;
        if (isAlignedHorizontally) {
          isToolVisible = true;
        }
      }
      if (isToolVisible) {
        return "visible" /* Visible */;
      }
      if (p2.price > viewportBounds.maxPrice) return "top" /* OffScreenTop */;
      if (p2.price < viewportBounds.minPrice) return "bottom" /* OffScreenBottom */;
      if (p2.timestamp < viewportBounds.minTime) return "left" /* OffScreenLeft */;
      if (p2.timestamp > viewportBounds.maxTime) return "right" /* OffScreenRight */;
      return "fullyOffScreen" /* FullyOffScreen */;
    }
    if (points.length === 2) {
      if (!hasExtensions) {
        const toolBounds2 = getToolBoundingBox(points);
        if (!toolBounds2) return "visible" /* Visible */;
        if (toolBounds2.minPrice > viewportBounds.maxPrice) return "top" /* OffScreenTop */;
        if (toolBounds2.maxPrice < viewportBounds.minPrice) return "bottom" /* OffScreenBottom */;
        if (toolBounds2.maxTime < viewportBounds.minTime) return "left" /* OffScreenLeft */;
        if (toolBounds2.minTime > viewportBounds.maxTime) return "right" /* OffScreenRight */;
        return "visible" /* Visible */;
      }
      return callTwoPointCuller(points[0], points[1], extendOptions);
    }
    const toolBounds = getToolBoundingBox(points);
    if (!toolBounds) return "visible" /* Visible */;
    if (toolBounds.minPrice > viewportBounds.maxPrice) return "top" /* OffScreenTop */;
    if (toolBounds.maxPrice < viewportBounds.minPrice) return "bottom" /* OffScreenBottom */;
    if (toolBounds.maxTime < viewportBounds.minTime) return "left" /* OffScreenLeft */;
    if (toolBounds.minTime > viewportBounds.maxTime) return "right" /* OffScreenRight */;
    return "visible" /* Visible */;
  }

  // upstream/core/src/model/data-source.ts
  var DataSource = class {
    constructor() {
      /**
       * The API instance for the price scale this data source is currently bound to.
       * This can be the default price scale or a custom one.
       * @protected
       */
      this._priceScale = null;
      this._zorder = 0;
    }
    /**
     * Retrieves the current Z-order value, which determines the drawing layer of the tool's primitive.
     * @returns The Z-order index.
     */
    zorder() {
      return this._zorder;
    }
    /**
     * Sets the drawing layer of the tool's primitive.
     * @param zorder - The new Z-order index.
     * @returns void
     */
    setZorder(zorder) {
      this._zorder = zorder;
    }
    /**
     * Retrieves the API for the price scale this primitive is attached to.
     * @returns The `IPriceScaleApi` instance, or `null`.
     */
    priceScale() {
      return this._priceScale;
    }
    /**
     * Sets the API instance for the price scale.
     * @param priceScale - The `IPriceScaleApi` instance, or `null` to clear.
     * @returns void
     */
    setPriceScale(priceScale) {
      this._priceScale = priceScale;
    }
    /**
     * Checks if the data source is visible.
     * @returns Always returns `true` by default, but derived classes can override.
     */
    visible() {
      return true;
    }
    /**
     * Provides an array of views for labels drawn in the pane (not used by default).
     * @returns An empty array.
     */
    labelPaneViews() {
      return [];
    }
    /**
     * Provides an array of views for drawing content above the series data (not used by default).
     * @returns An empty array.
     */
    topPaneViews() {
      return [];
    }
    // This will point to IChartApiBase<any> in PriceDataSource
  };

  // upstream/core/src/model/price-data-source.ts
  var PriceDataSource = class extends DataSource {
    /**
     * Initializes the data source by storing the reference to the chart model.
     *
     * @param model - The `IChartApiBase` instance.
     */
    constructor(model) {
      super();
      this._model = model;
    }
    /**
     * Retrieves the chart model API instance.
     *
     * This implements the abstract `IDataSource.model()` contract.
     *
     * @returns The `IChartApiBase` instance.
     */
    model() {
      return this._model;
    }
  };

  // upstream/core/src/rendering/price-axis-view-renderer.ts
  var PriceAxisViewRenderer = class {
    /**
     * Initializes the renderer with the initial data payloads.
     *
     * @param data - The {@link PriceAxisViewRendererData} containing the text and visibility flags.
     * @param commonData - The {@link PriceAxisViewRendererCommonData} containing coordinate and base style information.
     */
    constructor(data, commonData) {
      this.setData(data, commonData);
    }
    /**
     * Updates the data used by the renderer.
     *
     * @param data - The new {@link PriceAxisViewRendererData}.
     * @param commonData - The new {@link PriceAxisViewRendererCommonData}.
     * @returns void
     */
    setData(data, commonData) {
      this._data = data;
      this._commonData = commonData;
    }
    /**
     * Draws the price axis label onto the canvas.
     *
     * This method calculates the final layout, applies pixel snapping, draws the background/border/tick mark,
     * and renders the text based on the provided alignment ('left'/'right').
     *
     * @param target - The {@link CanvasRenderingTarget2D} provided by Lightweight Charts.
     * @param rendererOptions - The {@link PriceAxisViewRendererOptions} for styling and dimensions.
     * @param textWidthCache - The {@link TextWidthCache} for accurate text measurement.
     * @param width - The total width of the Price Axis area in pixels.
     * @param align - The horizontal alignment of the axis ('left' for right scale, 'right' for left scale).
     * @returns void
     */
    draw(target, rendererOptions, textWidthCache, width, align) {
      if (!this._data.visible) {
        return;
      }
      target.useMediaCoordinateSpace(({ context: ctx, mediaSize }) => {
        const pixelRatio = mediaSize.width / width;
        ctx.font = rendererOptions.font;
        const tickSize = this._data.tickVisible || !this._data.moveTextToInvisibleTick ? rendererOptions.tickLength : 0;
        const horzBorder = rendererOptions.borderSize;
        const paddingTop = rendererOptions.paddingTop;
        const paddingBottom = rendererOptions.paddingBottom;
        const paddingInner = rendererOptions.paddingInner;
        const paddingOuter = rendererOptions.paddingOuter;
        const text = this._data.text;
        const textWidth = Math.ceil(textWidthCache.measureText(ctx, text));
        const baselineOffset = rendererOptions.baselineOffset;
        const totalHeight = rendererOptions.fontSize + paddingTop + paddingBottom;
        const halfHeight = Math.ceil(totalHeight * 0.5);
        const totalWidth = horzBorder + textWidth + paddingInner + paddingOuter + tickSize;
        let yMid = this._commonData.coordinate;
        if (this._commonData.fixedCoordinate) {
          yMid = this._commonData.fixedCoordinate;
        }
        yMid = Math.round(yMid);
        const yTop = yMid - halfHeight;
        const yBottom = yTop + totalHeight;
        const alignRight = align === "right";
        const xInside = alignRight ? width : 0;
        let xOutside = xInside;
        let xTick;
        let xText;
        ctx.lineWidth = 1;
        ctx.lineCap = "butt";
        if (text) {
          if (alignRight) {
            xOutside = xInside - totalWidth;
            xTick = xInside - tickSize;
            xText = xOutside + paddingOuter;
          } else {
            xOutside = xInside + totalWidth;
            xTick = xInside + tickSize;
            xText = xInside + horzBorder + tickSize + paddingInner;
          }
          const tickHeight = pixelRatio >= 1 ? 1 : 0.5;
          const horzBorderMedia = horzBorder;
          const xInsideMedia = alignRight ? width : 0;
          const yTopMedia = Math.round(yTop);
          const xOutsideMedia = Math.round(xOutside);
          const yMidMedia = Math.round(yMid);
          ctx.save();
          ctx.fillStyle = this._commonData.background;
          ctx.beginPath();
          ctx.moveTo(xInsideMedia, yTopMedia);
          ctx.lineTo(xOutsideMedia, yTopMedia);
          ctx.lineTo(xOutsideMedia, yBottom);
          ctx.lineTo(xInsideMedia, yBottom);
          ctx.fill();
          ctx.restore();
          ctx.fillStyle = this._data.borderColor;
          ctx.fillRect(alignRight ? xInsideMedia - horzBorderMedia : 0, yTopMedia, horzBorderMedia, yBottom - yTopMedia);
          if (this._data.tickVisible) {
            ctx.fillStyle = this._commonData.color;
            ctx.fillRect(xInsideMedia, yMidMedia, xTick - xInsideMedia, tickHeight);
          }
          ctx.textAlign = "left";
          ctx.fillStyle = this._commonData.color;
          ctx.fillText(text, xText, yBottom - paddingBottom - baselineOffset);
        }
      });
    }
    /**
     * Calculates the total pixel height required to draw the label.
     *
     * This height includes font size and vertical padding defined in the options.
     *
     * @param rendererOptions - The {@link PriceAxisViewRendererOptions} for dimensions.
     * @param useSecondLine - Flag to calculate height for a second line of text (not typically used for price labels).
     * @returns The calculated height in pixels, or 0 if the label is invisible.
     */
    height(rendererOptions, useSecondLine) {
      if (!this._data.visible) {
        return 0;
      }
      return rendererOptions.fontSize + rendererOptions.paddingTop + rendererOptions.paddingBottom;
    }
  };

  // upstream/core/src/views/price-axis-view.ts
  var PriceAxisView = class {
    // Flag to force and update
    /**
        * Initializes the Price Axis View.
        * 
        * @param ctor - Optional constructor for the renderer. Defaults to `PriceAxisViewRenderer`.
        */
    constructor(ctor) {
      // These objects hold the data that will be passed to the actual renderer.
      // We have one for the "axis label" itself and one for potential "pane-side labels".
      this._commonRendererData = {
        coordinate: 0,
        // Price coordinates on the axis
        color: "#FFF",
        // Text color (default white)
        background: "#000"
        // Background color of the label (default black)
      };
      this._axisRendererData = {
        text: "",
        visible: false,
        tickVisible: true,
        // Option to draw a small tick mark next to the label
        moveTextToInvisibleTick: false,
        // If tick is invisible, should text move away?
        borderColor: ""
        // Border color for the label box
      };
      this._paneRendererData = {
        text: "",
        visible: false,
        tickVisible: false,
        moveTextToInvisibleTick: true,
        borderColor: ""
      };
      // For labels drawn within the pane (e.g., custom price lines)
      this._invalidated = true;
      const RendererImpl = ctor || PriceAxisViewRenderer;
      this._axisRenderer = new RendererImpl(this._axisRendererData, this._commonRendererData);
      this._paneRenderer = new RendererImpl(this._paneRendererData, this._commonRendererData);
    }
    // -------------------------------------------------------------------
    // Implementation of IPriceAxisView / ISeriesPrimitiveAxisView methods
    // -------------------------------------------------------------------
    /**
        * Retrieves the text to be displayed on the axis label.
        * 
        * @returns The formatted price string.
        */
    text() {
      this._updateRendererDataIfNeeded();
      return this._axisRendererData.text;
    }
    /**
        * Retrieves the Y-coordinate for the label.
        * 
        * **Stacking Logic:** This method checks if a `fixedCoordinate` has been set by the 
        * `PriceAxisLabelStackingManager`. If so, it returns that shifted coordinate to prevent 
        * overlap. Otherwise, it returns the natural price-to-coordinate value.
        * 
        * @returns The Y-coordinate in pixels.
        */
    coordinate() {
      this._updateRendererDataIfNeeded();
      if (this._commonRendererData.fixedCoordinate !== void 0) {
        return this._commonRendererData.fixedCoordinate;
      }
      return this._commonRendererData.coordinate;
    }
    /**
        * Marks the view as invalid, forcing a data recalculation on the next access.
        */
    update() {
      this._invalidated = true;
    }
    /**
        * Measures the height required by the label.
        * 
        * It queries both the axis renderer and the pane renderer and returns the maximum height
        * to ensure sufficient space is reserved.
        * 
        * @param rendererOptions - Current styling options from the chart.
        * @param useSecondLine - Whether to account for a second line of text (default `false`).
        * @returns The height in pixels.
        */
    height(rendererOptions, useSecondLine = false) {
      return Math.max(
        this._axisRenderer.height(rendererOptions, useSecondLine),
        this._paneRenderer.height(rendererOptions, useSecondLine)
      );
    }
    /**
        * Retrieves the manually fixed Y-coordinate set by the Stacking Manager.
        * 
        * @returns The fixed coordinate, or `0` if unset (nominal type cast).
        */
    getFixedCoordinate() {
      return this._commonRendererData.fixedCoordinate || 0;
    }
    /**
        * Sets a manual Y-coordinate for this view.
        * 
        * This is called by the `PriceAxisLabelStackingManager` when it detects a collision
        * with another label.
        * 
        * @param value - The new Y-coordinate in pixels.
        */
    setFixedCoordinate(value) {
      this._commonRendererData.fixedCoordinate = value;
    }
    /**
        * Retrieves the text color for the label.
        * 
        * @returns A CSS color string.
        */
    textColor() {
      this._updateRendererDataIfNeeded();
      return this._commonRendererData.color;
    }
    /**
        * Retrieves the background color for the label.
        * 
        * @returns A CSS color string.
        */
    backColor() {
      this._updateRendererDataIfNeeded();
      return this._commonRendererData.background;
    }
    /**
        * Checks if the view is currently visible.
        * 
        * Returns `true` if either the main axis label or the pane-side label is set to visible.
        * 
        * @returns `true` if visible, `false` otherwise.
        */
    visible() {
      this._updateRendererDataIfNeeded();
      return this._axisRendererData.visible || this._paneRendererData.visible;
    }
    /**
        * Retrieves the renderer for the main axis label.
        * 
        * This method triggers a data update if the view is invalidated, applies the latest
        * data to the renderer instance, and returns it for drawing by the chart engine.
        * 
        * @returns The {@link IPriceAxisViewRenderer} for the axis.
        */
    getRenderer() {
      this._updateRendererDataIfNeeded();
      this._axisRenderer.setData(this._axisRendererData, this._commonRendererData);
      return this._axisRenderer;
    }
    /**
        * Retrieves the renderer for the pane-side label (e.g., text drawn inside the chart area near the axis).
        * 
        * @returns The {@link IPriceAxisViewRenderer} for the pane.
        */
    getPaneRenderer() {
      this._updateRendererDataIfNeeded();
      this._paneRenderer.setData(this._paneRendererData, this._commonRendererData);
      return this._paneRenderer;
    }
    // -------------------------------------------------------------------
    // Private helper to ensure data is fresh before rendering
    // -------------------------------------------------------------------
    /**
        * Internal helper to trigger data recalculation if the view is dirty.
        * 
        * It resets default visibility flags and colors before calling the abstract `_updateRendererData`.
        * 
        * **Note on Stacking:** This method intentionally does *not* reset `fixedCoordinate`. 
        * The fixed coordinate is managed exclusively by the concrete view's interaction with the 
        * `PriceAxisLabelStackingManager`, ensuring that stacking shifts persist across standard update cycles.
        * 
        * @private
        */
    _updateRendererDataIfNeeded() {
      if (this._invalidated) {
        this._axisRendererData.text = "";
        this._axisRendererData.visible = false;
        this._axisRendererData.tickVisible = true;
        this._axisRendererData.moveTextToInvisibleTick = false;
        this._axisRendererData.borderColor = "";
        this._paneRendererData.text = "";
        this._paneRendererData.visible = false;
        this._paneRendererData.tickVisible = false;
        this._paneRendererData.moveTextToInvisibleTick = true;
        this._paneRendererData.borderColor = "";
        this._commonRendererData.coordinate = 0;
        this._commonRendererData.color = "#FFF";
        this._commonRendererData.background = "#000";
        this._updateRendererData(this._axisRendererData, this._paneRendererData, this._commonRendererData);
        this._invalidated = false;
      }
    }
  };

  // upstream/core/src/views/line-tool-price-axis-label-view.ts
  var LineToolPriceAxisLabelView = class extends PriceAxisView {
    /**
        * Initializes the price axis label view.
        * 
        * @param tool - The parent line tool instance.
        * @param pointIndex - The index of the point in the tool's data array that this label represents.
        * @param chart - The chart API instance.
        * @param priceAxisLabelStackingManager - The manager instance to register this label with for collision resolution.
        */
    constructor(tool, pointIndex, chart, priceAxisLabelStackingManager) {
      super();
      // NEW: Store the fixed coordinate provided by the stacking manager
      this._fixedCoordinate = void 0;
      this._isRegistered = false;
      this._tool = tool;
      this._pointIndex = pointIndex;
      this._chart = chart;
      this._priceAxisLabelStackingManager = priceAxisLabelStackingManager;
    }
    /**
     * Retrieves the index of the point this label is associated with.
     * 
     * Used primarily by the {@link PriceAxisLabelStackingManager} to generate a unique ID 
     * for this label (e.g., `ToolID-pIndex`).
     * 
     * @returns The zero-based point index.
     */
    getPointIndex() {
      return this._pointIndex;
    }
    /**
     * Callback method used by the {@link PriceAxisLabelStackingManager} to update the label's vertical position.
     * 
     * If the stacking manager detects a collision, it calls this method with a new, adjusted Y-coordinate.
     * This method then triggers an immediate chart update to ensure the label is drawn at the new position
     * in the same render frame, preventing visual jitter.
     * 
     * @param coordinate - The calculated collision-free Y-coordinate, or `undefined` to use the natural position.
     */
    setFixedCoordinateFromManager(coordinate) {
      if (this._fixedCoordinate !== coordinate) {
        this._fixedCoordinate = coordinate;
        this.update();
        this._tool._triggerChartUpdate();
      }
    }
    /**
     * The core logic for updating the renderer's state.
     * 
     * This method performs the following tasks:
     * 1. Validates the existence of logical points and API references.
     * 2. Determines interaction-based visibility (excluding hover states).
     * 3. Registers the label with the PriceAxisLabelStackingManager for collision resolution.
     * 4. Configures the final renderer data with high-contrast colors and formatted price strings.
     * 
     * @param axisRendererData - The data object for the main axis label.
     * @param paneRendererData - The data object for any pane-side rendering (unused).
     * @param commonData - Shared data (coordinates, colors) between axis and pane renderers.
     */
    _updateRendererData(axisRendererData, paneRendererData, commonData) {
      commonData.fixedCoordinate = this._fixedCoordinate;
      axisRendererData.visible = false;
      paneRendererData.visible = false;
      const toolOptions = this._tool.options();
      const priceScaleApi = this._tool.priceScale();
      const series = this._tool.getSeries();
      const point = this._tool.getPoint(this._pointIndex);
      const labelId = this._tool.id() + "-p" + this._pointIndex;
      if (this._tool.isCulled()) {
        if (this._isRegistered) {
          this._priceAxisLabelStackingManager.unregisterLabel(labelId);
          this._isRegistered = false;
          this.setFixedCoordinateFromManager(void 0);
        }
        return;
      }
      const isToolActive = this._tool.isSelected() || this._tool.isEditing() || this._tool.isCreating();
      const isLabelVisuallyActive = toolOptions.priceAxisLabelAlwaysVisible || isToolActive;
      const isStructurallyValid = toolOptions.visible && toolOptions.showPriceAxisLabels && isLabelVisuallyActive && point && isFinite(point.price) && priceScaleApi && series;
      if (!isStructurallyValid) {
        if (this._isRegistered) {
          this._priceAxisLabelStackingManager.unregisterLabel(labelId);
          this._isRegistered = false;
          this.setFixedCoordinateFromManager(void 0);
        }
        return;
      }
      const backgroundColor = this._tool.priceAxisLabelColor();
      commonData.coordinate = series.priceToCoordinate(point.price);
      const layoutOptions = this._chart.options().layout;
      const priceScaleOptions = priceScaleApi.options();
      const currentRendererOptions = {
        font: `${layoutOptions.fontSize}px ${layoutOptions.fontFamily}`,
        fontFamily: layoutOptions.fontFamily,
        color: layoutOptions.textColor,
        fontSize: layoutOptions.fontSize,
        baselineOffset: Math.round(layoutOptions.fontSize / 10),
        borderSize: priceScaleOptions.borderVisible ? 1 : 0,
        paddingBottom: Math.floor(layoutOptions.fontSize / 3.5),
        paddingTop: Math.floor(layoutOptions.fontSize / 3.5),
        paddingInner: Math.max(Math.ceil(layoutOptions.fontSize / 2 - (priceScaleOptions.ticksVisible ? 4 : 0) / 2), 0),
        paddingOuter: Math.ceil(layoutOptions.fontSize / 2 + (priceScaleOptions.ticksVisible ? 4 : 0) / 2),
        tickLength: priceScaleOptions.ticksVisible ? 4 : 0
      };
      let labelHeight = 16;
      try {
        const textToMeasure = series.priceFormatter().format(point.price) || "0";
        const tempRendererData = { text: textToMeasure, visible: true, tickVisible: false };
        const tempCommonData = { coordinate: 0, background: "black", color: "white" };
        const tempRenderer = new PriceAxisViewRenderer(tempRendererData, tempCommonData);
        labelHeight = tempRenderer.height(currentRendererOptions, false);
      } catch (e2) {
      }
      this._priceAxisLabelStackingManager.registerLabel({
        id: labelId,
        toolId: this._tool.id(),
        originalCoordinate: commonData.coordinate,
        height: labelHeight,
        setFixedCoordinate: (coord) => this.setFixedCoordinateFromManager(coord),
        isVisible: () => true
        // Already checked structural validity
      });
      this._isRegistered = true;
      if (backgroundColor !== null) {
        const colors = generateContrastColors(backgroundColor);
        commonData.background = colors.background;
        commonData.color = colors.foreground;
        axisRendererData.text = series.priceFormatter().format(point.price);
        axisRendererData.borderColor = colors.background;
        axisRendererData.visible = true;
      } else {
        axisRendererData.visible = false;
      }
    }
  };

  // upstream/core/src/views/line-tool-time-axis-label-view.ts
  var LineToolTimeAxisLabelView = class {
    /**
        * Initializes the time axis label view.
        * 
        * @param tool - The parent line tool instance.
        * @param pointIndex - The index of the point in the tool's data array that this label represents.
        * @param chart - The chart API instance (used for time scale access and formatting).
        */
    constructor(tool, pointIndex, chart) {
      this._rendererData = {
        visible: false,
        background: "#4c525e",
        // Default background, will be overridden
        color: "white",
        // Default text color, will be overridden
        text: "",
        width: 0,
        // Will be filled by updateImpl
        coordinate: 0
        // X-coordinate will be filled by updateImpl
      };
      this._invalidated = true;
      this._tool = tool;
      this._pointIndex = pointIndex;
      this._chart = chart;
      this._timeScale = chart.timeScale();
      this._renderer = new TimeAxisViewRenderer();
    }
    // -------------------------------------------------------------------
    // Implementation of ITimeAxisView / ISeriesPrimitiveAxisView methods
    // -------------------------------------------------------------------
    /**
        * Marks the view as invalidated.
        * 
        * This signals that the internal data (text, coordinate, color) needs to be recalculated 
        * before the next render cycle. This is typically called when the tool moves or options change.
        */
    update() {
      this._invalidated = true;
    }
    /**
        * Retrieves the renderer responsible for drawing the label.
        * 
        * This method ensures the renderer's data is up-to-date by triggering a recalculation 
        * (`_updateImpl`) if the view is invalidated.
        * 
        * @returns The {@link ITimeAxisViewRenderer} instance.
        */
    getRenderer() {
      this._updateRendererDataIfNeeded();
      this._renderer.setData(this._rendererData);
      return this._renderer;
    }
    /**
        * Retrieves the formatted text content for the label.
        * 
        * @returns The formatted date/time string based on the chart's localization settings.
        */
    text() {
      this._updateRendererDataIfNeeded();
      return this._rendererData.text;
    }
    /**
        * Retrieves the X-coordinate of the label's center.
        * 
        * @returns The screen coordinate in pixels.
        */
    coordinate() {
      this._updateRendererDataIfNeeded();
      return this._rendererData.coordinate;
    }
    /**
        * Retrieves the text color.
        * 
        * @returns A CSS color string (usually calculated for high contrast against the background).
        */
    textColor() {
      this._updateRendererDataIfNeeded();
      return this._rendererData.color;
    }
    /**
        * Retrieves the background color of the label tag.
        * 
        * @returns A CSS color string (derived from the tool's styling options).
        */
    backColor() {
      this._updateRendererDataIfNeeded();
      return this._rendererData.background;
    }
    /**
        * Checks if the label should be currently visible.
        * 
        * Visibility depends on:
        * 1. The tool's global visibility.
        * 2. The `showTimeAxisLabels` option.
        * 3. The tool's interaction state (selected/hovered) vs. `timeAxisLabelAlwaysVisible`.
        * 
        * @returns `true` if the label should be drawn.
        */
    visible() {
      this._updateRendererDataIfNeeded();
      return this._rendererData.visible;
    }
    /**
        * Calculates the required height of the label in the time scale area.
        * 
        * This delegates to the renderer's measurement logic to ensure consistency.
        * 
        * @param rendererOptions - Current styling options for the time axis.
        * @returns The height in pixels.
        */
    height(rendererOptions) {
      return this._renderer.height(rendererOptions);
    }
    // -------------------------------------------------------------------
    // Private/Protected helper methods for updating data
    // -------------------------------------------------------------------
    /**
        * Internal helper to trigger data recalculation only if the view is dirty.
        * 
        * @private
        */
    _updateRendererDataIfNeeded() {
      if (this._invalidated) {
        this._updateImpl();
        this._invalidated = false;
      }
    }
    /**
     * Synchronizes the internal state of the time axis label with the tool's current logical position.
     * 
     * This method acts as the data-preparation engine for the renderer. It performs 
     * visibility arbitration, tiered text formatting (matching chart localization), 
     * high-contrast color generation, and coordinate mapping.
     * 
     * ### Sub-Pixel Accuracy
     * This view utilizes fractional logical index interpolation to ensure that labels 
     * do not "jump" between candles on higher timeframes. By calculating visual positions 
     * manually via neighbor-probing, it avoids native API limitations that would otherwise 
     * cause labels to stick to the left edge of the screen.
     * 
     * @private
     * @returns void
     */
    _updateImpl() {
      const data = this._rendererData;
      data.visible = false;
      data.text = "";
      data.coordinate = 0;
      if (this._tool.isCulled()) {
        return;
      }
      const toolOptions = this._tool.options();
      const isToolActive = this._tool.isSelected() || this._tool.isEditing() || this._tool.isCreating();
      if (!toolOptions.visible || !toolOptions.showTimeAxisLabels || !(toolOptions.timeAxisLabelAlwaysVisible || isToolActive)) {
        return;
      }
      const point = this._tool.getPoint(this._pointIndex);
      if (!point || !isFinite(point.timestamp)) {
        return;
      }
      const timeAsHorzScaleItem = point.timestamp;
      const pluginFormatter = this._tool.coreApi().getTimeFormatter();
      const chartFormatter = this._chart.options().localization.timeFormatter;
      if (pluginFormatter) {
        data.text = pluginFormatter(timeAsHorzScaleItem);
      } else if (chartFormatter) {
        data.text = chartFormatter(timeAsHorzScaleItem);
      } else {
        const internalHorzItem = this._tool.horzScaleBehavior.convertHorzItemToInternal(timeAsHorzScaleItem);
        data.text = this._tool.horzScaleBehavior.formatHorzItem(internalHorzItem);
      }
      const backgroundColor = this._tool.timeAxisLabelColor();
      if (backgroundColor === null) return;
      const colors = generateContrastColors(backgroundColor);
      data.background = colors.background;
      data.color = colors.foreground;
      if (this._timeScale.getVisibleLogicalRange() === null) return;
      const interpolatedLogicalIndex = interpolateLogicalIndexFromTime(
        this._chart,
        this._tool.getSeries(),
        timeAsHorzScaleItem
      );
      if (interpolatedLogicalIndex === null) return;
      const finalX = logicalIndexToCoordinate(this._timeScale, interpolatedLogicalIndex);
      if (finalX === null || !isFinite(finalX) || isNaN(finalX)) {
        return;
      }
      data.coordinate = finalX;
      data.width = this._timeScale.width();
      data.visible = true;
    }
  };

  // upstream/core/src/model/base-line-tool.ts
  var BaseLineTool = class extends PriceDataSource {
    /**
     * Initializes the Base Line Tool instance.
     *
     * Sets up core references, assigns the unique ID, and creates the persistent Price and Time Axis View instances
     * based on the tool's required `pointsCount`.
     *
     * @param coreApi - The core plugin instance.
     * @param chart - The chart API instance.
     * @param series - The series API instance this tool is attached to.
     * @param horzScaleBehavior - The horizontal scale behavior for time conversion utilities.
     * @param finalOptions - The complete and final configuration options for the tool instance.
     * @param points - Initial array of logical points.
     * @param toolType - The specific string identifier for the tool.
     * @param pointsCount - The fixed number of points this tool requires (`-1` for unbounded).
     * @param priceAxisLabelStackingManager - The manager for label collision resolution.
     */
    constructor(coreApi, chart, series, horzScaleBehavior, finalOptions, points = [], toolType, pointsCount, priceAxisLabelStackingManager) {
      super(chart);
      // Storage for axis view instances
      this._priceAxisLabelViews = [];
      this._timeAxisLabelViews = [];
      this._overrideCursor = null;
      this._options = {};
      this._paneViews = [];
      // Interaction state
      this._selected = false;
      this._hovered = false;
      this._editing = false;
      this._creating = false;
      this._lastPoint = null;
      this._editedPointIndex = null;
      this._currentPoint = new Point(0, 0);
      this._isDestroying = false;
      /**
       * Internal flag indicating if the tool is currently positioned off-screen.
       * @private
       */
      this._isCulled = false;
      this._attachedPane = null;
      this._id = randomHash();
      this._coreApi = coreApi;
      this._chart = chart;
      this._series = series;
      this._horzScaleBehavior = horzScaleBehavior;
      this._points = points;
      this._creating = points.length === 0;
      this.toolType = toolType;
      this.pointsCount = pointsCount;
      this._priceAxisLabelStackingManager = priceAxisLabelStackingManager;
      this._setupOptions(finalOptions);
      if (this._options.magnetThreshold === void 0) {
        this._options.magnetThreshold = 0;
      }
      if (this.pointsCount !== -1) {
        for (let i = 0; i < this.pointsCount; i++) {
          this._priceAxisLabelViews[i] = new LineToolPriceAxisLabelView(this, i, this._chart, this._priceAxisLabelStackingManager);
          this._timeAxisLabelViews[i] = new LineToolTimeAxisLabelView(this, i, this._chart);
        }
      }
    }
    /**
     * Calculates whether the tool is currently visible within the chart's viewport.
     * 
     * ### The "Calculate Once, Use Everywhere" Pattern
     * This method is the central point for the tool's geometric visibility logic (Culling). 
     * It is called automatically by {@link updateAllViews} before any rendering occurs.
     * 
     * ### Why implement this?
     * 1. **Performance:** By determining if a tool is off-screen before drawing, we avoid 
     *    expensive canvas operations and coordinate math in the Views.
     * 2. **Synchronization:** Storing the result in the Model ensures that the Main Pane, 
     *    the Price Axis, and the Time Axis all "agree" on whether they should be visible. 
     *    This prevents bugs like a label showing up for a tool that isn't on screen.
     * 
     * ### Implementation Guide
     * Concrete subclasses should override this method and use the `getToolCullingState` utility. 
     * You must pass the specific geometric "quirks" of your tool (e.g., if it's 
     * infinite horizontally like a Horizontal Line, or has Rays/Extensions).
     * 
     * **Important:** Your implementation must end by calling {@link _setIsCulled} with the result.
     * 
     * @example
     * ```ts
     * protected override updateCullingState(): void {
     *     const result = getToolCullingState(this.points(), this, this.options().line.extend);
     *     this._setIsCulled(result !== OffScreenState.Visible);
     * }
     * ```
     * 
     * @protected
     * @returns void
     */
    updateCullingState() {
    }
    /**
     * Provides an array of price axis view components to Lightweight Charts for rendering the tool's labels.
     *
     * This implementation wraps the internal `_priceAxisLabelViews` array.
     *
     * @returns A readonly array of {@link IPriceAxisView} components.
     */
    priceAxisViews() {
      if (this._isDestroying) return [];
      const views = [...this._priceAxisLabelViews];
      return views;
    }
    /**
     * Provides an array of time axis view components to Lightweight Charts for rendering the tool's labels.
     *
     * This implementation wraps the internal `_timeAxisLabelViews` array.
     *
     * @returns A readonly array of {@link ITimeAxisView} components.
     */
    timeAxisViews() {
      if (this._isDestroying) return [];
      const views = [...this._timeAxisLabelViews];
      return views;
    }
    /**
     * Temporarily overrides the cursor style displayed over the chart pane, bypassing normal hover detection.
     *
     * This is typically used by the {@link InteractionManager} during an active drag or edit gesture
     * to ensure the cursor stays consistent (e.g., `grabbing`) regardless of where the mouse moves.
     *
     * @param cursor - The {@link PaneCursorType} to enforce, or `null` to revert to default behavior.
     */
    setOverrideCursor(cursor) {
      this._overrideCursor = cursor;
    }
    /**
     * The public hit-test method required by the Lightweight Charts `ISeriesPrimitive` interface.
     *
     * This method acts as an adapter, calling `_internalHitTest` and converting its internal
     * result (`HitTestResult`) into the required LWC `PrimitiveHoveredItem` format, including
     * cursor determination and Z-order.
     *
     * @param x - The X coordinate from Lightweight Charts (in pixels).
     * @param y - The Y coordinate from Lightweight Charts (in pixels).
     * @returns A `PrimitiveHoveredItem` if the tool is hit, otherwise `null`.
     */
    hitTest(x2, y2) {
      if (this._overrideCursor) {
        return {
          externalId: this.id(),
          zOrder: "normal",
          cursorStyle: this._overrideCursor
        };
      }
      if (!this.options().editable) {
        const ourX2 = x2;
        const ourY2 = y2;
        const internalResult2 = this._internalHitTest(ourX2, ourY2);
        if (internalResult2 !== null) {
          return {
            externalId: this.id(),
            zOrder: "normal",
            cursorStyle: this.options().notEditableCursor || "not-allowed" /* NotAllowed */
          };
        }
        return null;
      }
      const ourX = x2;
      const ourY = y2;
      const internalResult = this._internalHitTest(ourX, ourY);
      if (internalResult === null) {
        return null;
      }
      const hitData = internalResult.data();
      let cursorStyle = "default" /* Default */;
      if (hitData?.suggestedCursor) {
        cursorStyle = hitData.suggestedCursor;
      } else {
        const options = this.options();
        switch (internalResult.type()) {
          case 3 /* MovePointBackground */:
            cursorStyle = options.defaultDragCursor || "grabbing" /* Grabbing */;
            break;
          case 2 /* MovePoint */:
          case 1 /* Regular */:
            cursorStyle = options.defaultHoverCursor || "pointer" /* Pointer */;
            break;
          case 4 /* ChangePoint */:
            cursorStyle = "nwse-resize" /* DiagonalNwSeResize */;
            break;
          default:
            cursorStyle = "default" /* Default */;
            break;
        }
      }
      return {
        externalId: this.id(),
        // Return the unique ID of the tool
        zOrder: "normal",
        // Default zOrder for line tools
        cursorStyle
        // NEW: Use the determined cursorStyle
      };
    }
    /**
     * Lifecycle hook called by Lightweight Charts when the primitive is first attached to a series.
     *
     * This method finalizes the setup by acquiring necessary runtime references:
     * the `IPriceScaleApi`, the `requestUpdate` callback, and the {@link IPaneApi} reference.
     *
     * @param param - The parameters provided by Lightweight Charts upon attachment.
     * @returns void
     */
    attached(param) {
      this._chart = param.chart;
      this._series = param.series;
      this.setPriceScale(param.series.priceScale());
      this._requestUpdate = param.requestUpdate;
      this._horzScaleBehavior = param.horzScaleBehavior;
      this._attachedPane = this._chart.panes().find((p2) => {
        return p2.getSeries().some((s) => s === this._series);
      }) || null;
      if (!this._attachedPane) {
        console.warn(`[BaseLineTool] Tool ${this.id()} attached to a series not found in any pane. This primitive relies on IPaneApi access.`);
      }
      for (const pv of this._paneViews) {
        if (pv.updateSeries) {
          pv.updateSeries(param.series);
        }
      }
    }
    /**
     * Lifecycle hook called by Lightweight Charts when the primitive is detached from a series.
     *
     * This performs crucial cleanup by nullifying references to external Lightweight Charts API objects
     * (chart, series, pane, etc.) to prevent memory leaks and stale closures.
     *
     * @returns void
     */
    detached() {
      this._chart = null;
      this._series = null;
      this._horzScaleBehavior = null;
      this._attachedPane = null;
      this._requestUpdate = null;
    }
    /**
     * Returns the {@link IPaneApi} instance to which this tool is currently attached.
     *
     * This reference is required for internal operations like detaching the tool primitive.
     *
     * @returns The {@link IPaneApi} for the attached pane.
     * @throws An error if the tool has not been successfully attached to a series/pane yet.
     */
    getPane() {
      if (!this._attachedPane) {
        throw new Error(`Tool ${this.id()} is not attached to a pane. 'attached()' might not have been called or ran into an issue.`);
      }
      return this._attachedPane;
    }
    // #region Public API for managing tool state & properties
    /**
     * Retrieves the unique string identifier for this tool instance.
     *
     * @returns The unique ID.
     */
    id() {
      return this._id;
    }
    /**
     * Sets a specific unique ID for this tool instance.
     *
     * This is primarily used during programmatic creation via {@link LineToolsCorePlugin.createOrUpdateLineTool}
     * to ensure a user-defined ID is preserved.
     *
     * @param id - The unique string ID to assign.
     * @returns void
     */
    setId(id) {
      this._id = id;
    }
    /**
     * Checks if the tool is currently in the selected state.
     *
     * The selected state typically enables anchor handles and border highlighting.
     *
     * @returns `true` if selected, `false` otherwise.
     */
    isSelected() {
      return this._selected;
    }
    /**
     * Checks if the mouse cursor is currently hovering over the tool.
     *
     * The hovered state often triggers a temporary visual change, like a different border color.
     *
     * @returns `true` if hovered, `false` otherwise.
     */
    isHovered() {
      return this._hovered;
    }
    /**
     * Checks if the tool is currently being actively edited (i.e., an anchor point is being dragged).
     *
     * The editing state is distinct from being merely selected.
     *
     * @returns `true` if an anchor is being dragged, `false` otherwise.
     */
    isEditing() {
      return this._editing;
    }
    /**
     * Checks if the tool is currently in the process of being created by user interaction.
     *
     * The creating state is active from the moment the tool is initiated until its final point is placed.
     *
     * @returns `true` if in creation mode, `false` otherwise.
     */
    isCreating() {
      return this._creating;
    }
    /**
     * Checks if the tool is currently culled (off-screen).
     * 
     * When a tool is culled, its pane renderers and axis labels should typically 
     * be hidden to optimize performance and prevent visual clutter.
     * 
     * @returns `true` if culled, `false` if visible.
     */
    isCulled() {
      return this._isCulled;
    }
    /**
     * Updates the internal culling state.
     * 
     * @param culled - The new culling state.
     * @protected
     */
    _setIsCulled(culled) {
      this._isCulled = culled;
    }
    /**
     * Sets the tool's selection state and triggers a view update to reflect the change.
     *
     * @param selected - The new selection state (`true` to select, `false` to deselect).
     * @returns void
     */
    setSelected(selected) {
      this._selected = selected;
      this.updateAllViews();
      this._requestUpdate?.();
    }
    /**
     * Sets the tool's hovered state and triggers a view update if the state changes.
     *
     * @param hovered - The new hover state.
     * @returns void
     */
    setHovered(hovered) {
      this._hovered = hovered;
      this.updateAllViews();
      this._requestUpdate?.();
    }
    /**
     * Sets the tool's editing state (active drag is in progress).
     *
     * This typically happens when the user clicks down on an anchor and moves beyond the drag threshold.
     *
     * @param editing - The new editing state.
     * @returns void
     */
    setEditing(editing) {
      this._editing = editing;
      this.updateAllViews();
      this._requestUpdate?.();
    }
    /**
     * Sets the tool's creation state.
     *
     * This is used internally by the {@link InteractionManager} to track which tool instance
     * is currently accepting new points from user clicks.
     *
     * @param creating - The new creation state.
     * @returns void
     */
    setCreating(creating) {
      this._creating = creating;
    }
    /**
     * Returns the index of the anchor point currently being dragged/edited.
     *
     * @returns The zero-based index of the dragged point, or `null` if `isEditing` is false.
     */
    editedPointIndex() {
      return this._editing ? this._editedPointIndex : null;
    }
    /**
     * Sets the index of the anchor point that is currently the target of an editing drag.
     *
     * @param index - The index of the point, or `null` to clear the reference.
     * @returns void
     */
    setEditedPointIndex(index) {
      this._editedPointIndex = index;
    }
    /**
     * Retrieves the last known screen coordinates of the mouse cursor over the chart.
     *
     * This point is continuously updated by the {@link InteractionManager} and is used by renderers
     * (like the anchor renderer) to draw effects relative to the mouse position (e.g., hover halo).
     *
     * @returns A {@link Point} object with the current mouse screen coordinates.
     */
    currentPoint() {
      return this._currentPoint;
    }
    /**
     * Sets the last known screen coordinates of the mouse cursor.
     *
     * @param point - The new screen coordinate point.
     * @returns void
     */
    setCurrentPoint(point) {
      this._currentPoint = point;
    }
    /**
     * Retrieves the full list of points used for drawing the tool.
     *
     * This list includes both the permanent, committed points (`_points`) and, if the tool is in
     * creation mode, the single temporary "ghost" point (`_lastPoint`) currently following the cursor.
     *
     * @returns A composite array of {@link LineToolPoint}s.
     */
    points() {
      const points = [...this._points, ...this._lastPoint ? [this._lastPoint] : []];
      return this.pointsCount === -1 ? points : points.slice(0, this.pointsCount);
    }
    /**
     * Retrieves the single temporary "ghost" point used for live preview during tool creation.
     *
     * @returns The last calculated {@link LineToolPoint} of the mouse position, or `null`.
     */
    getLastPoint() {
      return this._lastPoint;
    }
    /**
     * Sets or clears the temporary "ghost" point.
     *
     * Used during the tool creation process to show a live preview that follows the user's mouse.
     * Setting this immediately calls `_triggerChartUpdate`.
     *
     * @param point - The temporary {@link LineToolPoint}, or `null` to clear it.
     * @returns void
     */
    setLastPoint(point) {
      this._lastPoint = point;
      this._triggerChartUpdate();
    }
    /**
     * Overwrites the entire array of permanent points defining the tool's geometry.
     *
     * This method is called during programmatic updates or when the entire tool is translated (moved).
     *
     * @param points - The new array of {@link LineToolPoint}s.
     * @returns void
     */
    setPoints(points) {
      this._points = points;
    }
    /**
     * Adds a new, permanent {@link LineToolPoint} to the end of the tool's point array.
     *
     * This is called by the {@link InteractionManager} when a user performs a click to commit a new point during creation.
     *
     * @param point - The {@link LineToolPoint} to add.
     * @returns void
     */
    addPoint(point) {
      this._points.push(point);
    }
    /**
     * Retrieves a permanent point from the internal array by its index.
     *
     * @param index - The zero-based index of the point.
     * @returns The requested {@link LineToolPoint}, or `null` if the index is out of bounds.
     */
    getPoint(index) {
      return this._points[index] || null;
    }
    /**
     * Updates a specific permanent point in the internal array with new logical coordinates.
     *
     * This method is called during editing (resizing) of a specific anchor point.
     *
     * @param index - The index of the point to modify.
     * @param point - The new {@link LineToolPoint} coordinates.
     * @returns void
     */
    setPoint(index, point) {
      if (this._points[index]) {
        this._points[index] = point;
      }
    }
    /**
     * Returns the number of permanently committed points currently defining the tool.
     *
     * This count excludes any temporary "ghost" point and is used by the {@link InteractionManager}
     * to decide the index of the next point to add.
     *
     * @returns The number of permanent points.
     */
    getPermanentPointsCount() {
      return this._points.length;
    }
    /**
     * Retrieves the complete and final configuration options object for this tool instance.
     *
     * This includes both the {@link LineToolOptionsCommon} and the tool-specific options.
     *
     * @returns The full options object.
     */
    options() {
      return this._options;
    }
    /**
     * Deeply merges a partial set of new options into the tool's current configuration.
     *
     * This is the core method for updating the tool's appearance programmatically. It automatically
     * triggers a full view update and a chart redraw after the merge is complete.
     *
     * @param options - A deep partial of the tool's options structure containing changes to be merged.
     * @returns void
     */
    applyOptions(options) {
      merge(this._options, options);
      this.updateAllViews("options");
      this._requestUpdate?.();
    }
    /**
     * Checks if the tool has acquired its minimum required number of permanent points.
     *
     * For bounded tools (`pointsCount > 0`), this returns true if `_points.length` meets `pointsCount`.
     * For unbounded tools (`pointsCount === -1`), this check typically passes early, deferring finalization to `getFinalizationMethod`.
     *
     * @returns `true` if the tool is ready to exit creation mode, `false` otherwise.
     */
    isFinished() {
      return this._points.length >= this.pointsCount;
    }
    /**
     * Attempts to transition the tool out of the `creating` state and into the `selected` state.
     *
     * This is called by the {@link InteractionManager} after a point is added. If `isFinished()` is true,
     * the creation state is reset, the selected state is set, and views are updated.
     *
     * @returns void
     */
    tryFinish() {
      if (this.isFinished()) {
        this._creating = false;
        this._editing = false;
        this.setSelected(true);
        this.updateAllViews();
        this._requestUpdate?.();
      }
    }
    /**
     * Generates the complete, serializable {@link LineToolExport} object representing the tool's current state.
     *
     * This is the fundamental data output used for API responses, event payloads, and state persistence.
     *
     * @returns The full export data object.
     */
    getExportData() {
      return {
        id: this.id(),
        toolType: this.toolType,
        points: this.points(),
        options: this.options()
      };
    }
    // #endregion
    // #region ISeriesPrimitive implementation
    /**
     * Provides an array of pane view components to Lightweight Charts for rendering the tool's body.
     *
     * This implements the `ISeriesPrimitive` contract.
     *
     * @returns A readonly array of {@link IPaneView} components.
     */
    paneViews() {
      if (this._isDestroying) {
        return [];
      }
      return this._paneViews;
    }
    /**
     * Signals that all associated view components (pane, price axis, time axis) need to update their internal data and caches.
     *
     * This method automatically triggers the synchronous update of the {@link PriceAxisLabelStackingManager}
     * to ensure correct vertical placement of labels before the next render.
     * 
     * @param updateType - Optional hint about what changed ('data', 'options', etc.) to assist views with optimized cache clearing.
     * @returns void
     */
    updateAllViews(updateType) {
      this.updateCullingState();
      this._paneViews.forEach((view) => view.update(updateType));
      if (this.pointsCount === -1) {
      }
      this._priceAxisLabelViews.forEach((view) => view.update());
      this._timeAxisLabelViews.forEach((view) => view.update());
      this._priceAxisLabelStackingManager.updateStacking();
    }
    /**
     * Retrieves the color that should be used for the price axis label background.
     *
     * Concrete tools should override this to return a dynamic color based on the tool's current state (e.g., color of P0).
     *
     * @returns A color string (e.g., '#FF0000') or `null` if the label should not be visible.
     */
    priceAxisLabelColor() {
      return "#2962FF";
    }
    /**
     * Retrieves the color that should be used for the time axis label background.
     *
     * Concrete tools should override this to return a dynamic color based on the tool's current state (e.g., color of P0).
     *
     * @returns A color string (e.g., '#FF0000') or `null` if the label should not be visible.
     */
    timeAxisLabelColor() {
      return "#2962FF";
    }
    /**
     * Retrieves the Lightweight Charts Series API instance this tool is attached to.
     *
     * @returns The `ISeriesApi` instance.
     * @throws An error if the series has not been attached (e.g., in `detached` state).
     */
    getSeries() {
      if (!this._series) {
        throw new Error(`Series not attached to tool ${this.id()}.`);
      }
      return this._series;
    }
    /**
     * Retrieves the Lightweight Charts Chart API instance associated with this tool.
     *
     * @returns The `IChartApiBase` instance.
     * @throws An error if the chart API is not available.
     */
    getChart() {
      if (!this._chart) {
        throw new Error("Chart API not available. Tool might not be attached.");
      }
      return this._chart;
    }
    /**
     * Retrieves the chart's horizontal scale behavior instance.
     *
     * This object is critical for correctly converting time values (`Time`, `UTCTimestamp`, etc.)
     * to and from the generic `HorzScaleItem` type used by Lightweight Charts.
     *
     * @returns The `IHorzScaleBehavior` instance.
     * @throws An error if the scale behavior is not attached.
     */
    get horzScaleBehavior() {
      if (!this._horzScaleBehavior) {
        throw new Error(`Horizontal Scale Behavior not attached to tool ${this.id()}.`);
      }
      return this._horzScaleBehavior;
    }
    /**
     * Retrieves the reference to the main Core Plugin instance.
     * 
     * This allows views and sub-components to access global plugin settings 
     * like custom formatters or snapping configurations.
     * 
     * @returns The {@link LineToolsCorePlugin} instance.
     */
    coreApi() {
      return this._coreApi;
    }
    // #endregion
    // #region Utilities for subclasses
    /**
     * Transforms a logical data point (timestamp/price) into pixel screen coordinates.
     *
     * Uses unified logical-to-coordinate interpolation to ensure timeframe immunity 
     * and bypass native API decimal bugs.
     *
     * @param point - The logical point to convert.
     * @returns A Point with screen coordinates, or null.
     */
    pointToScreenPoint(point) {
      const logicalIndex = interpolateLogicalIndexFromTime(this._chart, this._series, point.timestamp);
      if (logicalIndex === null) return null;
      const x2 = logicalIndexToCoordinate(this._chart.timeScale(), logicalIndex);
      const y2 = this._series.priceToCoordinate(point.price);
      if (x2 === null || y2 === null || !isFinite(x2) || isNaN(x2) || isNaN(y2)) {
        return null;
      }
      return new Point(x2, y2);
    }
    /**
     * Transforms a pixel screen coordinate into a logical data point (timestamp/price).
     *
     * This method is the inverse of `pointToScreenPoint` and is primarily used by the
     * {@link InteractionManager} to determine the final logical coordinates of a user click or drag.
     *
     * @param point - The {@link Point} with screen coordinates.
     * @returns A logical {@link LineToolPoint}, or `null` if conversion fails.
     */
    screenPointToPoint(point) {
      const timeScale = this._chart.timeScale();
      const rawPrice = this._series.coordinateToPrice(point.y);
      const logical = timeScale.coordinateToLogical(point.x);
      if (logical === null || rawPrice === null) {
        return null;
      }
      const options = this._series.options();
      const minMove = options?.priceFormat?.minMove || 0.01;
      const finalPrice = roundPriceToStep(rawPrice, minMove);
      const interpolatedTime = interpolateTimeFromLogicalIndex(this._chart, this._series, logical);
      if (interpolatedTime === null) {
        console.warn(`[BaseLineTool] screenPointToPoint: Could not determine interpolated time for screen point: ${JSON.stringify(point)}.`);
        return null;
      }
      return {
        timestamp: this._horzScaleBehavior.key(interpolatedTime),
        price: finalPrice
      };
    }
    /**
     * Sets the internal array of pane view components.
     *
     * This protected method is called by the concrete line tool's `constructor` or `updateAllViews`
     * to define what graphical elements (lines, shapes, text, etc.) will be rendered.
     *
     * @param views - An array of {@link IUpdatablePaneView} instances.
     * @protected
     */
    _setPaneViews(views) {
      this._paneViews = views;
    }
    /**
     * Assigns the tool's final and complete configuration options.
     *
     * Concrete tool implementations use this during construction, ensuring the base class
     * always holds a unique, finalized options object.
     *
     * @param finalOptions - The complete options object.
     * @protected
     */
    _setupOptions(finalOptions) {
      this._options = finalOptions;
    }
    // #endregion
    /**
     * Cleans up and releases all resources held by the line tool instance.
     *
     * This is the final internal cleanup hook called by the {@link LineToolsCorePlugin} when the tool is removed.
     * It ensures memory safety by:
     * 1. Unregistering all price axis labels from the stacking manager.
     * 2. Clearing all internal view and point references.
     * 3. Nullifying the price scale.
     *
     * @returns void
     */
    destroy() {
      this._isDestroying = true;
      this._triggerChartUpdate();
      this._priceAxisLabelViews.forEach((view) => {
        if (view instanceof LineToolPriceAxisLabelView) {
          this._priceAxisLabelStackingManager.unregisterLabel(this.id() + "-p" + view.getPointIndex());
        }
      });
      this._priceAxisLabelStackingManager.updateStacking();
      this._paneViews.forEach((paneView) => {
        const renderer = paneView.renderer();
        if (renderer && renderer.clear) {
          renderer.clear();
        }
      });
      this._paneViews = [];
      this._points = [];
      this._lastPoint = null;
      this.setPriceScale(null);
      this._selected = false;
      this._hovered = false;
      this._editing = false;
      this._creating = false;
      this._editedPointIndex = null;
      this._currentPoint = new Point(0, 0);
    }
    /**
     * Triggers a chart update (redraw) via the internal `requestUpdate` callback.
     *
     * This is the standard mechanism for the tool to force the chart to redraw itself
     * after a state change that affects its visual output.
     *
     * @internal
     * @returns void
     */
    _triggerChartUpdate() {
      if (this._requestUpdate && !this._isDestroying) {
        this._requestUpdate();
      }
    }
    /**
     * Implements the `IDataSource` method for the base value.
     *
     * For line tools, this typically has no meaning and returns 0.
     *
     * @returns The base value (0).
     */
    base() {
      return 0;
    }
    /**
     * Provides autoscale information for the primitive, implementing the `IDataSource` contract.
     *
     * By default, line tools do not influence the chart's autoscale range, and this method returns `null`.
     * Tools that need to affect the autoscale (e.g., specialized markers) must override this.
     *
     * @param startTimePoint - The logical index of the start of the visible range.
     * @param endTimePoint - The logical index of the end of the visible range.
     * @returns An {@link AutoscaleInfo} object if the tool affects the scale, or `null`.
     */
    autoscaleInfo(startTimePoint, endTimePoint) {
      return null;
    }
    /**
     * Implements the `IDataSource` method for providing the price scale's first value.
     *
     * This is primarily used for features like percentage-based price scales. For general line tools,
     * this is typically not applicable.
     *
     * @returns The {@link FirstValue} object, or `null`.
     */
    firstValue() {
      return null;
    }
    /**
     * Provides an {@link IPriceFormatter} for this tool, implementing the `IDataSource` contract.
     *
     * This is usually a no-op formatter as the underlying series' formatter is preferred.
     *
     * @returns A basic {@link IPriceFormatter} implementation.
     */
    formatter() {
      return {
        format: (price) => price.toString(),
        // Basic string conversion for format
        formatTickmarks: (prices) => prices.map((p2) => p2.toString())
        // Basic string conversion for tickmarks
      };
    }
    /**
     * Implements the `IDataSource` method to provide a price line color.
     *
     * This is typically not used for line tools and returns an empty string.
     *
     * @param lastBarColor - The color of the last bar in the series (unused).
     * @returns An empty string.
     */
    priceLineColor(lastBarColor) {
      return "";
    }
    /**
     * OPTIONAL: Indicates if dragging the first anchor point (index 0) of an unbounded tool (e.g., Brush)
     * should be treated as a full tool translation (move) rather than just a point edit.
     *
     * This is used by the {@link InteractionManager} to distinguish the drag behavior of tools like Brush vs. Path.
     *
     * @returns `true` if dragging anchor 0 should translate the whole tool, `false` otherwise.
     */
    anchor0TriggersTranslation() {
      return false;
    }
    /**
     * OPTIONAL: Hook for tools that finalize creation on a double-click (e.g., Path tool).
     *
     * This allows the tool to perform specific cleanup (like removing the last "rogue" point added
     * on the final single click before the double-click) before the creation process concludes.
     *
     * @returns The instance of the tool (for method chaining).
     */
    handleDoubleClickFinalization() {
      return this;
    }
    /**
     * Returns the method a user must employ to signal the end of the tool's creation process.
     *
     * Concrete tools must override this if they don't finalize automatically when `pointsCount` is reached.
     *
     * @returns The required {@link FinalizationMethod} (e.g., `MouseUp`, `DoubleClick`, or `PointCount`).
     */
    getFinalizationMethod() {
      return "pointCount" /* PointCount */;
    }
    /**
     * Retrieves the complete array of permanent points that should be translated when the tool is moved.
     *
     * This is used by the {@link InteractionManager} to get a stable snapshot of all points
     * for calculating logical translation vectors.
     *
     * @returns An array of permanent {@link LineToolPoint}s.
     */
    getPermanentPointsForTranslation() {
      return [...this._points];
    }
    /**
     * Clears the temporary "ghost" point (`_lastPoint`), ensuring it is no longer rendered.
     *
     * This is called by the {@link InteractionManager} upon finalization of the tool's creation.
     *
     * @returns void
     */
    clearGhostPoint() {
      this._lastPoint = null;
    }
    /**
     * Retrieves the pixel width of the chart's drawing area, excluding the Price Axis.
     * 
     * This utilizes the unified layout engine in the Core Plugin to ensure 
     * high-performance, layout-thrashing-free access to dimensions.
     * 
     * @returns The current width in pixels.
     */
    getChartDrawingWidth() {
      return this._coreApi.getLayout().width;
    }
    /**
     * Retrieves the pixel height of the specific chart pane this tool is attached to.
     * 
     * This method automatically identifies the tool's parent pane from the 
     * unified layout snapshot using its series reference.
     * 
     * @returns The specific pane height in pixels.
     */
    getChartDrawingHeight() {
      const layout = this._coreApi.getLayout();
      const myPane = layout.panes.find((p2) => p2.series.indexOf(this._series) !== -1);
      return myPane ? myPane.height : 0;
    }
  };

  // upstream/core/src/rendering/line-anchor-renderer.ts
  var interactionTolerance = {
    //anchor: 5, // Pixel tolerance for clicking on an anchor
    anchor: 8
  };
  var AnchorPoint = class _AnchorPoint extends Point {
    /**
     * Initializes a new Anchor Point.
     *
     * @param x - The X-coordinate in pixels.
     * @param y - The Y-coordinate in pixels.
     * @param data - The index of this point in the parent tool's point array.
     * @param square - If `true`, the anchor is drawn as a square; otherwise, it is a circle.
     * @param specificCursor - An optional, specific cursor to display when hovering over this anchor.
     */
    constructor(x2, y2, data, square = false, specificCursor) {
      super(x2, y2);
      this.data = data;
      this.square = square;
      this.specificCursor = specificCursor;
    }
    /**
     * Creates a deep copy of the anchor point, preserving all metadata.
     * @returns A new {@link AnchorPoint} instance.
     */
    clone() {
      return new _AnchorPoint(this.x, this.y, this.data, this.square, this.specificCursor);
    }
  };
  var LineAnchorRenderer = class {
    /**
     * Initializes the Anchor Renderer.
     *
     * @param chart - The Lightweight Charts chart API instance (for context/API access).
     * @param data - Optional initial {@link LineAnchorRendererData} to set.
     */
    constructor(chart, data) {
      /**
       * Internal data payload.
       * @internal
       */
      this._data = null;
      this._chart = chart;
      this._data = data ?? null;
    }
    /**
     * Overwrites the entire data payload for the renderer.
     * @param data - The new {@link LineAnchorRendererData}.
     * @returns void
     */
    setData(data) {
      this._data = data;
    }
    /**
     * Partially updates the current data payload by merging a set of changes.
     * @param data - A partial update object for the {@link LineAnchorRendererData}.
     * @returns void
     */
    updateData(data) {
      if (this._data) {
        this._data = merge(this._data, data);
      }
    }
    /**
     * Draws all configured anchor points (circles or squares) onto the chart pane.
     *
     * It uses helper drawing functions (`drawCircleBody`, `drawRectBody`) to render
     * the main handle and applies special effects (shadows/halos) if the anchor is hovered.
     *
     * @param target - The {@link CanvasRenderingTarget2D} provided by Lightweight Charts.
     * @returns void
     */
    draw(target) {
      if (!this._data || !this._data.visible) {
        return;
      }
      target.useMediaCoordinateSpace(({ context: ctx, mediaSize }) => {
        const squarePoints = [];
        const squareColors = [];
        const circlePoints = [];
        const circleColors = [];
        for (let e2 = 0; e2 < this._data.points.length; ++e2) {
          const point = this._data.points[e2];
          const color = this._data.backgroundColors[e2];
          if (point.square) {
            squarePoints.push(point);
            squareColors.push(color);
          } else {
            circlePoints.push(point);
            circleColors.push(color);
          }
        }
        ctx.strokeStyle = this._data.color;
        if (squarePoints.length) {
          this._drawPoints(ctx, squarePoints, squareColors, drawRectBody, drawRectShadow);
        }
        if (circlePoints.length) {
          this._drawPoints(ctx, circlePoints, circleColors, drawCircleBody, drawCircleShadow);
        }
      });
    }
    /**
     * Performs a hit test specifically over the anchor points.
     *
     * This logic uses an augmented radius (`this._data.radius + interactionTolerance.anchor`)
     * to create a larger, forgiving target area for the user to click/drag.
     * It determines the specific anchor index hit and the appropriate cursor type (e.g., 'resize').
     *
     * @param x - The X coordinate for the hit test.
     * @param y - The Y coordinate for the hit test.
     * @returns A {@link HitTestResult} containing the anchor index and cursor, or `null`.
     */
    hitTest(x2, y2) {
      if (this._data === null) {
        return null;
      }
      const position = new Point(x2, y2);
      const hitThreshold = this._data.radius + interactionTolerance.anchor;
      for (let i = 0; i < this._data.points.length; ++i) {
        const point = this._data.points[i];
        const distance = point.subtract(position).length();
        if (distance <= hitThreshold) {
          let suggestedCursor = "default" /* Default */;
          if (point.specificCursor) {
            suggestedCursor = point.specificCursor;
          } else if (this._data.defaultAnchorHoverCursor) {
            suggestedCursor = this._data.defaultAnchorHoverCursor;
          } else if (this._data.hitTestType === 4 /* ChangePoint */) {
            suggestedCursor = "nwse-resize" /* DiagonalNwSeResize */;
          } else {
            suggestedCursor = "pointer" /* Pointer */;
          }
          const pointIndex = point.data;
          return new HitTestResult(this._data.hitTestType, { pointIndex, suggestedCursor });
        }
      }
      return null;
    }
    /**
     * Internal helper to iterate over a list of points (either circles or squares) and draw their bodies and hover shadows.
     *
     * This abstracts the logic for drawing the shape itself (`drawBody`) and applying the hover effect (`drawShadow`).
     *
     * @param ctx - The CanvasRenderingContext2D.
     * @param points - The array of {@link AnchorPoint}s to draw.
     * @param colors - The array of corresponding background colors.
     * @param drawBody - The callback function to draw the main body of the shape.
     * @param drawShadow - The callback function to draw the hover shadow/halo.
     * @private
     */
    _drawPoints(ctx, points, colors, drawBody, drawShadow) {
      const data = this._data;
      const currentPoint = data.currentPoint;
      let lineWidth = Math.max(1, Math.floor(data.strokeWidth || 2));
      if (data.selected) {
        lineWidth += 1;
      }
      const radius = data.radius * 2;
      for (let d2 = 0; d2 < points.length; ++d2) {
        const point = points[d2];
        ctx.fillStyle = colors[d2];
        if (!(Number.isInteger(point.data) && data.editedPointIndex === point.data)) {
          drawBody(ctx, point, radius / 2, lineWidth);
          if (point.subtract(currentPoint).length() <= data.radius + interactionTolerance.anchor) {
            const hoveredLineWidth = Math.max(1, data.hoveredStrokeWidth);
            drawShadow(ctx, point, radius / 2, hoveredLineWidth);
          }
        }
      }
    }
  };
  function drawRect(ctx, point, radius, lineWidth) {
    ctx.lineWidth = lineWidth;
    const n = radius + lineWidth / 2;
    drawRoundRect(ctx, point.x - n, point.y - n, 2 * n, 2 * n, (radius + lineWidth) / 2, h.Solid);
    ctx.closePath();
  }
  function drawRectShadow(ctx, point, radius, lineWidth) {
    ctx.globalAlpha = 0.2;
    drawRect(ctx, point, radius, lineWidth);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
  function drawRectBody(ctx, point, radius, lineWidth) {
    drawRect(ctx, point, radius - lineWidth, lineWidth);
    ctx.fill();
    ctx.stroke();
  }
  function drawCircleShadow(ctx, point, radius, lineWidth) {
    ctx.lineWidth = lineWidth;
    ctx.globalAlpha = 0.2;
    ctx.beginPath();
    ctx.arc(point.x, point.y, radius + lineWidth / 2, 0, 2 * Math.PI, true);
    ctx.closePath();
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
  function drawCircleBody(ctx, point, radius, lineWidth) {
    ctx.lineWidth = lineWidth;
    ctx.beginPath();
    ctx.arc(point.x, point.y, radius - lineWidth / 2, 0, 2 * Math.PI, true);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // upstream/core/src/rendering/generic-renderers.ts
  var interactionTolerance2 = {
    line: 4
    // Make the line hit-test a bit more forgiving
  };
  var SegmentRenderer = class {
    /**
     * Initializes the Segment Renderer.
     *
     * @param hitTest - An optional, pre-configured {@link HitTestResult} template that will be returned on a successful hit.
     */
    constructor(hitTest) {
      this._data = null;
      this._mediaSize = { width: 0, height: 0 };
      this._hitTest = hitTest || new HitTestResult(2 /* MovePoint */);
    }
    /**
     * Sets the data payload required to draw and hit-test the segment.
     *
     * @param data - The {@link SegmentRendererData} containing the points and styling options.
     * @returns void
     */
    setData(data) {
      this._data = data;
    }
    /**
     * Draws the line segment onto the chart pane.
     *
     * This method calculates any necessary line extensions or viewport clipping before drawing
     * the final segment, ensuring that the line stays within the visible area.
     *
     * @param target - The {@link CanvasRenderingTarget2D} provided by Lightweight Charts.
     * @returns void
     */
    draw(target) {
      if (!this._data || !this._data.points || this._data.points.length < 2) {
        return;
      }
      target.useMediaCoordinateSpace(({ context: ctx, mediaSize }) => {
        this._mediaSize = mediaSize;
        const { line: line2, points } = this._data;
        const [point0, point1] = points;
        const lineWidth = line2.width || 1;
        const lineColor = line2.color || "white";
        const lineStyle = line2.style || h.Solid;
        ctx.lineCap = line2.cap || "butt";
        ctx.lineJoin = line2.join || "miter";
        ctx.strokeStyle = lineColor;
        ctx.lineWidth = lineWidth;
        setLineStyle(ctx, lineStyle);
        this._drawEnds(ctx, points, lineWidth, lineStyle);
        const extendedClippedSegment = extendAndClipLineSegment(
          point0,
          point1,
          mediaSize.width,
          mediaSize.height,
          !!line2.extend?.left,
          // Convert boolean to real boolean
          !!line2.extend?.right
          // Convert boolean to real boolean
        );
        if (extendedClippedSegment !== null && lineWidth > 0) {
          if (extendedClippedSegment instanceof Point) {
            return;
          }
          const [start, end] = extendedClippedSegment;
          if (start.x === end.x) {
            drawVerticalLine(ctx, start.x, start.y, end.y);
          } else if (start.y === end.y) {
            drawHorizontalLine(ctx, start.y, start.x, end.x);
          } else {
            drawLine(ctx, start.x, start.y, end.x, end.y, lineStyle);
          }
        }
      });
    }
    /**
     * Performs a hit test along the entire rendered path of the line segment.
     *
     * This includes any extended or clipped portions of the line, providing a large enough
     * tolerance to make clicking on the line easy.
     *
     * @param x - The X coordinate for the hit test.
     * @param y - The Y coordinate for the hit test.
     * @returns A {@link HitTestResult} if the coordinates are within the line's tolerance, otherwise `null`.
     */
    hitTest(x2, y2) {
      if (!this._data || this._data.points.length < 2 || !this._mediaSize.width || !this._mediaSize.height) {
        return null;
      }
      const { line: line2, points, toolDefaultHoverCursor } = this._data;
      const [point0, point1] = points;
      const extendedClippedSegment = extendAndClipLineSegment(
        point0,
        point1,
        this._mediaSize.width,
        this._mediaSize.height,
        !!line2.extend?.left,
        !!line2.extend?.right
      );
      if (extendedClippedSegment === null) {
        return null;
      }
      if (extendedClippedSegment instanceof Point) {
        if (extendedClippedSegment.subtract(new Point(x2, y2)).length() <= interactionTolerance2.line) {
          const suggestedCursor = toolDefaultHoverCursor || "pointer" /* Pointer */;
          return new HitTestResult(this._hitTest.type(), { pointIndex: null, suggestedCursor });
        }
        return null;
      }
      const [start, end] = extendedClippedSegment;
      if (distanceToSegment(start, end, new Point(x2, y2)).distance <= interactionTolerance2.line) {
        const suggestedCursor = toolDefaultHoverCursor || "pointer" /* Pointer */;
        return new HitTestResult(this._hitTest.type(), { pointIndex: null, suggestedCursor });
      }
      return null;
    }
    /**
     * Helper method to draw the decorative end caps (Arrow, Circle) specified in the `LineOptions`.
     *
     * This is performed before the main line segment to ensure Z-order correctness.
     *
     * @param ctx - The CanvasRenderingContext2D.
     * @param points - The two defining points of the line.
     * @param width - The line width for sizing the end caps.
     * @param style - The line style, passed for correct arrow dashing consistency.
     * @private
     */
    _drawEnds(ctx, points, width, style) {
      const lineOptions = this._data?.line;
      if (!lineOptions) return;
      if (lineOptions.end?.left === 1 /* Arrow */) {
        drawArrowEnd(points[1], points[0], ctx, width, style);
      } else if (lineOptions.end?.left === 2 /* Circle */) {
        drawCircleEnd(points[0], ctx, width);
      }
      if (lineOptions.end?.right === 1 /* Arrow */) {
        drawArrowEnd(points[0], points[1], ctx, width, style);
      } else if (lineOptions.end?.right === 2 /* Circle */) {
        drawCircleEnd(points[1], ctx, width);
      }
    }
  };
  var PolygonRenderer = class {
    /**
     * Initializes the Polygon Renderer.
     *
     * @param hitTest - An optional, pre-configured {@link HitTestResult} template that will be returned on a successful hit.
     */
    constructor(hitTest) {
      this._data = null;
      this._mediaSize = { width: 0, height: 0 };
      this._hitTest = hitTest || new HitTestResult(2 /* MovePoint */);
    }
    /**
     * Sets the data payload required to draw and hit-test the polygon.
     *
     * @param data - The {@link PolygonRendererData} containing the points and styling options.
     * @returns void
     */
    setData(data) {
      this._data = data;
    }
    /**
     * Draws the polygon path, including drawing the background fill and stroking the line perimeter.
     *
     * This handles both open paths (Polyline, Brush) and closed shapes (if `enclosePerimeterWithLine` is set).
     *
     * @param target - The {@link CanvasRenderingTarget2D} provided by Lightweight Charts.
     * @returns void
     */
    draw(target) {
      if (!this._data || !this._data.points || this._data.points.length < 1) {
        return;
      }
      target.useMediaCoordinateSpace(({ context: ctx, mediaSize }) => {
        this._mediaSize = mediaSize;
        const { line: line2, background, points } = this._data;
        const pointsCount = points.length;
        ctx.beginPath();
        ctx.lineCap = line2.cap || "butt";
        ctx.lineJoin = line2.join || "miter";
        ctx.lineWidth = line2.width || 1;
        ctx.strokeStyle = line2.color || "white";
        setLineStyle(ctx, line2.style || h.Solid);
        ctx.moveTo(points[0].x, points[0].y);
        for (const point of points) {
          ctx.lineTo(point.x, point.y);
        }
        if (background?.color) {
          ctx.fillStyle = background.color;
          ctx.fill();
        }
        if (this._data.enclosePerimeterWithLine) {
          ctx.closePath();
        }
        if (ctx.lineWidth > 0) {
          ctx.stroke();
        }
        if (pointsCount >= 2) {
          const startPoint = points[0];
          const secondPoint = points[1];
          const endPoint = points[pointsCount - 1];
          const segmentStart = points[pointsCount - 2];
          const lineWidth = line2.width || 1;
          const style = line2.style || h.Solid;
          if (line2.end?.right === 1 /* Arrow */) {
            drawArrowEnd(segmentStart, endPoint, ctx, lineWidth, style);
          } else if (line2.end?.right === 2 /* Circle */) {
            drawCircleEnd(endPoint, ctx, lineWidth);
          }
          if (line2.end?.left === 1 /* Arrow */) {
            drawArrowEnd(secondPoint, startPoint, ctx, lineWidth, style);
          } else if (line2.end?.left === 2 /* Circle */) {
            drawCircleEnd(startPoint, ctx, lineWidth);
          }
        }
      });
    }
    /**
     * Performs a hit test on the polygon's line segments and its optional background fill area.
     *
     * For fills, it uses the robust ray casting algorithm (`pointInPolygon`) to check for hits.
     *
     * @param x - The X coordinate for the hit test.
     * @param y - The Y coordinate for the hit test.
     * @returns A {@link HitTestResult} if the polygon is hit, otherwise `null`.
     */
    hitTest(x2, y2) {
      if (!this._data || !this._data.points || this._data.points.length < 1 || !this._mediaSize.width || !this._mediaSize.height) {
        return null;
      }
      const point = new Point(x2, y2);
      const { points, background, hitTestBackground, toolDefaultHoverCursor, toolDefaultDragCursor } = this._data;
      for (let i = 1; i < points.length; i++) {
        if (distanceToSegment(points[i - 1], points[i], point).distance <= interactionTolerance2.line) {
          const suggestedCursor = toolDefaultHoverCursor || "pointer" /* Pointer */;
          return new HitTestResult(2 /* MovePoint */, { pointIndex: null, suggestedCursor });
        }
      }
      if (points.length > 2 && distanceToSegment(points[points.length - 1], points[0], point).distance <= interactionTolerance2.line) {
        const suggestedCursor = toolDefaultHoverCursor || "pointer" /* Pointer */;
        return new HitTestResult(2 /* MovePoint */, { pointIndex: null, suggestedCursor });
      }
      if (hitTestBackground && background?.color && points.length > 2 && pointInPolygon(point, points)) {
        const suggestedCursor = toolDefaultDragCursor || "grabbing" /* Grabbing */;
        return new HitTestResult(3 /* MovePointBackground */, { pointIndex: null, suggestedCursor });
      }
      return null;
    }
  };
  var RectangleRenderer = class {
    /**
     * Initializes the Rectangle Renderer.
     *
     * @param hitTest - An optional, pre-configured {@link HitTestResult} template that will be returned on a successful hit.
     */
    constructor(hitTest) {
      this._data = null;
      this._mediaSize = { width: 0, height: 0 };
      this._hitTest = hitTest || new HitTestResult(2 /* MovePoint */);
    }
    /**
     * Sets the data payload required to draw and hit-test the rectangle.
     *
     * @param data - The {@link RectangleRendererData} containing the points and styling options.
     * @returns void
     */
    setData(data) {
      this._data = data;
    }
    /**
     * Draws the rectangle onto the chart pane, handling background fill, borders, and horizontal extensions.
     *
     * This relies on the core `fillRectWithBorder` canvas helper for drawing the shape with proper pixel alignment.
     *
     * @param target - The {@link CanvasRenderingTarget2D} provided by Lightweight Charts.
     * @returns void
     */
    draw(target) {
      if (!this._data || this._data.points.length < 2) return;
      target.useMediaCoordinateSpace(({ context: ctx, mediaSize }) => {
        this._mediaSize = mediaSize;
        const { border, background, extend, points } = this._data;
        const [point0, point1] = points;
        const borderWidth = border?.width || 0;
        const borderColor = border?.color;
        const backgroundColor = background?.color;
        const borderStyle = border?.style || h.Solid;
        const borderRadius = border?.radius || 0;
        if (borderWidth <= 0 && !backgroundColor) return;
        fillRectWithBorder(
          ctx,
          point0,
          point1,
          backgroundColor,
          borderColor,
          borderWidth,
          borderStyle,
          borderRadius,
          "center",
          // Border alignment, often 'center' for rects
          !!extend?.left,
          !!extend?.right,
          mediaSize.width
        );
      });
    }
    /**
     * Performs a hit test on the four border segments and the optional background fill area of the rectangle.
     *
     * It correctly accounts for horizontal extensions when checking the top and bottom borders.
     *
     * @param x - The X coordinate for the hit test.
     * @param y - The Y coordinate for the hit test.
     * @returns A {@link HitTestResult} if the rectangle is hit, otherwise `null`.
     */
    hitTest(x2, y2) {
      if (!this._data || this._data.points.length < 2 || !this._mediaSize.width || !this._mediaSize.height) {
        return null;
      }
      const { extend, points, hitTestBackground, toolDefaultHoverCursor, toolDefaultDragCursor } = this._data;
      const [point0, point1] = points;
      const minX = Math.min(point0.x, point1.x);
      const maxX = Math.max(point0.x, point1.x);
      const minY = Math.min(point0.y, point1.y);
      const maxY = Math.max(point0.y, point1.y);
      const clickedPoint = new Point(x2, y2);
      const lineTolerance = interactionTolerance2.line;
      const topLeft = new Point(minX, minY);
      const topRight = new Point(maxX, minY);
      const bottomLeft = new Point(minX, maxY);
      const bottomRight = new Point(maxX, maxY);
      const suggestedHoverCursor = toolDefaultHoverCursor || "pointer" /* Pointer */;
      const htTopLeft = new Point(extend?.left ? 0 : minX, minY);
      const htTopRight = new Point(extend?.right ? this._mediaSize.width : maxX, minY);
      if (distanceToSegment(htTopLeft, htTopRight, clickedPoint).distance <= lineTolerance) {
        return new HitTestResult(2 /* MovePoint */, { pointIndex: null, suggestedCursor: suggestedHoverCursor });
      }
      const htBottomLeft = new Point(extend?.left ? 0 : minX, maxY);
      const htBottomRight = new Point(extend?.right ? this._mediaSize.width : maxX, maxY);
      if (distanceToSegment(htBottomLeft, htBottomRight, clickedPoint).distance <= lineTolerance) {
        return new HitTestResult(2 /* MovePoint */, { pointIndex: null, suggestedCursor: suggestedHoverCursor });
      }
      if (distanceToSegment(topLeft, bottomLeft, clickedPoint).distance <= lineTolerance) {
        return new HitTestResult(2 /* MovePoint */, { pointIndex: null, suggestedCursor: suggestedHoverCursor });
      }
      if (distanceToSegment(topRight, bottomRight, clickedPoint).distance <= lineTolerance) {
        return new HitTestResult(2 /* MovePoint */, { pointIndex: null, suggestedCursor: suggestedHoverCursor });
      }
      if (hitTestBackground && pointInBox(clickedPoint, new Box(topLeft, bottomRight))) {
        const suggestedDragCursor = toolDefaultDragCursor || "grabbing" /* Grabbing */;
        return new HitTestResult(3 /* MovePointBackground */, { pointIndex: null, suggestedCursor: suggestedDragCursor });
      }
      return null;
    }
  };
  var TextRenderer = class {
    // Still needed for screen dimensions
    /**
     * Initializes the Text Renderer.
     *
     * @param hitTest - An optional, pre-configured {@link HitTestResult} template.
     */
    constructor(hitTest) {
      this._internalData = null;
      this._polygonPoints = null;
      this._linesInfo = null;
      this._fontInfo = null;
      this._boxSize = null;
      // _data is already present from previous implementation
      this._data = null;
      this._forceInvalidate = false;
      // Uses LineToolHitTestData now
      this._mediaSize = { width: 0, height: 0 };
      this._hitTest = hitTest || new HitTestResult(2 /* MovePoint */);
    }
    /**
     * Forces the renderer to ignore its internal cache during the next setData call.
     */
    forceInvalidate() {
      this._forceInvalidate = true;
    }
    /**
     * Sets the data payload required to draw and hit-test the text.
     *
     * This method includes logic to invalidate internal caches only when the relevant 
     * parts of the new data differ from the old data, or if a manual invalidation 
     * has been requested via forceInvalidate().
     *
     * @param data - The {@link TextRendererData} containing the content and styling.
     * @returns void
     */
    setData(data) {
      function checkUnchanged(before, after) {
        if (null === before || null === after) {
          return before === after;
        }
        if (before.points === void 0 !== (after.points === void 0)) {
          return false;
        }
        if (before.points !== void 0 && after.points !== void 0) {
          if (before.points.length !== after.points.length) {
            return false;
          }
          for (let i = 0; i < before.points.length; ++i) {
            if (before.points[i].x !== after.points[i].x || before.points[i].y !== after.points[i].y) {
              return false;
            }
          }
        }
        return before.text?.forceCalculateMaxLineWidth === after.text?.forceCalculateMaxLineWidth && before.text?.forceTextAlign === after.text?.forceTextAlign && before.text?.wordWrapWidth === after.text?.wordWrapWidth && before.text?.padding === after.text?.padding && before.text?.value === after.text?.value && before.text?.alignment === after.text?.alignment && before.text?.font?.bold === after.text?.font?.bold && before.text?.font?.size === after.text?.font?.size && before.text?.font?.family === after.text?.font?.family && before.text?.font?.italic === after.text?.font?.italic && before.text?.box?.angle === after.text?.box?.angle && before.text?.box?.scale === after.text?.box?.scale && before.text?.box?.offset?.x === after.text?.box?.offset?.x && before.text?.box?.offset?.y === after.text?.box?.offset?.y && before.text?.box?.maxHeight === after.text?.box?.maxHeight && before.text?.box?.padding?.x === after.text?.box?.padding?.x && before.text?.box?.padding?.y === after.text?.box?.padding?.y && before.text?.box?.alignment?.vertical === after.text?.box?.alignment?.vertical && before.text?.box?.alignment?.horizontal === after.text?.box?.alignment?.horizontal && before.text?.box?.background?.inflation?.x === after.text?.box?.background?.inflation?.x && before.text?.box?.background?.inflation?.y === after.text?.box?.background?.inflation?.y && before.text?.box?.border?.highlight === after.text?.box?.border?.highlight && JSON.stringify(before.text?.box?.border?.radius) === JSON.stringify(after.text?.box?.border?.radius) && before.toolDefaultHoverCursor === after.toolDefaultHoverCursor && before.toolDefaultDragCursor === after.toolDefaultDragCursor && before.hitTestBackground === after.hitTestBackground;
      }
      if (!this._forceInvalidate && checkUnchanged(this._data, data)) {
        this._data = data;
      } else {
        this._data = data;
        this._forceInvalidate = false;
        this._polygonPoints = null;
        this._internalData = null;
        this._linesInfo = null;
        this._fontInfo = null;
        this._boxSize = null;
      }
    }
    /**
     * Performs a hit test on the text box area.
     *
     * The logic first checks if the point falls inside the rotated box polygon and then checks proximity
     * to the box's border segments. A border hit suggests moving the parent tool anchor(s), and an
     * internal hit suggests dragging the entire text box (translation).
     *
     * @param x - The X coordinate for the hit test.
     * @param y - The Y coordinate for the hit test.
     * @returns A {@link HitTestResult} if the text box is hit, otherwise `null`.
     */
    hitTest(x2, y2) {
      if (this._data === null || this._data.points === void 0 || this._data.points.length === 0) {
        return null;
      }
      const hitPoint = new Point(x2, y2);
      const { text, toolDefaultHoverCursor, toolDefaultDragCursor, hitTestBackground } = this._data;
      const polygonPoints = this._getPolygonPoints();
      const isInsidePolygon = pointInPolygon(hitPoint, polygonPoints);
      const borderWidth = text.box?.border?.width || 0;
      const borderHitTolerance = 4;
      let isNearBorder = false;
      for (let i = 0; i < polygonPoints.length; i++) {
        const p1 = polygonPoints[i];
        const p2 = polygonPoints[(i + 1) % polygonPoints.length];
        const distance = distanceToSegment(p1, p2, hitPoint).distance;
        if (distance <= borderWidth + borderHitTolerance) {
          isNearBorder = true;
          break;
        }
      }
      if (isNearBorder) {
        const suggestedCursor = toolDefaultHoverCursor || "pointer" /* Pointer */;
        return new HitTestResult(2 /* MovePoint */, { pointIndex: null, suggestedCursor });
      }
      if (isInsidePolygon && hitTestBackground) {
        const suggestedCursor = toolDefaultDragCursor || "grabbing" /* Grabbing */;
        return new HitTestResult(3 /* MovePointBackground */, { pointIndex: null, suggestedCursor });
      }
      return null;
    }
    /**
     * Calculates and retrieves the final pixel dimensions of the rendered text box.
     *
     * @returns The {@link BoxSize} (width and height) of the rendered element.
     */
    measure() {
      if (this._data === null) {
        return { width: 0, height: 0 };
      }
      return this._getBoxSize();
    }
    /**
     * Retrieves the bounding rectangle (x, y, width, height) of the text box in screen coordinates.
     *
     * This uses the cached internal data for position and size.
     *
     * @returns An object containing the top-left coordinate, width, and height of the bounding box.
     */
    rect() {
      if (this._data === null) {
        return { x: 0, y: 0, width: 0, height: 0 };
      }
      const internalData = this._getInternalData();
      return { x: internalData.boxLeft, y: internalData.boxTop, width: internalData.boxWidth, height: internalData.boxHeight };
    }
    /**
     * Determines if the entire text box is positioned off-screen.
     *
     * This check first uses a simple AABB comparison and then, for more robust culling of rotated boxes,
     * checks if all four corners of the rotated polygon are outside the viewport.
     *
     * @param width - The width of the visible pane area.
     * @param height - The height of the visible pane area.
     * @returns `true` if the text box is entirely off-screen, `false` otherwise.
     */
    isOutOfScreen(width, height) {
      if (null === this._data || void 0 === this._data.points || 0 === this._data.points.length) {
        return true;
      }
      const internalData = this._getInternalData();
      if (internalData.boxLeft + internalData.boxWidth < 0 || internalData.boxLeft > width) {
        const screenBox = new Box(new Point(0, 0), new Point(width, height));
        return this._getPolygonPoints().every((point) => !pointInBox(point, screenBox));
      }
      return false;
    }
    /**
     * Retrieves the cached CSS font string used for rendering and measurement (e.g., 'bold 12px sans-serif').
     *
     * @returns The computed font style string.
     */
    fontStyle() {
      return this._data === null ? "" : this._getFontInfo().fontStyle;
    }
    /**
     * Executes the word-wrapping logic for a given string, font, and maximum line width.
     *
     * This is primarily a proxy for the external `textWrap` utility function.
     *
     * @param test - The raw string content to wrap.
     * @param wrapWidth - The maximum pixel width for a single line before wrapping.
     * @param font - Optional font string to use for measurement.
     * @returns An array of strings representing the final, wrapped lines.
     */
    wordWrap(test, wrapWidth, font) {
      return textWrap(test, font || this.fontStyle(), wrapWidth);
    }
    /**
     * Draws the complete text box element onto the chart pane.
     *
     * This method:
     * 1. Saves the canvas context and applies rotation/translation transforms based on the box's configuration.
     * 2. Draws the shadow, background fill, and border.
     * 3. Draws each of the wrapped text lines.
     * 4. Restores the canvas context.
     *
     * @param target - The {@link CanvasRenderingTarget2D} provided by Lightweight Charts.
     * @returns void
     */
    draw(target) {
      if (this._data === null || this._data.points === void 0 || this._data.points.length === 0) {
        return;
      }
      target.useMediaCoordinateSpace(({ context: ctx, mediaSize }) => {
        this._mediaSize = mediaSize;
        const cssWidth = mediaSize.width;
        const cssHeight = mediaSize.height;
        if (this.isOutOfScreen(cssWidth, cssHeight)) {
          return;
        }
        const data = ensureNotNull(this._data);
        const textData = ensureNotNull(data.text);
        const internalData = this._getInternalData();
        const pivot = internalData.rotationPivot;
        const angleDegrees = textData.box?.angle || 0;
        const angle = -angleDegrees * Math.PI / 180;
        ctx.save();
        ctx.translate(pivot.x, pivot.y);
        ctx.rotate(angle);
        ctx.translate(-pivot.x, -pivot.y);
        const scaledBoxLeft = internalData.boxLeft;
        const scaledBoxTop = internalData.boxTop;
        const scaledBoxWidth = internalData.boxWidth;
        const scaledBoxHeight = internalData.boxHeight;
        const borderRadius = textData.box?.border?.radius || 0;
        const boxBorderStyle = textData.box?.border?.style || h.Solid;
        let shadowApplied = false;
        if (textData.box?.shadow) {
          const shadow = textData.box.shadow;
          if (shadow.blur > 0 || !isFullyTransparent(shadow.color)) {
            ctx.shadowColor = shadow.color;
            ctx.shadowBlur = shadow.blur;
            ctx.shadowOffsetX = shadow.offset.x;
            ctx.shadowOffsetY = shadow.offset.y;
            shadowApplied = true;
          }
        }
        if (textData.box?.background?.color && !isFullyTransparent(textData.box.background.color)) {
          ctx.fillStyle = textData.box.background.color;
          drawRoundRect(ctx, scaledBoxLeft, scaledBoxTop, scaledBoxWidth, scaledBoxHeight, borderRadius, boxBorderStyle);
          ctx.fill();
        }
        if (shadowApplied) {
          ctx.shadowColor = "rgba(0, 0, 0, 0)";
          ctx.shadowBlur = 0;
          ctx.shadowOffsetX = 0;
          ctx.shadowOffsetY = 0;
        }
        if ((textData.box?.border?.width || 0) > 0 && textData.box?.border?.color && !isFullyTransparent(textData.box.border.color)) {
          ctx.strokeStyle = textData.box.border.color;
          ctx.lineWidth = textData.box.border.width;
          drawRoundRect(ctx, scaledBoxLeft, scaledBoxTop, scaledBoxWidth, scaledBoxHeight, borderRadius, boxBorderStyle);
          ctx.stroke();
        }
        ctx.fillStyle = textData.font?.color;
        ctx.font = this._getFontInfo().fontStyle;
        const alignValue = internalData.textAlign;
        let canvasAlign;
        if (alignValue === "center" /* Center */) {
          canvasAlign = "center";
        } else if (alignValue === "end" /* End */ || alignValue === "right" /* Right */) {
          canvasAlign = "right";
        } else {
          canvasAlign = "left";
        }
        ctx.textAlign = canvasAlign;
        ctx.textBaseline = "middle";
        const { lines } = this._getLinesInfo();
        const linePadding = getScaledPadding(data);
        const scaledFontSize = getScaledFontSize(data);
        const extraSpace = 0.05 * scaledFontSize;
        let currentTextY = internalData.boxTop + internalData.textTop + extraSpace;
        for (const line2 of lines) {
          const textX = internalData.boxLeft + internalData.textStart;
          ctx.fillText(line2, textX, currentTextY);
          currentTextY += scaledFontSize + linePadding;
        }
        ctx.restore();
      });
    }
    // #region Private/Protected Helper Methods (from V3.8)
    /**
     * Calculates and caches the master internal state (`InternalData`) for positioning and drawing.
     *
     * This is a heavy calculation that:
     * 1. Determines the final position (`boxLeft`, `boxTop`) based on the tool's anchor points and text box alignment/offset.
     * 2. Determines the text alignment and start position within the box.
     * 3. Calculates the `rotationPivot`.
     *
     * @returns The cached {@link InternalData} object.
     * @private
     */
    _getInternalData() {
      if (this._internalData !== null) {
        return this._internalData;
      }
      const data = ensureNotNull(this._data);
      const paddingX = getScaledBoxPaddingX(data);
      const paddingY = getScaledBoxPaddingY(data);
      const inflationPaddingX = getScaledBackgroundInflationX(data) + paddingX;
      const inflationPaddingY = getScaledBackgroundInflationY(data) + paddingY;
      const isDegenerate = data.points && data.points.length >= 2 && equalPoints(data.points[0], data.points[1]);
      if (!data.points || data.points.length < 2 || isDegenerate) {
        const boxSize2 = this._getBoxSize();
        const boxWidth2 = boxSize2.width;
        const boxHeight2 = boxSize2.height;
        const defaultAnchor = data.points && data.points.length > 0 ? data.points[0] : new Point(0, 0);
        const paddingX2 = getScaledBoxPaddingX(data);
        const paddingY2 = getScaledBoxPaddingY(data);
        const inflationPaddingX2 = getScaledBackgroundInflationX(data) + paddingX2;
        const inflationPaddingY2 = getScaledBackgroundInflationY(data) + paddingY2;
        let refX2 = defaultAnchor.x;
        let refY2 = defaultAnchor.y;
        let textBoxFinalX2 = refX2;
        let textBoxFinalY2 = refY2;
        switch ((data.text?.box?.alignment?.horizontal || "").toLowerCase()) {
          case "left":
            textBoxFinalX2 = refX2;
            break;
          case "center":
            textBoxFinalX2 = refX2 - boxWidth2 / 2;
            break;
          case "right":
            textBoxFinalX2 = refX2 - boxWidth2;
            break;
        }
        switch ((data.text?.box?.alignment?.vertical || "").toLowerCase()) {
          case "top":
            textBoxFinalY2 = refY2 - boxHeight2;
            break;
          case "middle":
            textBoxFinalY2 = refY2 - boxHeight2 / 2;
            break;
          case "bottom":
            textBoxFinalY2 = refY2;
            break;
        }
        textBoxFinalX2 += data.text?.box?.offset?.x || 0;
        textBoxFinalY2 += data.text?.box?.offset?.y || 0;
        const rawAlignment2 = (ensureDefined(data.text?.alignment) || "start").toLowerCase().trim();
        let textStart = inflationPaddingX2;
        let textAlign2 = "start" /* Start */;
        switch (rawAlignment2) {
          case "start" /* Start */:
          case "left" /* Left */: {
            textAlign2 = "start" /* Start */;
            textStart = inflationPaddingX2;
            if (isRtl()) {
              if (data.text?.forceTextAlign) {
                textAlign2 = "start" /* Start */;
              } else {
                textStart = boxWidth2 - inflationPaddingX2;
                textAlign2 = "end" /* End */;
              }
            }
            break;
          }
          case "center" /* Center */: {
            textAlign2 = "center" /* Center */;
            textStart = boxWidth2 / 2;
            break;
          }
          case "end" /* End */:
          case "right" /* Right */: {
            textAlign2 = "end" /* End */;
            textStart = boxWidth2 - inflationPaddingX2;
            if (isRtl() && data.text?.forceTextAlign) {
              textAlign2 = "end" /* End */;
            }
            break;
          }
          default: {
            console.warn(`[TextRenderer] Unknown text alignment "${data.text?.alignment}" in fallback; defaulting to Start.`);
            textStart = inflationPaddingX2;
            textAlign2 = "start" /* Start */;
          }
        }
        const textTop = inflationPaddingY2 + getScaledFontSize(data) / 2;
        const rotationPivot2 = defaultAnchor;
        this._internalData = {
          boxLeft: textBoxFinalX2,
          boxTop: textBoxFinalY2,
          boxWidth: boxWidth2,
          boxHeight: boxHeight2,
          textAlign: textAlign2,
          textTop,
          textStart,
          rotationPivot: rotationPivot2
        };
        return this._internalData;
      }
      const [rectPointA, rectPointB] = data.points;
      const rectMinX = Math.min(rectPointA.x, rectPointB.x);
      const rectMaxX = Math.max(rectPointA.x, rectPointB.x);
      const rectMinY = Math.min(rectPointA.y, rectPointB.y);
      const rectMaxY = Math.max(rectPointA.y, rectPointB.y);
      const boxSize = this._getBoxSize();
      const boxWidth = boxSize.width;
      const boxHeight = boxSize.height;
      let refX = 0;
      let refY = 0;
      switch ((data.text?.box?.alignment?.horizontal || "").toLowerCase()) {
        case "left" /* Left */:
          refX = rectMinX;
          break;
        case "center" /* Center */:
          refX = (rectMinX + rectMaxX) / 2;
          break;
        case "right" /* Right */:
          refX = rectMaxX;
          break;
      }
      switch ((data.text?.box?.alignment?.vertical || "").toLowerCase()) {
        case "top" /* Top */:
          refY = rectMinY;
          break;
        case "middle" /* Middle */:
          refY = (rectMinY + rectMaxY) / 2;
          break;
        case "bottom" /* Bottom */:
          refY = rectMaxY;
          break;
      }
      const rotationPivot = new Point(refX, refY);
      let textBoxFinalX = refX;
      let textBoxFinalY = refY;
      switch ((data.text?.box?.alignment?.horizontal || "").toLowerCase()) {
        case "left" /* Left */:
          textBoxFinalX = refX;
          break;
        case "center" /* Center */:
          textBoxFinalX = refX - boxWidth / 2;
          break;
        case "right" /* Right */:
          textBoxFinalX = refX - boxWidth;
          break;
      }
      switch ((data.text?.box?.alignment?.vertical || "").toLowerCase()) {
        case "top" /* Top */:
          textBoxFinalY = refY - boxHeight;
          break;
        case "middle" /* Middle */:
          textBoxFinalY = refY - boxHeight / 2;
          break;
        case "bottom" /* Bottom */:
          textBoxFinalY = refY;
          break;
      }
      textBoxFinalX += data.text?.box?.offset?.x || 0;
      textBoxFinalY += data.text?.box?.offset?.y || 0;
      const rawAlignment = (ensureDefined(data.text?.alignment) || "start").toLowerCase().trim();
      let textX = inflationPaddingX;
      let textAlign = "start" /* Start */;
      switch (rawAlignment) {
        case "start":
        case "left": {
          textAlign = "start" /* Start */;
          textX = inflationPaddingX;
          if (isRtl()) {
            if (data.text?.forceTextAlign) {
              textAlign = "start" /* Start */;
            } else {
              textX = boxWidth - inflationPaddingX;
              textAlign = "end" /* End */;
            }
          }
          break;
        }
        case "center": {
          textAlign = "center" /* Center */;
          textX = boxWidth / 2;
          break;
        }
        case "end":
        case "right": {
          textAlign = "end" /* End */;
          textX = boxWidth - inflationPaddingX;
          if (isRtl() && data.text?.forceTextAlign) {
            textAlign = "end" /* End */;
          }
          break;
        }
        default: {
          console.warn(`[TextRenderer] Unknown text alignment "${data.text?.alignment}"; defaulting to Start (padded left).`);
          textX = inflationPaddingX;
        }
      }
      const textY = inflationPaddingY + getScaledFontSize(data) / 2;
      this._internalData = {
        boxLeft: textBoxFinalX,
        boxTop: textBoxFinalY,
        boxWidth,
        boxHeight,
        textAlign,
        textTop: textY,
        // Offset from box top to text middle
        textStart: textX,
        // Offset from box left to text start
        rotationPivot
      };
      return this._internalData;
    }
    /**
     * Calculates the maximum pixel width among all wrapped lines of text.
     *
     * If word wrap is configured, this uses the fixed `wordWrapWidth` instead of measuring.
     *
     * @param lines - The array of wrapped text strings.
     * @returns The maximum width in pixels.
     * @private
     */
    _getLinesMaxWidth(lines) {
      const data = ensureNotNull(this._data);
      createCacheCanvas();
      const ctx = ensureNotNull(cacheCanvas);
      ctx.font = this.fontStyle();
      if (data.text?.wordWrapWidth && !data.text?.forceCalculateMaxLineWidth) {
        return data.text.wordWrapWidth * getFontAwareScale(data);
      }
      let maxWidth = 0;
      for (const line2 of lines) {
        maxWidth = Math.max(maxWidth, ctx.measureText(line2).width);
      }
      return maxWidth;
    }
    /**
     * Calculates and caches the {@link LinesInfo} structure.
     *
     * This performs the word wrapping, checks for max height constraints (truncating lines if necessary),
     * and calculates the max line width.
     *
     * @returns The cached {@link LinesInfo} object.
     * @private
     */
    _getLinesInfo() {
      if (null === this._linesInfo) {
        const data = ensureNotNull(this._data);
        let lines = textWrap(ensureDefined(data.text?.value), this.fontStyle(), data.text?.wordWrapWidth);
        if (data.text?.box?.maxHeight !== void 0 && data.text.box.maxHeight > 0) {
          const maxHeight = ensureDefined(data.text?.box?.maxHeight);
          const scaledFontSize = getScaledFontSize(data);
          const scaledPadding = getScaledPadding(data);
          const lineHeightWithSpacing = scaledFontSize + scaledPadding;
          let maxLines;
          if (lineHeightWithSpacing > 0) {
            maxLines = Math.floor((maxHeight + scaledPadding) / lineHeightWithSpacing);
          } else {
            maxLines = Infinity;
          }
          if (lines.length > maxLines) {
            lines = lines.slice(0, maxLines);
          }
        }
        this._linesInfo = { linesMaxWidth: this._getLinesMaxWidth(lines), lines };
      }
      return this._linesInfo;
    }
    /**
     * Calculates and caches the {@link FontInfo} structure, including the final CSS font string and pixel size.
     *
     * This is used once to configure the drawing context and repeatedly for text width measurement.
     *
     * @returns The cached {@link FontInfo} object.
     * @private
     */
    _getFontInfo() {
      if (this._fontInfo === null) {
        const data = ensureNotNull(this._data);
        const fontSize = getScaledFontSize(data);
        const fontStyle = (data.text?.font?.bold ? "bold " : "") + (data.text?.font?.italic ? "italic " : "") + fontSize + "px " + ensureDefined(data.text?.font?.family);
        this._fontInfo = { fontStyle, fontSize };
      }
      return this._fontInfo;
    }
    /**
     * Calculates and caches the total pixel dimensions of the text box.
     *
     * This uses the results of `_getLinesInfo` and the configured padding/inflation options.
     *
     * @returns The cached {@link BoxSize} object.
     * @private
     */
    _getBoxSize() {
      if (null === this._boxSize) {
        const linesInfo = this._getLinesInfo();
        const data = ensureNotNull(this._data);
        this._boxSize = {
          width: getBoxWidth(data, linesInfo.linesMaxWidth),
          height: getBoxHeight(data, linesInfo.lines.length)
        };
      }
      return this._boxSize;
    }
    /**
     * Calculates and caches the four corner points of the rotated text box bounding polygon in screen coordinates.
     *
     * This polygon is the basis for accurate hit testing on the rotated element.
     *
     * @returns An array of four {@link Point} objects defining the rotated bounding box.
     * @private
     */
    _getPolygonPoints() {
      if (null !== this._polygonPoints) {
        return this._polygonPoints;
      }
      if (null === this._data) {
        return [];
      }
      const { boxLeft, boxTop, boxWidth, boxHeight } = this._getInternalData();
      const pivot = this._getRotationPoint();
      const angleDegrees = this._data.text?.box?.angle || 0;
      const angle = -angleDegrees * Math.PI / 180;
      this._polygonPoints = [
        rotatePoint(new Point(boxLeft, boxTop), pivot, angle),
        rotatePoint(new Point(boxLeft + boxWidth, boxTop), pivot, angle),
        rotatePoint(new Point(boxLeft + boxWidth, boxTop + boxHeight), pivot, angle),
        rotatePoint(new Point(boxLeft, boxTop + boxHeight), pivot, angle)
      ];
      return this._polygonPoints;
    }
    /**
     * Retrieves the pivot point in screen coordinates around which the text box is rotated.
     *
     * This point is calculated and stored in the internal data cache by `_getInternalData`.
     *
     * @returns A {@link Point} object representing the rotation pivot.
     * @private
     */
    _getRotationPoint() {
      const internalData = this._getInternalData();
      return internalData.rotationPivot;
    }
  };
  var CircleRenderer = class {
    /**
     * Initializes the Circle Renderer.
     *
     * @param hitTest - An optional, pre-configured {@link HitTestResult} template.
     */
    constructor(hitTest) {
      this._data = null;
      this._mediaSize = { width: 0, height: 0 };
      this._hitTest = hitTest || new HitTestResult(2 /* MovePoint */);
    }
    /**
     * Sets the data payload required to draw and hit-test the circle.
     *
     * @param data - The {@link CircleRendererData} containing the points and styling options.
     * @returns void
     */
    setData(data) {
      this._data = data;
    }
    /**
     * Draws the circle onto the chart pane, handling both the background fill and the border stroke.
     *
     * The radius is dynamically calculated as the distance between the two input points.
     *
     * @param target - The {@link CanvasRenderingTarget2D} provided by Lightweight Charts.
     * @returns void
     */
    draw(target) {
      if (!this._data || !this._data.points || this._data.points.length < 2) {
        return;
      }
      target.useMediaCoordinateSpace(({ context: ctx, mediaSize }) => {
        this._mediaSize = mediaSize;
        const { background, border, points } = this._data;
        const [point0, point1] = points;
        const centerX = point0.x;
        const centerY = point0.y;
        const radius = point0.subtract(point1).length();
        if (radius <= 0) {
          return;
        }
        if (background?.color) {
          ctx.fillStyle = background.color;
          ctx.beginPath();
          ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
          ctx.fill();
        }
        if (border?.width && border.width > 0 && border.color) {
          ctx.strokeStyle = border.color;
          ctx.lineWidth = border.width;
          setLineStyle(ctx, border.style || h.Solid);
          ctx.beginPath();
          ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
          ctx.stroke();
        }
      });
    }
    /**
     * Performs a hit test on the circle's perimeter and its optional background fill area.
     *
     * Perimeter hit testing uses a tolerance around the calculated radius.
     *
     * @param x - The X coordinate for the hit test.
     * @param y - The Y coordinate for the hit test.
     * @returns A {@link HitTestResult} if the circle is hit, otherwise `null`.
     */
    hitTest(x2, y2) {
      if (!this._data || !this._data.points || this._data.points.length < 2 || !this._mediaSize.width || !this._mediaSize.height) {
        return null;
      }
      const { points, hitTestBackground, toolDefaultHoverCursor, toolDefaultDragCursor } = this._data;
      const [point0, point1] = points;
      const clickedPoint = new Point(x2, y2);
      const centerX = point0.x;
      const centerY = point0.y;
      const radius = point0.subtract(point1).length();
      if (radius <= 0) {
        return null;
      }
      const distanceToCenter = new Point(centerX, centerY).subtract(clickedPoint).length();
      const lineWidth = this._data.border?.width || 0;
      const hitTestTolerance = interactionTolerance2.line;
      if (Math.abs(distanceToCenter - radius) <= hitTestTolerance) {
        const suggestedCursor = toolDefaultHoverCursor || "pointer" /* Pointer */;
        return new HitTestResult(2 /* MovePoint */, { pointIndex: null, suggestedCursor });
      }
      if (hitTestBackground && distanceToCenter < radius) {
        const suggestedCursor = toolDefaultDragCursor || "grabbing" /* Grabbing */;
        return new HitTestResult(3 /* MovePointBackground */, { pointIndex: null, suggestedCursor });
      }
      return null;
    }
  };

  // upstream/core/src/rendering/composite-renderer.ts
  var CompositeRenderer = class {
    constructor() {
      this._renderers = [];
    }
    /**
     * Appends a renderer to the composite.
     *
     * Renderers are drawn in the order they are appended, from first to last.
     *
     * @param renderer - The {@link IPaneRenderer} to add.
     * @returns void
     */
    append(renderer) {
      this._renderers.push(renderer);
    }
    /**
     * Clears all contained renderers from the composite.
     *
     * This is typically used by views when updating, to rebuild the set of renderers
     * needed for the current tool state.
     *
     * @returns void
     */
    clear() {
      this._renderers.length = 0;
    }
    /**
     * Checks if the composite contains any renderers.
     * @returns `true` if no renderers are present, `false` otherwise.
     */
    isEmpty() {
      return this._renderers.length === 0;
    }
    /**
     * Draws all contained renderers in sequence using the provided rendering target.
     *
     * @param target - The {@link CanvasRenderingTarget2D} provided by Lightweight Charts.
     * @returns void
     */
    draw(target) {
      if (this.isEmpty()) {
        return;
      }
      this._renderers.forEach((renderer) => {
        renderer.draw(target);
      });
    }
    /**
     * Performs a hit test by querying all contained renderers in reverse order (topmost first).
     *
     * This simulates the Z-order stack. If multiple renderers are hit, the result from the
     * one closest to the top of the stack will be returned.
     *
     * @param x - The X coordinate for the hit test.
     * @param y - The Y coordinate for the hit test.
     * @returns The {@link HitTestResult} of the topmost hit renderer, or `null` if nothing is hit.
     */
    hitTest(x2, y2) {
      for (let i = this._renderers.length - 1; i >= 0; i--) {
        const renderer = this._renderers[i];
        if (renderer.hitTest) {
          const hitResult = renderer.hitTest(x2, y2);
          if (hitResult !== null) {
            return hitResult;
          }
        }
      }
      return null;
    }
  };

  // upstream/core/src/views/line-tool-pane-view.ts
  var LineToolPaneView = class {
    /**
     * Initializes the Pane View.
     * 
     * @param tool - The specific line tool model.
     * @param chart - The chart API instance.
     * @param series - The series API instance.
     */
    constructor(tool, chart, series) {
      /**
       * Internal cache of the tool's points converted to screen coordinates (pixels).
       * These are recalculated whenever `_updatePoints` is called.
       * @protected
       */
      this._points = [];
      // Screen coordinates of the tool's defining points
      /**
       * Dirty flag indicating if the view's data is out of sync with the model.
       * If `true`, `_updateImpl` will be called during the next render cycle.
       * @protected
       */
      this._invalidated = true;
      // Flag to indicate if the view needs updating
      /**
       * Collection of renderers responsible for drawing the interactive anchor points (handles).
       * These are reused to avoid unnecessary object creation.
       * @protected
       */
      this._lineAnchorRenderers = [];
      this._tool = tool;
      this._chart = chart;
      this._series = series;
      this._renderer = new CompositeRenderer();
      this._rectangleRenderer = new RectangleRenderer();
      this._labelRenderer = new TextRenderer();
    }
    /**
     * Updates the series reference used for price-to-coordinate conversions.
     * 
     * This is called by the `BaseLineTool` when it is attached/re-attached to a series.
     * It is critical for multi-pane setups where series instances might be swapped.
     * 
     * @param series - The fresh ISeriesApi instance.
     */
    updateSeries(series) {
      this._series = series;
      this._invalidated = true;
    }
    /**
     * Signals that the view's data or options have changed.
     * 
     * Sets the `_invalidated` flag to `true`, forcing a recalculation of geometry
     * and render data during the next paint cycle.
     * 
     * @param updateType - The type of update (e.g., 'data', 'options').
     */
    update(updateType) {
      this._invalidated = true;
      if (updateType === "options") {
        this._labelRenderer.forceInvalidate();
      }
    }
    /**
    * Retrieves the renderer for the current frame.
    * 
    * This override optimizes performance by utilizing the tool's micro-cached 
    * dimensions instead of hitting the DOM directly during the update cycle.
    * 
    * @returns The {@link IPaneRenderer} to be drawn, or `null` if nothing should be rendered.
    * @override
    */
    renderer() {
      if (this._tool._isDestroying) {
        return null;
      }
      if (this._invalidated) {
        const height = this._tool.getChartDrawingHeight();
        const width = this._tool.getChartDrawingWidth();
        if (height <= 0 || width <= 0) {
          this._renderer.clear();
          return null;
        }
        this._updateImpl(height, width);
        this._invalidated = false;
      }
      return this._renderer;
    }
    /**
     * Converts the tool's logical points (Time/Price) into screen coordinates (Pixels).
     * 
     * This method accesses the chart's time scale and the series' price scale to perform
     * the conversion. It populates the `_points` array.
     * 
     * @returns `true` if all points were successfully converted, `false` if scale data is missing.
     * @protected
     */
    _updatePoints() {
      const timeScaleApi = this._chart.timeScale();
      const priceScale = this._tool.priceScale();
      if (timeScaleApi.getVisibleLogicalRange() === null || !priceScale) {
        return false;
      }
      this._points = [];
      const sourcePoints = this._tool.points();
      for (let i = 0; i < sourcePoints.length; i++) {
        const point = this._tool.pointToScreenPoint(sourcePoints[i]);
        if (!point) {
          return false;
        }
        point.data = i;
        this._points.push(point);
      }
      return true;
    }
    /**
     * The core update logic for the view.
     * 
     * This method is called when the view is invalidated. It is responsible for:
     * 1. Clearing the composite renderer.
     * 2. Updating point coordinates via `_updatePoints`.
     * 3. Constructing the specific renderers (lines, shapes) required for the tool's current state.
     * 4. Adding interaction anchors if applicable.
     * 
     * @param height - The current height of the pane in pixels.
     * @param width - The current width of the pane in pixels.
     * @protected
     */
    _updateImpl(height, width) {
      this._renderer.clear();
      if (!this._tool.options().visible) {
        return;
      }
      if (this._updatePoints()) {
        if (this.areAnchorsVisible() && this._points.length > 0) {
          this._addAnchors(this._renderer);
        }
      }
    }
    /**
     * Determines if the tool's interaction anchors (resize handles) should be visible.
     * 
     * Anchors are typically shown when the tool is selected, hovered, being edited,
     * or currently being drawn (not finished).
     * 
     * @returns `true` if anchors should be drawn.
     * @protected
     */
    areAnchorsVisible() {
      return this._tool.isHovered() || this._tool.isSelected() || this._tool.isEditing() || !this._tool.isFinished();
    }
    /**
     * Adds anchor renderers to the composite renderer.
     * 
     * This method is intended to be overridden or used by subclasses to place
     * resize handles at specific points (e.g., corners of a rectangle, ends of a line).
     * 
     * @param renderer - The composite renderer to append anchors to.
     * @protected
     */
    _addAnchors(renderer) {
    }
    /**
     * Factory method to create or recycle a `LineAnchorRenderer`.
     * 
     * It configures the anchor with standard styling (colors, hit test logic) and
     * specific interaction data (index, cursor type).
     * 
     * @param data - Configuration data for the anchor (points, cursors).
     * @param index - The index in the internal renderer array (for recycling).
     * @returns A configured {@link LineAnchorRenderer}.
     * @protected
     */
    createLineAnchor(data, index) {
      let renderer = this._lineAnchorRenderers[index];
      if (!renderer) {
        renderer = new LineAnchorRenderer(this._chart);
        this._lineAnchorRenderers.push(renderer);
      }
      const toolOptions = this._tool.options();
      renderer.setData({
        ...data,
        radius: 6,
        // Default radius
        strokeWidth: 1,
        // Default stroke width
        color: "#1E53E5",
        // Default color (blue)
        hoveredStrokeWidth: 4,
        // Default hovered stroke width
        selected: this._tool.isSelected(),
        visible: this.areAnchorsVisible(),
        currentPoint: this._tool.currentPoint(),
        // Mouse position
        backgroundColors: this._lineAnchorColors(data.points),
        // Colors for anchors' backgrounds
        editedPointIndex: this._tool.isEditing() ? this._tool.editedPointIndex() : null,
        hitTestType: 4 /* ChangePoint */
        // Default hit test type for anchors
      });
      return renderer;
    }
    /**
     * Helper to determine the background color for anchor points.
     * 
     * By default, it attempts to match the chart's background color to make hollow
     * anchors look transparent or blend in. Subclasses can override this for custom styling.
     * 
     * @param points - The list of anchor points.
     * @returns An array of color strings corresponding to each point.
     * @protected
     */
    _lineAnchorColors(points) {
      const chartOptions = this._chart.options();
      const backgroundColor = chartOptions.layout.background;
      const defaultAnchorColor = backgroundColor.type === "solid" ? backgroundColor.color : "rgba(0, 0, 0, 0)";
      return points.map((point) => defaultAnchorColor);
    }
  };

  // upstream/core/src/index.ts
  function createLineToolsPlugin(chart, series) {
    try {
      if (!chart || typeof chart.timeScale !== "function") {
        throw new Error("A valid Lightweight Charts chart instance must be provided.");
      }
      if (!series || typeof series.priceScale !== "function") {
        throw new Error("A valid Lightweight Charts series instance must be provided.");
      }
      console.log("Initializing Line Tools Core Plugin...");
      const horzScaleBehavior = chart.horzBehaviour();
      const plugin = new LineToolsCorePlugin(chart, series, horzScaleBehavior);
      return plugin;
    } catch (error) {
      console.error("Failed to initialize Line Tools Core Plugin:", error.message);
      return createDummyPluginApi();
    }
  }

  // upstream/lines/src/views/LineToolTrendLinePaneView.ts
  var LineToolTrendLinePaneView = class extends LineToolPaneView {
    /**
     * Initializes the Trend Line View.
     *
     * @param source - The specific Trend Line model instance.
     * @param chart - The Chart API.
     * @param series - The Series API.
     */
    constructor(source, chart, series) {
      super(source, chart, series);
      this._segmentRenderer = new SegmentRenderer();
      this._textRenderer = new TextRenderer();
    }
    /**
     * Retrieves the internal `SegmentRenderer` instance used to draw the main line.
     *
     * This can be useful for derived classes (like `LineToolArrowPaneView`) if they need
     * to inspect or modify the renderer's state directly, though usually configuration is done via options.
     *
     * @returns The active {@link SegmentRenderer}.
     */
    getSegmentRenderer() {
      return this._segmentRenderer;
    }
    /**
     * Retrieves the final `CompositeRenderer` for the current render cycle.
     *
     * **Architecture Note:**
     * This override ensures that `_updateImpl` is called if the view is marked as invalidated.
     * This "lazy update" pattern ensures that expensive geometry calculations (like text rotation
     * or culling) only happen once per frame, just before drawing.
     *
     * @returns The fully configured {@link IPrimitivePaneRenderer}, or `null` if nothing should be drawn.
     * @override
     */
    renderer() {
      if (this._invalidated) {
        this._updateImpl(0, 0);
      }
      return this._renderer;
    }
    /**
     * The core update logic for the Trend Line View.
     *
     * This method is responsible for translating the tool's data model into visual renderers.
     * It performs visibility checks (culling), coordinates conversion, and configures
     * the sub-renderers (Segment and Text) based on the current options.
     *
     * @param height - The height of the pane.
     * @param width - The width of the pane.
     * @protected
     * @override
     */
    _updateImpl(height, width) {
      this._invalidated = false;
      this._renderer.clear();
      const options = this._tool.options();
      if (!options.visible) {
        return;
      }
      if (this._tool.points().length < this._tool.pointsCount) {
        return;
      }
      if (this._tool.isCulled()) {
        return;
      }
      const hasScreenPoints = this._updatePoints();
      if (!hasScreenPoints) {
        return;
      }
      const [point0, point1] = this._points;
      const segmentPoints = [point0, point1];
      const lineOptions = deepCopy(options.line);
      lineOptions.join = lineOptions.join || "miter" /* Miter */;
      lineOptions.cap = lineOptions.cap || "butt" /* Butt */;
      this._segmentRenderer.setData({
        points: segmentPoints,
        line: lineOptions,
        toolDefaultHoverCursor: options.defaultHoverCursor,
        toolDefaultDragCursor: options.defaultDragCursor
      });
      this._renderer.append(this._segmentRenderer);
      if (options.text.value) {
        const [point02, point12] = this._points;
        let textLocationPoint;
        const horizontalAlignment = (options.text.box?.alignment?.horizontal || "").toLowerCase();
        if (horizontalAlignment === "left" /* Left */.toLowerCase()) {
          textLocationPoint = point02;
        } else if (horizontalAlignment === "right" /* Right */.toLowerCase()) {
          textLocationPoint = point12;
        } else {
          const lineMidpointX = (point02.x + point12.x) / 2;
          const lineMidpointY = (point02.y + point12.y) / 2;
          textLocationPoint = new AnchorPoint(lineMidpointX, lineMidpointY, 0);
        }
        const textAttachmentPoint = textLocationPoint;
        const dx = point12.x - point02.x;
        const dy = point12.y - point02.y;
        const angleRadians = Math.atan2(dy, dx);
        const finalAngleRadians = -angleRadians;
        const lineSlopeAngleDegrees = finalAngleRadians * (180 / Math.PI);
        const userAngleOffsetDegrees = options.text.box?.angle || 0;
        const finalCumulativeAngleDegrees = lineSlopeAngleDegrees + userAngleOffsetDegrees;
        const textOptions = deepCopy(options.text);
        textOptions.box = { ...textOptions.box, angle: finalCumulativeAngleDegrees };
        const textRendererData = {
          // Text box dimensions are defined by the area between these two points.
          // For text attached to a point, we use two identical points.
          points: [textAttachmentPoint, textAttachmentPoint],
          text: textOptions,
          // Set up hit testing for the text box area
          hitTestBackground: true,
          toolDefaultHoverCursor: options.defaultHoverCursor,
          toolDefaultDragCursor: options.defaultDragCursor
        };
        this._textRenderer.setData(textRendererData);
        this._renderer.append(this._textRenderer);
      }
      this._addAnchors(this._renderer);
    }
    /**
     * Adds the interactive anchor points (handles) to the renderer.
     *
     * For a Trend Line, this places two handles:
     * - One at the Start Point (P0).
     * - One at the End Point (P1).
     *
     * It assigns the `DiagonalNwSeResize` cursor to both, indicating to the user that
     * these points can be dragged freely in 2D space.
     *
     * @param renderer - The composite renderer to append anchors to.
     * @protected
     * @override
     */
    _addAnchors(renderer) {
      if (this._points.length < 2) return;
      const [point0, point1] = this._points;
      const anchorData = {
        points: [point0, point1],
        pointsCursorType: ["nwse-resize" /* DiagonalNwSeResize */, "nwse-resize" /* DiagonalNwSeResize */]
      };
      renderer.append(this.createLineAnchor(anchorData, 0));
    }
  };

  // upstream/lines/src/model/LineToolTrendLine.ts
  var TrendLineOptionDefaults = {
    visible: true,
    editable: true,
    defaultHoverCursor: "pointer" /* Pointer */,
    defaultDragCursor: "grabbing" /* Grabbing */,
    defaultAnchorHoverCursor: "pointer" /* Pointer */,
    defaultAnchorDragCursor: "grabbing" /* Grabbing */,
    notEditableCursor: "not-allowed" /* NotAllowed */,
    showPriceAxisLabels: true,
    showTimeAxisLabels: true,
    priceAxisLabelAlwaysVisible: false,
    timeAxisLabelAlwaysVisible: false,
    // Specific Options for TrendLineToolOptions
    line: {
      width: 1,
      color: "#2962ff",
      // default blue
      style: h.Solid,
      extend: { left: false, right: false },
      end: { left: 0 /* Normal */, right: 0 /* Normal */ }
    },
    text: {
      value: "",
      padding: 0,
      wordWrapWidth: 0,
      forceTextAlign: false,
      forceCalculateMaxLineWidth: false,
      alignment: "center" /* Center */,
      font: { family: "sans-serif", color: "#2962ff", size: 12, bold: false, italic: false },
      box: {
        scale: 1,
        angle: 0,
        alignment: { vertical: "middle" /* Middle */, horizontal: "center" /* Center */ }
        // Default box and shadow options
      }
    }
    // Ensure the structure of TextOptions is complete if TextToolOptions requires it
  };
  var LineToolTrendLine = class extends BaseLineTool {
    /**
     * Initializes the Trend Line tool.
     *
     * **Tutorial Note on Logic:**
     * 1. It starts with the `TrendLineOptionDefaults`.
     * 2. It merges any user-provided `options` on top.
     * 3. It instantiates the specific `LineToolTrendLinePaneView`, which handles the actual canvas rendering.
     *
     * @param coreApi - The Core Plugin API.
     * @param chart - The Lightweight Charts Chart API.
     * @param series - The Series API this tool is attached to.
     * @param horzScaleBehavior - The horizontal scale behavior for time conversion.
     * @param options - Configuration overrides.
     * @param points - Initial points (if restoring state).
     * @param priceAxisLabelStackingManager - The manager for label collision.
     */
    constructor(coreApi, chart, series, horzScaleBehavior, options = {}, points = [], priceAxisLabelStackingManager) {
      const finalOptions = deepCopy(TrendLineOptionDefaults);
      merge(finalOptions, options);
      super(
        coreApi,
        chart,
        series,
        horzScaleBehavior,
        finalOptions,
        points,
        "TrendLine",
        2,
        priceAxisLabelStackingManager
      );
      /**
       * The unique identifier for this tool type ('TrendLine').
       *
       * @override
       */
      this.toolType = "TrendLine";
      /**
       * Defines the number of anchor points required to draw this tool.
       *
       * A Trend Line always consists of exactly **2 points** (Start and End).
       *
       * @override
       */
      this.pointsCount = 2;
      this._setPaneViews([new LineToolTrendLinePaneView(this, this._chart, this._series)]);
    }
    /**
     * Explicitly defines the highest valid index for an interactive anchor point.
     *
     * Since `pointsCount` is 2, the valid indices are 0 and 1. Therefore, the maximum index is 1.
     * The `InteractionManager` uses this to ensure it tracks drag gestures for both ends of the line.
     *
     * @override
     * @returns `1`
     */
    maxAnchorIndex() {
      return 1;
    }
    /**
     * Confirms that this tool can be created via the "Click-Click" method.
     *
     * **Interaction Flow:**
     * 1. User clicks once to set the Start Point (P1).
     * 2. User moves the mouse (ghost line follows).
     * 3. User clicks again to set the End Point (P2).
     *
     * @override
     * @returns `true`
     */
    supportsClickClickCreation() {
      return true;
    }
    /**
     * Confirms that this tool can be created via the "Click-Drag" method.
     *
     * **Interaction Flow:**
     * 1. User presses mouse down to set the Start Point (P1).
     * 2. User drags the mouse while holding the button.
     * 3. User releases the mouse button to set the End Point (P2).
     *
     * @override
     * @returns `true`
     */
    supportsClickDragCreation() {
      return true;
    }
    /**
     * Enables geometric constraints (Shift key) during "Click-Click" creation.
     *
     * If `true`, holding Shift while hovering to place the second point will lock the line
     * to specific angles (e.g., horizontal, vertical, or 45-degree increments).
     *
     * @override
     * @returns `true`
     */
    supportsShiftClickClickConstraint() {
      return true;
    }
    /**
     * Enables geometric constraints (Shift key) during "Click-Drag" creation.
     *
     * If `true`, holding Shift while dragging to place the second point will lock the line
     * to specific angles.
     *
     * @override
     * @returns `true`
     */
    supportsShiftClickDragConstraint() {
      return true;
    }
    /**
     * Implements the specific geometric constraint logic when the user holds the Shift key while drawing or editing.
     *
     * **Tutorial Note:**
     * For a standard Trend Line, holding Shift triggers a **Price Lock** (Horizontal Lock).
     * 1. It identifies the "Anchor Point" (the point *not* being moved).
     * 2. It takes the Y-coordinate (Price) of that anchor.
     * 3. It forces the point being moved to align with that Y-coordinate.
     *
     * This allows users to easily draw perfectly horizontal lines by holding Shift.
     *
     * @param pointIndex - The index of the point being moved (0 or 1).
     * @param rawScreenPoint - The actual mouse position on screen.
     * @param phase - Whether we are creating the tool or editing an existing one.
     * @param originalLogicalPoint - The logical position of the point being moved before the drag started.
     * @param allOriginalLogicalPoints - The state of all points before the drag started.
     * @returns A result containing the constrained screen point and a hint ('price') that we snapped to a specific price level.
     * @override
     */
    getShiftConstrainedPoint(pointIndex, rawScreenPoint, phase, originalLogicalPoint, allOriginalLogicalPoints) {
      let constraintSourceLogicalPoint = null;
      if (phase === "creation" /* Creation */) {
        constraintSourceLogicalPoint = originalLogicalPoint;
      } else {
        const otherPointIndex = pointIndex === 0 ? 1 : 0;
        constraintSourceLogicalPoint = allOriginalLogicalPoints[otherPointIndex];
      }
      if (!constraintSourceLogicalPoint) {
        return { point: rawScreenPoint, snapAxis: "none" };
      }
      const constraintSourceScreenPoint = this.pointToScreenPoint(constraintSourceLogicalPoint);
      if (!constraintSourceScreenPoint) {
        return { point: rawScreenPoint, snapAxis: "none" };
      }
      const constrainedY = constraintSourceScreenPoint.y;
      return {
        point: new Point(rawScreenPoint.x, constrainedY),
        snapAxis: "price"
      };
    }
    /**
     * Updates the logical coordinates of a specific anchor point.
     *
     * While this implementation currently delegates directly to the base class, overriding it here
     * allows the Trend Line to intercept point updates if custom validation logic were needed in the future.
     *
     * @param index - The index of the point to update (0 or 1).
     * @param point - The new logical coordinates.
     * @override
     */
    setPoint(index, point) {
      super.setPoint(index, point);
    }
    /**
     * Performs the hit test to see if the mouse is hovering over this tool.
     *
     * **Architecture Note:**
     * The **Model** (this class) knows *data* (time/price), but it doesn't know *pixels* (where lines are drawn).
     * The **View** (`LineToolTrendLinePaneView`) knows pixels.
     *
     * Therefore, this method retrieves the active Pane View and asks its **Composite Renderer**
     * to perform the hit test. This ensures that what the user *sees* is exactly what they *click*.
     *
     * @param x - X coordinate in pixels.
     * @param y - Y coordinate in pixels.
     * @returns A hit result if the mouse is over the line or an anchor, otherwise `null`.
     * @override
     */
    _internalHitTest(x2, y2) {
      if (!this._paneViews || this._paneViews.length === 0 || !this._paneViews[0]) {
        return null;
      }
      const paneView = this._paneViews[0];
      const compositeRenderer = paneView.renderer();
      if (!compositeRenderer || !compositeRenderer.hitTest) {
        return null;
      }
      const hitResult = compositeRenderer.hitTest(x2, y2);
      return hitResult;
    }
    /**
    	 * Calculates the Trend Line's visibility based on its geometric points and potential extensions.
    	 * 
    	 * ### Tutorial Note on Trend Line Culling
    	 * A Trend Line can be a simple finite segment, a Ray (infinite in one direction), or 
    	 * an Extended Line (infinite in both directions). 
    	 * 
    	 * Because these tools can exist "on-screen" even when their anchor points are "off-screen" 
    	 * (e.g., a Ray passing through the viewport from a distance), we cannot use a simple 
    	 * bounding box check.
    	 * 
    	 * This method passes the `options.line.extend` flags to the core culling engine. 
    	 * This instructs the engine to use robust parametric clipping math (Slab-Clipping) 
    
    	 * to determine if any part of the infinite line projection intersects the current viewport.
    	 * 
    	 * @protected
    	 * @override
    	 */
    updateCullingState() {
      const points = this.points();
      const options = this.options();
      const cullingState = getToolCullingState(
        points,
        this,
        options.line.extend
      );
      this._setIsCulled(cullingState !== "visible" /* Visible */);
    }
  };

  // upstream/lines/src/views/LineToolExtendedLinePaneView.ts
  var LineToolExtendedLinePaneView = class extends LineToolTrendLinePaneView {
    /**
     * Initializes the Extended Line View.
     *
     * @param source - The specific Extended Line model instance.
     * @param chart - The Chart API.
     * @param series - The Series API.
     */
    constructor(source, chart, series) {
      super(source, chart, series);
    }
    // NOTE: No need to override the renderer() or _updateImpl() if the parent correctly
    // reads and uses the tool's options() which now contains the 'extend: { left: true, right: true }' property.
  };

  // upstream/lines/src/model/LineToolExtendedLine.ts
  var ExtendedLineSpecificOverrides = {
    line: {
      extend: { left: true, right: true }
    }
  };
  var LineToolExtendedLine = class extends LineToolTrendLine {
    // Still a 2-point tool
    /**
     * Initializes the Extended Line tool.
     *
     * **Tutorial Note on Option Merging:**
     * 1. **Base Defaults:** Start with `TrendLineOptionDefaults`.
     * 2. **Subclass Overrides:** Merge `ExtendedLineSpecificOverrides` to force `extend: { left: true, right: true }`.
     * 3. **User Options:** Merge the `options` passed by the user.
     *
     * This setup ensures the line extends infinitely by default, but still allows the user to
     * customize other aspects like color, width, or text.
     *
     * @param coreApi - The Core Plugin API.
     * @param chart - The Lightweight Charts Chart API.
     * @param series - The Series API this tool is attached to.
     * @param horzScaleBehavior - The horizontal scale behavior.
     * @param options - Configuration overrides.
     * @param points - Initial points.
     * @param priceAxisLabelStackingManager - The manager for label collision.
     */
    constructor(coreApi, chart, series, horzScaleBehavior, options = {}, points = [], priceAxisLabelStackingManager) {
      const finalOptions = deepCopy(TrendLineOptionDefaults);
      merge(finalOptions, deepCopy(ExtendedLineSpecificOverrides));
      merge(finalOptions, options);
      super(
        coreApi,
        chart,
        series,
        horzScaleBehavior,
        finalOptions,
        points,
        priceAxisLabelStackingManager
      );
      /**
       * The unique identifier for this tool type ('ExtendedLine').
       *
       * @override
       */
      this.toolType = "ExtendedLine";
      /**
       * Defines the number of anchor points required to draw this tool.
       *
       * An Extended Line requires exactly **2 points** to define the slope and position of the infinite line.
       *
       * @override
       */
      this.pointsCount = 2;
      this._setPaneViews([new LineToolExtendedLinePaneView(this, this._chart, this._series)]);
      console.log(`ExtendedLine Tool created with ID: ${this.id()}`);
    }
    // NOTE: All core logic (hitTest, shift constraints, normalize) is inherited from LineToolTrendLine.
  };

  // upstream/lines/src/views/LineToolArrowPaneView.ts
  var LineToolArrowPaneView = class extends LineToolTrendLinePaneView {
    /**
     * Initializes the Arrow Pane View.
     *
     * @param source - The specific Arrow model instance.
     * @param chart - The Chart API.
     * @param series - The Series API.
     */
    constructor(source, chart, series) {
      super(source, chart, series);
    }
    // NOTE: No need to override the renderer() or _updateImpl() as the parent's logic is fully reusable.
  };

  // upstream/lines/src/model/LineToolArrow.ts
  var ArrowSpecificOverrides = {
    line: {
      end: { right: 1 /* Arrow */ }
      // Key change: Arrow end on the right side
    }
  };
  var LineToolArrow = class extends LineToolTrendLine {
    // Still a 2-point tool
    /**
     * Initializes the Arrow tool.
     *
     * **Tutorial Note on Option Merging:**
     * This constructor demonstrates the correct hierarchy for applying options in a derived tool:
     * 1. **Base Defaults:** Start with `TrendLineOptionDefaults` to get standard line/text settings.
     * 2. **Subclass Overrides:** Merge `ArrowSpecificOverrides` (which sets `line.end.right = LineEnd.Arrow`).
     * 3. **User Options:** Merge the `options` passed by the user.
     *
     * This order ensures that the Arrow always looks like an arrow by default, but the user
     * still has the final say (e.g., they could theoretically turn off the arrow tip via options).
     *
     * @param coreApi - The Core Plugin API.
     * @param chart - The Lightweight Charts Chart API.
     * @param series - The Series API this tool is attached to.
     * @param horzScaleBehavior - The horizontal scale behavior.
     * @param options - Configuration overrides.
     * @param points - Initial points.
     * @param priceAxisLabelStackingManager - The manager for label collision.
     */
    constructor(coreApi, chart, series, horzScaleBehavior, options = {}, points = [], priceAxisLabelStackingManager) {
      const finalOptions = deepCopy(TrendLineOptionDefaults);
      merge(finalOptions, deepCopy(ArrowSpecificOverrides));
      merge(finalOptions, options);
      super(
        coreApi,
        chart,
        series,
        horzScaleBehavior,
        finalOptions,
        points,
        priceAxisLabelStackingManager
      );
      /**
       * The unique identifier for this tool type ('Arrow').
       *
       * @override
       */
      this.toolType = "Arrow";
      /**
       * Defines the number of anchor points required to draw this tool.
       *
       * Like its parent Trend Line, an Arrow is defined by exactly **2 points** (Tail and Head).
       *
       * @override
       */
      this.pointsCount = 2;
      this._setPaneViews([new LineToolArrowPaneView(this, this._chart, this._series)]);
      console.log(`Arrow Tool created with ID: ${this.id()}`);
    }
    // NOTE: All core logic (hitTest, shift constraints, normalize) is inherited from LineToolTrendLine.
  };

  // upstream/lines/src/views/LineToolRayPaneView.ts
  var LineToolRayPaneView = class extends LineToolTrendLinePaneView {
    /**
     * Initializes the Ray View.
     *
     * @param source - The specific Ray model instance.
     * @param chart - The Chart API.
     * @param series - The Series API.
     */
    constructor(source, chart, series) {
      super(source, chart, series);
    }
    // NOTE: No need to override the renderer() or _updateImpl() as the parent's logic is fully reusable.
  };

  // upstream/lines/src/model/LineToolRay.ts
  var RaySpecificOverrides = {
    line: {
      extend: { right: true }
      // Key change: Extended to the right
    }
  };
  var LineToolRay = class extends LineToolTrendLine {
    // Still a 2-point tool
    /**
     * Initializes the Ray tool.
     *
     * **Tutorial Note on Construction:**
     * 1. **Base Defaults:** Start with `TrendLineOptionDefaults`.
     * 2. **Subclass Overrides:** Merge `RaySpecificOverrides` (forcing `extend.right = true`).
     * 3. **User Options:** Merge the `options` passed by the user.
     *
     * **View Assignment:**
     * It assigns the `LineToolRayPaneView`. While this view currently acts just like a TrendLine view,
     * using a specific class allows future customization of how the Ray is rendered (e.g., adding
     * a specific end-cap only to the infinite end) without breaking the standard Trend Line.
     *
     * @param coreApi - The Core Plugin API.
     * @param chart - The Lightweight Charts Chart API.
     * @param series - The Series API this tool is attached to.
     * @param horzScaleBehavior - The horizontal scale behavior.
     * @param options - Configuration overrides.
     * @param points - Initial points.
     * @param priceAxisLabelStackingManager - The manager for label collision.
     */
    constructor(coreApi, chart, series, horzScaleBehavior, options = {}, points = [], priceAxisLabelStackingManager) {
      const finalOptions = deepCopy(TrendLineOptionDefaults);
      merge(finalOptions, deepCopy(RaySpecificOverrides));
      merge(finalOptions, options);
      super(
        coreApi,
        chart,
        series,
        horzScaleBehavior,
        finalOptions,
        points,
        priceAxisLabelStackingManager
      );
      /**
       * The unique identifier for this tool type ('Ray').
       *
       * @override
       */
      this.toolType = "Ray";
      /**
       * Defines the number of anchor points required to draw this tool.
       *
       * Like the Trend Line, a Ray is defined by exactly **2 points** (Origin and Direction).
       *
       * @override
       */
      this.pointsCount = 2;
      this._setPaneViews([new LineToolRayPaneView(this, this._chart, this._series)]);
      console.log(`Ray Tool created with ID: ${this.id()}`);
    }
    // NOTE: All core logic (hitTest, shift constraints, normalize) is inherited from LineToolTrendLine.
  };

  // upstream/lines/src/views/LineToolHorizontalLinePaneView.ts
  var LineToolHorizontalLinePaneView = class extends LineToolPaneView {
    /**
     * Internal renderer for the optional text label.
     * @protected
     */
    //testing removal
    //protected _textRenderer: TextRenderer<HorzScaleItem> = new TextRenderer();
    /**
     * Initializes the Horizontal Line View.
     *
     * @param source - The specific Horizontal Line model instance.
     * @param chart - The Chart API.
     * @param series - The Series API.
     */
    constructor(source, chart, series) {
      super(source, chart, series);
      /**
       * Internal renderer for the main horizontal line segment.
       * @protected
       */
      this._lineRenderer = new SegmentRenderer();
    }
    /**
     * The core update logic for the Horizontal Line View.
     *
     * It translates the single logical anchor point into a horizontal segment.
     * To prevent directional flipping in the buffer zone, we provide a stable 
     * 1-pixel vector and utilize the renderer's internal extension engine.
     *
     * @param height - The height of the pane.
     * @param width - The width of the pane.
     * @protected
     * @override
     */
    _updateImpl(height, width) {
      this._invalidated = false;
      this._renderer.clear();
      const options = this._tool.options();
      if (!options.visible) {
        return;
      }
      const points = this._tool.points();
      if (points.length === 0) {
        return;
      }
      if (this._tool.isCulled()) {
        return;
      }
      const hasScreenPoints = this._updatePoints();
      if (!hasScreenPoints) {
        return;
      }
      const [anchorPoint] = this._points;
      const anchorX = anchorPoint.x;
      const lineY = anchorPoint.y;
      const paneDrawingWidth = this._tool.getChartDrawingWidth();
      const { left: extendLeft, right: extendRight } = options.line.extend;
      const startX = extendLeft ? 0 : anchorX;
      const endX = extendRight ? paneDrawingWidth : anchorX;
      const finalStartX = startX;
      const finalEndX = Math.max(endX, startX + 1);
      const leftPoint = new AnchorPoint(finalStartX, lineY, 0);
      const rightPoint = new AnchorPoint(finalEndX, lineY, 1);
      const lineOptions = deepCopy(options.line);
      lineOptions.join = lineOptions.join || "miter" /* Miter */;
      lineOptions.cap = lineOptions.cap || "butt" /* Butt */;
      this._lineRenderer.setData({
        points: [leftPoint, rightPoint],
        line: lineOptions,
        toolDefaultHoverCursor: options.defaultHoverCursor,
        toolDefaultDragCursor: options.defaultDragCursor
      });
      this._renderer.append(this._lineRenderer);
      if (options.text.value) {
        const horizontalAlignment = (options.text.box?.alignment?.horizontal || "").toLowerCase();
        const paneDrawingWidth2 = this._tool.getChartDrawingWidth();
        const { left: extendLeft2, right: extendRight2 } = options.line.extend;
        const visualStartX = extendLeft2 ? 0 : anchorX;
        const visualEndX = extendRight2 ? paneDrawingWidth2 : anchorX;
        const minXBound = Math.min(visualStartX, visualEndX);
        const maxXBound = Math.max(visualStartX, visualEndX);
        const segmentWidth = maxXBound - minXBound;
        let textPivotX;
        switch (horizontalAlignment) {
          case "left" /* Left */.toLowerCase():
            textPivotX = minXBound;
            break;
          case "right" /* Right */.toLowerCase():
            textPivotX = maxXBound;
            break;
          case "center" /* Center */.toLowerCase():
          default:
            textPivotX = minXBound + segmentWidth / 2;
            break;
        }
        const textPivot = new AnchorPoint(textPivotX, anchorPoint.y, 0);
        const textRendererData = {
          points: [textPivot, textPivot],
          text: options.text,
          hitTestBackground: true,
          toolDefaultHoverCursor: options.defaultHoverCursor,
          toolDefaultDragCursor: options.defaultDragCursor
        };
        this._labelRenderer.setData(textRendererData);
        this._renderer.append(this._labelRenderer);
      }
      this._addAnchors(this._renderer);
    }
    /**
     * Adds the single interactive anchor point.
     *
     * We use the `VerticalResize` cursor because a Horizontal Line is typically fixed in Time
     * and only moves up/down in Price.
     *
     * @param renderer - The composite renderer to append the anchor to.
     * @protected
     * @override
     */
    _addAnchors(renderer) {
      if (this._points.length < 1) return;
      const [anchorPoint] = this._points;
      const anchorData = {
        points: [anchorPoint],
        pointsCursorType: ["n-resize" /* VerticalResize */]
        // Vertical resize as it only moves in Price
      };
      renderer.append(this.createLineAnchor(anchorData, 0));
    }
  };

  // upstream/lines/src/model/LineToolHorizontalLine.ts
  var HorizontalLineSpecificOverrides = {
    // The key difference: It is a full-span line by default
    line: {
      extend: { left: true, right: true }
    },
    // Set default price axis label visibility for horizontal lines
    showPriceAxisLabels: true,
    priceAxisLabelAlwaysVisible: true
  };
  var LineToolHorizontalLine = class extends BaseLineTool {
    // Defining feature of this new base
    // Inherit most logic from BaseLineTool
    /**
     * Initializes the Horizontal Line tool.
     *
     * **Tutorial Note on Construction:**
     * 1. **Base Defaults:** We borrow `TrendLineOptionDefaults` to get standard styling (colors, widths, text settings).
     * 2. **Overrides:** We apply `HorizontalLineSpecificOverrides` to force infinite left/right extension and enable price labels.
     * 3. **View:** We assign `LineToolHorizontalLinePaneView`. This view is smart enough to take a single point
     *    and draw a line spanning the full calculated width of the chart pane.
     *
     * @param coreApi - The Core Plugin API.
     * @param chart - The Lightweight Charts Chart API.
     * @param series - The Series API this tool is attached to.
     * @param horzScaleBehavior - The horizontal scale behavior.
     * @param options - Configuration overrides.
     * @param points - Initial points.
     * @param priceAxisLabelStackingManager - The manager for label collision.
     */
    constructor(coreApi, chart, series, horzScaleBehavior, options = {}, points = [], priceAxisLabelStackingManager) {
      const finalOptions = deepCopy(TrendLineOptionDefaults);
      merge(finalOptions, deepCopy(HorizontalLineSpecificOverrides));
      merge(finalOptions, options);
      super(
        coreApi,
        chart,
        series,
        horzScaleBehavior,
        finalOptions,
        points,
        "HorizontalLine",
        1,
        // 1-point tool
        priceAxisLabelStackingManager
      );
      /**
       * The unique identifier for this tool type ('HorizontalLine').
       *
       * @override
       */
      this.toolType = "HorizontalLine";
      /**
       * Defines the number of anchor points required to draw this tool.
       *
       * A Horizontal Line is defined by exactly **1 point**. The time component (X) of this point
       * places the anchor handle, but the line itself is drawn across all time.
       *
       * @override
       */
      this.pointsCount = 1;
      this._setPaneViews([new LineToolHorizontalLinePaneView(this, this._chart, this._series)]);
    }
    /**
     * Performs the hit test for the Horizontal Line.
     *
     * **Architecture Note:**
     * Since the line extends infinitely, we cannot simply check if the mouse is near the anchor point.
     * We must check if the mouse is near the *visible line segment* on screen.
     *
     * The `LineToolHorizontalLinePaneView` calculates the specific start (0) and end (paneWidth)
     * pixel coordinates for the current viewport. By delegating to the View's renderer, we ensure
     * accurate hit detection across the entire width of the chart.
     *
     * @param x - X coordinate in pixels.
     * @param y - Y coordinate in pixels.
     * @returns A hit result if the mouse is over the line or the anchor.
     * @override
     */
    _internalHitTest(x2, y2) {
      if (!this._paneViews || this._paneViews.length === 0 || !this._paneViews[0]) {
        return null;
      }
      const paneView = this._paneViews[0];
      paneView.renderer();
      const compositeRenderer = paneView.renderer();
      if (!compositeRenderer || !compositeRenderer.hitTest) {
        return null;
      }
      return compositeRenderer.hitTest(x2, y2);
    }
    /**
     * Updates the coordinates of the single anchor point.
     *
     * **Tutorial Note on 1-Point Logic:**
     * Even though a Horizontal Line is conceptually invariant in Time (it exists at all times),
     * the *Anchor Point* (the handle the user drags) exists at a specific Time.
     *
     * Therefore, we update **both** the `timestamp` (X) and `price` (Y). This allows the user
     * to drag the handle left and right along the line (visual preference) while moving the line
     * up and down (functional change).
     *
     * @param index - The index of the point (always 0).
     * @param point - The new logical coordinates.
     * @override
     */
    setPoint(index, point) {
      if (index === 0) {
        this._points[0] = point;
        this._triggerChartUpdate();
      }
    }
    /**
     * Explicitly defines the highest valid index for an interactive anchor point.
     *
     * Since `pointsCount` is 1, the only valid index is 0.
     *
     * @override
     * @returns `0`
     */
    maxAnchorIndex() {
      return 0;
    }
    /**
     * Calculates the horizontal line's visibility based on its price level and extension settings.
     * 
     * ### Tutorial Note on Horizontal Culling
     * A Horizontal Line is conceptually infinite in the time (X) dimension. 
     * 
     * To cull this efficiently, we inform the engine that this single anchor point 
     * represents a horizontal orientation. This tells the engine:
     * 1. If 'extend.left' and 'extend.right' are both true, only hide the tool if 
     *    the Price (Y) is off-screen.
     * 2. If it's a Ray (e.g., HorizontalRay), the engine also checks if the 
     *    viewport has scrolled past the anchor's start time.
     * 
     * @protected
     * @override
     */
    updateCullingState() {
      const points = this.points();
      const options = this.options();
      const orientation = {
        horizontal: true,
        vertical: false
      };
      const cullingState = getToolCullingState(
        points,
        this,
        options.line.extend,
        orientation
      );
      this._setIsCulled(cullingState !== "visible" /* Visible */);
    }
  };

  // upstream/lines/src/views/LineToolHorizontalRayPaneView.ts
  var LineToolHorizontalRayPaneView = class extends LineToolHorizontalLinePaneView {
    /**
     * Initializes the Horizontal Ray View.
     *
     * @param source - The specific Horizontal Ray model instance.
     * @param chart - The Chart API.
     * @param series - The Series API.
     */
    constructor(source, chart, series) {
      super(source, chart, series);
    }
    // NOTE: No methods are overridden as the inherited logic is fully reusable.
  };

  // upstream/lines/src/model/LineToolHorizontalRay.ts
  var HorizontalRaySpecificOverrides = {
    line: {
      extend: { left: false, right: true }
      // Key change: Extends only to the right
    },
    // Ensure the base tool's price and time axis label visibility is maintained
    showPriceAxisLabels: true,
    priceAxisLabelAlwaysVisible: false,
    showTimeAxisLabels: true
    // Time axis label is redundant for horizontal lines/rays
  };
  var LineToolHorizontalRay = class extends LineToolHorizontalLine {
    // It is a single-point tool
    /**
     * Initializes the Horizontal Ray tool.
     *
     * **Tutorial Note on Option Merging:**
     * 1. **Base:** Starts with `TrendLineOptionDefaults` (for font/color structure).
     * 2. **Override:** Merges `HorizontalRaySpecificOverrides` to set `extend.right = true` and `extend.left = false`.
     * 3. **User:** Merges user `options`.
     *
     * **View Construction:**
     * It specifically instantiates `LineToolHorizontalRayPaneView`. Even though the logic is similar
     * to the Horizontal Line view, using a distinct view class allows for cleaner separation if
     * Ray-specific rendering logic is added in the future.
     *
     * @param coreApi - The Core Plugin API.
     * @param chart - The Lightweight Charts Chart API.
     * @param series - The Series API this tool is attached to.
     * @param horzScaleBehavior - The horizontal scale behavior.
     * @param options - Configuration overrides.
     * @param points - Initial points.
     * @param priceAxisLabelStackingManager - The manager for label collision.
     */
    constructor(coreApi, chart, series, horzScaleBehavior, options = {}, points = [], priceAxisLabelStackingManager) {
      const finalOptions = deepCopy(TrendLineOptionDefaults);
      merge(finalOptions, deepCopy(HorizontalRaySpecificOverrides));
      merge(finalOptions, options);
      super(
        coreApi,
        chart,
        series,
        horzScaleBehavior,
        finalOptions,
        points,
        priceAxisLabelStackingManager
      );
      /**
       * The unique identifier for this tool type ('HorizontalRay').
       *
       * @override
       */
      this.toolType = "HorizontalRay";
      /**
       * Defines the number of anchor points required to draw this tool.
       *
       * Like the Horizontal Line, the Ray is defined by exactly **1 point** (the start of the ray).
       *
       * @override
       */
      this.pointsCount = 1;
      this._setPaneViews([new LineToolHorizontalRayPaneView(this, this._chart, this._series)]);
      console.log(`HorizontalRay Tool created with ID: ${this.id()}`);
    }
    // NOTE: All core logic is inherited from LineToolHorizontalLine.
  };

  // upstream/lines/src/views/LineToolVerticalLinePaneView.ts
  var LineToolVerticalLinePaneView = class extends LineToolPaneView {
    /**
     * Internal renderer for the optional text label.
     * @protected
     */
    //protected _textRenderer: TextRenderer<HorzScaleItem> = new TextRenderer();
    /**
     * Initializes the Vertical Line View.
     *
     * @param source - The specific Vertical Line model instance.
     * @param chart - The Chart API.
     * @param series - The Series API.
     */
    constructor(source, chart, series) {
      super(source, chart, series);
      /**
       * Internal renderer for the main vertical line segment.
       * @protected
       */
      this._lineRenderer = new SegmentRenderer();
    }
    /**
     * The core update logic.
     *
     * It translates the single logical anchor point into a vertical segment 
     * spanning the full height of the chart pane using a stable 1-pixel vector.
     *
     * @param height - The height of the pane.
     * @param width - The width of the pane.
     * @protected
     * @override
     */
    _updateImpl(height, width) {
      this._invalidated = false;
      this._renderer.clear();
      const options = this._tool.options();
      if (!options.visible) {
        return;
      }
      const points = this._tool.points();
      if (points.length < 1) {
        return;
      }
      if (this._tool.isCulled()) {
        return;
      }
      const hasScreenPoints = this._updatePoints();
      if (!hasScreenPoints) {
        return;
      }
      const [anchorPoint] = this._points;
      const lineX = anchorPoint.x;
      const paneDrawingHeight = this._tool.getChartDrawingHeight();
      const pBottom = new AnchorPoint(lineX, paneDrawingHeight, 0);
      const pTop = new AnchorPoint(lineX, 0, 0);
      const compositeRenderer = new CompositeRenderer();
      const lineOptions = deepCopy(options.line);
      lineOptions.join = lineOptions.join || "miter" /* Miter */;
      lineOptions.cap = lineOptions.cap || "butt" /* Butt */;
      lineOptions.extend = { left: false, right: false };
      this._lineRenderer.setData({
        points: [pBottom, pTop],
        line: lineOptions,
        toolDefaultHoverCursor: options.defaultHoverCursor,
        toolDefaultDragCursor: options.defaultDragCursor
      });
      compositeRenderer.append(this._lineRenderer);
      if (options.text.value) {
        const paneDrawingHeight2 = this._tool.getChartDrawingHeight();
        const userAngle = options.text.box?.angle || 0;
        const textOptions = deepCopy(options.text);
        textOptions.box = { ...textOptions.box, angle: userAngle + 90 };
        const horizontalAlignment = (options.text.box?.alignment?.horizontal || "").toLowerCase();
        let textPivotY;
        switch (horizontalAlignment) {
          case "right" /* Right */.toLowerCase():
            textPivotY = 0;
            break;
          case "left" /* Left */.toLowerCase():
            textPivotY = paneDrawingHeight2;
            break;
          case "center" /* Center */.toLowerCase():
          default:
            textPivotY = paneDrawingHeight2 / 2;
            break;
        }
        const textAttachmentPoint = new AnchorPoint(lineX, textPivotY, 0);
        const textRendererData = {
          points: [textAttachmentPoint],
          text: textOptions,
          hitTestBackground: true,
          toolDefaultHoverCursor: options.defaultHoverCursor,
          toolDefaultDragCursor: options.defaultDragCursor
        };
        this._labelRenderer.setData(textRendererData);
        compositeRenderer.append(this._labelRenderer);
      }
      this._addAnchors(compositeRenderer);
      this._renderer = compositeRenderer;
    }
    /**
     * Adds the single interactive anchor point.
     *
     * We use the `HorizontalResize` cursor because a Vertical Line is fixed in Price (conceptually)
     * and only moves Left/Right in Time.
     *
     * @param renderer - The composite renderer to append the anchor to.
     * @protected
     * @override
     */
    _addAnchors(renderer) {
      if (this._points.length < 1) return;
      const [anchorPoint] = this._points;
      const anchorData = {
        points: [anchorPoint],
        pointsCursorType: ["e-resize" /* HorizontalResize */]
        // Suggest horizontal resize (ew-resize)
      };
      renderer.append(this.createLineAnchor(anchorData, 0));
    }
  };

  // upstream/lines/src/model/LineToolVerticalLine.ts
  var VerticalLineSpecificOverrides = {
    // Line options fixed to draw a full-height vertical line segment
    line: {
      extend: { left: true, right: true }
      // No extension on this segment (full height is handled by view)
    },
    // Price Axis Label is irrelevant and should be hidden
    showPriceAxisLabels: false,
    priceAxisLabelAlwaysVisible: false,
    // Time Axis Label is the primary identification for this tool
    showTimeAxisLabels: true,
    timeAxisLabelAlwaysVisible: true
  };
  var LineToolVerticalLine = class extends BaseLineTool {
    // Defining feature: 1 point
    /**
     * Initializes the Vertical Line tool.
     *
     * **Tutorial Note on Construction:**
     * 1. **Base Defaults:** We use `TrendLineOptionDefaults` to establish common styling (color, width).
     * 2. **Overrides:** We apply `VerticalLineSpecificOverrides` to configure the axis labels correctly.
     * 3. **View:** We assign `LineToolVerticalLinePaneView`. This view is responsible for taking the
     *    single point and manufacturing a vertical segment that spans from Y=0 to Y=PaneHeight.
     *
     * @param coreApi - The Core Plugin API.
     * @param chart - The Lightweight Charts Chart API.
     * @param series - The Series API this tool is attached to.
     * @param horzScaleBehavior - The horizontal scale behavior.
     * @param options - Configuration overrides.
     * @param points - Initial points.
     * @param priceAxisLabelStackingManager - The manager for label collision.
     */
    constructor(coreApi, chart, series, horzScaleBehavior, options = {}, points = [], priceAxisLabelStackingManager) {
      const finalOptions = deepCopy(TrendLineOptionDefaults);
      merge(finalOptions, deepCopy(VerticalLineSpecificOverrides));
      merge(finalOptions, options);
      super(
        coreApi,
        chart,
        series,
        horzScaleBehavior,
        finalOptions,
        points,
        "VerticalLine",
        1,
        // 1-point tool
        priceAxisLabelStackingManager
      );
      /**
       * The unique identifier for this tool type ('VerticalLine').
       *
       * @override
       */
      this.toolType = "VerticalLine";
      /**
       * Defines the number of anchor points required to draw this tool.
       *
       * A Vertical Line is defined by exactly **1 point** (the position on the time scale).
       *
       * @override
       */
      this.pointsCount = 1;
      this._setPaneViews([new LineToolVerticalLinePaneView(this, this._chart, this._series)]);
      console.log(`VerticalLine Tool created with ID: ${this.id()}`);
    }
    /**
     * Calculates the vertical line's visibility based on its time coordinate.
     * 
     * Because a vertical line is conceptually infinite in the price (Y) dimension, 
     * this override informs the culling engine to only hide the tool if its 
     * timestamp (X) is completely outside the visible horizontal range.
     * 
     * @protected
     * @override
     */
    updateCullingState() {
      const points = this.points();
      const options = this.options();
      const cullingState = getToolCullingState(
        points,
        this,
        options.line.extend,
        { horizontal: false, vertical: true }
      );
      this._setIsCulled(cullingState !== "visible" /* Visible */);
    }
    /**
     * Performs the hit test for the Vertical Line.
     *
     * **Architecture Note:**
     * Because the line extends infinitely vertically, a simple point-to-point distance check on the
     * Model's anchor point is insufficient (the user might click at the very top of the screen while
     * the anchor is in the middle).
     *
     * We delegate this to the `LineToolVerticalLinePaneView`, which knows the exact pixel height
     * of the pane and draws the full vertical segment used for hit detection.
     *
     * @param x - X coordinate in pixels.
     * @param y - Y coordinate in pixels.
     * @returns A hit result if the mouse is over the vertical line or the anchor.
     * @override
     */
    _internalHitTest(x2, y2) {
      if (!this._paneViews || this._paneViews.length === 0 || !this._paneViews[0]) {
        return null;
      }
      const paneView = this._paneViews[0];
      const compositeRenderer = paneView.renderer();
      if (!compositeRenderer || !compositeRenderer.hitTest) {
        return null;
      }
      return compositeRenderer.hitTest(x2, y2);
    }
    /**
     * Updates the coordinates of the single anchor point.
     *
     * **Tutorial Note on Constraints:**
     * A Vertical Line is strictly bound to the **Time Axis**.
     * When the user drags the tool, we update the `timestamp` (X).
     *
     * While the `price` (Y) component technically doesn't affect the *line's* position,
     * we still update it so the anchor handle follows the user's mouse vertically,
     * providing better visual feedback during the drag.
     *
     * @param index - The index of the point (always 0).
     * @param point - The new logical coordinates.
     * @override
     */
    setPoint(index, point) {
      if (index === 0) {
        this._points[0].timestamp = point.timestamp;
        this._points[0].price = point.price;
        this._triggerChartUpdate();
      }
    }
    /**
     * Explicitly defines the highest valid index for an interactive anchor point.
     *
     * Since `pointsCount` is 1, the only valid index is 0.
     *
     * @override
     * @returns `0`
     */
    maxAnchorIndex() {
      return 0;
    }
  };

  // upstream/lines/src/views/LineToolCrossLinePaneView.ts
  var LineToolCrossLinePaneView = class extends LineToolPaneView {
    /**
     * Initializes the Cross Line View.
     *
     * @param source - The specific Cross Line model instance.
     * @param chart - The Chart API.
     * @param series - The Series API.
     */
    constructor(source, chart, series) {
      super(source, chart, series);
      // Need two separate renderers for the two distinct segments
      this._horizontalRenderer = new SegmentRenderer();
      this._verticalRenderer = new SegmentRenderer();
    }
    /**
     * The core update logic.
     *
     * It translates the single logical anchor point into two full-screen segments
     * (Horizontal and Vertical) using stable 1-pixel vectors to prevent 
     * directional flipping in the buffer zones.
     *
     * @param height - The height of the pane.
     * @param width - The width of the pane.
     * @protected
     * @override
     */
    _updateImpl(height, width) {
      this._invalidated = false;
      this._renderer.clear();
      const options = this._tool.options();
      if (!options.visible) {
        return;
      }
      const points = this._tool.points();
      if (points.length < 1) {
        return;
      }
      if (this._tool.isCulled()) {
        return;
      }
      const hasScreenPoints = this._updatePoints();
      if (!hasScreenPoints) {
        return;
      }
      const [anchorPoint] = this._points;
      const lineX = anchorPoint.x;
      const lineY = anchorPoint.y;
      const paneDrawingHeight = this._tool.getChartDrawingHeight();
      const paneDrawingWidth = this._tool.getChartDrawingWidth();
      const compositeRenderer = new CompositeRenderer();
      const lineOptions = deepCopy(options.line);
      lineOptions.join = lineOptions.join || "miter" /* Miter */;
      lineOptions.cap = lineOptions.cap || "butt" /* Butt */;
      lineOptions.extend = { left: false, right: false };
      const commonSegmentOptions = lineOptions;
      const commonCursorOptions = {
        toolDefaultHoverCursor: options.defaultHoverCursor,
        toolDefaultDragCursor: options.defaultDragCursor
      };
      const vP0 = new AnchorPoint(lineX, paneDrawingHeight, 0);
      const vP1 = new AnchorPoint(lineX, 0, 0);
      this._verticalRenderer.setData({
        points: [vP0, vP1],
        line: commonSegmentOptions,
        ...commonCursorOptions
      });
      compositeRenderer.append(this._verticalRenderer);
      const hP0 = new AnchorPoint(0, lineY, 0);
      const hP1 = new AnchorPoint(paneDrawingWidth, lineY, 0);
      this._horizontalRenderer.setData({
        points: [hP0, hP1],
        line: commonSegmentOptions,
        ...commonCursorOptions
      });
      compositeRenderer.append(this._horizontalRenderer);
      this._addAnchors(compositeRenderer);
      this._renderer = compositeRenderer;
    }
    /**
     * Adds the single interactive anchor point at the intersection.
     *
     * We use the `Crosshair` cursor to indicate that this point moves freely in 2D space.
     *
     * @param renderer - The composite renderer to append the anchor to.
     * @protected
     * @override
     */
    _addAnchors(renderer) {
      if (this._points.length < 1) return;
      const [anchorPoint] = this._points;
      const anchorData = {
        points: [anchorPoint],
        pointsCursorType: ["crosshair" /* Crosshair */]
        // Suggest crosshair/move
      };
      renderer.append(this.createLineAnchor(anchorData, 0));
    }
  };

  // upstream/lines/src/model/LineToolCrossLine.ts
  var CrossLineDefaultOptions = {
    visible: true,
    editable: true,
    defaultHoverCursor: "crosshair" /* Crosshair */,
    defaultDragCursor: "crosshair" /* Crosshair */,
    defaultAnchorHoverCursor: "crosshair" /* Crosshair */,
    defaultAnchorDragCursor: "crosshair" /* Crosshair */,
    notEditableCursor: "crosshair" /* Crosshair */,
    showPriceAxisLabels: true,
    showTimeAxisLabels: true,
    priceAxisLabelAlwaysVisible: true,
    timeAxisLabelAlwaysVisible: true,
    // Specific Line Options (Inherited from the simplified V3.8 CrossLine options)
    line: {
      width: 1,
      color: "#2962ff",
      // Default blue
      style: h.Solid,
      // We keep extend/end properties to give flexibility, but the view will handle the infinite span
      extend: { left: true, right: true },
      // The view will interpret this as full infinite span
      end: { left: 0 /* Normal */, right: 0 /* Normal */ }
    }
  };
  var LineToolCrossLine = class extends BaseLineTool {
    // Defining feature: 1 point
    /**
     * Initializes the Cross Line tool.
     *
     * **Tutorial Note:**
     * 1. It merges `CrossLineDefaultOptions` with user options.
     * 2. It sets `pointsCount` to 1 in the `super()` call.
     * 3. It assigns the specialized `LineToolCrossLinePaneView`, which is responsible
     *    for taking that single point and drawing the two intersecting infinite lines.
     *
     * @param coreApi - The Core Plugin API.
     * @param chart - The Lightweight Charts Chart API.
     * @param series - The Series API this tool is attached to.
     * @param horzScaleBehavior - The horizontal scale behavior.
     * @param options - Configuration overrides.
     * @param points - Initial points.
     * @param priceAxisLabelStackingManager - The manager for label collision.
     */
    constructor(coreApi, chart, series, horzScaleBehavior, options = {}, points = [], priceAxisLabelStackingManager) {
      const finalOptions = deepCopy(CrossLineDefaultOptions);
      merge(finalOptions, options);
      super(
        coreApi,
        chart,
        series,
        horzScaleBehavior,
        finalOptions,
        points,
        "CrossLine",
        1,
        // 1-point tool
        priceAxisLabelStackingManager
      );
      /**
       * The unique identifier for this tool type ('CrossLine').
       *
       * @override
       */
      this.toolType = "CrossLine";
      /**
       * Defines the number of anchor points required to draw this tool.
       *
       * A Cross Line is defined by exactly **1 point** (the center of the cross).
       *
       * @override
       */
      this.pointsCount = 1;
      this._setPaneViews([new LineToolCrossLinePaneView(this, this._chart, this._series)]);
      console.log(`CrossLine Tool created with ID: ${this.id()}`);
    }
    /**
     * Performs the hit test for the Cross Line.
     *
     * **Architecture Note:**
     * Even though the Model only holds one point, the View renders lines spanning the whole screen.
     * Therefore, we cannot do simple math here. We **must** delegate to the View's `CompositeRenderer`.
     * The View knows exactly where those infinite lines are drawn on the pixel canvas, ensuring
     * that clicking anywhere on the crosshair lines registers as a hit.
     *
     * @param x - X coordinate in pixels.
     * @param y - Y coordinate in pixels.
     * @returns A hit result if the mouse is over the horizontal or vertical line, or the center anchor.
     * @override
     */
    _internalHitTest(x2, y2) {
      if (!this._paneViews || this._paneViews.length === 0 || !this._paneViews[0]) {
        return null;
      }
      const paneView = this._paneViews[0];
      paneView.renderer();
      const compositeRenderer = paneView.renderer();
      if (!compositeRenderer || !compositeRenderer.hitTest) {
        return null;
      }
      return compositeRenderer.hitTest(x2, y2);
    }
    /**
     * Updates the coordinates of the single anchor point (Intersection).
     *
     * **Tutorial Note on Constraints:**
     * Unlike a `VerticalLine` (which locks Time) or `HorizontalLine` (which locks Price),
     * a Cross Line moves freely in both dimensions. Therefore, this method updates
     * both the `timestamp` (X) and `price` (Y) of point 0 whenever the user drags it.
     *
     * @param index - The index of the point (always 0).
     * @param point - The new logical coordinates.
     * @override
     */
    setPoint(index, point) {
      if (index === 0) {
        this._points[0].timestamp = point.timestamp;
        this._points[0].price = point.price;
        this._triggerChartUpdate();
      }
    }
    /**
     * Explicitly defines the highest valid index for an interactive anchor point.
     *
     * Since `pointsCount` is 1, the only valid index is 0.
     *
     * @override
     * @returns `0`
     */
    maxAnchorIndex() {
      return 0;
    }
    /**
     * Calculates the Cross Line's visibility based on its intersection point.
     * 
     * ### Tutorial Note on Cross Line Culling
     * A Cross Line is infinite in both the horizontal (Time) and vertical (Price) 
     * dimensions. 
     * 
     * To handle this, we pass a dual orientation `{ horizontal: true, vertical: true }`. 
     * This instructs the culling engine that the tool is only "Off-Screen" if its 
     * anchor point is outside the viewport in BOTH dimensions (e.g., if the point 
     * is both to the left of the time scale AND above the price scale).
     * 
     * As long as the crosshair lines intersect the visible area of the chart 
     * at any point, the tool remains unculled.
     * 
     * @protected
     * @override
     */
    updateCullingState() {
      const points = this.points();
      const options = this.options();
      const orientation = {
        horizontal: true,
        vertical: true
      };
      const cullingState = getToolCullingState(
        points,
        this,
        options.line.extend,
        orientation
      );
      this._setIsCulled(cullingState !== "visible" /* Visible */);
    }
  };

  // upstream/lines/src/views/LineToolCalloutPaneView.ts
  var LineToolCalloutPaneView = class extends LineToolPaneView {
    /**
     * Initializes the Callout View.
     *
     * @param source - The specific Callout model instance.
     * @param chart - The Chart API.
     * @param series - The Series API.
     */
    constructor(source, chart, series) {
      super(source, chart, series);
      this._segmentRenderer = new SegmentRenderer();
      this._textRenderer = new TextRenderer();
    }
    /**
     * Orchestrates the rendering of the line stem and the text box.
     *
     * @param height - The height of the pane.
     * @param width - The width of the pane.
     * @protected
     * @override
     */
    _updateImpl(height, width) {
      this._invalidated = false;
      this._renderer.clear();
      const options = this._tool.options();
      if (!options.visible) {
        return;
      }
      if (this._tool.points().length < 2) {
        return;
      }
      if (this._tool.isCulled()) {
        return;
      }
      const hasScreenPoints = this._updatePoints();
      if (!hasScreenPoints) {
        return;
      }
      const [point0, point1] = this._points;
      const textPivot = point1;
      const textOptions = deepCopy(options.text);
      const textRendererData = {
        points: [textPivot],
        text: textOptions,
        hitTestBackground: true,
        toolDefaultHoverCursor: options.defaultHoverCursor,
        toolDefaultDragCursor: options.defaultDragCursor
      };
      this._textRenderer.setData(textRendererData);
      const boxDimensions = this._textRenderer.measure();
      const lineOptions = deepCopy(options.line);
      lineOptions.join = lineOptions.join || "miter" /* Miter */;
      lineOptions.cap = lineOptions.cap || "butt" /* Butt */;
      this._segmentRenderer.setData({
        points: [point0, point1],
        // P0 to P1
        line: lineOptions,
        toolDefaultHoverCursor: options.defaultHoverCursor,
        toolDefaultDragCursor: options.defaultDragCursor
      });
      this._renderer.clear();
      const compositeRenderer = new CompositeRenderer();
      compositeRenderer.append(this._segmentRenderer);
      compositeRenderer.append(this._textRenderer);
      if (this.areAnchorsVisible()) {
        this._addAnchors(compositeRenderer);
      }
      this._renderer = compositeRenderer;
    }
    /**
     * Adds the two interactive anchor points.
     *
     * - **P0:** The "Target" point (where the callout points to).
     * - **P1:** The "Text" point (where the annotation sits).
     *
     * @param renderer - The composite renderer to append anchors to.
     * @protected
     * @override
     */
    _addAnchors(renderer) {
      if (this._points.length < 2) return;
      const [point0, point1] = this._points;
      const anchorData = {
        points: [point0, point1],
        pointsCursorType: ["pointer" /* Pointer */, "pointer" /* Pointer */]
      };
      renderer.append(this.createLineAnchor(anchorData, 0));
    }
  };

  // upstream/lines/src/model/LineToolCallout.ts
  var CalloutSpecificOverrides = {
    defaultHoverCursor: "pointer" /* Pointer */,
    defaultDragCursor: "grabbing" /* Grabbing */,
    defaultAnchorHoverCursor: "pointer" /* Pointer */,
    defaultAnchorDragCursor: "grabbing" /* Grabbing */,
    notEditableCursor: "not-allowed" /* NotAllowed */,
    showPriceAxisLabels: false,
    showTimeAxisLabels: false,
    priceAxisLabelAlwaysVisible: false,
    timeAxisLabelAlwaysVisible: false,
    line: {
      end: { left: 0 /* Normal */, right: 0 /* Normal */ },
      // Default to Normal ends
      extend: { left: false, right: false }
      // Callout is always a segment (the stem)
    },
    text: {
      value: "this is some text",
      padding: 0,
      wordWrapWidth: 150,
      font: {
        color: "rgba(255,255,255,1)",
        size: 14,
        bold: false,
        italic: false
      },
      // Default to a visible text box background for clarity/design
      box: {
        shadow: {
          blur: 0,
          color: "rgba(255,255,255,1)",
          offset: {
            x: 0,
            y: 0
          }
        },
        border: {
          color: "rgba(74,144,226,1)",
          width: 1,
          radius: 20,
          highlight: false,
          style: 0
        },
        background: {
          color: "rgba(19,73,133,1)",
          inflation: {
            x: 10,
            y: 10
          }
        },
        padding: { x: 5, y: 5 },
        alignment: { vertical: "middle", horizontal: "center" },
        maxHeight: 500
      }
    }
  };
  var LineToolCallout = class extends LineToolTrendLine {
    // Inherits 2-point behavior
    /**
     * Initializes the Callout tool.
     *
     * **Tutorial Note on Construction:**
     * 1. We start with `TrendLineOptionDefaults` as a base.
     * 2. We apply `CalloutSpecificOverrides` to turn off axis labels and set up the text box styling.
     * 3. We apply user `options` last.
     * 4. Crucially, we assign `LineToolCalloutPaneView` instead of the standard Trend Line view.
     *    This swap is what actually makes the tool look like a Callout on the canvas.
     *
     * @param coreApi - The Core Plugin API.
     * @param chart - The Lightweight Charts Chart API.
     * @param series - The Series API this tool is attached to.
     * @param horzScaleBehavior - The horizontal scale behavior.
     * @param options - Configuration overrides.
     * @param points - Initial points.
     * @param priceAxisLabelStackingManager - The manager for label collision.
     */
    constructor(coreApi, chart, series, horzScaleBehavior, options = {}, points = [], priceAxisLabelStackingManager) {
      const finalOptions = deepCopy(TrendLineOptionDefaults);
      merge(finalOptions, deepCopy(CalloutSpecificOverrides));
      merge(finalOptions, options);
      super(
        coreApi,
        chart,
        series,
        horzScaleBehavior,
        finalOptions,
        points,
        priceAxisLabelStackingManager
      );
      /**
       * The unique identifier for this tool type ('Callout').
       *
       * @override
       */
      this.toolType = "Callout";
      /**
       * Defines the number of anchor points required to draw this tool.
       *
       * A Callout requires exactly **2 points**:
       * 1. The target point (where the arrow/line points to).
       * 2. The text box anchor point (where the label sits).
       *
       * @override
       */
      this.pointsCount = 2;
      this._setPaneViews([new LineToolCalloutPaneView(this, this._chart, this._series)]);
      console.log(`Callout Tool created with ID: ${this.id()}`);
    }
    /**
     * Calculates the Callout's visibility based on its Stem line (P0 to P1).
     * 
     * ### Tutorial Note on Callout Culling
     * Even though a Callout involves a complex text box, its geometric visibility 
     * is primarily determined by the "Stem"—the line segment connecting the 
     * pointer (P0) to the text anchor (P1).
     * 
     * This method uses the core culling engine to perform a segment intersection 
     * check. If any part of the Stem or the anchor points are within the viewport, 
     * the tool is marked as visible. 
     * 
     * Since Callouts do not typically extend infinitely, the engine uses 
     * standard Axis-Aligned Bounding Box (AABB) logic here.
     * 
     * @protected
     * @override
     */
    updateCullingState() {
      const points = this.points();
      const options = this.options();
      const cullingState = getToolCullingState(
        points,
        this,
        options.line.extend
      );
      this._setIsCulled(cullingState !== "visible" /* Visible */);
    }
    // NOTE: All core logic (hitTest, shift constraints, normalize, etc.) is inherited from LineToolTrendLine.
  };

  // upstream/lines/src/index.ts
  var TREND_LINE_NAME = "TrendLine";
  var EXTENDED_LINE_NAME = "ExtendedLine";
  var ARROW_LINE_NAME = "Arrow";
  var RAY_LINE_NAME = "Ray";
  var HORIZONTAL_LINE_NAME = "HorizontalLine";
  var HORIZONTAL_RAY_NAME = "HorizontalRay";
  var VERTICAL_LINE_NAME = "VerticalLine";
  var CROSS_LINE_NAME = "CrossLine";
  var CALLOUT_LINE_NAME = "Callout";
  function registerLinesPlugin(corePlugin) {
    corePlugin.registerLineTool(TREND_LINE_NAME, LineToolTrendLine);
    corePlugin.registerLineTool(EXTENDED_LINE_NAME, LineToolExtendedLine);
    corePlugin.registerLineTool(ARROW_LINE_NAME, LineToolArrow);
    corePlugin.registerLineTool(RAY_LINE_NAME, LineToolRay);
    corePlugin.registerLineTool(HORIZONTAL_LINE_NAME, LineToolHorizontalLine);
    corePlugin.registerLineTool(HORIZONTAL_RAY_NAME, LineToolHorizontalRay);
    corePlugin.registerLineTool(VERTICAL_LINE_NAME, LineToolVerticalLine);
    corePlugin.registerLineTool(CROSS_LINE_NAME, LineToolCrossLine);
    corePlugin.registerLineTool(CALLOUT_LINE_NAME, LineToolCallout);
    console.log(`Registered Line Tool: ${TREND_LINE_NAME}`);
    console.log(`Registered Line Tool: ${EXTENDED_LINE_NAME}`);
    console.log(`Registered Line Tool: ${ARROW_LINE_NAME}`);
    console.log(`Registered Line Tool: ${RAY_LINE_NAME}`);
    console.log(`Registered Line Tool: ${HORIZONTAL_LINE_NAME}`);
    console.log(`Registered Line Tool: ${HORIZONTAL_RAY_NAME}`);
    console.log(`Registered Line Tool: ${VERTICAL_LINE_NAME}`);
    console.log(`Registered Line Tool: ${CROSS_LINE_NAME}`);
    console.log(`Registered Line Tool: ${CALLOUT_LINE_NAME}`);
  }

  // upstream/freehand/src/views/LineToolBrushPaneView.ts
  var LineToolBrushPaneView = class extends LineToolPaneView {
    /**
     * Initializes the Brush View.
     *
     * @param source - The specific Brush model instance.
     * @param chart - The Chart API.
     * @param series - The Series API.
     */
    constructor(source, chart, series) {
      super(source, chart, series);
      /**
       * Internal renderer responsible for drawing the continuous freehand line.
       * @protected
       */
      this._polygonRenderer = new PolygonRenderer();
    }
    /**
     * Smooths the raw path points using an iterative moving average algorithm.
     *
     * **Algorithm Details:**
     * It uses a simple box blur kernel (window size 3: [prev, current, next]).
     * The smoothing is applied iteratively (default 2 passes) to progressively reduce high-frequency
     * jitter from the mouse input without significantly distorting the original shape.
     *
     * @param points - The raw screen points captured from mouse movements.
     * @param iterations - The number of smoothing passes to apply (default: 2).
     * @returns A new array of smoothed {@link AnchorPoint}s.
     * @protected
     */
    _smoothArray(points, iterations = 2) {
      if (points.length <= 2 || iterations === 0) {
        return points;
      }
      let smoothedPoints = points.map((p2) => p2.clone());
      const windowSize = 3;
      for (let i = 0; i < iterations; i++) {
        const currentIterationPoints = smoothedPoints.map((p2) => p2.clone());
        for (let j2 = 1; j2 < smoothedPoints.length - 1; j2++) {
          const prev = smoothedPoints[j2 - 1];
          const current = smoothedPoints[j2];
          const next = smoothedPoints[j2 + 1];
          const avgX = (prev.x + current.x + next.x) / windowSize;
          const avgY = (prev.y + current.y + next.y) / windowSize;
          currentIterationPoints[j2].x = avgX;
          currentIterationPoints[j2].y = avgY;
        }
        smoothedPoints = currentIterationPoints;
      }
      return smoothedPoints;
    }
    /**
     * The core update logic.
     *
     * It orchestrates the pipeline: Culling -> Coordinate Conversion -> Smoothing -> Rendering.
     *
     * @param height - The height of the pane.
     * @param width - The width of the pane.
     * @protected
     * @override
     */
    _updateImpl(height, width) {
      this._invalidated = false;
      this._renderer.clear();
      const options = this._tool.options();
      if (this._tool.isCulled()) {
        return;
      }
      const hasScreenPoints = this._updatePoints();
      if (!options.visible || !hasScreenPoints || this._points.length === 0) {
        return;
      }
      const smoothedPoints = this._smoothArray(this._points, 2);
      const finalLineOptions = options.line;
      let finalBackgroundData = void 0;
      if (options.background && options.background.color) {
        finalBackgroundData = { color: options.background.color };
      }
      const polygonRendererData = {
        points: smoothedPoints,
        line: finalLineOptions,
        // Guaranteed to be a complete LineOptions object
        background: finalBackgroundData,
        // Properly handled as optional
        hitTestBackground: false,
        // Allow dragging the stroke for movement
        toolDefaultHoverCursor: options.defaultHoverCursor,
        toolDefaultDragCursor: options.defaultDragCursor
      };
      this._polygonRenderer.setData(polygonRendererData);
      this._renderer.append(this._polygonRenderer);
      this._addAnchors(this._renderer);
    }
    /**
     * Adds the interactive anchor point.
     *
     * **Tutorial Note on Anchors:**
     * A freehand drawing has hundreds of points. Showing handles for all of them would be unusable.
     * Instead, we calculate the **geometric center** of the drawing and place a single
     * "Move Handle" there. This allows the user to grab and translate the entire drawing easily.
     *
     * @param renderer - The composite renderer to append anchors to.
     * @protected
     * @override
     */
    _addAnchors(renderer) {
      if (this._points.length === 0) return;
      const avgX = this._points.reduce((sum, p2) => sum + p2.x, 0) / this._points.length;
      const avgY = this._points.reduce((sum, p2) => sum + p2.y, 0) / this._points.length;
      const centerAnchor = new AnchorPoint(avgX, avgY, 0, true);
      const anchorData = {
        points: [centerAnchor],
        pointsCursorType: ["grabbing" /* Grabbing */]
      };
      renderer.append(this.createLineAnchor(anchorData, 0));
    }
  };

  // upstream/freehand/src/model/LineToolBrush.ts
  var BrushOptionDefaults = {
    visible: true,
    editable: true,
    defaultHoverCursor: "pointer" /* Pointer */,
    defaultDragCursor: "grabbing" /* Grabbing */,
    defaultAnchorHoverCursor: "nwse-resize" /* DiagonalNwSeResize */,
    defaultAnchorDragCursor: "grabbing" /* Grabbing */,
    notEditableCursor: "not-allowed" /* NotAllowed */,
    showPriceAxisLabels: false,
    showTimeAxisLabels: false,
    priceAxisLabelAlwaysVisible: false,
    timeAxisLabelAlwaysVisible: false,
    // Specific Options for BrushToolOptions
    line: {
      width: 2,
      color: "rgba(0, 188, 212, 1)",
      // Cyan
      style: h.Solid,
      join: "round" /* Round */,
      cap: "round" /* Round */
    },
    background: {
      color: "rgba(0, 0, 0, 0)"
      // Transparent by default
    }
  };
  var DISTANCE_THRESHOLD_PX = 2;
  var LineToolBrush = class extends BaseLineTool {
    /**
     * Initializes the Brush tool.
     *
     * **Tutorial Note on Construction:**
     * 1. **Base Defaults:** Uses `BrushOptionDefaults` (cyan line, transparent background).
     * 2. **User Options:** Merges user provided settings.
     * 3. **Points Count:** Explicitly sets `pointsCount` to `-1` for unbounded drawing.
     * 4. **View:** Assigns `LineToolBrushPaneView`, which handles smoothing the raw mouse input
     *    and rendering the continuous path.
     *
     * @param coreApi - The Core Plugin API.
     * @param chart - The Lightweight Charts Chart API.
     * @param series - The Series API this tool is attached to.
     * @param horzScaleBehavior - The horizontal scale behavior.
     * @param options - Configuration overrides.
     * @param points - Initial points.
     * @param priceAxisLabelStackingManager - The manager for label collision.
     */
    constructor(coreApi, chart, series, horzScaleBehavior, options = {}, points = [], priceAxisLabelStackingManager) {
      const finalOptions = deepCopy(BrushOptionDefaults);
      merge(finalOptions, options);
      super(
        coreApi,
        chart,
        series,
        horzScaleBehavior,
        finalOptions,
        points,
        "Brush",
        -1,
        // Unbounded
        priceAxisLabelStackingManager
      );
      /**
       * The unique identifier for this tool type ('Brush').
       *
       * @override
       */
      this.toolType = "Brush";
      /**
       * Defines the number of anchor points required to draw this tool.
       *
       * A Brush tool is **unbounded** and can have any number of points, so `pointsCount` is `-1`.
       *
       * @override
       */
      this.pointsCount = -1;
      this._setPaneViews([new LineToolBrushPaneView(this, this._chart, this._series)]);
    }
    // Unbounded points
    // Max interactive anchor index should be 0, as we only allow moving the tool as a whole
    /**
     * Explicitly defines the highest valid index for an interactive anchor point.
     *
     * For a Brush tool, typically only one virtual "center" anchor is used to drag
     * the entire shape. Therefore, the maximum index is **0**.
     *
     * @override
     * @returns `0`
     */
    maxAnchorIndex() {
      return 0;
    }
    /**
     * Indicates if the tool supports "Click-Click" creation.
     *
     * **Tutorial Note:**
     * Freehand tools (`Brush`, `Highlighter`) are designed for continuous drawing via drag.
     * "Click-Click" is not a natural interaction for them.
     *
     * @override
     * @returns `false`
     */
    supportsClickClickCreation() {
      return false;
    }
    /**
     * Confirms that this tool can be created via the "Click-Drag" method.
     *
     * **Interaction Flow:** Press Down -> Draw Continuously -> Release.
     * This is the primary and only way to draw with the Brush tool.
     *
     * @override
     * @returns `true`
     */
    supportsClickDragCreation() {
      return true;
    }
    /**
     * Indicates if holding Shift should apply geometric constraints during creation/editing.
     *
     * **Tutorial Note:**
     * For freehand drawing, applying constraints would hinder the natural flow.
     * Therefore, this is disabled.
     *
     * @override
     * @returns `false`
     */
    supportsShiftClickDragConstraint() {
      return false;
    }
    /**
     * Overrides the base `addPoint` method to implement **distance-based point filtering**.
     *
     * **Tutorial Note on Smoothing Input:**
     * Freehand drawing captures many points. To prevent jagged lines and reduce data load,
     * this method checks the pixel distance between the new point and the last permanent point.
     * - If the distance is below `DISTANCE_THRESHOLD_PX`, the new point is discarded.
     * - Only significant movements are added, creating a smoother visual path.
     *
     * @param newLogicalPoint - The new point suggested by the `InteractionManager`.
     * @override
     */
    addPoint(newLogicalPoint) {
      const permanentPointsCount = this.getPermanentPointsCount();
      if (permanentPointsCount > 0) {
        const lastLogicalPoint = ensureNotNull(this.getPoint(permanentPointsCount - 1));
        const lastScreenPoint = this.pointToScreenPoint(lastLogicalPoint);
        const newScreenPoint = this.pointToScreenPoint(newLogicalPoint);
        if (lastScreenPoint && newScreenPoint) {
          const distance = newScreenPoint.subtract(lastScreenPoint).length();
          if (distance < DISTANCE_THRESHOLD_PX) {
            return;
          }
        }
      }
      super.addPoint(newLogicalPoint);
    }
    /**
     * Specifies how the tool creation should end.
     *
     * For a freehand tool like Brush, drawing continues as long as the mouse button is down.
     * Therefore, creation is finalized on `MouseUp`.
     *
     * @override
     * @returns `FinalizationMethod.MouseUp`
     */
    getFinalizationMethod() {
      return "mouseUp" /* MouseUp */;
    }
    /**
     * Explicitly enables full tool translation when dragging the first anchor (index 0).
     *
     * **Tutorial Note:**
     * For unbounded tools like Brush, there isn't really a "point 0" in the traditional sense
     * that you'd resize from. The single anchor that appears for a Brush is intended to
     * let the user **drag the entire shape** around the chart. This override enables that behavior.
     *
     * @override
     * @returns `true`
     */
    anchor0TriggersTranslation() {
      return true;
    }
    /**
     * Performs the hit test for the Brush tool by delegating to its associated Pane View.
     *
     * **Architecture Note:**
     * The `LineToolBrushPaneView` uses a `PolygonRenderer` to draw the smoothed, filled path.
     * The `PolygonRenderer` is responsible for the complex `pointInPolygon` hit-testing.
     * This method simply acts as the bridge to that logic.
     *
     * @param x - X coordinate in pixels.
     * @param y - Y coordinate in pixels.
     * @returns A hit result if the mouse is over the brush stroke or its bounding box.
     * @override
     */
    _internalHitTest(x2, y2) {
      if (!this._paneViews || this._paneViews.length === 0 || !this._paneViews[0]) {
        return null;
      }
      const paneView = this._paneViews[0];
      const compositeRenderer = paneView.renderer();
      if (!compositeRenderer || !compositeRenderer.hitTest) {
        return null;
      }
      const hitResult = compositeRenderer.hitTest(x2, y2);
      return hitResult;
    }
    /**
     * Calculates the visibility of the freehand path based on its total bounding box.
     * 
     * ### Tutorial Note on Freehand Culling
     * Freehand drawings (Brush/Highlighter) can contain hundreds of points. 
     * Checking every individual segment for visibility would be extremely 
     * expensive ($O(N)$). 
     * 
     * Instead, we use the core's Area-Based mode. This calculates the total 
     * bounding box (AABB) of the entire drawing once and compares it against 
     * the viewport ($O(1)$). This is mathematically equivalent to the 
     * previous manual AABB calculation but much more efficient.
     * 
     * @protected
     * @override
     */
    updateCullingState() {
      const points = this.points();
      if (points.length < 2 || this.isCreating() || this.isEditing()) {
        this._setIsCulled(false);
        return;
      }
      const cullingState = getToolCullingState(
        points,
        this,
        void 0,
        // No horizontal extensions for standard freehand
        void 0,
        void 0,
        true
        // isAreaBased: true
      );
      this._setIsCulled(cullingState !== "visible" /* Visible */);
    }
  };

  // upstream/freehand/src/views/LineToolHighlighterPaneView.ts
  var LineToolHighlighterPaneView = class extends LineToolPaneView {
    /**
     * Initializes the Highlighter View.
     *
     * @param source - The specific Highlighter model instance.
     * @param chart - The Chart API.
     * @param series - The Series API.
     */
    constructor(source, chart, series) {
      super(source, chart, series);
      /**
       * Internal renderer responsible for drawing the thick, freehand highlighter stroke.
       * @protected
       */
      this._polygonRenderer = new PolygonRenderer();
    }
    /**
     * Smooths the raw path points using an iterative moving average algorithm.
     *
     * This algorithm reduces the "jitter" from raw mouse input, resulting in a cleaner
     * looking highlight stroke. It uses the same logic as the Brush tool to ensure consistent feel.
     *
     * @param points - The raw screen points.
     * @param iterations - Number of smoothing passes (default 2).
     * @returns The smoothed array of points.
     * @protected
     */
    _smoothArray(points, iterations = 2) {
      if (points.length <= 2 || iterations === 0) {
        return points;
      }
      let smoothedPoints = points.map((p2) => p2.clone());
      const windowSize = 3;
      for (let i = 0; i < iterations; i++) {
        const currentIterationPoints = smoothedPoints.map((p2) => p2.clone());
        for (let j2 = 1; j2 < smoothedPoints.length - 1; j2++) {
          const prev = smoothedPoints[j2 - 1];
          const current = smoothedPoints[j2];
          const next = smoothedPoints[j2 + 1];
          const avgX = (prev.x + current.x + next.x) / windowSize;
          const avgY = (prev.y + current.y + next.y) / windowSize;
          currentIterationPoints[j2].x = avgX;
          currentIterationPoints[j2].y = avgY;
        }
        smoothedPoints = currentIterationPoints;
      }
      return smoothedPoints;
    }
    /**
     * The core update logic.
     *
     * It manages visibility (culling), coordinate conversion, path smoothing, and finally
     * configuring the renderer with the specific visual options (color, width, opacity).
     *
     * @param height - The height of the pane.
     * @param width - The width of the pane.
     * @protected
     * @override
     */
    _updateImpl(height, width) {
      this._invalidated = false;
      this._renderer.clear();
      const options = this._tool.options();
      if (this._tool.isCulled()) {
        return;
      }
      const hasScreenPoints = this._updatePoints();
      if (!options.visible || !hasScreenPoints || this._points.length === 0) {
        return;
      }
      const smoothedPoints = this._smoothArray(this._points, 2);
      const finalLineOptions = options.line;
      let finalBackgroundData = void 0;
      if (options.background && options.background.color) {
        finalBackgroundData = { color: options.background.color };
      }
      const polygonRendererData = {
        points: smoothedPoints,
        line: finalLineOptions,
        background: finalBackgroundData,
        hitTestBackground: false,
        toolDefaultHoverCursor: options.defaultHoverCursor,
        toolDefaultDragCursor: options.defaultDragCursor
      };
      this._polygonRenderer.setData(polygonRendererData);
      this._renderer.append(this._polygonRenderer);
      this._addAnchors(this._renderer);
    }
    /**
     * Adds the interactive anchor point.
     *
     * **Tutorial Note:**
     * Like the Brush, we calculate the geometric center of the highlight path and place a
     * single "Move Handle" there. This allows the user to reposition the specific highlight
     * annotation without needing to interact with every single point in the path.
     *
     * @param renderer - The composite renderer to append anchors to.
     * @protected
     * @override
     */
    _addAnchors(renderer) {
      if (this._points.length === 0) return;
      const avgX = this._points.reduce((sum, p2) => sum + p2.x, 0) / this._points.length;
      const avgY = this._points.reduce((sum, p2) => sum + p2.y, 0) / this._points.length;
      const centerAnchor = new AnchorPoint(avgX, avgY, 0, true);
      const anchorData = {
        points: [centerAnchor],
        pointsCursorType: ["grabbing" /* Grabbing */]
      };
      renderer.append(this.createLineAnchor(anchorData, 0));
    }
  };

  // upstream/freehand/src/model/LineToolHighlighter.ts
  var HighlighterOptionDefaults = {
    visible: true,
    editable: true,
    defaultHoverCursor: "pointer" /* Pointer */,
    defaultDragCursor: "grabbing" /* Grabbing */,
    defaultAnchorHoverCursor: "nwse-resize" /* DiagonalNwSeResize */,
    defaultAnchorDragCursor: "grabbing" /* Grabbing */,
    notEditableCursor: "not-allowed" /* NotAllowed */,
    showPriceAxisLabels: false,
    showTimeAxisLabels: false,
    priceAxisLabelAlwaysVisible: false,
    timeAxisLabelAlwaysVisible: false,
    // Specific Options for HighlighterToolOptions
    line: {
      width: 20,
      color: "rgba(255, 255, 0, 0.4)",
      style: h.Solid,
      join: "round" /* Round */,
      cap: "round" /* Round */
    },
    background: {
      color: "rgba(0, 0, 0, 0)"
    }
  };
  var DISTANCE_THRESHOLD_PX2 = 2;
  var LineToolHighlighter = class extends BaseLineTool {
    /**
     * Initializes the Highlighter tool.
     *
     * **Tutorial Note on Construction:**
     * 1. **Base Defaults:** Uses `HighlighterOptionDefaults` (thick yellow line).
     * 2. **User Options:** Merges user settings.
     * 3. **Points Count:** Sets `-1` for unbounded drawing.
     * 4. **View:** Assigns `LineToolHighlighterPaneView`, which handles the rendering of the thick, smoothed path.
     *
     * @param coreApi - The Core Plugin API.
     * @param chart - The Lightweight Charts Chart API.
     * @param series - The Series API this tool is attached to.
     * @param horzScaleBehavior - The horizontal scale behavior.
     * @param options - Configuration overrides.
     * @param points - Initial points.
     * @param priceAxisLabelStackingManager - The manager for label collision.
     */
    constructor(coreApi, chart, series, horzScaleBehavior, options = {}, points = [], priceAxisLabelStackingManager) {
      const finalOptions = deepCopy(HighlighterOptionDefaults);
      merge(finalOptions, options);
      super(
        coreApi,
        chart,
        series,
        horzScaleBehavior,
        finalOptions,
        points,
        "Highlighter",
        // Unique tool type identifier
        -1,
        // Unbounded
        priceAxisLabelStackingManager
      );
      /**
       * The unique identifier for this tool type ('Highlighter').
       *
       * @override
       */
      this.toolType = "Highlighter";
      /**
       * Defines the number of anchor points required to draw this tool.
       *
       * Like the Brush, the Highlighter is **unbounded** (`-1`), allowing an unlimited number of points
       * to define the freehand path.
       *
       * @override
       */
      this.pointsCount = -1;
      this._setPaneViews([new LineToolHighlighterPaneView(this, this._chart, this._series)]);
    }
    // Unbounded points
    /**
     * Explicitly defines the highest valid index for an interactive anchor point.
     *
     * We only use a single center anchor (index 0) to allow dragging the entire highlight shape.
     *
     * @override
     * @returns `0`
     */
    maxAnchorIndex() {
      return 0;
    }
    /**
     * Indicates if the tool supports "Click-Click" creation.
     *
     * **Tutorial Note:**
     * Highlighter drawing is a continuous drag operation. Discrete clicks are not supported.
     *
     * @override
     * @returns `false`
     */
    supportsClickClickCreation() {
      return false;
    }
    /**
     * Confirms that this tool is created via the "Click-Drag" method.
     *
     * **Interaction Flow:** Press Down -> Highlight Area -> Release.
     *
     * @override
     * @returns `true`
     */
    supportsClickDragCreation() {
      return true;
    }
    /**
     * Indicates if holding Shift should apply geometric constraints.
     *
     * Disabled (`false`) for freehand tools to allow natural movement.
     *
     * @override
     * @returns `false`
     */
    supportsShiftClickDragConstraint() {
      return false;
    }
    /**
     * Overrides the base `addPoint` method to implement **distance-based point filtering**.
     *
     * **Tutorial Note on Optimization:**
     * Just like the Brush tool, the Highlighter filters out points that are too close (within `DISTANCE_THRESHOLD_PX`)
     * to the previous point. This keeps the data array smaller and the rendering performance higher
     * without sacrificing visual quality.
     *
     * @param newLogicalPoint - The new point suggested by the `InteractionManager`.
     * @override
     */
    addPoint(newLogicalPoint) {
      const permanentPointsCount = this.getPermanentPointsCount();
      if (permanentPointsCount > 0) {
        const lastLogicalPoint = ensureNotNull(this.getPoint(permanentPointsCount - 1));
        const lastScreenPoint = this.pointToScreenPoint(lastLogicalPoint);
        const newScreenPoint = this.pointToScreenPoint(newLogicalPoint);
        if (lastScreenPoint && newScreenPoint) {
          const distance = newScreenPoint.subtract(lastScreenPoint).length();
          if (distance < DISTANCE_THRESHOLD_PX2) {
            return;
          }
        }
      }
      super.addPoint(newLogicalPoint);
    }
    /**
     * Specifies how the tool creation should end.
     *
     * Highlighting ends immediately when the user releases the mouse button.
     *
     * @override
     * @returns `FinalizationMethod.MouseUp`
     */
    getFinalizationMethod() {
      return "mouseUp" /* MouseUp */;
    }
    /**
     * Explicitly enables full tool translation when dragging the first anchor (index 0).
     *
     * This allows the user to reposition the entire highlight mark by dragging its single handle.
     *
     * @override
     * @returns `true`
     */
    anchor0TriggersTranslation() {
      return true;
    }
    /**
     * Performs the hit test for the Highlighter tool.
     *
     * **Architecture Note:**
     * Delegates to the `LineToolHighlighterPaneView`. The view's `PolygonRenderer` handles the complex
     * geometry check to see if the mouse is hovering over the thick stroke of the highlighter.
     *
     * @param x - X coordinate in pixels.
     * @param y - Y coordinate in pixels.
     * @returns A hit result if the mouse is over the highlight.
     * @override
     */
    _internalHitTest(x2, y2) {
      if (!this._paneViews || this._paneViews.length === 0 || !this._paneViews[0]) {
        return null;
      }
      const paneView = this._paneViews[0];
      const compositeRenderer = paneView.renderer();
      if (!compositeRenderer || !compositeRenderer.hitTest) {
        return null;
      }
      const hitResult = compositeRenderer.hitTest(x2, y2);
      return hitResult;
    }
    /**
     * Calculates the visibility of the freehand path based on its total bounding box.
     * 
     * ### Tutorial Note on Freehand Culling
     * Freehand drawings (Brush/Highlighter) can contain hundreds of points. 
     * Checking every individual segment for visibility would be extremely 
     * expensive ($O(N)$). 
     * 
     * Instead, we use the core's Area-Based mode. This calculates the total 
     * bounding box (AABB) of the entire drawing once and compares it against 
     * the viewport ($O(1)$). This is mathematically equivalent to the 
     * previous manual AABB calculation but much more efficient.
     * 
     * @protected
     * @override
     */
    updateCullingState() {
      const points = this.points();
      if (points.length < 2 || this.isCreating() || this.isEditing()) {
        this._setIsCulled(false);
        return;
      }
      const cullingState = getToolCullingState(
        points,
        this,
        void 0,
        // No horizontal extensions for standard freehand
        void 0,
        void 0,
        true
        // isAreaBased: true
      );
      this._setIsCulled(cullingState !== "visible" /* Visible */);
    }
  };

  // upstream/rectangle/src/views/LineToolRectanglePaneView.ts
  var LineToolRectanglePaneView = class extends LineToolPaneView {
    // Rectangle and Text renderers are now declared and initialized in the BaseLineToolPaneView
    // protected _rectangleRenderer: RectangleRenderer; // No longer need to declare here if initialized in base
    // protected _labelRenderer: TextRenderer; // No longer need to declare here if initialized in base
    /**
        * Initializes the View instance.
        * 
        * **Tutorial Note:**
        * The constructor receives the specific `LineToolRectangle` instance. 
        * By passing this specific type (instead of the generic `BaseLineTool`), we gain type safety 
        * when accessing rectangle-specific options (like `options.rectangle.extend`) later in the render loop.
        * 
        * We pass these references up to the `super()` constructor, which initializes the shared 
        * `CompositeRenderer`, `RectangleRenderer`, and `TextRenderer` instances automatically.
        * 
        * @param source - The concrete Model instance for this rectangle.
        * @param chart - The LWC Chart API (used for coordinate conversion).
        * @param series - The LWC Series API (used for price conversion).
        */
    constructor(source, chart, series) {
      super(source, chart, series);
    }
    /**
        * The main rendering loop for this tool.
        * 
        * **Tutorial Note:**
        * This method is called by the Core whenever the chart needs to paint (e.g., on scroll, zoom, or mouse move),
        * *but only if* `update()` has been called to mark the view as "invalidated".
        * 
        * **The Render Lifecycle:**
        * 1. **Clear:** We wipe the `_renderer` clean. It's a fresh frame.
        * 2. **Check Visibility:** If the tool is hidden via options, we abort.
        * 3. **Update Points:** We call `_updatePoints()` (from Base) to convert Time/Price -> x/y pixels.
        * 4. **Culling:** We determine if the tool is actually visible in the viewport.
        * 5. **Populate:** If visible, we configure the `RectangleRenderer` and `TextRenderer` with the new 
        *    coordinates and styles, then `append()` them to the `CompositeRenderer`.
        * 6. **Anchors:** We calculate and add the interaction handles.
        * 
        * @override
        */
    _updateImpl(height, width) {
      this._invalidated = false;
      this._renderer.clear();
      const options = this._tool.options();
      if (!options.visible) {
        console.log("[RectanglePaneView] Update stopped: Tool is not visible.");
        return;
      }
      if (this._tool.isCulled()) {
        return;
      }
      const hasUpdatedPoints = this._updatePoints();
      if (!hasUpdatedPoints) {
        console.log("[RectanglePaneView] Update stopped: Point conversion failed.");
        return;
      }
      if (this._points.length > 0) {
      }
      if (this._points.length !== this._tool.pointsCount) {
        return;
      }
      const rectanglePoints = [this._points[0], this._points[1]];
      const rectangleRendererData = {
        ...deepCopy(options.rectangle),
        points: rectanglePoints,
        hitTestBackground: false,
        toolDefaultHoverCursor: options.defaultHoverCursor,
        toolDefaultDragCursor: options.defaultDragCursor
      };
      this._rectangleRenderer.setData(rectangleRendererData);
      this._renderer.append(this._rectangleRenderer);
      if (options.text.value) {
        const textRendererData = {
          text: deepCopy(options.text),
          points: rectanglePoints,
          toolDefaultHoverCursor: options.defaultHoverCursor,
          toolDefaultDragCursor: options.defaultDragCursor,
          hitTestBackground: true
        };
        this._labelRenderer.setData(textRendererData);
        this._renderer.append(this._labelRenderer);
      }
      this._addAnchors(this._renderer);
    }
    /**
     * Calculates and renders the interactive resize handles (anchors) for the rectangle.
     * 
     * **Tutorial Note - Custom Anchor Logic:**
     * We override this method because a Rectangle has complex anchor requirements that the default logic doesn't handle:
     * 1. **8 Handles:** Corners (resize both dimensions) + Midpoints (resize width OR height).
     * 2. **Dynamic Cursors:** The cursor for the top-left corner depends on the rectangle's orientation. 
     *    If the user dragged "up and left" vs "down and right", the diagonal resize direction flips (NWSE vs NESW).
     * 
     * This method calculates the geometry for all 8 points, determines the correct cursor for the corners 
     * based on sign of width/height, and registers them.
     * 
     * @override
     */
    _addAnchors(renderer) {
      if (this._points.length < 2) return;
      const [point0, point1] = this._points;
      const minX = Math.min(point0.x, point1.x);
      const maxX = Math.max(point0.x, point1.x);
      const minY = Math.min(point0.y, point1.y);
      const maxY = Math.max(point0.y, point1.y);
      const xDiff = point0.x - point1.x;
      const yDiff = point0.y - point1.y;
      const sign = Math.sign(xDiff * yDiff);
      const diag1Cursor = sign < 0 ? "nesw-resize" /* DiagonalNeSwResize */ : "nwse-resize" /* DiagonalNwSeResize */;
      const diag2Cursor = sign < 0 ? "nwse-resize" /* DiagonalNwSeResize */ : "nesw-resize" /* DiagonalNeSwResize */;
      const topLeft = new AnchorPoint(minX, minY, 0, false, diag1Cursor);
      const topCenter = new AnchorPoint((minX + maxX) / 2, minY, 6, true, "n-resize" /* VerticalResize */);
      const topRight = new AnchorPoint(maxX, minY, 3, false, diag2Cursor);
      const middleRight = new AnchorPoint(maxX, (minY + maxY) / 2, 5, true, "e-resize" /* HorizontalResize */);
      const bottomRight = new AnchorPoint(maxX, maxY, 1, false, diag1Cursor);
      const bottomCenter = new AnchorPoint((minX + maxX) / 2, maxY, 7, true, "n-resize" /* VerticalResize */);
      const bottomLeft = new AnchorPoint(minX, maxY, 2, false, diag2Cursor);
      const middleLeft = new AnchorPoint(minX, (minY + maxY) / 2, 4, true, "e-resize" /* HorizontalResize */);
      const anchorData = {
        // ** NEW: Array is ordered according to the canonical sequence: 0, 6, 3, 5, 1, 7, 2, 4 **
        points: [
          topLeft,
          topCenter,
          topRight,
          middleRight,
          bottomRight,
          bottomCenter,
          bottomLeft,
          middleLeft
        ]
      };
      const toolOptions = this._tool.options();
      renderer.append(this.createLineAnchor({
        ...anchorData,
        defaultAnchorHoverCursor: toolOptions.defaultAnchorHoverCursor,
        defaultAnchorDragCursor: toolOptions.defaultAnchorDragCursor
      }, 0));
    }
  };

  // upstream/rectangle/src/model/LineToolRectangle.ts
  var RectangleOptionDefaults = {
    visible: true,
    editable: true,
    defaultHoverCursor: "pointer" /* Pointer */,
    defaultDragCursor: "grabbing" /* Grabbing */,
    defaultAnchorHoverCursor: "pointer" /* Pointer */,
    defaultAnchorDragCursor: "grabbing" /* Grabbing */,
    notEditableCursor: "not-allowed" /* NotAllowed */,
    showPriceAxisLabels: true,
    showTimeAxisLabels: true,
    priceAxisLabelAlwaysVisible: false,
    timeAxisLabelAlwaysVisible: false,
    rectangle: {
      extend: { left: false, right: false },
      background: { color: "rgba(156,39,176,0.2)" },
      // default semi-transparent purple
      border: { radius: 0, width: 1, style: h.Solid, color: "#9c27b0" }
      // default purple border
    },
    text: {
      // Text options are part of the default
      value: "",
      // Default empty text
      alignment: "center" /* Center */,
      font: {
        color: "#FFFFFF",
        size: 12,
        bold: false,
        italic: false,
        family: "sans-serif"
      },
      box: {
        alignment: { vertical: "middle" /* Middle */, horizontal: "center" /* Center */ },
        angle: 0,
        scale: 1,
        padding: { x: 0, y: 0 },
        maxHeight: 0,
        // Placeholder
        shadow: { blur: 0, color: "rgba(0,0,0,0)", offset: { x: 0, y: 0 } },
        border: { color: "rgba(0,0,0,0)", width: 0, radius: 0, highlight: false, style: h.Solid },
        background: { color: "rgba(0,0,0,0)", inflation: { x: 0, y: 0 } }
      },
      padding: 0,
      wordWrapWidth: 0,
      forceTextAlign: false,
      forceCalculateMaxLineWidth: false
    }
  };
  var LineToolRectangle = class extends BaseLineTool {
    /**
        * Initializes the Rectangle Tool instance.
        * 
        * **Tutorial Note - The "Options Dance":**
        * One of the most critical steps in a custom tool's constructor is handling configuration options correctly.
        * 
        * 1. **Deep Copy Defaults:** We use `deepCopy(RectangleOptionDefaults)` instead of using the constant directly.
        *    *Why?* In JavaScript, objects are passed by reference. If we didn't copy, changing the color of 
        *    *this* rectangle would change the default color for *all future* rectangles.
        * 
        * 2. **Merge User Options:** We apply `merge()` to overlay the user's specific settings (passed in `options`)
        *    onto our fresh copy of the defaults.
        * 
        * 3. **Super Call:** We pass the finalized options to `super()`. The Base class stores them and handles 
        *    standard interactions (like selection state).
        * 
        * 4. **Set Pane Views:** Finally, we instantiate `LineToolRectanglePaneView`. This links the "Model" (this class)
        *    to the "View" (the renderer), telling the Core how to visually represent this data on the chart.
        * 
        * @param coreApi - Reference to the plugin core.
        * @param chart - The Lightweight Charts instance.
        * @param series - The series this tool is attached to.
        * @param horzScaleBehavior - Utilities for time scale conversion.
        * @param options - Partial configuration provided by the user.
        * @param points - Initial data points (if restoring from state).
        * @param priceAxisLabelStackingManager - Core utility for managing label overlap.
        */
    constructor(coreApi, chart, series, horzScaleBehavior, options = {}, points = [], priceAxisLabelStackingManager) {
      const finalOptions = deepCopy(RectangleOptionDefaults);
      merge(finalOptions, options);
      super(
        coreApi,
        chart,
        series,
        horzScaleBehavior,
        finalOptions,
        // <-- Pass the final merged and deep-copied options
        points,
        "Rectangle",
        2,
        priceAxisLabelStackingManager
      );
      /**
          * The unique string identifier for this tool type.
          * 
          * **Tutorial Note:** 
          * This string must match the key used when registering the tool with the 
          * ('LineToolsCorePlugin.registerLineTool') method. The Core uses this ID to 
          * lookup the correct class constructor when importing data or handling user interactions.
          * 
          * @override
          */
      this.toolType = "Rectangle";
      /**
          * The number of logical data points required to define this tool.
          * 
          * **Tutorial Note:** 
          * A Rectangle is geometrically defined by exactly **2 diagonal points** (Top-Left and Bottom-Right, 
          * or any diagonal pair). Even though the user sees 8 resize handles (corners and sides), 
          * the underlying data structure only persists these 2 points.
          * 
          * - Use a positive integer (e.g., `2`) for bounded tools.
          * - Use `-1` for unbounded tools (like a Brush or Polyline) that grow as the user draws.
          * 
          * @override
          */
      this.pointsCount = 2;
      this._setPaneViews([new LineToolRectanglePaneView(this, this._chart, this._series)]);
    }
    // Rectangles are defined by two diagonal points
    /**
        * Defines the maximum index of interactive resize handles (anchors) supported by this tool.
        * 
        * **Tutorial Note - Why Override?**
        * By default, `BaseLineTool` assumes the number of anchors equals `pointsCount`. 
        * 
        * However, a Rectangle needs more handles than it has data points:
        * - **Data:** 2 Points (Indices 0, 1).
        * - **Visual:** 8 Anchors (4 Corners + 4 Side Midpoints).
        * 
        * By returning `7` (Indices 0 to 7), we tell the `InteractionManager` to hit-test and 
        * listen for drag events on indices 2 through 7, even though they don't exist in the 
        * permanent `_points` array. We will then handle the logic for these "virtual" anchors 
        * in `getPoint` and `setPoint`.
        * 
        * @returns The maximum zero-based index (7 for 8 anchors).
        * @override
        */
    maxAnchorIndex() {
      return 7;
    }
    /**
        * Indicates whether this tool can be created via a sequence of discrete clicks.
        * 
        * **Tutorial Note:**
        * Returning `true` enables the "Click-Move-Click" interaction pattern:
        * 1. User clicks once to set the first point (Top-Left).
        * 2. User moves the mouse (without holding the button) to visualize the "ghost" rectangle.
        * 3. User clicks again to set the second point (Bottom-Right) and finish creation.
        * 
        * This mode is often preferred for precision placement as it separates positioning from the mechanics of holding a mouse button.
        * 
        * @returns `true` to enable discrete click creation.
        * @override
        */
    supportsClickClickCreation() {
      return true;
    }
    /**
        * Indicates whether this tool can be created via a single drag gesture.
        * 
        * **Tutorial Note:**
        * Returning `true` enables the standard "Drag-to-Draw" pattern:
        * 1. User presses the mouse button to set the first point.
        * 2. User drags the mouse to resize the "ghost" rectangle.
        * 3. User releases the mouse button to set the second point and finish creation.
        * 
        * Most geometric shape tools (Rectangles, Circles) should support both creation modes
        * to accommodate different user preferences.
        * 
        * @returns `true` to enable drag creation.
        * @override
        */
    supportsClickDragCreation() {
      return true;
    }
    /**
        * Determines if holding the Shift key should apply geometric constraints during "Click-Move-Click" creation.
        * 
        * **Tutorial Note:**
        * If this returns `true`, the `InteractionManager` will call `getShiftConstrainedPoint()` 
        * whenever the mouse moves while the Shift key is held.
        * 
        * For a Rectangle, this allows the user to force specific alignments (e.g., locking the 
        * height or width to the start point) before placing the final corner.
        * 
        * @returns `true` to enable constraints during ghosting.
        * @override
        */
    supportsShiftClickClickConstraint() {
      return true;
    }
    /**
        * Determines if holding the Shift key should apply geometric constraints during "Drag-to-Draw" creation.
        * 
        * **Tutorial Note:**
        * Similar to the click-click variant, this enables `getShiftConstrainedPoint()` during the drag operation.
        * 
        * **Why separate flags?**
        * Some tools might behave differently depending on the input method. For example, a "Brush" tool 
        * might treat a Shift-Drag as a straight line constraint, but a Shift-Click as a selection modifier. 
        * Separating these flags gives you fine-grained control over the UX.
        * 
        * @returns `true` to enable constraints during dragging.
        * @override
        */
    supportsShiftClickDragConstraint() {
      return true;
    }
    /**
        * Standardizes the internal point order to ensure a consistent "Top-Left" to "Bottom-Right" orientation.
        * 
        * **Tutorial Note:**
        * Users can draw a rectangle in any direction (e.g., starting at Bottom-Right and dragging up to Top-Left).
        * However, simpler rendering and hit-testing math often relies on knowing that:
        * - Point 0 is always the Top-Left (Min Time, Max Price).
        * - Point 1 is always the Bottom-Right (Max Time, Min Price).
        * 
        * This method rearranges the internal `_points` array to match this standard. It is called automatically
        * by the `InteractionManager` after creation or editing completes.
        * 
        * **Anchor Index Map:**
        * Once normalized, the 8 interactive handles map to indices as follows:
        * 
        *        (6) Top-Center
        *           |
        * (0) TL *--*--* TR (3)
        *        |     |
        * (4) ML *     * MR (5)
        *        |     |
        * (2) BL *--*--* BR (1)
        *           |
        *        (7) Bottom-Center
        * 
        * @override
        */
    normalize() {
      if (this._points.length < 2) {
        return;
      }
      const [p0, p1] = this._points;
      const minTime = Math.min(p0.timestamp, p1.timestamp);
      const maxTime = Math.max(p0.timestamp, p1.timestamp);
      const minPrice = Math.min(p0.price, p1.price);
      const maxPrice = Math.max(p0.price, p1.price);
      this._points[0] = { timestamp: minTime, price: maxPrice };
      this._points[1] = { timestamp: maxTime, price: minPrice };
    }
    /**
        * Calculates the corrected coordinate when a user drags an anchor while holding the Shift key.
        * 
        * **Tutorial Note:**
        * This method is the brain behind "geometric constraints." It overrides the raw mouse position
        * to enforce specific movement rules based on *which* handle is being dragged.
        * 
        * **Logic implemented here:**
        * 1. **Creation Phase:** We largely ignore constraints here to let the user draw freely, or we could 
        *    enforce a perfect square. Currently, it returns the raw point.
        * 
        * 2. **Editing Phase (Corner Anchors 0-3):** 
        *    We enforce a "Price Axis Lock". The Y-coordinate is locked to the anchor's original position,
        *    forcing the user to resize width-wise only if they hold Shift.
        * 
        * 3. **Editing Phase (Side Anchors 4-7):** 
        *    - **Middle-Left/Right (4, 5):** Lock Y (Height). Allow only Width changes.
        *    - **Top/Bottom-Center (6, 7):** Lock X (Time). Allow only Height changes.
        * 
        * @param pointIndex - The index of the handle being dragged (0-7).
        * @param rawScreenPoint - The current mouse position in pixels.
        * @param phase - Whether we are creating a new tool or editing an existing one.
        * @param originalLogicalPoint - The logical position of the anchor *before* the drag started.
        * @param allOriginalLogicalPoints - Snapshot of all points before the drag started.
        * @returns A `ConstraintResult` containing the new pixel coordinates and a "snap hint" (time/price/none).
        * @override
        */
    getShiftConstrainedPoint(pointIndex, rawScreenPoint, phase, originalLogicalPoint, allOriginalLogicalPoints) {
      const originalScreenPoint = this.pointToScreenPoint(originalLogicalPoint);
      if (!originalScreenPoint) {
        return { point: rawScreenPoint, snapAxis: "none" };
      }
      if (phase === "creation" /* Creation */) {
        return { point: rawScreenPoint, snapAxis: "none" };
      }
      if (pointIndex >= 0 && pointIndex <= 3) {
        const constrainedY = originalScreenPoint.y;
        return {
          point: new Point(rawScreenPoint.x, constrainedY),
          snapAxis: "price"
        };
      }
      if (pointIndex >= 4 && pointIndex <= 7) {
        if (pointIndex === 4 || pointIndex === 5) {
          return {
            point: new Point(rawScreenPoint.x, originalScreenPoint.y),
            snapAxis: "price"
          };
        }
        if (pointIndex === 6 || pointIndex === 7) {
          return {
            point: new Point(originalScreenPoint.x, rawScreenPoint.y),
            snapAxis: "price"
          };
        }
      }
      return { point: rawScreenPoint, snapAxis: "none" };
    }
    /**
        * The primary entry point for detecting mouse interactions with this tool.
        * 
        * **Tutorial Note - The Delegation Pattern:**
        * `BaseLineTool` does not know what a "Rectangle" looks like or where its borders are. 
        * Instead of duplicating geometric math here in the Model, we delegate the question to the **View**.
        * 
        * 1. Access the `LineToolRectanglePaneView` associated with this tool.
        * 2. Retrieve its underlying `CompositeRenderer`.
        * 3. Ask the renderer: "Is the point (x,y) touching any of your primitives (borders, background, or anchors)?"
        * 
        * This ensures that what the user *sees* (the rendered pixels) matches exactly what they can *click*.
        * 
        * @param x - Mouse X coordinate (pixels).
        * @param y - Mouse Y coordinate (pixels).
        * @returns A result object indicating if a hit occurred, what part was hit (body/anchor), and the cursor style.
        * @override
        */
    _internalHitTest(x2, y2) {
      if (this._paneViews.length === 0) {
        return null;
      }
      const paneView = this._paneViews[0];
      const renderer = paneView.renderer();
      if (renderer && renderer.hitTest) {
        return renderer.hitTest(x2, y2);
      }
      return null;
    }
    /**
        * Retrieves the logical position (Time/Price) for a specific anchor handle index.
        * 
        * **Tutorial Note - "Virtual Anchors":**
        * This is a critical concept for complex tools.
        * - **Real Data:** The tool actually stores only 2 points: Top-Left (Index 0) and Bottom-Right (Index 1).
        * - **Virtual UI:** The user expects to see and grab 8 handles (corners + midpoints).
        * 
        * This method acts as a translator.
        * - If `index` is 0 or 1, it returns the actual stored data.
        * - If `index` is 2-7, it calls `_getAnchorPointForIndex` to calculate where that handle *should* be 
        *   geometrically (e.g., the midpoint between Top-Left and Top-Right).
        * 
        * This allows the `InteractionManager` to treat virtual handles exactly like real data points.
        * 
        * @param index - The 0-7 index of the requested handle.
        * @returns The calculated logical point.
        * @override
        */
    getPoint(index) {
      if (index < 2) {
        return super.getPoint(index);
      }
      return this._getAnchorPointForIndex(index);
    }
    /**
        * Updates the tool's geometry based on the movement of a specific anchor handle.
        * 
        * **Tutorial Note - "Reverse Mapping":**
        * This is the counterpart to `getPoint`. When the user drags a "Virtual Anchor" (like the Top-Center handle),
        * we cannot just "save" that point because it doesn't exist in our 2-point data structure.
        * 
        * Instead, we must translate that movement into updates for the 2 real points (P0 and P1).
        * 
        * **Example:**
        * If the user drags **Top-Center (Index 6)** upwards:
        * 1. We read the new Y price.
        * 2. We update **P0's price** (Top) to match.
        * 3. We ignore the X movement (because Top-Center shouldn't change the width in this logic).
        * 
        * This ensures the rectangle resizes intuitively while maintaining its data integrity.
        * 
        * @param index - The index of the handle being moved (0-7).
        * @param point - The new logical position of that handle.
        * @override
        */
    setPoint(index, point) {
      if (index < 2) {
        super.setPoint(index, point);
        return;
      }
      switch (index) {
        case 2:
          this._points[1].price = point.price;
          this._points[0].timestamp = point.timestamp;
          break;
        case 3:
          this._points[0].price = point.price;
          this._points[1].timestamp = point.timestamp;
          break;
        case 4:
          this._points[0].timestamp = point.timestamp;
          break;
        case 5:
          this._points[1].timestamp = point.timestamp;
          break;
        case 6:
          this._points[0].price = point.price;
          break;
        case 7:
          this._points[1].price = point.price;
          break;
      }
    }
    /**
     * Calculates the Rectangle's visibility based on its 2D area.
     * 
     * ### Tutorial Note on Rectangle Culling
     * A Rectangle represents a solid block of space. To prevent the background 
     * color from "popping" out when the borders leave the viewport, we use 
     * the core's Area-Based culling mode.
     * 
     * By passing `isAreaBased: true`, we instruct the engine to perform a 
     * 2D bounding box intersection test. This test accounts for infinite 
     * horizontal extensions, ensuring that as long as the user is looking 
     * at any part of the rectangle's 'Zone of Influence', the tool stays active.
     * 
     * @protected
     * @override
     */
    updateCullingState() {
      const points = this.points();
      const options = this.options();
      if (this.getPermanentPointsCount() < this.pointsCount || this.isCreating() || this.isEditing()) {
        this._setIsCulled(false);
        return;
      }
      const cullingState = getToolCullingState(
        points,
        this,
        options.rectangle.extend,
        void 0,
        void 0,
        true
        // isAreaBased: true
      );
      this._setIsCulled(cullingState !== "visible" /* Visible */);
    }
    /**
        * Calculates the geometric position for any of the 8 resize handles based on the 2 primary points.
        * 
        * **Tutorial Note:**
        * This helper function is the math engine for the "Virtual Anchor" concept. 
        * It uses the normalized bounds (Min/Max Time and Price) to determine where the side and 
        * center handles should sit in logical space.
        * 
        * **Logic Table:**
        * - **Top-Left (0):** (Min Time, Max Price)
        * - **Top-Center (6):** (Mid Time, Max Price)
        * - **Top-Right (3):** (Max Time, Max Price)
        * - **Middle-Right (5):** (Max Time, Mid Price)
        * - **Bottom-Right (1):** (Max Time, Min Price)
        * - **Bottom-Center (7):** (Mid Time, Min Price)
        * - **Bottom-Left (2):** (Min Time, Min Price)
        * - **Middle-Left (4):** (Min Time, Mid Price)
        * 
        * @param index - The index of the anchor to calculate (0-7).
        * @returns The calculated `LineToolPoint`, or `null` if the tool is not fully formed.
        */
    _getAnchorPointForIndex(index) {
      if (this._points.length < 2) return null;
      const [start, end] = this._points;
      const minPrice = Math.min(start.price, end.price);
      const maxPrice = Math.max(start.price, end.price);
      const minTime = Math.min(start.timestamp, end.timestamp);
      const maxTime = Math.max(start.timestamp, end.timestamp);
      const midPrice = (minPrice + maxPrice) / 2;
      const midTime = (minTime + maxTime) / 2;
      switch (index) {
        // NOTE: Indices 0 (TL) and 1 (BR) are handled by the calling `getPoint` method's `super.getPoint(index)`
        // which means _points[0] should be (minTime, maxPrice) and _points[1] should be (maxTime, minPrice)
        // 6: Top-Center (TC) -> (MidTime, MaxPrice)
        case 6:
          return { price: maxPrice, timestamp: midTime };
        // 3: Top-Right (TR) -> (MaxTime, MaxPrice)
        case 3:
          return { price: maxPrice, timestamp: maxTime };
        // 5: Middle-Right (MR) -> (MaxTime, MidPrice)
        case 5:
          return { price: midPrice, timestamp: maxTime };
        // 7: Bottom-Center (BC) -> (MidTime, MinPrice)
        case 7:
          return { price: minPrice, timestamp: midTime };
        // 2: Bottom-Left (BL) -> (MinTime, MinPrice)
        case 2:
          return { price: minPrice, timestamp: minTime };
        // 4: Middle-Left (ML) -> (MinTime, MidPrice)
        case 4:
          return { price: midPrice, timestamp: minTime };
        default:
          return null;
      }
    }
  };

  // upstream/circle/src/views/LineToolCirclePaneView.ts
  var LineToolCirclePaneView = class extends LineToolPaneView {
    /**
     * Initializes the Circle Pane View.
     *
     * It instantiates the `CircleRenderer` with a default hit-test result that flags any body hit
     * as a `MovePointBackground` with the `Grabbing` cursor. This ensures a consistent drag experience.
     *
     * @param tool - The specific Circle model instance.
     * @param chart - The Chart API.
     * @param series - The Series API.
     */
    constructor(tool, chart, series) {
      super(tool, chart, series);
      this._circleRenderer = new CircleRenderer(
        // Hit-test on the circle body should lead to a drag/move
        // Note: The HitTestResult requires an explicit typing and data payload if provided
        new HitTestResult(3 /* MovePointBackground */, { pointIndex: null, suggestedCursor: "grabbing" /* Grabbing */ })
      );
      this._textRenderer = new TextRenderer();
    }
    /**
     * The core update logic that builds the composite renderer.
     *
     * It performs bounding box culling and configures the `CircleRenderer` and `TextRenderer`.
     *
     * @param height - The height of the pane.
     * @param width - The width of the pane.
     * @protected
     * @override
     */
    _updateImpl(height, width) {
      this._renderer.clear();
      const options = this._tool.options();
      if (!options.visible) {
        return;
      }
      if (this._tool.isCulled()) {
        return;
      }
      const hasValidPoints = this._updatePoints();
      if (!hasValidPoints || this._points.length < 2) {
        return;
      }
      const centerPointScreen = this._points[0];
      const radiusPointScreen = this._points[1];
      const screenRadius = centerPointScreen.subtract(radiusPointScreen).length();
      const textBoundingPoints = [
        // Top-Left Corner (Min X, Min Y)
        new Point(
          centerPointScreen.x - screenRadius,
          centerPointScreen.y - screenRadius
        ),
        // Bottom-Right Corner (Max X, Max Y)
        new Point(
          centerPointScreen.x + screenRadius,
          centerPointScreen.y + screenRadius
        )
      ];
      const circleRendererData = {
        ...deepCopy(options.circle),
        // Includes background and border options
        points: [centerPointScreen, radiusPointScreen],
        // Pass Center and Radius Point
        hitTestBackground: false,
        toolDefaultHoverCursor: options.defaultHoverCursor,
        toolDefaultDragCursor: options.defaultDragCursor
      };
      this._circleRenderer.setData(circleRendererData);
      this._renderer.append(this._circleRenderer);
      if (options.text.value) {
        const textRendererData = {
          text: deepCopy(options.text),
          points: textBoundingPoints,
          toolDefaultHoverCursor: options.defaultHoverCursor,
          toolDefaultDragCursor: options.defaultDragCursor,
          hitTestBackground: true
        };
        this._textRenderer.setData(textRendererData);
        this._renderer.append(this._textRenderer);
      }
      this._addAnchors(this._renderer);
    }
    /**
     * Creates and adds the interactive anchor points to the renderer.
     *
     * **Tutorial Note on Anchor Filtering:**
     * The Circle Model creates 8 functional anchors (indices 0-7) for logic, but we only want
     * the **2 visually meaningful anchors** (Center P0, Radius P1) to be rendered.
     * This method iterates all 8 and explicitly pushes only the visible handles (0 and 1)
     * to the `LineAnchorRenderer`.
     *
     * @param renderer - The composite renderer to append anchors to.
     * @protected
     * @override
     */
    _addAnchors(renderer) {
      if (this._points.length < 2) return;
      const functionalAnchors = [];
      for (let i = 0; i < 8; i++) {
        const logicalAnchor = this._tool.getPoint(i);
        if (!logicalAnchor) {
          continue;
        }
        const screenPoint = this._tool.pointToScreenPoint(logicalAnchor);
        if (screenPoint) {
          const isPrimaryAnchor = i === 0 || i === 1;
          const anchor = new AnchorPoint(
            screenPoint.x,
            screenPoint.y,
            i,
            !isPrimaryAnchor
            // Virtual points can be squares/different shapes
          );
          if (i === 0 || i === 1) {
            functionalAnchors.push(anchor);
          }
        }
      }
      const options = this._tool.options();
      const anchorData = {
        points: functionalAnchors,
        // This array only contains anchors 0 and 1 now
        defaultAnchorHoverCursor: options.defaultAnchorHoverCursor,
        defaultAnchorDragCursor: options.defaultAnchorDragCursor
      };
      renderer.append(this.createLineAnchor(anchorData, 0));
    }
  };

  // upstream/circle/src/model/LineToolCircle.ts
  var CircleOptionDefaults = {
    visible: true,
    editable: true,
    defaultHoverCursor: "pointer" /* Pointer */,
    defaultDragCursor: "grabbing" /* Grabbing */,
    defaultAnchorHoverCursor: "nwse-resize" /* DiagonalNwSeResize */,
    defaultAnchorDragCursor: "grabbing" /* Grabbing */,
    notEditableCursor: "not-allowed" /* NotAllowed */,
    showPriceAxisLabels: true,
    showTimeAxisLabels: true,
    priceAxisLabelAlwaysVisible: false,
    timeAxisLabelAlwaysVisible: false,
    circle: {
      background: { color: "rgba(156,39,176,0.2)" },
      // default semi-transparent purple
      border: { width: 1, style: h.Solid, color: "#9c27b0" }
      // default purple border
    },
    text: {
      value: "",
      alignment: "center" /* Center */,
      font: {
        color: "#FFFFFF",
        size: 12,
        bold: false,
        italic: false,
        family: "sans-serif"
      },
      box: {
        alignment: { vertical: "middle" /* Middle */, horizontal: "center" /* Center */ },
        angle: 0,
        scale: 1,
        padding: { x: 0, y: 0 },
        maxHeight: 0,
        shadow: { blur: 0, color: "rgba(0,0,0,0)", offset: { x: 0, y: 0 } },
        border: { color: "rgba(0,0,0,0)", width: 0, radius: 0, highlight: false, style: h.Solid },
        background: { color: "rgba(0,0,0,0)", inflation: { x: 0, y: 0 } }
      },
      padding: 0,
      wordWrapWidth: 0,
      forceTextAlign: false,
      forceCalculateMaxLineWidth: false
    }
  };
  var LineToolCircle = class extends BaseLineTool {
    /**
     * Initializes the Circle tool.
     *
     * **Tutorial Note on Points:**
     * Unlike many tools that use the base class constructor, the Circle tool ensures `pointsCount`
     * is set to 2 in the `super()` call, establishing P0 as the center and P1 as the radius reference.
     *
     * **View Assignment:**
     * It assigns the specialized `LineToolCirclePaneView`, which contains the logic to:
     * a) Translate the complex anchoring scheme (P0-P7) to screen pixels.
     * b) Coordinate the rendering of the primary circle shape and the 8 handles.
     *
     * @param coreApi - The Core Plugin API.
     * @param chart - The Lightweight Charts Chart API.
     * @param series - The Series API this tool is attached to.
     * @param horzScaleBehavior - The horizontal scale behavior.
     * @param options - Configuration overrides.
     * @param points - Initial points.
     * @param priceAxisLabelStackingManager - The manager for label collision.
     */
    constructor(coreApi, chart, series, horzScaleBehavior, options = {}, points = [], priceAxisLabelStackingManager) {
      const finalOptions = deepCopy(CircleOptionDefaults);
      merge(finalOptions, options);
      super(
        coreApi,
        chart,
        series,
        horzScaleBehavior,
        finalOptions,
        points,
        "Circle",
        2,
        priceAxisLabelStackingManager
      );
      /**
       * The unique identifier for this tool type ('Circle').
       *
       * @override
       */
      this.toolType = "Circle";
      /**
       * Defines the number of anchor points required to draw this tool.
       *
       * A Circle is defined by exactly **2 points** (Center and Radius).
       *
       * @override
       */
      this.pointsCount = 2;
      this._setPaneViews([new LineToolCirclePaneView(this, this._chart, this._series)]);
      console.log(`LineToolCircle initialized with ID: ${this.id()}`);
    }
    // Center (P0) and Radius Point (P1)
    /**
     * Explicitly defines the highest valid index for an interactive anchor point.
     *
     * The Circle tool uses a total of 8 anchors for resizing:
     * - **2 Real Anchors:** Center (0) and Radius Point (1).
     * - **6 Virtual Anchors:** Midpoints and corners of the bounding box (indices 2 through 7).
     *
     * The maximum index is **7**. This tells the `InteractionManager` how many potential handles exist for hit-testing.
     *
     * @override
     * @returns `7`
     */
    maxAnchorIndex() {
      return 7;
    }
    /**
     * Confirms that this tool can be created via the "Click-Click" method.
     *
     * **Interaction Flow:** Click 1 = Center (P0); Click 2 = Radius Point (P1).
     *
     * @override
     * @returns `true`
     */
    supportsClickClickCreation() {
      return true;
    }
    /**
     * Confirms that this tool can be created via the "Click-Drag" method.
     *
     * **Interaction Flow:** Press Down = Center (P0); Drag to Radius Point; Release = Radius Point (P1).
     *
     * @override
     * @returns `true`
     */
    supportsClickDragCreation() {
      return true;
    }
    /**
     * Enables geometric constraints (Shift key) during "Click-Click" creation.
     *
     * If `true`, holding Shift while placing the Radius Point (P1) will constrain the radius
     * vector, typically locking it to vertical/horizontal/45-degree increments relative to the center.
     *
     * @override
     * @returns `true`
     */
    supportsShiftClickClickConstraint() {
      return true;
    }
    /**
     * Enables geometric constraints (Shift key) during "Click-Drag" creation.
     *
     * If `true`, holding Shift while dragging to place the Radius Point (P1) will constrain the radius.
     *
     * @override
     * @returns `true`
     */
    supportsShiftClickDragConstraint() {
      return true;
    }
    /**
     * Ensures the two stored points are distinct, but intentionally **does not enforce order**.
     *
     * **Why no sorting?**
     * The order is semantic and fixed: P0 is *always* the Center, and P1 is *always* the Radius Point.
     * Normalizing (sorting by time) would destroy this fixed relationship, causing the circle to jump.
     * This override provides an empty implementation to prevent the BaseLineTool sorting logic from running.
     *
     * @override
     */
    normalize() {
    }
    /**
     * Performs the hit test by delegating to the View's `CompositeRenderer`.
     *
     * **Architecture Note:**
     * The View's renderer contains the `CircleRenderer` (for the body) and the `LineAnchorRenderer`
     * (for the 8 handles). Delegating here ensures the hit test accurately checks all 8 anchors
     * and the main circle body with correct Z-order priority.
     *
     * @param x - X coordinate in pixels.
     * @param y - Y coordinate in pixels.
     * @returns A hit result from the renderer, or `null`.
     * @override
     */
    _internalHitTest(x2, y2) {
      if (!this._paneViews || this._paneViews.length === 0) {
        return null;
      }
      const paneView = this._paneViews[0];
      const renderer = paneView.renderer();
      if (renderer && renderer.hitTest) {
        return renderer.hitTest(x2, y2);
      }
      return null;
    }
    /**
     * Retrieves the logical position for any of the 8 anchors.
     *
     * **Tutorial Note on Virtual Points:**
     * This method is central to the Circle's resizing logic:
     * - Indices 0-1 return the actual stored Center (P0) and Radius (P1) points.
     * - Indices 2-7 call the private helper `_getAnchorPointForIndex` to calculate the **virtual**
     *   point locations on the bounding box (e.g., Top, Left, Bottom-Right corner).
     *
     * @param index - The anchor index (0 to 7).
     * @returns The calculated {@link LineToolPoint} for the anchor, or `null`.
     * @override
     */
    getPoint(index) {
      if (index < 2) {
        return this._points[index] || null;
      }
      if (index >= 8) return null;
      return this._getAnchorPointForIndex(index);
    }
    /**
     * Handles drag events for all 8 anchors, updating the Center (P0) and Radius Point (P1) accordingly.
     *
     * **Logic Mapping:**
     * - **Index 0 (Center):** Moves the entire circle. The delta (change in position) is applied to both P0 and P1.
     * - **Indices 1-7 (Radius/Virtual Anchors):** Updates only the Radius Point (P1). The new P1 is calculated
     *   by normalizing the vector from Center (P0) to the dragged point, effectively preserving the Center's position
     *   while changing the radius/size.
     *
     * @param index - The index of the anchor being dragged (0 to 7).
     * @param point - The new logical position of the anchor.
     * @override
     */
    setPoint(index, point) {
      if (this._points.length < 2) return;
      const [center, radiusPoint] = this._points;
      if (index === 0) {
        const delta = {
          timestamp: point.timestamp - center.timestamp,
          price: point.price - center.price
        };
        this._points[0] = point;
        this._points[1] = {
          timestamp: radiusPoint.timestamp + delta.timestamp,
          price: radiusPoint.price + delta.price
        };
      } else if (index === 1) {
        this._points[1] = point;
      } else if (index >= 2 && index <= 7) {
        const newRadiusLogical = Math.sqrt(
          Math.pow(point.timestamp - center.timestamp, 2) + Math.pow(point.price - center.price, 2)
        );
        const originalVector = {
          timestamp: radiusPoint.timestamp - center.timestamp,
          price: radiusPoint.price - center.price
        };
        const originalRadius = Math.sqrt(
          Math.pow(originalVector.timestamp, 2) + Math.pow(originalVector.price, 2)
        );
        if (originalRadius > 1e-6) {
          const scaleFactor = newRadiusLogical / originalRadius;
          this._points[1] = {
            timestamp: center.timestamp + originalVector.timestamp * scaleFactor,
            price: center.price + originalVector.price * scaleFactor
          };
        } else {
          this._points[1] = point;
        }
      }
    }
    /**
     * Calculates the logical coordinates of the 6 virtual anchors (indices 2 through 7) based on the current
     * Center (P0) and Radius (distance P0-P1).
     *
     * **Tutorial Note:**
     * Since the chart's price and time scales are independent (a logical unit distance in price does not equal
     * a logical unit distance in time), the bounding box is calculated in logical space using the *radius*
     * measured in logical units. This ensures the anchors are correctly mapped to the circle's bounding box.
     *
     * @param index - The index of the virtual anchor (2-7).
     * @returns The calculated {@link LineToolPoint} on the bounding box, or `null`.
     * @private
     */
    _getAnchorPointForIndex(index) {
      if (this._points.length < 2) return null;
      const [center, radiusPoint] = this._points;
      const radius = Math.sqrt(
        Math.pow(radiusPoint.timestamp - center.timestamp, 2) + Math.pow(radiusPoint.price - center.price, 2)
      );
      const minPrice = center.price - radius;
      const maxPrice = center.price + radius;
      const minTime = center.timestamp - radius;
      const maxTime = center.timestamp + radius;
      const midPrice = center.price;
      const midTime = center.timestamp;
      switch (index) {
        case 2:
          return { timestamp: minTime, price: minPrice };
        // Bottom-Left Corner (BL)
        case 3:
          return { timestamp: maxTime, price: maxPrice };
        // Top-Right Corner (TR)
        case 4:
          return { timestamp: minTime, price: maxPrice };
        // Top-Left Corner (TL)
        case 5:
          return { timestamp: maxTime, price: minPrice };
        // Bottom-Right Corner (BR)
        case 6:
          return { timestamp: midTime, price: maxPrice };
        // Top-Center Midpoint (TC)
        case 7:
          return { timestamp: midTime, price: minPrice };
        // Bottom-Center Midpoint (BC)
        default:
          return null;
      }
    }
    /**
     * Implements the Shift constraint logic for the Circle tool: **Forced Vertical (North/South) Sizing**.
     *
     * **Tutorial Note:**
     * When the user holds Shift while dragging the Radius Point (P1):
     * 1. The point's X-coordinate (Time) is locked to the Center Point's X-coordinate.
     * 2. This forces the radius vector to be perfectly vertical, allowing the user to size the circle
     *    up/down without worrying about horizontal drift.
     *
     * @param pointIndex - The index of the anchor being moved.
     * @param rawScreenPoint - The raw mouse position on screen.
     * @param phase - The current interaction phase.
     * @param originalLogicalPoint - The original logical position of the point being moved.
     * @param allOriginalLogicalPoints - The state of all points before the drag started.
     * @returns A result containing the constrained screen point and a hint (`time`) that the X-axis was locked.
     * @override
     */
    getShiftConstrainedPoint(pointIndex, rawScreenPoint, phase, originalLogicalPoint, allOriginalLogicalPoints) {
      if (pointIndex !== 1) {
        return { point: rawScreenPoint, snapAxis: "none" };
      }
      const originalCenterLogicalPoint = this.getPoint(0);
      if (!originalCenterLogicalPoint) {
        return { point: rawScreenPoint, snapAxis: "none" };
      }
      const centerScreenPoint = this.pointToScreenPoint(originalCenterLogicalPoint);
      if (!centerScreenPoint) {
        return { point: rawScreenPoint, snapAxis: "none" };
      }
      const constrainedX = centerScreenPoint.x;
      const constrainedY = rawScreenPoint.y;
      return {
        point: new Point(constrainedX, constrainedY),
        snapAxis: "time"
      };
    }
    /**
     * Calculates the Circle's visibility based on its screen-space bounding box.
     * 
     * ### Tutorial Note on Circle Culling
     * Unlike lines, a Circle's visibility is tricky because the relationship between 
     * Price and Time units is not constant. A "logical" circle would warp as you zoom.
     * 
     * To cull this accurately, we perform a "Round Trip" calculation:
     * 1. Convert the logical Center and Radius points to screen pixels.
     * 2. Calculate the actual visual radius in pixels.
     * 3. Construct a bounding box (Top-Left/Bottom-Right) around that visual circle.
     * 4. Convert those corner pixels back to logical points.
     * 5. Pass those logical bounds to the culling engine.
     * 
     * This ensures the circle is only hidden when its actual rendered pixels 
     * leave the viewport.
     * 
     * @protected
     * @override
     */
    updateCullingState() {
      if (this.getPermanentPointsCount() < this.pointsCount || this.isCreating() || this.isEditing()) {
        this._setIsCulled(false);
        return;
      }
      const currentPoints = this.points();
      const P0_logical = currentPoints[0];
      const P1_logical = currentPoints[1];
      if (P0_logical && P1_logical) {
        const P0_screen = this.pointToScreenPoint(P0_logical);
        const P1_screen = this.pointToScreenPoint(P1_logical);
        if (P0_screen && P1_screen) {
          const screenRadius = P0_screen.subtract(P1_screen).length();
          const BoundingBoxScreen = [
            new Point(P0_screen.x - screenRadius, P0_screen.y - screenRadius),
            new Point(P0_screen.x + screenRadius, P0_screen.y + screenRadius)
          ];
          const BoundingPointsLogical = [];
          BoundingBoxScreen.forEach((screenPoint) => {
            const logicalPoint = this.screenPointToPoint(screenPoint);
            if (logicalPoint) BoundingPointsLogical.push(logicalPoint);
          });
          if (BoundingPointsLogical.length === 2) {
            const cullingState = getToolCullingState(BoundingPointsLogical, this);
            this._setIsCulled(cullingState !== "visible" /* Visible */);
            return;
          }
        }
      }
      this._setIsCulled(false);
    }
  };

  // upstream/triangle/src/views/LineToolTrianglePaneView.ts
  var LineToolTrianglePaneView = class extends LineToolPaneView {
    /**
     * Initializes the Triangle View.
     *
     * @param source - The specific Triangle model instance.
     * @param chart - The Chart API.
     * @param series - The Series API.
     */
    constructor(source, chart, series) {
      super(source, chart, series);
      /**
       * Internal renderer responsible for drawing the filled polygon shape and its perimeter.
       * @protected
       */
      this._polygonRenderer = new PolygonRenderer();
    }
    /**
     * The core update logic.
     *
     * It prepares the 3 screen vertices and configures the `PolygonRenderer` to draw a closed shape.
     *
     * @param height - The height of the pane.
     * @param width - The width of the pane.
     * @protected
     * @override
     */
    _updateImpl(height, width) {
      this._invalidated = false;
      this._renderer.clear();
      const options = this._tool.options();
      if (!options.visible) {
        return;
      }
      if (this._tool.isCulled()) {
        return;
      }
      const hasScreenPoints = this._updatePoints();
      if (!hasScreenPoints || this._points.length < 2) {
        return;
      }
      const pointsToRender = this._points.slice(0, 3);
      const borderOptions = options.triangle.border;
      const lineOptions = {
        width: borderOptions.width,
        color: borderOptions.color,
        style: borderOptions.style,
        // Set defaults for unused LineOptions properties
        cap: "butt" /* Butt */,
        join: "miter" /* Miter */,
        end: { left: 0 /* Normal */, right: 0 /* Normal */ },
        extend: { left: false, right: false }
      };
      const backgroundOption = options.triangle.background;
      const polygonRendererData = {
        points: pointsToRender,
        line: lineOptions,
        background: { color: backgroundOption.color },
        // Set hitTestBackground to true to allow dragging the filled area
        hitTestBackground: false,
        toolDefaultHoverCursor: options.defaultHoverCursor,
        toolDefaultDragCursor: options.defaultDragCursor,
        enclosePerimeterWithLine: true
      };
      this._polygonRenderer.setData(polygonRendererData);
      this._renderer.append(this._polygonRenderer);
      this._addAnchors(this._renderer);
    }
    /**
     * Adds the three interactive anchor points (vertices).
     *
     * All three points use the `DiagonalNwSeResize` cursor to indicate general 2D resizing capability.
     *
     * @param renderer - The composite renderer to append anchors to.
     * @protected
     * @override
     */
    _addAnchors(renderer) {
      if (this._points.length < 2) return;
      const anchorPoints = this._points.slice(0, 3).map((p2, index) => {
        return new AnchorPoint(p2.x, p2.y, index, false);
      });
      const anchorData = {
        points: anchorPoints,
        pointsCursorType: anchorPoints.map((p2) => "nwse-resize" /* DiagonalNwSeResize */)
      };
      renderer.append(this.createLineAnchor(anchorData, 0));
    }
  };

  // upstream/triangle/src/model/LineToolTriangle.ts
  var TriangleOptionDefaults = {
    // Common Base Options for all Line Tools
    visible: true,
    editable: true,
    defaultHoverCursor: "pointer" /* Pointer */,
    defaultDragCursor: "grabbing" /* Grabbing */,
    defaultAnchorHoverCursor: "nwse-resize" /* DiagonalNwSeResize */,
    defaultAnchorDragCursor: "nwse-resize" /* DiagonalNwSeResize */,
    notEditableCursor: "not-allowed" /* NotAllowed */,
    showPriceAxisLabels: true,
    showTimeAxisLabels: true,
    priceAxisLabelAlwaysVisible: false,
    timeAxisLabelAlwaysVisible: false,
    // Specific Options for TriangleToolOptions (Based on V3.8 structure)
    triangle: {
      background: { color: "rgba(245, 123, 0, 0.2)" },
      // Translucent Orange Fill
      border: {
        color: "#f57c00",
        // Orange Border
        width: 1,
        style: h.Solid
      }
    }
  };
  var LineToolTriangle = class extends BaseLineTool {
    /**
     * Initializes the Triangle tool.
     *
     * **Tutorial Note on Construction:**
     * 1. **Base Defaults:** Uses `TriangleOptionDefaults` (Orange theme).
     * 2. **User Options:** Merges user settings.
     * 3. **View:** Assigns `LineToolTrianglePaneView`, which uses the `PolygonRenderer`
     *    to draw the connected shape.
     *
     * @param coreApi - The Core Plugin API.
     * @param chart - The Lightweight Charts Chart API.
     * @param series - The Series API this tool is attached to.
     * @param horzScaleBehavior - The horizontal scale behavior.
     * @param options - Configuration overrides.
     * @param points - Initial points.
     * @param priceAxisLabelStackingManager - The manager for label collision.
     */
    constructor(coreApi, chart, series, horzScaleBehavior, options = {}, points = [], priceAxisLabelStackingManager) {
      const finalOptions = deepCopy(TriangleOptionDefaults);
      merge(finalOptions, options);
      super(
        coreApi,
        chart,
        series,
        horzScaleBehavior,
        finalOptions,
        points,
        "Triangle",
        3,
        // Fixed 3 points
        priceAxisLabelStackingManager
      );
      /**
       * The unique identifier for this tool type ('Triangle').
       *
       * @override
       */
      this.toolType = "Triangle";
      /**
       * Defines the number of anchor points required to draw this tool.
       *
       * A Triangle requires exactly **3 points** to close the shape.
       *
       * @override
       */
      this.pointsCount = 3;
      this._setPaneViews([new LineToolTrianglePaneView(this, this._chart, this._series)]);
    }
    /**
     * Explicitly defines the highest valid index for an interactive anchor point.
     *
     * Since `pointsCount` is 3, the valid indices are 0, 1, and 2.
     * The `InteractionManager` uses this to track the drag state for all three vertices.
     *
     * @override
     * @returns `2`
     */
    maxAnchorIndex() {
      return 2;
    }
    /**
     * Confirms that this tool can be created via the "Click-Click" method.
     *
     * **Interaction Flow:**
     * 1. Click P0.
     * 2. Click P1.
     * 3. Click P2 (Finalize).
     *
     * @override
     * @returns `true`
     */
    supportsClickClickCreation() {
      return true;
    }
    /**
     * Indicates if the tool supports "Click-Drag" creation.
     *
     * **Tutorial Note:**
     * For a 3-point tool, "Click-Drag" (Press P0 -> Release P1) is insufficient because
     * we still need a third point. Therefore, this returns `false`, forcing the Interaction Manager
     * to rely on discrete clicks to place all vertices.
     *
     * @override
     * @returns `false`
     */
    supportsClickDragCreation() {
      return false;
    }
    /**
     * Indicates if holding Shift should apply geometric constraints during creation.
     *
     * **Tutorial Note:**
     * For arbitrary triangles, "constraints" are ambiguous (equilateral? right angle relative to what?).
     * We currently return `false` to disable constraints, allowing free-form placement of all three points.
     *
     * @override
     * @returns `false`
     */
    supportsShiftClickClickConstraint() {
      return false;
    }
    /**
     * Specifies how the tool creation should end.
     *
     * We return `FinalizationMethod.PointCount`. This tells the Interaction Manager:
     * "As soon as the user places the 3rd point, stop creating and select the tool."
     *
     * @override
     * @returns `FinalizationMethod.PointCount`
     */
    getFinalizationMethod() {
      return "pointCount" /* PointCount */;
    }
    /**
     * Performs the hit test for the Triangle.
     *
     * **Architecture Note:**
     * Hit testing a filled polygon is mathematically complex. Instead of duplicating that logic here,
     * we delegate to the `LineToolTrianglePaneView`. Its renderer (the `PolygonRenderer`) already
     * contains the ray-casting logic (`pointInPolygon`) to detect if the mouse is inside the shape
     * or near its edges.
     *
     * @param x - X coordinate in pixels.
     * @param y - Y coordinate in pixels.
     * @returns A hit result if the mouse is over the triangle body or edges.
     * @override
     */
    _internalHitTest(x2, y2) {
      if (!this._paneViews || this._paneViews.length === 0 || !this._paneViews[0]) {
        return null;
      }
      const compositeRenderer = this._paneViews[0].renderer();
      if (!compositeRenderer || !compositeRenderer.hitTest) {
        return null;
      }
      const hitResult = compositeRenderer.hitTest(x2, y2);
      return hitResult;
    }
    /**
     * Calculates the Triangle's visibility based on its 3-point area.
     * 
     * ### Tutorial Note on Triangle Culling
     * A Triangle is a filled polygon. To prevent the background fill from 
     * "popping" out when the user zooms into the middle of the shape, 
     * we use Area-Based culling.
     * 
     * This method passes all three vertices to the core engine. The engine 
     * calculates the total bounding box (AABB) and performs a solid 2D 
     * intersection test against the viewport.
     * 
     * @protected
     * @override
     */
    updateCullingState() {
      const points = this.points();
      if (points.length < this.pointsCount || this.isCreating() || this.isEditing()) {
        this._setIsCulled(false);
        return;
      }
      const cullingState = getToolCullingState(
        points,
        this,
        void 0,
        // Triangles do not currently support infinite extensions
        void 0,
        void 0,
        true
        // isAreaBased: true
      );
      this._setIsCulled(cullingState !== "visible" /* Visible */);
    }
  };

  // upstream/path/src/views/LineToolPathPaneView.ts
  var LineToolPathPaneView = class extends LineToolPaneView {
    /**
     * Initializes the Path View.
     *
     * @param source - The specific Path model instance.
     * @param chart - The Chart API.
     * @param series - The Series API.
     */
    constructor(source, chart, series) {
      super(source, chart, series);
      /**
       * Internal renderer responsible for drawing the polyline segments.
       * @protected
       */
      this._polygonRenderer = new PolygonRenderer();
    }
    /**
     * The core update logic.
     *
     * It prepares the screen coordinates for all points in the path and configures the
     * `PolygonRenderer` to draw them as a continuous line.
     *
     * @param height - The height of the pane.
     * @param width - The width of the pane.
     * @protected
     * @override
     */
    _updateImpl(height, width) {
      this._invalidated = false;
      this._renderer.clear();
      const options = this._tool.options();
      if (!options.visible) {
        return;
      }
      if (this._tool.points().length < 1) {
        return;
      }
      if (this._tool.isCulled()) {
        return;
      }
      const hasScreenPoints = this._updatePoints();
      if (!hasScreenPoints || this._points.length === 0) {
        return;
      }
      const finalLineOptions = options.line;
      const polygonRendererData = {
        points: this._points,
        // Raw screen points (including ghost point if creating)
        line: finalLineOptions,
        // Complete LineOptions
        hitTestBackground: false,
        // Don't hit test the background (Path is usually not filled)
        toolDefaultHoverCursor: options.defaultHoverCursor,
        toolDefaultDragCursor: options.defaultDragCursor
      };
      this._polygonRenderer.setData(polygonRendererData);
      this._renderer.append(this._polygonRenderer);
      this._addAnchors(this._renderer);
    }
    /**
     * Creates and adds an anchor point for every vertex in the path.
     *
     * **Tutorial Note:**
     * Since a Path can have N points, we map every point in the `_points` array to an `AnchorPoint`.
     * We use the `DiagonalNwSeResize` cursor as a generic "Move Point" indicator, as the direction
     * of resize depends on the specific segment orientation.
     *
     * @param renderer - The composite renderer to append anchors to.
     * @protected
     * @override
     */
    _addAnchors(renderer) {
      if (this._points.length === 0) return;
      const anchorPoints = this._points.map((p2, index) => {
        return new AnchorPoint(p2.x, p2.y, index, false);
      });
      const anchorData = {
        points: anchorPoints,
        // Since every anchor is a standard vertex, they should use a standard resize/drag cursor
        pointsCursorType: anchorPoints.map((p2) => "nwse-resize" /* DiagonalNwSeResize */)
      };
      renderer.append(this.createLineAnchor(anchorData, 0));
    }
  };

  // upstream/path/src/model/LineToolPath.ts
  var PathOptionDefaults = {
    // Common Base Options for all Line Tools
    visible: true,
    editable: true,
    defaultHoverCursor: "pointer" /* Pointer */,
    defaultDragCursor: "grabbing" /* Grabbing */,
    defaultAnchorHoverCursor: "pointer" /* Pointer */,
    defaultAnchorDragCursor: "grabbing" /* Grabbing */,
    notEditableCursor: "not-allowed" /* NotAllowed */,
    showPriceAxisLabels: false,
    showTimeAxisLabels: false,
    priceAxisLabelAlwaysVisible: false,
    timeAxisLabelAlwaysVisible: false,
    // Specific Options for Line Options (Polygonal Renderer)
    line: {
      width: 1,
      color: "#2962ff",
      // Default blue color
      style: h.Solid,
      end: { left: 0 /* Normal */, right: 1 /* Arrow */ }
      // Arrowhead on the final segment's end
    }
  };
  var LineToolPath = class extends BaseLineTool {
    /**
     * Initializes the Path tool.
     *
     * **Tutorial Note on Construction:**
     * 1. **Base Defaults:** Uses `PathOptionDefaults` (Arrow at end, Blue line).
     * 2. **User Options:** Merges user provided settings.
     * 3. **Points Count:** Explicitly sets `-1` for unbounded points.
     * 4. **View:** Assigns `LineToolPathPaneView`, which uses the `PolygonRenderer`
     *    to draw the open polyline.
     *
     * @param coreApi - The Core Plugin API.
     * @param chart - The Lightweight Charts Chart API.
     * @param series - The Series API this tool is attached to.
     * @param horzScaleBehavior - The horizontal scale behavior.
     * @param options - Configuration overrides.
     * @param points - Initial points.
     * @param priceAxisLabelStackingManager - The manager for label collision.
     */
    constructor(coreApi, chart, series, horzScaleBehavior, options = {}, points = [], priceAxisLabelStackingManager) {
      const finalOptions = deepCopy(PathOptionDefaults);
      merge(finalOptions, options);
      super(
        coreApi,
        chart,
        series,
        horzScaleBehavior,
        finalOptions,
        points,
        "Path",
        -1,
        // Unbounded points
        priceAxisLabelStackingManager
      );
      /**
       * The unique identifier for this tool type ('Path').
       *
       * @override
       */
      this.toolType = "Path";
      /**
       * Defines the number of anchor points required to draw this tool.
       *
       * A Path tool is **unbounded** (can have any number of points), so this is set to `-1`.
       *
       * @override
       */
      this.pointsCount = -1;
      this._setPaneViews([new LineToolPathPaneView(this, this._chart, this._series)]);
    }
    /**
     * Calculates the highest valid index for an interactive anchor point.
     *
     * **Dynamic Logic:**
     * Since the number of points in a path varies, this method returns the index of the
     * **last** point currently in the array (`length - 1`). This ensures the Interaction Manager
     * knows it can hit-test and drag any of the existing vertices.
     *
     * @override
     * @returns The index of the last point, or `0` if empty.
     */
    maxAnchorIndex() {
      return this.getPermanentPointsCount() > 0 ? this.getPermanentPointsCount() - 1 : 0;
    }
    /**
     * Confirms that this tool is created via the "Click-Click" method.
     *
     * **Interaction Flow:** Click -> Move -> Click -> Move -> Double-Click.
     * This is the standard behavior for polyline tools.
     *
     * @override
     * @returns `true`
     */
    supportsClickClickCreation() {
      return true;
    }
    /**
     * Indicates if the tool supports "Click-Drag" creation.
     *
     * **Tutorial Note:**
     * For a discrete polyline, "Click-Drag" (drawing freehand) is not the intended interaction.
     * We return `false` to enforce the point-by-point creation style.
     *
     * @override
     * @returns `false`
     */
    supportsClickDragCreation() {
      return false;
    }
    /**
     * Indicates if holding Shift should apply geometric constraints during creation/editing.
     *
     * **Tutorial Note:**
     * While some polyline tools support locking segments to 45 degrees, this implementation
     * currently returns `false` to allow free-form placement of points.
     *
     * @override
     * @returns `false`
     */
    supportsShiftClickClickConstraint() {
      return false;
    }
    /**
     * Specifies how the tool creation should end.
     *
     * We return `FinalizationMethod.DoubleClick`. This tells the Interaction Manager:
     * "Keep accepting new points indefinitely until the user **Double Clicks**."
     *
     * @override
     * @returns `FinalizationMethod.DoubleClick`
     */
    getFinalizationMethod() {
      return "doubleClick" /* DoubleClick */;
    }
    /**
     * Performs the hit test for the Path tool.
     *
     * **Architecture Note:**
     * Delegates to the `LineToolPathPaneView`. The view uses a `CompositeRenderer` (containing
     * a `PolygonRenderer` and `AnchorRenderer`) to perform the Z-order sensitive check.
     * This ensures accurate detection of hits on the thin line segments or the specific vertices.
     *
     * @param x - X coordinate in pixels.
     * @param y - Y coordinate in pixels.
     * @returns A hit result, or `null`.
     * @override
     */
    _internalHitTest(x2, y2) {
      if (!this._paneViews || this._paneViews.length === 0 || !this._paneViews[0]) {
        return null;
      }
      const compositeRenderer = this._paneViews[0].renderer();
      if (!compositeRenderer || !compositeRenderer.hitTest) {
        return null;
      }
      const hitResult = compositeRenderer.hitTest(x2, y2);
      if (hitResult) {
      }
      return hitResult;
    }
    /**
     * Calculates the Path's visibility based on its total bounding box.
     * 
     * ### Tutorial Note on Path Culling
     * An unbounded Path tool can contain many connected segments. Checking 
     * every segment for visibility would be computationally expensive ($O(N)$). 
     * 
     * To optimize this, we treat the entire path as a 2D "Zone of Influence" 
     * by passing `isAreaBased: true` to the culling engine. The engine 
     * calculates the total bounding box (AABB) of all points once and 
     * compares it against the viewport ($O(1)$). 
     * 
     * This ensures high performance even for complex multi-point wave patterns.
     * 
     * @protected
     * @override
     */
    updateCullingState() {
      const points = this.points();
      if (points.length < 2 || this.isCreating() || this.isEditing()) {
        this._setIsCulled(false);
        return;
      }
      const cullingState = getToolCullingState(
        points,
        this,
        void 0,
        // Paths do not support infinite extensions
        void 0,
        void 0,
        true
        // isAreaBased: true
      );
      this._setIsCulled(cullingState !== "visible" /* Visible */);
    }
  };

  // upstream/parallel-channel/src/rendering/ParallelChannelRenderer.ts
  var HIT_TEST_TOLERANCE = 4;
  var ParallelChannelRenderer = class {
    /**
     * Initializes the Parallel Channel Renderer.
     *
     * Sets up reusable `HitTestResult` templates for Line hits (Pointer cursor) and Background hits (Grabbing cursor).
     */
    constructor() {
      this._data = null;
      this._mediaSize = { width: 0, height: 0 };
      this._hitTestLine = new HitTestResult(2 /* MovePoint */, { pointIndex: null, suggestedCursor: "pointer" /* Pointer */ });
      this._hitTestBackground = new HitTestResult(3 /* MovePointBackground */, { pointIndex: null, suggestedCursor: "grabbing" /* Grabbing */ });
    }
    /**
     * Sets the data payload required to draw.
     *
     * @param data - The {@link ParallelChannelRendererData} containing points and styles.
     * @returns void
     */
    setData(data) {
      this._data = data;
    }
    /**
     * Draws the complete Parallel Channel.
     *
     * **Algorithm:**
     * 1. Calculate P3.
     * 2. Construct a "Mega Polygon" that extends well beyond the screen boundaries if the channel is extended.
     * 3. Clip that polygon to the viewport using `clipPolygonToViewport` to generate the fill shape.
     * 4. Draw the fill.
     * 5. Draw the 3 line segments (Top, Bottom, Middle), handling their individual extensions via `extendAndClipLineSegment`.
     *
     * @param target - The canvas target.
     * @returns void
     */
    draw(target) {
      if (!this._data || !this._data.points || this._data.points.length < 3) {
        return;
      }
      target.useMediaCoordinateSpace(({ context: ctx, mediaSize }) => {
        this._mediaSize = mediaSize;
        const [p0, p1, p2] = this._data.points;
        const { width: W2, height: H2 } = mediaSize;
        const { extend, channelLine, middleLine, showMiddleLine } = this._data;
        const p1MinusP0 = p1.subtract(p0);
        const p3 = p2.add(p1MinusP0);
        const SAFETY_BUFFER = 100;
        const diagonalLength = Math.sqrt(W2 * W2 + H2 * H2);
        const MARGIN = diagonalLength + SAFETY_BUFFER;
        const X_FAR_LEFT = 0 - MARGIN;
        const X_FAR_RIGHT = W2 + MARGIN;
        const lineTop = lineThroughPoints(p0, p1);
        const lineBottom = lineThroughPoints(p2, p3);
        if (lineTop === null || lineBottom === null) {
          return;
        }
        const m_top = -lineTop.a / lineTop.b;
        const b_top = -lineTop.c / lineTop.b;
        const m_bottom = -lineBottom.a / lineBottom.b;
        const b_bottom = -lineBottom.c / lineBottom.b;
        let p_start_top = p0;
        let p_end_top = p1;
        let p_start_bottom = p2;
        let p_end_bottom = p3;
        if (lineTop.b !== 0) {
          if (extend.left) {
            p_start_top = new Point(X_FAR_LEFT, m_top * X_FAR_LEFT + b_top);
            p_start_bottom = new Point(X_FAR_LEFT, m_bottom * X_FAR_LEFT + b_bottom);
          }
          if (extend.right) {
            p_end_top = new Point(X_FAR_RIGHT, m_top * X_FAR_RIGHT + b_top);
            p_end_bottom = new Point(X_FAR_RIGHT, m_bottom * X_FAR_RIGHT + b_bottom);
          }
        }
        const initialPolygon = [p_start_top, p_end_top, p_end_bottom, p_start_bottom];
        const clippedFillPolygon = clipPolygonToViewport(initialPolygon, W2, H2);
        if (this._data.background?.color && clippedFillPolygon && clippedFillPolygon.length >= 3) {
          ctx.save();
          ctx.fillStyle = this._data.background.color;
          ctx.beginPath();
          ctx.moveTo(clippedFillPolygon[0].x, clippedFillPolygon[0].y);
          for (let i = 1; i < clippedFillPolygon.length; i++) {
            ctx.lineTo(clippedFillPolygon[i].x, clippedFillPolygon[i].y);
          }
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }
        const topSegment = extendAndClipLineSegment(p0, p1, W2, H2, extend.left, extend.right);
        if (topSegment && !(topSegment instanceof Point)) {
          const [topLeft, topRight] = topSegment;
          ctx.save();
          ctx.lineWidth = channelLine.width;
          ctx.strokeStyle = channelLine.color;
          setLineStyle(ctx, channelLine.style);
          drawLine(ctx, topLeft.x, topLeft.y, topRight.x, topRight.y, channelLine.style);
          ctx.restore();
        }
        const bottomSegment = extendAndClipLineSegment(p2, p3, W2, H2, extend.left, extend.right);
        if (bottomSegment && !(bottomSegment instanceof Point)) {
          const [bottomLeft, bottomRight] = bottomSegment;
          ctx.save();
          ctx.lineWidth = channelLine.width;
          ctx.strokeStyle = channelLine.color;
          setLineStyle(ctx, channelLine.style);
          drawLine(ctx, bottomLeft.x, bottomLeft.y, bottomRight.x, bottomRight.y, channelLine.style);
          ctx.restore();
        }
        if (showMiddleLine) {
          const mid0 = p0.add(p2).scaled(0.5);
          const mid1 = p1.add(p3).scaled(0.5);
          const midSegment = extendAndClipLineSegment(mid0, mid1, W2, H2, extend.left, extend.right);
          if (midSegment && !(midSegment instanceof Point)) {
            const [midStart, midEnd] = midSegment;
            ctx.save();
            ctx.lineWidth = middleLine.width;
            ctx.strokeStyle = middleLine.color;
            setLineStyle(ctx, middleLine.style);
            drawLine(ctx, midStart.x, midStart.y, midEnd.x, midEnd.y, middleLine.style);
            ctx.restore();
          }
        }
      });
    }
    /**
     * Performs a hit test on the channel.
     *
     * **Priority Order:**
     * 1. **Lines:** Checks if the mouse is close to the Base, Parallel, or Middle lines. (Cursor: Pointer).
     * 2. **Background:** Checks if the mouse is inside the filled area. (Cursor: Grabbing).
     *
     * This logic mirrors the `draw` method's geometry calculations to ensure the hit area
     * matches the visual area exactly.
     *
     * @param x - X coordinate.
     * @param y - Y coordinate.
     * @returns A hit result, or `null`.
     */
    hitTest(x2, y2) {
      if (!this._data || this._data.points.length < 3) {
        return null;
      }
      const [p0, p1, p2] = this._data.points;
      const { extend, channelLine, middleLine, showMiddleLine } = this._data;
      const p1MinusP0 = p1.subtract(p0);
      const p3 = p2.add(p1MinusP0);
      const point = new Point(x2, y2);
      const { width: W2, height: H2 } = this._mediaSize;
      if (W2 === 0 || H2 === 0) return null;
      const checkLine = (pA, pB, cursor) => {
        const segmentOrPoint = extendAndClipLineSegment(pA, pB, W2, H2, extend.left, extend.right);
        if (segmentOrPoint === null || segmentOrPoint instanceof Point) return null;
        const [start, end] = segmentOrPoint;
        if (distanceToSegment(start, end, point).distance <= HIT_TEST_TOLERANCE) {
          const suggestedCursor = this._data.toolDefaultHoverCursor || cursor;
          return new HitTestResult(2 /* MovePoint */, { pointIndex: null, suggestedCursor });
        }
        return null;
      };
      let hit = checkLine(p0, p1, "pointer" /* Pointer */);
      if (hit) return hit;
      hit = checkLine(p2, p3, "pointer" /* Pointer */);
      if (hit) return hit;
      if (showMiddleLine) {
        const mid0 = p0.add(p2).scaled(0.5);
        const mid1 = p1.add(p3).scaled(0.5);
        hit = checkLine(mid0, mid1, "pointer" /* Pointer */);
        if (hit) return hit;
      }
      if (this._data.hitTestBackground && this._data.background?.color) {
        const SAFETY_BUFFER = 100;
        const MARGIN = Math.sqrt(W2 * W2 + H2 * H2) + SAFETY_BUFFER;
        const X_FAR_LEFT = 0 - MARGIN;
        const X_FAR_RIGHT = W2 + MARGIN;
        const lineTop = lineThroughPoints(p0, p1);
        const lineBottom = lineThroughPoints(p2, p3);
        if (lineTop === null || lineBottom === null) {
          return null;
        }
        const m_top = -lineTop.a / lineTop.b;
        const b_top = -lineTop.c / lineTop.b;
        const m_bottom = -lineBottom.a / lineBottom.b;
        const b_bottom = -lineBottom.c / lineBottom.b;
        let p_start_top = p0;
        let p_end_top = p1;
        let p_start_bottom = p2;
        let p_end_bottom = p3;
        if (lineTop.b !== 0) {
          if (extend.left) {
            p_start_top = new Point(X_FAR_LEFT, m_top * X_FAR_LEFT + b_top);
            p_start_bottom = new Point(X_FAR_LEFT, m_bottom * X_FAR_LEFT + b_bottom);
          }
          if (extend.right) {
            p_end_top = new Point(X_FAR_RIGHT, m_top * X_FAR_RIGHT + b_top);
            p_end_bottom = new Point(X_FAR_RIGHT, m_bottom * X_FAR_RIGHT + b_bottom);
          }
        }
        const initialPolygon = [p_start_top, p_end_top, p_end_bottom, p_start_bottom];
        const clippedFillPolygon = clipPolygonToViewport(initialPolygon, W2, H2);
        if (clippedFillPolygon && pointInPolygon(point, clippedFillPolygon)) {
          const suggestedCursor = this._data.toolDefaultDragCursor || "grabbing" /* Grabbing */;
          return new HitTestResult(3 /* MovePointBackground */, { pointIndex: null, suggestedCursor });
        }
      }
      return null;
    }
    /**
     * Helper to draw a single line segment with extension logic.
     *
     * Wraps `extendAndClipLineSegment` and the canvas drawing calls into one utility
     * to avoid code duplication for the Top, Bottom, and Middle lines.
     *
     * @private
     */
    _drawLine(ctx, pA, pB, options, extend, W2, H2) {
      const segmentOrPoint = extendAndClipLineSegment(pA, pB, W2, H2, extend.left, extend.right);
      if (segmentOrPoint instanceof Point) return;
      if (segmentOrPoint === null) return;
      const [start, end] = segmentOrPoint;
      ctx.save();
      ctx.lineWidth = options.width;
      ctx.strokeStyle = options.color;
      setLineStyle(ctx, options.style);
      drawLine(ctx, start.x, start.y, end.x, end.y, options.style);
      ctx.restore();
    }
  };

  // upstream/parallel-channel/src/views/LineToolParallelChannelPaneView.ts
  var LineToolParallelChannelPaneView = class extends LineToolPaneView {
    /**
     * Initializes the Parallel Channel View.
     *
     * @param source - The specific Parallel Channel model instance.
     * @param chart - The Chart API.
     * @param series - The Series API.
     */
    constructor(source, chart, series) {
      super(source, chart, series);
      /**
       * Internal renderer for the full channel shape (3 lines + fill).
       * @protected
       */
      this._channelRenderer = new ParallelChannelRenderer();
      /**
       * Internal renderer for the single base line segment (used during creation).
       * @protected
       */
      this._segmentRenderer = new SegmentRenderer();
    }
    /**
     * The core update logic.
     *
     * It handles visibility culling using a 4-point bounding strategy and switches between
     * rendering a single line (creation step 1) and the full channel (creation step 2 / final).
     *
     * @param height - The height of the pane.
     * @param width - The width of the pane.
     * @protected
     * @override
     */
    _updateImpl(height, width) {
      this._invalidated = false;
      this._renderer.clear();
      const options = this._tool.options();
      if (!options.visible) {
        this._renderer.clear();
        return;
      }
      if (this._tool.isCulled()) {
        return;
      }
      const hasScreenPoints = this._updatePoints();
      if (!hasScreenPoints) {
        this._renderer.clear();
        return;
      }
      const currentPoints = this._tool.points();
      const compositeRenderer = this._renderer;
      compositeRenderer.clear();
      if (currentPoints.length === 2) {
        const [p0, p1] = this._points;
        this._segmentRenderer.setData({
          points: [p0, p1],
          // Pass the line options, but must ensure 'extend' is false for the segment render
          line: {
            ...options.channelLine,
            extend: { left: false, right: false },
            join: "miter" /* Miter */,
            cap: "butt" /* Butt */
          },
          // Cast is safe as we Omitted properties for the interface
          toolDefaultHoverCursor: options.defaultHoverCursor,
          toolDefaultDragCursor: options.defaultDragCursor
        });
        compositeRenderer.append(this._segmentRenderer);
      } else if (currentPoints.length >= 3) {
        const [point0, point1, point2] = this._points;
        const channelRendererData = {
          points: [point0, point1, point2],
          channelLine: options.channelLine,
          middleLine: options.middleLine,
          showMiddleLine: options.showMiddleLine,
          extend: options.extend,
          background: options.background,
          hitTestBackground: false,
          toolDefaultHoverCursor: options.defaultHoverCursor,
          toolDefaultDragCursor: options.defaultDragCursor
        };
        this._channelRenderer.setData(channelRendererData);
        compositeRenderer.append(this._channelRenderer);
      } else {
        return;
      }
      this._addAnchors(compositeRenderer);
    }
    /**
     * Creates and adds the 6 interactive anchor points.
     *
     * **Tutorial Note on Anchors:**
     * We render anchors for:
     * - **0-3:** The four corners (P3 is derived/virtual). These use `Move` cursors (rigid side movement).
     * - **4:** Bottom Edge Midpoint. Uses `VerticalResize` (adjusts channel height from bottom).
     * - **5:** Top Edge Midpoint. Uses `VerticalResize` (adjusts channel height from top).
     *
     * @param renderer - The composite renderer to append anchors to.
     * @protected
     * @override
     */
    _addAnchors(renderer) {
      if (this._points.length < 3) return;
      const [p0Screen, p1Screen, p2Screen] = this._points;
      const tool = this._tool;
      const getScreenPoint = (index) => {
        const logicalPoint = tool.getPoint(index);
        const screenPoint = logicalPoint ? tool.pointToScreenPoint(logicalPoint) : new Point(0, 0);
        return new AnchorPoint(screenPoint.x, screenPoint.y, index, false);
      };
      const p3Screen = getScreenPoint(3);
      const heightMidScreen = getScreenPoint(4);
      const baseMidScreen = getScreenPoint(5);
      const anchorPoints = [
        // 0: Top-Left (P0) - Rigid X/Y movement. Use 'Move' or 'Diagonal'
        new AnchorPoint(p0Screen.x, p0Screen.y, 0, false, "move" /* Move */),
        // 1: Top-Right (P1) - Rigid X/Y movement. Use 'Move' or 'Diagonal'
        new AnchorPoint(p1Screen.x, p1Screen.y, 1, false, "move" /* Move */),
        // 2: Bottom-Left (P2) - Rigid X/Y movement. Use 'Move' or 'Diagonal'
        new AnchorPoint(p2Screen.x, p2Screen.y, 2, false, "move" /* Move */),
        // 3: Bottom-Right (P3) - Rigid X/Y movement. Use 'Move' or 'Diagonal'
        new AnchorPoint(p3Screen.x, p3Screen.y, 3, false, "move" /* Move */),
        // 4: Bottom Middle (Height Midpoint) - ONLY adjusts vertical height (Y)
        new AnchorPoint(heightMidScreen.x, heightMidScreen.y, 4, true, "n-resize" /* VerticalResize */),
        // 5: Top Middle (Height Adjustment from Top) - ONLY adjusts vertical height (Y)
        new AnchorPoint(baseMidScreen.x, baseMidScreen.y, 5, true, "n-resize" /* VerticalResize */)
      ];
      const anchorData = {
        points: anchorPoints
      };
      const toolOptions = this._tool.options();
      renderer.append(this.createLineAnchor({
        ...anchorData,
        defaultAnchorHoverCursor: toolOptions.defaultAnchorHoverCursor,
        defaultAnchorDragCursor: toolOptions.defaultAnchorDragCursor
      }, 0));
    }
  };

  // upstream/parallel-channel/src/model/LineToolParallelChannel.ts
  var ParallelChannelOptionDefaults = {
    visible: true,
    editable: true,
    defaultHoverCursor: "pointer" /* Pointer */,
    defaultDragCursor: "grabbing" /* Grabbing */,
    defaultAnchorHoverCursor: "pointer" /* Pointer */,
    defaultAnchorDragCursor: "grabbing" /* Grabbing */,
    notEditableCursor: "not-allowed" /* NotAllowed */,
    showPriceAxisLabels: false,
    // Default to false for complex tools
    showTimeAxisLabels: false,
    priceAxisLabelAlwaysVisible: false,
    timeAxisLabelAlwaysVisible: false,
    channelLine: {
      width: 1,
      color: "#2962ff",
      style: h.Solid
    },
    middleLine: {
      width: 1,
      color: "#2962ff",
      style: h.Dashed
    },
    showMiddleLine: true,
    extend: { left: false, right: false },
    background: { color: "rgba(41, 98, 255, 0.2)" }
  };
  var LineToolParallelChannel = class extends BaseLineTool {
    /**
     * Initializes the Parallel Channel tool.
     *
     * **Tutorial Note on Construction:**
     * 1. **Base Defaults:** Uses `ParallelChannelOptionDefaults` (Blue theme).
     * 2. **User Options:** Merges user provided settings.
     * 3. **View:** Assigns `LineToolParallelChannelPaneView`, which handles the complex task of
     *    calculating the 4th corner (P3) and rendering the filled parallelogram.
     *
     * @param coreApi - The Core Plugin API.
     * @param chart - The Lightweight Charts Chart API.
     * @param series - The Series API this tool is attached to.
     * @param horzScaleBehavior - The horizontal scale behavior.
     * @param options - Configuration overrides.
     * @param points - Initial points.
     * @param priceAxisLabelStackingManager - The manager for label collision.
     */
    constructor(coreApi, chart, series, horzScaleBehavior, options = {}, points = [], priceAxisLabelStackingManager) {
      const finalOptions = deepCopy(ParallelChannelOptionDefaults);
      merge(finalOptions, options);
      super(
        coreApi,
        chart,
        series,
        horzScaleBehavior,
        finalOptions,
        points,
        "ParallelChannel",
        3,
        // 3-point tool
        priceAxisLabelStackingManager
      );
      /**
       * The unique identifier for this tool type ('ParallelChannel').
       *
       * @override
       */
      this.toolType = "ParallelChannel";
      /**
       * Defines the number of anchor points required to draw this tool.
       *
       * A Parallel Channel is defined by exactly **3 points** (Start, End, and Width/Offset).
       *
       * @override
       */
      this.pointsCount = 3;
      this._setPaneViews([new LineToolParallelChannelPaneView(this, this._chart, this._series)]);
      console.log(`ParallelChannel Tool created with ID: ${this.id()}`);
    }
    /**
     * Explicitly defines the highest valid index for an interactive anchor point.
     *
     * The Parallel Channel uses 6 anchors in total:
     * - **0, 1, 2:** The primary defining points.
     * - **3:** The derived 4th corner (P3).
     * - **4:** The bottom-edge midpoint (resizes height).
     * - **5:** The top-edge midpoint (translates the base line).
     *
     * @override
     * @returns `5`
     */
    maxAnchorIndex() {
      return 5;
    }
    /**
     * Enables geometric constraints (Shift key) during "Click-Click" creation.
     *
     * If `true`, holding Shift while placing the second point (P1) will lock the base line
     * to horizontal or vertical axes.
     *
     * @override
     * @returns `true`
     */
    supportsShiftClickClickConstraint() {
      return true;
    }
    /**
     * Enables geometric constraints (Shift key) during "Click-Drag" creation or editing.
     *
     * If `true`, holding Shift while dragging P1 will lock the base line's angle.
     *
     * @override
     * @returns `true`
     */
    supportsShiftClickDragConstraint() {
      return true;
    }
    /**
     * Calculates the logical position for any of the 6 anchors (real or virtual).
     *
     * **Tutorial Note on Virtual Anchors:**
     * - **0-2:** Returns the stored points P0, P1, P2.
     * - **3 (Derived Corner):** Calculates the 4th corner (Bottom-Right) to complete the parallelogram.
     *   Logic: P3.x = P1.x, P3.y = P2.y + (P1.y - P0.y).
     * - **4-5 (Midpoints):** Calculates the "Height" handles using pure geometric averages.
     *   - Index 4: Bottom Edge Midpoint (Center of P2-P3).
     *   - Index 5: Top Edge Midpoint (Center of P0-P1).
     *
     * By using arithmetic averages for both Time and Price, we ensure the anchors stay
     * perfectly centered on sloped lines. This avoids the "jumping" effect caused by 
     * trying to force handles onto discrete bars, matching the smooth behavior 
     * of the Rectangle tool.
     *
     * @param index - The anchor index (0-5).
     * @returns The calculated {@link LineToolPoint}, or `null` if points are missing.
     * @override
     */
    getPoint(index) {
      const currentPoints = this.points();
      if (index < 3) {
        return currentPoints[index] || null;
      }
      if (currentPoints.length < 3) {
        return null;
      }
      const [p0, p1, p2] = currentPoints;
      if (index === 3) {
        const channelHeight = p1.price - p0.price;
        return {
          timestamp: p1.timestamp,
          price: p2.price + channelHeight
        };
      }
      let midPointA;
      let midPointB;
      if (index === 4) {
        const p3 = this.getPoint(3);
        if (!p3) return null;
        midPointA = p2;
        midPointB = p3;
      } else if (index === 5) {
        midPointA = p0;
        midPointB = p1;
      } else {
        return null;
      }
      const idxA = interpolateLogicalIndexFromTime(this._chart, this.getSeries(), midPointA.timestamp);
      const idxB = interpolateLogicalIndexFromTime(this._chart, this.getSeries(), midPointB.timestamp);
      if (idxA === null || idxB === null) {
        return {
          timestamp: (midPointA.timestamp + midPointB.timestamp) / 2,
          price: (midPointA.price + midPointB.price) / 2
        };
      }
      const midIndex = (idxA + idxB) / 2;
      const stableTime = interpolateTimeFromLogicalIndex(this._chart, this.getSeries(), midIndex);
      return {
        timestamp: stableTime !== null ? Number(stableTime) : (midPointA.timestamp + midPointB.timestamp) / 2,
        price: (midPointA.price + midPointB.price) / 2
      };
    }
    /**
     * Helper to snap a raw price value to the nearest price scale tick.
     *
     * **Why is this needed?**
     * When dragging channel edges, small floating-point variations can cause the channel height to
     * drift slightly or visually "bobble". Snapping to the price scale ensures clean, deterministic
     * vertical movements.
     *
     * @param rawPrice - The raw floating-point price from the mouse.
     * @returns The price snapped to the series' price scale.
     * @private
     */
    _constrainNewPrice(rawPrice) {
      const series = this.getSeries();
      if (!series) return rawPrice;
      const rawCoord = series.priceToCoordinate(rawPrice);
      if (rawCoord === null) return rawPrice;
      const snappedCoord = Math.round(rawCoord);
      const snappedPrice = series.coordinateToPrice(snappedCoord);
      return snappedPrice !== null ? snappedPrice : rawPrice;
    }
    /**
     * Handles the complex resizing logic for all 6 anchors.
     *
     * **Interaction Logic:**
     * - **Corners (0, 2):** Moves the **Left Side**. Dragging P0 moves P2 in unison to maintain height.
     * - **Corners (1, 3):** Moves the **Right Side**. Dragging P1 moves P3 (and thus P1) in unison.
     * - **Bottom Edge (4):** Adjusts the channel height from the bottom. Moves the Parallel Line (P2-P3) vertically.
     * - **Top Edge (5):** Adjusts the channel height from the top. Moves the Base Line (P0-P1) vertically.
     *
     * This "Rigid Side" logic ensures the channel always remains a parallelogram with vertical sides parallel to the Y-axis.
     *
     * @param index - The index of the anchor being dragged.
     * @param newPoint - The new logical position.
     * @override
     */
    setPoint(index, newPoint) {
      const originalPoints = this._points;
      const P0 = originalPoints[0];
      const P1 = originalPoints[1];
      const P2 = originalPoints[2];
      const P3 = this.getPoint(3);
      if (P3 === null) return;
      let priceDelta;
      let newP0;
      let newP1;
      let newP2;
      const constrainedPrice = this._constrainNewPrice(newPoint.price);
      const constrainedPoint = { ...newPoint, price: constrainedPrice };
      switch (index) {
        // --- RIGID LEFT SIDE MOVEMENT (Anchors 0 and 2) ---
        case 0:
        // Top Left (P0) is dragged.
        case 2: {
          const channelHeightDelta = P2.price - P0.price;
          if (index === 0) {
            newP0 = constrainedPoint;
            newP2 = {
              timestamp: constrainedPoint.timestamp,
              price: constrainedPoint.price + channelHeightDelta
            };
          } else {
            newP2 = constrainedPoint;
            newP0 = {
              timestamp: constrainedPoint.timestamp,
              price: constrainedPoint.price - channelHeightDelta
            };
          }
          this._points[0] = newP0;
          this._points[2] = newP2;
          break;
        }
        // --- RIGID RIGHT SIDE MOVEMENT (Anchors 1 and 3) ---
        case 1:
        // Top Right (P1) is dragged.
        case 3: {
          const oldP1 = this._points[1];
          if (index === 1) {
            newP1 = constrainedPoint;
          } else {
            const dragDeltaPrice = constrainedPoint.price - P3.price;
            newP1 = {
              timestamp: constrainedPoint.timestamp,
              // New X is from mouse
              price: oldP1.price + dragDeltaPrice
              // New Y is P1's old Y + the delta
            };
          }
          this._points[1] = newP1;
          break;
        }
        // --- VERTICAL HEIGHT ADJUSTMENT FROM BOTTOM (Anchor 4 - Bottom Middle) ---
        case 4: {
          const originalAnchor4 = this.getPoint(4);
          if (!originalAnchor4) return;
          priceDelta = constrainedPoint.price - originalAnchor4.price;
          newP2 = {
            timestamp: P2.timestamp,
            price: P2.price + priceDelta
          };
          this._points[2] = newP2;
          break;
        }
        // --- VERTICAL HEIGHT ADJUSTMENT FROM TOP (Anchor 5 - Top Middle) ---
        case 5: {
          const originalAnchor5 = this.getPoint(5);
          if (!originalAnchor5) return;
          priceDelta = constrainedPoint.price - originalAnchor5.price;
          newP0 = {
            timestamp: P0.timestamp,
            price: P0.price + priceDelta
          };
          newP1 = {
            timestamp: P1.timestamp,
            price: P1.price + priceDelta
          };
          this._points[0] = newP0;
          this._points[1] = newP1;
          break;
        }
        // --- FALLBACK (For primary points 0, 1, 2 if dragged directly) ---
        default:
          super.setPoint(index, newPoint);
          break;
      }
      this._triggerChartUpdate();
    }
    /**
     * Overrides the ghost point logic to constrain the 3rd point (P2) during creation.
     *
     * **Tutorial Note:**
     * When placing the 3rd point (which defines the channel width/height), we force its
     * X-coordinate (Time) to match P0. This ensures that the user is defining the *vertical offset*
     * of the parallel line, creating a mathematically perfect parallel channel structure from the start.
     *
     * @param point - The raw mouse position.
     * @override
     */
    setLastPoint(point) {
      if (point === null) {
        super.setLastPoint(null);
        return;
      }
      if (this._points.length === 2) {
        const p0 = this._points[0];
        const p1 = this._points[1];
        const fixedTime = p0.timestamp;
        const newPrice = point.price;
        const constrainedPoint = {
          timestamp: fixedTime,
          price: newPrice
        };
        super.setLastPoint(constrainedPoint);
        return;
      }
      super.setLastPoint(point);
    }
    /**
     * Re-orders the internal points so P0 is always to the left of P1 in time.
     *
     * **Logic:**
     * If the user draws the base line right-to-left (P0 > P1), this method swaps them.
     * Crucially, it also recalculates P2 so that the *shape* of the channel remains consistent
     * after the swap (preventing the channel from flipping inside out).
     *
     * @override
     */
    normalize() {
      if (this._points.length < 3) {
        return;
      }
      let p0 = this._points[0];
      let p1 = this._points[1];
      if (p0.timestamp > p1.timestamp) {
        const P3_old_position = this.getPoint(3);
        if (P3_old_position === null) return;
        [this._points[0], this._points[1]] = [p1, p0];
        this._points[2] = P3_old_position;
      }
    }
    /**
     * Performs the hit test for the Parallel Channel.
     *
     * **Architecture Note:**
     * Delegates to the `LineToolParallelChannelPaneView`. The view uses a `ParallelChannelRenderer`
     * which performs ray-casting to check if the mouse is inside the parallelogram or hovering
     * over any of the three lines (Base, Middle, Parallel).
     *
     * @param x - X coordinate in pixels.
     * @param y - Y coordinate in pixels.
     * @returns A hit result, or `null`.
     * @override
     */
    _internalHitTest(x2, y2) {
      if (!this._paneViews || this._paneViews.length === 0 || !this._paneViews[0]) {
        return null;
      }
      const paneView = this._paneViews[0];
      const compositeRenderer = paneView.renderer();
      if (!compositeRenderer || !compositeRenderer.hitTest) {
        return null;
      }
      return compositeRenderer.hitTest(x2, y2);
    }
    /**
     * Implements granular Shift constraint logic.
     *
     * **Behavior:**
     * - **Creation (P1):** Locks P1's Y-coordinate to P0 (Forces a horizontal base line).
     * - **Editing (Corners):** Locks the drag to either Horizontal or Vertical relative to the
     *   *opposing* corner.
     * - **Editing (Edges):** No shift constraint is applied (or rather, the axis is already locked by `setPoint`).
     *
     * @param pointIndex - The anchor index.
     * @param rawScreenPoint - Mouse position.
     * @param phase - Creation or Editing.
     * @param originalLogicalPoint - Starting position.
     * @param allOriginalLogicalPoints - Snapshot of all points.
     * @returns The constrained result.
     * @override
     */
    getShiftConstrainedPoint(pointIndex, rawScreenPoint, phase, originalLogicalPoint, allOriginalLogicalPoints) {
      let constraintSourceLogical = null;
      if (phase === "creation" /* Creation */) {
        if (pointIndex === 1 && allOriginalLogicalPoints.length >= 1) {
          constraintSourceLogical = allOriginalLogicalPoints[0];
        }
      } else if (phase === "editing" /* Editing */) {
        if (pointIndex === 0) {
          constraintSourceLogical = this.getPoint(1);
        } else if (pointIndex === 1) {
          constraintSourceLogical = this.getPoint(0);
        } else if (pointIndex === 2) {
          constraintSourceLogical = this.getPoint(3);
        } else if (pointIndex === 3) {
          constraintSourceLogical = this.getPoint(2);
        } else {
          return { point: rawScreenPoint, snapAxis: "none" };
        }
      }
      if (!constraintSourceLogical) {
        return { point: rawScreenPoint, snapAxis: "none" };
      }
      const constraintSourceScreenPoint = this.pointToScreenPoint(constraintSourceLogical);
      const constrainedY = constraintSourceScreenPoint.y;
      const constrainedPoint = new Point(rawScreenPoint.x, constrainedY);
      return { point: constrainedPoint, snapAxis: "price" };
    }
    /**
     * Overrides the base `addPoint` to enforce the X-axis lock when committing the 3rd point.
     *
     * While `setLastPoint` handles the *visual* constraint during the ghost phase, this method ensures
     * the *permanent* point stored in the model also adheres to the rule: P2.time must equal P0.time.
     *
     * @param point - The raw point from the mouse release event.
     * @override
     */
    addPoint(point) {
      if (this._points.length < 2) {
        super.addPoint(point);
        return;
      }
      if (this._points.length === 2) {
        const P0 = this._points[0];
        const fixedTime = P0.timestamp;
        const finalPointP2 = {
          timestamp: fixedTime,
          price: point.price
        };
        super.addPoint(finalPointP2);
        return;
      }
      super.addPoint(point);
    }
    /**
     * Calculates the Parallel Channel's visibility based on its 2D area.
     * 
     * ### Tutorial Note on Parallel Channel Culling
     * A Parallel Channel defines a slanted 2D zone. To prevent the background 
     * fill from "popping" out when the user zooms into the middle of the 
     * channel (where the borders are off-screen), we use Area-Based culling.
     * 
     * 1. We retrieve the 3 primary points and the derived 4th corner (P3).
     * 2. We pass all 4 vertices to the core engine.
     * 3. We set 'isAreaBased' to true.
     * 
     * The engine calculates the total bounding box (AABB) of the parallelogram 
     * and performs a solid 2D intersection test. This is mathematically 
     * simpler and more robust than checking individual line segments.
     * 
     * @protected
     * @override
     */
    updateCullingState() {
      const points = this.points();
      const options = this.options();
      if (points.length < this.pointsCount || this.isCreating() || this.isEditing()) {
        this._setIsCulled(false);
        return;
      }
      const p3 = this.getPoint(3);
      if (!p3) {
        this._setIsCulled(false);
        return;
      }
      const channelCorners = [points[0], points[1], points[2], p3];
      const cullingState = getToolCullingState(
        channelCorners,
        this,
        options.extend,
        void 0,
        void 0,
        true
        // isAreaBased: true
      );
      this._setIsCulled(cullingState !== "visible" /* Visible */);
    }
  };

  // upstream/fib-retracement/src/views/LineToolFibRetracementPaneView.ts
  var LineToolFibRetracementPaneView = class extends LineToolPaneView {
    /**
     * Initializes the Fibonacci View and pre-allocates renderer sets for the 
     * levels configured in the tool options.
     *
     * @param source - The specific Fibonacci model instance.
     * @param chart - The Chart API.
     * @param series - The Series API.
     */
    constructor(source, chart, series) {
      super(source, chart, series);
      /**
       * An array of pooled renderer sets. Each entry contains the line, rectangle, 
       * and label renderers for a specific Fibonacci level.
       * @protected
       */
      this._levelRenderers = [];
      /**
       * Renderer for the primary trend line (P0 to P1) that defines the Fib range.
       * @protected
       */
      this._primaryLineRenderer = new SegmentRenderer(new HitTestResult(2 /* MovePoint */));
      const maxLevels = source.options().levels.length;
      for (let i = 0; i < maxLevels; i++) {
        this._levelRenderers.push({
          line: new SegmentRenderer(new HitTestResult(2 /* MovePoint */)),
          rectangle: new RectangleRenderer(),
          label: new TextRenderer()
        });
      }
    }
    /**
     * Calculates the price difference between the current level and a user-specified 
     * target coefficient.
     * 
     * **Tutorial Note:**
     * This feature allows traders to see exactly how many price units exist between 
     * two specific Fib levels (e.g., "Distance from 0.618 to 0.5").
     *
     * @param config - The configuration for the current level.
     * @param levelPrice - The calculated price of the current level.
     * @param levelsConfig - The full list of level configurations.
     * @param levelsData - The pre-calculated coordinates and prices for all levels.
     * @returns A formatted string like "(Diff: 10.50 from 0.5 line)" or an empty string.
     * @private
     */
    _calculateDistanceText(config, levelPrice, levelsConfig, levelsData) {
      if (!config.distanceFromCoeffEnabled) {
        return "";
      }
      const targetIndex = levelsConfig.findIndex((level) => level.coeff === config.distanceFromCoeff);
      if (targetIndex === -1) {
        return "";
      }
      const targetPrice = levelsData[targetIndex].price;
      const priceDifference = Math.abs(levelPrice - targetPrice);
      if (priceDifference === 0) {
        return "";
      }
      const priceFormatter = this._series.priceFormatter();
      const formattedPriceDifference = priceFormatter.format(priceDifference);
      return ` (Diff: ${formattedPriceDifference} from ${config.distanceFromCoeff} line)`;
    }
    /**
     * Helper to generate a translucent RGBA color string from a hex or rgb input.
     * 
     * **Why use this?**
     * To create the "faded" background effect between Fib levels, we must apply 
     * the user-defined `opacity` to the level's primary `color`. This method parses 
     * various CSS color formats and injects the correct alpha value.
     *
     * @param color - The base color string (Hex or RGB).
     * @param opacity - The alpha value (0 to 1).
     * @returns A valid `rgba(...)` CSS string.
     * @private
     */
    _getFadedColor(color, opacity) {
      let r2 = 0, g2 = 0, b2 = 0;
      if (color.startsWith("#")) {
        const hex = color.slice(1);
        if (hex.length === 3) {
          r2 = parseInt(hex[0] + hex[0], 16);
          g2 = parseInt(hex[1] + hex[1], 16);
          b2 = parseInt(hex[2] + hex[2], 16);
        } else if (hex.length >= 6) {
          r2 = parseInt(hex.substring(0, 2), 16);
          g2 = parseInt(hex.substring(2, 4), 16);
          b2 = parseInt(hex.substring(4, 6), 16);
        }
      } else if (color.startsWith("rgb")) {
        const matches = color.match(/(\d+(\.\d+)?)/g);
        if (matches && matches.length >= 3) {
          r2 = parseFloat(matches[0]);
          g2 = parseFloat(matches[1]);
          b2 = parseFloat(matches[2]);
        } else {
          return color;
        }
      } else {
        return `rgba(120, 123, 134, ${opacity})`;
      }
      return `rgba(${r2}, ${g2}, ${b2}, ${opacity})`;
    }
    /**
     * Orchestrates the multi-stage rendering pass for the Fibonacci Retracement.
     * 
     * This method performs the following steps:
     * 1. **Culling Check:** Queries the Model to see if the tool is off-screen.
     * 2. **Data Sync:** Retrieves sorted segment data from the Model.
     * 3. **Pixel Mapping:** Converts logical prices to screen Y-coordinates for all levels.
     * 4. **Render Loop:** Iterates through configured levels to set up lines, fills, and labels.
     *
     * @param height - The height of the pane in pixels.
     * @param width - The width of the pane in pixels.
     * @protected
     * @override
     */
    _updateImpl(height, width) {
      this._invalidated = false;
      this._renderer.clear();
      const model = this._tool;
      const options = model.options();
      const points = model.points();
      if (!options.visible || points.length < model.pointsCount) {
        return;
      }
      if (this._tool.isCulled()) {
        return;
      }
      const segmentData = model.getLineSegmentPoints().sort((a2, b2) => b2.coeff - a2.coeff);
      const hasScreenPoints = this._updatePoints();
      if (!hasScreenPoints) {
        return;
      }
      const [screenP0, screenP1] = this._points;
      const minScreenX = Math.min(screenP0.x, screenP1.x);
      const maxScreenX = Math.max(screenP0.x, screenP1.x);
      const allDerivedLevelCoordinates = segmentData.map((segment) => {
        const price = segment.price;
        const coordinate = this._series.priceToCoordinate(price);
        return { price, coordinate };
      });
      const paneDrawingWidth = this._tool.getChartDrawingWidth();
      const levelsConfig = options.levels.slice().sort((a2, b2) => b2.coeff - a2.coeff);
      const lineOptions = {
        ...deepCopy(options.line),
        extend: options.extend,
        join: "miter" /* Miter */,
        cap: "butt" /* Butt */
      };
      const commonCursorOptions = {
        toolDefaultHoverCursor: options.defaultHoverCursor,
        toolDefaultDragCursor: options.defaultDragCursor
      };
      for (let i = 0; i < levelsConfig.length; i++) {
        const config = levelsConfig[i];
        const levelData = allDerivedLevelCoordinates[i];
        const levelPrice = levelData.price;
        const levelCoord = levelData.coordinate;
        if (levelCoord === null || !isFinite(levelCoord)) continue;
        if (!this._levelRenderers[i]) {
          this._levelRenderers[i] = {
            line: new SegmentRenderer(new HitTestResult(2 /* MovePoint */)),
            rectangle: new RectangleRenderer(),
            label: new TextRenderer()
          };
        }
        const levelRendererSet = this._levelRenderers[i];
        const priceFormatter = this._series.priceFormatter();
        const distanceText = this._calculateDistanceText(config, levelPrice, levelsConfig, allDerivedLevelCoordinates);
        const labelText = `${config.coeff} (${priceFormatter.format(levelPrice)})${distanceText}`;
        const P_TextLeftAnchor = new AnchorPoint(0, levelCoord, i);
        const P_TextRightAnchor = new AnchorPoint(minScreenX, levelCoord, i);
        const finalTextOptions = {
          value: labelText,
          padding: 0,
          wordWrapWidth: 0,
          forceTextAlign: false,
          forceCalculateMaxLineWidth: false,
          alignment: "right" /* Right */,
          font: {
            family: "sans-serif",
            size: 12,
            bold: false,
            italic: false,
            color: config.color
          },
          box: {
            alignment: { horizontal: "right" /* Right */, vertical: "middle" /* Middle */ },
            padding: { x: 5, y: 3 }
          }
        };
        levelRendererSet.label.setData({
          points: [P_TextLeftAnchor, P_TextRightAnchor],
          text: finalTextOptions,
          hitTestBackground: true
        });
        const lineStart = new AnchorPoint(
          options.extend.left ? 0 : minScreenX,
          levelCoord,
          i
        );
        const lineEnd = new AnchorPoint(
          options.extend.right ? paneDrawingWidth : maxScreenX,
          levelCoord,
          i
        );
        levelRendererSet.line.setData({
          points: [lineStart, lineEnd],
          line: { ...lineOptions, color: config.color },
          ...commonCursorOptions
        });
        let hasRectangle = false;
        if (i > 0) {
          const prevConfig = levelsConfig[i - 1];
          const prevLevelCoord = allDerivedLevelCoordinates[i - 1].coordinate;
          const rectMinY = Math.min(levelCoord, prevLevelCoord);
          const rectMaxY = Math.max(levelCoord, prevLevelCoord);
          if (prevConfig.opacity > 0) {
            const fillColor = this._getFadedColor(prevConfig.color, prevConfig.opacity);
            const rectPoint1 = new AnchorPoint(minScreenX, rectMinY, 0);
            const rectPoint2 = new AnchorPoint(maxScreenX, rectMaxY, 1);
            levelRendererSet.rectangle.setData({
              points: [rectPoint1, rectPoint2],
              background: { color: fillColor },
              border: { width: 0, style: h.Solid, radius: 0 },
              extend: options.extend,
              hitTestBackground: false
            });
            hasRectangle = true;
          }
        }
        if (hasRectangle) {
          this._renderer.append(levelRendererSet.rectangle);
        }
        this._renderer.append(levelRendererSet.line);
        this._renderer.append(levelRendererSet.label);
      }
      this._addAnchors(this._renderer);
    }
    /**
     * Adds the two primary interactive anchor points (P0 and P1).
     *
     * @param renderer - The composite renderer to append anchors to.
     * @protected
     * @override
     */
    _addAnchors(renderer) {
      this._points.forEach((point, index) => {
        const anchor = this.createLineAnchor({
          points: [point]
        }, index);
        renderer.append(anchor);
      });
    }
  };

  // upstream/fib-retracement/src/model/LineToolFibRetracement.ts
  var FibRetracementOptionDefaults = {
    visible: true,
    editable: true,
    showPriceAxisLabels: true,
    showTimeAxisLabels: true,
    priceAxisLabelAlwaysVisible: false,
    timeAxisLabelAlwaysVisible: false,
    line: {
      width: 1,
      style: h.Solid
    },
    // Global Extension - sets extension for all lines
    extend: { left: false, right: false },
    levels: [
      { color: "#787b86", coeff: 0, opacity: 0, distanceFromCoeffEnabled: false, distanceFromCoeff: 0 },
      { color: "#f23645", coeff: 0.236, opacity: 0, distanceFromCoeffEnabled: false, distanceFromCoeff: 0 },
      { color: "#81c784", coeff: 0.382, opacity: 0, distanceFromCoeffEnabled: false, distanceFromCoeff: 0 },
      { color: "#4caf50", coeff: 0.5, opacity: 0, distanceFromCoeffEnabled: false, distanceFromCoeff: 0 },
      { color: "#089981", coeff: 0.618, opacity: 0, distanceFromCoeffEnabled: false, distanceFromCoeff: 0 },
      { color: "#64b5f6", coeff: 0.786, opacity: 0, distanceFromCoeffEnabled: false, distanceFromCoeff: 0 },
      { color: "#787b86", coeff: 1, opacity: 0, distanceFromCoeffEnabled: false, distanceFromCoeff: 0 },
      { color: "#2962ff", coeff: 1.618, opacity: 0, distanceFromCoeffEnabled: false, distanceFromCoeff: 0 },
      { color: "#f23645", coeff: 2.618, opacity: 0, distanceFromCoeffEnabled: false, distanceFromCoeff: 0 },
      { color: "#9c27b0", coeff: 3.618, opacity: 0, distanceFromCoeffEnabled: false, distanceFromCoeff: 0 },
      { color: "#e91e63", coeff: 4.236, opacity: 0, distanceFromCoeffEnabled: false, distanceFromCoeff: 0 }
    ],
    tradeStrategy: {
      enabled: false,
      longOrShort: "",
      fibBracketOrders: [
        {
          uniqueId: null,
          conditionLevelCoeff: null,
          conditionLevelPrice: 0,
          entryLevelCoeff: null,
          entryLevelPrice: 0,
          stopMethod: "fib",
          stopLevelCoeff: null,
          stopPriceInput: null,
          stopPointsInput: null,
          finalStopPrice: 0,
          ptMethod: "fib",
          ptLevelCoeff: null,
          ptPriceInput: null,
          ptPointsInput: null,
          finalPtPrice: 0,
          isMoveStopToEnabled: false,
          moveStopToMethod: "fib",
          moveStopToLevelCoeff: null,
          moveStopToPriceInput: null,
          moveStopToPointsInput: null,
          finalMoveStopToPrice: 0,
          triggerBracketUniqueId: null
        }
      ]
    }
  };
  var LineToolFibRetracement = class extends BaseLineTool {
    /**
     * Initializes the Fibonacci Retracement tool.
     *
     * **Tutorial Note on Construction:**
     * 1. **Deep Copy:** It performs a `deepCopy` of the `FibRetracementOptionDefaults` to ensure
     *    this tool instance has its own unique levels array that won't affect other instances.
     * 2. **Merge:** It merges the user's `options` to allow custom level colors or visibility.
     * 3. **View:** It assigns the `LineToolFibRetracementPaneView`, which handles the heavy lifting
     *    of iterating through levels and drawing lines and fills.
     *
     * @param coreApi - The Core Plugin API.
     * @param chart - The Lightweight Charts Chart API.
     * @param series - The Series API this tool is attached to.
     * @param horzScaleBehavior - The horizontal scale behavior.
     * @param options - Configuration overrides.
     * @param points - Initial points.
     * @param priceAxisLabelStackingManager - The manager for label collision.
     */
    constructor(coreApi, chart, series, horzScaleBehavior, options = {}, points = [], priceAxisLabelStackingManager) {
      const finalOptions = deepCopy(FibRetracementOptionDefaults);
      merge(finalOptions, options);
      super(
        coreApi,
        chart,
        series,
        horzScaleBehavior,
        finalOptions,
        points,
        "FibRetracement",
        2,
        priceAxisLabelStackingManager
      );
      /**
       * The unique identifier for this tool type ('FibRetracement').
       *
       * @override
       */
      this.toolType = "FibRetracement";
      /**
       * Defines the number of anchor points required to draw this tool.
       *
       * A Fib Retracement requires exactly **2 points** to define the range.
       *
       * @override
       */
      this.pointsCount = 2;
      this._setPaneViews([new LineToolFibRetracementPaneView(this, this._chart, this._series)]);
    }
    /**
     * Explicitly defines the highest valid index for an interactive anchor point.
     *
     * Since the tool is defined by 2 points, the valid handles are at index 0 and 1.
     *
     * @override
     * @returns `1`
     */
    maxAnchorIndex() {
      return 1;
    }
    /**
     * Confirms that this tool can be created via discrete mouse clicks.
     *
     * @override
     * @returns `true`
     */
    supportsClickClickCreation() {
      return true;
    }
    /**
     * Confirms that this tool can be created via a click-and-drag gesture.
     *
     * @override
     * @returns `true`
     */
    supportsClickDragCreation() {
      return true;
    }
    /**
     * Enables geometric constraints (Shift key) during click-based creation.
     *
     * @override
     * @returns `true`
     */
    supportsShiftClickClickConstraint() {
      return true;
    }
    /**
     * Enables geometric constraints (Shift key) during drag-based creation or editing.
     *
     * @override
     * @returns `true`
     */
    supportsShiftClickDragConstraint() {
      return true;
    }
    /**
     * Calculates the exact logical coordinates (Time and Price) for every configured Fibonacci level.
     *
     * **Tutorial Note on the Math:**
     * 1. It calculates the vertical range (Price Difference) between the two defining points (P0 and P1).
     * 2. For each coefficient (e.g., 0.618), it calculates the resulting price: `Price = P1 - (Range * Coefficient)`.
     * 3. It generates two logical points per level, spanning horizontally between the min/max time of the anchors.
     *
     * This method serves as the "Calculated Data Source" for both the rendering logic and the culling engine.
     *
     * @returns An array of level data, including the start/end logical points, the raw price, and the coefficient.
     */
    getLineSegmentPoints() {
      const points = this.points();
      if (points.length < 2) return [];
      const [p0, p1] = points;
      const options = this.options();
      const priceDiff = p1.price - p0.price;
      const tMin = Math.min(p0.timestamp, p1.timestamp);
      const tMax = Math.max(p0.timestamp, p1.timestamp);
      const segmentPoints = [];
      for (const level of options.levels) {
        const rawPrice = p1.price - priceDiff * level.coeff;
        const price = rawPrice;
        const startPoint = { timestamp: tMin, price };
        const endPoint = { timestamp: tMax, price };
        segmentPoints.push({
          start: startPoint,
          end: endPoint,
          price,
          coeff: level.coeff
        });
      }
      return segmentPoints;
    }
    /**
     * Flattens all calculated Fibonacci levels into a single array of logical points for the culling engine.
     *
     * **Why is this needed?**
     * The culling engine requires a flat list of points to perform its geometric intersection tests. 
     * Since a Fib Retracement isn't just one line but a collection of many, this helper ensures 
     * every level is accounted for when determining if the tool should be rendered.
     *
     * @returns A flat array of `LineToolPoint` objects representing every level.
     */
    getAllLogicalPointsForCulling() {
      const segments = this.getLineSegmentPoints();
      const allLogicalPoints = [];
      for (const segment of segments) {
        allLogicalPoints.push(segment.start);
        allLogicalPoints.push(segment.end);
      }
      return allLogicalPoints;
    }
    /**
     * Intentionally empty override to prevent automatic point sorting.
     *
     * **Tutorial Note:**
     * In many tools, sorting points by time (Left-to-Right) is helpful. However, in a Fibonacci 
     * Retracement, the **direction** of the draw (High-to-Low vs. Low-to-High) defines whether 
     * the tool measures a "Retracement" or an "Extension". 
     * 
     * By disabling normalization, we preserve the user's intended directionality.
     *
     * @override
     */
    normalize() {
    }
    /**
     * Implements a horizontal lock (Price Lock) constraint when the Shift key is held during editing.
     *
     * **Logic Details:**
     * When dragging an anchor point while holding Shift, the tool locks the movement to the 
     * anchor's **original Price level**. This allows the user to slide the Fibonacci tool 
     * left or right across the timeline to align with different bars without accidentally 
     * shifting the vertical price range.
     *
     * @param pointIndex - The index of the anchor being dragged.
     * @param rawScreenPoint - The current mouse position.
     * @param phase - The interaction phase (Creation or Editing).
     * @param originalLogicalPoint - The snapshot of the point's logical state before the drag began.
     * @param allOriginalLogicalPoints - The full state of all points before the drag began.
     * @returns The constrained result locking the Y-axis to the original price.
     * @override
     */
    getShiftConstrainedPoint(pointIndex, rawScreenPoint, phase, originalLogicalPoint, allOriginalLogicalPoints) {
      let referenceLogicalPoint = null;
      if (phase === "creation" /* Creation */) {
      } else {
        referenceLogicalPoint = originalLogicalPoint;
      }
      if (!referenceLogicalPoint) {
        return { point: rawScreenPoint, snapAxis: "none" };
      }
      const referenceScreenPoint = this.pointToScreenPoint(referenceLogicalPoint);
      if (!referenceScreenPoint) {
        return { point: rawScreenPoint, snapAxis: "none" };
      }
      return {
        point: new Point(rawScreenPoint.x, referenceScreenPoint.y),
        snapAxis: "price"
      };
    }
    /**
     * Performs a hit test for the Fibonacci tool by delegating to its associated Pane View.
     *
     * **Architecture Note:**
     * Because this tool renders many independent segments (lines) and areas (fills), 
     * the logic for "What did the user click?" is most accurately handled by the View's 
     * `CompositeRenderer`. 
     * 
     * Calling `renderer()` on the view ensures the visual state is up-to-date before the 
     * hit-test is performed.
     *
     * @param x - X coordinate in pixels.
     * @param y - Y coordinate in pixels.
     * @returns A hit result if the mouse is over any line, fill, or handle, otherwise `null`.
     * @override
     */
    _internalHitTest(x2, y2) {
      if (!this._paneViews || this._paneViews.length === 0 || !this._paneViews[0]) {
        return null;
      }
      const paneView = this._paneViews[0];
      paneView.renderer();
      const compositeRenderer = paneView.renderer();
      if (!compositeRenderer || !compositeRenderer.hitTest) {
        return null;
      }
      return compositeRenderer.hitTest(x2, y2);
    }
    /**
     * Calculates the Fibonacci tool's visibility using an Area-Based Zone strategy.
     * 
     * ### Tutorial Note on Fibonacci Area Culling
     * Fibonacci tools represent a "Zone of Interest" on the chart. To prevent 
     * background fills from "popping" out when the user zooms in between levels, 
     * we treat the entire tool as a solid 2D area.
     * 
     * 1. We identify the Price extremes (the highest and lowest level prices).
     * 2. We identify the Time extremes (earliest and latest anchor point).
     * 3. We pass this bounding area to the core with the 'isAreaBased' flag.
     * 
     * This instructs the culling engine to perform a 2D intersection check. 
     * It also automatically handles infinite extensions by expanding this 
     * zone to the horizon, ensuring visibility even when the anchors 
     * are far off-screen.
     * 
     * @protected
     * @override
     */
    updateCullingState() {
      const options = this.options();
      const points = this.points();
      if (points.length < this.pointsCount || this.isCreating() || this.isEditing()) {
        this._setIsCulled(false);
        return;
      }
      const segmentData = this.getLineSegmentPoints();
      if (segmentData.length === 0) {
        this._setIsCulled(false);
        return;
      }
      let minP = Infinity;
      let maxP = -Infinity;
      for (const segment of segmentData) {
        minP = Math.min(minP, segment.price);
        maxP = Math.max(maxP, segment.price);
      }
      const minT = Math.min(points[0].timestamp, points[1].timestamp);
      const maxT = Math.max(points[0].timestamp, points[1].timestamp);
      const zonePoints = [
        { timestamp: minT, price: minP },
        { timestamp: maxT, price: maxP }
      ];
      const cullingState = getToolCullingState(
        zonePoints,
        this,
        options.extend,
        void 0,
        void 0,
        true
        // isAreaBased: true
      );
      this._setIsCulled(cullingState !== "visible" /* Visible */);
    }
  };

  // upstream/price-range/src/views/LineToolPriceRangePaneView.ts
  var LineToolPriceRangePaneView = class extends LineToolPaneView {
    /**
     * Initializes the Price Range View.
     *
     * @param source - The specific Price Range model instance.
     * @param chart - The Chart API.
     * @param series - The Series API.
     */
    constructor(source, chart, series) {
      super(source, chart, series);
      // Two segment renderers for the two center lines
      /**
       * Internal renderer for the horizontal center line (crosshair).
       * @protected
       */
      this._horizontalLineRenderer = new SegmentRenderer();
      /**
       * Internal renderer for the vertical center line (crosshair).
       * @protected
       */
      this._verticalLineRenderer = new SegmentRenderer();
      // A second text renderer for the dynamic price difference label (the forced text)
      /**
       * Internal renderer specifically for the dynamic price difference label (e.g., "+50.00").
       * @protected
       */
      this._priceDifferenceLabelRenderer = new TextRenderer();
    }
    /**
     * The core update logic.
     *
     * It calculates the screen coordinates for the corners, performs a sub-segment culling check
     * (checking edges vs viewport), and then systematically configures and appends the
     * Rectangle, Line, and Text renderers to the composite.
     *
     * @param height - The height of the pane.
     * @param width - The width of the pane.
     * @protected
     * @override
     */
    _updateImpl(height, width) {
      this._invalidated = false;
      this._renderer.clear();
      const tool = this._tool;
      const options = tool.options();
      if (!options.visible) {
        return;
      }
      if (this._tool.isCulled()) {
        return;
      }
      const hasScreenPoints = this._updatePoints();
      if (!hasScreenPoints || this._points.length < tool.pointsCount) {
        return;
      }
      const compositeRenderer = this._renderer;
      const P0 = this._points[0];
      const P1 = this._points[1];
      const minX = Math.min(P0.x, P1.x);
      const maxX = Math.max(P0.x, P1.x);
      const minY = Math.min(P0.y, P1.y);
      const maxY = Math.max(P0.y, P1.y);
      const topLeftScreen = new AnchorPoint(minX, minY, 0);
      const bottomRightScreen = new AnchorPoint(maxX, maxY, 1);
      const rectBodyPoints = [topLeftScreen, bottomRightScreen];
      this._rectangleRenderer.setData({
        ...deepCopy(options.priceRange.rectangle),
        points: rectBodyPoints,
        hitTestBackground: false,
        toolDefaultHoverCursor: options.defaultHoverCursor,
        toolDefaultDragCursor: options.defaultDragCursor
      });
      compositeRenderer.append(this._rectangleRenderer);
      if (options.priceRange.showCenterHorizontalLine) {
        const midY = (minY + maxY) / 2;
        const horizontalLinePoints = [
          new AnchorPoint(minX, midY, 0),
          new AnchorPoint(maxX, midY, 1)
        ];
        this._horizontalLineRenderer.setData({
          points: horizontalLinePoints,
          line: {
            ...options.priceRange.horizontalLine,
            // Ensure horizontal line is drawn full width or extended
            extend: options.priceRange.rectangle.extend,
            join: "miter",
            cap: "butt"
          }
        });
        compositeRenderer.append(this._horizontalLineRenderer);
      }
      if (options.priceRange.showCenterVerticalLine) {
        const midX = (minX + maxX) / 2;
        const verticalLinePoints = [
          new AnchorPoint(midX, minY, 0),
          new AnchorPoint(midX, maxY, 1)
        ];
        this._verticalLineRenderer.setData({
          points: verticalLinePoints,
          line: {
            ...options.priceRange.verticalLine,
            extend: { left: false, right: false },
            // Vertical line does not extend horizontally
            join: "miter",
            cap: "butt"
          }
        });
        compositeRenderer.append(this._verticalLineRenderer);
      }
      if (options.text.value) {
        const alignment = options.text.box.alignment;
        let pivotX;
        let pivotY;
        switch (alignment.vertical) {
          case "top" /* Top */:
            pivotY = minY;
            break;
          case "bottom" /* Bottom */:
            pivotY = maxY;
            break;
          case "middle" /* Middle */:
          default:
            pivotY = (minY + maxY) / 2;
            break;
        }
        switch (alignment.horizontal) {
          case "left" /* Left */:
            pivotX = minX;
            break;
          case "right" /* Right */:
            pivotX = maxX;
            break;
          case "center" /* Center */:
          default:
            pivotX = (minX + maxX) / 2;
            break;
        }
        const pivot = new AnchorPoint(pivotX, pivotY, 0);
        const textRendererData = {
          points: [topLeftScreen, bottomRightScreen],
          text: deepCopy(options.text),
          hitTestBackground: true
        };
        this._labelRenderer.setData(textRendererData);
        compositeRenderer.append(this._labelRenderer);
      }
      const activePoints = tool.points();
      if (activePoints.length >= 2) {
        this._addPriceDifferenceLabel(compositeRenderer, tool, P0, P1, topLeftScreen, bottomRightScreen);
      }
      this._addAnchors(compositeRenderer);
    }
    /**
     * Calculates and draws the dynamic price difference label.
     *
     * **Logic:**
     * 1. **Direction:** Determines if price went Up or Down to set color/position (Top vs Bottom).
     * 2. **Formatting:** Uses the Series formatter to get the exact string representation of prices.
     * 3. **Positioning:** Calculates the geometric center of the specific edge (Top or Bottom) to anchor the text.
     *
     * @param renderer - The composite renderer to append to.
     * @param tool - The tool model.
     * @param P0 - Screen point start.
     * @param P1 - Screen point end.
     * @param topLeftScreen - Normalized Top-Left.
     * @param bottomRightScreen - Normalized Bottom-Right.
     */
    _addPriceDifferenceLabel(renderer, tool, P0, P1, topLeftScreen, bottomRightScreen) {
      const options = tool.options();
      const series = this._tool.getSeries();
      const priceRangeOptions = options.priceRange;
      const allActivePoints = tool.points();
      if (allActivePoints.length < 2) return;
      const price0Raw = allActivePoints[0];
      const price1Raw = allActivePoints[1];
      const isUpward = price1Raw.price >= price0Raw.price;
      const showLabel = isUpward ? priceRangeOptions.showTopPrice : priceRangeOptions.showBottomPrice;
      if (!showLabel) {
        return;
      }
      const priceFormatter = series.priceFormatter();
      const P0_price_value = parseFloat(priceFormatter.format(price0Raw.price));
      const P1_price_value = parseFloat(priceFormatter.format(price1Raw.price));
      const priceDifferenceMagnitude = Math.abs(P1_price_value - P0_price_value);
      const sign = isUpward ? "+" : "-";
      const priceMagnitudeText = priceFormatter.format(priceDifferenceMagnitude);
      const priceText = `${sign}${priceMagnitudeText}`;
      const minX = Math.min(P0.x, P1.x);
      const maxX = Math.max(P0.x, P1.x);
      const minY = Math.min(P0.y, P1.y);
      const maxY = Math.max(P0.y, P1.y);
      const geometricCenterX = (minX + maxX) / 2;
      const geometricCenterY = isUpward ? minY : maxY;
      const centerEdgePivot = new AnchorPoint(geometricCenterX, geometricCenterY, 0);
      const finalLabelOptions = deepCopy(options.text);
      finalLabelOptions.value = priceText;
      const placementVerticalAlignment = isUpward ? "top" /* Top */ : "bottom" /* Bottom */;
      finalLabelOptions.box.alignment.horizontal = "center" /* Center */;
      finalLabelOptions.box.alignment.vertical = placementVerticalAlignment;
      finalLabelOptions.alignment = "center" /* Center */;
      finalLabelOptions.font.size = 28;
      finalLabelOptions.font.bold = true;
      finalLabelOptions.box.offset = { x: 0, y: isUpward ? -10 : 10 };
      const textRendererData = {
        points: [centerEdgePivot],
        text: finalLabelOptions,
        hitTestBackground: true
      };
      this._priceDifferenceLabelRenderer.setData(textRendererData);
      renderer.append(this._priceDifferenceLabelRenderer);
    }
    /**
     * Creates and adds the 8 interactive anchor points.
     *
     * **Tutorial Note on Anchor Generation:**
     * Unlike simple tools, we don't just loop through points. We manually manufacture 8 specific anchors:
     * - **0-3 (Corners):** Combinations of Min/Max X and Y.
     * - **4-7 (Edges):** Averages of X or Y to find midpoints.
     *
     * We assign specific cursors (e.g., `VerticalResize` for top/bottom edges) to give the user
     * visual feedback on how that specific handle will behave.
     *
     * @param renderer - The composite renderer to append anchors to.
     * @protected
     * @override
     */
    _addAnchors(renderer) {
      if (this._points.length < 2) return;
      const P0 = this._points[0];
      const P1 = this._points[1];
      const anchor0 = new AnchorPoint(P0.x, P0.y, 0, false, this._getAnchorCursor(0));
      const anchor1 = new AnchorPoint(P1.x, P1.y, 1, false, this._getAnchorCursor(1));
      const anchor2 = new AnchorPoint(P0.x, P1.y, 2, false, this._getAnchorCursor(2));
      const anchor3 = new AnchorPoint(P1.x, P0.y, 3, false, this._getAnchorCursor(3));
      const midX = (P0.x + P1.x) / 2;
      const midY = (P0.y + P1.y) / 2;
      const anchor4 = new AnchorPoint(P0.x, midY, 4, true, "e-resize" /* HorizontalResize */);
      const anchor5 = new AnchorPoint(P1.x, midY, 5, true, "e-resize" /* HorizontalResize */);
      const anchor6 = new AnchorPoint(midX, P0.y, 6, true, "n-resize" /* VerticalResize */);
      const anchor7 = new AnchorPoint(midX, P1.y, 7, true, "n-resize" /* VerticalResize */);
      const anchorData = {
        // The order here doesn't matter for logic, only drawing order
        points: [
          anchor0,
          anchor1,
          anchor2,
          anchor3,
          anchor4,
          anchor5,
          anchor6,
          anchor7
        ]
      };
      const toolOptions = this._tool.options();
      renderer.append(this.createLineAnchor({
        ...anchorData,
        defaultAnchorHoverCursor: toolOptions.defaultAnchorHoverCursor,
        defaultAnchorDragCursor: toolOptions.defaultAnchorDragCursor
      }, 0));
    }
    /**
     * Determines the specific CSS cursor for an anchor based on its position and the box orientation.
     *
     * **Complexity:**
     * If the user inverts the box (drags P1 above/left of P0), the "Top Left" visual corner might
     * actually be the P1 logical point. This method checks the `isRight` / `isDown` geometry to
     * ensure that the resizing cursors (NW-SE vs NE-SW) always match the visual diagonal.
     *
     * @param index - The anchor index.
     * @returns The appropriate {@link PaneCursorType}.
     * @private
     */
    _getAnchorCursor(index) {
      const P0 = this._points[0];
      const P1 = this._points[1];
      const isRight = P1.x >= P0.x;
      const isDown = P1.y >= P0.y;
      const nwSe = "nwse-resize" /* DiagonalNwSeResize */;
      const neSw = "nesw-resize" /* DiagonalNeSwResize */;
      switch (index) {
        case 0:
          return isRight === isDown ? nwSe : neSw;
        case 1:
          return isRight === isDown ? nwSe : neSw;
        case 2:
          return isRight === isDown ? neSw : nwSe;
        case 3:
          return isRight === isDown ? neSw : nwSe;
        case 4:
          return "e-resize" /* HorizontalResize */;
        case 5:
          return "e-resize" /* HorizontalResize */;
        case 6:
          return "n-resize" /* VerticalResize */;
        case 7:
          return "n-resize" /* VerticalResize */;
        default:
          return "move" /* Move */;
      }
    }
  };

  // upstream/price-range/src/model/LineToolPriceRange.ts
  var PriceRangeOptionDefaults = {
    visible: true,
    editable: true,
    defaultHoverCursor: "pointer" /* Pointer */,
    defaultDragCursor: "grabbing" /* Grabbing */,
    defaultAnchorHoverCursor: "pointer" /* Pointer */,
    defaultAnchorDragCursor: "grabbing" /* Grabbing */,
    notEditableCursor: "not-allowed" /* NotAllowed */,
    showPriceAxisLabels: true,
    showTimeAxisLabels: true,
    priceAxisLabelAlwaysVisible: false,
    timeAxisLabelAlwaysVisible: false,
    // --- 1. Top-level 'text' property (common to Rectangle/TrendLine pattern) ---
    text: {
      value: "",
      // Default value
      padding: 0,
      wordWrapWidth: 0,
      forceTextAlign: false,
      forceCalculateMaxLineWidth: false,
      alignment: "center" /* Center */,
      font: {
        color: "rgba(255, 255, 255, 1)",
        size: 12,
        bold: false,
        italic: false,
        family: "sans-serif"
      },
      box: {
        alignment: { vertical: "middle" /* Middle */, horizontal: "center" /* Center */ },
        angle: 0,
        scale: 1,
        padding: { x: 0, y: 0 },
        maxHeight: 0,
        // Placeholder
        shadow: { blur: 0, color: "rgba(0,0,0,0)", offset: { x: 0, y: 0 } },
        border: { color: "rgba(0,0,0,0)", width: 0, radius: 0, highlight: false, style: h.Solid },
        background: { color: "rgba(0,0,0,0)", inflation: { x: 0, y: 0 } }
      }
    },
    // Casting is fine here
    // --- 2. Required NESTING: Top-level 'priceRange' property holding the structural options ---
    priceRange: {
      // <--- THIS IS THE MISSING PROPERTY
      rectangle: {
        extend: { left: false, right: false },
        background: { color: "rgba(156,39,176,0.2)" },
        border: { width: 1, style: h.Solid, color: "#9c27b0", radius: 0 }
      },
      verticalLine: {
        width: 1,
        color: "#9c27b0",
        style: h.Solid,
        join: "miter",
        cap: "butt",
        end: { left: 0 /* Normal */, right: 0 /* Normal */ },
        extend: { left: false, right: false }
      },
      // Casting is necessary
      horizontalLine: {
        width: 1,
        color: "#9c27b0",
        style: h.Dashed,
        join: "miter",
        cap: "butt",
        end: { left: 0 /* Normal */, right: 0 /* Normal */ },
        extend: { left: false, right: false }
      },
      showCenterHorizontalLine: true,
      showCenterVerticalLine: true,
      showTopPrice: true,
      showBottomPrice: true
    }
  };
  var LineToolPriceRange = class extends BaseLineTool {
    /**
     * Initializes the Price Range tool.
     *
     * **Tutorial Note on Construction:**
     * 1. **Base Defaults:** Uses `PriceRangeOptionDefaults` which includes the nested `priceRange` config.
     * 2. **User Options:** Merges user provided settings.
     * 3. **View:** Assigns `LineToolPriceRangePaneView`, which handles the rendering of the multi-part visual
     *    (rectangle, crosshairs, dynamic labels).
     *
     * @param coreApi - The Core Plugin API.
     * @param chart - The Lightweight Charts Chart API.
     * @param series - The Series API this tool is attached to.
     * @param horzScaleBehavior - The horizontal scale behavior.
     * @param options - Configuration overrides.
     * @param points - Initial points.
     * @param priceAxisLabelStackingManager - The manager for label collision.
     */
    constructor(coreApi, chart, series, horzScaleBehavior, options = {}, points = [], priceAxisLabelStackingManager) {
      const finalOptions = deepCopy(PriceRangeOptionDefaults);
      merge(finalOptions, options);
      super(
        coreApi,
        chart,
        series,
        horzScaleBehavior,
        finalOptions,
        points,
        "PriceRange",
        2,
        priceAxisLabelStackingManager
      );
      /**
       * The unique identifier for this tool type ('PriceRange').
       *
       * @override
       */
      this.toolType = "PriceRange";
      /**
       * Defines the number of anchor points required to draw this tool.
       *
       * A Price Range is defined by exactly **2 points** (Start Corner and End Corner).
       *
       * @override
       */
      this.pointsCount = 2;
      this._setPaneViews([new LineToolPriceRangePaneView(this, this._chart, this._series)]);
    }
    /**
     * Explicitly defines the highest valid index for an interactive anchor point.
     *
     * The Price Range tool supports 8 distinct handles:
     * - **0-1:** The actual corners (P0, P1).
     * - **2-3:** The virtual corners (Top-Right / Bottom-Left).
     * - **4-7:** The edge midpoints (Top, Bottom, Left, Right).
     *
     * Returning `7` ensures the Interaction Manager tracks drag events for all of them.
     *
     * @override
     * @returns `7`
     */
    maxAnchorIndex() {
      return 7;
    }
    /**
     * Confirms that this tool can be created via the "Click-Click" method.
     *
     * @override
     * @returns `true`
     */
    supportsClickClickCreation() {
      return true;
    }
    /**
     * Confirms that this tool can be created via the "Click-Drag" method.
     *
     * @override
     * @returns `true`
     */
    supportsClickDragCreation() {
      return true;
    }
    /**
     * Enables geometric constraints (Shift key) during "Click-Click" creation.
     *
     * @override
     * @returns `true`
     */
    supportsShiftClickClickConstraint() {
      return true;
    }
    /**
     * Enables geometric constraints (Shift key) during "Click-Drag" creation.
     *
     * @override
     * @returns `true`
     */
    supportsShiftClickDragConstraint() {
      return true;
    }
    /**
     * Handles complex resize logic for the 8 specific anchor points.
     *
     * **Tutorial Note on Virtual Anchors:**
     * When a user drags a virtual anchor (like the "Top Edge"), we don't just move a point.
     * We act as if the user is resizing the bounding box in a specific direction.
     *
     * - **Indices 0-1:** Standard update of P0/P1.
     * - **Indices 2-3 (Virtual Corners):** We update a mix of P0 and P1 coordinates (e.g., drag TR updates P0.y and P1.x).
     * - **Indices 4-7 (Edges):** We constrain the update to a single axis (e.g., drag Top Edge only updates P0.y).
     *
     * @param index - The index of the anchor being dragged (0-7).
     * @param point - The new logical position.
     * @override
     */
    setPoint(index, point) {
      if (index < 2) {
        super.setPoint(index, point);
        return;
      }
      const P0 = this._points[0];
      const P1 = this._points[1];
      switch (index) {
        // --- Corner Anchors (Invert freely) ---
        case 2:
          P0.timestamp = point.timestamp;
          P1.price = point.price;
          break;
        case 3:
          P0.price = point.price;
          P1.timestamp = point.timestamp;
          break;
        // --- Side Anchors (Single-Axis Movement) ---
        case 4:
          P0.timestamp = point.timestamp;
          break;
        case 5:
          P1.timestamp = point.timestamp;
          break;
        case 6:
          P0.price = point.price;
          break;
        case 7:
          P1.price = point.price;
          break;
      }
      this._triggerChartUpdate();
    }
    /**
     * Calculates the logical position for any of the 8 anchors.
     *
     * **Logic:**
     * - **0-1:** Returns the stored points P0, P1.
     * - **2-3:** Returns synthesized corners (e.g., { P0.x, P1.y }).
     * - **4-7:** Returns synthesized edge midpoints (e.g., Average(P0.x, P1.x), P0.y).
     *
     * This allows the `LineAnchorRenderer` to draw handles at locations that don't technically exist
     * in the `_points` array.
     *
     * @param index - The anchor index.
     * @returns The calculated {@link LineToolPoint}, or `null`.
     * @override
     */
    getPoint(index) {
      if (this._points.length < 2) {
        return super.getPoint(index);
      }
      const P0 = this._points[0];
      const P1 = this._points[1];
      const midPrice = (P0.price + P1.price) / 2;
      const midTime = (P0.timestamp + P1.timestamp) / 2;
      switch (index) {
        // Primary Anchors
        case 0:
          return P0;
        // Start
        case 1:
          return P1;
        // End
        // Corner Anchors (Topology: X from one, Y from the other)
        case 2:
          return { price: P1.price, timestamp: P0.timestamp };
        // P0 Time, P1 Price
        case 3:
          return { price: P0.price, timestamp: P1.timestamp };
        // P1 Time, P0 Price
        // Side Anchors (Topology: One fixed axis, one Midpoint)
        case 4:
          return { price: midPrice, timestamp: P0.timestamp };
        // Left/Right (P0 Time)
        case 5:
          return { price: midPrice, timestamp: P1.timestamp };
        // Left/Right (P1 Time)
        case 6:
          return { price: P0.price, timestamp: midTime };
        // Top/Bottom (P0 Price)
        case 7:
          return { price: P1.price, timestamp: midTime };
        // Top/Bottom (P1 Price)
        default:
          return null;
      }
    }
    /**
     * Intentionally empty override.
     *
     * **Why?**
     * The Price Range tool relies on the specific relationship between P0 and P1 to determine direction (Up/Down).
     * Normalizing (sorting by time/price) could flip P0 and P1, inverting the calculated "direction"
     * (Positive/Negative price change) and confusing the anchor drag logic implemented in `setPoint`.
     *
     * @override
     */
    normalize() {
    }
    /**
     * Implements granular Shift constraint logic for the 8 different anchor types.
     *
     * **Tutorial Note:**
     * The behavior of "Shift" depends on *what* you are dragging:
     * 1. **Creation:** Standard lock (Force Horizontal/Vertical relative to start).
     * 2. **Edge Anchors (4-7):** Already locked to one axis by definition, so Shift might force a specific coordinate alignment.
     * 3. **Corner Anchors (0-3):** Compares the delta X vs delta Y from the *opposing* corner.
     *    - If dragging more Horizontal, lock Price (Horizontal Line).
     *    - If dragging more Vertical, lock Time (Vertical Line).
     *
     * @param pointIndex - The anchor index.
     * @param rawScreenPoint - Mouse position.
     * @param phase - Creation or Editing.
     * @param originalLogicalPoint - Starting position of the drag.
     * @param allOriginalLogicalPoints - Snapshot of all points.
     * @returns The constrained result.
     * @override
     */
    /*
    	public override getShiftConstrainedPoint(
    		pointIndex: number,
    		rawScreenPoint: Point,
    		phase: InteractionPhase,
    		originalLogicalPoint: LineToolPoint,
    		allOriginalLogicalPoints: LineToolPoint[]
    	): ConstraintResult {
    		// 1. Get the screen coordinate of the anchor being dragged BEFORE it moved.
    		const originalScreenPoint = this.pointToScreenPoint(originalLogicalPoint);
    
    		if (!originalScreenPoint) {
    			return { point: rawScreenPoint, snapAxis: 'none' };
    		}
    
    		// --- Creation Phase ---
    		if (phase === InteractionPhase.Creation) {
    			// Standard: Lock to produce a straight horizontal line
    			const P0_logical = allOriginalLogicalPoints[0];
    			const P0_screen = this.pointToScreenPoint(P0_logical)!;
    
    			return {
    				point: new Point(rawScreenPoint.x, P0_screen.y),
    				snapAxis: 'price', 
    			};
    		}
    
    		// --- Editing Phase ---
    		
    		// 1. Side Resizers (4, 5, 6, 7)
    		// These should effectively ignore Shift (or always apply it), 
    		// because a side anchor only has one degree of freedom anyway.
    		if (pointIndex === 4 || pointIndex === 5) { // Vertical Lines (Move Horizontal)
    			return {
    				point: new Point(rawScreenPoint.x, originalScreenPoint.y),
    				snapAxis: 'price', // Snap Price (Keep Y constant)
    			};
    		}
    		if (pointIndex === 6 || pointIndex === 7) { // Horizontal Lines (Move Vertical)
    			return {
    				point: new Point(originalScreenPoint.x, rawScreenPoint.y),
    				snapAxis: 'time', // Snap Time (Keep X constant)
    			};
    		}
    
    		// 2. Corner Resizers (0, 1, 2, 3)
    		// When holding Shift on a corner, usually we want to lock to EITHER vertical OR horizontal
    		// relative to the opposing anchor.
    		
    		// Find the opposing anchor index to determine the pivot point
    		// 0(Start) <-> 1(End)
    		// 2(P0x,P1y) <-> 3(P1x,P0y)
    		let opposingIndex = -1;
    		if (pointIndex === 0) opposingIndex = 1;
    		else if (pointIndex === 1) opposingIndex = 0;
    		else if (pointIndex === 2) opposingIndex = 3;
    		else if (pointIndex === 3) opposingIndex = 2;
    
    		const opposingLogical = allOriginalLogicalPoints[opposingIndex];
    		const opposingScreen = this.pointToScreenPoint(opposingLogical);
    
    		if (opposingScreen) {
    			// Calculate delta from the pivot (opposing corner)
    			const dx = Math.abs(rawScreenPoint.x - opposingScreen.x);
    			const dy = Math.abs(rawScreenPoint.y - opposingScreen.y);
    
    			// If X delta is bigger, lock Y (Horizontal Move). If Y delta bigger, lock X (Vertical Move).
    			if (dx > dy) {
    				return {
    					point: new Point(rawScreenPoint.x, originalScreenPoint.y),
    					snapAxis: 'price',
    				};
    			} else {
    				return {
    					point: new Point(originalScreenPoint.x, rawScreenPoint.y),
    					snapAxis: 'time',
    				};
    			}
    		}
    
    		// Fallback: Just lock Y if we can't calculate opposing (matches previous logic)
    		return {
    			point: new Point(rawScreenPoint.x, originalScreenPoint.y),
    			snapAxis: 'price',
    		};
    	}
    	*/
    /**
     * Implements a Price-based Shift constraint specifically for the editing (resizing) phase.
     * 
     * When a user holds Shift while dragging any of the 8 anchors, the anchor is locked 
     * to its initial price level. This allows for precise horizontal adjustments of 
     * the range boundaries without accidental vertical movement.
     *
     * @param pointIndex - The index of the anchor handle being dragged.
     * @param rawScreenPoint - The current screen coordinates of the mouse.
     * @param phase - The current interaction phase (Creation, Editing, or Move).
     * @param originalLogicalPoint - The logical point snapshot from the start of the drag.
     * @param allOriginalLogicalPoints - Snapshot of all tool points at the start of the drag.
     * @returns A result containing the price-locked screen point and the 'price' axis hint.
     * @override
     */
    getShiftConstrainedPoint(pointIndex, rawScreenPoint, phase, originalLogicalPoint, allOriginalLogicalPoints) {
      if (phase !== "editing" /* Editing */) {
        return { point: rawScreenPoint, snapAxis: "none" };
      }
      const originalScreenPoint = this.pointToScreenPoint(originalLogicalPoint);
      if (!originalScreenPoint) {
        return { point: rawScreenPoint, snapAxis: "none" };
      }
      return {
        point: new Point(rawScreenPoint.x, originalScreenPoint.y),
        snapAxis: "price"
      };
    }
    /**
     * Performs the hit test for the Price Range tool.
     *
     * **Architecture Note:**
     * Delegates to the `LineToolPriceRangePaneView`. The view uses a `CompositeRenderer` containing:
     * 1. `RectangleRenderer` (Body/Borders).
     * 2. `SegmentRenderer` (Center lines).
     * 3. `TextRenderer` (Labels).
     *
     * Delegating ensures that hitting *any* of these visual components registers as selecting the tool.
     *
     * @param x - X coordinate.
     * @param y - Y coordinate.
     * @returns A hit result, or `null`.
     * @override
     */
    _internalHitTest(x2, y2) {
      if (!this._paneViews || this._paneViews.length === 0) {
        return null;
      }
      const paneView = this._paneViews[0];
      const compositeRenderer = paneView.renderer();
      if (!compositeRenderer || !compositeRenderer.hitTest) {
        return null;
      }
      return compositeRenderer.hitTest(x2, y2);
    }
    /**
     * Calculates the Price Range tool's visibility based on its 2D area.
     * 
     * ### Tutorial Note on Price Range Area Culling
     * A Price Range tool consists of a background fill and several lines. 
     * To prevent the visual components from disappearing when the user 
     * zooms into the middle of the range (where the top and bottom borders 
     * are off-screen), we use the core's Area-Based culling mode.
     * 
     * 1. We provide the 2 logical anchor points (P0 and P1).
     * 2. We provide the 'extend' options found in the nested rectangle configuration.
     * 3. We set 'isAreaBased' to true.
     * 
     * This instructs the culling engine to treat the tool as a solid zone. 
     * As long as the viewport overlaps any part of the rectangle (including 
     * the infinite horizontal extensions), the tool remains visible.
     * 
     * @protected
     * @override
     */
    updateCullingState() {
      const points = this.points();
      const options = this.options();
      if (points.length < this.pointsCount || this.isCreating() || this.isEditing()) {
        this._setIsCulled(false);
        return;
      }
      const cullingState = getToolCullingState(
        points,
        this,
        options.priceRange.rectangle.extend,
        void 0,
        void 0,
        true
        // isAreaBased: true
      );
      this._setIsCulled(cullingState !== "visible" /* Visible */);
    }
  };

  // upstream/long-short-position/src/views/LineToolLongShortPositionPaneView.ts
  var LineToolLongShortPositionPaneView = class extends LineToolPaneView {
    /**
     * Initializes the Position Tool View.
     *
     * @param tool - The specific Long/Short model instance.
     * @param chart - The Chart API.
     * @param series - The Series API.
     */
    constructor(tool, chart, series) {
      super(tool, chart, series);
      // Custom renderers for the tool's components
      /**
       * Internal renderer for the Stop Loss (Risk) rectangle.
       * @protected
       */
      this._riskRenderer = new RectangleRenderer();
      /**
       * Internal renderer for the Profit Target (Reward) rectangle.
       * @protected
       */
      this._rewardRenderer = new RectangleRenderer();
      /**
       * Internal renderer for the text statistics in the Risk zone.
       * @protected
       */
      this._riskLabelRenderer = new TextRenderer();
      /**
       * Internal renderer for the text statistics in the Reward zone.
       * @protected
       */
      this._rewardLabelRenderer = new TextRenderer();
    }
    /**
     * Converts logical points to screen points.
     * Overridden to utilize the Core's interpolation math for the "Blank Space".
     * This version is resilient to fractional prices and off-screen targets.
     */
    _updatePoints() {
      const priceScale = this._tool.priceScale();
      if (!priceScale) return false;
      this._points = [];
      const sourcePoints = this._tool.points();
      for (let i = 0; i < sourcePoints.length; i++) {
        const point = this._tool.pointToScreenPoint(sourcePoints[i]);
        if (point) {
          point.data = i;
        }
        this._points.push(point);
      }
      return !!this._points[0];
    }
    /**
     * The master rendering loop responsible for compositing the tool's visual elements.
     * 
     * This method resolves the screen coordinates for the Entry, Stop, and Target points 
     * and configures the individual renderers for the Risk (Red) and Reward (Green) 
     * zones.
     * 
     * **Stability Features:**
     * 1. **Hard Reset:** Clears the composite renderer to prevent "Ghosting" artifacts.
     * 2. **Culling Integration:** Aborts the render early if the Model determines the 
     *    tool is off-screen, saving significant CPU resources.
     * 3. **NaN Escape Hatch:** Detects corrupted mathematical states and skips 
     *    drawing specific components instead of rendering "Infinite" lines.
     * 4. **Verticality Enforcement:** Forces the Profit Target to share the exact 
     *    pixel X-coordinate of the Stop Loss to guarantee a perfectly rectangular look.
     * 
     * @param height - The current pixel height of the chart pane.
     * @param width - The current pixel width of the chart pane.
     * @protected
     * @override
     */
    _updateImpl(height, width) {
      this._invalidated = false;
      this._renderer.clear();
      const tool = this._tool;
      const options = tool.options();
      if (!options.visible) return;
      if (this._tool.isCulled()) {
        return;
      }
      if (!this._updatePoints()) return;
      const pts = tool.points();
      if (pts.length < 2) return;
      const compositeRenderer = this._renderer;
      const entryBase = tool.pointToScreenPoint(pts[0]);
      const stopBase = tool.pointToScreenPoint(pts[1]);
      if (!entryBase || !stopBase) return;
      const P_Entry_Screen = new AnchorPoint(entryBase.x, entryBase.y, 0);
      const P_Stop_Screen = new AnchorPoint(stopBase.x, stopBase.y, 1);
      const getY = (price) => {
        const numPrice = Number(price);
        if (!isFinite(numPrice)) return null;
        const y2 = this._series.priceToCoordinate(numPrice);
        if (y2 === null) {
          return numPrice > Number(pts[0].price) ? -1e3 : height + 1e3;
        }
        return y2;
      };
      let P_PT_Screen = null;
      if (pts.length >= 3) {
        const ptY = getY(pts[2].price);
        if (ptY !== null) {
          P_PT_Screen = new AnchorPoint(P_Stop_Screen.x, ptY, 2);
        }
      }
      const isLong = tool.isCurrentLong();
      this._riskRenderer.setData({
        ...deepCopy(options.entryStopLossRectangle),
        points: [P_Entry_Screen, P_Stop_Screen],
        hitTestBackground: false
      });
      compositeRenderer.append(this._riskRenderer);
      if (P_PT_Screen) {
        this._rewardRenderer.setData({
          ...deepCopy(options.entryPtRectangle),
          points: [P_Entry_Screen, P_PT_Screen],
          hitTestBackground: false
        });
        compositeRenderer.append(this._rewardRenderer);
      }
      if (options.showAutoText) {
        const defaultAutoTextStyle = {
          font: { color: "white", size: 12, bold: true, family: "sans-serif" },
          box: {
            background: { color: "rgba(0, 0, 0, 0)" },
            alignment: { vertical: "middle" /* Middle */, horizontal: "center" /* Center */ }
          },
          padding: 4
        };
        const priceFormatter = this._series.priceFormatter();
        const entryP = Number(pts[0].price);
        const stopP = Number(pts[1].price);
        const riskDist = Math.abs(entryP - stopP);
        const riskOpt = merge(deepCopy(defaultAutoTextStyle), options.entryStopLossText);
        const riskStats = `Entry: ${priceFormatter.format(entryP)}
Stop: ${priceFormatter.format(stopP)}
Risk: ${priceFormatter.format(riskDist)}`;
        riskOpt.value = riskOpt.value?.trim().length > 0 ? `${riskStats}
${riskOpt.value}` : riskStats;
        riskOpt.box.alignment.vertical = isLong ? "bottom" /* Bottom */ : "top" /* Top */;
        this._riskLabelRenderer.setData({
          text: riskOpt,
          points: [P_Entry_Screen, P_Stop_Screen],
          hitTestBackground: true,
          toolDefaultHoverCursor: options.defaultHoverCursor,
          toolDefaultDragCursor: options.defaultDragCursor
        });
        compositeRenderer.append(this._riskLabelRenderer);
        if (P_PT_Screen && pts[2]) {
          const targetP = Number(pts[2].price);
          const rewardDist = Math.abs(entryP - targetP);
          const rrValue = riskDist !== 0 ? (rewardDist / riskDist).toFixed(2) : "0.00";
          const rewardOpt = merge(deepCopy(defaultAutoTextStyle), options.entryPtText);
          const rewardStats = `PT: ${priceFormatter.format(targetP)}
Reward: ${priceFormatter.format(rewardDist)}
R:R: ${rrValue}`;
          rewardOpt.value = rewardOpt.value?.trim().length > 0 ? `${rewardStats}
${rewardOpt.value}` : rewardStats;
          rewardOpt.box.alignment.vertical = isLong ? "top" /* Top */ : "bottom" /* Bottom */;
          this._rewardLabelRenderer.setData({
            text: rewardOpt,
            points: [P_Entry_Screen, P_PT_Screen],
            hitTestBackground: true,
            toolDefaultHoverCursor: options.defaultHoverCursor,
            toolDefaultDragCursor: options.defaultDragCursor
          });
          compositeRenderer.append(this._rewardLabelRenderer);
        }
      }
      this._addAnchors(compositeRenderer);
    }
    /**
     * Adds the three interactive anchor points (Entry, Stop, Target).
     *
     * We assign `VerticalResize` cursors to all three because the primary interaction mode
     * for adjusting this tool is dragging the price levels up and down.
     *
     * @param renderer - The composite renderer to append anchors to.
     * @protected
     * @override
     */
    _addAnchors(renderer) {
      if (this._points.length < 3) return;
      const entryAnchor = this._points[0];
      const stopAnchor = this._points[1];
      const ptAnchor = this._points[2];
      entryAnchor.specificCursor = "n-resize" /* VerticalResize */;
      stopAnchor.specificCursor = "n-resize" /* VerticalResize */;
      ptAnchor.specificCursor = "n-resize" /* VerticalResize */;
      renderer.append(this.createLineAnchor({
        points: [entryAnchor, stopAnchor, ptAnchor],
        defaultAnchorHoverCursor: "n-resize" /* VerticalResize */,
        defaultAnchorDragCursor: "n-resize" /* VerticalResize */
      }, 0));
    }
  };

  // upstream/long-short-position/src/model/LineToolLongShortPosition.ts
  var LongShortPositionOptionDefaults = {
    visible: true,
    editable: true,
    defaultHoverCursor: "pointer" /* Pointer */,
    defaultDragCursor: "grabbing" /* Grabbing */,
    defaultAnchorHoverCursor: "pointer" /* Pointer */,
    defaultAnchorDragCursor: "grabbing" /* Grabbing */,
    notEditableCursor: "not-allowed" /* NotAllowed */,
    showPriceAxisLabels: true,
    showTimeAxisLabels: true,
    priceAxisLabelAlwaysVisible: false,
    timeAxisLabelAlwaysVisible: false,
    showAutoText: true,
    entryStopLossRectangle: {
      background: { color: "rgba(255, 0, 0, 0.2)" },
      border: { width: 1, style: h.Solid, color: "rgba(255, 0, 0, 1)", radius: 0 },
      extend: { left: false, right: false }
    },
    entryPtRectangle: {
      background: { color: "rgba(0, 128, 0, 0.2)" },
      border: { width: 1, style: h.Solid, color: "rgba(0, 255, 0, 1)", radius: 0 },
      extend: { left: false, right: false }
    },
    entryStopLossText: {
      value: "",
      padding: 0,
      wordWrapWidth: 0,
      forceTextAlign: false,
      forceCalculateMaxLineWidth: false,
      alignment: "left" /* Left */,
      font: {
        color: "rgba(255, 255, 255, 1)",
        size: 12,
        bold: false,
        italic: false,
        family: "sans-serif"
      },
      box: {
        alignment: { vertical: "middle" /* Middle */, horizontal: "center" /* Center */ },
        angle: 0,
        scale: 1,
        offset: { x: 0, y: 0 },
        padding: { x: 0, y: 0 },
        maxHeight: 0,
        shadow: { blur: 0, color: "rgba(0, 0, 0, 0)", offset: { x: 0, y: 0 } },
        border: { color: "rgba(0, 0, 0, 0)", width: 0, radius: 0, highlight: false, style: h.Solid },
        background: { color: "rgba(0, 0, 0, 0)", inflation: { x: 0, y: 0 } }
      }
    },
    entryPtText: {
      value: "",
      padding: 0,
      wordWrapWidth: 0,
      forceTextAlign: false,
      forceCalculateMaxLineWidth: false,
      alignment: "left" /* Left */,
      font: {
        color: "rgba(255, 255, 255, 1)",
        size: 12,
        bold: false,
        italic: false,
        family: "sans-serif"
      },
      box: {
        alignment: { vertical: "middle" /* Middle */, horizontal: "center" /* Center */ },
        angle: 0,
        scale: 1,
        offset: { x: 0, y: 0 },
        padding: { x: 0, y: 0 },
        maxHeight: 0,
        shadow: { blur: 0, color: "rgba(0, 0, 0, 0)", offset: { x: 0, y: 0 } },
        border: { color: "rgba(0, 0, 0, 0)", width: 0, radius: 0, highlight: false, style: h.Solid },
        background: { color: "rgba(0, 0, 0, 0)", inflation: { x: 0, y: 0 } }
      }
    }
  };
  var LineToolLongShortPosition = class extends BaseLineTool {
    /**
     * Initializes the Long/Short Position tool.
     *
     * **Tutorial Note on Logic:**
     * 1. **Defaults:** Merges defaults with user options.
     * 2. **Legacy Handling:** Checks if `points` contains only 2 points (Entry/Stop). If so,
     *    it auto-calculates and pushes a 3rd point (Profit Target) to ensure the tool is valid.
     * 3. **Direction Inference:** Determines if the tool is "Long" or "Short" based on P0 vs P1.
     * 4. **View:** Assigns `LineToolLongShortPositionPaneView` for complex multi-rect rendering.
     *
     * @param coreApi - The Core Plugin API.
     * @param chart - The Lightweight Charts Chart API.
     * @param series - The Series API this tool is attached to.
     * @param horzScaleBehavior - The horizontal scale behavior.
     * @param options - Configuration overrides.
     * @param points - Initial points.
     * @param priceAxisLabelStackingManager - The manager for label collision.
     */
    constructor(coreApi, chart, series, horzScaleBehavior, options = {}, points = [], priceAxisLabelStackingManager) {
      const finalOptions = deepCopy(LongShortPositionOptionDefaults);
      merge(finalOptions, options);
      super(
        coreApi,
        chart,
        series,
        horzScaleBehavior,
        finalOptions,
        points,
        "LongShortPosition",
        3,
        // FIX: Pass 3 to super
        priceAxisLabelStackingManager
      );
      /**
       * The unique identifier for this tool type ('LongShortPosition').
       *
       * @override
       */
      this.toolType = "LongShortPosition";
      /**
       * Defines the number of anchor points required to draw this tool.
       *
       * A Position tool requires exactly **3 points** (Entry, Stop, Target). User defines 2 points on creation, the 3rd point
       * which is the target is generated on creation and can be modified after creation
       *
       * @override
       */
      this.pointsCount = 3;
      this._clickCount = 0;
      this._isLong = null;
      this._flipModeActive = false;
      if (this._points.length >= 2) {
        this._clickCount = 2;
        if (this._points.length < 3) {
          const p0 = this._points[0];
          const p1 = this._points[1];
          const p2 = this.calculateProfitTarget(p0, p1, p1.timestamp);
          this._points.push(p2);
        }
        const entryPrice = this._points[0].price;
        const stopPrice = this._points[1].price;
        if (entryPrice === stopPrice) {
          if (this._points.length >= 3) {
            const ptPrice = this._points[2].price;
            this._isLong = ptPrice < entryPrice ? false : true;
          } else {
            this._isLong = true;
          }
        } else {
          this._isLong = entryPrice > stopPrice;
        }
      }
      this._setPaneViews([new LineToolLongShortPositionPaneView(this, this._chart, this._series)]);
    }
    /**
     * Explicitly defines the highest valid index for an interactive anchor point.
     *
     * We support 3 interactive handles:
     * - **0:** Entry Price.
     * - **1:** Stop Loss.
     * - **2:** Profit Target.
     *
     * @override
     * @returns `2`
     */
    maxAnchorIndex() {
      return 2;
    }
    /**
     * Confirms that this tool is created via the "Click-Click" method.
     *
     * **Interaction Flow:**
     * 1. Click Entry.
     * 2. Click Stop Loss.
     * 3. (Auto) Profit Target is initially generated at 3R (3x Risk) automatically.
     *
     * @override
     * @returns `true`
     */
    supportsClickClickCreation() {
      return true;
    }
    /**
     * Indicates if the tool supports "Click-Drag" creation.
     *
     * We disable this (`false`) to enforce precision. Placing Entry and Stop Loss
     * usually requires exact clicking rather than a sweeping drag motion.
     *
     * @override
     * @returns `false`
     */
    supportsClickDragCreation() {
      return false;
    }
    /**
     * Enables geometric constraints (Shift key) during creation.
     *
     * If `true`, holding Shift while placing points will apply the logic defined in
     * {@link getShiftConstrainedPoint} (typically locking the price level to prevent drift).
     *
     * @override
     * @returns `true`
     */
    supportsShiftClickClickConstraint() {
      return true;
    }
    /**
     * Indicates if holding Shift should apply geometric constraints during drag creation.
     *
     * Not applicable as `supportsClickDragCreation` is false.
     *
     * @override
     * @returns `false`
     */
    supportsShiftClickDragConstraint() {
      return false;
    }
    /**
     * Determines the current trade direction (Long vs Short) based on the vertical relationship 
     * between the Entry and Stop Loss anchors.
     * 
     * ### Sticky Logic & Recursion Safety
     * 1. **Sticky Threshold:** If the Entry and Stop Loss prices are exactly equal (during a 
     *    crossover tick), the tool maintains its previous direction to prevent flickering.
     * 2. **Direct Access:** This method reads raw data points directly rather than calling 
     *    `this.points()`, effectively breaking the infinite recursion loop that occurs 
     *    during tool creation.
     * 3. **Numeric Comparison:** Forces numeric casting to ensure decimal values (e.g., "10.25") 
     *    are compared mathematically rather than alphabetically.
     * 
     * @returns `true` if the setup is Long (Entry > Stop), `false` if Short.
     */
    isCurrentLong() {
      const p0 = this._points[0];
      const p1 = this._points[1] || this._lastPoint;
      if (!p0 || !p1) return this._isLong ?? true;
      const p0Price = Number(p0.price);
      const p1Price = Number(p1.price);
      if (Math.abs(p0Price - p1Price) < 1e-10) {
        return this._isLong ?? true;
      }
      return p0Price > p1Price;
    }
    /**
     * Helper to retrieve the base text styling options for the auto-generated labels.
     *
     * Used internally or by views to ensure consistency when rendering the dynamic text stats.
     *
     * @returns A deep copy of the `entryStopLossText` options.
     */
    getAutoTextBaseOptions() {
      const currentOptions = this.options();
      return deepCopy(currentOptions.entryStopLossText);
    }
    /**
     * Retrieves the internally cached direction state.
     *
     * This state helps track if a "Flip" has occurred during a drag operation.
     *
     * @returns `true` (Long), `false` (Short), or `null` (Uninitialized).
     */
    getStoredDirection() {
      return this._isLong;
    }
    /**
     * Updates the internally cached direction state.
     *
     * @param isLong - The new direction (`true` for Long).
     */
    setStoredDirection(isLong) {
      this._isLong = isLong;
    }
    /**
     * Normalizes a raw price value to the nearest valid tick mark based on the instrument's precision.
     * 
     * Precision rounding is used to ensure that internal calculations for Risk and Reward 
     * distances do not accumulate floating-point noise. It includes a strict finiteness 
     * check to prevent "NaN poisoning," where a corrupted price value could otherwise 
     * cause the tool's geometry to collapse or disappear from the pane.
     * 
     * @param price - The raw floating-point price to be normalized.
     * @returns The rounded price aligned with the current series minMove settings.
     * @private
     */
    _roundPrice(price) {
      const minMove = this._getMinMove();
      const cleanPrice = Number(price);
      if (!isFinite(cleanPrice)) {
        return 0;
      }
      return Math.round(cleanPrice / minMove) * minMove;
    }
    /**
     * Generates a logical Profit Target (P2) based on the standard 3:1 Risk/Reward ratio.
     * 
     * This method measures the absolute price distance between the Entry (P0) and Stop Loss (P1) 
     * to define the "Unit of Risk." It then projects three units of reward from the Entry 
     * in the current trade direction.
     * 
     * **Stability Fix:** Every input and intermediate result is wrapped in strict numeric 
     * casting to ensure the Profit Target correctly maps to a 3R distance in Long mode, 
     * bypassing the JavaScript "+" operator's tendency to concatenate strings.
     * 
     * @param entryPoint - The logical Entry point (P0).
     * @param stopPoint - The logical Stop Loss point (P1).
     * @param ptPointTimestamp - The desired time coordinate for the target.
     * @returns A new logical point representing the calculated 3R Profit Target.
     */
    calculateProfitTarget(entryPoint, stopPoint, ptPointTimestamp) {
      const minMove = this._getMinMove();
      const entryPrice = this._roundPrice(Number(entryPoint?.price || 0));
      const stopPrice = this._roundPrice(Number(stopPoint?.price || 0));
      const riskDistance = Math.abs(entryPrice - stopPrice);
      const rewardDistance = riskDistance * 3;
      const isLong = entryPrice >= stopPrice;
      let targetPtPrice;
      if (isLong) {
        targetPtPrice = entryPrice + rewardDistance;
        targetPtPrice = Math.max(targetPtPrice, entryPrice + minMove);
      } else {
        targetPtPrice = entryPrice - rewardDistance;
        targetPtPrice = Math.min(targetPtPrice, entryPrice - minMove);
      }
      return {
        price: this._roundPrice(targetPtPrice),
        timestamp: ptPointTimestamp
      };
    }
    /**
     * Monitors the tool for a change in trade direction during an active user interaction.
     * 
     * This acts as the state-machine gateway. If the user drags the Entry past the Stop 
     * (or vice versa), this method detects the crossover and triggers the `_flipModeActive` 
     * flag. This flag instructs the state machine to temporarily override the user's 
     * custom Profit Target and reset the geometry to a perfect 3:1 ratio for the new direction.
     * 
     * @param newEntryPrice - The updated price of the Entry anchor.
     * @param newStopPrice - The updated price of the Stop Loss anchor.
     * @returns `true` if a direction flip was detected and processed.
     * @private
     */
    _checkForFlip(newEntryPrice, newStopPrice) {
      if (newEntryPrice === newStopPrice) return false;
      const newIsLong = newEntryPrice > newStopPrice;
      const flipOccurred = this._isLong !== null && this._isLong !== newIsLong;
      this._isLong = newIsLong;
      return flipOccurred;
    }
    /**
     * The central orchestrator for the tool's internal business logic and geometric state.
     * 
     * This method is executed after every drag or price update to ensure the tool 
     * remains logically consistent. It coordinates:
     * 1. **Direction Synchronization:** Updates internal flags using Sticky Logic.
     * 2. **Temporal Alignment:** Ensures the Profit Target (P2) remains perfectly 
     *    vertically aligned with the Stop Loss (P1) timestamp.
     * 3. **Ratio Management:** Switches between "Forced 3R Mode" (active during 
     *    creation or immediately after a flip) and "Custom Mode" (where user-defined 
     *    targets are respected but clamped).
     * 4. **Math Recovery:** Automatically detects and repairs `NaN` or infinite price 
     *    states caused by previous string-math errors.
     * 
     * @private
     */
    _updateAndNormalizeToolState() {
      if (this._points.length < 2) return;
      const minMove = this._getMinMove();
      const entryPrice = this._roundPrice(Number(this._points[0].price));
      const stopPrice = this._roundPrice(Number(this._points[1].price));
      if (this._checkForFlip(entryPrice, stopPrice)) {
        this._flipModeActive = true;
      }
      if (this._points.length < 3) return;
      const syncTime = this._points[1].timestamp;
      this._points[2].timestamp = syncTime;
      if (this._clickCount < 2 || this._flipModeActive) {
        const requiredPtPoint = this.calculateProfitTarget(this._points[0], this._points[1], syncTime);
        if (isFinite(requiredPtPoint.price)) {
          this._points[2].price = requiredPtPoint.price;
        }
      } else {
        const currentPtPrice = Number(this._points[2].price);
        const isLong = !!this._isLong;
        let constrainedPtPrice = isFinite(currentPtPrice) ? currentPtPrice : isLong ? entryPrice + minMove * 10 : entryPrice - minMove * 10;
        if (isLong) {
          constrainedPtPrice = Math.max(constrainedPtPrice, entryPrice + minMove);
        } else {
          constrainedPtPrice = Math.min(constrainedPtPrice, entryPrice - minMove);
        }
        this._points[2].price = this._roundPrice(constrainedPtPrice);
      }
    }
    /**
     * Overrides the base method to inject a virtual Profit Target during creation.
     *
     * **Why override?**
     * During creation, the user only clicks P0 (Entry) and P1 (Stop). The P2 (Target) hasn't
     * been created yet. This override dynamically calculates where P2 *would* be (at 3R)
     * and returns it as part of the array. This allows the View to render the full Green/Red
     * shape while the user is still just dragging the Stop Loss ghost point.
     *
     * @returns The array of points, potentially including a virtual P2.
     * @override
     */
    points() {
      const corePoints = super.points();
      if (corePoints.length === 2) {
        const virtualPT = this.calculateProfitTarget(
          corePoints[0],
          corePoints[1],
          corePoints[1].timestamp
        );
        return [...corePoints, virtualPT];
      }
      return corePoints;
    }
    /**
     * Retrieves a point from the (potentially augmented) points array.
     *
     * Delegates to the overridden {@link points} method to ensure virtual points are returned correctly.
     *
     * @param index - The point index.
     * @returns The point or `null`.
     * @override
     */
    getPoint(index) {
      const allPoints = this.points();
      return allPoints[index] || null;
    }
    /**
     * Updates the logical position of a specific anchor point and re-evaluates the tool state.
     * 
     * This override intercepts raw user input from the Interaction Manager to apply 
     * "Numeric Shielding" before the data reaches the model. It handles the distinct 
     * logic required for dragging the Profit Target (which is price-constrained to its 
     * own side of the Entry) versus dragging the Entry/Stop anchors (which can trigger 
     * flips and recalculate the entire setup).
     * 
     * @param index - The index of the anchor point (0: Entry, 1: Stop, 2: Target).
     * @param point - The new logical timestamp and price coordinates.
     * @override
     */
    setPoint(index, point) {
      const newPrice = this._roundPrice(Number(point.price));
      const newTimestamp = point.timestamp;
      if (index === 2 && this._points.length >= 3) {
        const minMove = this._getMinMove();
        const entryPrice = Number(this._points[0].price);
        const isLong = this.isCurrentLong();
        let constrainedPrice = newPrice;
        if (isLong) {
          constrainedPrice = Math.max(newPrice, entryPrice + minMove);
        } else {
          constrainedPrice = Math.min(newPrice, entryPrice - minMove);
        }
        this._points[2].price = this._roundPrice(constrainedPrice);
        this._points[2].timestamp = this._points[1].timestamp;
      } else if (index < 2) {
        this._points[index].price = newPrice;
        this._points[index].timestamp = newTimestamp;
        this._updateAndNormalizeToolState();
      }
    }
    /**
     * Orchestrates the creation flow (Click 1 -> Entry, Click 2 -> Stop + Auto PT).
     *
     * **Tutorial Note:**
     * 1. **Click 1:** Adds Entry.
     * 2. **Click 2:** Adds Stop. Crucially, it **also** creates and pushes the permanent Profit Target (P2)
     *    calculated at 3R. It then immediately finalizes the tool (`tryFinish()`).
     *
     * @param point - The raw mouse point.
     * @override
     */
    addPoint(point) {
      const series = this.getSeries();
      const minMove = series.options().priceFormat.minMove;
      point.price = this._roundPrice(point.price);
      if (this.isFinished()) return;
      if (this._clickCount === 0) {
        super.addPoint(point);
        this._clickCount = 1;
        this._isLong = true;
      } else if (this._clickCount === 1) {
        super.addPoint(point);
        this._clickCount = 2;
        const p0 = this._points[0];
        const p1 = this._points[1];
        const p2 = this.calculateProfitTarget(p0, p1, p1.timestamp);
        this._points.push(p2);
        this._updateAndNormalizeToolState();
        this.tryFinish();
        this._coreApi.fireAfterEditEvent(this, "lineToolFinished");
      }
    }
    /**
     * Legacy/No-op method.
     *
     * The core plugin handles ghosting via `setLastPoint`. This override exists to satisfy
     * internal contracts or legacy patterns but performs no action.
     */
    updatePreviewPoints(point) {
    }
    /**
     * Overrides the base ghost-point handler to enforce grid-snapping during 
     * interactive creation.
     * 
     * This method intercepts the high-precision logical price from the mouse 
     * and immediately normalizes it to the nearest valid tick mark (minMove). 
     * By "snapping" the input price before any calculations occur, we ensure 
     * that the Risk/Reward ratio remains a stable, mathematically perfect 
     * 3.00 while the user is dragging the Stop Loss ghost point.
     * 
     * @param point - The raw logical timestamp and price from the mouse position.
     * @override
     */
    setLastPoint(point) {
      if (point) {
        point.price = this._roundPrice(point.price);
      }
      super.setLastPoint(point);
    }
    /**
     * Performs the hit test for the Position tool.
     *
     * **Architecture Note:**
     * Delegates to `LineToolLongShortPositionPaneView`. The view composites multiple renderers
     * (Risk Rect, Reward Rect, Labels). Hitting any of them selects the tool.
     *
     * @param x - X coordinate.
     * @param y - Y coordinate.
     * @returns A hit result, or `null`.
     * @override
     */
    _internalHitTest(x2, y2) {
      if (!this._paneViews || this._paneViews.length === 0 || !this._paneViews[0]) {
        return null;
      }
      const paneView = this._paneViews[0];
      const compositeRenderer = paneView.renderer();
      if (!compositeRenderer || !compositeRenderer.hitTest) {
        return null;
      }
      return compositeRenderer.hitTest(x2, y2);
    }
    /**
     * Resets transient state flags at the end of an interaction (MouseUp).
     *
     * Specifically, it clears `_flipModeActive`, marking the end of a dynamic flip operation.
     * The geometric order of points is **not** sorted here because P0/P1/P2 have fixed roles
     * (Entry/Stop/Target) regardless of their price values.
     *
     * @override
     */
    normalize() {
      this._flipModeActive = false;
    }
    /**
     * Implements the Shift-key geometric constraint logic for precise price-level locking.
     * 
     * When the user holds the Shift key while dragging the Entry or Stop Loss handles, 
     * this method locks the vertical (price) movement to its original starting value. 
     * This allows traders to adjust the "Timing" or horizontal duration of the trade 
     * setup without the risk of accidentally altering the established price levels by 
     * small pixel amounts.
     * 
     * @param pointIndex - The index of the anchor handle being interacted with.
     * @param rawScreenPoint - The current raw pixel coordinates of the mouse.
     * @param phase - The current interaction state (Creation, Editing, or Move).
     * @param originalLogicalPoint - A static snapshot of the point's logical position at the moment of click.
     * @param allOriginalLogicalPoints - A static snapshot of the tool's entire point array.
     * @returns A result containing the constrained pixel coordinates and an axis-lock hint for the core.
     * @override
     */
    getShiftConstrainedPoint(pointIndex, rawScreenPoint, phase, originalLogicalPoint, allOriginalLogicalPoints) {
      const result = {
        point: rawScreenPoint,
        snapAxis: "none"
      };
      if (phase !== "editing" /* Editing */) {
        return result;
      }
      if (pointIndex === 0 || pointIndex === 1) {
        const series = this.getSeries();
        const lockedScreenY = series.priceToCoordinate(originalLogicalPoint.price);
        if (lockedScreenY !== null) {
          return {
            // Use mouse X, but lock Y to the original position
            point: new Point(rawScreenPoint.x, lockedScreenY),
            snapAxis: "price"
            // Hint to the manager to preserve the exact original logical price
          };
        }
      }
      return result;
    }
    /**
     * Calculates whether the tool's geometry is currently within the visible chart area.
     * 
     * This method utilizes the Core's area-based culling logic to treat the combined 
     * Risk and Reward rectangles as a single "Trade Zone." 
     * 
     * **Stability Fix:** It applies strict numeric shielding to all logical values 
     * before evaluation. This prevents the "Alphabetical Comparison" bug where 
     * decimal strings would fail geometric boundary tests, causing the tool to 
     * flicker or disappear while scrolling or zooming.
     * 
     * @protected
     * @override
     */
    updateCullingState() {
      const points = this.points();
      const options = this.options();
      if (points.length < this.pointsCount || this.isCreating() || this.isEditing()) {
        this._setIsCulled(false);
        return;
      }
      const minP = Math.min(points[0].price, points[1].price, points[2].price);
      const maxP = Math.max(points[0].price, points[1].price, points[2].price);
      const minT = Math.min(points[0].timestamp, points[1].timestamp, points[2].timestamp);
      const maxT = Math.max(points[0].timestamp, points[1].timestamp, points[2].timestamp);
      const normalizedZonePoints = [
        { timestamp: minT, price: minP },
        // --- FIX: Ensure box has at least 1 logical unit of width to prevent culling errors ---
        { timestamp: maxT === minT ? maxT + 1 : maxT, price: maxP }
      ];
      const mergedExtend = {
        left: options.entryStopLossRectangle.extend.left || options.entryPtRectangle.extend.left,
        right: options.entryStopLossRectangle.extend.right || options.entryPtRectangle.extend.right
      };
      const cullingState = getToolCullingState(
        normalizedZonePoints,
        this,
        mergedExtend,
        void 0,
        void 0,
        true
        // isAreaBased
      );
      this._setIsCulled(cullingState !== "visible" /* Visible */);
    }
    /**
     * Safely retrieves the minimum price movement (tick size) from the chart series.
     * 
     * This helper acts as a critical "Numeric Shield" for the tool's math engine. By aggressively 
     * casting the series price format settings into a primitive Number, it prevents 
     * JavaScript's type-coercion engine from performing string concatenation (e.g., 100 + "0.25" = "1000.25") 
     * instead of mathematical addition. This directly resolves the "Infinity Bug" encountered 
     * in Long-mode Profit Target calculations.
     * 
     * @returns The minimum price tick as a guaranteed finite Number.
     * @private
     */
    _getMinMove() {
      const series = this.getSeries();
      const minMoveRaw = series.options().priceFormat.minMove;
      const minMove = Number(minMoveRaw);
      return isFinite(minMove) && minMove > 0 ? minMove : 0.01;
    }
  };

  // upstream/text/src/views/LineToolTextPaneView.ts
  var LineToolTextPaneView = class extends LineToolPaneView {
    /**
     * Initializes the Text View.
     *
     * @param source - The specific Text model instance.
     * @param chart - The Chart API.
     * @param series - The Series API.
     */
    constructor(source, chart, series) {
      super(source, chart, series);
      /**
       * Internal renderer for the text content and its surrounding box.
       * @protected
       */
      this._textRenderer = new TextRenderer();
      /**
       * Container renderer used to group the text and the anchor point for hit-testing.
       * @private
       */
      this._compositeRenderer = new CompositeRenderer();
      this._compositeRenderer.append(this._textRenderer);
    }
    /**
     * The core update logic.
     *
     * It handles the "Measure -> Calculate Offset -> Render" pipeline to ensure the text box
     * appears exactly where the user expects relative to the anchor point.
     *
     * @param height - The height of the pane.
     * @param width - The width of the pane.
     * @protected
     * @override
     */
    _updateImpl(height, width) {
      this._invalidated = false;
      this._compositeRenderer.clear();
      const options = this._tool.options();
      if (!options.visible) {
        return;
      }
      if (this._tool.isCulled()) {
        return;
      }
      const points = this._tool.points();
      if (points.length < 1) {
        return;
      }
      const hasScreenPoints = this._updatePoints();
      if (!hasScreenPoints) {
        return;
      }
      const [anchorPoint] = this._points;
      const rawPivot = anchorPoint;
      const textOptions = deepCopy(options.text);
      const temporaryTextRendererData = {
        points: [rawPivot],
        text: textOptions,
        hitTestBackground: true
      };
      this._textRenderer.setData(temporaryTextRendererData);
      const boxDimensions = this._textRenderer.measure();
      let adjustedPivotX = rawPivot.x;
      let adjustedPivotY = rawPivot.y;
      const horizontalAlignment = options.text.box?.alignment?.horizontal;
      switch (horizontalAlignment) {
        case "right" /* Right */:
          adjustedPivotX = rawPivot.x + boxDimensions.width;
          break;
        case "center" /* Center */:
          adjustedPivotX = rawPivot.x;
          break;
        case "left" /* Left */:
          adjustedPivotX = rawPivot.x - boxDimensions.width;
          break;
      }
      const verticalAlignment = options.text.box?.alignment?.vertical;
      switch (verticalAlignment) {
        case "bottom" /* Bottom */:
          adjustedPivotY = rawPivot.y + boxDimensions.height / 2;
          break;
        case "middle" /* Middle */:
          adjustedPivotY = rawPivot.y;
          break;
        case "top" /* Top */:
          adjustedPivotY = rawPivot.y - boxDimensions.height / 2;
          break;
      }
      const adjustedPivot = new AnchorPoint(adjustedPivotX, adjustedPivotY, rawPivot.data);
      const textRendererData = {
        // The calculated pivot point is now passed as the attachment point
        points: [adjustedPivot],
        text: textOptions,
        hitTestBackground: true,
        // Allow clicking inside the box to select/drag
        toolDefaultHoverCursor: options.defaultHoverCursor,
        toolDefaultDragCursor: options.defaultDragCursor
      };
      this._textRenderer.setData(textRendererData);
      this._compositeRenderer.append(this._textRenderer);
      this._addAnchors(this._compositeRenderer);
      this._renderer = this._compositeRenderer;
    }
    /**
     * Adds the single interactive anchor point.
     *
     * We use the `Move` cursor to indicate that this point controls the position of the entire text element.
     *
     * @param renderer - The composite renderer to append the anchor to.
     * @protected
     * @override
     */
    _addAnchors(renderer) {
      if (this._points.length < 1) return;
      const [anchorPoint] = this._points;
      const anchorData = {
        points: [anchorPoint],
        // Use the default move cursor as the Text Tool is usually dragged from this point
        pointsCursorType: ["move" /* Move */]
      };
      renderer.append(this.createLineAnchor(anchorData, 0));
    }
  };

  // upstream/text/src/model/LineToolText.ts
  var TextToolDefaultOptions = {
    visible: true,
    editable: true,
    defaultHoverCursor: "pointer" /* Pointer */,
    defaultDragCursor: "grab" /* Grab */,
    defaultAnchorHoverCursor: "pointer" /* Pointer */,
    defaultAnchorDragCursor: "grabbing" /* Grabbing */,
    notEditableCursor: "not-allowed" /* NotAllowed */,
    showPriceAxisLabels: false,
    showTimeAxisLabels: false,
    priceAxisLabelAlwaysVisible: false,
    timeAxisLabelAlwaysVisible: false,
    // Specific Options for TextTool (Inherits from core's TextToolOptions)
    text: {
      value: "Text",
      // Default value
      padding: 0,
      wordWrapWidth: 0,
      forceTextAlign: false,
      forceCalculateMaxLineWidth: false,
      alignment: "center" /* Center */,
      font: {
        color: "#2962ff",
        size: 12,
        bold: false,
        italic: false,
        family: "sans-serif"
      },
      box: {
        scale: 1,
        angle: 0,
        alignment: { vertical: "top" /* Top */, horizontal: "center" /* Center */ }
        // Default box is empty/transparent.
      }
    }
  };
  var LineToolText = class extends BaseLineTool {
    /**
     * Initializes the Text tool.
     *
     * **Tutorial Note on Construction:**
     * 1. **Base Defaults:** Uses `TextToolDefaultOptions` which configures the specific cursors and hides axis labels.
     * 2. **User Options:** Merges user provided settings.
     * 3. **View:** Assigns `LineToolTextPaneView`, which handles the complex logic of calculating the text box size
     *    and aligning it relative to the single anchor point.
     *
     * @param coreApi - The Core Plugin API.
     * @param chart - The Lightweight Charts Chart API.
     * @param series - The Series API this tool is attached to.
     * @param horzScaleBehavior - The horizontal scale behavior.
     * @param options - Configuration overrides.
     * @param points - Initial points.
     * @param priceAxisLabelStackingManager - The manager for label collision.
     */
    constructor(coreApi, chart, series, horzScaleBehavior, options = {}, points = [], priceAxisLabelStackingManager) {
      const finalOptions = deepCopy(TextToolDefaultOptions);
      merge(finalOptions, options);
      super(
        coreApi,
        chart,
        series,
        horzScaleBehavior,
        finalOptions,
        points,
        "Text",
        1,
        // 1-point tool
        priceAxisLabelStackingManager
      );
      /**
       * The unique identifier for this tool type ('Text').
       *
       * @override
       */
      this.toolType = "Text";
      /**
       * Defines the number of anchor points required to draw this tool.
       *
       * A Text tool is defined by exactly **1 point** (the anchor location).
       *
       * @override
       */
      this.pointsCount = 1;
      this._setPaneViews([new LineToolTextPaneView(this, this._chart, this._series)]);
      console.log(`Text Tool created with ID: ${this.id()}`);
    }
    /**
     * Performs the hit test for the Text Tool.
     *
     * **Architecture Note:**
     * Since the text box dimensions are calculated in the View (based on font size, wrapping, etc.),
     * the Model doesn't know the hit area. We must delegate to the View's `CompositeRenderer`.
     *
     * @param x - X coordinate in pixels.
     * @param y - Y coordinate in pixels.
     * @returns A hit result if the mouse is over the text box or the anchor.
     * @override
     */
    _internalHitTest(x2, y2) {
      if (!this._paneViews || this._paneViews.length === 0 || !this._paneViews[0]) {
        return null;
      }
      const paneView = this._paneViews[0];
      const compositeRenderer = paneView.renderer();
      if (!compositeRenderer || !compositeRenderer.hitTest) {
        return null;
      }
      return compositeRenderer.hitTest(x2, y2);
    }
    /**
     * Updates the coordinates of the single anchor point.
     *
     * @param index - The index of the point (always 0).
     * @param point - The new logical coordinates.
     * @override
     */
    setPoint(index, point) {
      if (index === 0) {
        this._points[0] = point;
        this._triggerChartUpdate();
      }
    }
    /**
     * Explicitly defines the highest valid index for an interactive anchor point.
     *
     * Since `pointsCount` is 1, the only valid index is 0.
     *
     * @override
     * @returns `0`
     */
    maxAnchorIndex() {
      return 0;
    }
    /**
     * Checks if the tool creation is complete.
     *
     * For a 1-point tool like Text, creation is finished as soon as the first point is placed.
     *
     * @returns `true` if at least one point exists.
     * @override
     */
    isFinished() {
      return this._points.length >= this.pointsCount;
    }
    /**
     * Calculates the Text tool's visibility based on its single anchor point.
     * 
     * ### Tutorial Note on Text Culling
     * The Text tool is defined by a single coordinate (P0). This method uses the 
     * core culling engine to determine if that anchor point is within the 
     * visible range of the chart (plus the safety buffer).
     * 
     * Moving this check to the Model is highly efficient for Text tools because 
     * it allows the View to completely skip the font measurement and alignment 
     * calculations if the tool is off-screen.
     * 
     * @protected
     * @override
     */
    updateCullingState() {
      const points = this.points();
      const cullingState = getToolCullingState(points, this);
      this._setIsCulled(cullingState !== "visible" /* Visible */);
    }
  };

  // upstream/market-depth/src/rendering/MarketDepthRenderer.ts
  function drawSolidLine2(ctx, x1, y1, x2, y2) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }
  var MarketDepthRenderer = class {
    constructor() {
      this._data = null;
    }
    /**
     * Sets the data payload required to draw the market depth.
     *
     * @param data - The `MarketDepthRendererData` containing order book snapshots and styling.
     * @returns void
     */
    setData(data) {
      this._data = data;
    }
    /**
     * The main drawing orchestration for the Market Depth tool.
     *
     * It calculates scaling factors, text metrics, and horizontal spacing before 
     * rendering the Bid and Ask arrays.
     *
     * @param target - The `CanvasRenderingTarget2D` provided by Lightweight Charts.
     * @returns void
     */
    draw(target) {
      if (!this._data || !this._data.data || !this._data.anchorPoint) {
        return;
      }
      target.useMediaCoordinateSpace(({ context: ctx, mediaSize }) => {
        const { data, options, anchorPoint, seriesApi, textOptions } = this._data;
        const { Bids, Asks } = data;
        const highestSizes = this._calculateHighestTotalSize(Bids, Asks, options.totalBidAskCalcMethod);
        const highestBidTotalSize = highestSizes.highestBid;
        const highestAskTotalSize = highestSizes.highestAsk;
        const highestCombinedTotalSize = highestSizes.highestCombined;
        ctx.lineCap = "butt";
        ctx.lineJoin = "miter";
        ctx.lineWidth = options.lineWidth || 1;
        setLineStyle(ctx, options.lineStyle || h.Solid);
        const fontSize = textOptions.font?.size || 12;
        const fontFamily = textOptions.font?.family || "sans-serif";
        ctx.font = `${fontSize}px ${fontFamily}`;
        const baseX = anchorPoint.x;
        const optionsTimestampOffset = options.timestampStartOffset || 0;
        const optionsLineOffset = options.lineOffset || 0;
        const textRightEdgeX = baseX + optionsTimestampOffset;
        const assumedTextWidthMargin = 40;
        const lineXStart = textRightEdgeX + optionsLineOffset;
        ctx.strokeStyle = options.lineBidColor;
        ctx.fillStyle = options.lineBidColor;
        const bidMaxScale = options.totalBidAskCalcMethod === "combined" ? highestCombinedTotalSize : highestBidTotalSize;
        this._drawLevels(ctx, Bids, lineXStart, options.lineLength, bidMaxScale, seriesApi, textRightEdgeX, fontSize);
        ctx.strokeStyle = options.lineAskColor;
        ctx.fillStyle = options.lineAskColor;
        const askMaxScale = options.totalBidAskCalcMethod === "combined" ? highestCombinedTotalSize : highestAskTotalSize;
        this._drawLevels(ctx, Asks, lineXStart, options.lineLength, askMaxScale, seriesApi, textRightEdgeX, fontSize);
      });
    }
    /**
     * Implementation of the hit-test method.
     *
     * Since the Market Depth tool is designed to be a non-interactive background layer, 
     * this method always returns `null`. This ensures that mouse clicks pass through 
     * to tools underneath or to the chart's native pan/zoom behavior.
     *
     * @param x - X coordinate.
     * @param y - Y coordinate.
     * @returns Always `null`.
     */
    hitTest(x2, y2) {
      return null;
    }
    /**
     * Scans the provided Bid and Ask arrays to determine the maximum volume at any price level.
     *
     * @param Bids - Array of bid levels.
     * @param Asks - Array of ask levels.
     * @param calcMethod - The method to use ('combined' or 'individual') for determining the max size.
     * @returns An object containing the highest bid, highest ask, and the global maximum.
     * @private
     */
    _calculateHighestTotalSize(Bids, Asks, calcMethod) {
      const bidSizes = Bids.map((b2) => parseFloat(b2.TotalSize || "0"));
      const askSizes = Asks.map((a2) => parseFloat(a2.TotalSize || "0"));
      const highestBid = bidSizes.length > 0 ? Math.max(...bidSizes) : 0;
      const highestAsk = askSizes.length > 0 ? Math.max(...askSizes) : 0;
      const highestCombined = Math.max(highestBid, highestAsk);
      return { highestBid, highestAsk, highestCombined };
    }
    /**
     * The core primitive drawing loop for Bid/Ask levels.
     *
     * **Tutorial Note:**
     * This method is called twice per frame (once for Bids, once for Asks). 
     * For each level, it:
     * 1. Converts the logical `Price` to a screen `Y` coordinate.
     * 2. Calculates the pixel `width` of the bar based on volume.
     * 3. Draws the line segment.
     * 4. Renders the volume string as right-aligned text next to the bar.
     *
     * @param ctx - The canvas rendering context.
     * @param levels - The data levels to draw.
     * @param lineXStart - The screen X-coordinate where bars begin.
     * @param maxLineLength - The pixel width allowed for a "100%" volume bar.
     * @param maxScaleSize - The volume value representing 100% scale.
     * @param seriesApi - Access to coordinate conversion.
     * @param textXEnd - The screen X-coordinate where text labels align.
     * @param fontSize - The font size for labels.
     * @private
     */
    _drawLevels(ctx, levels, lineXStart, maxLineLength, maxScaleSize, seriesApi, textXEnd, fontSize) {
      if (maxScaleSize === 0) return;
      for (const level of levels) {
        const price = parseFloat(level.Price);
        const size2 = parseFloat(level.TotalSize || "0");
        if (!isFinite(price) || !isFinite(size2)) continue;
        const yPos = seriesApi.priceToCoordinate(price);
        if (yPos === null) continue;
        const lineLength = size2 / maxScaleSize * maxLineLength;
        const lineXEnd = lineXStart + lineLength;
        drawSolidLine2(ctx, lineXStart, yPos, lineXEnd, yPos);
        const textValue = size2.toFixed(0);
        const textY = yPos;
        ctx.save();
        ctx.textAlign = "right";
        ctx.textBaseline = "middle";
        ctx.fillText(textValue, textXEnd, textY);
        ctx.restore();
      }
    }
  };

  // upstream/market-depth/src/views/LineToolMarketDepthPaneView.ts
  var LineToolMarketDepthPaneView = class extends LineToolPaneView {
    /**
     * Initializes the Market Depth View.
     *
     * @param source - The specific Market Depth model instance.
     * @param chart - The Chart API.
     * @param series - The Series API.
     */
    constructor(source, chart, series) {
      super(source, chart, series);
      /**
       * Specialized renderer for the Market Depth visualization (Bid/Ask lines and volume text).
       * @protected
       */
      this._marketDepthRenderer = new MarketDepthRenderer();
      /**
       * Standard text renderer used to display an optional label at the tool's anchor point (P0).
       * @protected
       */
      this._anchorLabelRenderer = new TextRenderer(new HitTestResult(1 /* Regular */));
    }
    /**
     * The core update logic.
     *
     * This method synchronizes the tool's state with the rendering pipeline. It performs
     * coordinate conversion for the anchor, runs culling logic, and populates the data 
     * payloads for the specialized depth renderer and the anchor label.
     *
     * @param height - The height of the pane.
     * @param width - The width of the pane.
     * @protected
     * @override
     */
    _updateImpl(height, width) {
      this._invalidated = false;
      const compositeRenderer = this._renderer;
      compositeRenderer.clear();
      const options = this._tool.options();
      if (!options.visible) {
        return;
      }
      const points = this._tool.points();
      if (points.length < 1) {
        return;
      }
      if (this._tool.isCulled()) {
        return;
      }
      const hasScreenPoints = this._updatePoints();
      if (!hasScreenPoints) {
        return;
      }
      const [anchorPoint] = this._points;
      const rawData = deepCopy(options.marketDepth.marketDepthData);
      const timeScale = this._chart.timeScale();
      const timeScaleOptions = timeScale.options();
      const barSpacing = timeScaleOptions.barSpacing;
      const halfBarWidth = barSpacing / 2;
      const dynamicDepthOptions = {
        ...options.marketDepth,
        timestampStartOffset: (options.marketDepth.timestampStartOffset || 0) + halfBarWidth
      };
      const dynamicTextOptions = deepCopy(options.text);
      if (dynamicTextOptions.box?.offset) {
        dynamicTextOptions.box.offset.x += halfBarWidth;
      }
      const marketDepthRendererData = {
        anchorPoint,
        data: rawData,
        // Pass the raw data for the renderer to process
        options: dynamicDepthOptions,
        textOptions: dynamicTextOptions,
        // <-- FIX: Pass the text options to the renderer data
        // Pass necessary axis APIs from the tool's context
        priceScaleApi: this._tool.priceScale(),
        timeScaleApi: this._chart.timeScale(),
        seriesApi: this._tool.getSeries(),
        chartWidth: width
      };
      this._marketDepthRenderer.setData(marketDepthRendererData);
      compositeRenderer.append(this._marketDepthRenderer);
      const textRendererData = {
        points: [anchorPoint, new Point(anchorPoint.x, anchorPoint.y)],
        text: dynamicTextOptions,
        hitTestBackground: false,
        // Label is for display only
        toolDefaultHoverCursor: options.defaultHoverCursor,
        toolDefaultDragCursor: options.defaultDragCursor
      };
      this._anchorLabelRenderer.setData(textRendererData);
      compositeRenderer.append(this._anchorLabelRenderer);
    }
  };

  // upstream/market-depth/src/model/LineToolMarketDepth.ts
  var MarketDepthToolDefaultOptions = {
    visible: true,
    editable: false,
    // PRIMARY BLOCK: Tool is for display only
    defaultHoverCursor: "auto" /* Auto */,
    // Cursor should not indicate a tool that can be selected
    defaultDragCursor: "auto" /* Auto */,
    notEditableCursor: "default" /* Default */,
    // Standard cursor over tool
    showPriceAxisLabels: false,
    showTimeAxisLabels: false,
    priceAxisLabelAlwaysVisible: false,
    timeAxisLabelAlwaysVisible: false,
    // Specific Options for MarketDepthTool
    text: {
      value: "",
      // Simple text for the single anchor point (P0)
      padding: 0,
      wordWrapWidth: 0,
      forceTextAlign: false,
      forceCalculateMaxLineWidth: false,
      alignment: "center" /* Center */,
      font: {
        color: "#ffffff",
        size: 10,
        bold: false,
        italic: false,
        family: "sans-serif"
      },
      box: {
        scale: 1,
        angle: 0,
        alignment: { vertical: "top" /* Top */, horizontal: "left" /* Left */ },
        offset: { x: 5, y: 5 }
        // Offset the anchor label slightly
      }
    },
    marketDepth: {
      lineWidth: 1,
      lineStyle: 0,
      // LineStyle.Solid (0)
      lineOffset: 30,
      lineLength: 300,
      lineBidColor: "rgba(42, 122, 129, 1)",
      // #2a7a81
      lineAskColor: "rgba(210, 73, 73, 1)",
      // #d24949
      totalBidAskCalcMethod: "combined",
      timestampStartOffset: 50,
      marketDepthData: {
        Bids: [],
        Asks: []
      }
    }
  };
  var LineToolMarketDepth = class extends BaseLineTool {
    // Defining feature: 1 point
    /**
     * Initializes the Market Depth tool.
     * 
     * **Tutorial Note on Construction:**
     * 1. **Defaults:** Merges the specialized `MarketDepthToolDefaultOptions`.
     * 2. **Super Call:** Passes `pointsCount: 1` and the 'MarketDepth' type to the core class.
     * 3. **View Assignment:** Assigns `LineToolMarketDepthPaneView`, which coordinates 
     *    the custom rendering of the Bid/Ask data.
     * 
     * @param coreApi - The Core Plugin API instance.
     * @param chart - The Lightweight Charts Chart API.
     * @param series - The Series API this tool is attached to.
     * @param horzScaleBehavior - The horizontal scale behavior for time calculations.
     * @param options - Partial configuration overrides.
     * @param points - Initial points for the tool (usually the anchor location).
     * @param priceAxisLabelStackingManager - The manager for label collision resolution.
     */
    constructor(coreApi, chart, series, horzScaleBehavior, options = {}, points = [], priceAxisLabelStackingManager) {
      const finalOptions = deepCopy(MarketDepthToolDefaultOptions);
      merge(finalOptions, options);
      super(
        coreApi,
        chart,
        series,
        horzScaleBehavior,
        finalOptions,
        points,
        "MarketDepth",
        1,
        // 1-point tool
        priceAxisLabelStackingManager
      );
      /**
       * The unique identifier for this tool type ('MarketDepth').
       * 
       * @override
       */
      this.toolType = "MarketDepth";
      /**
       * Defines the number of anchor points required to draw this tool.
       * 
       * A Market Depth tool uses **1 point** to determine its horizontal position 
       * and starting reference for the depth visualization.
       * 
       * @override
       */
      this.pointsCount = 1;
      this._setPaneViews([new LineToolMarketDepthPaneView(this, this._chart, this._series)]);
      console.log(`MarketDepth Tool created with ID: ${this.id()}`);
    }
    /**
     * Implementation of the hit-testing logic for the tool.
     * 
     * **Architecture Note:**
     * Because this tool is intended to be a read-only data visualization, this method 
     * always returns `null`. This prevents the `InteractionManager` from selecting, 
     * dragging, or otherwise interacting with the depth bars, ensuring they do not 
     * interfere with actual drawing tools or the chart crosshair.
     * 
     * @param x - X coordinate in pixels.
     * @param y - Y coordinate in pixels.
     * @returns Always returns `null` to disable interactivity.
     * @override
     */
    _internalHitTest(x2, y2) {
      return null;
    }
    /**
     * Updates the logical coordinates of the tool's single anchor point.
     * 
     * Although the tool is generally non-editable by the user, this method allows the 
     * developer to programmatically shift the anchor or move the tool across the timeline.
     * 
     * @param index - The index of the point (always 0).
     * @param point - The new logical time and price coordinates.
     * @override
     */
    setPoint(index, point) {
      if (index === 0) {
        this._points[0] = point;
        this._triggerChartUpdate();
      }
    }
    /**
     * Determines if the tool has been fully created.
     * 
     * For a single-point visualization like Market Depth, the tool is considered 
     * "finished" as soon as the anchor point is defined.
     * 
     * @returns `true` if the tool has at least one point.
     * @override
     */
    isFinished() {
      return this._points.length >= this.pointsCount;
    }
    /**
     * Calculates the Market Depth tool's visibility based on its single anchor point.
     * 
     * ### Tutorial Note on Market Depth Culling
     * This visualization is anchored to a specific timestamp (P0). This method 
     * uses the core culling engine to determine if that anchor point is within 
     * the visible range of the chart.
     * 
     * Moving this check to the Model ensures that the View skips the heavy 
     * lifting of processing large Bid/Ask arrays if the tool is off-screen.
     * 
     * @protected
     * @override
     */
    updateCullingState() {
      const points = this.points();
      const cullingState = getToolCullingState(points, this);
      this._setIsCulled(cullingState !== "visible" /* Visible */);
    }
  };

  // src/engine.ts
  function registerAllTools(plugin) {
    registerLinesPlugin(plugin);
    plugin.registerLineTool("Brush", LineToolBrush);
    plugin.registerLineTool("Highlighter", LineToolHighlighter);
    plugin.registerLineTool("Rectangle", LineToolRectangle);
    plugin.registerLineTool("Circle", LineToolCircle);
    plugin.registerLineTool("Triangle", LineToolTriangle);
    plugin.registerLineTool("Path", LineToolPath);
    plugin.registerLineTool("ParallelChannel", LineToolParallelChannel);
    plugin.registerLineTool("FibRetracement", LineToolFibRetracement);
    plugin.registerLineTool("PriceRange", LineToolPriceRange);
    plugin.registerLineTool("LongShortPosition", LineToolLongShortPosition);
    plugin.registerLineTool("Text", LineToolText);
    plugin.registerLineTool("MarketDepth", LineToolMarketDepth);
  }
  var drawingToolCount = 21;
  return __toCommonJS(engine_exports);
})();
//# sourceMappingURL=engine.js.map
