(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __esm = (fn, res, err) => function __init() {
    if (err) throw err[0];
    try {
      return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
    } catch (e) {
      throw err = [e], e;
    }
  };
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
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
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // node_modules/leaflet/dist/leaflet-src.js
  var require_leaflet_src = __commonJS({
    "node_modules/leaflet/dist/leaflet-src.js"(exports, module) {
      (function(global2, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(exports) : typeof define === "function" && define.amd ? define(["exports"], factory) : (global2 = typeof globalThis !== "undefined" ? globalThis : global2 || self, factory(global2.leaflet = {}));
      })(exports, (function(exports2) {
        "use strict";
        var version = "1.9.4";
        function extend(dest) {
          var i, j, len, src;
          for (j = 1, len = arguments.length; j < len; j++) {
            src = arguments[j];
            for (i in src) {
              dest[i] = src[i];
            }
          }
          return dest;
        }
        var create$2 = Object.create || /* @__PURE__ */ (function() {
          function F() {
          }
          return function(proto) {
            F.prototype = proto;
            return new F();
          };
        })();
        function bind(fn, obj) {
          var slice = Array.prototype.slice;
          if (fn.bind) {
            return fn.bind.apply(fn, slice.call(arguments, 1));
          }
          var args = slice.call(arguments, 2);
          return function() {
            return fn.apply(obj, args.length ? args.concat(slice.call(arguments)) : arguments);
          };
        }
        var lastId = 0;
        function stamp(obj) {
          if (!("_leaflet_id" in obj)) {
            obj["_leaflet_id"] = ++lastId;
          }
          return obj._leaflet_id;
        }
        function throttle(fn, time, context) {
          var lock, args, wrapperFn, later;
          later = function() {
            lock = false;
            if (args) {
              wrapperFn.apply(context, args);
              args = false;
            }
          };
          wrapperFn = function() {
            if (lock) {
              args = arguments;
            } else {
              fn.apply(context, arguments);
              setTimeout(later, time);
              lock = true;
            }
          };
          return wrapperFn;
        }
        function wrapNum(x, range, includeMax) {
          var max = range[1], min = range[0], d = max - min;
          return x === max && includeMax ? x : ((x - min) % d + d) % d + min;
        }
        function falseFn() {
          return false;
        }
        function formatNum(num, precision) {
          if (precision === false) {
            return num;
          }
          var pow = Math.pow(10, precision === void 0 ? 6 : precision);
          return Math.round(num * pow) / pow;
        }
        function trim(str) {
          return str.trim ? str.trim() : str.replace(/^\s+|\s+$/g, "");
        }
        function splitWords(str) {
          return trim(str).split(/\s+/);
        }
        function setOptions(obj, options) {
          if (!Object.prototype.hasOwnProperty.call(obj, "options")) {
            obj.options = obj.options ? create$2(obj.options) : {};
          }
          for (var i in options) {
            obj.options[i] = options[i];
          }
          return obj.options;
        }
        function getParamString(obj, existingUrl, uppercase) {
          var params = [];
          for (var i in obj) {
            params.push(encodeURIComponent(uppercase ? i.toUpperCase() : i) + "=" + encodeURIComponent(obj[i]));
          }
          return (!existingUrl || existingUrl.indexOf("?") === -1 ? "?" : "&") + params.join("&");
        }
        var templateRe = /\{ *([\w_ -]+) *\}/g;
        function template(str, data) {
          return str.replace(templateRe, function(str2, key) {
            var value = data[key];
            if (value === void 0) {
              throw new Error("No value provided for variable " + str2);
            } else if (typeof value === "function") {
              value = value(data);
            }
            return value;
          });
        }
        var isArray = Array.isArray || function(obj) {
          return Object.prototype.toString.call(obj) === "[object Array]";
        };
        function indexOf(array, el) {
          for (var i = 0; i < array.length; i++) {
            if (array[i] === el) {
              return i;
            }
          }
          return -1;
        }
        var emptyImageUrl = "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";
        function getPrefixed(name) {
          return window["webkit" + name] || window["moz" + name] || window["ms" + name];
        }
        var lastTime = 0;
        function timeoutDefer(fn) {
          var time = +/* @__PURE__ */ new Date(), timeToCall = Math.max(0, 16 - (time - lastTime));
          lastTime = time + timeToCall;
          return window.setTimeout(fn, timeToCall);
        }
        var requestFn = window.requestAnimationFrame || getPrefixed("RequestAnimationFrame") || timeoutDefer;
        var cancelFn = window.cancelAnimationFrame || getPrefixed("CancelAnimationFrame") || getPrefixed("CancelRequestAnimationFrame") || function(id) {
          window.clearTimeout(id);
        };
        function requestAnimFrame(fn, context, immediate) {
          if (immediate && requestFn === timeoutDefer) {
            fn.call(context);
          } else {
            return requestFn.call(window, bind(fn, context));
          }
        }
        function cancelAnimFrame(id) {
          if (id) {
            cancelFn.call(window, id);
          }
        }
        var Util = {
          __proto__: null,
          extend,
          create: create$2,
          bind,
          get lastId() {
            return lastId;
          },
          stamp,
          throttle,
          wrapNum,
          falseFn,
          formatNum,
          trim,
          splitWords,
          setOptions,
          getParamString,
          template,
          isArray,
          indexOf,
          emptyImageUrl,
          requestFn,
          cancelFn,
          requestAnimFrame,
          cancelAnimFrame
        };
        function Class() {
        }
        Class.extend = function(props) {
          var NewClass = function() {
            setOptions(this);
            if (this.initialize) {
              this.initialize.apply(this, arguments);
            }
            this.callInitHooks();
          };
          var parentProto = NewClass.__super__ = this.prototype;
          var proto = create$2(parentProto);
          proto.constructor = NewClass;
          NewClass.prototype = proto;
          for (var i in this) {
            if (Object.prototype.hasOwnProperty.call(this, i) && i !== "prototype" && i !== "__super__") {
              NewClass[i] = this[i];
            }
          }
          if (props.statics) {
            extend(NewClass, props.statics);
          }
          if (props.includes) {
            checkDeprecatedMixinEvents(props.includes);
            extend.apply(null, [proto].concat(props.includes));
          }
          extend(proto, props);
          delete proto.statics;
          delete proto.includes;
          if (proto.options) {
            proto.options = parentProto.options ? create$2(parentProto.options) : {};
            extend(proto.options, props.options);
          }
          proto._initHooks = [];
          proto.callInitHooks = function() {
            if (this._initHooksCalled) {
              return;
            }
            if (parentProto.callInitHooks) {
              parentProto.callInitHooks.call(this);
            }
            this._initHooksCalled = true;
            for (var i2 = 0, len = proto._initHooks.length; i2 < len; i2++) {
              proto._initHooks[i2].call(this);
            }
          };
          return NewClass;
        };
        Class.include = function(props) {
          var parentOptions = this.prototype.options;
          extend(this.prototype, props);
          if (props.options) {
            this.prototype.options = parentOptions;
            this.mergeOptions(props.options);
          }
          return this;
        };
        Class.mergeOptions = function(options) {
          extend(this.prototype.options, options);
          return this;
        };
        Class.addInitHook = function(fn) {
          var args = Array.prototype.slice.call(arguments, 1);
          var init = typeof fn === "function" ? fn : function() {
            this[fn].apply(this, args);
          };
          this.prototype._initHooks = this.prototype._initHooks || [];
          this.prototype._initHooks.push(init);
          return this;
        };
        function checkDeprecatedMixinEvents(includes) {
          if (typeof L === "undefined" || !L || !L.Mixin) {
            return;
          }
          includes = isArray(includes) ? includes : [includes];
          for (var i = 0; i < includes.length; i++) {
            if (includes[i] === L.Mixin.Events) {
              console.warn("Deprecated include of L.Mixin.Events: this property will be removed in future releases, please inherit from L.Evented instead.", new Error().stack);
            }
          }
        }
        var Events = {
          /* @method on(type: String, fn: Function, context?: Object): this
           * Adds a listener function (`fn`) to a particular event type of the object. You can optionally specify the context of the listener (object the this keyword will point to). You can also pass several space-separated types (e.g. `'click dblclick'`).
           *
           * @alternative
           * @method on(eventMap: Object): this
           * Adds a set of type/listener pairs, e.g. `{click: onClick, mousemove: onMouseMove}`
           */
          on: function(types, fn, context) {
            if (typeof types === "object") {
              for (var type in types) {
                this._on(type, types[type], fn);
              }
            } else {
              types = splitWords(types);
              for (var i = 0, len = types.length; i < len; i++) {
                this._on(types[i], fn, context);
              }
            }
            return this;
          },
          /* @method off(type: String, fn?: Function, context?: Object): this
           * Removes a previously added listener function. If no function is specified, it will remove all the listeners of that particular event from the object. Note that if you passed a custom context to `on`, you must pass the same context to `off` in order to remove the listener.
           *
           * @alternative
           * @method off(eventMap: Object): this
           * Removes a set of type/listener pairs.
           *
           * @alternative
           * @method off: this
           * Removes all listeners to all events on the object. This includes implicitly attached events.
           */
          off: function(types, fn, context) {
            if (!arguments.length) {
              delete this._events;
            } else if (typeof types === "object") {
              for (var type in types) {
                this._off(type, types[type], fn);
              }
            } else {
              types = splitWords(types);
              var removeAll = arguments.length === 1;
              for (var i = 0, len = types.length; i < len; i++) {
                if (removeAll) {
                  this._off(types[i]);
                } else {
                  this._off(types[i], fn, context);
                }
              }
            }
            return this;
          },
          // attach listener (without syntactic sugar now)
          _on: function(type, fn, context, _once) {
            if (typeof fn !== "function") {
              console.warn("wrong listener type: " + typeof fn);
              return;
            }
            if (this._listens(type, fn, context) !== false) {
              return;
            }
            if (context === this) {
              context = void 0;
            }
            var newListener = { fn, ctx: context };
            if (_once) {
              newListener.once = true;
            }
            this._events = this._events || {};
            this._events[type] = this._events[type] || [];
            this._events[type].push(newListener);
          },
          _off: function(type, fn, context) {
            var listeners, i, len;
            if (!this._events) {
              return;
            }
            listeners = this._events[type];
            if (!listeners) {
              return;
            }
            if (arguments.length === 1) {
              if (this._firingCount) {
                for (i = 0, len = listeners.length; i < len; i++) {
                  listeners[i].fn = falseFn;
                }
              }
              delete this._events[type];
              return;
            }
            if (typeof fn !== "function") {
              console.warn("wrong listener type: " + typeof fn);
              return;
            }
            var index2 = this._listens(type, fn, context);
            if (index2 !== false) {
              var listener = listeners[index2];
              if (this._firingCount) {
                listener.fn = falseFn;
                this._events[type] = listeners = listeners.slice();
              }
              listeners.splice(index2, 1);
            }
          },
          // @method fire(type: String, data?: Object, propagate?: Boolean): this
          // Fires an event of the specified type. You can optionally provide a data
          // object — the first argument of the listener function will contain its
          // properties. The event can optionally be propagated to event parents.
          fire: function(type, data, propagate) {
            if (!this.listens(type, propagate)) {
              return this;
            }
            var event = extend({}, data, {
              type,
              target: this,
              sourceTarget: data && data.sourceTarget || this
            });
            if (this._events) {
              var listeners = this._events[type];
              if (listeners) {
                this._firingCount = this._firingCount + 1 || 1;
                for (var i = 0, len = listeners.length; i < len; i++) {
                  var l = listeners[i];
                  var fn = l.fn;
                  if (l.once) {
                    this.off(type, fn, l.ctx);
                  }
                  fn.call(l.ctx || this, event);
                }
                this._firingCount--;
              }
            }
            if (propagate) {
              this._propagateEvent(event);
            }
            return this;
          },
          // @method listens(type: String, propagate?: Boolean): Boolean
          // @method listens(type: String, fn: Function, context?: Object, propagate?: Boolean): Boolean
          // Returns `true` if a particular event type has any listeners attached to it.
          // The verification can optionally be propagated, it will return `true` if parents have the listener attached to it.
          listens: function(type, fn, context, propagate) {
            if (typeof type !== "string") {
              console.warn('"string" type argument expected');
            }
            var _fn = fn;
            if (typeof fn !== "function") {
              propagate = !!fn;
              _fn = void 0;
              context = void 0;
            }
            var listeners = this._events && this._events[type];
            if (listeners && listeners.length) {
              if (this._listens(type, _fn, context) !== false) {
                return true;
              }
            }
            if (propagate) {
              for (var id in this._eventParents) {
                if (this._eventParents[id].listens(type, fn, context, propagate)) {
                  return true;
                }
              }
            }
            return false;
          },
          // returns the index (number) or false
          _listens: function(type, fn, context) {
            if (!this._events) {
              return false;
            }
            var listeners = this._events[type] || [];
            if (!fn) {
              return !!listeners.length;
            }
            if (context === this) {
              context = void 0;
            }
            for (var i = 0, len = listeners.length; i < len; i++) {
              if (listeners[i].fn === fn && listeners[i].ctx === context) {
                return i;
              }
            }
            return false;
          },
          // @method once(…): this
          // Behaves as [`on(…)`](#evented-on), except the listener will only get fired once and then removed.
          once: function(types, fn, context) {
            if (typeof types === "object") {
              for (var type in types) {
                this._on(type, types[type], fn, true);
              }
            } else {
              types = splitWords(types);
              for (var i = 0, len = types.length; i < len; i++) {
                this._on(types[i], fn, context, true);
              }
            }
            return this;
          },
          // @method addEventParent(obj: Evented): this
          // Adds an event parent - an `Evented` that will receive propagated events
          addEventParent: function(obj) {
            this._eventParents = this._eventParents || {};
            this._eventParents[stamp(obj)] = obj;
            return this;
          },
          // @method removeEventParent(obj: Evented): this
          // Removes an event parent, so it will stop receiving propagated events
          removeEventParent: function(obj) {
            if (this._eventParents) {
              delete this._eventParents[stamp(obj)];
            }
            return this;
          },
          _propagateEvent: function(e) {
            for (var id in this._eventParents) {
              this._eventParents[id].fire(e.type, extend({
                layer: e.target,
                propagatedFrom: e.target
              }, e), true);
            }
          }
        };
        Events.addEventListener = Events.on;
        Events.removeEventListener = Events.clearAllEventListeners = Events.off;
        Events.addOneTimeEventListener = Events.once;
        Events.fireEvent = Events.fire;
        Events.hasEventListeners = Events.listens;
        var Evented = Class.extend(Events);
        function Point(x, y, round) {
          this.x = round ? Math.round(x) : x;
          this.y = round ? Math.round(y) : y;
        }
        var trunc = Math.trunc || function(v) {
          return v > 0 ? Math.floor(v) : Math.ceil(v);
        };
        Point.prototype = {
          // @method clone(): Point
          // Returns a copy of the current point.
          clone: function() {
            return new Point(this.x, this.y);
          },
          // @method add(otherPoint: Point): Point
          // Returns the result of addition of the current and the given points.
          add: function(point) {
            return this.clone()._add(toPoint(point));
          },
          _add: function(point) {
            this.x += point.x;
            this.y += point.y;
            return this;
          },
          // @method subtract(otherPoint: Point): Point
          // Returns the result of subtraction of the given point from the current.
          subtract: function(point) {
            return this.clone()._subtract(toPoint(point));
          },
          _subtract: function(point) {
            this.x -= point.x;
            this.y -= point.y;
            return this;
          },
          // @method divideBy(num: Number): Point
          // Returns the result of division of the current point by the given number.
          divideBy: function(num) {
            return this.clone()._divideBy(num);
          },
          _divideBy: function(num) {
            this.x /= num;
            this.y /= num;
            return this;
          },
          // @method multiplyBy(num: Number): Point
          // Returns the result of multiplication of the current point by the given number.
          multiplyBy: function(num) {
            return this.clone()._multiplyBy(num);
          },
          _multiplyBy: function(num) {
            this.x *= num;
            this.y *= num;
            return this;
          },
          // @method scaleBy(scale: Point): Point
          // Multiply each coordinate of the current point by each coordinate of
          // `scale`. In linear algebra terms, multiply the point by the
          // [scaling matrix](https://en.wikipedia.org/wiki/Scaling_%28geometry%29#Matrix_representation)
          // defined by `scale`.
          scaleBy: function(point) {
            return new Point(this.x * point.x, this.y * point.y);
          },
          // @method unscaleBy(scale: Point): Point
          // Inverse of `scaleBy`. Divide each coordinate of the current point by
          // each coordinate of `scale`.
          unscaleBy: function(point) {
            return new Point(this.x / point.x, this.y / point.y);
          },
          // @method round(): Point
          // Returns a copy of the current point with rounded coordinates.
          round: function() {
            return this.clone()._round();
          },
          _round: function() {
            this.x = Math.round(this.x);
            this.y = Math.round(this.y);
            return this;
          },
          // @method floor(): Point
          // Returns a copy of the current point with floored coordinates (rounded down).
          floor: function() {
            return this.clone()._floor();
          },
          _floor: function() {
            this.x = Math.floor(this.x);
            this.y = Math.floor(this.y);
            return this;
          },
          // @method ceil(): Point
          // Returns a copy of the current point with ceiled coordinates (rounded up).
          ceil: function() {
            return this.clone()._ceil();
          },
          _ceil: function() {
            this.x = Math.ceil(this.x);
            this.y = Math.ceil(this.y);
            return this;
          },
          // @method trunc(): Point
          // Returns a copy of the current point with truncated coordinates (rounded towards zero).
          trunc: function() {
            return this.clone()._trunc();
          },
          _trunc: function() {
            this.x = trunc(this.x);
            this.y = trunc(this.y);
            return this;
          },
          // @method distanceTo(otherPoint: Point): Number
          // Returns the cartesian distance between the current and the given points.
          distanceTo: function(point) {
            point = toPoint(point);
            var x = point.x - this.x, y = point.y - this.y;
            return Math.sqrt(x * x + y * y);
          },
          // @method equals(otherPoint: Point): Boolean
          // Returns `true` if the given point has the same coordinates.
          equals: function(point) {
            point = toPoint(point);
            return point.x === this.x && point.y === this.y;
          },
          // @method contains(otherPoint: Point): Boolean
          // Returns `true` if both coordinates of the given point are less than the corresponding current point coordinates (in absolute values).
          contains: function(point) {
            point = toPoint(point);
            return Math.abs(point.x) <= Math.abs(this.x) && Math.abs(point.y) <= Math.abs(this.y);
          },
          // @method toString(): String
          // Returns a string representation of the point for debugging purposes.
          toString: function() {
            return "Point(" + formatNum(this.x) + ", " + formatNum(this.y) + ")";
          }
        };
        function toPoint(x, y, round) {
          if (x instanceof Point) {
            return x;
          }
          if (isArray(x)) {
            return new Point(x[0], x[1]);
          }
          if (x === void 0 || x === null) {
            return x;
          }
          if (typeof x === "object" && "x" in x && "y" in x) {
            return new Point(x.x, x.y);
          }
          return new Point(x, y, round);
        }
        function Bounds(a, b) {
          if (!a) {
            return;
          }
          var points = b ? [a, b] : a;
          for (var i = 0, len = points.length; i < len; i++) {
            this.extend(points[i]);
          }
        }
        Bounds.prototype = {
          // @method extend(point: Point): this
          // Extends the bounds to contain the given point.
          // @alternative
          // @method extend(otherBounds: Bounds): this
          // Extend the bounds to contain the given bounds
          extend: function(obj) {
            var min2, max2;
            if (!obj) {
              return this;
            }
            if (obj instanceof Point || typeof obj[0] === "number" || "x" in obj) {
              min2 = max2 = toPoint(obj);
            } else {
              obj = toBounds(obj);
              min2 = obj.min;
              max2 = obj.max;
              if (!min2 || !max2) {
                return this;
              }
            }
            if (!this.min && !this.max) {
              this.min = min2.clone();
              this.max = max2.clone();
            } else {
              this.min.x = Math.min(min2.x, this.min.x);
              this.max.x = Math.max(max2.x, this.max.x);
              this.min.y = Math.min(min2.y, this.min.y);
              this.max.y = Math.max(max2.y, this.max.y);
            }
            return this;
          },
          // @method getCenter(round?: Boolean): Point
          // Returns the center point of the bounds.
          getCenter: function(round) {
            return toPoint(
              (this.min.x + this.max.x) / 2,
              (this.min.y + this.max.y) / 2,
              round
            );
          },
          // @method getBottomLeft(): Point
          // Returns the bottom-left point of the bounds.
          getBottomLeft: function() {
            return toPoint(this.min.x, this.max.y);
          },
          // @method getTopRight(): Point
          // Returns the top-right point of the bounds.
          getTopRight: function() {
            return toPoint(this.max.x, this.min.y);
          },
          // @method getTopLeft(): Point
          // Returns the top-left point of the bounds (i.e. [`this.min`](#bounds-min)).
          getTopLeft: function() {
            return this.min;
          },
          // @method getBottomRight(): Point
          // Returns the bottom-right point of the bounds (i.e. [`this.max`](#bounds-max)).
          getBottomRight: function() {
            return this.max;
          },
          // @method getSize(): Point
          // Returns the size of the given bounds
          getSize: function() {
            return this.max.subtract(this.min);
          },
          // @method contains(otherBounds: Bounds): Boolean
          // Returns `true` if the rectangle contains the given one.
          // @alternative
          // @method contains(point: Point): Boolean
          // Returns `true` if the rectangle contains the given point.
          contains: function(obj) {
            var min, max;
            if (typeof obj[0] === "number" || obj instanceof Point) {
              obj = toPoint(obj);
            } else {
              obj = toBounds(obj);
            }
            if (obj instanceof Bounds) {
              min = obj.min;
              max = obj.max;
            } else {
              min = max = obj;
            }
            return min.x >= this.min.x && max.x <= this.max.x && min.y >= this.min.y && max.y <= this.max.y;
          },
          // @method intersects(otherBounds: Bounds): Boolean
          // Returns `true` if the rectangle intersects the given bounds. Two bounds
          // intersect if they have at least one point in common.
          intersects: function(bounds) {
            bounds = toBounds(bounds);
            var min = this.min, max = this.max, min2 = bounds.min, max2 = bounds.max, xIntersects = max2.x >= min.x && min2.x <= max.x, yIntersects = max2.y >= min.y && min2.y <= max.y;
            return xIntersects && yIntersects;
          },
          // @method overlaps(otherBounds: Bounds): Boolean
          // Returns `true` if the rectangle overlaps the given bounds. Two bounds
          // overlap if their intersection is an area.
          overlaps: function(bounds) {
            bounds = toBounds(bounds);
            var min = this.min, max = this.max, min2 = bounds.min, max2 = bounds.max, xOverlaps = max2.x > min.x && min2.x < max.x, yOverlaps = max2.y > min.y && min2.y < max.y;
            return xOverlaps && yOverlaps;
          },
          // @method isValid(): Boolean
          // Returns `true` if the bounds are properly initialized.
          isValid: function() {
            return !!(this.min && this.max);
          },
          // @method pad(bufferRatio: Number): Bounds
          // Returns bounds created by extending or retracting the current bounds by a given ratio in each direction.
          // For example, a ratio of 0.5 extends the bounds by 50% in each direction.
          // Negative values will retract the bounds.
          pad: function(bufferRatio) {
            var min = this.min, max = this.max, heightBuffer = Math.abs(min.x - max.x) * bufferRatio, widthBuffer = Math.abs(min.y - max.y) * bufferRatio;
            return toBounds(
              toPoint(min.x - heightBuffer, min.y - widthBuffer),
              toPoint(max.x + heightBuffer, max.y + widthBuffer)
            );
          },
          // @method equals(otherBounds: Bounds): Boolean
          // Returns `true` if the rectangle is equivalent to the given bounds.
          equals: function(bounds) {
            if (!bounds) {
              return false;
            }
            bounds = toBounds(bounds);
            return this.min.equals(bounds.getTopLeft()) && this.max.equals(bounds.getBottomRight());
          }
        };
        function toBounds(a, b) {
          if (!a || a instanceof Bounds) {
            return a;
          }
          return new Bounds(a, b);
        }
        function LatLngBounds(corner1, corner2) {
          if (!corner1) {
            return;
          }
          var latlngs = corner2 ? [corner1, corner2] : corner1;
          for (var i = 0, len = latlngs.length; i < len; i++) {
            this.extend(latlngs[i]);
          }
        }
        LatLngBounds.prototype = {
          // @method extend(latlng: LatLng): this
          // Extend the bounds to contain the given point
          // @alternative
          // @method extend(otherBounds: LatLngBounds): this
          // Extend the bounds to contain the given bounds
          extend: function(obj) {
            var sw = this._southWest, ne = this._northEast, sw2, ne2;
            if (obj instanceof LatLng) {
              sw2 = obj;
              ne2 = obj;
            } else if (obj instanceof LatLngBounds) {
              sw2 = obj._southWest;
              ne2 = obj._northEast;
              if (!sw2 || !ne2) {
                return this;
              }
            } else {
              return obj ? this.extend(toLatLng(obj) || toLatLngBounds(obj)) : this;
            }
            if (!sw && !ne) {
              this._southWest = new LatLng(sw2.lat, sw2.lng);
              this._northEast = new LatLng(ne2.lat, ne2.lng);
            } else {
              sw.lat = Math.min(sw2.lat, sw.lat);
              sw.lng = Math.min(sw2.lng, sw.lng);
              ne.lat = Math.max(ne2.lat, ne.lat);
              ne.lng = Math.max(ne2.lng, ne.lng);
            }
            return this;
          },
          // @method pad(bufferRatio: Number): LatLngBounds
          // Returns bounds created by extending or retracting the current bounds by a given ratio in each direction.
          // For example, a ratio of 0.5 extends the bounds by 50% in each direction.
          // Negative values will retract the bounds.
          pad: function(bufferRatio) {
            var sw = this._southWest, ne = this._northEast, heightBuffer = Math.abs(sw.lat - ne.lat) * bufferRatio, widthBuffer = Math.abs(sw.lng - ne.lng) * bufferRatio;
            return new LatLngBounds(
              new LatLng(sw.lat - heightBuffer, sw.lng - widthBuffer),
              new LatLng(ne.lat + heightBuffer, ne.lng + widthBuffer)
            );
          },
          // @method getCenter(): LatLng
          // Returns the center point of the bounds.
          getCenter: function() {
            return new LatLng(
              (this._southWest.lat + this._northEast.lat) / 2,
              (this._southWest.lng + this._northEast.lng) / 2
            );
          },
          // @method getSouthWest(): LatLng
          // Returns the south-west point of the bounds.
          getSouthWest: function() {
            return this._southWest;
          },
          // @method getNorthEast(): LatLng
          // Returns the north-east point of the bounds.
          getNorthEast: function() {
            return this._northEast;
          },
          // @method getNorthWest(): LatLng
          // Returns the north-west point of the bounds.
          getNorthWest: function() {
            return new LatLng(this.getNorth(), this.getWest());
          },
          // @method getSouthEast(): LatLng
          // Returns the south-east point of the bounds.
          getSouthEast: function() {
            return new LatLng(this.getSouth(), this.getEast());
          },
          // @method getWest(): Number
          // Returns the west longitude of the bounds
          getWest: function() {
            return this._southWest.lng;
          },
          // @method getSouth(): Number
          // Returns the south latitude of the bounds
          getSouth: function() {
            return this._southWest.lat;
          },
          // @method getEast(): Number
          // Returns the east longitude of the bounds
          getEast: function() {
            return this._northEast.lng;
          },
          // @method getNorth(): Number
          // Returns the north latitude of the bounds
          getNorth: function() {
            return this._northEast.lat;
          },
          // @method contains(otherBounds: LatLngBounds): Boolean
          // Returns `true` if the rectangle contains the given one.
          // @alternative
          // @method contains (latlng: LatLng): Boolean
          // Returns `true` if the rectangle contains the given point.
          contains: function(obj) {
            if (typeof obj[0] === "number" || obj instanceof LatLng || "lat" in obj) {
              obj = toLatLng(obj);
            } else {
              obj = toLatLngBounds(obj);
            }
            var sw = this._southWest, ne = this._northEast, sw2, ne2;
            if (obj instanceof LatLngBounds) {
              sw2 = obj.getSouthWest();
              ne2 = obj.getNorthEast();
            } else {
              sw2 = ne2 = obj;
            }
            return sw2.lat >= sw.lat && ne2.lat <= ne.lat && sw2.lng >= sw.lng && ne2.lng <= ne.lng;
          },
          // @method intersects(otherBounds: LatLngBounds): Boolean
          // Returns `true` if the rectangle intersects the given bounds. Two bounds intersect if they have at least one point in common.
          intersects: function(bounds) {
            bounds = toLatLngBounds(bounds);
            var sw = this._southWest, ne = this._northEast, sw2 = bounds.getSouthWest(), ne2 = bounds.getNorthEast(), latIntersects = ne2.lat >= sw.lat && sw2.lat <= ne.lat, lngIntersects = ne2.lng >= sw.lng && sw2.lng <= ne.lng;
            return latIntersects && lngIntersects;
          },
          // @method overlaps(otherBounds: LatLngBounds): Boolean
          // Returns `true` if the rectangle overlaps the given bounds. Two bounds overlap if their intersection is an area.
          overlaps: function(bounds) {
            bounds = toLatLngBounds(bounds);
            var sw = this._southWest, ne = this._northEast, sw2 = bounds.getSouthWest(), ne2 = bounds.getNorthEast(), latOverlaps = ne2.lat > sw.lat && sw2.lat < ne.lat, lngOverlaps = ne2.lng > sw.lng && sw2.lng < ne.lng;
            return latOverlaps && lngOverlaps;
          },
          // @method toBBoxString(): String
          // Returns a string with bounding box coordinates in a 'southwest_lng,southwest_lat,northeast_lng,northeast_lat' format. Useful for sending requests to web services that return geo data.
          toBBoxString: function() {
            return [this.getWest(), this.getSouth(), this.getEast(), this.getNorth()].join(",");
          },
          // @method equals(otherBounds: LatLngBounds, maxMargin?: Number): Boolean
          // Returns `true` if the rectangle is equivalent (within a small margin of error) to the given bounds. The margin of error can be overridden by setting `maxMargin` to a small number.
          equals: function(bounds, maxMargin) {
            if (!bounds) {
              return false;
            }
            bounds = toLatLngBounds(bounds);
            return this._southWest.equals(bounds.getSouthWest(), maxMargin) && this._northEast.equals(bounds.getNorthEast(), maxMargin);
          },
          // @method isValid(): Boolean
          // Returns `true` if the bounds are properly initialized.
          isValid: function() {
            return !!(this._southWest && this._northEast);
          }
        };
        function toLatLngBounds(a, b) {
          if (a instanceof LatLngBounds) {
            return a;
          }
          return new LatLngBounds(a, b);
        }
        function LatLng(lat, lng, alt) {
          if (isNaN(lat) || isNaN(lng)) {
            throw new Error("Invalid LatLng object: (" + lat + ", " + lng + ")");
          }
          this.lat = +lat;
          this.lng = +lng;
          if (alt !== void 0) {
            this.alt = +alt;
          }
        }
        LatLng.prototype = {
          // @method equals(otherLatLng: LatLng, maxMargin?: Number): Boolean
          // Returns `true` if the given `LatLng` point is at the same position (within a small margin of error). The margin of error can be overridden by setting `maxMargin` to a small number.
          equals: function(obj, maxMargin) {
            if (!obj) {
              return false;
            }
            obj = toLatLng(obj);
            var margin = Math.max(
              Math.abs(this.lat - obj.lat),
              Math.abs(this.lng - obj.lng)
            );
            return margin <= (maxMargin === void 0 ? 1e-9 : maxMargin);
          },
          // @method toString(): String
          // Returns a string representation of the point (for debugging purposes).
          toString: function(precision) {
            return "LatLng(" + formatNum(this.lat, precision) + ", " + formatNum(this.lng, precision) + ")";
          },
          // @method distanceTo(otherLatLng: LatLng): Number
          // Returns the distance (in meters) to the given `LatLng` calculated using the [Spherical Law of Cosines](https://en.wikipedia.org/wiki/Spherical_law_of_cosines).
          distanceTo: function(other) {
            return Earth.distance(this, toLatLng(other));
          },
          // @method wrap(): LatLng
          // Returns a new `LatLng` object with the longitude wrapped so it's always between -180 and +180 degrees.
          wrap: function() {
            return Earth.wrapLatLng(this);
          },
          // @method toBounds(sizeInMeters: Number): LatLngBounds
          // Returns a new `LatLngBounds` object in which each boundary is `sizeInMeters/2` meters apart from the `LatLng`.
          toBounds: function(sizeInMeters) {
            var latAccuracy = 180 * sizeInMeters / 40075017, lngAccuracy = latAccuracy / Math.cos(Math.PI / 180 * this.lat);
            return toLatLngBounds(
              [this.lat - latAccuracy, this.lng - lngAccuracy],
              [this.lat + latAccuracy, this.lng + lngAccuracy]
            );
          },
          clone: function() {
            return new LatLng(this.lat, this.lng, this.alt);
          }
        };
        function toLatLng(a, b, c) {
          if (a instanceof LatLng) {
            return a;
          }
          if (isArray(a) && typeof a[0] !== "object") {
            if (a.length === 3) {
              return new LatLng(a[0], a[1], a[2]);
            }
            if (a.length === 2) {
              return new LatLng(a[0], a[1]);
            }
            return null;
          }
          if (a === void 0 || a === null) {
            return a;
          }
          if (typeof a === "object" && "lat" in a) {
            return new LatLng(a.lat, "lng" in a ? a.lng : a.lon, a.alt);
          }
          if (b === void 0) {
            return null;
          }
          return new LatLng(a, b, c);
        }
        var CRS = {
          // @method latLngToPoint(latlng: LatLng, zoom: Number): Point
          // Projects geographical coordinates into pixel coordinates for a given zoom.
          latLngToPoint: function(latlng, zoom2) {
            var projectedPoint = this.projection.project(latlng), scale2 = this.scale(zoom2);
            return this.transformation._transform(projectedPoint, scale2);
          },
          // @method pointToLatLng(point: Point, zoom: Number): LatLng
          // The inverse of `latLngToPoint`. Projects pixel coordinates on a given
          // zoom into geographical coordinates.
          pointToLatLng: function(point, zoom2) {
            var scale2 = this.scale(zoom2), untransformedPoint = this.transformation.untransform(point, scale2);
            return this.projection.unproject(untransformedPoint);
          },
          // @method project(latlng: LatLng): Point
          // Projects geographical coordinates into coordinates in units accepted for
          // this CRS (e.g. meters for EPSG:3857, for passing it to WMS services).
          project: function(latlng) {
            return this.projection.project(latlng);
          },
          // @method unproject(point: Point): LatLng
          // Given a projected coordinate returns the corresponding LatLng.
          // The inverse of `project`.
          unproject: function(point) {
            return this.projection.unproject(point);
          },
          // @method scale(zoom: Number): Number
          // Returns the scale used when transforming projected coordinates into
          // pixel coordinates for a particular zoom. For example, it returns
          // `256 * 2^zoom` for Mercator-based CRS.
          scale: function(zoom2) {
            return 256 * Math.pow(2, zoom2);
          },
          // @method zoom(scale: Number): Number
          // Inverse of `scale()`, returns the zoom level corresponding to a scale
          // factor of `scale`.
          zoom: function(scale2) {
            return Math.log(scale2 / 256) / Math.LN2;
          },
          // @method getProjectedBounds(zoom: Number): Bounds
          // Returns the projection's bounds scaled and transformed for the provided `zoom`.
          getProjectedBounds: function(zoom2) {
            if (this.infinite) {
              return null;
            }
            var b = this.projection.bounds, s2 = this.scale(zoom2), min = this.transformation.transform(b.min, s2), max = this.transformation.transform(b.max, s2);
            return new Bounds(min, max);
          },
          // @method distance(latlng1: LatLng, latlng2: LatLng): Number
          // Returns the distance between two geographical coordinates.
          // @property code: String
          // Standard code name of the CRS passed into WMS services (e.g. `'EPSG:3857'`)
          //
          // @property wrapLng: Number[]
          // An array of two numbers defining whether the longitude (horizontal) coordinate
          // axis wraps around a given range and how. Defaults to `[-180, 180]` in most
          // geographical CRSs. If `undefined`, the longitude axis does not wrap around.
          //
          // @property wrapLat: Number[]
          // Like `wrapLng`, but for the latitude (vertical) axis.
          // wrapLng: [min, max],
          // wrapLat: [min, max],
          // @property infinite: Boolean
          // If true, the coordinate space will be unbounded (infinite in both axes)
          infinite: false,
          // @method wrapLatLng(latlng: LatLng): LatLng
          // Returns a `LatLng` where lat and lng has been wrapped according to the
          // CRS's `wrapLat` and `wrapLng` properties, if they are outside the CRS's bounds.
          wrapLatLng: function(latlng) {
            var lng = this.wrapLng ? wrapNum(latlng.lng, this.wrapLng, true) : latlng.lng, lat = this.wrapLat ? wrapNum(latlng.lat, this.wrapLat, true) : latlng.lat, alt = latlng.alt;
            return new LatLng(lat, lng, alt);
          },
          // @method wrapLatLngBounds(bounds: LatLngBounds): LatLngBounds
          // Returns a `LatLngBounds` with the same size as the given one, ensuring
          // that its center is within the CRS's bounds.
          // Only accepts actual `L.LatLngBounds` instances, not arrays.
          wrapLatLngBounds: function(bounds) {
            var center = bounds.getCenter(), newCenter = this.wrapLatLng(center), latShift = center.lat - newCenter.lat, lngShift = center.lng - newCenter.lng;
            if (latShift === 0 && lngShift === 0) {
              return bounds;
            }
            var sw = bounds.getSouthWest(), ne = bounds.getNorthEast(), newSw = new LatLng(sw.lat - latShift, sw.lng - lngShift), newNe = new LatLng(ne.lat - latShift, ne.lng - lngShift);
            return new LatLngBounds(newSw, newNe);
          }
        };
        var Earth = extend({}, CRS, {
          wrapLng: [-180, 180],
          // Mean Earth Radius, as recommended for use by
          // the International Union of Geodesy and Geophysics,
          // see https://rosettacode.org/wiki/Haversine_formula
          R: 6371e3,
          // distance between two geographical points using spherical law of cosines approximation
          distance: function(latlng1, latlng2) {
            var rad = Math.PI / 180, lat1 = latlng1.lat * rad, lat2 = latlng2.lat * rad, sinDLat = Math.sin((latlng2.lat - latlng1.lat) * rad / 2), sinDLon = Math.sin((latlng2.lng - latlng1.lng) * rad / 2), a = sinDLat * sinDLat + Math.cos(lat1) * Math.cos(lat2) * sinDLon * sinDLon, c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
            return this.R * c;
          }
        });
        var earthRadius = 6378137;
        var SphericalMercator = {
          R: earthRadius,
          MAX_LATITUDE: 85.0511287798,
          project: function(latlng) {
            var d = Math.PI / 180, max = this.MAX_LATITUDE, lat = Math.max(Math.min(max, latlng.lat), -max), sin = Math.sin(lat * d);
            return new Point(
              this.R * latlng.lng * d,
              this.R * Math.log((1 + sin) / (1 - sin)) / 2
            );
          },
          unproject: function(point) {
            var d = 180 / Math.PI;
            return new LatLng(
              (2 * Math.atan(Math.exp(point.y / this.R)) - Math.PI / 2) * d,
              point.x * d / this.R
            );
          },
          bounds: (function() {
            var d = earthRadius * Math.PI;
            return new Bounds([-d, -d], [d, d]);
          })()
        };
        function Transformation(a, b, c, d) {
          if (isArray(a)) {
            this._a = a[0];
            this._b = a[1];
            this._c = a[2];
            this._d = a[3];
            return;
          }
          this._a = a;
          this._b = b;
          this._c = c;
          this._d = d;
        }
        Transformation.prototype = {
          // @method transform(point: Point, scale?: Number): Point
          // Returns a transformed point, optionally multiplied by the given scale.
          // Only accepts actual `L.Point` instances, not arrays.
          transform: function(point, scale2) {
            return this._transform(point.clone(), scale2);
          },
          // destructive transform (faster)
          _transform: function(point, scale2) {
            scale2 = scale2 || 1;
            point.x = scale2 * (this._a * point.x + this._b);
            point.y = scale2 * (this._c * point.y + this._d);
            return point;
          },
          // @method untransform(point: Point, scale?: Number): Point
          // Returns the reverse transformation of the given point, optionally divided
          // by the given scale. Only accepts actual `L.Point` instances, not arrays.
          untransform: function(point, scale2) {
            scale2 = scale2 || 1;
            return new Point(
              (point.x / scale2 - this._b) / this._a,
              (point.y / scale2 - this._d) / this._c
            );
          }
        };
        function toTransformation(a, b, c, d) {
          return new Transformation(a, b, c, d);
        }
        var EPSG3857 = extend({}, Earth, {
          code: "EPSG:3857",
          projection: SphericalMercator,
          transformation: (function() {
            var scale2 = 0.5 / (Math.PI * SphericalMercator.R);
            return toTransformation(scale2, 0.5, -scale2, 0.5);
          })()
        });
        var EPSG900913 = extend({}, EPSG3857, {
          code: "EPSG:900913"
        });
        function svgCreate(name) {
          return document.createElementNS("http://www.w3.org/2000/svg", name);
        }
        function pointsToPath(rings, closed) {
          var str = "", i, j, len, len2, points, p;
          for (i = 0, len = rings.length; i < len; i++) {
            points = rings[i];
            for (j = 0, len2 = points.length; j < len2; j++) {
              p = points[j];
              str += (j ? "L" : "M") + p.x + " " + p.y;
            }
            str += closed ? Browser.svg ? "z" : "x" : "";
          }
          return str || "M0 0";
        }
        var style = document.documentElement.style;
        var ie = "ActiveXObject" in window;
        var ielt9 = ie && !document.addEventListener;
        var edge = "msLaunchUri" in navigator && !("documentMode" in document);
        var webkit = userAgentContains("webkit");
        var android = userAgentContains("android");
        var android23 = userAgentContains("android 2") || userAgentContains("android 3");
        var webkitVer = parseInt(/WebKit\/([0-9]+)|$/.exec(navigator.userAgent)[1], 10);
        var androidStock = android && userAgentContains("Google") && webkitVer < 537 && !("AudioNode" in window);
        var opera = !!window.opera;
        var chrome = !edge && userAgentContains("chrome");
        var gecko = userAgentContains("gecko") && !webkit && !opera && !ie;
        var safari = !chrome && userAgentContains("safari");
        var phantom = userAgentContains("phantom");
        var opera12 = "OTransition" in style;
        var win = navigator.platform.indexOf("Win") === 0;
        var ie3d = ie && "transition" in style;
        var webkit3d = "WebKitCSSMatrix" in window && "m11" in new window.WebKitCSSMatrix() && !android23;
        var gecko3d = "MozPerspective" in style;
        var any3d = !window.L_DISABLE_3D && (ie3d || webkit3d || gecko3d) && !opera12 && !phantom;
        var mobile = typeof orientation !== "undefined" || userAgentContains("mobile");
        var mobileWebkit = mobile && webkit;
        var mobileWebkit3d = mobile && webkit3d;
        var msPointer = !window.PointerEvent && window.MSPointerEvent;
        var pointer = !!(window.PointerEvent || msPointer);
        var touchNative = "ontouchstart" in window || !!window.TouchEvent;
        var touch = !window.L_NO_TOUCH && (touchNative || pointer);
        var mobileOpera = mobile && opera;
        var mobileGecko = mobile && gecko;
        var retina = (window.devicePixelRatio || window.screen.deviceXDPI / window.screen.logicalXDPI) > 1;
        var passiveEvents = (function() {
          var supportsPassiveOption = false;
          try {
            var opts = Object.defineProperty({}, "passive", {
              get: function() {
                supportsPassiveOption = true;
              }
            });
            window.addEventListener("testPassiveEventSupport", falseFn, opts);
            window.removeEventListener("testPassiveEventSupport", falseFn, opts);
          } catch (e) {
          }
          return supportsPassiveOption;
        })();
        var canvas$1 = (function() {
          return !!document.createElement("canvas").getContext;
        })();
        var svg$1 = !!(document.createElementNS && svgCreate("svg").createSVGRect);
        var inlineSvg = !!svg$1 && (function() {
          var div = document.createElement("div");
          div.innerHTML = "<svg/>";
          return (div.firstChild && div.firstChild.namespaceURI) === "http://www.w3.org/2000/svg";
        })();
        var vml = !svg$1 && (function() {
          try {
            var div = document.createElement("div");
            div.innerHTML = '<v:shape adj="1"/>';
            var shape = div.firstChild;
            shape.style.behavior = "url(#default#VML)";
            return shape && typeof shape.adj === "object";
          } catch (e) {
            return false;
          }
        })();
        var mac = navigator.platform.indexOf("Mac") === 0;
        var linux = navigator.platform.indexOf("Linux") === 0;
        function userAgentContains(str) {
          return navigator.userAgent.toLowerCase().indexOf(str) >= 0;
        }
        var Browser = {
          ie,
          ielt9,
          edge,
          webkit,
          android,
          android23,
          androidStock,
          opera,
          chrome,
          gecko,
          safari,
          phantom,
          opera12,
          win,
          ie3d,
          webkit3d,
          gecko3d,
          any3d,
          mobile,
          mobileWebkit,
          mobileWebkit3d,
          msPointer,
          pointer,
          touch,
          touchNative,
          mobileOpera,
          mobileGecko,
          retina,
          passiveEvents,
          canvas: canvas$1,
          svg: svg$1,
          vml,
          inlineSvg,
          mac,
          linux
        };
        var POINTER_DOWN = Browser.msPointer ? "MSPointerDown" : "pointerdown";
        var POINTER_MOVE = Browser.msPointer ? "MSPointerMove" : "pointermove";
        var POINTER_UP = Browser.msPointer ? "MSPointerUp" : "pointerup";
        var POINTER_CANCEL = Browser.msPointer ? "MSPointerCancel" : "pointercancel";
        var pEvent = {
          touchstart: POINTER_DOWN,
          touchmove: POINTER_MOVE,
          touchend: POINTER_UP,
          touchcancel: POINTER_CANCEL
        };
        var handle = {
          touchstart: _onPointerStart,
          touchmove: _handlePointer,
          touchend: _handlePointer,
          touchcancel: _handlePointer
        };
        var _pointers = {};
        var _pointerDocListener = false;
        function addPointerListener(obj, type, handler) {
          if (type === "touchstart") {
            _addPointerDocListener();
          }
          if (!handle[type]) {
            console.warn("wrong event specified:", type);
            return falseFn;
          }
          handler = handle[type].bind(this, handler);
          obj.addEventListener(pEvent[type], handler, false);
          return handler;
        }
        function removePointerListener(obj, type, handler) {
          if (!pEvent[type]) {
            console.warn("wrong event specified:", type);
            return;
          }
          obj.removeEventListener(pEvent[type], handler, false);
        }
        function _globalPointerDown(e) {
          _pointers[e.pointerId] = e;
        }
        function _globalPointerMove(e) {
          if (_pointers[e.pointerId]) {
            _pointers[e.pointerId] = e;
          }
        }
        function _globalPointerUp(e) {
          delete _pointers[e.pointerId];
        }
        function _addPointerDocListener() {
          if (!_pointerDocListener) {
            document.addEventListener(POINTER_DOWN, _globalPointerDown, true);
            document.addEventListener(POINTER_MOVE, _globalPointerMove, true);
            document.addEventListener(POINTER_UP, _globalPointerUp, true);
            document.addEventListener(POINTER_CANCEL, _globalPointerUp, true);
            _pointerDocListener = true;
          }
        }
        function _handlePointer(handler, e) {
          if (e.pointerType === (e.MSPOINTER_TYPE_MOUSE || "mouse")) {
            return;
          }
          e.touches = [];
          for (var i in _pointers) {
            e.touches.push(_pointers[i]);
          }
          e.changedTouches = [e];
          handler(e);
        }
        function _onPointerStart(handler, e) {
          if (e.MSPOINTER_TYPE_TOUCH && e.pointerType === e.MSPOINTER_TYPE_TOUCH) {
            preventDefault(e);
          }
          _handlePointer(handler, e);
        }
        function makeDblclick(event) {
          var newEvent = {}, prop, i;
          for (i in event) {
            prop = event[i];
            newEvent[i] = prop && prop.bind ? prop.bind(event) : prop;
          }
          event = newEvent;
          newEvent.type = "dblclick";
          newEvent.detail = 2;
          newEvent.isTrusted = false;
          newEvent._simulated = true;
          return newEvent;
        }
        var delay = 200;
        function addDoubleTapListener(obj, handler) {
          obj.addEventListener("dblclick", handler);
          var last = 0, detail;
          function simDblclick(e) {
            if (e.detail !== 1) {
              detail = e.detail;
              return;
            }
            if (e.pointerType === "mouse" || e.sourceCapabilities && !e.sourceCapabilities.firesTouchEvents) {
              return;
            }
            var path = getPropagationPath(e);
            if (path.some(function(el) {
              return el instanceof HTMLLabelElement && el.attributes.for;
            }) && !path.some(function(el) {
              return el instanceof HTMLInputElement || el instanceof HTMLSelectElement;
            })) {
              return;
            }
            var now = Date.now();
            if (now - last <= delay) {
              detail++;
              if (detail === 2) {
                handler(makeDblclick(e));
              }
            } else {
              detail = 1;
            }
            last = now;
          }
          obj.addEventListener("click", simDblclick);
          return {
            dblclick: handler,
            simDblclick
          };
        }
        function removeDoubleTapListener(obj, handlers) {
          obj.removeEventListener("dblclick", handlers.dblclick);
          obj.removeEventListener("click", handlers.simDblclick);
        }
        var TRANSFORM = testProp(
          ["transform", "webkitTransform", "OTransform", "MozTransform", "msTransform"]
        );
        var TRANSITION = testProp(
          ["webkitTransition", "transition", "OTransition", "MozTransition", "msTransition"]
        );
        var TRANSITION_END = TRANSITION === "webkitTransition" || TRANSITION === "OTransition" ? TRANSITION + "End" : "transitionend";
        function get(id) {
          return typeof id === "string" ? document.getElementById(id) : id;
        }
        function getStyle(el, style2) {
          var value = el.style[style2] || el.currentStyle && el.currentStyle[style2];
          if ((!value || value === "auto") && document.defaultView) {
            var css = document.defaultView.getComputedStyle(el, null);
            value = css ? css[style2] : null;
          }
          return value === "auto" ? null : value;
        }
        function create$1(tagName, className, container) {
          var el = document.createElement(tagName);
          el.className = className || "";
          if (container) {
            container.appendChild(el);
          }
          return el;
        }
        function remove(el) {
          var parent = el.parentNode;
          if (parent) {
            parent.removeChild(el);
          }
        }
        function empty(el) {
          while (el.firstChild) {
            el.removeChild(el.firstChild);
          }
        }
        function toFront(el) {
          var parent = el.parentNode;
          if (parent && parent.lastChild !== el) {
            parent.appendChild(el);
          }
        }
        function toBack(el) {
          var parent = el.parentNode;
          if (parent && parent.firstChild !== el) {
            parent.insertBefore(el, parent.firstChild);
          }
        }
        function hasClass(el, name) {
          if (el.classList !== void 0) {
            return el.classList.contains(name);
          }
          var className = getClass(el);
          return className.length > 0 && new RegExp("(^|\\s)" + name + "(\\s|$)").test(className);
        }
        function addClass(el, name) {
          if (el.classList !== void 0) {
            var classes = splitWords(name);
            for (var i = 0, len = classes.length; i < len; i++) {
              el.classList.add(classes[i]);
            }
          } else if (!hasClass(el, name)) {
            var className = getClass(el);
            setClass(el, (className ? className + " " : "") + name);
          }
        }
        function removeClass(el, name) {
          if (el.classList !== void 0) {
            el.classList.remove(name);
          } else {
            setClass(el, trim((" " + getClass(el) + " ").replace(" " + name + " ", " ")));
          }
        }
        function setClass(el, name) {
          if (el.className.baseVal === void 0) {
            el.className = name;
          } else {
            el.className.baseVal = name;
          }
        }
        function getClass(el) {
          if (el.correspondingElement) {
            el = el.correspondingElement;
          }
          return el.className.baseVal === void 0 ? el.className : el.className.baseVal;
        }
        function setOpacity(el, value) {
          if ("opacity" in el.style) {
            el.style.opacity = value;
          } else if ("filter" in el.style) {
            _setOpacityIE(el, value);
          }
        }
        function _setOpacityIE(el, value) {
          var filter = false, filterName = "DXImageTransform.Microsoft.Alpha";
          try {
            filter = el.filters.item(filterName);
          } catch (e) {
            if (value === 1) {
              return;
            }
          }
          value = Math.round(value * 100);
          if (filter) {
            filter.Enabled = value !== 100;
            filter.Opacity = value;
          } else {
            el.style.filter += " progid:" + filterName + "(opacity=" + value + ")";
          }
        }
        function testProp(props) {
          var style2 = document.documentElement.style;
          for (var i = 0; i < props.length; i++) {
            if (props[i] in style2) {
              return props[i];
            }
          }
          return false;
        }
        function setTransform(el, offset, scale2) {
          var pos = offset || new Point(0, 0);
          el.style[TRANSFORM] = (Browser.ie3d ? "translate(" + pos.x + "px," + pos.y + "px)" : "translate3d(" + pos.x + "px," + pos.y + "px,0)") + (scale2 ? " scale(" + scale2 + ")" : "");
        }
        function setPosition(el, point) {
          el._leaflet_pos = point;
          if (Browser.any3d) {
            setTransform(el, point);
          } else {
            el.style.left = point.x + "px";
            el.style.top = point.y + "px";
          }
        }
        function getPosition(el) {
          return el._leaflet_pos || new Point(0, 0);
        }
        var disableTextSelection;
        var enableTextSelection;
        var _userSelect;
        if ("onselectstart" in document) {
          disableTextSelection = function() {
            on(window, "selectstart", preventDefault);
          };
          enableTextSelection = function() {
            off(window, "selectstart", preventDefault);
          };
        } else {
          var userSelectProperty = testProp(
            ["userSelect", "WebkitUserSelect", "OUserSelect", "MozUserSelect", "msUserSelect"]
          );
          disableTextSelection = function() {
            if (userSelectProperty) {
              var style2 = document.documentElement.style;
              _userSelect = style2[userSelectProperty];
              style2[userSelectProperty] = "none";
            }
          };
          enableTextSelection = function() {
            if (userSelectProperty) {
              document.documentElement.style[userSelectProperty] = _userSelect;
              _userSelect = void 0;
            }
          };
        }
        function disableImageDrag() {
          on(window, "dragstart", preventDefault);
        }
        function enableImageDrag() {
          off(window, "dragstart", preventDefault);
        }
        var _outlineElement, _outlineStyle;
        function preventOutline(element) {
          while (element.tabIndex === -1) {
            element = element.parentNode;
          }
          if (!element.style) {
            return;
          }
          restoreOutline();
          _outlineElement = element;
          _outlineStyle = element.style.outlineStyle;
          element.style.outlineStyle = "none";
          on(window, "keydown", restoreOutline);
        }
        function restoreOutline() {
          if (!_outlineElement) {
            return;
          }
          _outlineElement.style.outlineStyle = _outlineStyle;
          _outlineElement = void 0;
          _outlineStyle = void 0;
          off(window, "keydown", restoreOutline);
        }
        function getSizedParentNode(element) {
          do {
            element = element.parentNode;
          } while ((!element.offsetWidth || !element.offsetHeight) && element !== document.body);
          return element;
        }
        function getScale(element) {
          var rect = element.getBoundingClientRect();
          return {
            x: rect.width / element.offsetWidth || 1,
            y: rect.height / element.offsetHeight || 1,
            boundingClientRect: rect
          };
        }
        var DomUtil = {
          __proto__: null,
          TRANSFORM,
          TRANSITION,
          TRANSITION_END,
          get,
          getStyle,
          create: create$1,
          remove,
          empty,
          toFront,
          toBack,
          hasClass,
          addClass,
          removeClass,
          setClass,
          getClass,
          setOpacity,
          testProp,
          setTransform,
          setPosition,
          getPosition,
          get disableTextSelection() {
            return disableTextSelection;
          },
          get enableTextSelection() {
            return enableTextSelection;
          },
          disableImageDrag,
          enableImageDrag,
          preventOutline,
          restoreOutline,
          getSizedParentNode,
          getScale
        };
        function on(obj, types, fn, context) {
          if (types && typeof types === "object") {
            for (var type in types) {
              addOne(obj, type, types[type], fn);
            }
          } else {
            types = splitWords(types);
            for (var i = 0, len = types.length; i < len; i++) {
              addOne(obj, types[i], fn, context);
            }
          }
          return this;
        }
        var eventsKey = "_leaflet_events";
        function off(obj, types, fn, context) {
          if (arguments.length === 1) {
            batchRemove(obj);
            delete obj[eventsKey];
          } else if (types && typeof types === "object") {
            for (var type in types) {
              removeOne(obj, type, types[type], fn);
            }
          } else {
            types = splitWords(types);
            if (arguments.length === 2) {
              batchRemove(obj, function(type2) {
                return indexOf(types, type2) !== -1;
              });
            } else {
              for (var i = 0, len = types.length; i < len; i++) {
                removeOne(obj, types[i], fn, context);
              }
            }
          }
          return this;
        }
        function batchRemove(obj, filterFn) {
          for (var id in obj[eventsKey]) {
            var type = id.split(/\d/)[0];
            if (!filterFn || filterFn(type)) {
              removeOne(obj, type, null, null, id);
            }
          }
        }
        var mouseSubst = {
          mouseenter: "mouseover",
          mouseleave: "mouseout",
          wheel: !("onwheel" in window) && "mousewheel"
        };
        function addOne(obj, type, fn, context) {
          var id = type + stamp(fn) + (context ? "_" + stamp(context) : "");
          if (obj[eventsKey] && obj[eventsKey][id]) {
            return this;
          }
          var handler = function(e) {
            return fn.call(context || obj, e || window.event);
          };
          var originalHandler = handler;
          if (!Browser.touchNative && Browser.pointer && type.indexOf("touch") === 0) {
            handler = addPointerListener(obj, type, handler);
          } else if (Browser.touch && type === "dblclick") {
            handler = addDoubleTapListener(obj, handler);
          } else if ("addEventListener" in obj) {
            if (type === "touchstart" || type === "touchmove" || type === "wheel" || type === "mousewheel") {
              obj.addEventListener(mouseSubst[type] || type, handler, Browser.passiveEvents ? { passive: false } : false);
            } else if (type === "mouseenter" || type === "mouseleave") {
              handler = function(e) {
                e = e || window.event;
                if (isExternalTarget(obj, e)) {
                  originalHandler(e);
                }
              };
              obj.addEventListener(mouseSubst[type], handler, false);
            } else {
              obj.addEventListener(type, originalHandler, false);
            }
          } else {
            obj.attachEvent("on" + type, handler);
          }
          obj[eventsKey] = obj[eventsKey] || {};
          obj[eventsKey][id] = handler;
        }
        function removeOne(obj, type, fn, context, id) {
          id = id || type + stamp(fn) + (context ? "_" + stamp(context) : "");
          var handler = obj[eventsKey] && obj[eventsKey][id];
          if (!handler) {
            return this;
          }
          if (!Browser.touchNative && Browser.pointer && type.indexOf("touch") === 0) {
            removePointerListener(obj, type, handler);
          } else if (Browser.touch && type === "dblclick") {
            removeDoubleTapListener(obj, handler);
          } else if ("removeEventListener" in obj) {
            obj.removeEventListener(mouseSubst[type] || type, handler, false);
          } else {
            obj.detachEvent("on" + type, handler);
          }
          obj[eventsKey][id] = null;
        }
        function stopPropagation(e) {
          if (e.stopPropagation) {
            e.stopPropagation();
          } else if (e.originalEvent) {
            e.originalEvent._stopped = true;
          } else {
            e.cancelBubble = true;
          }
          return this;
        }
        function disableScrollPropagation(el) {
          addOne(el, "wheel", stopPropagation);
          return this;
        }
        function disableClickPropagation(el) {
          on(el, "mousedown touchstart dblclick contextmenu", stopPropagation);
          el["_leaflet_disable_click"] = true;
          return this;
        }
        function preventDefault(e) {
          if (e.preventDefault) {
            e.preventDefault();
          } else {
            e.returnValue = false;
          }
          return this;
        }
        function stop(e) {
          preventDefault(e);
          stopPropagation(e);
          return this;
        }
        function getPropagationPath(ev) {
          if (ev.composedPath) {
            return ev.composedPath();
          }
          var path = [];
          var el = ev.target;
          while (el) {
            path.push(el);
            el = el.parentNode;
          }
          return path;
        }
        function getMousePosition(e, container) {
          if (!container) {
            return new Point(e.clientX, e.clientY);
          }
          var scale2 = getScale(container), offset = scale2.boundingClientRect;
          return new Point(
            // offset.left/top values are in page scale (like clientX/Y),
            // whereas clientLeft/Top (border width) values are the original values (before CSS scale applies).
            (e.clientX - offset.left) / scale2.x - container.clientLeft,
            (e.clientY - offset.top) / scale2.y - container.clientTop
          );
        }
        var wheelPxFactor = Browser.linux && Browser.chrome ? window.devicePixelRatio : Browser.mac ? window.devicePixelRatio * 3 : window.devicePixelRatio > 0 ? 2 * window.devicePixelRatio : 1;
        function getWheelDelta(e) {
          return Browser.edge ? e.wheelDeltaY / 2 : (
            // Don't trust window-geometry-based delta
            e.deltaY && e.deltaMode === 0 ? -e.deltaY / wheelPxFactor : (
              // Pixels
              e.deltaY && e.deltaMode === 1 ? -e.deltaY * 20 : (
                // Lines
                e.deltaY && e.deltaMode === 2 ? -e.deltaY * 60 : (
                  // Pages
                  e.deltaX || e.deltaZ ? 0 : (
                    // Skip horizontal/depth wheel events
                    e.wheelDelta ? (e.wheelDeltaY || e.wheelDelta) / 2 : (
                      // Legacy IE pixels
                      e.detail && Math.abs(e.detail) < 32765 ? -e.detail * 20 : (
                        // Legacy Moz lines
                        e.detail ? e.detail / -32765 * 60 : (
                          // Legacy Moz pages
                          0
                        )
                      )
                    )
                  )
                )
              )
            )
          );
        }
        function isExternalTarget(el, e) {
          var related = e.relatedTarget;
          if (!related) {
            return true;
          }
          try {
            while (related && related !== el) {
              related = related.parentNode;
            }
          } catch (err) {
            return false;
          }
          return related !== el;
        }
        var DomEvent = {
          __proto__: null,
          on,
          off,
          stopPropagation,
          disableScrollPropagation,
          disableClickPropagation,
          preventDefault,
          stop,
          getPropagationPath,
          getMousePosition,
          getWheelDelta,
          isExternalTarget,
          addListener: on,
          removeListener: off
        };
        var PosAnimation = Evented.extend({
          // @method run(el: HTMLElement, newPos: Point, duration?: Number, easeLinearity?: Number)
          // Run an animation of a given element to a new position, optionally setting
          // duration in seconds (`0.25` by default) and easing linearity factor (3rd
          // argument of the [cubic bezier curve](https://cubic-bezier.com/#0,0,.5,1),
          // `0.5` by default).
          run: function(el, newPos, duration, easeLinearity) {
            this.stop();
            this._el = el;
            this._inProgress = true;
            this._duration = duration || 0.25;
            this._easeOutPower = 1 / Math.max(easeLinearity || 0.5, 0.2);
            this._startPos = getPosition(el);
            this._offset = newPos.subtract(this._startPos);
            this._startTime = +/* @__PURE__ */ new Date();
            this.fire("start");
            this._animate();
          },
          // @method stop()
          // Stops the animation (if currently running).
          stop: function() {
            if (!this._inProgress) {
              return;
            }
            this._step(true);
            this._complete();
          },
          _animate: function() {
            this._animId = requestAnimFrame(this._animate, this);
            this._step();
          },
          _step: function(round) {
            var elapsed = +/* @__PURE__ */ new Date() - this._startTime, duration = this._duration * 1e3;
            if (elapsed < duration) {
              this._runFrame(this._easeOut(elapsed / duration), round);
            } else {
              this._runFrame(1);
              this._complete();
            }
          },
          _runFrame: function(progress, round) {
            var pos = this._startPos.add(this._offset.multiplyBy(progress));
            if (round) {
              pos._round();
            }
            setPosition(this._el, pos);
            this.fire("step");
          },
          _complete: function() {
            cancelAnimFrame(this._animId);
            this._inProgress = false;
            this.fire("end");
          },
          _easeOut: function(t) {
            return 1 - Math.pow(1 - t, this._easeOutPower);
          }
        });
        var Map2 = Evented.extend({
          options: {
            // @section Map State Options
            // @option crs: CRS = L.CRS.EPSG3857
            // The [Coordinate Reference System](#crs) to use. Don't change this if you're not
            // sure what it means.
            crs: EPSG3857,
            // @option center: LatLng = undefined
            // Initial geographic center of the map
            center: void 0,
            // @option zoom: Number = undefined
            // Initial map zoom level
            zoom: void 0,
            // @option minZoom: Number = *
            // Minimum zoom level of the map.
            // If not specified and at least one `GridLayer` or `TileLayer` is in the map,
            // the lowest of their `minZoom` options will be used instead.
            minZoom: void 0,
            // @option maxZoom: Number = *
            // Maximum zoom level of the map.
            // If not specified and at least one `GridLayer` or `TileLayer` is in the map,
            // the highest of their `maxZoom` options will be used instead.
            maxZoom: void 0,
            // @option layers: Layer[] = []
            // Array of layers that will be added to the map initially
            layers: [],
            // @option maxBounds: LatLngBounds = null
            // When this option is set, the map restricts the view to the given
            // geographical bounds, bouncing the user back if the user tries to pan
            // outside the view. To set the restriction dynamically, use
            // [`setMaxBounds`](#map-setmaxbounds) method.
            maxBounds: void 0,
            // @option renderer: Renderer = *
            // The default method for drawing vector layers on the map. `L.SVG`
            // or `L.Canvas` by default depending on browser support.
            renderer: void 0,
            // @section Animation Options
            // @option zoomAnimation: Boolean = true
            // Whether the map zoom animation is enabled. By default it's enabled
            // in all browsers that support CSS3 Transitions except Android.
            zoomAnimation: true,
            // @option zoomAnimationThreshold: Number = 4
            // Won't animate zoom if the zoom difference exceeds this value.
            zoomAnimationThreshold: 4,
            // @option fadeAnimation: Boolean = true
            // Whether the tile fade animation is enabled. By default it's enabled
            // in all browsers that support CSS3 Transitions except Android.
            fadeAnimation: true,
            // @option markerZoomAnimation: Boolean = true
            // Whether markers animate their zoom with the zoom animation, if disabled
            // they will disappear for the length of the animation. By default it's
            // enabled in all browsers that support CSS3 Transitions except Android.
            markerZoomAnimation: true,
            // @option transform3DLimit: Number = 2^23
            // Defines the maximum size of a CSS translation transform. The default
            // value should not be changed unless a web browser positions layers in
            // the wrong place after doing a large `panBy`.
            transform3DLimit: 8388608,
            // Precision limit of a 32-bit float
            // @section Interaction Options
            // @option zoomSnap: Number = 1
            // Forces the map's zoom level to always be a multiple of this, particularly
            // right after a [`fitBounds()`](#map-fitbounds) or a pinch-zoom.
            // By default, the zoom level snaps to the nearest integer; lower values
            // (e.g. `0.5` or `0.1`) allow for greater granularity. A value of `0`
            // means the zoom level will not be snapped after `fitBounds` or a pinch-zoom.
            zoomSnap: 1,
            // @option zoomDelta: Number = 1
            // Controls how much the map's zoom level will change after a
            // [`zoomIn()`](#map-zoomin), [`zoomOut()`](#map-zoomout), pressing `+`
            // or `-` on the keyboard, or using the [zoom controls](#control-zoom).
            // Values smaller than `1` (e.g. `0.5`) allow for greater granularity.
            zoomDelta: 1,
            // @option trackResize: Boolean = true
            // Whether the map automatically handles browser window resize to update itself.
            trackResize: true
          },
          initialize: function(id, options) {
            options = setOptions(this, options);
            this._handlers = [];
            this._layers = {};
            this._zoomBoundLayers = {};
            this._sizeChanged = true;
            this._initContainer(id);
            this._initLayout();
            this._onResize = bind(this._onResize, this);
            this._initEvents();
            if (options.maxBounds) {
              this.setMaxBounds(options.maxBounds);
            }
            if (options.zoom !== void 0) {
              this._zoom = this._limitZoom(options.zoom);
            }
            if (options.center && options.zoom !== void 0) {
              this.setView(toLatLng(options.center), options.zoom, { reset: true });
            }
            this.callInitHooks();
            this._zoomAnimated = TRANSITION && Browser.any3d && !Browser.mobileOpera && this.options.zoomAnimation;
            if (this._zoomAnimated) {
              this._createAnimProxy();
              on(this._proxy, TRANSITION_END, this._catchTransitionEnd, this);
            }
            this._addLayers(this.options.layers);
          },
          // @section Methods for modifying map state
          // @method setView(center: LatLng, zoom: Number, options?: Zoom/pan options): this
          // Sets the view of the map (geographical center and zoom) with the given
          // animation options.
          setView: function(center, zoom2, options) {
            zoom2 = zoom2 === void 0 ? this._zoom : this._limitZoom(zoom2);
            center = this._limitCenter(toLatLng(center), zoom2, this.options.maxBounds);
            options = options || {};
            this._stop();
            if (this._loaded && !options.reset && options !== true) {
              if (options.animate !== void 0) {
                options.zoom = extend({ animate: options.animate }, options.zoom);
                options.pan = extend({ animate: options.animate, duration: options.duration }, options.pan);
              }
              var moved = this._zoom !== zoom2 ? this._tryAnimatedZoom && this._tryAnimatedZoom(center, zoom2, options.zoom) : this._tryAnimatedPan(center, options.pan);
              if (moved) {
                clearTimeout(this._sizeTimer);
                return this;
              }
            }
            this._resetView(center, zoom2, options.pan && options.pan.noMoveStart);
            return this;
          },
          // @method setZoom(zoom: Number, options?: Zoom/pan options): this
          // Sets the zoom of the map.
          setZoom: function(zoom2, options) {
            if (!this._loaded) {
              this._zoom = zoom2;
              return this;
            }
            return this.setView(this.getCenter(), zoom2, { zoom: options });
          },
          // @method zoomIn(delta?: Number, options?: Zoom options): this
          // Increases the zoom of the map by `delta` ([`zoomDelta`](#map-zoomdelta) by default).
          zoomIn: function(delta, options) {
            delta = delta || (Browser.any3d ? this.options.zoomDelta : 1);
            return this.setZoom(this._zoom + delta, options);
          },
          // @method zoomOut(delta?: Number, options?: Zoom options): this
          // Decreases the zoom of the map by `delta` ([`zoomDelta`](#map-zoomdelta) by default).
          zoomOut: function(delta, options) {
            delta = delta || (Browser.any3d ? this.options.zoomDelta : 1);
            return this.setZoom(this._zoom - delta, options);
          },
          // @method setZoomAround(latlng: LatLng, zoom: Number, options: Zoom options): this
          // Zooms the map while keeping a specified geographical point on the map
          // stationary (e.g. used internally for scroll zoom and double-click zoom).
          // @alternative
          // @method setZoomAround(offset: Point, zoom: Number, options: Zoom options): this
          // Zooms the map while keeping a specified pixel on the map (relative to the top-left corner) stationary.
          setZoomAround: function(latlng, zoom2, options) {
            var scale2 = this.getZoomScale(zoom2), viewHalf = this.getSize().divideBy(2), containerPoint = latlng instanceof Point ? latlng : this.latLngToContainerPoint(latlng), centerOffset = containerPoint.subtract(viewHalf).multiplyBy(1 - 1 / scale2), newCenter = this.containerPointToLatLng(viewHalf.add(centerOffset));
            return this.setView(newCenter, zoom2, { zoom: options });
          },
          _getBoundsCenterZoom: function(bounds, options) {
            options = options || {};
            bounds = bounds.getBounds ? bounds.getBounds() : toLatLngBounds(bounds);
            var paddingTL = toPoint(options.paddingTopLeft || options.padding || [0, 0]), paddingBR = toPoint(options.paddingBottomRight || options.padding || [0, 0]), zoom2 = this.getBoundsZoom(bounds, false, paddingTL.add(paddingBR));
            zoom2 = typeof options.maxZoom === "number" ? Math.min(options.maxZoom, zoom2) : zoom2;
            if (zoom2 === Infinity) {
              return {
                center: bounds.getCenter(),
                zoom: zoom2
              };
            }
            var paddingOffset = paddingBR.subtract(paddingTL).divideBy(2), swPoint = this.project(bounds.getSouthWest(), zoom2), nePoint = this.project(bounds.getNorthEast(), zoom2), center = this.unproject(swPoint.add(nePoint).divideBy(2).add(paddingOffset), zoom2);
            return {
              center,
              zoom: zoom2
            };
          },
          // @method fitBounds(bounds: LatLngBounds, options?: fitBounds options): this
          // Sets a map view that contains the given geographical bounds with the
          // maximum zoom level possible.
          fitBounds: function(bounds, options) {
            bounds = toLatLngBounds(bounds);
            if (!bounds.isValid()) {
              throw new Error("Bounds are not valid.");
            }
            var target = this._getBoundsCenterZoom(bounds, options);
            return this.setView(target.center, target.zoom, options);
          },
          // @method fitWorld(options?: fitBounds options): this
          // Sets a map view that mostly contains the whole world with the maximum
          // zoom level possible.
          fitWorld: function(options) {
            return this.fitBounds([[-90, -180], [90, 180]], options);
          },
          // @method panTo(latlng: LatLng, options?: Pan options): this
          // Pans the map to a given center.
          panTo: function(center, options) {
            return this.setView(center, this._zoom, { pan: options });
          },
          // @method panBy(offset: Point, options?: Pan options): this
          // Pans the map by a given number of pixels (animated).
          panBy: function(offset, options) {
            offset = toPoint(offset).round();
            options = options || {};
            if (!offset.x && !offset.y) {
              return this.fire("moveend");
            }
            if (options.animate !== true && !this.getSize().contains(offset)) {
              this._resetView(this.unproject(this.project(this.getCenter()).add(offset)), this.getZoom());
              return this;
            }
            if (!this._panAnim) {
              this._panAnim = new PosAnimation();
              this._panAnim.on({
                "step": this._onPanTransitionStep,
                "end": this._onPanTransitionEnd
              }, this);
            }
            if (!options.noMoveStart) {
              this.fire("movestart");
            }
            if (options.animate !== false) {
              addClass(this._mapPane, "leaflet-pan-anim");
              var newPos = this._getMapPanePos().subtract(offset).round();
              this._panAnim.run(this._mapPane, newPos, options.duration || 0.25, options.easeLinearity);
            } else {
              this._rawPanBy(offset);
              this.fire("move").fire("moveend");
            }
            return this;
          },
          // @method flyTo(latlng: LatLng, zoom?: Number, options?: Zoom/pan options): this
          // Sets the view of the map (geographical center and zoom) performing a smooth
          // pan-zoom animation.
          flyTo: function(targetCenter, targetZoom, options) {
            options = options || {};
            if (options.animate === false || !Browser.any3d) {
              return this.setView(targetCenter, targetZoom, options);
            }
            this._stop();
            var from = this.project(this.getCenter()), to = this.project(targetCenter), size = this.getSize(), startZoom = this._zoom;
            targetCenter = toLatLng(targetCenter);
            targetZoom = targetZoom === void 0 ? startZoom : targetZoom;
            var w0 = Math.max(size.x, size.y), w1 = w0 * this.getZoomScale(startZoom, targetZoom), u1 = to.distanceTo(from) || 1, rho = 1.42, rho2 = rho * rho;
            function r(i) {
              var s1 = i ? -1 : 1, s2 = i ? w1 : w0, t1 = w1 * w1 - w0 * w0 + s1 * rho2 * rho2 * u1 * u1, b1 = 2 * s2 * rho2 * u1, b = t1 / b1, sq = Math.sqrt(b * b + 1) - b;
              var log = sq < 1e-9 ? -18 : Math.log(sq);
              return log;
            }
            function sinh(n) {
              return (Math.exp(n) - Math.exp(-n)) / 2;
            }
            function cosh(n) {
              return (Math.exp(n) + Math.exp(-n)) / 2;
            }
            function tanh(n) {
              return sinh(n) / cosh(n);
            }
            var r0 = r(0);
            function w(s2) {
              return w0 * (cosh(r0) / cosh(r0 + rho * s2));
            }
            function u2(s2) {
              return w0 * (cosh(r0) * tanh(r0 + rho * s2) - sinh(r0)) / rho2;
            }
            function easeOut(t) {
              return 1 - Math.pow(1 - t, 1.5);
            }
            var start = Date.now(), S = (r(1) - r0) / rho, duration = options.duration ? 1e3 * options.duration : 1e3 * S * 0.8;
            function frame() {
              var t = (Date.now() - start) / duration, s2 = easeOut(t) * S;
              if (t <= 1) {
                this._flyToFrame = requestAnimFrame(frame, this);
                this._move(
                  this.unproject(from.add(to.subtract(from).multiplyBy(u2(s2) / u1)), startZoom),
                  this.getScaleZoom(w0 / w(s2), startZoom),
                  { flyTo: true }
                );
              } else {
                this._move(targetCenter, targetZoom)._moveEnd(true);
              }
            }
            this._moveStart(true, options.noMoveStart);
            frame.call(this);
            return this;
          },
          // @method flyToBounds(bounds: LatLngBounds, options?: fitBounds options): this
          // Sets the view of the map with a smooth animation like [`flyTo`](#map-flyto),
          // but takes a bounds parameter like [`fitBounds`](#map-fitbounds).
          flyToBounds: function(bounds, options) {
            var target = this._getBoundsCenterZoom(bounds, options);
            return this.flyTo(target.center, target.zoom, options);
          },
          // @method setMaxBounds(bounds: LatLngBounds): this
          // Restricts the map view to the given bounds (see the [maxBounds](#map-maxbounds) option).
          setMaxBounds: function(bounds) {
            bounds = toLatLngBounds(bounds);
            if (this.listens("moveend", this._panInsideMaxBounds)) {
              this.off("moveend", this._panInsideMaxBounds);
            }
            if (!bounds.isValid()) {
              this.options.maxBounds = null;
              return this;
            }
            this.options.maxBounds = bounds;
            if (this._loaded) {
              this._panInsideMaxBounds();
            }
            return this.on("moveend", this._panInsideMaxBounds);
          },
          // @method setMinZoom(zoom: Number): this
          // Sets the lower limit for the available zoom levels (see the [minZoom](#map-minzoom) option).
          setMinZoom: function(zoom2) {
            var oldZoom = this.options.minZoom;
            this.options.minZoom = zoom2;
            if (this._loaded && oldZoom !== zoom2) {
              this.fire("zoomlevelschange");
              if (this.getZoom() < this.options.minZoom) {
                return this.setZoom(zoom2);
              }
            }
            return this;
          },
          // @method setMaxZoom(zoom: Number): this
          // Sets the upper limit for the available zoom levels (see the [maxZoom](#map-maxzoom) option).
          setMaxZoom: function(zoom2) {
            var oldZoom = this.options.maxZoom;
            this.options.maxZoom = zoom2;
            if (this._loaded && oldZoom !== zoom2) {
              this.fire("zoomlevelschange");
              if (this.getZoom() > this.options.maxZoom) {
                return this.setZoom(zoom2);
              }
            }
            return this;
          },
          // @method panInsideBounds(bounds: LatLngBounds, options?: Pan options): this
          // Pans the map to the closest view that would lie inside the given bounds (if it's not already), controlling the animation using the options specific, if any.
          panInsideBounds: function(bounds, options) {
            this._enforcingBounds = true;
            var center = this.getCenter(), newCenter = this._limitCenter(center, this._zoom, toLatLngBounds(bounds));
            if (!center.equals(newCenter)) {
              this.panTo(newCenter, options);
            }
            this._enforcingBounds = false;
            return this;
          },
          // @method panInside(latlng: LatLng, options?: padding options): this
          // Pans the map the minimum amount to make the `latlng` visible. Use
          // padding options to fit the display to more restricted bounds.
          // If `latlng` is already within the (optionally padded) display bounds,
          // the map will not be panned.
          panInside: function(latlng, options) {
            options = options || {};
            var paddingTL = toPoint(options.paddingTopLeft || options.padding || [0, 0]), paddingBR = toPoint(options.paddingBottomRight || options.padding || [0, 0]), pixelCenter = this.project(this.getCenter()), pixelPoint = this.project(latlng), pixelBounds = this.getPixelBounds(), paddedBounds = toBounds([pixelBounds.min.add(paddingTL), pixelBounds.max.subtract(paddingBR)]), paddedSize = paddedBounds.getSize();
            if (!paddedBounds.contains(pixelPoint)) {
              this._enforcingBounds = true;
              var centerOffset = pixelPoint.subtract(paddedBounds.getCenter());
              var offset = paddedBounds.extend(pixelPoint).getSize().subtract(paddedSize);
              pixelCenter.x += centerOffset.x < 0 ? -offset.x : offset.x;
              pixelCenter.y += centerOffset.y < 0 ? -offset.y : offset.y;
              this.panTo(this.unproject(pixelCenter), options);
              this._enforcingBounds = false;
            }
            return this;
          },
          // @method invalidateSize(options: Zoom/pan options): this
          // Checks if the map container size changed and updates the map if so —
          // call it after you've changed the map size dynamically, also animating
          // pan by default. If `options.pan` is `false`, panning will not occur.
          // If `options.debounceMoveend` is `true`, it will delay `moveend` event so
          // that it doesn't happen often even if the method is called many
          // times in a row.
          // @alternative
          // @method invalidateSize(animate: Boolean): this
          // Checks if the map container size changed and updates the map if so —
          // call it after you've changed the map size dynamically, also animating
          // pan by default.
          invalidateSize: function(options) {
            if (!this._loaded) {
              return this;
            }
            options = extend({
              animate: false,
              pan: true
            }, options === true ? { animate: true } : options);
            var oldSize = this.getSize();
            this._sizeChanged = true;
            this._lastCenter = null;
            var newSize = this.getSize(), oldCenter = oldSize.divideBy(2).round(), newCenter = newSize.divideBy(2).round(), offset = oldCenter.subtract(newCenter);
            if (!offset.x && !offset.y) {
              return this;
            }
            if (options.animate && options.pan) {
              this.panBy(offset);
            } else {
              if (options.pan) {
                this._rawPanBy(offset);
              }
              this.fire("move");
              if (options.debounceMoveend) {
                clearTimeout(this._sizeTimer);
                this._sizeTimer = setTimeout(bind(this.fire, this, "moveend"), 200);
              } else {
                this.fire("moveend");
              }
            }
            return this.fire("resize", {
              oldSize,
              newSize
            });
          },
          // @section Methods for modifying map state
          // @method stop(): this
          // Stops the currently running `panTo` or `flyTo` animation, if any.
          stop: function() {
            this.setZoom(this._limitZoom(this._zoom));
            if (!this.options.zoomSnap) {
              this.fire("viewreset");
            }
            return this._stop();
          },
          // @section Geolocation methods
          // @method locate(options?: Locate options): this
          // Tries to locate the user using the Geolocation API, firing a [`locationfound`](#map-locationfound)
          // event with location data on success or a [`locationerror`](#map-locationerror) event on failure,
          // and optionally sets the map view to the user's location with respect to
          // detection accuracy (or to the world view if geolocation failed).
          // Note that, if your page doesn't use HTTPS, this method will fail in
          // modern browsers ([Chrome 50 and newer](https://sites.google.com/a/chromium.org/dev/Home/chromium-security/deprecating-powerful-features-on-insecure-origins))
          // See `Locate options` for more details.
          locate: function(options) {
            options = this._locateOptions = extend({
              timeout: 1e4,
              watch: false
              // setView: false
              // maxZoom: <Number>
              // maximumAge: 0
              // enableHighAccuracy: false
            }, options);
            if (!("geolocation" in navigator)) {
              this._handleGeolocationError({
                code: 0,
                message: "Geolocation not supported."
              });
              return this;
            }
            var onResponse = bind(this._handleGeolocationResponse, this), onError = bind(this._handleGeolocationError, this);
            if (options.watch) {
              this._locationWatchId = navigator.geolocation.watchPosition(onResponse, onError, options);
            } else {
              navigator.geolocation.getCurrentPosition(onResponse, onError, options);
            }
            return this;
          },
          // @method stopLocate(): this
          // Stops watching location previously initiated by `map.locate({watch: true})`
          // and aborts resetting the map view if map.locate was called with
          // `{setView: true}`.
          stopLocate: function() {
            if (navigator.geolocation && navigator.geolocation.clearWatch) {
              navigator.geolocation.clearWatch(this._locationWatchId);
            }
            if (this._locateOptions) {
              this._locateOptions.setView = false;
            }
            return this;
          },
          _handleGeolocationError: function(error) {
            if (!this._container._leaflet_id) {
              return;
            }
            var c = error.code, message = error.message || (c === 1 ? "permission denied" : c === 2 ? "position unavailable" : "timeout");
            if (this._locateOptions.setView && !this._loaded) {
              this.fitWorld();
            }
            this.fire("locationerror", {
              code: c,
              message: "Geolocation error: " + message + "."
            });
          },
          _handleGeolocationResponse: function(pos) {
            if (!this._container._leaflet_id) {
              return;
            }
            var lat = pos.coords.latitude, lng = pos.coords.longitude, latlng = new LatLng(lat, lng), bounds = latlng.toBounds(pos.coords.accuracy * 2), options = this._locateOptions;
            if (options.setView) {
              var zoom2 = this.getBoundsZoom(bounds);
              this.setView(latlng, options.maxZoom ? Math.min(zoom2, options.maxZoom) : zoom2);
            }
            var data = {
              latlng,
              bounds,
              timestamp: pos.timestamp
            };
            for (var i in pos.coords) {
              if (typeof pos.coords[i] === "number") {
                data[i] = pos.coords[i];
              }
            }
            this.fire("locationfound", data);
          },
          // TODO Appropriate docs section?
          // @section Other Methods
          // @method addHandler(name: String, HandlerClass: Function): this
          // Adds a new `Handler` to the map, given its name and constructor function.
          addHandler: function(name, HandlerClass) {
            if (!HandlerClass) {
              return this;
            }
            var handler = this[name] = new HandlerClass(this);
            this._handlers.push(handler);
            if (this.options[name]) {
              handler.enable();
            }
            return this;
          },
          // @method remove(): this
          // Destroys the map and clears all related event listeners.
          remove: function() {
            this._initEvents(true);
            if (this.options.maxBounds) {
              this.off("moveend", this._panInsideMaxBounds);
            }
            if (this._containerId !== this._container._leaflet_id) {
              throw new Error("Map container is being reused by another instance");
            }
            try {
              delete this._container._leaflet_id;
              delete this._containerId;
            } catch (e) {
              this._container._leaflet_id = void 0;
              this._containerId = void 0;
            }
            if (this._locationWatchId !== void 0) {
              this.stopLocate();
            }
            this._stop();
            remove(this._mapPane);
            if (this._clearControlPos) {
              this._clearControlPos();
            }
            if (this._resizeRequest) {
              cancelAnimFrame(this._resizeRequest);
              this._resizeRequest = null;
            }
            this._clearHandlers();
            if (this._loaded) {
              this.fire("unload");
            }
            var i;
            for (i in this._layers) {
              this._layers[i].remove();
            }
            for (i in this._panes) {
              remove(this._panes[i]);
            }
            this._layers = [];
            this._panes = [];
            delete this._mapPane;
            delete this._renderer;
            return this;
          },
          // @section Other Methods
          // @method createPane(name: String, container?: HTMLElement): HTMLElement
          // Creates a new [map pane](#map-pane) with the given name if it doesn't exist already,
          // then returns it. The pane is created as a child of `container`, or
          // as a child of the main map pane if not set.
          createPane: function(name, container) {
            var className = "leaflet-pane" + (name ? " leaflet-" + name.replace("Pane", "") + "-pane" : ""), pane = create$1("div", className, container || this._mapPane);
            if (name) {
              this._panes[name] = pane;
            }
            return pane;
          },
          // @section Methods for Getting Map State
          // @method getCenter(): LatLng
          // Returns the geographical center of the map view
          getCenter: function() {
            this._checkIfLoaded();
            if (this._lastCenter && !this._moved()) {
              return this._lastCenter.clone();
            }
            return this.layerPointToLatLng(this._getCenterLayerPoint());
          },
          // @method getZoom(): Number
          // Returns the current zoom level of the map view
          getZoom: function() {
            return this._zoom;
          },
          // @method getBounds(): LatLngBounds
          // Returns the geographical bounds visible in the current map view
          getBounds: function() {
            var bounds = this.getPixelBounds(), sw = this.unproject(bounds.getBottomLeft()), ne = this.unproject(bounds.getTopRight());
            return new LatLngBounds(sw, ne);
          },
          // @method getMinZoom(): Number
          // Returns the minimum zoom level of the map (if set in the `minZoom` option of the map or of any layers), or `0` by default.
          getMinZoom: function() {
            return this.options.minZoom === void 0 ? this._layersMinZoom || 0 : this.options.minZoom;
          },
          // @method getMaxZoom(): Number
          // Returns the maximum zoom level of the map (if set in the `maxZoom` option of the map or of any layers).
          getMaxZoom: function() {
            return this.options.maxZoom === void 0 ? this._layersMaxZoom === void 0 ? Infinity : this._layersMaxZoom : this.options.maxZoom;
          },
          // @method getBoundsZoom(bounds: LatLngBounds, inside?: Boolean, padding?: Point): Number
          // Returns the maximum zoom level on which the given bounds fit to the map
          // view in its entirety. If `inside` (optional) is set to `true`, the method
          // instead returns the minimum zoom level on which the map view fits into
          // the given bounds in its entirety.
          getBoundsZoom: function(bounds, inside, padding) {
            bounds = toLatLngBounds(bounds);
            padding = toPoint(padding || [0, 0]);
            var zoom2 = this.getZoom() || 0, min = this.getMinZoom(), max = this.getMaxZoom(), nw = bounds.getNorthWest(), se = bounds.getSouthEast(), size = this.getSize().subtract(padding), boundsSize = toBounds(this.project(se, zoom2), this.project(nw, zoom2)).getSize(), snap = Browser.any3d ? this.options.zoomSnap : 1, scalex = size.x / boundsSize.x, scaley = size.y / boundsSize.y, scale2 = inside ? Math.max(scalex, scaley) : Math.min(scalex, scaley);
            zoom2 = this.getScaleZoom(scale2, zoom2);
            if (snap) {
              zoom2 = Math.round(zoom2 / (snap / 100)) * (snap / 100);
              zoom2 = inside ? Math.ceil(zoom2 / snap) * snap : Math.floor(zoom2 / snap) * snap;
            }
            return Math.max(min, Math.min(max, zoom2));
          },
          // @method getSize(): Point
          // Returns the current size of the map container (in pixels).
          getSize: function() {
            if (!this._size || this._sizeChanged) {
              this._size = new Point(
                this._container.clientWidth || 0,
                this._container.clientHeight || 0
              );
              this._sizeChanged = false;
            }
            return this._size.clone();
          },
          // @method getPixelBounds(): Bounds
          // Returns the bounds of the current map view in projected pixel
          // coordinates (sometimes useful in layer and overlay implementations).
          getPixelBounds: function(center, zoom2) {
            var topLeftPoint = this._getTopLeftPoint(center, zoom2);
            return new Bounds(topLeftPoint, topLeftPoint.add(this.getSize()));
          },
          // TODO: Check semantics - isn't the pixel origin the 0,0 coord relative to
          // the map pane? "left point of the map layer" can be confusing, specially
          // since there can be negative offsets.
          // @method getPixelOrigin(): Point
          // Returns the projected pixel coordinates of the top left point of
          // the map layer (useful in custom layer and overlay implementations).
          getPixelOrigin: function() {
            this._checkIfLoaded();
            return this._pixelOrigin;
          },
          // @method getPixelWorldBounds(zoom?: Number): Bounds
          // Returns the world's bounds in pixel coordinates for zoom level `zoom`.
          // If `zoom` is omitted, the map's current zoom level is used.
          getPixelWorldBounds: function(zoom2) {
            return this.options.crs.getProjectedBounds(zoom2 === void 0 ? this.getZoom() : zoom2);
          },
          // @section Other Methods
          // @method getPane(pane: String|HTMLElement): HTMLElement
          // Returns a [map pane](#map-pane), given its name or its HTML element (its identity).
          getPane: function(pane) {
            return typeof pane === "string" ? this._panes[pane] : pane;
          },
          // @method getPanes(): Object
          // Returns a plain object containing the names of all [panes](#map-pane) as keys and
          // the panes as values.
          getPanes: function() {
            return this._panes;
          },
          // @method getContainer: HTMLElement
          // Returns the HTML element that contains the map.
          getContainer: function() {
            return this._container;
          },
          // @section Conversion Methods
          // @method getZoomScale(toZoom: Number, fromZoom: Number): Number
          // Returns the scale factor to be applied to a map transition from zoom level
          // `fromZoom` to `toZoom`. Used internally to help with zoom animations.
          getZoomScale: function(toZoom, fromZoom) {
            var crs = this.options.crs;
            fromZoom = fromZoom === void 0 ? this._zoom : fromZoom;
            return crs.scale(toZoom) / crs.scale(fromZoom);
          },
          // @method getScaleZoom(scale: Number, fromZoom: Number): Number
          // Returns the zoom level that the map would end up at, if it is at `fromZoom`
          // level and everything is scaled by a factor of `scale`. Inverse of
          // [`getZoomScale`](#map-getZoomScale).
          getScaleZoom: function(scale2, fromZoom) {
            var crs = this.options.crs;
            fromZoom = fromZoom === void 0 ? this._zoom : fromZoom;
            var zoom2 = crs.zoom(scale2 * crs.scale(fromZoom));
            return isNaN(zoom2) ? Infinity : zoom2;
          },
          // @method project(latlng: LatLng, zoom: Number): Point
          // Projects a geographical coordinate `LatLng` according to the projection
          // of the map's CRS, then scales it according to `zoom` and the CRS's
          // `Transformation`. The result is pixel coordinate relative to
          // the CRS origin.
          project: function(latlng, zoom2) {
            zoom2 = zoom2 === void 0 ? this._zoom : zoom2;
            return this.options.crs.latLngToPoint(toLatLng(latlng), zoom2);
          },
          // @method unproject(point: Point, zoom: Number): LatLng
          // Inverse of [`project`](#map-project).
          unproject: function(point, zoom2) {
            zoom2 = zoom2 === void 0 ? this._zoom : zoom2;
            return this.options.crs.pointToLatLng(toPoint(point), zoom2);
          },
          // @method layerPointToLatLng(point: Point): LatLng
          // Given a pixel coordinate relative to the [origin pixel](#map-getpixelorigin),
          // returns the corresponding geographical coordinate (for the current zoom level).
          layerPointToLatLng: function(point) {
            var projectedPoint = toPoint(point).add(this.getPixelOrigin());
            return this.unproject(projectedPoint);
          },
          // @method latLngToLayerPoint(latlng: LatLng): Point
          // Given a geographical coordinate, returns the corresponding pixel coordinate
          // relative to the [origin pixel](#map-getpixelorigin).
          latLngToLayerPoint: function(latlng) {
            var projectedPoint = this.project(toLatLng(latlng))._round();
            return projectedPoint._subtract(this.getPixelOrigin());
          },
          // @method wrapLatLng(latlng: LatLng): LatLng
          // Returns a `LatLng` where `lat` and `lng` has been wrapped according to the
          // map's CRS's `wrapLat` and `wrapLng` properties, if they are outside the
          // CRS's bounds.
          // By default this means longitude is wrapped around the dateline so its
          // value is between -180 and +180 degrees.
          wrapLatLng: function(latlng) {
            return this.options.crs.wrapLatLng(toLatLng(latlng));
          },
          // @method wrapLatLngBounds(bounds: LatLngBounds): LatLngBounds
          // Returns a `LatLngBounds` with the same size as the given one, ensuring that
          // its center is within the CRS's bounds.
          // By default this means the center longitude is wrapped around the dateline so its
          // value is between -180 and +180 degrees, and the majority of the bounds
          // overlaps the CRS's bounds.
          wrapLatLngBounds: function(latlng) {
            return this.options.crs.wrapLatLngBounds(toLatLngBounds(latlng));
          },
          // @method distance(latlng1: LatLng, latlng2: LatLng): Number
          // Returns the distance between two geographical coordinates according to
          // the map's CRS. By default this measures distance in meters.
          distance: function(latlng1, latlng2) {
            return this.options.crs.distance(toLatLng(latlng1), toLatLng(latlng2));
          },
          // @method containerPointToLayerPoint(point: Point): Point
          // Given a pixel coordinate relative to the map container, returns the corresponding
          // pixel coordinate relative to the [origin pixel](#map-getpixelorigin).
          containerPointToLayerPoint: function(point) {
            return toPoint(point).subtract(this._getMapPanePos());
          },
          // @method layerPointToContainerPoint(point: Point): Point
          // Given a pixel coordinate relative to the [origin pixel](#map-getpixelorigin),
          // returns the corresponding pixel coordinate relative to the map container.
          layerPointToContainerPoint: function(point) {
            return toPoint(point).add(this._getMapPanePos());
          },
          // @method containerPointToLatLng(point: Point): LatLng
          // Given a pixel coordinate relative to the map container, returns
          // the corresponding geographical coordinate (for the current zoom level).
          containerPointToLatLng: function(point) {
            var layerPoint = this.containerPointToLayerPoint(toPoint(point));
            return this.layerPointToLatLng(layerPoint);
          },
          // @method latLngToContainerPoint(latlng: LatLng): Point
          // Given a geographical coordinate, returns the corresponding pixel coordinate
          // relative to the map container.
          latLngToContainerPoint: function(latlng) {
            return this.layerPointToContainerPoint(this.latLngToLayerPoint(toLatLng(latlng)));
          },
          // @method mouseEventToContainerPoint(ev: MouseEvent): Point
          // Given a MouseEvent object, returns the pixel coordinate relative to the
          // map container where the event took place.
          mouseEventToContainerPoint: function(e) {
            return getMousePosition(e, this._container);
          },
          // @method mouseEventToLayerPoint(ev: MouseEvent): Point
          // Given a MouseEvent object, returns the pixel coordinate relative to
          // the [origin pixel](#map-getpixelorigin) where the event took place.
          mouseEventToLayerPoint: function(e) {
            return this.containerPointToLayerPoint(this.mouseEventToContainerPoint(e));
          },
          // @method mouseEventToLatLng(ev: MouseEvent): LatLng
          // Given a MouseEvent object, returns geographical coordinate where the
          // event took place.
          mouseEventToLatLng: function(e) {
            return this.layerPointToLatLng(this.mouseEventToLayerPoint(e));
          },
          // map initialization methods
          _initContainer: function(id) {
            var container = this._container = get(id);
            if (!container) {
              throw new Error("Map container not found.");
            } else if (container._leaflet_id) {
              throw new Error("Map container is already initialized.");
            }
            on(container, "scroll", this._onScroll, this);
            this._containerId = stamp(container);
          },
          _initLayout: function() {
            var container = this._container;
            this._fadeAnimated = this.options.fadeAnimation && Browser.any3d;
            addClass(container, "leaflet-container" + (Browser.touch ? " leaflet-touch" : "") + (Browser.retina ? " leaflet-retina" : "") + (Browser.ielt9 ? " leaflet-oldie" : "") + (Browser.safari ? " leaflet-safari" : "") + (this._fadeAnimated ? " leaflet-fade-anim" : ""));
            var position = getStyle(container, "position");
            if (position !== "absolute" && position !== "relative" && position !== "fixed" && position !== "sticky") {
              container.style.position = "relative";
            }
            this._initPanes();
            if (this._initControlPos) {
              this._initControlPos();
            }
          },
          _initPanes: function() {
            var panes = this._panes = {};
            this._paneRenderers = {};
            this._mapPane = this.createPane("mapPane", this._container);
            setPosition(this._mapPane, new Point(0, 0));
            this.createPane("tilePane");
            this.createPane("overlayPane");
            this.createPane("shadowPane");
            this.createPane("markerPane");
            this.createPane("tooltipPane");
            this.createPane("popupPane");
            if (!this.options.markerZoomAnimation) {
              addClass(panes.markerPane, "leaflet-zoom-hide");
              addClass(panes.shadowPane, "leaflet-zoom-hide");
            }
          },
          // private methods that modify map state
          // @section Map state change events
          _resetView: function(center, zoom2, noMoveStart) {
            setPosition(this._mapPane, new Point(0, 0));
            var loading = !this._loaded;
            this._loaded = true;
            zoom2 = this._limitZoom(zoom2);
            this.fire("viewprereset");
            var zoomChanged = this._zoom !== zoom2;
            this._moveStart(zoomChanged, noMoveStart)._move(center, zoom2)._moveEnd(zoomChanged);
            this.fire("viewreset");
            if (loading) {
              this.fire("load");
            }
          },
          _moveStart: function(zoomChanged, noMoveStart) {
            if (zoomChanged) {
              this.fire("zoomstart");
            }
            if (!noMoveStart) {
              this.fire("movestart");
            }
            return this;
          },
          _move: function(center, zoom2, data, supressEvent) {
            if (zoom2 === void 0) {
              zoom2 = this._zoom;
            }
            var zoomChanged = this._zoom !== zoom2;
            this._zoom = zoom2;
            this._lastCenter = center;
            this._pixelOrigin = this._getNewPixelOrigin(center);
            if (!supressEvent) {
              if (zoomChanged || data && data.pinch) {
                this.fire("zoom", data);
              }
              this.fire("move", data);
            } else if (data && data.pinch) {
              this.fire("zoom", data);
            }
            return this;
          },
          _moveEnd: function(zoomChanged) {
            if (zoomChanged) {
              this.fire("zoomend");
            }
            return this.fire("moveend");
          },
          _stop: function() {
            cancelAnimFrame(this._flyToFrame);
            if (this._panAnim) {
              this._panAnim.stop();
            }
            return this;
          },
          _rawPanBy: function(offset) {
            setPosition(this._mapPane, this._getMapPanePos().subtract(offset));
          },
          _getZoomSpan: function() {
            return this.getMaxZoom() - this.getMinZoom();
          },
          _panInsideMaxBounds: function() {
            if (!this._enforcingBounds) {
              this.panInsideBounds(this.options.maxBounds);
            }
          },
          _checkIfLoaded: function() {
            if (!this._loaded) {
              throw new Error("Set map center and zoom first.");
            }
          },
          // DOM event handling
          // @section Interaction events
          _initEvents: function(remove2) {
            this._targets = {};
            this._targets[stamp(this._container)] = this;
            var onOff = remove2 ? off : on;
            onOff(this._container, "click dblclick mousedown mouseup mouseover mouseout mousemove contextmenu keypress keydown keyup", this._handleDOMEvent, this);
            if (this.options.trackResize) {
              onOff(window, "resize", this._onResize, this);
            }
            if (Browser.any3d && this.options.transform3DLimit) {
              (remove2 ? this.off : this.on).call(this, "moveend", this._onMoveEnd);
            }
          },
          _onResize: function() {
            cancelAnimFrame(this._resizeRequest);
            this._resizeRequest = requestAnimFrame(
              function() {
                this.invalidateSize({ debounceMoveend: true });
              },
              this
            );
          },
          _onScroll: function() {
            this._container.scrollTop = 0;
            this._container.scrollLeft = 0;
          },
          _onMoveEnd: function() {
            var pos = this._getMapPanePos();
            if (Math.max(Math.abs(pos.x), Math.abs(pos.y)) >= this.options.transform3DLimit) {
              this._resetView(this.getCenter(), this.getZoom());
            }
          },
          _findEventTargets: function(e, type) {
            var targets = [], target, isHover = type === "mouseout" || type === "mouseover", src = e.target || e.srcElement, dragging = false;
            while (src) {
              target = this._targets[stamp(src)];
              if (target && (type === "click" || type === "preclick") && this._draggableMoved(target)) {
                dragging = true;
                break;
              }
              if (target && target.listens(type, true)) {
                if (isHover && !isExternalTarget(src, e)) {
                  break;
                }
                targets.push(target);
                if (isHover) {
                  break;
                }
              }
              if (src === this._container) {
                break;
              }
              src = src.parentNode;
            }
            if (!targets.length && !dragging && !isHover && this.listens(type, true)) {
              targets = [this];
            }
            return targets;
          },
          _isClickDisabled: function(el) {
            while (el && el !== this._container) {
              if (el["_leaflet_disable_click"]) {
                return true;
              }
              el = el.parentNode;
            }
          },
          _handleDOMEvent: function(e) {
            var el = e.target || e.srcElement;
            if (!this._loaded || el["_leaflet_disable_events"] || e.type === "click" && this._isClickDisabled(el)) {
              return;
            }
            var type = e.type;
            if (type === "mousedown") {
              preventOutline(el);
            }
            this._fireDOMEvent(e, type);
          },
          _mouseEvents: ["click", "dblclick", "mouseover", "mouseout", "contextmenu"],
          _fireDOMEvent: function(e, type, canvasTargets) {
            if (e.type === "click") {
              var synth = extend({}, e);
              synth.type = "preclick";
              this._fireDOMEvent(synth, synth.type, canvasTargets);
            }
            var targets = this._findEventTargets(e, type);
            if (canvasTargets) {
              var filtered = [];
              for (var i = 0; i < canvasTargets.length; i++) {
                if (canvasTargets[i].listens(type, true)) {
                  filtered.push(canvasTargets[i]);
                }
              }
              targets = filtered.concat(targets);
            }
            if (!targets.length) {
              return;
            }
            if (type === "contextmenu") {
              preventDefault(e);
            }
            var target = targets[0];
            var data = {
              originalEvent: e
            };
            if (e.type !== "keypress" && e.type !== "keydown" && e.type !== "keyup") {
              var isMarker = target.getLatLng && (!target._radius || target._radius <= 10);
              data.containerPoint = isMarker ? this.latLngToContainerPoint(target.getLatLng()) : this.mouseEventToContainerPoint(e);
              data.layerPoint = this.containerPointToLayerPoint(data.containerPoint);
              data.latlng = isMarker ? target.getLatLng() : this.layerPointToLatLng(data.layerPoint);
            }
            for (i = 0; i < targets.length; i++) {
              targets[i].fire(type, data, true);
              if (data.originalEvent._stopped || targets[i].options.bubblingMouseEvents === false && indexOf(this._mouseEvents, type) !== -1) {
                return;
              }
            }
          },
          _draggableMoved: function(obj) {
            obj = obj.dragging && obj.dragging.enabled() ? obj : this;
            return obj.dragging && obj.dragging.moved() || this.boxZoom && this.boxZoom.moved();
          },
          _clearHandlers: function() {
            for (var i = 0, len = this._handlers.length; i < len; i++) {
              this._handlers[i].disable();
            }
          },
          // @section Other Methods
          // @method whenReady(fn: Function, context?: Object): this
          // Runs the given function `fn` when the map gets initialized with
          // a view (center and zoom) and at least one layer, or immediately
          // if it's already initialized, optionally passing a function context.
          whenReady: function(callback, context) {
            if (this._loaded) {
              callback.call(context || this, { target: this });
            } else {
              this.on("load", callback, context);
            }
            return this;
          },
          // private methods for getting map state
          _getMapPanePos: function() {
            return getPosition(this._mapPane) || new Point(0, 0);
          },
          _moved: function() {
            var pos = this._getMapPanePos();
            return pos && !pos.equals([0, 0]);
          },
          _getTopLeftPoint: function(center, zoom2) {
            var pixelOrigin = center && zoom2 !== void 0 ? this._getNewPixelOrigin(center, zoom2) : this.getPixelOrigin();
            return pixelOrigin.subtract(this._getMapPanePos());
          },
          _getNewPixelOrigin: function(center, zoom2) {
            var viewHalf = this.getSize()._divideBy(2);
            return this.project(center, zoom2)._subtract(viewHalf)._add(this._getMapPanePos())._round();
          },
          _latLngToNewLayerPoint: function(latlng, zoom2, center) {
            var topLeft = this._getNewPixelOrigin(center, zoom2);
            return this.project(latlng, zoom2)._subtract(topLeft);
          },
          _latLngBoundsToNewLayerBounds: function(latLngBounds, zoom2, center) {
            var topLeft = this._getNewPixelOrigin(center, zoom2);
            return toBounds([
              this.project(latLngBounds.getSouthWest(), zoom2)._subtract(topLeft),
              this.project(latLngBounds.getNorthWest(), zoom2)._subtract(topLeft),
              this.project(latLngBounds.getSouthEast(), zoom2)._subtract(topLeft),
              this.project(latLngBounds.getNorthEast(), zoom2)._subtract(topLeft)
            ]);
          },
          // layer point of the current center
          _getCenterLayerPoint: function() {
            return this.containerPointToLayerPoint(this.getSize()._divideBy(2));
          },
          // offset of the specified place to the current center in pixels
          _getCenterOffset: function(latlng) {
            return this.latLngToLayerPoint(latlng).subtract(this._getCenterLayerPoint());
          },
          // adjust center for view to get inside bounds
          _limitCenter: function(center, zoom2, bounds) {
            if (!bounds) {
              return center;
            }
            var centerPoint = this.project(center, zoom2), viewHalf = this.getSize().divideBy(2), viewBounds = new Bounds(centerPoint.subtract(viewHalf), centerPoint.add(viewHalf)), offset = this._getBoundsOffset(viewBounds, bounds, zoom2);
            if (Math.abs(offset.x) <= 1 && Math.abs(offset.y) <= 1) {
              return center;
            }
            return this.unproject(centerPoint.add(offset), zoom2);
          },
          // adjust offset for view to get inside bounds
          _limitOffset: function(offset, bounds) {
            if (!bounds) {
              return offset;
            }
            var viewBounds = this.getPixelBounds(), newBounds = new Bounds(viewBounds.min.add(offset), viewBounds.max.add(offset));
            return offset.add(this._getBoundsOffset(newBounds, bounds));
          },
          // returns offset needed for pxBounds to get inside maxBounds at a specified zoom
          _getBoundsOffset: function(pxBounds, maxBounds, zoom2) {
            var projectedMaxBounds = toBounds(
              this.project(maxBounds.getNorthEast(), zoom2),
              this.project(maxBounds.getSouthWest(), zoom2)
            ), minOffset = projectedMaxBounds.min.subtract(pxBounds.min), maxOffset = projectedMaxBounds.max.subtract(pxBounds.max), dx = this._rebound(minOffset.x, -maxOffset.x), dy = this._rebound(minOffset.y, -maxOffset.y);
            return new Point(dx, dy);
          },
          _rebound: function(left, right) {
            return left + right > 0 ? Math.round(left - right) / 2 : Math.max(0, Math.ceil(left)) - Math.max(0, Math.floor(right));
          },
          _limitZoom: function(zoom2) {
            var min = this.getMinZoom(), max = this.getMaxZoom(), snap = Browser.any3d ? this.options.zoomSnap : 1;
            if (snap) {
              zoom2 = Math.round(zoom2 / snap) * snap;
            }
            return Math.max(min, Math.min(max, zoom2));
          },
          _onPanTransitionStep: function() {
            this.fire("move");
          },
          _onPanTransitionEnd: function() {
            removeClass(this._mapPane, "leaflet-pan-anim");
            this.fire("moveend");
          },
          _tryAnimatedPan: function(center, options) {
            var offset = this._getCenterOffset(center)._trunc();
            if ((options && options.animate) !== true && !this.getSize().contains(offset)) {
              return false;
            }
            this.panBy(offset, options);
            return true;
          },
          _createAnimProxy: function() {
            var proxy = this._proxy = create$1("div", "leaflet-proxy leaflet-zoom-animated");
            this._panes.mapPane.appendChild(proxy);
            this.on("zoomanim", function(e) {
              var prop = TRANSFORM, transform = this._proxy.style[prop];
              setTransform(this._proxy, this.project(e.center, e.zoom), this.getZoomScale(e.zoom, 1));
              if (transform === this._proxy.style[prop] && this._animatingZoom) {
                this._onZoomTransitionEnd();
              }
            }, this);
            this.on("load moveend", this._animMoveEnd, this);
            this._on("unload", this._destroyAnimProxy, this);
          },
          _destroyAnimProxy: function() {
            remove(this._proxy);
            this.off("load moveend", this._animMoveEnd, this);
            delete this._proxy;
          },
          _animMoveEnd: function() {
            var c = this.getCenter(), z = this.getZoom();
            setTransform(this._proxy, this.project(c, z), this.getZoomScale(z, 1));
          },
          _catchTransitionEnd: function(e) {
            if (this._animatingZoom && e.propertyName.indexOf("transform") >= 0) {
              this._onZoomTransitionEnd();
            }
          },
          _nothingToAnimate: function() {
            return !this._container.getElementsByClassName("leaflet-zoom-animated").length;
          },
          _tryAnimatedZoom: function(center, zoom2, options) {
            if (this._animatingZoom) {
              return true;
            }
            options = options || {};
            if (!this._zoomAnimated || options.animate === false || this._nothingToAnimate() || Math.abs(zoom2 - this._zoom) > this.options.zoomAnimationThreshold) {
              return false;
            }
            var scale2 = this.getZoomScale(zoom2), offset = this._getCenterOffset(center)._divideBy(1 - 1 / scale2);
            if (options.animate !== true && !this.getSize().contains(offset)) {
              return false;
            }
            requestAnimFrame(function() {
              this._moveStart(true, options.noMoveStart || false)._animateZoom(center, zoom2, true);
            }, this);
            return true;
          },
          _animateZoom: function(center, zoom2, startAnim, noUpdate) {
            if (!this._mapPane) {
              return;
            }
            if (startAnim) {
              this._animatingZoom = true;
              this._animateToCenter = center;
              this._animateToZoom = zoom2;
              addClass(this._mapPane, "leaflet-zoom-anim");
            }
            this.fire("zoomanim", {
              center,
              zoom: zoom2,
              noUpdate
            });
            if (!this._tempFireZoomEvent) {
              this._tempFireZoomEvent = this._zoom !== this._animateToZoom;
            }
            this._move(this._animateToCenter, this._animateToZoom, void 0, true);
            setTimeout(bind(this._onZoomTransitionEnd, this), 250);
          },
          _onZoomTransitionEnd: function() {
            if (!this._animatingZoom) {
              return;
            }
            if (this._mapPane) {
              removeClass(this._mapPane, "leaflet-zoom-anim");
            }
            this._animatingZoom = false;
            this._move(this._animateToCenter, this._animateToZoom, void 0, true);
            if (this._tempFireZoomEvent) {
              this.fire("zoom");
            }
            delete this._tempFireZoomEvent;
            this.fire("move");
            this._moveEnd(true);
          }
        });
        function createMap(id, options) {
          return new Map2(id, options);
        }
        var Control = Class.extend({
          // @section
          // @aka Control Options
          options: {
            // @option position: String = 'topright'
            // The position of the control (one of the map corners). Possible values are `'topleft'`,
            // `'topright'`, `'bottomleft'` or `'bottomright'`
            position: "topright"
          },
          initialize: function(options) {
            setOptions(this, options);
          },
          /* @section
           * Classes extending L.Control will inherit the following methods:
           *
           * @method getPosition: string
           * Returns the position of the control.
           */
          getPosition: function() {
            return this.options.position;
          },
          // @method setPosition(position: string): this
          // Sets the position of the control.
          setPosition: function(position) {
            var map = this._map;
            if (map) {
              map.removeControl(this);
            }
            this.options.position = position;
            if (map) {
              map.addControl(this);
            }
            return this;
          },
          // @method getContainer: HTMLElement
          // Returns the HTMLElement that contains the control.
          getContainer: function() {
            return this._container;
          },
          // @method addTo(map: Map): this
          // Adds the control to the given map.
          addTo: function(map) {
            this.remove();
            this._map = map;
            var container = this._container = this.onAdd(map), pos = this.getPosition(), corner = map._controlCorners[pos];
            addClass(container, "leaflet-control");
            if (pos.indexOf("bottom") !== -1) {
              corner.insertBefore(container, corner.firstChild);
            } else {
              corner.appendChild(container);
            }
            this._map.on("unload", this.remove, this);
            return this;
          },
          // @method remove: this
          // Removes the control from the map it is currently active on.
          remove: function() {
            if (!this._map) {
              return this;
            }
            remove(this._container);
            if (this.onRemove) {
              this.onRemove(this._map);
            }
            this._map.off("unload", this.remove, this);
            this._map = null;
            return this;
          },
          _refocusOnMap: function(e) {
            if (this._map && e && e.screenX > 0 && e.screenY > 0) {
              this._map.getContainer().focus();
            }
          }
        });
        var control = function(options) {
          return new Control(options);
        };
        Map2.include({
          // @method addControl(control: Control): this
          // Adds the given control to the map
          addControl: function(control2) {
            control2.addTo(this);
            return this;
          },
          // @method removeControl(control: Control): this
          // Removes the given control from the map
          removeControl: function(control2) {
            control2.remove();
            return this;
          },
          _initControlPos: function() {
            var corners = this._controlCorners = {}, l = "leaflet-", container = this._controlContainer = create$1("div", l + "control-container", this._container);
            function createCorner(vSide, hSide) {
              var className = l + vSide + " " + l + hSide;
              corners[vSide + hSide] = create$1("div", className, container);
            }
            createCorner("top", "left");
            createCorner("top", "right");
            createCorner("bottom", "left");
            createCorner("bottom", "right");
          },
          _clearControlPos: function() {
            for (var i in this._controlCorners) {
              remove(this._controlCorners[i]);
            }
            remove(this._controlContainer);
            delete this._controlCorners;
            delete this._controlContainer;
          }
        });
        var Layers = Control.extend({
          // @section
          // @aka Control.Layers options
          options: {
            // @option collapsed: Boolean = true
            // If `true`, the control will be collapsed into an icon and expanded on mouse hover, touch, or keyboard activation.
            collapsed: true,
            position: "topright",
            // @option autoZIndex: Boolean = true
            // If `true`, the control will assign zIndexes in increasing order to all of its layers so that the order is preserved when switching them on/off.
            autoZIndex: true,
            // @option hideSingleBase: Boolean = false
            // If `true`, the base layers in the control will be hidden when there is only one.
            hideSingleBase: false,
            // @option sortLayers: Boolean = false
            // Whether to sort the layers. When `false`, layers will keep the order
            // in which they were added to the control.
            sortLayers: false,
            // @option sortFunction: Function = *
            // A [compare function](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/sort)
            // that will be used for sorting the layers, when `sortLayers` is `true`.
            // The function receives both the `L.Layer` instances and their names, as in
            // `sortFunction(layerA, layerB, nameA, nameB)`.
            // By default, it sorts layers alphabetically by their name.
            sortFunction: function(layerA, layerB, nameA, nameB) {
              return nameA < nameB ? -1 : nameB < nameA ? 1 : 0;
            }
          },
          initialize: function(baseLayers, overlays, options) {
            setOptions(this, options);
            this._layerControlInputs = [];
            this._layers = [];
            this._lastZIndex = 0;
            this._handlingClick = false;
            this._preventClick = false;
            for (var i in baseLayers) {
              this._addLayer(baseLayers[i], i);
            }
            for (i in overlays) {
              this._addLayer(overlays[i], i, true);
            }
          },
          onAdd: function(map) {
            this._initLayout();
            this._update();
            this._map = map;
            map.on("zoomend", this._checkDisabledLayers, this);
            for (var i = 0; i < this._layers.length; i++) {
              this._layers[i].layer.on("add remove", this._onLayerChange, this);
            }
            return this._container;
          },
          addTo: function(map) {
            Control.prototype.addTo.call(this, map);
            return this._expandIfNotCollapsed();
          },
          onRemove: function() {
            this._map.off("zoomend", this._checkDisabledLayers, this);
            for (var i = 0; i < this._layers.length; i++) {
              this._layers[i].layer.off("add remove", this._onLayerChange, this);
            }
          },
          // @method addBaseLayer(layer: Layer, name: String): this
          // Adds a base layer (radio button entry) with the given name to the control.
          addBaseLayer: function(layer, name) {
            this._addLayer(layer, name);
            return this._map ? this._update() : this;
          },
          // @method addOverlay(layer: Layer, name: String): this
          // Adds an overlay (checkbox entry) with the given name to the control.
          addOverlay: function(layer, name) {
            this._addLayer(layer, name, true);
            return this._map ? this._update() : this;
          },
          // @method removeLayer(layer: Layer): this
          // Remove the given layer from the control.
          removeLayer: function(layer) {
            layer.off("add remove", this._onLayerChange, this);
            var obj = this._getLayer(stamp(layer));
            if (obj) {
              this._layers.splice(this._layers.indexOf(obj), 1);
            }
            return this._map ? this._update() : this;
          },
          // @method expand(): this
          // Expand the control container if collapsed.
          expand: function() {
            addClass(this._container, "leaflet-control-layers-expanded");
            this._section.style.height = null;
            var acceptableHeight = this._map.getSize().y - (this._container.offsetTop + 50);
            if (acceptableHeight < this._section.clientHeight) {
              addClass(this._section, "leaflet-control-layers-scrollbar");
              this._section.style.height = acceptableHeight + "px";
            } else {
              removeClass(this._section, "leaflet-control-layers-scrollbar");
            }
            this._checkDisabledLayers();
            return this;
          },
          // @method collapse(): this
          // Collapse the control container if expanded.
          collapse: function() {
            removeClass(this._container, "leaflet-control-layers-expanded");
            return this;
          },
          _initLayout: function() {
            var className = "leaflet-control-layers", container = this._container = create$1("div", className), collapsed = this.options.collapsed;
            container.setAttribute("aria-haspopup", true);
            disableClickPropagation(container);
            disableScrollPropagation(container);
            var section = this._section = create$1("section", className + "-list");
            if (collapsed) {
              this._map.on("click", this.collapse, this);
              on(container, {
                mouseenter: this._expandSafely,
                mouseleave: this.collapse
              }, this);
            }
            var link = this._layersLink = create$1("a", className + "-toggle", container);
            link.href = "#";
            link.title = "Layers";
            link.setAttribute("role", "button");
            on(link, {
              keydown: function(e) {
                if (e.keyCode === 13) {
                  this._expandSafely();
                }
              },
              // Certain screen readers intercept the key event and instead send a click event
              click: function(e) {
                preventDefault(e);
                this._expandSafely();
              }
            }, this);
            if (!collapsed) {
              this.expand();
            }
            this._baseLayersList = create$1("div", className + "-base", section);
            this._separator = create$1("div", className + "-separator", section);
            this._overlaysList = create$1("div", className + "-overlays", section);
            container.appendChild(section);
          },
          _getLayer: function(id) {
            for (var i = 0; i < this._layers.length; i++) {
              if (this._layers[i] && stamp(this._layers[i].layer) === id) {
                return this._layers[i];
              }
            }
          },
          _addLayer: function(layer, name, overlay) {
            if (this._map) {
              layer.on("add remove", this._onLayerChange, this);
            }
            this._layers.push({
              layer,
              name,
              overlay
            });
            if (this.options.sortLayers) {
              this._layers.sort(bind(function(a, b) {
                return this.options.sortFunction(a.layer, b.layer, a.name, b.name);
              }, this));
            }
            if (this.options.autoZIndex && layer.setZIndex) {
              this._lastZIndex++;
              layer.setZIndex(this._lastZIndex);
            }
            this._expandIfNotCollapsed();
          },
          _update: function() {
            if (!this._container) {
              return this;
            }
            empty(this._baseLayersList);
            empty(this._overlaysList);
            this._layerControlInputs = [];
            var baseLayersPresent, overlaysPresent, i, obj, baseLayersCount = 0;
            for (i = 0; i < this._layers.length; i++) {
              obj = this._layers[i];
              this._addItem(obj);
              overlaysPresent = overlaysPresent || obj.overlay;
              baseLayersPresent = baseLayersPresent || !obj.overlay;
              baseLayersCount += !obj.overlay ? 1 : 0;
            }
            if (this.options.hideSingleBase) {
              baseLayersPresent = baseLayersPresent && baseLayersCount > 1;
              this._baseLayersList.style.display = baseLayersPresent ? "" : "none";
            }
            this._separator.style.display = overlaysPresent && baseLayersPresent ? "" : "none";
            return this;
          },
          _onLayerChange: function(e) {
            if (!this._handlingClick) {
              this._update();
            }
            var obj = this._getLayer(stamp(e.target));
            var type = obj.overlay ? e.type === "add" ? "overlayadd" : "overlayremove" : e.type === "add" ? "baselayerchange" : null;
            if (type) {
              this._map.fire(type, obj);
            }
          },
          // IE7 bugs out if you create a radio dynamically, so you have to do it this hacky way (see https://stackoverflow.com/a/119079)
          _createRadioElement: function(name, checked) {
            var radioHtml = '<input type="radio" class="leaflet-control-layers-selector" name="' + name + '"' + (checked ? ' checked="checked"' : "") + "/>";
            var radioFragment = document.createElement("div");
            radioFragment.innerHTML = radioHtml;
            return radioFragment.firstChild;
          },
          _addItem: function(obj) {
            var label = document.createElement("label"), checked = this._map.hasLayer(obj.layer), input;
            if (obj.overlay) {
              input = document.createElement("input");
              input.type = "checkbox";
              input.className = "leaflet-control-layers-selector";
              input.defaultChecked = checked;
            } else {
              input = this._createRadioElement("leaflet-base-layers_" + stamp(this), checked);
            }
            this._layerControlInputs.push(input);
            input.layerId = stamp(obj.layer);
            on(input, "click", this._onInputClick, this);
            var name = document.createElement("span");
            name.innerHTML = " " + obj.name;
            var holder = document.createElement("span");
            label.appendChild(holder);
            holder.appendChild(input);
            holder.appendChild(name);
            var container = obj.overlay ? this._overlaysList : this._baseLayersList;
            container.appendChild(label);
            this._checkDisabledLayers();
            return label;
          },
          _onInputClick: function() {
            if (this._preventClick) {
              return;
            }
            var inputs = this._layerControlInputs, input, layer;
            var addedLayers = [], removedLayers = [];
            this._handlingClick = true;
            for (var i = inputs.length - 1; i >= 0; i--) {
              input = inputs[i];
              layer = this._getLayer(input.layerId).layer;
              if (input.checked) {
                addedLayers.push(layer);
              } else if (!input.checked) {
                removedLayers.push(layer);
              }
            }
            for (i = 0; i < removedLayers.length; i++) {
              if (this._map.hasLayer(removedLayers[i])) {
                this._map.removeLayer(removedLayers[i]);
              }
            }
            for (i = 0; i < addedLayers.length; i++) {
              if (!this._map.hasLayer(addedLayers[i])) {
                this._map.addLayer(addedLayers[i]);
              }
            }
            this._handlingClick = false;
            this._refocusOnMap();
          },
          _checkDisabledLayers: function() {
            var inputs = this._layerControlInputs, input, layer, zoom2 = this._map.getZoom();
            for (var i = inputs.length - 1; i >= 0; i--) {
              input = inputs[i];
              layer = this._getLayer(input.layerId).layer;
              input.disabled = layer.options.minZoom !== void 0 && zoom2 < layer.options.minZoom || layer.options.maxZoom !== void 0 && zoom2 > layer.options.maxZoom;
            }
          },
          _expandIfNotCollapsed: function() {
            if (this._map && !this.options.collapsed) {
              this.expand();
            }
            return this;
          },
          _expandSafely: function() {
            var section = this._section;
            this._preventClick = true;
            on(section, "click", preventDefault);
            this.expand();
            var that = this;
            setTimeout(function() {
              off(section, "click", preventDefault);
              that._preventClick = false;
            });
          }
        });
        var layers = function(baseLayers, overlays, options) {
          return new Layers(baseLayers, overlays, options);
        };
        var Zoom = Control.extend({
          // @section
          // @aka Control.Zoom options
          options: {
            position: "topleft",
            // @option zoomInText: String = '<span aria-hidden="true">+</span>'
            // The text set on the 'zoom in' button.
            zoomInText: '<span aria-hidden="true">+</span>',
            // @option zoomInTitle: String = 'Zoom in'
            // The title set on the 'zoom in' button.
            zoomInTitle: "Zoom in",
            // @option zoomOutText: String = '<span aria-hidden="true">&#x2212;</span>'
            // The text set on the 'zoom out' button.
            zoomOutText: '<span aria-hidden="true">&#x2212;</span>',
            // @option zoomOutTitle: String = 'Zoom out'
            // The title set on the 'zoom out' button.
            zoomOutTitle: "Zoom out"
          },
          onAdd: function(map) {
            var zoomName = "leaflet-control-zoom", container = create$1("div", zoomName + " leaflet-bar"), options = this.options;
            this._zoomInButton = this._createButton(
              options.zoomInText,
              options.zoomInTitle,
              zoomName + "-in",
              container,
              this._zoomIn
            );
            this._zoomOutButton = this._createButton(
              options.zoomOutText,
              options.zoomOutTitle,
              zoomName + "-out",
              container,
              this._zoomOut
            );
            this._updateDisabled();
            map.on("zoomend zoomlevelschange", this._updateDisabled, this);
            return container;
          },
          onRemove: function(map) {
            map.off("zoomend zoomlevelschange", this._updateDisabled, this);
          },
          disable: function() {
            this._disabled = true;
            this._updateDisabled();
            return this;
          },
          enable: function() {
            this._disabled = false;
            this._updateDisabled();
            return this;
          },
          _zoomIn: function(e) {
            if (!this._disabled && this._map._zoom < this._map.getMaxZoom()) {
              this._map.zoomIn(this._map.options.zoomDelta * (e.shiftKey ? 3 : 1));
            }
          },
          _zoomOut: function(e) {
            if (!this._disabled && this._map._zoom > this._map.getMinZoom()) {
              this._map.zoomOut(this._map.options.zoomDelta * (e.shiftKey ? 3 : 1));
            }
          },
          _createButton: function(html, title, className, container, fn) {
            var link = create$1("a", className, container);
            link.innerHTML = html;
            link.href = "#";
            link.title = title;
            link.setAttribute("role", "button");
            link.setAttribute("aria-label", title);
            disableClickPropagation(link);
            on(link, "click", stop);
            on(link, "click", fn, this);
            on(link, "click", this._refocusOnMap, this);
            return link;
          },
          _updateDisabled: function() {
            var map = this._map, className = "leaflet-disabled";
            removeClass(this._zoomInButton, className);
            removeClass(this._zoomOutButton, className);
            this._zoomInButton.setAttribute("aria-disabled", "false");
            this._zoomOutButton.setAttribute("aria-disabled", "false");
            if (this._disabled || map._zoom === map.getMinZoom()) {
              addClass(this._zoomOutButton, className);
              this._zoomOutButton.setAttribute("aria-disabled", "true");
            }
            if (this._disabled || map._zoom === map.getMaxZoom()) {
              addClass(this._zoomInButton, className);
              this._zoomInButton.setAttribute("aria-disabled", "true");
            }
          }
        });
        Map2.mergeOptions({
          zoomControl: true
        });
        Map2.addInitHook(function() {
          if (this.options.zoomControl) {
            this.zoomControl = new Zoom();
            this.addControl(this.zoomControl);
          }
        });
        var zoom = function(options) {
          return new Zoom(options);
        };
        var Scale = Control.extend({
          // @section
          // @aka Control.Scale options
          options: {
            position: "bottomleft",
            // @option maxWidth: Number = 100
            // Maximum width of the control in pixels. The width is set dynamically to show round values (e.g. 100, 200, 500).
            maxWidth: 100,
            // @option metric: Boolean = True
            // Whether to show the metric scale line (m/km).
            metric: true,
            // @option imperial: Boolean = True
            // Whether to show the imperial scale line (mi/ft).
            imperial: true
            // @option updateWhenIdle: Boolean = false
            // If `true`, the control is updated on [`moveend`](#map-moveend), otherwise it's always up-to-date (updated on [`move`](#map-move)).
          },
          onAdd: function(map) {
            var className = "leaflet-control-scale", container = create$1("div", className), options = this.options;
            this._addScales(options, className + "-line", container);
            map.on(options.updateWhenIdle ? "moveend" : "move", this._update, this);
            map.whenReady(this._update, this);
            return container;
          },
          onRemove: function(map) {
            map.off(this.options.updateWhenIdle ? "moveend" : "move", this._update, this);
          },
          _addScales: function(options, className, container) {
            if (options.metric) {
              this._mScale = create$1("div", className, container);
            }
            if (options.imperial) {
              this._iScale = create$1("div", className, container);
            }
          },
          _update: function() {
            var map = this._map, y = map.getSize().y / 2;
            var maxMeters = map.distance(
              map.containerPointToLatLng([0, y]),
              map.containerPointToLatLng([this.options.maxWidth, y])
            );
            this._updateScales(maxMeters);
          },
          _updateScales: function(maxMeters) {
            if (this.options.metric && maxMeters) {
              this._updateMetric(maxMeters);
            }
            if (this.options.imperial && maxMeters) {
              this._updateImperial(maxMeters);
            }
          },
          _updateMetric: function(maxMeters) {
            var meters = this._getRoundNum(maxMeters), label = meters < 1e3 ? meters + " m" : meters / 1e3 + " km";
            this._updateScale(this._mScale, label, meters / maxMeters);
          },
          _updateImperial: function(maxMeters) {
            var maxFeet = maxMeters * 3.2808399, maxMiles, miles, feet;
            if (maxFeet > 5280) {
              maxMiles = maxFeet / 5280;
              miles = this._getRoundNum(maxMiles);
              this._updateScale(this._iScale, miles + " mi", miles / maxMiles);
            } else {
              feet = this._getRoundNum(maxFeet);
              this._updateScale(this._iScale, feet + " ft", feet / maxFeet);
            }
          },
          _updateScale: function(scale2, text, ratio) {
            scale2.style.width = Math.round(this.options.maxWidth * ratio) + "px";
            scale2.innerHTML = text;
          },
          _getRoundNum: function(num) {
            var pow10 = Math.pow(10, (Math.floor(num) + "").length - 1), d = num / pow10;
            d = d >= 10 ? 10 : d >= 5 ? 5 : d >= 3 ? 3 : d >= 2 ? 2 : 1;
            return pow10 * d;
          }
        });
        var scale = function(options) {
          return new Scale(options);
        };
        var ukrainianFlag = '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="12" height="8" viewBox="0 0 12 8" class="leaflet-attribution-flag"><path fill="#4C7BE1" d="M0 0h12v4H0z"/><path fill="#FFD500" d="M0 4h12v3H0z"/><path fill="#E0BC00" d="M0 7h12v1H0z"/></svg>';
        var Attribution = Control.extend({
          // @section
          // @aka Control.Attribution options
          options: {
            position: "bottomright",
            // @option prefix: String|false = 'Leaflet'
            // The HTML text shown before the attributions. Pass `false` to disable.
            prefix: '<a href="https://leafletjs.com" title="A JavaScript library for interactive maps">' + (Browser.inlineSvg ? ukrainianFlag + " " : "") + "Leaflet</a>"
          },
          initialize: function(options) {
            setOptions(this, options);
            this._attributions = {};
          },
          onAdd: function(map) {
            map.attributionControl = this;
            this._container = create$1("div", "leaflet-control-attribution");
            disableClickPropagation(this._container);
            for (var i in map._layers) {
              if (map._layers[i].getAttribution) {
                this.addAttribution(map._layers[i].getAttribution());
              }
            }
            this._update();
            map.on("layeradd", this._addAttribution, this);
            return this._container;
          },
          onRemove: function(map) {
            map.off("layeradd", this._addAttribution, this);
          },
          _addAttribution: function(ev) {
            if (ev.layer.getAttribution) {
              this.addAttribution(ev.layer.getAttribution());
              ev.layer.once("remove", function() {
                this.removeAttribution(ev.layer.getAttribution());
              }, this);
            }
          },
          // @method setPrefix(prefix: String|false): this
          // The HTML text shown before the attributions. Pass `false` to disable.
          setPrefix: function(prefix) {
            this.options.prefix = prefix;
            this._update();
            return this;
          },
          // @method addAttribution(text: String): this
          // Adds an attribution text (e.g. `'&copy; OpenStreetMap contributors'`).
          addAttribution: function(text) {
            if (!text) {
              return this;
            }
            if (!this._attributions[text]) {
              this._attributions[text] = 0;
            }
            this._attributions[text]++;
            this._update();
            return this;
          },
          // @method removeAttribution(text: String): this
          // Removes an attribution text.
          removeAttribution: function(text) {
            if (!text) {
              return this;
            }
            if (this._attributions[text]) {
              this._attributions[text]--;
              this._update();
            }
            return this;
          },
          _update: function() {
            if (!this._map) {
              return;
            }
            var attribs = [];
            for (var i in this._attributions) {
              if (this._attributions[i]) {
                attribs.push(i);
              }
            }
            var prefixAndAttribs = [];
            if (this.options.prefix) {
              prefixAndAttribs.push(this.options.prefix);
            }
            if (attribs.length) {
              prefixAndAttribs.push(attribs.join(", "));
            }
            this._container.innerHTML = prefixAndAttribs.join(' <span aria-hidden="true">|</span> ');
          }
        });
        Map2.mergeOptions({
          attributionControl: true
        });
        Map2.addInitHook(function() {
          if (this.options.attributionControl) {
            new Attribution().addTo(this);
          }
        });
        var attribution = function(options) {
          return new Attribution(options);
        };
        Control.Layers = Layers;
        Control.Zoom = Zoom;
        Control.Scale = Scale;
        Control.Attribution = Attribution;
        control.layers = layers;
        control.zoom = zoom;
        control.scale = scale;
        control.attribution = attribution;
        var Handler = Class.extend({
          initialize: function(map) {
            this._map = map;
          },
          // @method enable(): this
          // Enables the handler
          enable: function() {
            if (this._enabled) {
              return this;
            }
            this._enabled = true;
            this.addHooks();
            return this;
          },
          // @method disable(): this
          // Disables the handler
          disable: function() {
            if (!this._enabled) {
              return this;
            }
            this._enabled = false;
            this.removeHooks();
            return this;
          },
          // @method enabled(): Boolean
          // Returns `true` if the handler is enabled
          enabled: function() {
            return !!this._enabled;
          }
          // @section Extension methods
          // Classes inheriting from `Handler` must implement the two following methods:
          // @method addHooks()
          // Called when the handler is enabled, should add event hooks.
          // @method removeHooks()
          // Called when the handler is disabled, should remove the event hooks added previously.
        });
        Handler.addTo = function(map, name) {
          map.addHandler(name, this);
          return this;
        };
        var Mixin = { Events };
        var START = Browser.touch ? "touchstart mousedown" : "mousedown";
        var Draggable = Evented.extend({
          options: {
            // @section
            // @aka Draggable options
            // @option clickTolerance: Number = 3
            // The max number of pixels a user can shift the mouse pointer during a click
            // for it to be considered a valid click (as opposed to a mouse drag).
            clickTolerance: 3
          },
          // @constructor L.Draggable(el: HTMLElement, dragHandle?: HTMLElement, preventOutline?: Boolean, options?: Draggable options)
          // Creates a `Draggable` object for moving `el` when you start dragging the `dragHandle` element (equals `el` itself by default).
          initialize: function(element, dragStartTarget, preventOutline2, options) {
            setOptions(this, options);
            this._element = element;
            this._dragStartTarget = dragStartTarget || element;
            this._preventOutline = preventOutline2;
          },
          // @method enable()
          // Enables the dragging ability
          enable: function() {
            if (this._enabled) {
              return;
            }
            on(this._dragStartTarget, START, this._onDown, this);
            this._enabled = true;
          },
          // @method disable()
          // Disables the dragging ability
          disable: function() {
            if (!this._enabled) {
              return;
            }
            if (Draggable._dragging === this) {
              this.finishDrag(true);
            }
            off(this._dragStartTarget, START, this._onDown, this);
            this._enabled = false;
            this._moved = false;
          },
          _onDown: function(e) {
            if (!this._enabled) {
              return;
            }
            this._moved = false;
            if (hasClass(this._element, "leaflet-zoom-anim")) {
              return;
            }
            if (e.touches && e.touches.length !== 1) {
              if (Draggable._dragging === this) {
                this.finishDrag();
              }
              return;
            }
            if (Draggable._dragging || e.shiftKey || e.which !== 1 && e.button !== 1 && !e.touches) {
              return;
            }
            Draggable._dragging = this;
            if (this._preventOutline) {
              preventOutline(this._element);
            }
            disableImageDrag();
            disableTextSelection();
            if (this._moving) {
              return;
            }
            this.fire("down");
            var first = e.touches ? e.touches[0] : e, sizedParent = getSizedParentNode(this._element);
            this._startPoint = new Point(first.clientX, first.clientY);
            this._startPos = getPosition(this._element);
            this._parentScale = getScale(sizedParent);
            var mouseevent = e.type === "mousedown";
            on(document, mouseevent ? "mousemove" : "touchmove", this._onMove, this);
            on(document, mouseevent ? "mouseup" : "touchend touchcancel", this._onUp, this);
          },
          _onMove: function(e) {
            if (!this._enabled) {
              return;
            }
            if (e.touches && e.touches.length > 1) {
              this._moved = true;
              return;
            }
            var first = e.touches && e.touches.length === 1 ? e.touches[0] : e, offset = new Point(first.clientX, first.clientY)._subtract(this._startPoint);
            if (!offset.x && !offset.y) {
              return;
            }
            if (Math.abs(offset.x) + Math.abs(offset.y) < this.options.clickTolerance) {
              return;
            }
            offset.x /= this._parentScale.x;
            offset.y /= this._parentScale.y;
            preventDefault(e);
            if (!this._moved) {
              this.fire("dragstart");
              this._moved = true;
              addClass(document.body, "leaflet-dragging");
              this._lastTarget = e.target || e.srcElement;
              if (window.SVGElementInstance && this._lastTarget instanceof window.SVGElementInstance) {
                this._lastTarget = this._lastTarget.correspondingUseElement;
              }
              addClass(this._lastTarget, "leaflet-drag-target");
            }
            this._newPos = this._startPos.add(offset);
            this._moving = true;
            this._lastEvent = e;
            this._updatePosition();
          },
          _updatePosition: function() {
            var e = { originalEvent: this._lastEvent };
            this.fire("predrag", e);
            setPosition(this._element, this._newPos);
            this.fire("drag", e);
          },
          _onUp: function() {
            if (!this._enabled) {
              return;
            }
            this.finishDrag();
          },
          finishDrag: function(noInertia) {
            removeClass(document.body, "leaflet-dragging");
            if (this._lastTarget) {
              removeClass(this._lastTarget, "leaflet-drag-target");
              this._lastTarget = null;
            }
            off(document, "mousemove touchmove", this._onMove, this);
            off(document, "mouseup touchend touchcancel", this._onUp, this);
            enableImageDrag();
            enableTextSelection();
            var fireDragend = this._moved && this._moving;
            this._moving = false;
            Draggable._dragging = false;
            if (fireDragend) {
              this.fire("dragend", {
                noInertia,
                distance: this._newPos.distanceTo(this._startPos)
              });
            }
          }
        });
        function clipPolygon(points, bounds, round) {
          var clippedPoints, edges = [1, 4, 2, 8], i, j, k, a, b, len, edge2, p;
          for (i = 0, len = points.length; i < len; i++) {
            points[i]._code = _getBitCode(points[i], bounds);
          }
          for (k = 0; k < 4; k++) {
            edge2 = edges[k];
            clippedPoints = [];
            for (i = 0, len = points.length, j = len - 1; i < len; j = i++) {
              a = points[i];
              b = points[j];
              if (!(a._code & edge2)) {
                if (b._code & edge2) {
                  p = _getEdgeIntersection(b, a, edge2, bounds, round);
                  p._code = _getBitCode(p, bounds);
                  clippedPoints.push(p);
                }
                clippedPoints.push(a);
              } else if (!(b._code & edge2)) {
                p = _getEdgeIntersection(b, a, edge2, bounds, round);
                p._code = _getBitCode(p, bounds);
                clippedPoints.push(p);
              }
            }
            points = clippedPoints;
          }
          return points;
        }
        function polygonCenter(latlngs, crs) {
          var i, j, p1, p2, f2, area, x, y, center;
          if (!latlngs || latlngs.length === 0) {
            throw new Error("latlngs not passed");
          }
          if (!isFlat(latlngs)) {
            console.warn("latlngs are not flat! Only the first ring will be used");
            latlngs = latlngs[0];
          }
          var centroidLatLng = toLatLng([0, 0]);
          var bounds = toLatLngBounds(latlngs);
          var areaBounds = bounds.getNorthWest().distanceTo(bounds.getSouthWest()) * bounds.getNorthEast().distanceTo(bounds.getNorthWest());
          if (areaBounds < 1700) {
            centroidLatLng = centroid(latlngs);
          }
          var len = latlngs.length;
          var points = [];
          for (i = 0; i < len; i++) {
            var latlng = toLatLng(latlngs[i]);
            points.push(crs.project(toLatLng([latlng.lat - centroidLatLng.lat, latlng.lng - centroidLatLng.lng])));
          }
          area = x = y = 0;
          for (i = 0, j = len - 1; i < len; j = i++) {
            p1 = points[i];
            p2 = points[j];
            f2 = p1.y * p2.x - p2.y * p1.x;
            x += (p1.x + p2.x) * f2;
            y += (p1.y + p2.y) * f2;
            area += f2 * 3;
          }
          if (area === 0) {
            center = points[0];
          } else {
            center = [x / area, y / area];
          }
          var latlngCenter = crs.unproject(toPoint(center));
          return toLatLng([latlngCenter.lat + centroidLatLng.lat, latlngCenter.lng + centroidLatLng.lng]);
        }
        function centroid(coords) {
          var latSum = 0;
          var lngSum = 0;
          var len = 0;
          for (var i = 0; i < coords.length; i++) {
            var latlng = toLatLng(coords[i]);
            latSum += latlng.lat;
            lngSum += latlng.lng;
            len++;
          }
          return toLatLng([latSum / len, lngSum / len]);
        }
        var PolyUtil = {
          __proto__: null,
          clipPolygon,
          polygonCenter,
          centroid
        };
        function simplify(points, tolerance) {
          if (!tolerance || !points.length) {
            return points.slice();
          }
          var sqTolerance = tolerance * tolerance;
          points = _reducePoints(points, sqTolerance);
          points = _simplifyDP(points, sqTolerance);
          return points;
        }
        function pointToSegmentDistance(p, p1, p2) {
          return Math.sqrt(_sqClosestPointOnSegment(p, p1, p2, true));
        }
        function closestPointOnSegment(p, p1, p2) {
          return _sqClosestPointOnSegment(p, p1, p2);
        }
        function _simplifyDP(points, sqTolerance) {
          var len = points.length, ArrayConstructor = typeof Uint8Array !== "undefined" ? Uint8Array : Array, markers = new ArrayConstructor(len);
          markers[0] = markers[len - 1] = 1;
          _simplifyDPStep(points, markers, sqTolerance, 0, len - 1);
          var i, newPoints = [];
          for (i = 0; i < len; i++) {
            if (markers[i]) {
              newPoints.push(points[i]);
            }
          }
          return newPoints;
        }
        function _simplifyDPStep(points, markers, sqTolerance, first, last) {
          var maxSqDist = 0, index2, i, sqDist;
          for (i = first + 1; i <= last - 1; i++) {
            sqDist = _sqClosestPointOnSegment(points[i], points[first], points[last], true);
            if (sqDist > maxSqDist) {
              index2 = i;
              maxSqDist = sqDist;
            }
          }
          if (maxSqDist > sqTolerance) {
            markers[index2] = 1;
            _simplifyDPStep(points, markers, sqTolerance, first, index2);
            _simplifyDPStep(points, markers, sqTolerance, index2, last);
          }
        }
        function _reducePoints(points, sqTolerance) {
          var reducedPoints = [points[0]];
          for (var i = 1, prev = 0, len = points.length; i < len; i++) {
            if (_sqDist(points[i], points[prev]) > sqTolerance) {
              reducedPoints.push(points[i]);
              prev = i;
            }
          }
          if (prev < len - 1) {
            reducedPoints.push(points[len - 1]);
          }
          return reducedPoints;
        }
        var _lastCode;
        function clipSegment(a, b, bounds, useLastCode, round) {
          var codeA = useLastCode ? _lastCode : _getBitCode(a, bounds), codeB = _getBitCode(b, bounds), codeOut, p, newCode;
          _lastCode = codeB;
          while (true) {
            if (!(codeA | codeB)) {
              return [a, b];
            }
            if (codeA & codeB) {
              return false;
            }
            codeOut = codeA || codeB;
            p = _getEdgeIntersection(a, b, codeOut, bounds, round);
            newCode = _getBitCode(p, bounds);
            if (codeOut === codeA) {
              a = p;
              codeA = newCode;
            } else {
              b = p;
              codeB = newCode;
            }
          }
        }
        function _getEdgeIntersection(a, b, code, bounds, round) {
          var dx = b.x - a.x, dy = b.y - a.y, min = bounds.min, max = bounds.max, x, y;
          if (code & 8) {
            x = a.x + dx * (max.y - a.y) / dy;
            y = max.y;
          } else if (code & 4) {
            x = a.x + dx * (min.y - a.y) / dy;
            y = min.y;
          } else if (code & 2) {
            x = max.x;
            y = a.y + dy * (max.x - a.x) / dx;
          } else if (code & 1) {
            x = min.x;
            y = a.y + dy * (min.x - a.x) / dx;
          }
          return new Point(x, y, round);
        }
        function _getBitCode(p, bounds) {
          var code = 0;
          if (p.x < bounds.min.x) {
            code |= 1;
          } else if (p.x > bounds.max.x) {
            code |= 2;
          }
          if (p.y < bounds.min.y) {
            code |= 4;
          } else if (p.y > bounds.max.y) {
            code |= 8;
          }
          return code;
        }
        function _sqDist(p1, p2) {
          var dx = p2.x - p1.x, dy = p2.y - p1.y;
          return dx * dx + dy * dy;
        }
        function _sqClosestPointOnSegment(p, p1, p2, sqDist) {
          var x = p1.x, y = p1.y, dx = p2.x - x, dy = p2.y - y, dot = dx * dx + dy * dy, t;
          if (dot > 0) {
            t = ((p.x - x) * dx + (p.y - y) * dy) / dot;
            if (t > 1) {
              x = p2.x;
              y = p2.y;
            } else if (t > 0) {
              x += dx * t;
              y += dy * t;
            }
          }
          dx = p.x - x;
          dy = p.y - y;
          return sqDist ? dx * dx + dy * dy : new Point(x, y);
        }
        function isFlat(latlngs) {
          return !isArray(latlngs[0]) || typeof latlngs[0][0] !== "object" && typeof latlngs[0][0] !== "undefined";
        }
        function _flat(latlngs) {
          console.warn("Deprecated use of _flat, please use L.LineUtil.isFlat instead.");
          return isFlat(latlngs);
        }
        function polylineCenter(latlngs, crs) {
          var i, halfDist, segDist, dist, p1, p2, ratio, center;
          if (!latlngs || latlngs.length === 0) {
            throw new Error("latlngs not passed");
          }
          if (!isFlat(latlngs)) {
            console.warn("latlngs are not flat! Only the first ring will be used");
            latlngs = latlngs[0];
          }
          var centroidLatLng = toLatLng([0, 0]);
          var bounds = toLatLngBounds(latlngs);
          var areaBounds = bounds.getNorthWest().distanceTo(bounds.getSouthWest()) * bounds.getNorthEast().distanceTo(bounds.getNorthWest());
          if (areaBounds < 1700) {
            centroidLatLng = centroid(latlngs);
          }
          var len = latlngs.length;
          var points = [];
          for (i = 0; i < len; i++) {
            var latlng = toLatLng(latlngs[i]);
            points.push(crs.project(toLatLng([latlng.lat - centroidLatLng.lat, latlng.lng - centroidLatLng.lng])));
          }
          for (i = 0, halfDist = 0; i < len - 1; i++) {
            halfDist += points[i].distanceTo(points[i + 1]) / 2;
          }
          if (halfDist === 0) {
            center = points[0];
          } else {
            for (i = 0, dist = 0; i < len - 1; i++) {
              p1 = points[i];
              p2 = points[i + 1];
              segDist = p1.distanceTo(p2);
              dist += segDist;
              if (dist > halfDist) {
                ratio = (dist - halfDist) / segDist;
                center = [
                  p2.x - ratio * (p2.x - p1.x),
                  p2.y - ratio * (p2.y - p1.y)
                ];
                break;
              }
            }
          }
          var latlngCenter = crs.unproject(toPoint(center));
          return toLatLng([latlngCenter.lat + centroidLatLng.lat, latlngCenter.lng + centroidLatLng.lng]);
        }
        var LineUtil = {
          __proto__: null,
          simplify,
          pointToSegmentDistance,
          closestPointOnSegment,
          clipSegment,
          _getEdgeIntersection,
          _getBitCode,
          _sqClosestPointOnSegment,
          isFlat,
          _flat,
          polylineCenter
        };
        var LonLat = {
          project: function(latlng) {
            return new Point(latlng.lng, latlng.lat);
          },
          unproject: function(point) {
            return new LatLng(point.y, point.x);
          },
          bounds: new Bounds([-180, -90], [180, 90])
        };
        var Mercator = {
          R: 6378137,
          R_MINOR: 6356752314245179e-9,
          bounds: new Bounds([-2003750834279e-5, -1549657073972e-5], [2003750834279e-5, 1876465623138e-5]),
          project: function(latlng) {
            var d = Math.PI / 180, r = this.R, y = latlng.lat * d, tmp = this.R_MINOR / r, e = Math.sqrt(1 - tmp * tmp), con = e * Math.sin(y);
            var ts = Math.tan(Math.PI / 4 - y / 2) / Math.pow((1 - con) / (1 + con), e / 2);
            y = -r * Math.log(Math.max(ts, 1e-10));
            return new Point(latlng.lng * d * r, y);
          },
          unproject: function(point) {
            var d = 180 / Math.PI, r = this.R, tmp = this.R_MINOR / r, e = Math.sqrt(1 - tmp * tmp), ts = Math.exp(-point.y / r), phi = Math.PI / 2 - 2 * Math.atan(ts);
            for (var i = 0, dphi = 0.1, con; i < 15 && Math.abs(dphi) > 1e-7; i++) {
              con = e * Math.sin(phi);
              con = Math.pow((1 - con) / (1 + con), e / 2);
              dphi = Math.PI / 2 - 2 * Math.atan(ts * con) - phi;
              phi += dphi;
            }
            return new LatLng(phi * d, point.x * d / r);
          }
        };
        var index = {
          __proto__: null,
          LonLat,
          Mercator,
          SphericalMercator
        };
        var EPSG3395 = extend({}, Earth, {
          code: "EPSG:3395",
          projection: Mercator,
          transformation: (function() {
            var scale2 = 0.5 / (Math.PI * Mercator.R);
            return toTransformation(scale2, 0.5, -scale2, 0.5);
          })()
        });
        var EPSG4326 = extend({}, Earth, {
          code: "EPSG:4326",
          projection: LonLat,
          transformation: toTransformation(1 / 180, 1, -1 / 180, 0.5)
        });
        var Simple = extend({}, CRS, {
          projection: LonLat,
          transformation: toTransformation(1, 0, -1, 0),
          scale: function(zoom2) {
            return Math.pow(2, zoom2);
          },
          zoom: function(scale2) {
            return Math.log(scale2) / Math.LN2;
          },
          distance: function(latlng1, latlng2) {
            var dx = latlng2.lng - latlng1.lng, dy = latlng2.lat - latlng1.lat;
            return Math.sqrt(dx * dx + dy * dy);
          },
          infinite: true
        });
        CRS.Earth = Earth;
        CRS.EPSG3395 = EPSG3395;
        CRS.EPSG3857 = EPSG3857;
        CRS.EPSG900913 = EPSG900913;
        CRS.EPSG4326 = EPSG4326;
        CRS.Simple = Simple;
        var Layer = Evented.extend({
          // Classes extending `L.Layer` will inherit the following options:
          options: {
            // @option pane: String = 'overlayPane'
            // By default the layer will be added to the map's [overlay pane](#map-overlaypane). Overriding this option will cause the layer to be placed on another pane by default.
            pane: "overlayPane",
            // @option attribution: String = null
            // String to be shown in the attribution control, e.g. "© OpenStreetMap contributors". It describes the layer data and is often a legal obligation towards copyright holders and tile providers.
            attribution: null,
            bubblingMouseEvents: true
          },
          /* @section
           * Classes extending `L.Layer` will inherit the following methods:
           *
           * @method addTo(map: Map|LayerGroup): this
           * Adds the layer to the given map or layer group.
           */
          addTo: function(map) {
            map.addLayer(this);
            return this;
          },
          // @method remove: this
          // Removes the layer from the map it is currently active on.
          remove: function() {
            return this.removeFrom(this._map || this._mapToAdd);
          },
          // @method removeFrom(map: Map): this
          // Removes the layer from the given map
          //
          // @alternative
          // @method removeFrom(group: LayerGroup): this
          // Removes the layer from the given `LayerGroup`
          removeFrom: function(obj) {
            if (obj) {
              obj.removeLayer(this);
            }
            return this;
          },
          // @method getPane(name? : String): HTMLElement
          // Returns the `HTMLElement` representing the named pane on the map. If `name` is omitted, returns the pane for this layer.
          getPane: function(name) {
            return this._map.getPane(name ? this.options[name] || name : this.options.pane);
          },
          addInteractiveTarget: function(targetEl) {
            this._map._targets[stamp(targetEl)] = this;
            return this;
          },
          removeInteractiveTarget: function(targetEl) {
            delete this._map._targets[stamp(targetEl)];
            return this;
          },
          // @method getAttribution: String
          // Used by the `attribution control`, returns the [attribution option](#gridlayer-attribution).
          getAttribution: function() {
            return this.options.attribution;
          },
          _layerAdd: function(e) {
            var map = e.target;
            if (!map.hasLayer(this)) {
              return;
            }
            this._map = map;
            this._zoomAnimated = map._zoomAnimated;
            if (this.getEvents) {
              var events = this.getEvents();
              map.on(events, this);
              this.once("remove", function() {
                map.off(events, this);
              }, this);
            }
            this.onAdd(map);
            this.fire("add");
            map.fire("layeradd", { layer: this });
          }
        });
        Map2.include({
          // @method addLayer(layer: Layer): this
          // Adds the given layer to the map
          addLayer: function(layer) {
            if (!layer._layerAdd) {
              throw new Error("The provided object is not a Layer.");
            }
            var id = stamp(layer);
            if (this._layers[id]) {
              return this;
            }
            this._layers[id] = layer;
            layer._mapToAdd = this;
            if (layer.beforeAdd) {
              layer.beforeAdd(this);
            }
            this.whenReady(layer._layerAdd, layer);
            return this;
          },
          // @method removeLayer(layer: Layer): this
          // Removes the given layer from the map.
          removeLayer: function(layer) {
            var id = stamp(layer);
            if (!this._layers[id]) {
              return this;
            }
            if (this._loaded) {
              layer.onRemove(this);
            }
            delete this._layers[id];
            if (this._loaded) {
              this.fire("layerremove", { layer });
              layer.fire("remove");
            }
            layer._map = layer._mapToAdd = null;
            return this;
          },
          // @method hasLayer(layer: Layer): Boolean
          // Returns `true` if the given layer is currently added to the map
          hasLayer: function(layer) {
            return stamp(layer) in this._layers;
          },
          /* @method eachLayer(fn: Function, context?: Object): this
           * Iterates over the layers of the map, optionally specifying context of the iterator function.
           * ```
           * map.eachLayer(function(layer){
           *     layer.bindPopup('Hello');
           * });
           * ```
           */
          eachLayer: function(method, context) {
            for (var i in this._layers) {
              method.call(context, this._layers[i]);
            }
            return this;
          },
          _addLayers: function(layers2) {
            layers2 = layers2 ? isArray(layers2) ? layers2 : [layers2] : [];
            for (var i = 0, len = layers2.length; i < len; i++) {
              this.addLayer(layers2[i]);
            }
          },
          _addZoomLimit: function(layer) {
            if (!isNaN(layer.options.maxZoom) || !isNaN(layer.options.minZoom)) {
              this._zoomBoundLayers[stamp(layer)] = layer;
              this._updateZoomLevels();
            }
          },
          _removeZoomLimit: function(layer) {
            var id = stamp(layer);
            if (this._zoomBoundLayers[id]) {
              delete this._zoomBoundLayers[id];
              this._updateZoomLevels();
            }
          },
          _updateZoomLevels: function() {
            var minZoom = Infinity, maxZoom = -Infinity, oldZoomSpan = this._getZoomSpan();
            for (var i in this._zoomBoundLayers) {
              var options = this._zoomBoundLayers[i].options;
              minZoom = options.minZoom === void 0 ? minZoom : Math.min(minZoom, options.minZoom);
              maxZoom = options.maxZoom === void 0 ? maxZoom : Math.max(maxZoom, options.maxZoom);
            }
            this._layersMaxZoom = maxZoom === -Infinity ? void 0 : maxZoom;
            this._layersMinZoom = minZoom === Infinity ? void 0 : minZoom;
            if (oldZoomSpan !== this._getZoomSpan()) {
              this.fire("zoomlevelschange");
            }
            if (this.options.maxZoom === void 0 && this._layersMaxZoom && this.getZoom() > this._layersMaxZoom) {
              this.setZoom(this._layersMaxZoom);
            }
            if (this.options.minZoom === void 0 && this._layersMinZoom && this.getZoom() < this._layersMinZoom) {
              this.setZoom(this._layersMinZoom);
            }
          }
        });
        var LayerGroup = Layer.extend({
          initialize: function(layers2, options) {
            setOptions(this, options);
            this._layers = {};
            var i, len;
            if (layers2) {
              for (i = 0, len = layers2.length; i < len; i++) {
                this.addLayer(layers2[i]);
              }
            }
          },
          // @method addLayer(layer: Layer): this
          // Adds the given layer to the group.
          addLayer: function(layer) {
            var id = this.getLayerId(layer);
            this._layers[id] = layer;
            if (this._map) {
              this._map.addLayer(layer);
            }
            return this;
          },
          // @method removeLayer(layer: Layer): this
          // Removes the given layer from the group.
          // @alternative
          // @method removeLayer(id: Number): this
          // Removes the layer with the given internal ID from the group.
          removeLayer: function(layer) {
            var id = layer in this._layers ? layer : this.getLayerId(layer);
            if (this._map && this._layers[id]) {
              this._map.removeLayer(this._layers[id]);
            }
            delete this._layers[id];
            return this;
          },
          // @method hasLayer(layer: Layer): Boolean
          // Returns `true` if the given layer is currently added to the group.
          // @alternative
          // @method hasLayer(id: Number): Boolean
          // Returns `true` if the given internal ID is currently added to the group.
          hasLayer: function(layer) {
            var layerId = typeof layer === "number" ? layer : this.getLayerId(layer);
            return layerId in this._layers;
          },
          // @method clearLayers(): this
          // Removes all the layers from the group.
          clearLayers: function() {
            return this.eachLayer(this.removeLayer, this);
          },
          // @method invoke(methodName: String, …): this
          // Calls `methodName` on every layer contained in this group, passing any
          // additional parameters. Has no effect if the layers contained do not
          // implement `methodName`.
          invoke: function(methodName) {
            var args = Array.prototype.slice.call(arguments, 1), i, layer;
            for (i in this._layers) {
              layer = this._layers[i];
              if (layer[methodName]) {
                layer[methodName].apply(layer, args);
              }
            }
            return this;
          },
          onAdd: function(map) {
            this.eachLayer(map.addLayer, map);
          },
          onRemove: function(map) {
            this.eachLayer(map.removeLayer, map);
          },
          // @method eachLayer(fn: Function, context?: Object): this
          // Iterates over the layers of the group, optionally specifying context of the iterator function.
          // ```js
          // group.eachLayer(function (layer) {
          // 	layer.bindPopup('Hello');
          // });
          // ```
          eachLayer: function(method, context) {
            for (var i in this._layers) {
              method.call(context, this._layers[i]);
            }
            return this;
          },
          // @method getLayer(id: Number): Layer
          // Returns the layer with the given internal ID.
          getLayer: function(id) {
            return this._layers[id];
          },
          // @method getLayers(): Layer[]
          // Returns an array of all the layers added to the group.
          getLayers: function() {
            var layers2 = [];
            this.eachLayer(layers2.push, layers2);
            return layers2;
          },
          // @method setZIndex(zIndex: Number): this
          // Calls `setZIndex` on every layer contained in this group, passing the z-index.
          setZIndex: function(zIndex2) {
            return this.invoke("setZIndex", zIndex2);
          },
          // @method getLayerId(layer: Layer): Number
          // Returns the internal ID for a layer
          getLayerId: function(layer) {
            return stamp(layer);
          }
        });
        var layerGroup = function(layers2, options) {
          return new LayerGroup(layers2, options);
        };
        var FeatureGroup = LayerGroup.extend({
          addLayer: function(layer) {
            if (this.hasLayer(layer)) {
              return this;
            }
            layer.addEventParent(this);
            LayerGroup.prototype.addLayer.call(this, layer);
            return this.fire("layeradd", { layer });
          },
          removeLayer: function(layer) {
            if (!this.hasLayer(layer)) {
              return this;
            }
            if (layer in this._layers) {
              layer = this._layers[layer];
            }
            layer.removeEventParent(this);
            LayerGroup.prototype.removeLayer.call(this, layer);
            return this.fire("layerremove", { layer });
          },
          // @method setStyle(style: Path options): this
          // Sets the given path options to each layer of the group that has a `setStyle` method.
          setStyle: function(style2) {
            return this.invoke("setStyle", style2);
          },
          // @method bringToFront(): this
          // Brings the layer group to the top of all other layers
          bringToFront: function() {
            return this.invoke("bringToFront");
          },
          // @method bringToBack(): this
          // Brings the layer group to the back of all other layers
          bringToBack: function() {
            return this.invoke("bringToBack");
          },
          // @method getBounds(): LatLngBounds
          // Returns the LatLngBounds of the Feature Group (created from bounds and coordinates of its children).
          getBounds: function() {
            var bounds = new LatLngBounds();
            for (var id in this._layers) {
              var layer = this._layers[id];
              bounds.extend(layer.getBounds ? layer.getBounds() : layer.getLatLng());
            }
            return bounds;
          }
        });
        var featureGroup = function(layers2, options) {
          return new FeatureGroup(layers2, options);
        };
        var Icon = Class.extend({
          /* @section
           * @aka Icon options
           *
           * @option iconUrl: String = null
           * **(required)** The URL to the icon image (absolute or relative to your script path).
           *
           * @option iconRetinaUrl: String = null
           * The URL to a retina sized version of the icon image (absolute or relative to your
           * script path). Used for Retina screen devices.
           *
           * @option iconSize: Point = null
           * Size of the icon image in pixels.
           *
           * @option iconAnchor: Point = null
           * The coordinates of the "tip" of the icon (relative to its top left corner). The icon
           * will be aligned so that this point is at the marker's geographical location. Centered
           * by default if size is specified, also can be set in CSS with negative margins.
           *
           * @option popupAnchor: Point = [0, 0]
           * The coordinates of the point from which popups will "open", relative to the icon anchor.
           *
           * @option tooltipAnchor: Point = [0, 0]
           * The coordinates of the point from which tooltips will "open", relative to the icon anchor.
           *
           * @option shadowUrl: String = null
           * The URL to the icon shadow image. If not specified, no shadow image will be created.
           *
           * @option shadowRetinaUrl: String = null
           *
           * @option shadowSize: Point = null
           * Size of the shadow image in pixels.
           *
           * @option shadowAnchor: Point = null
           * The coordinates of the "tip" of the shadow (relative to its top left corner) (the same
           * as iconAnchor if not specified).
           *
           * @option className: String = ''
           * A custom class name to assign to both icon and shadow images. Empty by default.
           */
          options: {
            popupAnchor: [0, 0],
            tooltipAnchor: [0, 0],
            // @option crossOrigin: Boolean|String = false
            // Whether the crossOrigin attribute will be added to the tiles.
            // If a String is provided, all tiles will have their crossOrigin attribute set to the String provided. This is needed if you want to access tile pixel data.
            // Refer to [CORS Settings](https://developer.mozilla.org/en-US/docs/Web/HTML/CORS_settings_attributes) for valid String values.
            crossOrigin: false
          },
          initialize: function(options) {
            setOptions(this, options);
          },
          // @method createIcon(oldIcon?: HTMLElement): HTMLElement
          // Called internally when the icon has to be shown, returns a `<img>` HTML element
          // styled according to the options.
          createIcon: function(oldIcon) {
            return this._createIcon("icon", oldIcon);
          },
          // @method createShadow(oldIcon?: HTMLElement): HTMLElement
          // As `createIcon`, but for the shadow beneath it.
          createShadow: function(oldIcon) {
            return this._createIcon("shadow", oldIcon);
          },
          _createIcon: function(name, oldIcon) {
            var src = this._getIconUrl(name);
            if (!src) {
              if (name === "icon") {
                throw new Error("iconUrl not set in Icon options (see the docs).");
              }
              return null;
            }
            var img = this._createImg(src, oldIcon && oldIcon.tagName === "IMG" ? oldIcon : null);
            this._setIconStyles(img, name);
            if (this.options.crossOrigin || this.options.crossOrigin === "") {
              img.crossOrigin = this.options.crossOrigin === true ? "" : this.options.crossOrigin;
            }
            return img;
          },
          _setIconStyles: function(img, name) {
            var options = this.options;
            var sizeOption = options[name + "Size"];
            if (typeof sizeOption === "number") {
              sizeOption = [sizeOption, sizeOption];
            }
            var size = toPoint(sizeOption), anchor = toPoint(name === "shadow" && options.shadowAnchor || options.iconAnchor || size && size.divideBy(2, true));
            img.className = "leaflet-marker-" + name + " " + (options.className || "");
            if (anchor) {
              img.style.marginLeft = -anchor.x + "px";
              img.style.marginTop = -anchor.y + "px";
            }
            if (size) {
              img.style.width = size.x + "px";
              img.style.height = size.y + "px";
            }
          },
          _createImg: function(src, el) {
            el = el || document.createElement("img");
            el.src = src;
            return el;
          },
          _getIconUrl: function(name) {
            return Browser.retina && this.options[name + "RetinaUrl"] || this.options[name + "Url"];
          }
        });
        function icon(options) {
          return new Icon(options);
        }
        var IconDefault = Icon.extend({
          options: {
            iconUrl: "marker-icon.png",
            iconRetinaUrl: "marker-icon-2x.png",
            shadowUrl: "marker-shadow.png",
            iconSize: [25, 41],
            iconAnchor: [12, 41],
            popupAnchor: [1, -34],
            tooltipAnchor: [16, -28],
            shadowSize: [41, 41]
          },
          _getIconUrl: function(name) {
            if (typeof IconDefault.imagePath !== "string") {
              IconDefault.imagePath = this._detectIconPath();
            }
            return (this.options.imagePath || IconDefault.imagePath) + Icon.prototype._getIconUrl.call(this, name);
          },
          _stripUrl: function(path) {
            var strip = function(str, re, idx) {
              var match = re.exec(str);
              return match && match[idx];
            };
            path = strip(path, /^url\((['"])?(.+)\1\)$/, 2);
            return path && strip(path, /^(.*)marker-icon\.png$/, 1);
          },
          _detectIconPath: function() {
            var el = create$1("div", "leaflet-default-icon-path", document.body);
            var path = getStyle(el, "background-image") || getStyle(el, "backgroundImage");
            document.body.removeChild(el);
            path = this._stripUrl(path);
            if (path) {
              return path;
            }
            var link = document.querySelector('link[href$="leaflet.css"]');
            if (!link) {
              return "";
            }
            return link.href.substring(0, link.href.length - "leaflet.css".length - 1);
          }
        });
        var MarkerDrag = Handler.extend({
          initialize: function(marker2) {
            this._marker = marker2;
          },
          addHooks: function() {
            var icon2 = this._marker._icon;
            if (!this._draggable) {
              this._draggable = new Draggable(icon2, icon2, true);
            }
            this._draggable.on({
              dragstart: this._onDragStart,
              predrag: this._onPreDrag,
              drag: this._onDrag,
              dragend: this._onDragEnd
            }, this).enable();
            addClass(icon2, "leaflet-marker-draggable");
          },
          removeHooks: function() {
            this._draggable.off({
              dragstart: this._onDragStart,
              predrag: this._onPreDrag,
              drag: this._onDrag,
              dragend: this._onDragEnd
            }, this).disable();
            if (this._marker._icon) {
              removeClass(this._marker._icon, "leaflet-marker-draggable");
            }
          },
          moved: function() {
            return this._draggable && this._draggable._moved;
          },
          _adjustPan: function(e) {
            var marker2 = this._marker, map = marker2._map, speed = this._marker.options.autoPanSpeed, padding = this._marker.options.autoPanPadding, iconPos = getPosition(marker2._icon), bounds = map.getPixelBounds(), origin = map.getPixelOrigin();
            var panBounds = toBounds(
              bounds.min._subtract(origin).add(padding),
              bounds.max._subtract(origin).subtract(padding)
            );
            if (!panBounds.contains(iconPos)) {
              var movement = toPoint(
                (Math.max(panBounds.max.x, iconPos.x) - panBounds.max.x) / (bounds.max.x - panBounds.max.x) - (Math.min(panBounds.min.x, iconPos.x) - panBounds.min.x) / (bounds.min.x - panBounds.min.x),
                (Math.max(panBounds.max.y, iconPos.y) - panBounds.max.y) / (bounds.max.y - panBounds.max.y) - (Math.min(panBounds.min.y, iconPos.y) - panBounds.min.y) / (bounds.min.y - panBounds.min.y)
              ).multiplyBy(speed);
              map.panBy(movement, { animate: false });
              this._draggable._newPos._add(movement);
              this._draggable._startPos._add(movement);
              setPosition(marker2._icon, this._draggable._newPos);
              this._onDrag(e);
              this._panRequest = requestAnimFrame(this._adjustPan.bind(this, e));
            }
          },
          _onDragStart: function() {
            this._oldLatLng = this._marker.getLatLng();
            this._marker.closePopup && this._marker.closePopup();
            this._marker.fire("movestart").fire("dragstart");
          },
          _onPreDrag: function(e) {
            if (this._marker.options.autoPan) {
              cancelAnimFrame(this._panRequest);
              this._panRequest = requestAnimFrame(this._adjustPan.bind(this, e));
            }
          },
          _onDrag: function(e) {
            var marker2 = this._marker, shadow = marker2._shadow, iconPos = getPosition(marker2._icon), latlng = marker2._map.layerPointToLatLng(iconPos);
            if (shadow) {
              setPosition(shadow, iconPos);
            }
            marker2._latlng = latlng;
            e.latlng = latlng;
            e.oldLatLng = this._oldLatLng;
            marker2.fire("move", e).fire("drag", e);
          },
          _onDragEnd: function(e) {
            cancelAnimFrame(this._panRequest);
            delete this._oldLatLng;
            this._marker.fire("moveend").fire("dragend", e);
          }
        });
        var Marker = Layer.extend({
          // @section
          // @aka Marker options
          options: {
            // @option icon: Icon = *
            // Icon instance to use for rendering the marker.
            // See [Icon documentation](#L.Icon) for details on how to customize the marker icon.
            // If not specified, a common instance of `L.Icon.Default` is used.
            icon: new IconDefault(),
            // Option inherited from "Interactive layer" abstract class
            interactive: true,
            // @option keyboard: Boolean = true
            // Whether the marker can be tabbed to with a keyboard and clicked by pressing enter.
            keyboard: true,
            // @option title: String = ''
            // Text for the browser tooltip that appear on marker hover (no tooltip by default).
            // [Useful for accessibility](https://leafletjs.com/examples/accessibility/#markers-must-be-labelled).
            title: "",
            // @option alt: String = 'Marker'
            // Text for the `alt` attribute of the icon image.
            // [Useful for accessibility](https://leafletjs.com/examples/accessibility/#markers-must-be-labelled).
            alt: "Marker",
            // @option zIndexOffset: Number = 0
            // By default, marker images zIndex is set automatically based on its latitude. Use this option if you want to put the marker on top of all others (or below), specifying a high value like `1000` (or high negative value, respectively).
            zIndexOffset: 0,
            // @option opacity: Number = 1.0
            // The opacity of the marker.
            opacity: 1,
            // @option riseOnHover: Boolean = false
            // If `true`, the marker will get on top of others when you hover the mouse over it.
            riseOnHover: false,
            // @option riseOffset: Number = 250
            // The z-index offset used for the `riseOnHover` feature.
            riseOffset: 250,
            // @option pane: String = 'markerPane'
            // `Map pane` where the markers icon will be added.
            pane: "markerPane",
            // @option shadowPane: String = 'shadowPane'
            // `Map pane` where the markers shadow will be added.
            shadowPane: "shadowPane",
            // @option bubblingMouseEvents: Boolean = false
            // When `true`, a mouse event on this marker will trigger the same event on the map
            // (unless [`L.DomEvent.stopPropagation`](#domevent-stoppropagation) is used).
            bubblingMouseEvents: false,
            // @option autoPanOnFocus: Boolean = true
            // When `true`, the map will pan whenever the marker is focused (via
            // e.g. pressing `tab` on the keyboard) to ensure the marker is
            // visible within the map's bounds
            autoPanOnFocus: true,
            // @section Draggable marker options
            // @option draggable: Boolean = false
            // Whether the marker is draggable with mouse/touch or not.
            draggable: false,
            // @option autoPan: Boolean = false
            // Whether to pan the map when dragging this marker near its edge or not.
            autoPan: false,
            // @option autoPanPadding: Point = Point(50, 50)
            // Distance (in pixels to the left/right and to the top/bottom) of the
            // map edge to start panning the map.
            autoPanPadding: [50, 50],
            // @option autoPanSpeed: Number = 10
            // Number of pixels the map should pan by.
            autoPanSpeed: 10
          },
          /* @section
           *
           * In addition to [shared layer methods](#Layer) like `addTo()` and `remove()` and [popup methods](#Popup) like bindPopup() you can also use the following methods:
           */
          initialize: function(latlng, options) {
            setOptions(this, options);
            this._latlng = toLatLng(latlng);
          },
          onAdd: function(map) {
            this._zoomAnimated = this._zoomAnimated && map.options.markerZoomAnimation;
            if (this._zoomAnimated) {
              map.on("zoomanim", this._animateZoom, this);
            }
            this._initIcon();
            this.update();
          },
          onRemove: function(map) {
            if (this.dragging && this.dragging.enabled()) {
              this.options.draggable = true;
              this.dragging.removeHooks();
            }
            delete this.dragging;
            if (this._zoomAnimated) {
              map.off("zoomanim", this._animateZoom, this);
            }
            this._removeIcon();
            this._removeShadow();
          },
          getEvents: function() {
            return {
              zoom: this.update,
              viewreset: this.update
            };
          },
          // @method getLatLng: LatLng
          // Returns the current geographical position of the marker.
          getLatLng: function() {
            return this._latlng;
          },
          // @method setLatLng(latlng: LatLng): this
          // Changes the marker position to the given point.
          setLatLng: function(latlng) {
            var oldLatLng = this._latlng;
            this._latlng = toLatLng(latlng);
            this.update();
            return this.fire("move", { oldLatLng, latlng: this._latlng });
          },
          // @method setZIndexOffset(offset: Number): this
          // Changes the [zIndex offset](#marker-zindexoffset) of the marker.
          setZIndexOffset: function(offset) {
            this.options.zIndexOffset = offset;
            return this.update();
          },
          // @method getIcon: Icon
          // Returns the current icon used by the marker
          getIcon: function() {
            return this.options.icon;
          },
          // @method setIcon(icon: Icon): this
          // Changes the marker icon.
          setIcon: function(icon2) {
            this.options.icon = icon2;
            if (this._map) {
              this._initIcon();
              this.update();
            }
            if (this._popup) {
              this.bindPopup(this._popup, this._popup.options);
            }
            return this;
          },
          getElement: function() {
            return this._icon;
          },
          update: function() {
            if (this._icon && this._map) {
              var pos = this._map.latLngToLayerPoint(this._latlng).round();
              this._setPos(pos);
            }
            return this;
          },
          _initIcon: function() {
            var options = this.options, classToAdd = "leaflet-zoom-" + (this._zoomAnimated ? "animated" : "hide");
            var icon2 = options.icon.createIcon(this._icon), addIcon = false;
            if (icon2 !== this._icon) {
              if (this._icon) {
                this._removeIcon();
              }
              addIcon = true;
              if (options.title) {
                icon2.title = options.title;
              }
              if (icon2.tagName === "IMG") {
                icon2.alt = options.alt || "";
              }
            }
            addClass(icon2, classToAdd);
            if (options.keyboard) {
              icon2.tabIndex = "0";
              icon2.setAttribute("role", "button");
            }
            this._icon = icon2;
            if (options.riseOnHover) {
              this.on({
                mouseover: this._bringToFront,
                mouseout: this._resetZIndex
              });
            }
            if (this.options.autoPanOnFocus) {
              on(icon2, "focus", this._panOnFocus, this);
            }
            var newShadow = options.icon.createShadow(this._shadow), addShadow = false;
            if (newShadow !== this._shadow) {
              this._removeShadow();
              addShadow = true;
            }
            if (newShadow) {
              addClass(newShadow, classToAdd);
              newShadow.alt = "";
            }
            this._shadow = newShadow;
            if (options.opacity < 1) {
              this._updateOpacity();
            }
            if (addIcon) {
              this.getPane().appendChild(this._icon);
            }
            this._initInteraction();
            if (newShadow && addShadow) {
              this.getPane(options.shadowPane).appendChild(this._shadow);
            }
          },
          _removeIcon: function() {
            if (this.options.riseOnHover) {
              this.off({
                mouseover: this._bringToFront,
                mouseout: this._resetZIndex
              });
            }
            if (this.options.autoPanOnFocus) {
              off(this._icon, "focus", this._panOnFocus, this);
            }
            remove(this._icon);
            this.removeInteractiveTarget(this._icon);
            this._icon = null;
          },
          _removeShadow: function() {
            if (this._shadow) {
              remove(this._shadow);
            }
            this._shadow = null;
          },
          _setPos: function(pos) {
            if (this._icon) {
              setPosition(this._icon, pos);
            }
            if (this._shadow) {
              setPosition(this._shadow, pos);
            }
            this._zIndex = pos.y + this.options.zIndexOffset;
            this._resetZIndex();
          },
          _updateZIndex: function(offset) {
            if (this._icon) {
              this._icon.style.zIndex = this._zIndex + offset;
            }
          },
          _animateZoom: function(opt) {
            var pos = this._map._latLngToNewLayerPoint(this._latlng, opt.zoom, opt.center).round();
            this._setPos(pos);
          },
          _initInteraction: function() {
            if (!this.options.interactive) {
              return;
            }
            addClass(this._icon, "leaflet-interactive");
            this.addInteractiveTarget(this._icon);
            if (MarkerDrag) {
              var draggable = this.options.draggable;
              if (this.dragging) {
                draggable = this.dragging.enabled();
                this.dragging.disable();
              }
              this.dragging = new MarkerDrag(this);
              if (draggable) {
                this.dragging.enable();
              }
            }
          },
          // @method setOpacity(opacity: Number): this
          // Changes the opacity of the marker.
          setOpacity: function(opacity) {
            this.options.opacity = opacity;
            if (this._map) {
              this._updateOpacity();
            }
            return this;
          },
          _updateOpacity: function() {
            var opacity = this.options.opacity;
            if (this._icon) {
              setOpacity(this._icon, opacity);
            }
            if (this._shadow) {
              setOpacity(this._shadow, opacity);
            }
          },
          _bringToFront: function() {
            this._updateZIndex(this.options.riseOffset);
          },
          _resetZIndex: function() {
            this._updateZIndex(0);
          },
          _panOnFocus: function() {
            var map = this._map;
            if (!map) {
              return;
            }
            var iconOpts = this.options.icon.options;
            var size = iconOpts.iconSize ? toPoint(iconOpts.iconSize) : toPoint(0, 0);
            var anchor = iconOpts.iconAnchor ? toPoint(iconOpts.iconAnchor) : toPoint(0, 0);
            map.panInside(this._latlng, {
              paddingTopLeft: anchor,
              paddingBottomRight: size.subtract(anchor)
            });
          },
          _getPopupAnchor: function() {
            return this.options.icon.options.popupAnchor;
          },
          _getTooltipAnchor: function() {
            return this.options.icon.options.tooltipAnchor;
          }
        });
        function marker(latlng, options) {
          return new Marker(latlng, options);
        }
        var Path = Layer.extend({
          // @section
          // @aka Path options
          options: {
            // @option stroke: Boolean = true
            // Whether to draw stroke along the path. Set it to `false` to disable borders on polygons or circles.
            stroke: true,
            // @option color: String = '#3388ff'
            // Stroke color
            color: "#3388ff",
            // @option weight: Number = 3
            // Stroke width in pixels
            weight: 3,
            // @option opacity: Number = 1.0
            // Stroke opacity
            opacity: 1,
            // @option lineCap: String= 'round'
            // A string that defines [shape to be used at the end](https://developer.mozilla.org/docs/Web/SVG/Attribute/stroke-linecap) of the stroke.
            lineCap: "round",
            // @option lineJoin: String = 'round'
            // A string that defines [shape to be used at the corners](https://developer.mozilla.org/docs/Web/SVG/Attribute/stroke-linejoin) of the stroke.
            lineJoin: "round",
            // @option dashArray: String = null
            // A string that defines the stroke [dash pattern](https://developer.mozilla.org/docs/Web/SVG/Attribute/stroke-dasharray). Doesn't work on `Canvas`-powered layers in [some old browsers](https://developer.mozilla.org/docs/Web/API/CanvasRenderingContext2D/setLineDash#Browser_compatibility).
            dashArray: null,
            // @option dashOffset: String = null
            // A string that defines the [distance into the dash pattern to start the dash](https://developer.mozilla.org/docs/Web/SVG/Attribute/stroke-dashoffset). Doesn't work on `Canvas`-powered layers in [some old browsers](https://developer.mozilla.org/docs/Web/API/CanvasRenderingContext2D/setLineDash#Browser_compatibility).
            dashOffset: null,
            // @option fill: Boolean = depends
            // Whether to fill the path with color. Set it to `false` to disable filling on polygons or circles.
            fill: false,
            // @option fillColor: String = *
            // Fill color. Defaults to the value of the [`color`](#path-color) option
            fillColor: null,
            // @option fillOpacity: Number = 0.2
            // Fill opacity.
            fillOpacity: 0.2,
            // @option fillRule: String = 'evenodd'
            // A string that defines [how the inside of a shape](https://developer.mozilla.org/docs/Web/SVG/Attribute/fill-rule) is determined.
            fillRule: "evenodd",
            // className: '',
            // Option inherited from "Interactive layer" abstract class
            interactive: true,
            // @option bubblingMouseEvents: Boolean = true
            // When `true`, a mouse event on this path will trigger the same event on the map
            // (unless [`L.DomEvent.stopPropagation`](#domevent-stoppropagation) is used).
            bubblingMouseEvents: true
          },
          beforeAdd: function(map) {
            this._renderer = map.getRenderer(this);
          },
          onAdd: function() {
            this._renderer._initPath(this);
            this._reset();
            this._renderer._addPath(this);
          },
          onRemove: function() {
            this._renderer._removePath(this);
          },
          // @method redraw(): this
          // Redraws the layer. Sometimes useful after you changed the coordinates that the path uses.
          redraw: function() {
            if (this._map) {
              this._renderer._updatePath(this);
            }
            return this;
          },
          // @method setStyle(style: Path options): this
          // Changes the appearance of a Path based on the options in the `Path options` object.
          setStyle: function(style2) {
            setOptions(this, style2);
            if (this._renderer) {
              this._renderer._updateStyle(this);
              if (this.options.stroke && style2 && Object.prototype.hasOwnProperty.call(style2, "weight")) {
                this._updateBounds();
              }
            }
            return this;
          },
          // @method bringToFront(): this
          // Brings the layer to the top of all path layers.
          bringToFront: function() {
            if (this._renderer) {
              this._renderer._bringToFront(this);
            }
            return this;
          },
          // @method bringToBack(): this
          // Brings the layer to the bottom of all path layers.
          bringToBack: function() {
            if (this._renderer) {
              this._renderer._bringToBack(this);
            }
            return this;
          },
          getElement: function() {
            return this._path;
          },
          _reset: function() {
            this._project();
            this._update();
          },
          _clickTolerance: function() {
            return (this.options.stroke ? this.options.weight / 2 : 0) + (this._renderer.options.tolerance || 0);
          }
        });
        var CircleMarker = Path.extend({
          // @section
          // @aka CircleMarker options
          options: {
            fill: true,
            // @option radius: Number = 10
            // Radius of the circle marker, in pixels
            radius: 10
          },
          initialize: function(latlng, options) {
            setOptions(this, options);
            this._latlng = toLatLng(latlng);
            this._radius = this.options.radius;
          },
          // @method setLatLng(latLng: LatLng): this
          // Sets the position of a circle marker to a new location.
          setLatLng: function(latlng) {
            var oldLatLng = this._latlng;
            this._latlng = toLatLng(latlng);
            this.redraw();
            return this.fire("move", { oldLatLng, latlng: this._latlng });
          },
          // @method getLatLng(): LatLng
          // Returns the current geographical position of the circle marker
          getLatLng: function() {
            return this._latlng;
          },
          // @method setRadius(radius: Number): this
          // Sets the radius of a circle marker. Units are in pixels.
          setRadius: function(radius) {
            this.options.radius = this._radius = radius;
            return this.redraw();
          },
          // @method getRadius(): Number
          // Returns the current radius of the circle
          getRadius: function() {
            return this._radius;
          },
          setStyle: function(options) {
            var radius = options && options.radius || this._radius;
            Path.prototype.setStyle.call(this, options);
            this.setRadius(radius);
            return this;
          },
          _project: function() {
            this._point = this._map.latLngToLayerPoint(this._latlng);
            this._updateBounds();
          },
          _updateBounds: function() {
            var r = this._radius, r2 = this._radiusY || r, w = this._clickTolerance(), p = [r + w, r2 + w];
            this._pxBounds = new Bounds(this._point.subtract(p), this._point.add(p));
          },
          _update: function() {
            if (this._map) {
              this._updatePath();
            }
          },
          _updatePath: function() {
            this._renderer._updateCircle(this);
          },
          _empty: function() {
            return this._radius && !this._renderer._bounds.intersects(this._pxBounds);
          },
          // Needed by the `Canvas` renderer for interactivity
          _containsPoint: function(p) {
            return p.distanceTo(this._point) <= this._radius + this._clickTolerance();
          }
        });
        function circleMarker(latlng, options) {
          return new CircleMarker(latlng, options);
        }
        var Circle = CircleMarker.extend({
          initialize: function(latlng, options, legacyOptions) {
            if (typeof options === "number") {
              options = extend({}, legacyOptions, { radius: options });
            }
            setOptions(this, options);
            this._latlng = toLatLng(latlng);
            if (isNaN(this.options.radius)) {
              throw new Error("Circle radius cannot be NaN");
            }
            this._mRadius = this.options.radius;
          },
          // @method setRadius(radius: Number): this
          // Sets the radius of a circle. Units are in meters.
          setRadius: function(radius) {
            this._mRadius = radius;
            return this.redraw();
          },
          // @method getRadius(): Number
          // Returns the current radius of a circle. Units are in meters.
          getRadius: function() {
            return this._mRadius;
          },
          // @method getBounds(): LatLngBounds
          // Returns the `LatLngBounds` of the path.
          getBounds: function() {
            var half = [this._radius, this._radiusY || this._radius];
            return new LatLngBounds(
              this._map.layerPointToLatLng(this._point.subtract(half)),
              this._map.layerPointToLatLng(this._point.add(half))
            );
          },
          setStyle: Path.prototype.setStyle,
          _project: function() {
            var lng = this._latlng.lng, lat = this._latlng.lat, map = this._map, crs = map.options.crs;
            if (crs.distance === Earth.distance) {
              var d = Math.PI / 180, latR = this._mRadius / Earth.R / d, top = map.project([lat + latR, lng]), bottom = map.project([lat - latR, lng]), p = top.add(bottom).divideBy(2), lat2 = map.unproject(p).lat, lngR = Math.acos((Math.cos(latR * d) - Math.sin(lat * d) * Math.sin(lat2 * d)) / (Math.cos(lat * d) * Math.cos(lat2 * d))) / d;
              if (isNaN(lngR) || lngR === 0) {
                lngR = latR / Math.cos(Math.PI / 180 * lat);
              }
              this._point = p.subtract(map.getPixelOrigin());
              this._radius = isNaN(lngR) ? 0 : p.x - map.project([lat2, lng - lngR]).x;
              this._radiusY = p.y - top.y;
            } else {
              var latlng2 = crs.unproject(crs.project(this._latlng).subtract([this._mRadius, 0]));
              this._point = map.latLngToLayerPoint(this._latlng);
              this._radius = this._point.x - map.latLngToLayerPoint(latlng2).x;
            }
            this._updateBounds();
          }
        });
        function circle(latlng, options, legacyOptions) {
          return new Circle(latlng, options, legacyOptions);
        }
        var Polyline = Path.extend({
          // @section
          // @aka Polyline options
          options: {
            // @option smoothFactor: Number = 1.0
            // How much to simplify the polyline on each zoom level. More means
            // better performance and smoother look, and less means more accurate representation.
            smoothFactor: 1,
            // @option noClip: Boolean = false
            // Disable polyline clipping.
            noClip: false
          },
          initialize: function(latlngs, options) {
            setOptions(this, options);
            this._setLatLngs(latlngs);
          },
          // @method getLatLngs(): LatLng[]
          // Returns an array of the points in the path, or nested arrays of points in case of multi-polyline.
          getLatLngs: function() {
            return this._latlngs;
          },
          // @method setLatLngs(latlngs: LatLng[]): this
          // Replaces all the points in the polyline with the given array of geographical points.
          setLatLngs: function(latlngs) {
            this._setLatLngs(latlngs);
            return this.redraw();
          },
          // @method isEmpty(): Boolean
          // Returns `true` if the Polyline has no LatLngs.
          isEmpty: function() {
            return !this._latlngs.length;
          },
          // @method closestLayerPoint(p: Point): Point
          // Returns the point closest to `p` on the Polyline.
          closestLayerPoint: function(p) {
            var minDistance = Infinity, minPoint = null, closest = _sqClosestPointOnSegment, p1, p2;
            for (var j = 0, jLen = this._parts.length; j < jLen; j++) {
              var points = this._parts[j];
              for (var i = 1, len = points.length; i < len; i++) {
                p1 = points[i - 1];
                p2 = points[i];
                var sqDist = closest(p, p1, p2, true);
                if (sqDist < minDistance) {
                  minDistance = sqDist;
                  minPoint = closest(p, p1, p2);
                }
              }
            }
            if (minPoint) {
              minPoint.distance = Math.sqrt(minDistance);
            }
            return minPoint;
          },
          // @method getCenter(): LatLng
          // Returns the center ([centroid](https://en.wikipedia.org/wiki/Centroid)) of the polyline.
          getCenter: function() {
            if (!this._map) {
              throw new Error("Must add layer to map before using getCenter()");
            }
            return polylineCenter(this._defaultShape(), this._map.options.crs);
          },
          // @method getBounds(): LatLngBounds
          // Returns the `LatLngBounds` of the path.
          getBounds: function() {
            return this._bounds;
          },
          // @method addLatLng(latlng: LatLng, latlngs?: LatLng[]): this
          // Adds a given point to the polyline. By default, adds to the first ring of
          // the polyline in case of a multi-polyline, but can be overridden by passing
          // a specific ring as a LatLng array (that you can earlier access with [`getLatLngs`](#polyline-getlatlngs)).
          addLatLng: function(latlng, latlngs) {
            latlngs = latlngs || this._defaultShape();
            latlng = toLatLng(latlng);
            latlngs.push(latlng);
            this._bounds.extend(latlng);
            return this.redraw();
          },
          _setLatLngs: function(latlngs) {
            this._bounds = new LatLngBounds();
            this._latlngs = this._convertLatLngs(latlngs);
          },
          _defaultShape: function() {
            return isFlat(this._latlngs) ? this._latlngs : this._latlngs[0];
          },
          // recursively convert latlngs input into actual LatLng instances; calculate bounds along the way
          _convertLatLngs: function(latlngs) {
            var result = [], flat = isFlat(latlngs);
            for (var i = 0, len = latlngs.length; i < len; i++) {
              if (flat) {
                result[i] = toLatLng(latlngs[i]);
                this._bounds.extend(result[i]);
              } else {
                result[i] = this._convertLatLngs(latlngs[i]);
              }
            }
            return result;
          },
          _project: function() {
            var pxBounds = new Bounds();
            this._rings = [];
            this._projectLatlngs(this._latlngs, this._rings, pxBounds);
            if (this._bounds.isValid() && pxBounds.isValid()) {
              this._rawPxBounds = pxBounds;
              this._updateBounds();
            }
          },
          _updateBounds: function() {
            var w = this._clickTolerance(), p = new Point(w, w);
            if (!this._rawPxBounds) {
              return;
            }
            this._pxBounds = new Bounds([
              this._rawPxBounds.min.subtract(p),
              this._rawPxBounds.max.add(p)
            ]);
          },
          // recursively turns latlngs into a set of rings with projected coordinates
          _projectLatlngs: function(latlngs, result, projectedBounds) {
            var flat = latlngs[0] instanceof LatLng, len = latlngs.length, i, ring;
            if (flat) {
              ring = [];
              for (i = 0; i < len; i++) {
                ring[i] = this._map.latLngToLayerPoint(latlngs[i]);
                projectedBounds.extend(ring[i]);
              }
              result.push(ring);
            } else {
              for (i = 0; i < len; i++) {
                this._projectLatlngs(latlngs[i], result, projectedBounds);
              }
            }
          },
          // clip polyline by renderer bounds so that we have less to render for performance
          _clipPoints: function() {
            var bounds = this._renderer._bounds;
            this._parts = [];
            if (!this._pxBounds || !this._pxBounds.intersects(bounds)) {
              return;
            }
            if (this.options.noClip) {
              this._parts = this._rings;
              return;
            }
            var parts = this._parts, i, j, k, len, len2, segment, points;
            for (i = 0, k = 0, len = this._rings.length; i < len; i++) {
              points = this._rings[i];
              for (j = 0, len2 = points.length; j < len2 - 1; j++) {
                segment = clipSegment(points[j], points[j + 1], bounds, j, true);
                if (!segment) {
                  continue;
                }
                parts[k] = parts[k] || [];
                parts[k].push(segment[0]);
                if (segment[1] !== points[j + 1] || j === len2 - 2) {
                  parts[k].push(segment[1]);
                  k++;
                }
              }
            }
          },
          // simplify each clipped part of the polyline for performance
          _simplifyPoints: function() {
            var parts = this._parts, tolerance = this.options.smoothFactor;
            for (var i = 0, len = parts.length; i < len; i++) {
              parts[i] = simplify(parts[i], tolerance);
            }
          },
          _update: function() {
            if (!this._map) {
              return;
            }
            this._clipPoints();
            this._simplifyPoints();
            this._updatePath();
          },
          _updatePath: function() {
            this._renderer._updatePoly(this);
          },
          // Needed by the `Canvas` renderer for interactivity
          _containsPoint: function(p, closed) {
            var i, j, k, len, len2, part, w = this._clickTolerance();
            if (!this._pxBounds || !this._pxBounds.contains(p)) {
              return false;
            }
            for (i = 0, len = this._parts.length; i < len; i++) {
              part = this._parts[i];
              for (j = 0, len2 = part.length, k = len2 - 1; j < len2; k = j++) {
                if (!closed && j === 0) {
                  continue;
                }
                if (pointToSegmentDistance(p, part[k], part[j]) <= w) {
                  return true;
                }
              }
            }
            return false;
          }
        });
        function polyline(latlngs, options) {
          return new Polyline(latlngs, options);
        }
        Polyline._flat = _flat;
        var Polygon = Polyline.extend({
          options: {
            fill: true
          },
          isEmpty: function() {
            return !this._latlngs.length || !this._latlngs[0].length;
          },
          // @method getCenter(): LatLng
          // Returns the center ([centroid](http://en.wikipedia.org/wiki/Centroid)) of the Polygon.
          getCenter: function() {
            if (!this._map) {
              throw new Error("Must add layer to map before using getCenter()");
            }
            return polygonCenter(this._defaultShape(), this._map.options.crs);
          },
          _convertLatLngs: function(latlngs) {
            var result = Polyline.prototype._convertLatLngs.call(this, latlngs), len = result.length;
            if (len >= 2 && result[0] instanceof LatLng && result[0].equals(result[len - 1])) {
              result.pop();
            }
            return result;
          },
          _setLatLngs: function(latlngs) {
            Polyline.prototype._setLatLngs.call(this, latlngs);
            if (isFlat(this._latlngs)) {
              this._latlngs = [this._latlngs];
            }
          },
          _defaultShape: function() {
            return isFlat(this._latlngs[0]) ? this._latlngs[0] : this._latlngs[0][0];
          },
          _clipPoints: function() {
            var bounds = this._renderer._bounds, w = this.options.weight, p = new Point(w, w);
            bounds = new Bounds(bounds.min.subtract(p), bounds.max.add(p));
            this._parts = [];
            if (!this._pxBounds || !this._pxBounds.intersects(bounds)) {
              return;
            }
            if (this.options.noClip) {
              this._parts = this._rings;
              return;
            }
            for (var i = 0, len = this._rings.length, clipped; i < len; i++) {
              clipped = clipPolygon(this._rings[i], bounds, true);
              if (clipped.length) {
                this._parts.push(clipped);
              }
            }
          },
          _updatePath: function() {
            this._renderer._updatePoly(this, true);
          },
          // Needed by the `Canvas` renderer for interactivity
          _containsPoint: function(p) {
            var inside = false, part, p1, p2, i, j, k, len, len2;
            if (!this._pxBounds || !this._pxBounds.contains(p)) {
              return false;
            }
            for (i = 0, len = this._parts.length; i < len; i++) {
              part = this._parts[i];
              for (j = 0, len2 = part.length, k = len2 - 1; j < len2; k = j++) {
                p1 = part[j];
                p2 = part[k];
                if (p1.y > p.y !== p2.y > p.y && p.x < (p2.x - p1.x) * (p.y - p1.y) / (p2.y - p1.y) + p1.x) {
                  inside = !inside;
                }
              }
            }
            return inside || Polyline.prototype._containsPoint.call(this, p, true);
          }
        });
        function polygon(latlngs, options) {
          return new Polygon(latlngs, options);
        }
        var GeoJSON = FeatureGroup.extend({
          /* @section
           * @aka GeoJSON options
           *
           * @option pointToLayer: Function = *
           * A `Function` defining how GeoJSON points spawn Leaflet layers. It is internally
           * called when data is added, passing the GeoJSON point feature and its `LatLng`.
           * The default is to spawn a default `Marker`:
           * ```js
           * function(geoJsonPoint, latlng) {
           * 	return L.marker(latlng);
           * }
           * ```
           *
           * @option style: Function = *
           * A `Function` defining the `Path options` for styling GeoJSON lines and polygons,
           * called internally when data is added.
           * The default value is to not override any defaults:
           * ```js
           * function (geoJsonFeature) {
           * 	return {}
           * }
           * ```
           *
           * @option onEachFeature: Function = *
           * A `Function` that will be called once for each created `Feature`, after it has
           * been created and styled. Useful for attaching events and popups to features.
           * The default is to do nothing with the newly created layers:
           * ```js
           * function (feature, layer) {}
           * ```
           *
           * @option filter: Function = *
           * A `Function` that will be used to decide whether to include a feature or not.
           * The default is to include all features:
           * ```js
           * function (geoJsonFeature) {
           * 	return true;
           * }
           * ```
           * Note: dynamically changing the `filter` option will have effect only on newly
           * added data. It will _not_ re-evaluate already included features.
           *
           * @option coordsToLatLng: Function = *
           * A `Function` that will be used for converting GeoJSON coordinates to `LatLng`s.
           * The default is the `coordsToLatLng` static method.
           *
           * @option markersInheritOptions: Boolean = false
           * Whether default Markers for "Point" type Features inherit from group options.
           */
          initialize: function(geojson, options) {
            setOptions(this, options);
            this._layers = {};
            if (geojson) {
              this.addData(geojson);
            }
          },
          // @method addData( <GeoJSON> data ): this
          // Adds a GeoJSON object to the layer.
          addData: function(geojson) {
            var features = isArray(geojson) ? geojson : geojson.features, i, len, feature;
            if (features) {
              for (i = 0, len = features.length; i < len; i++) {
                feature = features[i];
                if (feature.geometries || feature.geometry || feature.features || feature.coordinates) {
                  this.addData(feature);
                }
              }
              return this;
            }
            var options = this.options;
            if (options.filter && !options.filter(geojson)) {
              return this;
            }
            var layer = geometryToLayer(geojson, options);
            if (!layer) {
              return this;
            }
            layer.feature = asFeature(geojson);
            layer.defaultOptions = layer.options;
            this.resetStyle(layer);
            if (options.onEachFeature) {
              options.onEachFeature(geojson, layer);
            }
            return this.addLayer(layer);
          },
          // @method resetStyle( <Path> layer? ): this
          // Resets the given vector layer's style to the original GeoJSON style, useful for resetting style after hover events.
          // If `layer` is omitted, the style of all features in the current layer is reset.
          resetStyle: function(layer) {
            if (layer === void 0) {
              return this.eachLayer(this.resetStyle, this);
            }
            layer.options = extend({}, layer.defaultOptions);
            this._setLayerStyle(layer, this.options.style);
            return this;
          },
          // @method setStyle( <Function> style ): this
          // Changes styles of GeoJSON vector layers with the given style function.
          setStyle: function(style2) {
            return this.eachLayer(function(layer) {
              this._setLayerStyle(layer, style2);
            }, this);
          },
          _setLayerStyle: function(layer, style2) {
            if (layer.setStyle) {
              if (typeof style2 === "function") {
                style2 = style2(layer.feature);
              }
              layer.setStyle(style2);
            }
          }
        });
        function geometryToLayer(geojson, options) {
          var geometry = geojson.type === "Feature" ? geojson.geometry : geojson, coords = geometry ? geometry.coordinates : null, layers2 = [], pointToLayer = options && options.pointToLayer, _coordsToLatLng = options && options.coordsToLatLng || coordsToLatLng, latlng, latlngs, i, len;
          if (!coords && !geometry) {
            return null;
          }
          switch (geometry.type) {
            case "Point":
              latlng = _coordsToLatLng(coords);
              return _pointToLayer(pointToLayer, geojson, latlng, options);
            case "MultiPoint":
              for (i = 0, len = coords.length; i < len; i++) {
                latlng = _coordsToLatLng(coords[i]);
                layers2.push(_pointToLayer(pointToLayer, geojson, latlng, options));
              }
              return new FeatureGroup(layers2);
            case "LineString":
            case "MultiLineString":
              latlngs = coordsToLatLngs(coords, geometry.type === "LineString" ? 0 : 1, _coordsToLatLng);
              return new Polyline(latlngs, options);
            case "Polygon":
            case "MultiPolygon":
              latlngs = coordsToLatLngs(coords, geometry.type === "Polygon" ? 1 : 2, _coordsToLatLng);
              return new Polygon(latlngs, options);
            case "GeometryCollection":
              for (i = 0, len = geometry.geometries.length; i < len; i++) {
                var geoLayer = geometryToLayer({
                  geometry: geometry.geometries[i],
                  type: "Feature",
                  properties: geojson.properties
                }, options);
                if (geoLayer) {
                  layers2.push(geoLayer);
                }
              }
              return new FeatureGroup(layers2);
            case "FeatureCollection":
              for (i = 0, len = geometry.features.length; i < len; i++) {
                var featureLayer = geometryToLayer(geometry.features[i], options);
                if (featureLayer) {
                  layers2.push(featureLayer);
                }
              }
              return new FeatureGroup(layers2);
            default:
              throw new Error("Invalid GeoJSON object.");
          }
        }
        function _pointToLayer(pointToLayerFn, geojson, latlng, options) {
          return pointToLayerFn ? pointToLayerFn(geojson, latlng) : new Marker(latlng, options && options.markersInheritOptions && options);
        }
        function coordsToLatLng(coords) {
          return new LatLng(coords[1], coords[0], coords[2]);
        }
        function coordsToLatLngs(coords, levelsDeep, _coordsToLatLng) {
          var latlngs = [];
          for (var i = 0, len = coords.length, latlng; i < len; i++) {
            latlng = levelsDeep ? coordsToLatLngs(coords[i], levelsDeep - 1, _coordsToLatLng) : (_coordsToLatLng || coordsToLatLng)(coords[i]);
            latlngs.push(latlng);
          }
          return latlngs;
        }
        function latLngToCoords(latlng, precision) {
          latlng = toLatLng(latlng);
          return latlng.alt !== void 0 ? [formatNum(latlng.lng, precision), formatNum(latlng.lat, precision), formatNum(latlng.alt, precision)] : [formatNum(latlng.lng, precision), formatNum(latlng.lat, precision)];
        }
        function latLngsToCoords(latlngs, levelsDeep, closed, precision) {
          var coords = [];
          for (var i = 0, len = latlngs.length; i < len; i++) {
            coords.push(levelsDeep ? latLngsToCoords(latlngs[i], isFlat(latlngs[i]) ? 0 : levelsDeep - 1, closed, precision) : latLngToCoords(latlngs[i], precision));
          }
          if (!levelsDeep && closed && coords.length > 0) {
            coords.push(coords[0].slice());
          }
          return coords;
        }
        function getFeature(layer, newGeometry) {
          return layer.feature ? extend({}, layer.feature, { geometry: newGeometry }) : asFeature(newGeometry);
        }
        function asFeature(geojson) {
          if (geojson.type === "Feature" || geojson.type === "FeatureCollection") {
            return geojson;
          }
          return {
            type: "Feature",
            properties: {},
            geometry: geojson
          };
        }
        var PointToGeoJSON = {
          toGeoJSON: function(precision) {
            return getFeature(this, {
              type: "Point",
              coordinates: latLngToCoords(this.getLatLng(), precision)
            });
          }
        };
        Marker.include(PointToGeoJSON);
        Circle.include(PointToGeoJSON);
        CircleMarker.include(PointToGeoJSON);
        Polyline.include({
          toGeoJSON: function(precision) {
            var multi = !isFlat(this._latlngs);
            var coords = latLngsToCoords(this._latlngs, multi ? 1 : 0, false, precision);
            return getFeature(this, {
              type: (multi ? "Multi" : "") + "LineString",
              coordinates: coords
            });
          }
        });
        Polygon.include({
          toGeoJSON: function(precision) {
            var holes = !isFlat(this._latlngs), multi = holes && !isFlat(this._latlngs[0]);
            var coords = latLngsToCoords(this._latlngs, multi ? 2 : holes ? 1 : 0, true, precision);
            if (!holes) {
              coords = [coords];
            }
            return getFeature(this, {
              type: (multi ? "Multi" : "") + "Polygon",
              coordinates: coords
            });
          }
        });
        LayerGroup.include({
          toMultiPoint: function(precision) {
            var coords = [];
            this.eachLayer(function(layer) {
              coords.push(layer.toGeoJSON(precision).geometry.coordinates);
            });
            return getFeature(this, {
              type: "MultiPoint",
              coordinates: coords
            });
          },
          // @method toGeoJSON(precision?: Number|false): Object
          // Coordinates values are rounded with [`formatNum`](#util-formatnum) function with given `precision`.
          // Returns a [`GeoJSON`](https://en.wikipedia.org/wiki/GeoJSON) representation of the layer group (as a GeoJSON `FeatureCollection`, `GeometryCollection`, or `MultiPoint`).
          toGeoJSON: function(precision) {
            var type = this.feature && this.feature.geometry && this.feature.geometry.type;
            if (type === "MultiPoint") {
              return this.toMultiPoint(precision);
            }
            var isGeometryCollection = type === "GeometryCollection", jsons = [];
            this.eachLayer(function(layer) {
              if (layer.toGeoJSON) {
                var json = layer.toGeoJSON(precision);
                if (isGeometryCollection) {
                  jsons.push(json.geometry);
                } else {
                  var feature = asFeature(json);
                  if (feature.type === "FeatureCollection") {
                    jsons.push.apply(jsons, feature.features);
                  } else {
                    jsons.push(feature);
                  }
                }
              }
            });
            if (isGeometryCollection) {
              return getFeature(this, {
                geometries: jsons,
                type: "GeometryCollection"
              });
            }
            return {
              type: "FeatureCollection",
              features: jsons
            };
          }
        });
        function geoJSON(geojson, options) {
          return new GeoJSON(geojson, options);
        }
        var geoJson = geoJSON;
        var ImageOverlay = Layer.extend({
          // @section
          // @aka ImageOverlay options
          options: {
            // @option opacity: Number = 1.0
            // The opacity of the image overlay.
            opacity: 1,
            // @option alt: String = ''
            // Text for the `alt` attribute of the image (useful for accessibility).
            alt: "",
            // @option interactive: Boolean = false
            // If `true`, the image overlay will emit [mouse events](#interactive-layer) when clicked or hovered.
            interactive: false,
            // @option crossOrigin: Boolean|String = false
            // Whether the crossOrigin attribute will be added to the image.
            // If a String is provided, the image will have its crossOrigin attribute set to the String provided. This is needed if you want to access image pixel data.
            // Refer to [CORS Settings](https://developer.mozilla.org/en-US/docs/Web/HTML/CORS_settings_attributes) for valid String values.
            crossOrigin: false,
            // @option errorOverlayUrl: String = ''
            // URL to the overlay image to show in place of the overlay that failed to load.
            errorOverlayUrl: "",
            // @option zIndex: Number = 1
            // The explicit [zIndex](https://developer.mozilla.org/docs/Web/CSS/CSS_Positioning/Understanding_z_index) of the overlay layer.
            zIndex: 1,
            // @option className: String = ''
            // A custom class name to assign to the image. Empty by default.
            className: ""
          },
          initialize: function(url, bounds, options) {
            this._url = url;
            this._bounds = toLatLngBounds(bounds);
            setOptions(this, options);
          },
          onAdd: function() {
            if (!this._image) {
              this._initImage();
              if (this.options.opacity < 1) {
                this._updateOpacity();
              }
            }
            if (this.options.interactive) {
              addClass(this._image, "leaflet-interactive");
              this.addInteractiveTarget(this._image);
            }
            this.getPane().appendChild(this._image);
            this._reset();
          },
          onRemove: function() {
            remove(this._image);
            if (this.options.interactive) {
              this.removeInteractiveTarget(this._image);
            }
          },
          // @method setOpacity(opacity: Number): this
          // Sets the opacity of the overlay.
          setOpacity: function(opacity) {
            this.options.opacity = opacity;
            if (this._image) {
              this._updateOpacity();
            }
            return this;
          },
          setStyle: function(styleOpts) {
            if (styleOpts.opacity) {
              this.setOpacity(styleOpts.opacity);
            }
            return this;
          },
          // @method bringToFront(): this
          // Brings the layer to the top of all overlays.
          bringToFront: function() {
            if (this._map) {
              toFront(this._image);
            }
            return this;
          },
          // @method bringToBack(): this
          // Brings the layer to the bottom of all overlays.
          bringToBack: function() {
            if (this._map) {
              toBack(this._image);
            }
            return this;
          },
          // @method setUrl(url: String): this
          // Changes the URL of the image.
          setUrl: function(url) {
            this._url = url;
            if (this._image) {
              this._image.src = url;
            }
            return this;
          },
          // @method setBounds(bounds: LatLngBounds): this
          // Update the bounds that this ImageOverlay covers
          setBounds: function(bounds) {
            this._bounds = toLatLngBounds(bounds);
            if (this._map) {
              this._reset();
            }
            return this;
          },
          getEvents: function() {
            var events = {
              zoom: this._reset,
              viewreset: this._reset
            };
            if (this._zoomAnimated) {
              events.zoomanim = this._animateZoom;
            }
            return events;
          },
          // @method setZIndex(value: Number): this
          // Changes the [zIndex](#imageoverlay-zindex) of the image overlay.
          setZIndex: function(value) {
            this.options.zIndex = value;
            this._updateZIndex();
            return this;
          },
          // @method getBounds(): LatLngBounds
          // Get the bounds that this ImageOverlay covers
          getBounds: function() {
            return this._bounds;
          },
          // @method getElement(): HTMLElement
          // Returns the instance of [`HTMLImageElement`](https://developer.mozilla.org/docs/Web/API/HTMLImageElement)
          // used by this overlay.
          getElement: function() {
            return this._image;
          },
          _initImage: function() {
            var wasElementSupplied = this._url.tagName === "IMG";
            var img = this._image = wasElementSupplied ? this._url : create$1("img");
            addClass(img, "leaflet-image-layer");
            if (this._zoomAnimated) {
              addClass(img, "leaflet-zoom-animated");
            }
            if (this.options.className) {
              addClass(img, this.options.className);
            }
            img.onselectstart = falseFn;
            img.onmousemove = falseFn;
            img.onload = bind(this.fire, this, "load");
            img.onerror = bind(this._overlayOnError, this, "error");
            if (this.options.crossOrigin || this.options.crossOrigin === "") {
              img.crossOrigin = this.options.crossOrigin === true ? "" : this.options.crossOrigin;
            }
            if (this.options.zIndex) {
              this._updateZIndex();
            }
            if (wasElementSupplied) {
              this._url = img.src;
              return;
            }
            img.src = this._url;
            img.alt = this.options.alt;
          },
          _animateZoom: function(e) {
            var scale2 = this._map.getZoomScale(e.zoom), offset = this._map._latLngBoundsToNewLayerBounds(this._bounds, e.zoom, e.center).min;
            setTransform(this._image, offset, scale2);
          },
          _reset: function() {
            var image = this._image, bounds = new Bounds(
              this._map.latLngToLayerPoint(this._bounds.getNorthWest()),
              this._map.latLngToLayerPoint(this._bounds.getSouthEast())
            ), size = bounds.getSize();
            setPosition(image, bounds.min);
            image.style.width = size.x + "px";
            image.style.height = size.y + "px";
          },
          _updateOpacity: function() {
            setOpacity(this._image, this.options.opacity);
          },
          _updateZIndex: function() {
            if (this._image && this.options.zIndex !== void 0 && this.options.zIndex !== null) {
              this._image.style.zIndex = this.options.zIndex;
            }
          },
          _overlayOnError: function() {
            this.fire("error");
            var errorUrl = this.options.errorOverlayUrl;
            if (errorUrl && this._url !== errorUrl) {
              this._url = errorUrl;
              this._image.src = errorUrl;
            }
          },
          // @method getCenter(): LatLng
          // Returns the center of the ImageOverlay.
          getCenter: function() {
            return this._bounds.getCenter();
          }
        });
        var imageOverlay = function(url, bounds, options) {
          return new ImageOverlay(url, bounds, options);
        };
        var VideoOverlay = ImageOverlay.extend({
          // @section
          // @aka VideoOverlay options
          options: {
            // @option autoplay: Boolean = true
            // Whether the video starts playing automatically when loaded.
            // On some browsers autoplay will only work with `muted: true`
            autoplay: true,
            // @option loop: Boolean = true
            // Whether the video will loop back to the beginning when played.
            loop: true,
            // @option keepAspectRatio: Boolean = true
            // Whether the video will save aspect ratio after the projection.
            // Relevant for supported browsers. See [browser compatibility](https://developer.mozilla.org/en-US/docs/Web/CSS/object-fit)
            keepAspectRatio: true,
            // @option muted: Boolean = false
            // Whether the video starts on mute when loaded.
            muted: false,
            // @option playsInline: Boolean = true
            // Mobile browsers will play the video right where it is instead of open it up in fullscreen mode.
            playsInline: true
          },
          _initImage: function() {
            var wasElementSupplied = this._url.tagName === "VIDEO";
            var vid = this._image = wasElementSupplied ? this._url : create$1("video");
            addClass(vid, "leaflet-image-layer");
            if (this._zoomAnimated) {
              addClass(vid, "leaflet-zoom-animated");
            }
            if (this.options.className) {
              addClass(vid, this.options.className);
            }
            vid.onselectstart = falseFn;
            vid.onmousemove = falseFn;
            vid.onloadeddata = bind(this.fire, this, "load");
            if (wasElementSupplied) {
              var sourceElements = vid.getElementsByTagName("source");
              var sources = [];
              for (var j = 0; j < sourceElements.length; j++) {
                sources.push(sourceElements[j].src);
              }
              this._url = sourceElements.length > 0 ? sources : [vid.src];
              return;
            }
            if (!isArray(this._url)) {
              this._url = [this._url];
            }
            if (!this.options.keepAspectRatio && Object.prototype.hasOwnProperty.call(vid.style, "objectFit")) {
              vid.style["objectFit"] = "fill";
            }
            vid.autoplay = !!this.options.autoplay;
            vid.loop = !!this.options.loop;
            vid.muted = !!this.options.muted;
            vid.playsInline = !!this.options.playsInline;
            for (var i = 0; i < this._url.length; i++) {
              var source = create$1("source");
              source.src = this._url[i];
              vid.appendChild(source);
            }
          }
          // @method getElement(): HTMLVideoElement
          // Returns the instance of [`HTMLVideoElement`](https://developer.mozilla.org/docs/Web/API/HTMLVideoElement)
          // used by this overlay.
        });
        function videoOverlay(video, bounds, options) {
          return new VideoOverlay(video, bounds, options);
        }
        var SVGOverlay = ImageOverlay.extend({
          _initImage: function() {
            var el = this._image = this._url;
            addClass(el, "leaflet-image-layer");
            if (this._zoomAnimated) {
              addClass(el, "leaflet-zoom-animated");
            }
            if (this.options.className) {
              addClass(el, this.options.className);
            }
            el.onselectstart = falseFn;
            el.onmousemove = falseFn;
          }
          // @method getElement(): SVGElement
          // Returns the instance of [`SVGElement`](https://developer.mozilla.org/docs/Web/API/SVGElement)
          // used by this overlay.
        });
        function svgOverlay(el, bounds, options) {
          return new SVGOverlay(el, bounds, options);
        }
        var DivOverlay = Layer.extend({
          // @section
          // @aka DivOverlay options
          options: {
            // @option interactive: Boolean = false
            // If true, the popup/tooltip will listen to the mouse events.
            interactive: false,
            // @option offset: Point = Point(0, 0)
            // The offset of the overlay position.
            offset: [0, 0],
            // @option className: String = ''
            // A custom CSS class name to assign to the overlay.
            className: "",
            // @option pane: String = undefined
            // `Map pane` where the overlay will be added.
            pane: void 0,
            // @option content: String|HTMLElement|Function = ''
            // Sets the HTML content of the overlay while initializing. If a function is passed the source layer will be
            // passed to the function. The function should return a `String` or `HTMLElement` to be used in the overlay.
            content: ""
          },
          initialize: function(options, source) {
            if (options && (options instanceof LatLng || isArray(options))) {
              this._latlng = toLatLng(options);
              setOptions(this, source);
            } else {
              setOptions(this, options);
              this._source = source;
            }
            if (this.options.content) {
              this._content = this.options.content;
            }
          },
          // @method openOn(map: Map): this
          // Adds the overlay to the map.
          // Alternative to `map.openPopup(popup)`/`.openTooltip(tooltip)`.
          openOn: function(map) {
            map = arguments.length ? map : this._source._map;
            if (!map.hasLayer(this)) {
              map.addLayer(this);
            }
            return this;
          },
          // @method close(): this
          // Closes the overlay.
          // Alternative to `map.closePopup(popup)`/`.closeTooltip(tooltip)`
          // and `layer.closePopup()`/`.closeTooltip()`.
          close: function() {
            if (this._map) {
              this._map.removeLayer(this);
            }
            return this;
          },
          // @method toggle(layer?: Layer): this
          // Opens or closes the overlay bound to layer depending on its current state.
          // Argument may be omitted only for overlay bound to layer.
          // Alternative to `layer.togglePopup()`/`.toggleTooltip()`.
          toggle: function(layer) {
            if (this._map) {
              this.close();
            } else {
              if (arguments.length) {
                this._source = layer;
              } else {
                layer = this._source;
              }
              this._prepareOpen();
              this.openOn(layer._map);
            }
            return this;
          },
          onAdd: function(map) {
            this._zoomAnimated = map._zoomAnimated;
            if (!this._container) {
              this._initLayout();
            }
            if (map._fadeAnimated) {
              setOpacity(this._container, 0);
            }
            clearTimeout(this._removeTimeout);
            this.getPane().appendChild(this._container);
            this.update();
            if (map._fadeAnimated) {
              setOpacity(this._container, 1);
            }
            this.bringToFront();
            if (this.options.interactive) {
              addClass(this._container, "leaflet-interactive");
              this.addInteractiveTarget(this._container);
            }
          },
          onRemove: function(map) {
            if (map._fadeAnimated) {
              setOpacity(this._container, 0);
              this._removeTimeout = setTimeout(bind(remove, void 0, this._container), 200);
            } else {
              remove(this._container);
            }
            if (this.options.interactive) {
              removeClass(this._container, "leaflet-interactive");
              this.removeInteractiveTarget(this._container);
            }
          },
          // @namespace DivOverlay
          // @method getLatLng: LatLng
          // Returns the geographical point of the overlay.
          getLatLng: function() {
            return this._latlng;
          },
          // @method setLatLng(latlng: LatLng): this
          // Sets the geographical point where the overlay will open.
          setLatLng: function(latlng) {
            this._latlng = toLatLng(latlng);
            if (this._map) {
              this._updatePosition();
              this._adjustPan();
            }
            return this;
          },
          // @method getContent: String|HTMLElement
          // Returns the content of the overlay.
          getContent: function() {
            return this._content;
          },
          // @method setContent(htmlContent: String|HTMLElement|Function): this
          // Sets the HTML content of the overlay. If a function is passed the source layer will be passed to the function.
          // The function should return a `String` or `HTMLElement` to be used in the overlay.
          setContent: function(content) {
            this._content = content;
            this.update();
            return this;
          },
          // @method getElement: String|HTMLElement
          // Returns the HTML container of the overlay.
          getElement: function() {
            return this._container;
          },
          // @method update: null
          // Updates the overlay content, layout and position. Useful for updating the overlay after something inside changed, e.g. image loaded.
          update: function() {
            if (!this._map) {
              return;
            }
            this._container.style.visibility = "hidden";
            this._updateContent();
            this._updateLayout();
            this._updatePosition();
            this._container.style.visibility = "";
            this._adjustPan();
          },
          getEvents: function() {
            var events = {
              zoom: this._updatePosition,
              viewreset: this._updatePosition
            };
            if (this._zoomAnimated) {
              events.zoomanim = this._animateZoom;
            }
            return events;
          },
          // @method isOpen: Boolean
          // Returns `true` when the overlay is visible on the map.
          isOpen: function() {
            return !!this._map && this._map.hasLayer(this);
          },
          // @method bringToFront: this
          // Brings this overlay in front of other overlays (in the same map pane).
          bringToFront: function() {
            if (this._map) {
              toFront(this._container);
            }
            return this;
          },
          // @method bringToBack: this
          // Brings this overlay to the back of other overlays (in the same map pane).
          bringToBack: function() {
            if (this._map) {
              toBack(this._container);
            }
            return this;
          },
          // prepare bound overlay to open: update latlng pos / content source (for FeatureGroup)
          _prepareOpen: function(latlng) {
            var source = this._source;
            if (!source._map) {
              return false;
            }
            if (source instanceof FeatureGroup) {
              source = null;
              var layers2 = this._source._layers;
              for (var id in layers2) {
                if (layers2[id]._map) {
                  source = layers2[id];
                  break;
                }
              }
              if (!source) {
                return false;
              }
              this._source = source;
            }
            if (!latlng) {
              if (source.getCenter) {
                latlng = source.getCenter();
              } else if (source.getLatLng) {
                latlng = source.getLatLng();
              } else if (source.getBounds) {
                latlng = source.getBounds().getCenter();
              } else {
                throw new Error("Unable to get source layer LatLng.");
              }
            }
            this.setLatLng(latlng);
            if (this._map) {
              this.update();
            }
            return true;
          },
          _updateContent: function() {
            if (!this._content) {
              return;
            }
            var node = this._contentNode;
            var content = typeof this._content === "function" ? this._content(this._source || this) : this._content;
            if (typeof content === "string") {
              node.innerHTML = content;
            } else {
              while (node.hasChildNodes()) {
                node.removeChild(node.firstChild);
              }
              node.appendChild(content);
            }
            this.fire("contentupdate");
          },
          _updatePosition: function() {
            if (!this._map) {
              return;
            }
            var pos = this._map.latLngToLayerPoint(this._latlng), offset = toPoint(this.options.offset), anchor = this._getAnchor();
            if (this._zoomAnimated) {
              setPosition(this._container, pos.add(anchor));
            } else {
              offset = offset.add(pos).add(anchor);
            }
            var bottom = this._containerBottom = -offset.y, left = this._containerLeft = -Math.round(this._containerWidth / 2) + offset.x;
            this._container.style.bottom = bottom + "px";
            this._container.style.left = left + "px";
          },
          _getAnchor: function() {
            return [0, 0];
          }
        });
        Map2.include({
          _initOverlay: function(OverlayClass, content, latlng, options) {
            var overlay = content;
            if (!(overlay instanceof OverlayClass)) {
              overlay = new OverlayClass(options).setContent(content);
            }
            if (latlng) {
              overlay.setLatLng(latlng);
            }
            return overlay;
          }
        });
        Layer.include({
          _initOverlay: function(OverlayClass, old, content, options) {
            var overlay = content;
            if (overlay instanceof OverlayClass) {
              setOptions(overlay, options);
              overlay._source = this;
            } else {
              overlay = old && !options ? old : new OverlayClass(options, this);
              overlay.setContent(content);
            }
            return overlay;
          }
        });
        var Popup = DivOverlay.extend({
          // @section
          // @aka Popup options
          options: {
            // @option pane: String = 'popupPane'
            // `Map pane` where the popup will be added.
            pane: "popupPane",
            // @option offset: Point = Point(0, 7)
            // The offset of the popup position.
            offset: [0, 7],
            // @option maxWidth: Number = 300
            // Max width of the popup, in pixels.
            maxWidth: 300,
            // @option minWidth: Number = 50
            // Min width of the popup, in pixels.
            minWidth: 50,
            // @option maxHeight: Number = null
            // If set, creates a scrollable container of the given height
            // inside a popup if its content exceeds it.
            // The scrollable container can be styled using the
            // `leaflet-popup-scrolled` CSS class selector.
            maxHeight: null,
            // @option autoPan: Boolean = true
            // Set it to `false` if you don't want the map to do panning animation
            // to fit the opened popup.
            autoPan: true,
            // @option autoPanPaddingTopLeft: Point = null
            // The margin between the popup and the top left corner of the map
            // view after autopanning was performed.
            autoPanPaddingTopLeft: null,
            // @option autoPanPaddingBottomRight: Point = null
            // The margin between the popup and the bottom right corner of the map
            // view after autopanning was performed.
            autoPanPaddingBottomRight: null,
            // @option autoPanPadding: Point = Point(5, 5)
            // Equivalent of setting both top left and bottom right autopan padding to the same value.
            autoPanPadding: [5, 5],
            // @option keepInView: Boolean = false
            // Set it to `true` if you want to prevent users from panning the popup
            // off of the screen while it is open.
            keepInView: false,
            // @option closeButton: Boolean = true
            // Controls the presence of a close button in the popup.
            closeButton: true,
            // @option autoClose: Boolean = true
            // Set it to `false` if you want to override the default behavior of
            // the popup closing when another popup is opened.
            autoClose: true,
            // @option closeOnEscapeKey: Boolean = true
            // Set it to `false` if you want to override the default behavior of
            // the ESC key for closing of the popup.
            closeOnEscapeKey: true,
            // @option closeOnClick: Boolean = *
            // Set it if you want to override the default behavior of the popup closing when user clicks
            // on the map. Defaults to the map's [`closePopupOnClick`](#map-closepopuponclick) option.
            // @option className: String = ''
            // A custom CSS class name to assign to the popup.
            className: ""
          },
          // @namespace Popup
          // @method openOn(map: Map): this
          // Alternative to `map.openPopup(popup)`.
          // Adds the popup to the map and closes the previous one.
          openOn: function(map) {
            map = arguments.length ? map : this._source._map;
            if (!map.hasLayer(this) && map._popup && map._popup.options.autoClose) {
              map.removeLayer(map._popup);
            }
            map._popup = this;
            return DivOverlay.prototype.openOn.call(this, map);
          },
          onAdd: function(map) {
            DivOverlay.prototype.onAdd.call(this, map);
            map.fire("popupopen", { popup: this });
            if (this._source) {
              this._source.fire("popupopen", { popup: this }, true);
              if (!(this._source instanceof Path)) {
                this._source.on("preclick", stopPropagation);
              }
            }
          },
          onRemove: function(map) {
            DivOverlay.prototype.onRemove.call(this, map);
            map.fire("popupclose", { popup: this });
            if (this._source) {
              this._source.fire("popupclose", { popup: this }, true);
              if (!(this._source instanceof Path)) {
                this._source.off("preclick", stopPropagation);
              }
            }
          },
          getEvents: function() {
            var events = DivOverlay.prototype.getEvents.call(this);
            if (this.options.closeOnClick !== void 0 ? this.options.closeOnClick : this._map.options.closePopupOnClick) {
              events.preclick = this.close;
            }
            if (this.options.keepInView) {
              events.moveend = this._adjustPan;
            }
            return events;
          },
          _initLayout: function() {
            var prefix = "leaflet-popup", container = this._container = create$1(
              "div",
              prefix + " " + (this.options.className || "") + " leaflet-zoom-animated"
            );
            var wrapper = this._wrapper = create$1("div", prefix + "-content-wrapper", container);
            this._contentNode = create$1("div", prefix + "-content", wrapper);
            disableClickPropagation(container);
            disableScrollPropagation(this._contentNode);
            on(container, "contextmenu", stopPropagation);
            this._tipContainer = create$1("div", prefix + "-tip-container", container);
            this._tip = create$1("div", prefix + "-tip", this._tipContainer);
            if (this.options.closeButton) {
              var closeButton = this._closeButton = create$1("a", prefix + "-close-button", container);
              closeButton.setAttribute("role", "button");
              closeButton.setAttribute("aria-label", "Close popup");
              closeButton.href = "#close";
              closeButton.innerHTML = '<span aria-hidden="true">&#215;</span>';
              on(closeButton, "click", function(ev) {
                preventDefault(ev);
                this.close();
              }, this);
            }
          },
          _updateLayout: function() {
            var container = this._contentNode, style2 = container.style;
            style2.width = "";
            style2.whiteSpace = "nowrap";
            var width = container.offsetWidth;
            width = Math.min(width, this.options.maxWidth);
            width = Math.max(width, this.options.minWidth);
            style2.width = width + 1 + "px";
            style2.whiteSpace = "";
            style2.height = "";
            var height = container.offsetHeight, maxHeight = this.options.maxHeight, scrolledClass = "leaflet-popup-scrolled";
            if (maxHeight && height > maxHeight) {
              style2.height = maxHeight + "px";
              addClass(container, scrolledClass);
            } else {
              removeClass(container, scrolledClass);
            }
            this._containerWidth = this._container.offsetWidth;
          },
          _animateZoom: function(e) {
            var pos = this._map._latLngToNewLayerPoint(this._latlng, e.zoom, e.center), anchor = this._getAnchor();
            setPosition(this._container, pos.add(anchor));
          },
          _adjustPan: function() {
            if (!this.options.autoPan) {
              return;
            }
            if (this._map._panAnim) {
              this._map._panAnim.stop();
            }
            if (this._autopanning) {
              this._autopanning = false;
              return;
            }
            var map = this._map, marginBottom = parseInt(getStyle(this._container, "marginBottom"), 10) || 0, containerHeight = this._container.offsetHeight + marginBottom, containerWidth = this._containerWidth, layerPos = new Point(this._containerLeft, -containerHeight - this._containerBottom);
            layerPos._add(getPosition(this._container));
            var containerPos = map.layerPointToContainerPoint(layerPos), padding = toPoint(this.options.autoPanPadding), paddingTL = toPoint(this.options.autoPanPaddingTopLeft || padding), paddingBR = toPoint(this.options.autoPanPaddingBottomRight || padding), size = map.getSize(), dx = 0, dy = 0;
            if (containerPos.x + containerWidth + paddingBR.x > size.x) {
              dx = containerPos.x + containerWidth - size.x + paddingBR.x;
            }
            if (containerPos.x - dx - paddingTL.x < 0) {
              dx = containerPos.x - paddingTL.x;
            }
            if (containerPos.y + containerHeight + paddingBR.y > size.y) {
              dy = containerPos.y + containerHeight - size.y + paddingBR.y;
            }
            if (containerPos.y - dy - paddingTL.y < 0) {
              dy = containerPos.y - paddingTL.y;
            }
            if (dx || dy) {
              if (this.options.keepInView) {
                this._autopanning = true;
              }
              map.fire("autopanstart").panBy([dx, dy]);
            }
          },
          _getAnchor: function() {
            return toPoint(this._source && this._source._getPopupAnchor ? this._source._getPopupAnchor() : [0, 0]);
          }
        });
        var popup = function(options, source) {
          return new Popup(options, source);
        };
        Map2.mergeOptions({
          closePopupOnClick: true
        });
        Map2.include({
          // @method openPopup(popup: Popup): this
          // Opens the specified popup while closing the previously opened (to make sure only one is opened at one time for usability).
          // @alternative
          // @method openPopup(content: String|HTMLElement, latlng: LatLng, options?: Popup options): this
          // Creates a popup with the specified content and options and opens it in the given point on a map.
          openPopup: function(popup2, latlng, options) {
            this._initOverlay(Popup, popup2, latlng, options).openOn(this);
            return this;
          },
          // @method closePopup(popup?: Popup): this
          // Closes the popup previously opened with [openPopup](#map-openpopup) (or the given one).
          closePopup: function(popup2) {
            popup2 = arguments.length ? popup2 : this._popup;
            if (popup2) {
              popup2.close();
            }
            return this;
          }
        });
        Layer.include({
          // @method bindPopup(content: String|HTMLElement|Function|Popup, options?: Popup options): this
          // Binds a popup to the layer with the passed `content` and sets up the
          // necessary event listeners. If a `Function` is passed it will receive
          // the layer as the first argument and should return a `String` or `HTMLElement`.
          bindPopup: function(content, options) {
            this._popup = this._initOverlay(Popup, this._popup, content, options);
            if (!this._popupHandlersAdded) {
              this.on({
                click: this._openPopup,
                keypress: this._onKeyPress,
                remove: this.closePopup,
                move: this._movePopup
              });
              this._popupHandlersAdded = true;
            }
            return this;
          },
          // @method unbindPopup(): this
          // Removes the popup previously bound with `bindPopup`.
          unbindPopup: function() {
            if (this._popup) {
              this.off({
                click: this._openPopup,
                keypress: this._onKeyPress,
                remove: this.closePopup,
                move: this._movePopup
              });
              this._popupHandlersAdded = false;
              this._popup = null;
            }
            return this;
          },
          // @method openPopup(latlng?: LatLng): this
          // Opens the bound popup at the specified `latlng` or at the default popup anchor if no `latlng` is passed.
          openPopup: function(latlng) {
            if (this._popup) {
              if (!(this instanceof FeatureGroup)) {
                this._popup._source = this;
              }
              if (this._popup._prepareOpen(latlng || this._latlng)) {
                this._popup.openOn(this._map);
              }
            }
            return this;
          },
          // @method closePopup(): this
          // Closes the popup bound to this layer if it is open.
          closePopup: function() {
            if (this._popup) {
              this._popup.close();
            }
            return this;
          },
          // @method togglePopup(): this
          // Opens or closes the popup bound to this layer depending on its current state.
          togglePopup: function() {
            if (this._popup) {
              this._popup.toggle(this);
            }
            return this;
          },
          // @method isPopupOpen(): boolean
          // Returns `true` if the popup bound to this layer is currently open.
          isPopupOpen: function() {
            return this._popup ? this._popup.isOpen() : false;
          },
          // @method setPopupContent(content: String|HTMLElement|Popup): this
          // Sets the content of the popup bound to this layer.
          setPopupContent: function(content) {
            if (this._popup) {
              this._popup.setContent(content);
            }
            return this;
          },
          // @method getPopup(): Popup
          // Returns the popup bound to this layer.
          getPopup: function() {
            return this._popup;
          },
          _openPopup: function(e) {
            if (!this._popup || !this._map) {
              return;
            }
            stop(e);
            var target = e.layer || e.target;
            if (this._popup._source === target && !(target instanceof Path)) {
              if (this._map.hasLayer(this._popup)) {
                this.closePopup();
              } else {
                this.openPopup(e.latlng);
              }
              return;
            }
            this._popup._source = target;
            this.openPopup(e.latlng);
          },
          _movePopup: function(e) {
            this._popup.setLatLng(e.latlng);
          },
          _onKeyPress: function(e) {
            if (e.originalEvent.keyCode === 13) {
              this._openPopup(e);
            }
          }
        });
        var Tooltip = DivOverlay.extend({
          // @section
          // @aka Tooltip options
          options: {
            // @option pane: String = 'tooltipPane'
            // `Map pane` where the tooltip will be added.
            pane: "tooltipPane",
            // @option offset: Point = Point(0, 0)
            // Optional offset of the tooltip position.
            offset: [0, 0],
            // @option direction: String = 'auto'
            // Direction where to open the tooltip. Possible values are: `right`, `left`,
            // `top`, `bottom`, `center`, `auto`.
            // `auto` will dynamically switch between `right` and `left` according to the tooltip
            // position on the map.
            direction: "auto",
            // @option permanent: Boolean = false
            // Whether to open the tooltip permanently or only on mouseover.
            permanent: false,
            // @option sticky: Boolean = false
            // If true, the tooltip will follow the mouse instead of being fixed at the feature center.
            sticky: false,
            // @option opacity: Number = 0.9
            // Tooltip container opacity.
            opacity: 0.9
          },
          onAdd: function(map) {
            DivOverlay.prototype.onAdd.call(this, map);
            this.setOpacity(this.options.opacity);
            map.fire("tooltipopen", { tooltip: this });
            if (this._source) {
              this.addEventParent(this._source);
              this._source.fire("tooltipopen", { tooltip: this }, true);
            }
          },
          onRemove: function(map) {
            DivOverlay.prototype.onRemove.call(this, map);
            map.fire("tooltipclose", { tooltip: this });
            if (this._source) {
              this.removeEventParent(this._source);
              this._source.fire("tooltipclose", { tooltip: this }, true);
            }
          },
          getEvents: function() {
            var events = DivOverlay.prototype.getEvents.call(this);
            if (!this.options.permanent) {
              events.preclick = this.close;
            }
            return events;
          },
          _initLayout: function() {
            var prefix = "leaflet-tooltip", className = prefix + " " + (this.options.className || "") + " leaflet-zoom-" + (this._zoomAnimated ? "animated" : "hide");
            this._contentNode = this._container = create$1("div", className);
            this._container.setAttribute("role", "tooltip");
            this._container.setAttribute("id", "leaflet-tooltip-" + stamp(this));
          },
          _updateLayout: function() {
          },
          _adjustPan: function() {
          },
          _setPosition: function(pos) {
            var subX, subY, map = this._map, container = this._container, centerPoint = map.latLngToContainerPoint(map.getCenter()), tooltipPoint = map.layerPointToContainerPoint(pos), direction = this.options.direction, tooltipWidth = container.offsetWidth, tooltipHeight = container.offsetHeight, offset = toPoint(this.options.offset), anchor = this._getAnchor();
            if (direction === "top") {
              subX = tooltipWidth / 2;
              subY = tooltipHeight;
            } else if (direction === "bottom") {
              subX = tooltipWidth / 2;
              subY = 0;
            } else if (direction === "center") {
              subX = tooltipWidth / 2;
              subY = tooltipHeight / 2;
            } else if (direction === "right") {
              subX = 0;
              subY = tooltipHeight / 2;
            } else if (direction === "left") {
              subX = tooltipWidth;
              subY = tooltipHeight / 2;
            } else if (tooltipPoint.x < centerPoint.x) {
              direction = "right";
              subX = 0;
              subY = tooltipHeight / 2;
            } else {
              direction = "left";
              subX = tooltipWidth + (offset.x + anchor.x) * 2;
              subY = tooltipHeight / 2;
            }
            pos = pos.subtract(toPoint(subX, subY, true)).add(offset).add(anchor);
            removeClass(container, "leaflet-tooltip-right");
            removeClass(container, "leaflet-tooltip-left");
            removeClass(container, "leaflet-tooltip-top");
            removeClass(container, "leaflet-tooltip-bottom");
            addClass(container, "leaflet-tooltip-" + direction);
            setPosition(container, pos);
          },
          _updatePosition: function() {
            var pos = this._map.latLngToLayerPoint(this._latlng);
            this._setPosition(pos);
          },
          setOpacity: function(opacity) {
            this.options.opacity = opacity;
            if (this._container) {
              setOpacity(this._container, opacity);
            }
          },
          _animateZoom: function(e) {
            var pos = this._map._latLngToNewLayerPoint(this._latlng, e.zoom, e.center);
            this._setPosition(pos);
          },
          _getAnchor: function() {
            return toPoint(this._source && this._source._getTooltipAnchor && !this.options.sticky ? this._source._getTooltipAnchor() : [0, 0]);
          }
        });
        var tooltip = function(options, source) {
          return new Tooltip(options, source);
        };
        Map2.include({
          // @method openTooltip(tooltip: Tooltip): this
          // Opens the specified tooltip.
          // @alternative
          // @method openTooltip(content: String|HTMLElement, latlng: LatLng, options?: Tooltip options): this
          // Creates a tooltip with the specified content and options and open it.
          openTooltip: function(tooltip2, latlng, options) {
            this._initOverlay(Tooltip, tooltip2, latlng, options).openOn(this);
            return this;
          },
          // @method closeTooltip(tooltip: Tooltip): this
          // Closes the tooltip given as parameter.
          closeTooltip: function(tooltip2) {
            tooltip2.close();
            return this;
          }
        });
        Layer.include({
          // @method bindTooltip(content: String|HTMLElement|Function|Tooltip, options?: Tooltip options): this
          // Binds a tooltip to the layer with the passed `content` and sets up the
          // necessary event listeners. If a `Function` is passed it will receive
          // the layer as the first argument and should return a `String` or `HTMLElement`.
          bindTooltip: function(content, options) {
            if (this._tooltip && this.isTooltipOpen()) {
              this.unbindTooltip();
            }
            this._tooltip = this._initOverlay(Tooltip, this._tooltip, content, options);
            this._initTooltipInteractions();
            if (this._tooltip.options.permanent && this._map && this._map.hasLayer(this)) {
              this.openTooltip();
            }
            return this;
          },
          // @method unbindTooltip(): this
          // Removes the tooltip previously bound with `bindTooltip`.
          unbindTooltip: function() {
            if (this._tooltip) {
              this._initTooltipInteractions(true);
              this.closeTooltip();
              this._tooltip = null;
            }
            return this;
          },
          _initTooltipInteractions: function(remove2) {
            if (!remove2 && this._tooltipHandlersAdded) {
              return;
            }
            var onOff = remove2 ? "off" : "on", events = {
              remove: this.closeTooltip,
              move: this._moveTooltip
            };
            if (!this._tooltip.options.permanent) {
              events.mouseover = this._openTooltip;
              events.mouseout = this.closeTooltip;
              events.click = this._openTooltip;
              if (this._map) {
                this._addFocusListeners();
              } else {
                events.add = this._addFocusListeners;
              }
            } else {
              events.add = this._openTooltip;
            }
            if (this._tooltip.options.sticky) {
              events.mousemove = this._moveTooltip;
            }
            this[onOff](events);
            this._tooltipHandlersAdded = !remove2;
          },
          // @method openTooltip(latlng?: LatLng): this
          // Opens the bound tooltip at the specified `latlng` or at the default tooltip anchor if no `latlng` is passed.
          openTooltip: function(latlng) {
            if (this._tooltip) {
              if (!(this instanceof FeatureGroup)) {
                this._tooltip._source = this;
              }
              if (this._tooltip._prepareOpen(latlng)) {
                this._tooltip.openOn(this._map);
                if (this.getElement) {
                  this._setAriaDescribedByOnLayer(this);
                } else if (this.eachLayer) {
                  this.eachLayer(this._setAriaDescribedByOnLayer, this);
                }
              }
            }
            return this;
          },
          // @method closeTooltip(): this
          // Closes the tooltip bound to this layer if it is open.
          closeTooltip: function() {
            if (this._tooltip) {
              return this._tooltip.close();
            }
          },
          // @method toggleTooltip(): this
          // Opens or closes the tooltip bound to this layer depending on its current state.
          toggleTooltip: function() {
            if (this._tooltip) {
              this._tooltip.toggle(this);
            }
            return this;
          },
          // @method isTooltipOpen(): boolean
          // Returns `true` if the tooltip bound to this layer is currently open.
          isTooltipOpen: function() {
            return this._tooltip.isOpen();
          },
          // @method setTooltipContent(content: String|HTMLElement|Tooltip): this
          // Sets the content of the tooltip bound to this layer.
          setTooltipContent: function(content) {
            if (this._tooltip) {
              this._tooltip.setContent(content);
            }
            return this;
          },
          // @method getTooltip(): Tooltip
          // Returns the tooltip bound to this layer.
          getTooltip: function() {
            return this._tooltip;
          },
          _addFocusListeners: function() {
            if (this.getElement) {
              this._addFocusListenersOnLayer(this);
            } else if (this.eachLayer) {
              this.eachLayer(this._addFocusListenersOnLayer, this);
            }
          },
          _addFocusListenersOnLayer: function(layer) {
            var el = typeof layer.getElement === "function" && layer.getElement();
            if (el) {
              on(el, "focus", function() {
                this._tooltip._source = layer;
                this.openTooltip();
              }, this);
              on(el, "blur", this.closeTooltip, this);
            }
          },
          _setAriaDescribedByOnLayer: function(layer) {
            var el = typeof layer.getElement === "function" && layer.getElement();
            if (el) {
              el.setAttribute("aria-describedby", this._tooltip._container.id);
            }
          },
          _openTooltip: function(e) {
            if (!this._tooltip || !this._map) {
              return;
            }
            if (this._map.dragging && this._map.dragging.moving() && !this._openOnceFlag) {
              this._openOnceFlag = true;
              var that = this;
              this._map.once("moveend", function() {
                that._openOnceFlag = false;
                that._openTooltip(e);
              });
              return;
            }
            this._tooltip._source = e.layer || e.target;
            this.openTooltip(this._tooltip.options.sticky ? e.latlng : void 0);
          },
          _moveTooltip: function(e) {
            var latlng = e.latlng, containerPoint, layerPoint;
            if (this._tooltip.options.sticky && e.originalEvent) {
              containerPoint = this._map.mouseEventToContainerPoint(e.originalEvent);
              layerPoint = this._map.containerPointToLayerPoint(containerPoint);
              latlng = this._map.layerPointToLatLng(layerPoint);
            }
            this._tooltip.setLatLng(latlng);
          }
        });
        var DivIcon = Icon.extend({
          options: {
            // @section
            // @aka DivIcon options
            iconSize: [12, 12],
            // also can be set through CSS
            // iconAnchor: (Point),
            // popupAnchor: (Point),
            // @option html: String|HTMLElement = ''
            // Custom HTML code to put inside the div element, empty by default. Alternatively,
            // an instance of `HTMLElement`.
            html: false,
            // @option bgPos: Point = [0, 0]
            // Optional relative position of the background, in pixels
            bgPos: null,
            className: "leaflet-div-icon"
          },
          createIcon: function(oldIcon) {
            var div = oldIcon && oldIcon.tagName === "DIV" ? oldIcon : document.createElement("div"), options = this.options;
            if (options.html instanceof Element) {
              empty(div);
              div.appendChild(options.html);
            } else {
              div.innerHTML = options.html !== false ? options.html : "";
            }
            if (options.bgPos) {
              var bgPos = toPoint(options.bgPos);
              div.style.backgroundPosition = -bgPos.x + "px " + -bgPos.y + "px";
            }
            this._setIconStyles(div, "icon");
            return div;
          },
          createShadow: function() {
            return null;
          }
        });
        function divIcon(options) {
          return new DivIcon(options);
        }
        Icon.Default = IconDefault;
        var GridLayer = Layer.extend({
          // @section
          // @aka GridLayer options
          options: {
            // @option tileSize: Number|Point = 256
            // Width and height of tiles in the grid. Use a number if width and height are equal, or `L.point(width, height)` otherwise.
            tileSize: 256,
            // @option opacity: Number = 1.0
            // Opacity of the tiles. Can be used in the `createTile()` function.
            opacity: 1,
            // @option updateWhenIdle: Boolean = (depends)
            // Load new tiles only when panning ends.
            // `true` by default on mobile browsers, in order to avoid too many requests and keep smooth navigation.
            // `false` otherwise in order to display new tiles _during_ panning, since it is easy to pan outside the
            // [`keepBuffer`](#gridlayer-keepbuffer) option in desktop browsers.
            updateWhenIdle: Browser.mobile,
            // @option updateWhenZooming: Boolean = true
            // By default, a smooth zoom animation (during a [touch zoom](#map-touchzoom) or a [`flyTo()`](#map-flyto)) will update grid layers every integer zoom level. Setting this option to `false` will update the grid layer only when the smooth animation ends.
            updateWhenZooming: true,
            // @option updateInterval: Number = 200
            // Tiles will not update more than once every `updateInterval` milliseconds when panning.
            updateInterval: 200,
            // @option zIndex: Number = 1
            // The explicit zIndex of the tile layer.
            zIndex: 1,
            // @option bounds: LatLngBounds = undefined
            // If set, tiles will only be loaded inside the set `LatLngBounds`.
            bounds: null,
            // @option minZoom: Number = 0
            // The minimum zoom level down to which this layer will be displayed (inclusive).
            minZoom: 0,
            // @option maxZoom: Number = undefined
            // The maximum zoom level up to which this layer will be displayed (inclusive).
            maxZoom: void 0,
            // @option maxNativeZoom: Number = undefined
            // Maximum zoom number the tile source has available. If it is specified,
            // the tiles on all zoom levels higher than `maxNativeZoom` will be loaded
            // from `maxNativeZoom` level and auto-scaled.
            maxNativeZoom: void 0,
            // @option minNativeZoom: Number = undefined
            // Minimum zoom number the tile source has available. If it is specified,
            // the tiles on all zoom levels lower than `minNativeZoom` will be loaded
            // from `minNativeZoom` level and auto-scaled.
            minNativeZoom: void 0,
            // @option noWrap: Boolean = false
            // Whether the layer is wrapped around the antimeridian. If `true`, the
            // GridLayer will only be displayed once at low zoom levels. Has no
            // effect when the [map CRS](#map-crs) doesn't wrap around. Can be used
            // in combination with [`bounds`](#gridlayer-bounds) to prevent requesting
            // tiles outside the CRS limits.
            noWrap: false,
            // @option pane: String = 'tilePane'
            // `Map pane` where the grid layer will be added.
            pane: "tilePane",
            // @option className: String = ''
            // A custom class name to assign to the tile layer. Empty by default.
            className: "",
            // @option keepBuffer: Number = 2
            // When panning the map, keep this many rows and columns of tiles before unloading them.
            keepBuffer: 2
          },
          initialize: function(options) {
            setOptions(this, options);
          },
          onAdd: function() {
            this._initContainer();
            this._levels = {};
            this._tiles = {};
            this._resetView();
          },
          beforeAdd: function(map) {
            map._addZoomLimit(this);
          },
          onRemove: function(map) {
            this._removeAllTiles();
            remove(this._container);
            map._removeZoomLimit(this);
            this._container = null;
            this._tileZoom = void 0;
          },
          // @method bringToFront: this
          // Brings the tile layer to the top of all tile layers.
          bringToFront: function() {
            if (this._map) {
              toFront(this._container);
              this._setAutoZIndex(Math.max);
            }
            return this;
          },
          // @method bringToBack: this
          // Brings the tile layer to the bottom of all tile layers.
          bringToBack: function() {
            if (this._map) {
              toBack(this._container);
              this._setAutoZIndex(Math.min);
            }
            return this;
          },
          // @method getContainer: HTMLElement
          // Returns the HTML element that contains the tiles for this layer.
          getContainer: function() {
            return this._container;
          },
          // @method setOpacity(opacity: Number): this
          // Changes the [opacity](#gridlayer-opacity) of the grid layer.
          setOpacity: function(opacity) {
            this.options.opacity = opacity;
            this._updateOpacity();
            return this;
          },
          // @method setZIndex(zIndex: Number): this
          // Changes the [zIndex](#gridlayer-zindex) of the grid layer.
          setZIndex: function(zIndex2) {
            this.options.zIndex = zIndex2;
            this._updateZIndex();
            return this;
          },
          // @method isLoading: Boolean
          // Returns `true` if any tile in the grid layer has not finished loading.
          isLoading: function() {
            return this._loading;
          },
          // @method redraw: this
          // Causes the layer to clear all the tiles and request them again.
          redraw: function() {
            if (this._map) {
              this._removeAllTiles();
              var tileZoom = this._clampZoom(this._map.getZoom());
              if (tileZoom !== this._tileZoom) {
                this._tileZoom = tileZoom;
                this._updateLevels();
              }
              this._update();
            }
            return this;
          },
          getEvents: function() {
            var events = {
              viewprereset: this._invalidateAll,
              viewreset: this._resetView,
              zoom: this._resetView,
              moveend: this._onMoveEnd
            };
            if (!this.options.updateWhenIdle) {
              if (!this._onMove) {
                this._onMove = throttle(this._onMoveEnd, this.options.updateInterval, this);
              }
              events.move = this._onMove;
            }
            if (this._zoomAnimated) {
              events.zoomanim = this._animateZoom;
            }
            return events;
          },
          // @section Extension methods
          // Layers extending `GridLayer` shall reimplement the following method.
          // @method createTile(coords: Object, done?: Function): HTMLElement
          // Called only internally, must be overridden by classes extending `GridLayer`.
          // Returns the `HTMLElement` corresponding to the given `coords`. If the `done` callback
          // is specified, it must be called when the tile has finished loading and drawing.
          createTile: function() {
            return document.createElement("div");
          },
          // @section
          // @method getTileSize: Point
          // Normalizes the [tileSize option](#gridlayer-tilesize) into a point. Used by the `createTile()` method.
          getTileSize: function() {
            var s2 = this.options.tileSize;
            return s2 instanceof Point ? s2 : new Point(s2, s2);
          },
          _updateZIndex: function() {
            if (this._container && this.options.zIndex !== void 0 && this.options.zIndex !== null) {
              this._container.style.zIndex = this.options.zIndex;
            }
          },
          _setAutoZIndex: function(compare) {
            var layers2 = this.getPane().children, edgeZIndex = -compare(-Infinity, Infinity);
            for (var i = 0, len = layers2.length, zIndex2; i < len; i++) {
              zIndex2 = layers2[i].style.zIndex;
              if (layers2[i] !== this._container && zIndex2) {
                edgeZIndex = compare(edgeZIndex, +zIndex2);
              }
            }
            if (isFinite(edgeZIndex)) {
              this.options.zIndex = edgeZIndex + compare(-1, 1);
              this._updateZIndex();
            }
          },
          _updateOpacity: function() {
            if (!this._map) {
              return;
            }
            if (Browser.ielt9) {
              return;
            }
            setOpacity(this._container, this.options.opacity);
            var now = +/* @__PURE__ */ new Date(), nextFrame = false, willPrune = false;
            for (var key in this._tiles) {
              var tile = this._tiles[key];
              if (!tile.current || !tile.loaded) {
                continue;
              }
              var fade = Math.min(1, (now - tile.loaded) / 200);
              setOpacity(tile.el, fade);
              if (fade < 1) {
                nextFrame = true;
              } else {
                if (tile.active) {
                  willPrune = true;
                } else {
                  this._onOpaqueTile(tile);
                }
                tile.active = true;
              }
            }
            if (willPrune && !this._noPrune) {
              this._pruneTiles();
            }
            if (nextFrame) {
              cancelAnimFrame(this._fadeFrame);
              this._fadeFrame = requestAnimFrame(this._updateOpacity, this);
            }
          },
          _onOpaqueTile: falseFn,
          _initContainer: function() {
            if (this._container) {
              return;
            }
            this._container = create$1("div", "leaflet-layer " + (this.options.className || ""));
            this._updateZIndex();
            if (this.options.opacity < 1) {
              this._updateOpacity();
            }
            this.getPane().appendChild(this._container);
          },
          _updateLevels: function() {
            var zoom2 = this._tileZoom, maxZoom = this.options.maxZoom;
            if (zoom2 === void 0) {
              return void 0;
            }
            for (var z in this._levels) {
              z = Number(z);
              if (this._levels[z].el.children.length || z === zoom2) {
                this._levels[z].el.style.zIndex = maxZoom - Math.abs(zoom2 - z);
                this._onUpdateLevel(z);
              } else {
                remove(this._levels[z].el);
                this._removeTilesAtZoom(z);
                this._onRemoveLevel(z);
                delete this._levels[z];
              }
            }
            var level = this._levels[zoom2], map = this._map;
            if (!level) {
              level = this._levels[zoom2] = {};
              level.el = create$1("div", "leaflet-tile-container leaflet-zoom-animated", this._container);
              level.el.style.zIndex = maxZoom;
              level.origin = map.project(map.unproject(map.getPixelOrigin()), zoom2).round();
              level.zoom = zoom2;
              this._setZoomTransform(level, map.getCenter(), map.getZoom());
              falseFn(level.el.offsetWidth);
              this._onCreateLevel(level);
            }
            this._level = level;
            return level;
          },
          _onUpdateLevel: falseFn,
          _onRemoveLevel: falseFn,
          _onCreateLevel: falseFn,
          _pruneTiles: function() {
            if (!this._map) {
              return;
            }
            var key, tile;
            var zoom2 = this._map.getZoom();
            if (zoom2 > this.options.maxZoom || zoom2 < this.options.minZoom) {
              this._removeAllTiles();
              return;
            }
            for (key in this._tiles) {
              tile = this._tiles[key];
              tile.retain = tile.current;
            }
            for (key in this._tiles) {
              tile = this._tiles[key];
              if (tile.current && !tile.active) {
                var coords = tile.coords;
                if (!this._retainParent(coords.x, coords.y, coords.z, coords.z - 5)) {
                  this._retainChildren(coords.x, coords.y, coords.z, coords.z + 2);
                }
              }
            }
            for (key in this._tiles) {
              if (!this._tiles[key].retain) {
                this._removeTile(key);
              }
            }
          },
          _removeTilesAtZoom: function(zoom2) {
            for (var key in this._tiles) {
              if (this._tiles[key].coords.z !== zoom2) {
                continue;
              }
              this._removeTile(key);
            }
          },
          _removeAllTiles: function() {
            for (var key in this._tiles) {
              this._removeTile(key);
            }
          },
          _invalidateAll: function() {
            for (var z in this._levels) {
              remove(this._levels[z].el);
              this._onRemoveLevel(Number(z));
              delete this._levels[z];
            }
            this._removeAllTiles();
            this._tileZoom = void 0;
          },
          _retainParent: function(x, y, z, minZoom) {
            var x2 = Math.floor(x / 2), y2 = Math.floor(y / 2), z2 = z - 1, coords2 = new Point(+x2, +y2);
            coords2.z = +z2;
            var key = this._tileCoordsToKey(coords2), tile = this._tiles[key];
            if (tile && tile.active) {
              tile.retain = true;
              return true;
            } else if (tile && tile.loaded) {
              tile.retain = true;
            }
            if (z2 > minZoom) {
              return this._retainParent(x2, y2, z2, minZoom);
            }
            return false;
          },
          _retainChildren: function(x, y, z, maxZoom) {
            for (var i = 2 * x; i < 2 * x + 2; i++) {
              for (var j = 2 * y; j < 2 * y + 2; j++) {
                var coords = new Point(i, j);
                coords.z = z + 1;
                var key = this._tileCoordsToKey(coords), tile = this._tiles[key];
                if (tile && tile.active) {
                  tile.retain = true;
                  continue;
                } else if (tile && tile.loaded) {
                  tile.retain = true;
                }
                if (z + 1 < maxZoom) {
                  this._retainChildren(i, j, z + 1, maxZoom);
                }
              }
            }
          },
          _resetView: function(e) {
            var animating = e && (e.pinch || e.flyTo);
            this._setView(this._map.getCenter(), this._map.getZoom(), animating, animating);
          },
          _animateZoom: function(e) {
            this._setView(e.center, e.zoom, true, e.noUpdate);
          },
          _clampZoom: function(zoom2) {
            var options = this.options;
            if (void 0 !== options.minNativeZoom && zoom2 < options.minNativeZoom) {
              return options.minNativeZoom;
            }
            if (void 0 !== options.maxNativeZoom && options.maxNativeZoom < zoom2) {
              return options.maxNativeZoom;
            }
            return zoom2;
          },
          _setView: function(center, zoom2, noPrune, noUpdate) {
            var tileZoom = Math.round(zoom2);
            if (this.options.maxZoom !== void 0 && tileZoom > this.options.maxZoom || this.options.minZoom !== void 0 && tileZoom < this.options.minZoom) {
              tileZoom = void 0;
            } else {
              tileZoom = this._clampZoom(tileZoom);
            }
            var tileZoomChanged = this.options.updateWhenZooming && tileZoom !== this._tileZoom;
            if (!noUpdate || tileZoomChanged) {
              this._tileZoom = tileZoom;
              if (this._abortLoading) {
                this._abortLoading();
              }
              this._updateLevels();
              this._resetGrid();
              if (tileZoom !== void 0) {
                this._update(center);
              }
              if (!noPrune) {
                this._pruneTiles();
              }
              this._noPrune = !!noPrune;
            }
            this._setZoomTransforms(center, zoom2);
          },
          _setZoomTransforms: function(center, zoom2) {
            for (var i in this._levels) {
              this._setZoomTransform(this._levels[i], center, zoom2);
            }
          },
          _setZoomTransform: function(level, center, zoom2) {
            var scale2 = this._map.getZoomScale(zoom2, level.zoom), translate2 = level.origin.multiplyBy(scale2).subtract(this._map._getNewPixelOrigin(center, zoom2)).round();
            if (Browser.any3d) {
              setTransform(level.el, translate2, scale2);
            } else {
              setPosition(level.el, translate2);
            }
          },
          _resetGrid: function() {
            var map = this._map, crs = map.options.crs, tileSize = this._tileSize = this.getTileSize(), tileZoom = this._tileZoom;
            var bounds = this._map.getPixelWorldBounds(this._tileZoom);
            if (bounds) {
              this._globalTileRange = this._pxBoundsToTileRange(bounds);
            }
            this._wrapX = crs.wrapLng && !this.options.noWrap && [
              Math.floor(map.project([0, crs.wrapLng[0]], tileZoom).x / tileSize.x),
              Math.ceil(map.project([0, crs.wrapLng[1]], tileZoom).x / tileSize.y)
            ];
            this._wrapY = crs.wrapLat && !this.options.noWrap && [
              Math.floor(map.project([crs.wrapLat[0], 0], tileZoom).y / tileSize.x),
              Math.ceil(map.project([crs.wrapLat[1], 0], tileZoom).y / tileSize.y)
            ];
          },
          _onMoveEnd: function() {
            if (!this._map || this._map._animatingZoom) {
              return;
            }
            this._update();
          },
          _getTiledPixelBounds: function(center) {
            var map = this._map, mapZoom = map._animatingZoom ? Math.max(map._animateToZoom, map.getZoom()) : map.getZoom(), scale2 = map.getZoomScale(mapZoom, this._tileZoom), pixelCenter = map.project(center, this._tileZoom).floor(), halfSize = map.getSize().divideBy(scale2 * 2);
            return new Bounds(pixelCenter.subtract(halfSize), pixelCenter.add(halfSize));
          },
          // Private method to load tiles in the grid's active zoom level according to map bounds
          _update: function(center) {
            var map = this._map;
            if (!map) {
              return;
            }
            var zoom2 = this._clampZoom(map.getZoom());
            if (center === void 0) {
              center = map.getCenter();
            }
            if (this._tileZoom === void 0) {
              return;
            }
            var pixelBounds = this._getTiledPixelBounds(center), tileRange = this._pxBoundsToTileRange(pixelBounds), tileCenter = tileRange.getCenter(), queue = [], margin = this.options.keepBuffer, noPruneRange = new Bounds(
              tileRange.getBottomLeft().subtract([margin, -margin]),
              tileRange.getTopRight().add([margin, -margin])
            );
            if (!(isFinite(tileRange.min.x) && isFinite(tileRange.min.y) && isFinite(tileRange.max.x) && isFinite(tileRange.max.y))) {
              throw new Error("Attempted to load an infinite number of tiles");
            }
            for (var key in this._tiles) {
              var c = this._tiles[key].coords;
              if (c.z !== this._tileZoom || !noPruneRange.contains(new Point(c.x, c.y))) {
                this._tiles[key].current = false;
              }
            }
            if (Math.abs(zoom2 - this._tileZoom) > 1) {
              this._setView(center, zoom2);
              return;
            }
            for (var j = tileRange.min.y; j <= tileRange.max.y; j++) {
              for (var i = tileRange.min.x; i <= tileRange.max.x; i++) {
                var coords = new Point(i, j);
                coords.z = this._tileZoom;
                if (!this._isValidTile(coords)) {
                  continue;
                }
                var tile = this._tiles[this._tileCoordsToKey(coords)];
                if (tile) {
                  tile.current = true;
                } else {
                  queue.push(coords);
                }
              }
            }
            queue.sort(function(a, b) {
              return a.distanceTo(tileCenter) - b.distanceTo(tileCenter);
            });
            if (queue.length !== 0) {
              if (!this._loading) {
                this._loading = true;
                this.fire("loading");
              }
              var fragment = document.createDocumentFragment();
              for (i = 0; i < queue.length; i++) {
                this._addTile(queue[i], fragment);
              }
              this._level.el.appendChild(fragment);
            }
          },
          _isValidTile: function(coords) {
            var crs = this._map.options.crs;
            if (!crs.infinite) {
              var bounds = this._globalTileRange;
              if (!crs.wrapLng && (coords.x < bounds.min.x || coords.x > bounds.max.x) || !crs.wrapLat && (coords.y < bounds.min.y || coords.y > bounds.max.y)) {
                return false;
              }
            }
            if (!this.options.bounds) {
              return true;
            }
            var tileBounds = this._tileCoordsToBounds(coords);
            return toLatLngBounds(this.options.bounds).overlaps(tileBounds);
          },
          _keyToBounds: function(key) {
            return this._tileCoordsToBounds(this._keyToTileCoords(key));
          },
          _tileCoordsToNwSe: function(coords) {
            var map = this._map, tileSize = this.getTileSize(), nwPoint = coords.scaleBy(tileSize), sePoint = nwPoint.add(tileSize), nw = map.unproject(nwPoint, coords.z), se = map.unproject(sePoint, coords.z);
            return [nw, se];
          },
          // converts tile coordinates to its geographical bounds
          _tileCoordsToBounds: function(coords) {
            var bp = this._tileCoordsToNwSe(coords), bounds = new LatLngBounds(bp[0], bp[1]);
            if (!this.options.noWrap) {
              bounds = this._map.wrapLatLngBounds(bounds);
            }
            return bounds;
          },
          // converts tile coordinates to key for the tile cache
          _tileCoordsToKey: function(coords) {
            return coords.x + ":" + coords.y + ":" + coords.z;
          },
          // converts tile cache key to coordinates
          _keyToTileCoords: function(key) {
            var k = key.split(":"), coords = new Point(+k[0], +k[1]);
            coords.z = +k[2];
            return coords;
          },
          _removeTile: function(key) {
            var tile = this._tiles[key];
            if (!tile) {
              return;
            }
            remove(tile.el);
            delete this._tiles[key];
            this.fire("tileunload", {
              tile: tile.el,
              coords: this._keyToTileCoords(key)
            });
          },
          _initTile: function(tile) {
            addClass(tile, "leaflet-tile");
            var tileSize = this.getTileSize();
            tile.style.width = tileSize.x + "px";
            tile.style.height = tileSize.y + "px";
            tile.onselectstart = falseFn;
            tile.onmousemove = falseFn;
            if (Browser.ielt9 && this.options.opacity < 1) {
              setOpacity(tile, this.options.opacity);
            }
          },
          _addTile: function(coords, container) {
            var tilePos = this._getTilePos(coords), key = this._tileCoordsToKey(coords);
            var tile = this.createTile(this._wrapCoords(coords), bind(this._tileReady, this, coords));
            this._initTile(tile);
            if (this.createTile.length < 2) {
              requestAnimFrame(bind(this._tileReady, this, coords, null, tile));
            }
            setPosition(tile, tilePos);
            this._tiles[key] = {
              el: tile,
              coords,
              current: true
            };
            container.appendChild(tile);
            this.fire("tileloadstart", {
              tile,
              coords
            });
          },
          _tileReady: function(coords, err, tile) {
            if (err) {
              this.fire("tileerror", {
                error: err,
                tile,
                coords
              });
            }
            var key = this._tileCoordsToKey(coords);
            tile = this._tiles[key];
            if (!tile) {
              return;
            }
            tile.loaded = +/* @__PURE__ */ new Date();
            if (this._map._fadeAnimated) {
              setOpacity(tile.el, 0);
              cancelAnimFrame(this._fadeFrame);
              this._fadeFrame = requestAnimFrame(this._updateOpacity, this);
            } else {
              tile.active = true;
              this._pruneTiles();
            }
            if (!err) {
              addClass(tile.el, "leaflet-tile-loaded");
              this.fire("tileload", {
                tile: tile.el,
                coords
              });
            }
            if (this._noTilesToLoad()) {
              this._loading = false;
              this.fire("load");
              if (Browser.ielt9 || !this._map._fadeAnimated) {
                requestAnimFrame(this._pruneTiles, this);
              } else {
                setTimeout(bind(this._pruneTiles, this), 250);
              }
            }
          },
          _getTilePos: function(coords) {
            return coords.scaleBy(this.getTileSize()).subtract(this._level.origin);
          },
          _wrapCoords: function(coords) {
            var newCoords = new Point(
              this._wrapX ? wrapNum(coords.x, this._wrapX) : coords.x,
              this._wrapY ? wrapNum(coords.y, this._wrapY) : coords.y
            );
            newCoords.z = coords.z;
            return newCoords;
          },
          _pxBoundsToTileRange: function(bounds) {
            var tileSize = this.getTileSize();
            return new Bounds(
              bounds.min.unscaleBy(tileSize).floor(),
              bounds.max.unscaleBy(tileSize).ceil().subtract([1, 1])
            );
          },
          _noTilesToLoad: function() {
            for (var key in this._tiles) {
              if (!this._tiles[key].loaded) {
                return false;
              }
            }
            return true;
          }
        });
        function gridLayer(options) {
          return new GridLayer(options);
        }
        var TileLayer = GridLayer.extend({
          // @section
          // @aka TileLayer options
          options: {
            // @option minZoom: Number = 0
            // The minimum zoom level down to which this layer will be displayed (inclusive).
            minZoom: 0,
            // @option maxZoom: Number = 18
            // The maximum zoom level up to which this layer will be displayed (inclusive).
            maxZoom: 18,
            // @option subdomains: String|String[] = 'abc'
            // Subdomains of the tile service. Can be passed in the form of one string (where each letter is a subdomain name) or an array of strings.
            subdomains: "abc",
            // @option errorTileUrl: String = ''
            // URL to the tile image to show in place of the tile that failed to load.
            errorTileUrl: "",
            // @option zoomOffset: Number = 0
            // The zoom number used in tile URLs will be offset with this value.
            zoomOffset: 0,
            // @option tms: Boolean = false
            // If `true`, inverses Y axis numbering for tiles (turn this on for [TMS](https://en.wikipedia.org/wiki/Tile_Map_Service) services).
            tms: false,
            // @option zoomReverse: Boolean = false
            // If set to true, the zoom number used in tile URLs will be reversed (`maxZoom - zoom` instead of `zoom`)
            zoomReverse: false,
            // @option detectRetina: Boolean = false
            // If `true` and user is on a retina display, it will request four tiles of half the specified size and a bigger zoom level in place of one to utilize the high resolution.
            detectRetina: false,
            // @option crossOrigin: Boolean|String = false
            // Whether the crossOrigin attribute will be added to the tiles.
            // If a String is provided, all tiles will have their crossOrigin attribute set to the String provided. This is needed if you want to access tile pixel data.
            // Refer to [CORS Settings](https://developer.mozilla.org/en-US/docs/Web/HTML/CORS_settings_attributes) for valid String values.
            crossOrigin: false,
            // @option referrerPolicy: Boolean|String = false
            // Whether the referrerPolicy attribute will be added to the tiles.
            // If a String is provided, all tiles will have their referrerPolicy attribute set to the String provided.
            // This may be needed if your map's rendering context has a strict default but your tile provider expects a valid referrer
            // (e.g. to validate an API token).
            // Refer to [HTMLImageElement.referrerPolicy](https://developer.mozilla.org/en-US/docs/Web/API/HTMLImageElement/referrerPolicy) for valid String values.
            referrerPolicy: false
          },
          initialize: function(url, options) {
            this._url = url;
            options = setOptions(this, options);
            if (options.detectRetina && Browser.retina && options.maxZoom > 0) {
              options.tileSize = Math.floor(options.tileSize / 2);
              if (!options.zoomReverse) {
                options.zoomOffset++;
                options.maxZoom = Math.max(options.minZoom, options.maxZoom - 1);
              } else {
                options.zoomOffset--;
                options.minZoom = Math.min(options.maxZoom, options.minZoom + 1);
              }
              options.minZoom = Math.max(0, options.minZoom);
            } else if (!options.zoomReverse) {
              options.maxZoom = Math.max(options.minZoom, options.maxZoom);
            } else {
              options.minZoom = Math.min(options.maxZoom, options.minZoom);
            }
            if (typeof options.subdomains === "string") {
              options.subdomains = options.subdomains.split("");
            }
            this.on("tileunload", this._onTileRemove);
          },
          // @method setUrl(url: String, noRedraw?: Boolean): this
          // Updates the layer's URL template and redraws it (unless `noRedraw` is set to `true`).
          // If the URL does not change, the layer will not be redrawn unless
          // the noRedraw parameter is set to false.
          setUrl: function(url, noRedraw) {
            if (this._url === url && noRedraw === void 0) {
              noRedraw = true;
            }
            this._url = url;
            if (!noRedraw) {
              this.redraw();
            }
            return this;
          },
          // @method createTile(coords: Object, done?: Function): HTMLElement
          // Called only internally, overrides GridLayer's [`createTile()`](#gridlayer-createtile)
          // to return an `<img>` HTML element with the appropriate image URL given `coords`. The `done`
          // callback is called when the tile has been loaded.
          createTile: function(coords, done) {
            var tile = document.createElement("img");
            on(tile, "load", bind(this._tileOnLoad, this, done, tile));
            on(tile, "error", bind(this._tileOnError, this, done, tile));
            if (this.options.crossOrigin || this.options.crossOrigin === "") {
              tile.crossOrigin = this.options.crossOrigin === true ? "" : this.options.crossOrigin;
            }
            if (typeof this.options.referrerPolicy === "string") {
              tile.referrerPolicy = this.options.referrerPolicy;
            }
            tile.alt = "";
            tile.src = this.getTileUrl(coords);
            return tile;
          },
          // @section Extension methods
          // @uninheritable
          // Layers extending `TileLayer` might reimplement the following method.
          // @method getTileUrl(coords: Object): String
          // Called only internally, returns the URL for a tile given its coordinates.
          // Classes extending `TileLayer` can override this function to provide custom tile URL naming schemes.
          getTileUrl: function(coords) {
            var data = {
              r: Browser.retina ? "@2x" : "",
              s: this._getSubdomain(coords),
              x: coords.x,
              y: coords.y,
              z: this._getZoomForUrl()
            };
            if (this._map && !this._map.options.crs.infinite) {
              var invertedY = this._globalTileRange.max.y - coords.y;
              if (this.options.tms) {
                data["y"] = invertedY;
              }
              data["-y"] = invertedY;
            }
            return template(this._url, extend(data, this.options));
          },
          _tileOnLoad: function(done, tile) {
            if (Browser.ielt9) {
              setTimeout(bind(done, this, null, tile), 0);
            } else {
              done(null, tile);
            }
          },
          _tileOnError: function(done, tile, e) {
            var errorUrl = this.options.errorTileUrl;
            if (errorUrl && tile.getAttribute("src") !== errorUrl) {
              tile.src = errorUrl;
            }
            done(e, tile);
          },
          _onTileRemove: function(e) {
            e.tile.onload = null;
          },
          _getZoomForUrl: function() {
            var zoom2 = this._tileZoom, maxZoom = this.options.maxZoom, zoomReverse = this.options.zoomReverse, zoomOffset = this.options.zoomOffset;
            if (zoomReverse) {
              zoom2 = maxZoom - zoom2;
            }
            return zoom2 + zoomOffset;
          },
          _getSubdomain: function(tilePoint) {
            var index2 = Math.abs(tilePoint.x + tilePoint.y) % this.options.subdomains.length;
            return this.options.subdomains[index2];
          },
          // stops loading all tiles in the background layer
          _abortLoading: function() {
            var i, tile;
            for (i in this._tiles) {
              if (this._tiles[i].coords.z !== this._tileZoom) {
                tile = this._tiles[i].el;
                tile.onload = falseFn;
                tile.onerror = falseFn;
                if (!tile.complete) {
                  tile.src = emptyImageUrl;
                  var coords = this._tiles[i].coords;
                  remove(tile);
                  delete this._tiles[i];
                  this.fire("tileabort", {
                    tile,
                    coords
                  });
                }
              }
            }
          },
          _removeTile: function(key) {
            var tile = this._tiles[key];
            if (!tile) {
              return;
            }
            tile.el.setAttribute("src", emptyImageUrl);
            return GridLayer.prototype._removeTile.call(this, key);
          },
          _tileReady: function(coords, err, tile) {
            if (!this._map || tile && tile.getAttribute("src") === emptyImageUrl) {
              return;
            }
            return GridLayer.prototype._tileReady.call(this, coords, err, tile);
          }
        });
        function tileLayer(url, options) {
          return new TileLayer(url, options);
        }
        var TileLayerWMS = TileLayer.extend({
          // @section
          // @aka TileLayer.WMS options
          // If any custom options not documented here are used, they will be sent to the
          // WMS server as extra parameters in each request URL. This can be useful for
          // [non-standard vendor WMS parameters](https://docs.geoserver.org/stable/en/user/services/wms/vendor.html).
          defaultWmsParams: {
            service: "WMS",
            request: "GetMap",
            // @option layers: String = ''
            // **(required)** Comma-separated list of WMS layers to show.
            layers: "",
            // @option styles: String = ''
            // Comma-separated list of WMS styles.
            styles: "",
            // @option format: String = 'image/jpeg'
            // WMS image format (use `'image/png'` for layers with transparency).
            format: "image/jpeg",
            // @option transparent: Boolean = false
            // If `true`, the WMS service will return images with transparency.
            transparent: false,
            // @option version: String = '1.1.1'
            // Version of the WMS service to use
            version: "1.1.1"
          },
          options: {
            // @option crs: CRS = null
            // Coordinate Reference System to use for the WMS requests, defaults to
            // map CRS. Don't change this if you're not sure what it means.
            crs: null,
            // @option uppercase: Boolean = false
            // If `true`, WMS request parameter keys will be uppercase.
            uppercase: false
          },
          initialize: function(url, options) {
            this._url = url;
            var wmsParams = extend({}, this.defaultWmsParams);
            for (var i in options) {
              if (!(i in this.options)) {
                wmsParams[i] = options[i];
              }
            }
            options = setOptions(this, options);
            var realRetina = options.detectRetina && Browser.retina ? 2 : 1;
            var tileSize = this.getTileSize();
            wmsParams.width = tileSize.x * realRetina;
            wmsParams.height = tileSize.y * realRetina;
            this.wmsParams = wmsParams;
          },
          onAdd: function(map) {
            this._crs = this.options.crs || map.options.crs;
            this._wmsVersion = parseFloat(this.wmsParams.version);
            var projectionKey = this._wmsVersion >= 1.3 ? "crs" : "srs";
            this.wmsParams[projectionKey] = this._crs.code;
            TileLayer.prototype.onAdd.call(this, map);
          },
          getTileUrl: function(coords) {
            var tileBounds = this._tileCoordsToNwSe(coords), crs = this._crs, bounds = toBounds(crs.project(tileBounds[0]), crs.project(tileBounds[1])), min = bounds.min, max = bounds.max, bbox = (this._wmsVersion >= 1.3 && this._crs === EPSG4326 ? [min.y, min.x, max.y, max.x] : [min.x, min.y, max.x, max.y]).join(","), url = TileLayer.prototype.getTileUrl.call(this, coords);
            return url + getParamString(this.wmsParams, url, this.options.uppercase) + (this.options.uppercase ? "&BBOX=" : "&bbox=") + bbox;
          },
          // @method setParams(params: Object, noRedraw?: Boolean): this
          // Merges an object with the new parameters and re-requests tiles on the current screen (unless `noRedraw` was set to true).
          setParams: function(params, noRedraw) {
            extend(this.wmsParams, params);
            if (!noRedraw) {
              this.redraw();
            }
            return this;
          }
        });
        function tileLayerWMS(url, options) {
          return new TileLayerWMS(url, options);
        }
        TileLayer.WMS = TileLayerWMS;
        tileLayer.wms = tileLayerWMS;
        var Renderer = Layer.extend({
          // @section
          // @aka Renderer options
          options: {
            // @option padding: Number = 0.1
            // How much to extend the clip area around the map view (relative to its size)
            // e.g. 0.1 would be 10% of map view in each direction
            padding: 0.1
          },
          initialize: function(options) {
            setOptions(this, options);
            stamp(this);
            this._layers = this._layers || {};
          },
          onAdd: function() {
            if (!this._container) {
              this._initContainer();
              addClass(this._container, "leaflet-zoom-animated");
            }
            this.getPane().appendChild(this._container);
            this._update();
            this.on("update", this._updatePaths, this);
          },
          onRemove: function() {
            this.off("update", this._updatePaths, this);
            this._destroyContainer();
          },
          getEvents: function() {
            var events = {
              viewreset: this._reset,
              zoom: this._onZoom,
              moveend: this._update,
              zoomend: this._onZoomEnd
            };
            if (this._zoomAnimated) {
              events.zoomanim = this._onAnimZoom;
            }
            return events;
          },
          _onAnimZoom: function(ev) {
            this._updateTransform(ev.center, ev.zoom);
          },
          _onZoom: function() {
            this._updateTransform(this._map.getCenter(), this._map.getZoom());
          },
          _updateTransform: function(center, zoom2) {
            var scale2 = this._map.getZoomScale(zoom2, this._zoom), viewHalf = this._map.getSize().multiplyBy(0.5 + this.options.padding), currentCenterPoint = this._map.project(this._center, zoom2), topLeftOffset = viewHalf.multiplyBy(-scale2).add(currentCenterPoint).subtract(this._map._getNewPixelOrigin(center, zoom2));
            if (Browser.any3d) {
              setTransform(this._container, topLeftOffset, scale2);
            } else {
              setPosition(this._container, topLeftOffset);
            }
          },
          _reset: function() {
            this._update();
            this._updateTransform(this._center, this._zoom);
            for (var id in this._layers) {
              this._layers[id]._reset();
            }
          },
          _onZoomEnd: function() {
            for (var id in this._layers) {
              this._layers[id]._project();
            }
          },
          _updatePaths: function() {
            for (var id in this._layers) {
              this._layers[id]._update();
            }
          },
          _update: function() {
            var p = this.options.padding, size = this._map.getSize(), min = this._map.containerPointToLayerPoint(size.multiplyBy(-p)).round();
            this._bounds = new Bounds(min, min.add(size.multiplyBy(1 + p * 2)).round());
            this._center = this._map.getCenter();
            this._zoom = this._map.getZoom();
          }
        });
        var Canvas = Renderer.extend({
          // @section
          // @aka Canvas options
          options: {
            // @option tolerance: Number = 0
            // How much to extend the click tolerance around a path/object on the map.
            tolerance: 0
          },
          getEvents: function() {
            var events = Renderer.prototype.getEvents.call(this);
            events.viewprereset = this._onViewPreReset;
            return events;
          },
          _onViewPreReset: function() {
            this._postponeUpdatePaths = true;
          },
          onAdd: function() {
            Renderer.prototype.onAdd.call(this);
            this._draw();
          },
          _initContainer: function() {
            var container = this._container = document.createElement("canvas");
            on(container, "mousemove", this._onMouseMove, this);
            on(container, "click dblclick mousedown mouseup contextmenu", this._onClick, this);
            on(container, "mouseout", this._handleMouseOut, this);
            container["_leaflet_disable_events"] = true;
            this._ctx = container.getContext("2d");
          },
          _destroyContainer: function() {
            cancelAnimFrame(this._redrawRequest);
            delete this._ctx;
            remove(this._container);
            off(this._container);
            delete this._container;
          },
          _updatePaths: function() {
            if (this._postponeUpdatePaths) {
              return;
            }
            var layer;
            this._redrawBounds = null;
            for (var id in this._layers) {
              layer = this._layers[id];
              layer._update();
            }
            this._redraw();
          },
          _update: function() {
            if (this._map._animatingZoom && this._bounds) {
              return;
            }
            Renderer.prototype._update.call(this);
            var b = this._bounds, container = this._container, size = b.getSize(), m = Browser.retina ? 2 : 1;
            setPosition(container, b.min);
            container.width = m * size.x;
            container.height = m * size.y;
            container.style.width = size.x + "px";
            container.style.height = size.y + "px";
            if (Browser.retina) {
              this._ctx.scale(2, 2);
            }
            this._ctx.translate(-b.min.x, -b.min.y);
            this.fire("update");
          },
          _reset: function() {
            Renderer.prototype._reset.call(this);
            if (this._postponeUpdatePaths) {
              this._postponeUpdatePaths = false;
              this._updatePaths();
            }
          },
          _initPath: function(layer) {
            this._updateDashArray(layer);
            this._layers[stamp(layer)] = layer;
            var order = layer._order = {
              layer,
              prev: this._drawLast,
              next: null
            };
            if (this._drawLast) {
              this._drawLast.next = order;
            }
            this._drawLast = order;
            this._drawFirst = this._drawFirst || this._drawLast;
          },
          _addPath: function(layer) {
            this._requestRedraw(layer);
          },
          _removePath: function(layer) {
            var order = layer._order;
            var next = order.next;
            var prev = order.prev;
            if (next) {
              next.prev = prev;
            } else {
              this._drawLast = prev;
            }
            if (prev) {
              prev.next = next;
            } else {
              this._drawFirst = next;
            }
            delete layer._order;
            delete this._layers[stamp(layer)];
            this._requestRedraw(layer);
          },
          _updatePath: function(layer) {
            this._extendRedrawBounds(layer);
            layer._project();
            layer._update();
            this._requestRedraw(layer);
          },
          _updateStyle: function(layer) {
            this._updateDashArray(layer);
            this._requestRedraw(layer);
          },
          _updateDashArray: function(layer) {
            if (typeof layer.options.dashArray === "string") {
              var parts = layer.options.dashArray.split(/[, ]+/), dashArray = [], dashValue, i;
              for (i = 0; i < parts.length; i++) {
                dashValue = Number(parts[i]);
                if (isNaN(dashValue)) {
                  return;
                }
                dashArray.push(dashValue);
              }
              layer.options._dashArray = dashArray;
            } else {
              layer.options._dashArray = layer.options.dashArray;
            }
          },
          _requestRedraw: function(layer) {
            if (!this._map) {
              return;
            }
            this._extendRedrawBounds(layer);
            this._redrawRequest = this._redrawRequest || requestAnimFrame(this._redraw, this);
          },
          _extendRedrawBounds: function(layer) {
            if (layer._pxBounds) {
              var padding = (layer.options.weight || 0) + 1;
              this._redrawBounds = this._redrawBounds || new Bounds();
              this._redrawBounds.extend(layer._pxBounds.min.subtract([padding, padding]));
              this._redrawBounds.extend(layer._pxBounds.max.add([padding, padding]));
            }
          },
          _redraw: function() {
            this._redrawRequest = null;
            if (this._redrawBounds) {
              this._redrawBounds.min._floor();
              this._redrawBounds.max._ceil();
            }
            this._clear();
            this._draw();
            this._redrawBounds = null;
          },
          _clear: function() {
            var bounds = this._redrawBounds;
            if (bounds) {
              var size = bounds.getSize();
              this._ctx.clearRect(bounds.min.x, bounds.min.y, size.x, size.y);
            } else {
              this._ctx.save();
              this._ctx.setTransform(1, 0, 0, 1, 0, 0);
              this._ctx.clearRect(0, 0, this._container.width, this._container.height);
              this._ctx.restore();
            }
          },
          _draw: function() {
            var layer, bounds = this._redrawBounds;
            this._ctx.save();
            if (bounds) {
              var size = bounds.getSize();
              this._ctx.beginPath();
              this._ctx.rect(bounds.min.x, bounds.min.y, size.x, size.y);
              this._ctx.clip();
            }
            this._drawing = true;
            for (var order = this._drawFirst; order; order = order.next) {
              layer = order.layer;
              if (!bounds || layer._pxBounds && layer._pxBounds.intersects(bounds)) {
                layer._updatePath();
              }
            }
            this._drawing = false;
            this._ctx.restore();
          },
          _updatePoly: function(layer, closed) {
            if (!this._drawing) {
              return;
            }
            var i, j, len2, p, parts = layer._parts, len = parts.length, ctx = this._ctx;
            if (!len) {
              return;
            }
            ctx.beginPath();
            for (i = 0; i < len; i++) {
              for (j = 0, len2 = parts[i].length; j < len2; j++) {
                p = parts[i][j];
                ctx[j ? "lineTo" : "moveTo"](p.x, p.y);
              }
              if (closed) {
                ctx.closePath();
              }
            }
            this._fillStroke(ctx, layer);
          },
          _updateCircle: function(layer) {
            if (!this._drawing || layer._empty()) {
              return;
            }
            var p = layer._point, ctx = this._ctx, r = Math.max(Math.round(layer._radius), 1), s2 = (Math.max(Math.round(layer._radiusY), 1) || r) / r;
            if (s2 !== 1) {
              ctx.save();
              ctx.scale(1, s2);
            }
            ctx.beginPath();
            ctx.arc(p.x, p.y / s2, r, 0, Math.PI * 2, false);
            if (s2 !== 1) {
              ctx.restore();
            }
            this._fillStroke(ctx, layer);
          },
          _fillStroke: function(ctx, layer) {
            var options = layer.options;
            if (options.fill) {
              ctx.globalAlpha = options.fillOpacity;
              ctx.fillStyle = options.fillColor || options.color;
              ctx.fill(options.fillRule || "evenodd");
            }
            if (options.stroke && options.weight !== 0) {
              if (ctx.setLineDash) {
                ctx.setLineDash(layer.options && layer.options._dashArray || []);
              }
              ctx.globalAlpha = options.opacity;
              ctx.lineWidth = options.weight;
              ctx.strokeStyle = options.color;
              ctx.lineCap = options.lineCap;
              ctx.lineJoin = options.lineJoin;
              ctx.stroke();
            }
          },
          // Canvas obviously doesn't have mouse events for individual drawn objects,
          // so we emulate that by calculating what's under the mouse on mousemove/click manually
          _onClick: function(e) {
            var point = this._map.mouseEventToLayerPoint(e), layer, clickedLayer;
            for (var order = this._drawFirst; order; order = order.next) {
              layer = order.layer;
              if (layer.options.interactive && layer._containsPoint(point)) {
                if (!(e.type === "click" || e.type === "preclick") || !this._map._draggableMoved(layer)) {
                  clickedLayer = layer;
                }
              }
            }
            this._fireEvent(clickedLayer ? [clickedLayer] : false, e);
          },
          _onMouseMove: function(e) {
            if (!this._map || this._map.dragging.moving() || this._map._animatingZoom) {
              return;
            }
            var point = this._map.mouseEventToLayerPoint(e);
            this._handleMouseHover(e, point);
          },
          _handleMouseOut: function(e) {
            var layer = this._hoveredLayer;
            if (layer) {
              removeClass(this._container, "leaflet-interactive");
              this._fireEvent([layer], e, "mouseout");
              this._hoveredLayer = null;
              this._mouseHoverThrottled = false;
            }
          },
          _handleMouseHover: function(e, point) {
            if (this._mouseHoverThrottled) {
              return;
            }
            var layer, candidateHoveredLayer;
            for (var order = this._drawFirst; order; order = order.next) {
              layer = order.layer;
              if (layer.options.interactive && layer._containsPoint(point)) {
                candidateHoveredLayer = layer;
              }
            }
            if (candidateHoveredLayer !== this._hoveredLayer) {
              this._handleMouseOut(e);
              if (candidateHoveredLayer) {
                addClass(this._container, "leaflet-interactive");
                this._fireEvent([candidateHoveredLayer], e, "mouseover");
                this._hoveredLayer = candidateHoveredLayer;
              }
            }
            this._fireEvent(this._hoveredLayer ? [this._hoveredLayer] : false, e);
            this._mouseHoverThrottled = true;
            setTimeout(bind(function() {
              this._mouseHoverThrottled = false;
            }, this), 32);
          },
          _fireEvent: function(layers2, e, type) {
            this._map._fireDOMEvent(e, type || e.type, layers2);
          },
          _bringToFront: function(layer) {
            var order = layer._order;
            if (!order) {
              return;
            }
            var next = order.next;
            var prev = order.prev;
            if (next) {
              next.prev = prev;
            } else {
              return;
            }
            if (prev) {
              prev.next = next;
            } else if (next) {
              this._drawFirst = next;
            }
            order.prev = this._drawLast;
            this._drawLast.next = order;
            order.next = null;
            this._drawLast = order;
            this._requestRedraw(layer);
          },
          _bringToBack: function(layer) {
            var order = layer._order;
            if (!order) {
              return;
            }
            var next = order.next;
            var prev = order.prev;
            if (prev) {
              prev.next = next;
            } else {
              return;
            }
            if (next) {
              next.prev = prev;
            } else if (prev) {
              this._drawLast = prev;
            }
            order.prev = null;
            order.next = this._drawFirst;
            this._drawFirst.prev = order;
            this._drawFirst = order;
            this._requestRedraw(layer);
          }
        });
        function canvas(options) {
          return Browser.canvas ? new Canvas(options) : null;
        }
        var vmlCreate = (function() {
          try {
            document.namespaces.add("lvml", "urn:schemas-microsoft-com:vml");
            return function(name) {
              return document.createElement("<lvml:" + name + ' class="lvml">');
            };
          } catch (e) {
          }
          return function(name) {
            return document.createElement("<" + name + ' xmlns="urn:schemas-microsoft.com:vml" class="lvml">');
          };
        })();
        var vmlMixin = {
          _initContainer: function() {
            this._container = create$1("div", "leaflet-vml-container");
          },
          _update: function() {
            if (this._map._animatingZoom) {
              return;
            }
            Renderer.prototype._update.call(this);
            this.fire("update");
          },
          _initPath: function(layer) {
            var container = layer._container = vmlCreate("shape");
            addClass(container, "leaflet-vml-shape " + (this.options.className || ""));
            container.coordsize = "1 1";
            layer._path = vmlCreate("path");
            container.appendChild(layer._path);
            this._updateStyle(layer);
            this._layers[stamp(layer)] = layer;
          },
          _addPath: function(layer) {
            var container = layer._container;
            this._container.appendChild(container);
            if (layer.options.interactive) {
              layer.addInteractiveTarget(container);
            }
          },
          _removePath: function(layer) {
            var container = layer._container;
            remove(container);
            layer.removeInteractiveTarget(container);
            delete this._layers[stamp(layer)];
          },
          _updateStyle: function(layer) {
            var stroke = layer._stroke, fill = layer._fill, options = layer.options, container = layer._container;
            container.stroked = !!options.stroke;
            container.filled = !!options.fill;
            if (options.stroke) {
              if (!stroke) {
                stroke = layer._stroke = vmlCreate("stroke");
              }
              container.appendChild(stroke);
              stroke.weight = options.weight + "px";
              stroke.color = options.color;
              stroke.opacity = options.opacity;
              if (options.dashArray) {
                stroke.dashStyle = isArray(options.dashArray) ? options.dashArray.join(" ") : options.dashArray.replace(/( *, *)/g, " ");
              } else {
                stroke.dashStyle = "";
              }
              stroke.endcap = options.lineCap.replace("butt", "flat");
              stroke.joinstyle = options.lineJoin;
            } else if (stroke) {
              container.removeChild(stroke);
              layer._stroke = null;
            }
            if (options.fill) {
              if (!fill) {
                fill = layer._fill = vmlCreate("fill");
              }
              container.appendChild(fill);
              fill.color = options.fillColor || options.color;
              fill.opacity = options.fillOpacity;
            } else if (fill) {
              container.removeChild(fill);
              layer._fill = null;
            }
          },
          _updateCircle: function(layer) {
            var p = layer._point.round(), r = Math.round(layer._radius), r2 = Math.round(layer._radiusY || r);
            this._setPath(layer, layer._empty() ? "M0 0" : "AL " + p.x + "," + p.y + " " + r + "," + r2 + " 0," + 65535 * 360);
          },
          _setPath: function(layer, path) {
            layer._path.v = path;
          },
          _bringToFront: function(layer) {
            toFront(layer._container);
          },
          _bringToBack: function(layer) {
            toBack(layer._container);
          }
        };
        var create = Browser.vml ? vmlCreate : svgCreate;
        var SVG = Renderer.extend({
          _initContainer: function() {
            this._container = create("svg");
            this._container.setAttribute("pointer-events", "none");
            this._rootGroup = create("g");
            this._container.appendChild(this._rootGroup);
          },
          _destroyContainer: function() {
            remove(this._container);
            off(this._container);
            delete this._container;
            delete this._rootGroup;
            delete this._svgSize;
          },
          _update: function() {
            if (this._map._animatingZoom && this._bounds) {
              return;
            }
            Renderer.prototype._update.call(this);
            var b = this._bounds, size = b.getSize(), container = this._container;
            if (!this._svgSize || !this._svgSize.equals(size)) {
              this._svgSize = size;
              container.setAttribute("width", size.x);
              container.setAttribute("height", size.y);
            }
            setPosition(container, b.min);
            container.setAttribute("viewBox", [b.min.x, b.min.y, size.x, size.y].join(" "));
            this.fire("update");
          },
          // methods below are called by vector layers implementations
          _initPath: function(layer) {
            var path = layer._path = create("path");
            if (layer.options.className) {
              addClass(path, layer.options.className);
            }
            if (layer.options.interactive) {
              addClass(path, "leaflet-interactive");
            }
            this._updateStyle(layer);
            this._layers[stamp(layer)] = layer;
          },
          _addPath: function(layer) {
            if (!this._rootGroup) {
              this._initContainer();
            }
            this._rootGroup.appendChild(layer._path);
            layer.addInteractiveTarget(layer._path);
          },
          _removePath: function(layer) {
            remove(layer._path);
            layer.removeInteractiveTarget(layer._path);
            delete this._layers[stamp(layer)];
          },
          _updatePath: function(layer) {
            layer._project();
            layer._update();
          },
          _updateStyle: function(layer) {
            var path = layer._path, options = layer.options;
            if (!path) {
              return;
            }
            if (options.stroke) {
              path.setAttribute("stroke", options.color);
              path.setAttribute("stroke-opacity", options.opacity);
              path.setAttribute("stroke-width", options.weight);
              path.setAttribute("stroke-linecap", options.lineCap);
              path.setAttribute("stroke-linejoin", options.lineJoin);
              if (options.dashArray) {
                path.setAttribute("stroke-dasharray", options.dashArray);
              } else {
                path.removeAttribute("stroke-dasharray");
              }
              if (options.dashOffset) {
                path.setAttribute("stroke-dashoffset", options.dashOffset);
              } else {
                path.removeAttribute("stroke-dashoffset");
              }
            } else {
              path.setAttribute("stroke", "none");
            }
            if (options.fill) {
              path.setAttribute("fill", options.fillColor || options.color);
              path.setAttribute("fill-opacity", options.fillOpacity);
              path.setAttribute("fill-rule", options.fillRule || "evenodd");
            } else {
              path.setAttribute("fill", "none");
            }
          },
          _updatePoly: function(layer, closed) {
            this._setPath(layer, pointsToPath(layer._parts, closed));
          },
          _updateCircle: function(layer) {
            var p = layer._point, r = Math.max(Math.round(layer._radius), 1), r2 = Math.max(Math.round(layer._radiusY), 1) || r, arc = "a" + r + "," + r2 + " 0 1,0 ";
            var d = layer._empty() ? "M0 0" : "M" + (p.x - r) + "," + p.y + arc + r * 2 + ",0 " + arc + -r * 2 + ",0 ";
            this._setPath(layer, d);
          },
          _setPath: function(layer, path) {
            layer._path.setAttribute("d", path);
          },
          // SVG does not have the concept of zIndex so we resort to changing the DOM order of elements
          _bringToFront: function(layer) {
            toFront(layer._path);
          },
          _bringToBack: function(layer) {
            toBack(layer._path);
          }
        });
        if (Browser.vml) {
          SVG.include(vmlMixin);
        }
        function svg(options) {
          return Browser.svg || Browser.vml ? new SVG(options) : null;
        }
        Map2.include({
          // @namespace Map; @method getRenderer(layer: Path): Renderer
          // Returns the instance of `Renderer` that should be used to render the given
          // `Path`. It will ensure that the `renderer` options of the map and paths
          // are respected, and that the renderers do exist on the map.
          getRenderer: function(layer) {
            var renderer = layer.options.renderer || this._getPaneRenderer(layer.options.pane) || this.options.renderer || this._renderer;
            if (!renderer) {
              renderer = this._renderer = this._createRenderer();
            }
            if (!this.hasLayer(renderer)) {
              this.addLayer(renderer);
            }
            return renderer;
          },
          _getPaneRenderer: function(name) {
            if (name === "overlayPane" || name === void 0) {
              return false;
            }
            var renderer = this._paneRenderers[name];
            if (renderer === void 0) {
              renderer = this._createRenderer({ pane: name });
              this._paneRenderers[name] = renderer;
            }
            return renderer;
          },
          _createRenderer: function(options) {
            return this.options.preferCanvas && canvas(options) || svg(options);
          }
        });
        var Rectangle = Polygon.extend({
          initialize: function(latLngBounds, options) {
            Polygon.prototype.initialize.call(this, this._boundsToLatLngs(latLngBounds), options);
          },
          // @method setBounds(latLngBounds: LatLngBounds): this
          // Redraws the rectangle with the passed bounds.
          setBounds: function(latLngBounds) {
            return this.setLatLngs(this._boundsToLatLngs(latLngBounds));
          },
          _boundsToLatLngs: function(latLngBounds) {
            latLngBounds = toLatLngBounds(latLngBounds);
            return [
              latLngBounds.getSouthWest(),
              latLngBounds.getNorthWest(),
              latLngBounds.getNorthEast(),
              latLngBounds.getSouthEast()
            ];
          }
        });
        function rectangle(latLngBounds, options) {
          return new Rectangle(latLngBounds, options);
        }
        SVG.create = create;
        SVG.pointsToPath = pointsToPath;
        GeoJSON.geometryToLayer = geometryToLayer;
        GeoJSON.coordsToLatLng = coordsToLatLng;
        GeoJSON.coordsToLatLngs = coordsToLatLngs;
        GeoJSON.latLngToCoords = latLngToCoords;
        GeoJSON.latLngsToCoords = latLngsToCoords;
        GeoJSON.getFeature = getFeature;
        GeoJSON.asFeature = asFeature;
        Map2.mergeOptions({
          // @option boxZoom: Boolean = true
          // Whether the map can be zoomed to a rectangular area specified by
          // dragging the mouse while pressing the shift key.
          boxZoom: true
        });
        var BoxZoom = Handler.extend({
          initialize: function(map) {
            this._map = map;
            this._container = map._container;
            this._pane = map._panes.overlayPane;
            this._resetStateTimeout = 0;
            map.on("unload", this._destroy, this);
          },
          addHooks: function() {
            on(this._container, "mousedown", this._onMouseDown, this);
          },
          removeHooks: function() {
            off(this._container, "mousedown", this._onMouseDown, this);
          },
          moved: function() {
            return this._moved;
          },
          _destroy: function() {
            remove(this._pane);
            delete this._pane;
          },
          _resetState: function() {
            this._resetStateTimeout = 0;
            this._moved = false;
          },
          _clearDeferredResetState: function() {
            if (this._resetStateTimeout !== 0) {
              clearTimeout(this._resetStateTimeout);
              this._resetStateTimeout = 0;
            }
          },
          _onMouseDown: function(e) {
            if (!e.shiftKey || e.which !== 1 && e.button !== 1) {
              return false;
            }
            this._clearDeferredResetState();
            this._resetState();
            disableTextSelection();
            disableImageDrag();
            this._startPoint = this._map.mouseEventToContainerPoint(e);
            on(document, {
              contextmenu: stop,
              mousemove: this._onMouseMove,
              mouseup: this._onMouseUp,
              keydown: this._onKeyDown
            }, this);
          },
          _onMouseMove: function(e) {
            if (!this._moved) {
              this._moved = true;
              this._box = create$1("div", "leaflet-zoom-box", this._container);
              addClass(this._container, "leaflet-crosshair");
              this._map.fire("boxzoomstart");
            }
            this._point = this._map.mouseEventToContainerPoint(e);
            var bounds = new Bounds(this._point, this._startPoint), size = bounds.getSize();
            setPosition(this._box, bounds.min);
            this._box.style.width = size.x + "px";
            this._box.style.height = size.y + "px";
          },
          _finish: function() {
            if (this._moved) {
              remove(this._box);
              removeClass(this._container, "leaflet-crosshair");
            }
            enableTextSelection();
            enableImageDrag();
            off(document, {
              contextmenu: stop,
              mousemove: this._onMouseMove,
              mouseup: this._onMouseUp,
              keydown: this._onKeyDown
            }, this);
          },
          _onMouseUp: function(e) {
            if (e.which !== 1 && e.button !== 1) {
              return;
            }
            this._finish();
            if (!this._moved) {
              return;
            }
            this._clearDeferredResetState();
            this._resetStateTimeout = setTimeout(bind(this._resetState, this), 0);
            var bounds = new LatLngBounds(
              this._map.containerPointToLatLng(this._startPoint),
              this._map.containerPointToLatLng(this._point)
            );
            this._map.fitBounds(bounds).fire("boxzoomend", { boxZoomBounds: bounds });
          },
          _onKeyDown: function(e) {
            if (e.keyCode === 27) {
              this._finish();
              this._clearDeferredResetState();
              this._resetState();
            }
          }
        });
        Map2.addInitHook("addHandler", "boxZoom", BoxZoom);
        Map2.mergeOptions({
          // @option doubleClickZoom: Boolean|String = true
          // Whether the map can be zoomed in by double clicking on it and
          // zoomed out by double clicking while holding shift. If passed
          // `'center'`, double-click zoom will zoom to the center of the
          //  view regardless of where the mouse was.
          doubleClickZoom: true
        });
        var DoubleClickZoom = Handler.extend({
          addHooks: function() {
            this._map.on("dblclick", this._onDoubleClick, this);
          },
          removeHooks: function() {
            this._map.off("dblclick", this._onDoubleClick, this);
          },
          _onDoubleClick: function(e) {
            var map = this._map, oldZoom = map.getZoom(), delta = map.options.zoomDelta, zoom2 = e.originalEvent.shiftKey ? oldZoom - delta : oldZoom + delta;
            if (map.options.doubleClickZoom === "center") {
              map.setZoom(zoom2);
            } else {
              map.setZoomAround(e.containerPoint, zoom2);
            }
          }
        });
        Map2.addInitHook("addHandler", "doubleClickZoom", DoubleClickZoom);
        Map2.mergeOptions({
          // @option dragging: Boolean = true
          // Whether the map is draggable with mouse/touch or not.
          dragging: true,
          // @section Panning Inertia Options
          // @option inertia: Boolean = *
          // If enabled, panning of the map will have an inertia effect where
          // the map builds momentum while dragging and continues moving in
          // the same direction for some time. Feels especially nice on touch
          // devices. Enabled by default.
          inertia: true,
          // @option inertiaDeceleration: Number = 3000
          // The rate with which the inertial movement slows down, in pixels/second².
          inertiaDeceleration: 3400,
          // px/s^2
          // @option inertiaMaxSpeed: Number = Infinity
          // Max speed of the inertial movement, in pixels/second.
          inertiaMaxSpeed: Infinity,
          // px/s
          // @option easeLinearity: Number = 0.2
          easeLinearity: 0.2,
          // TODO refactor, move to CRS
          // @option worldCopyJump: Boolean = false
          // With this option enabled, the map tracks when you pan to another "copy"
          // of the world and seamlessly jumps to the original one so that all overlays
          // like markers and vector layers are still visible.
          worldCopyJump: false,
          // @option maxBoundsViscosity: Number = 0.0
          // If `maxBounds` is set, this option will control how solid the bounds
          // are when dragging the map around. The default value of `0.0` allows the
          // user to drag outside the bounds at normal speed, higher values will
          // slow down map dragging outside bounds, and `1.0` makes the bounds fully
          // solid, preventing the user from dragging outside the bounds.
          maxBoundsViscosity: 0
        });
        var Drag = Handler.extend({
          addHooks: function() {
            if (!this._draggable) {
              var map = this._map;
              this._draggable = new Draggable(map._mapPane, map._container);
              this._draggable.on({
                dragstart: this._onDragStart,
                drag: this._onDrag,
                dragend: this._onDragEnd
              }, this);
              this._draggable.on("predrag", this._onPreDragLimit, this);
              if (map.options.worldCopyJump) {
                this._draggable.on("predrag", this._onPreDragWrap, this);
                map.on("zoomend", this._onZoomEnd, this);
                map.whenReady(this._onZoomEnd, this);
              }
            }
            addClass(this._map._container, "leaflet-grab leaflet-touch-drag");
            this._draggable.enable();
            this._positions = [];
            this._times = [];
          },
          removeHooks: function() {
            removeClass(this._map._container, "leaflet-grab");
            removeClass(this._map._container, "leaflet-touch-drag");
            this._draggable.disable();
          },
          moved: function() {
            return this._draggable && this._draggable._moved;
          },
          moving: function() {
            return this._draggable && this._draggable._moving;
          },
          _onDragStart: function() {
            var map = this._map;
            map._stop();
            if (this._map.options.maxBounds && this._map.options.maxBoundsViscosity) {
              var bounds = toLatLngBounds(this._map.options.maxBounds);
              this._offsetLimit = toBounds(
                this._map.latLngToContainerPoint(bounds.getNorthWest()).multiplyBy(-1),
                this._map.latLngToContainerPoint(bounds.getSouthEast()).multiplyBy(-1).add(this._map.getSize())
              );
              this._viscosity = Math.min(1, Math.max(0, this._map.options.maxBoundsViscosity));
            } else {
              this._offsetLimit = null;
            }
            map.fire("movestart").fire("dragstart");
            if (map.options.inertia) {
              this._positions = [];
              this._times = [];
            }
          },
          _onDrag: function(e) {
            if (this._map.options.inertia) {
              var time = this._lastTime = +/* @__PURE__ */ new Date(), pos = this._lastPos = this._draggable._absPos || this._draggable._newPos;
              this._positions.push(pos);
              this._times.push(time);
              this._prunePositions(time);
            }
            this._map.fire("move", e).fire("drag", e);
          },
          _prunePositions: function(time) {
            while (this._positions.length > 1 && time - this._times[0] > 50) {
              this._positions.shift();
              this._times.shift();
            }
          },
          _onZoomEnd: function() {
            var pxCenter = this._map.getSize().divideBy(2), pxWorldCenter = this._map.latLngToLayerPoint([0, 0]);
            this._initialWorldOffset = pxWorldCenter.subtract(pxCenter).x;
            this._worldWidth = this._map.getPixelWorldBounds().getSize().x;
          },
          _viscousLimit: function(value, threshold) {
            return value - (value - threshold) * this._viscosity;
          },
          _onPreDragLimit: function() {
            if (!this._viscosity || !this._offsetLimit) {
              return;
            }
            var offset = this._draggable._newPos.subtract(this._draggable._startPos);
            var limit = this._offsetLimit;
            if (offset.x < limit.min.x) {
              offset.x = this._viscousLimit(offset.x, limit.min.x);
            }
            if (offset.y < limit.min.y) {
              offset.y = this._viscousLimit(offset.y, limit.min.y);
            }
            if (offset.x > limit.max.x) {
              offset.x = this._viscousLimit(offset.x, limit.max.x);
            }
            if (offset.y > limit.max.y) {
              offset.y = this._viscousLimit(offset.y, limit.max.y);
            }
            this._draggable._newPos = this._draggable._startPos.add(offset);
          },
          _onPreDragWrap: function() {
            var worldWidth = this._worldWidth, halfWidth = Math.round(worldWidth / 2), dx = this._initialWorldOffset, x = this._draggable._newPos.x, newX1 = (x - halfWidth + dx) % worldWidth + halfWidth - dx, newX2 = (x + halfWidth + dx) % worldWidth - halfWidth - dx, newX = Math.abs(newX1 + dx) < Math.abs(newX2 + dx) ? newX1 : newX2;
            this._draggable._absPos = this._draggable._newPos.clone();
            this._draggable._newPos.x = newX;
          },
          _onDragEnd: function(e) {
            var map = this._map, options = map.options, noInertia = !options.inertia || e.noInertia || this._times.length < 2;
            map.fire("dragend", e);
            if (noInertia) {
              map.fire("moveend");
            } else {
              this._prunePositions(+/* @__PURE__ */ new Date());
              var direction = this._lastPos.subtract(this._positions[0]), duration = (this._lastTime - this._times[0]) / 1e3, ease = options.easeLinearity, speedVector = direction.multiplyBy(ease / duration), speed = speedVector.distanceTo([0, 0]), limitedSpeed = Math.min(options.inertiaMaxSpeed, speed), limitedSpeedVector = speedVector.multiplyBy(limitedSpeed / speed), decelerationDuration = limitedSpeed / (options.inertiaDeceleration * ease), offset = limitedSpeedVector.multiplyBy(-decelerationDuration / 2).round();
              if (!offset.x && !offset.y) {
                map.fire("moveend");
              } else {
                offset = map._limitOffset(offset, map.options.maxBounds);
                requestAnimFrame(function() {
                  map.panBy(offset, {
                    duration: decelerationDuration,
                    easeLinearity: ease,
                    noMoveStart: true,
                    animate: true
                  });
                });
              }
            }
          }
        });
        Map2.addInitHook("addHandler", "dragging", Drag);
        Map2.mergeOptions({
          // @option keyboard: Boolean = true
          // Makes the map focusable and allows users to navigate the map with keyboard
          // arrows and `+`/`-` keys.
          keyboard: true,
          // @option keyboardPanDelta: Number = 80
          // Amount of pixels to pan when pressing an arrow key.
          keyboardPanDelta: 80
        });
        var Keyboard = Handler.extend({
          keyCodes: {
            left: [37],
            right: [39],
            down: [40],
            up: [38],
            zoomIn: [187, 107, 61, 171],
            zoomOut: [189, 109, 54, 173]
          },
          initialize: function(map) {
            this._map = map;
            this._setPanDelta(map.options.keyboardPanDelta);
            this._setZoomDelta(map.options.zoomDelta);
          },
          addHooks: function() {
            var container = this._map._container;
            if (container.tabIndex <= 0) {
              container.tabIndex = "0";
            }
            on(container, {
              focus: this._onFocus,
              blur: this._onBlur,
              mousedown: this._onMouseDown
            }, this);
            this._map.on({
              focus: this._addHooks,
              blur: this._removeHooks
            }, this);
          },
          removeHooks: function() {
            this._removeHooks();
            off(this._map._container, {
              focus: this._onFocus,
              blur: this._onBlur,
              mousedown: this._onMouseDown
            }, this);
            this._map.off({
              focus: this._addHooks,
              blur: this._removeHooks
            }, this);
          },
          _onMouseDown: function() {
            if (this._focused) {
              return;
            }
            var body = document.body, docEl = document.documentElement, top = body.scrollTop || docEl.scrollTop, left = body.scrollLeft || docEl.scrollLeft;
            this._map._container.focus();
            window.scrollTo(left, top);
          },
          _onFocus: function() {
            this._focused = true;
            this._map.fire("focus");
          },
          _onBlur: function() {
            this._focused = false;
            this._map.fire("blur");
          },
          _setPanDelta: function(panDelta) {
            var keys = this._panKeys = {}, codes = this.keyCodes, i, len;
            for (i = 0, len = codes.left.length; i < len; i++) {
              keys[codes.left[i]] = [-1 * panDelta, 0];
            }
            for (i = 0, len = codes.right.length; i < len; i++) {
              keys[codes.right[i]] = [panDelta, 0];
            }
            for (i = 0, len = codes.down.length; i < len; i++) {
              keys[codes.down[i]] = [0, panDelta];
            }
            for (i = 0, len = codes.up.length; i < len; i++) {
              keys[codes.up[i]] = [0, -1 * panDelta];
            }
          },
          _setZoomDelta: function(zoomDelta) {
            var keys = this._zoomKeys = {}, codes = this.keyCodes, i, len;
            for (i = 0, len = codes.zoomIn.length; i < len; i++) {
              keys[codes.zoomIn[i]] = zoomDelta;
            }
            for (i = 0, len = codes.zoomOut.length; i < len; i++) {
              keys[codes.zoomOut[i]] = -zoomDelta;
            }
          },
          _addHooks: function() {
            on(document, "keydown", this._onKeyDown, this);
          },
          _removeHooks: function() {
            off(document, "keydown", this._onKeyDown, this);
          },
          _onKeyDown: function(e) {
            if (e.altKey || e.ctrlKey || e.metaKey) {
              return;
            }
            var key = e.keyCode, map = this._map, offset;
            if (key in this._panKeys) {
              if (!map._panAnim || !map._panAnim._inProgress) {
                offset = this._panKeys[key];
                if (e.shiftKey) {
                  offset = toPoint(offset).multiplyBy(3);
                }
                if (map.options.maxBounds) {
                  offset = map._limitOffset(toPoint(offset), map.options.maxBounds);
                }
                if (map.options.worldCopyJump) {
                  var newLatLng = map.wrapLatLng(map.unproject(map.project(map.getCenter()).add(offset)));
                  map.panTo(newLatLng);
                } else {
                  map.panBy(offset);
                }
              }
            } else if (key in this._zoomKeys) {
              map.setZoom(map.getZoom() + (e.shiftKey ? 3 : 1) * this._zoomKeys[key]);
            } else if (key === 27 && map._popup && map._popup.options.closeOnEscapeKey) {
              map.closePopup();
            } else {
              return;
            }
            stop(e);
          }
        });
        Map2.addInitHook("addHandler", "keyboard", Keyboard);
        Map2.mergeOptions({
          // @section Mouse wheel options
          // @option scrollWheelZoom: Boolean|String = true
          // Whether the map can be zoomed by using the mouse wheel. If passed `'center'`,
          // it will zoom to the center of the view regardless of where the mouse was.
          scrollWheelZoom: true,
          // @option wheelDebounceTime: Number = 40
          // Limits the rate at which a wheel can fire (in milliseconds). By default
          // user can't zoom via wheel more often than once per 40 ms.
          wheelDebounceTime: 40,
          // @option wheelPxPerZoomLevel: Number = 60
          // How many scroll pixels (as reported by [L.DomEvent.getWheelDelta](#domevent-getwheeldelta))
          // mean a change of one full zoom level. Smaller values will make wheel-zooming
          // faster (and vice versa).
          wheelPxPerZoomLevel: 60
        });
        var ScrollWheelZoom = Handler.extend({
          addHooks: function() {
            on(this._map._container, "wheel", this._onWheelScroll, this);
            this._delta = 0;
          },
          removeHooks: function() {
            off(this._map._container, "wheel", this._onWheelScroll, this);
          },
          _onWheelScroll: function(e) {
            var delta = getWheelDelta(e);
            var debounce = this._map.options.wheelDebounceTime;
            this._delta += delta;
            this._lastMousePos = this._map.mouseEventToContainerPoint(e);
            if (!this._startTime) {
              this._startTime = +/* @__PURE__ */ new Date();
            }
            var left = Math.max(debounce - (+/* @__PURE__ */ new Date() - this._startTime), 0);
            clearTimeout(this._timer);
            this._timer = setTimeout(bind(this._performZoom, this), left);
            stop(e);
          },
          _performZoom: function() {
            var map = this._map, zoom2 = map.getZoom(), snap = this._map.options.zoomSnap || 0;
            map._stop();
            var d2 = this._delta / (this._map.options.wheelPxPerZoomLevel * 4), d3 = 4 * Math.log(2 / (1 + Math.exp(-Math.abs(d2)))) / Math.LN2, d4 = snap ? Math.ceil(d3 / snap) * snap : d3, delta = map._limitZoom(zoom2 + (this._delta > 0 ? d4 : -d4)) - zoom2;
            this._delta = 0;
            this._startTime = null;
            if (!delta) {
              return;
            }
            if (map.options.scrollWheelZoom === "center") {
              map.setZoom(zoom2 + delta);
            } else {
              map.setZoomAround(this._lastMousePos, zoom2 + delta);
            }
          }
        });
        Map2.addInitHook("addHandler", "scrollWheelZoom", ScrollWheelZoom);
        var tapHoldDelay = 600;
        Map2.mergeOptions({
          // @section Touch interaction options
          // @option tapHold: Boolean
          // Enables simulation of `contextmenu` event, default is `true` for mobile Safari.
          tapHold: Browser.touchNative && Browser.safari && Browser.mobile,
          // @option tapTolerance: Number = 15
          // The max number of pixels a user can shift his finger during touch
          // for it to be considered a valid tap.
          tapTolerance: 15
        });
        var TapHold = Handler.extend({
          addHooks: function() {
            on(this._map._container, "touchstart", this._onDown, this);
          },
          removeHooks: function() {
            off(this._map._container, "touchstart", this._onDown, this);
          },
          _onDown: function(e) {
            clearTimeout(this._holdTimeout);
            if (e.touches.length !== 1) {
              return;
            }
            var first = e.touches[0];
            this._startPos = this._newPos = new Point(first.clientX, first.clientY);
            this._holdTimeout = setTimeout(bind(function() {
              this._cancel();
              if (!this._isTapValid()) {
                return;
              }
              on(document, "touchend", preventDefault);
              on(document, "touchend touchcancel", this._cancelClickPrevent);
              this._simulateEvent("contextmenu", first);
            }, this), tapHoldDelay);
            on(document, "touchend touchcancel contextmenu", this._cancel, this);
            on(document, "touchmove", this._onMove, this);
          },
          _cancelClickPrevent: function cancelClickPrevent() {
            off(document, "touchend", preventDefault);
            off(document, "touchend touchcancel", cancelClickPrevent);
          },
          _cancel: function() {
            clearTimeout(this._holdTimeout);
            off(document, "touchend touchcancel contextmenu", this._cancel, this);
            off(document, "touchmove", this._onMove, this);
          },
          _onMove: function(e) {
            var first = e.touches[0];
            this._newPos = new Point(first.clientX, first.clientY);
          },
          _isTapValid: function() {
            return this._newPos.distanceTo(this._startPos) <= this._map.options.tapTolerance;
          },
          _simulateEvent: function(type, e) {
            var simulatedEvent = new MouseEvent(type, {
              bubbles: true,
              cancelable: true,
              view: window,
              // detail: 1,
              screenX: e.screenX,
              screenY: e.screenY,
              clientX: e.clientX,
              clientY: e.clientY
              // button: 2,
              // buttons: 2
            });
            simulatedEvent._simulated = true;
            e.target.dispatchEvent(simulatedEvent);
          }
        });
        Map2.addInitHook("addHandler", "tapHold", TapHold);
        Map2.mergeOptions({
          // @section Touch interaction options
          // @option touchZoom: Boolean|String = *
          // Whether the map can be zoomed by touch-dragging with two fingers. If
          // passed `'center'`, it will zoom to the center of the view regardless of
          // where the touch events (fingers) were. Enabled for touch-capable web
          // browsers.
          touchZoom: Browser.touch,
          // @option bounceAtZoomLimits: Boolean = true
          // Set it to false if you don't want the map to zoom beyond min/max zoom
          // and then bounce back when pinch-zooming.
          bounceAtZoomLimits: true
        });
        var TouchZoom = Handler.extend({
          addHooks: function() {
            addClass(this._map._container, "leaflet-touch-zoom");
            on(this._map._container, "touchstart", this._onTouchStart, this);
          },
          removeHooks: function() {
            removeClass(this._map._container, "leaflet-touch-zoom");
            off(this._map._container, "touchstart", this._onTouchStart, this);
          },
          _onTouchStart: function(e) {
            var map = this._map;
            if (!e.touches || e.touches.length !== 2 || map._animatingZoom || this._zooming) {
              return;
            }
            var p1 = map.mouseEventToContainerPoint(e.touches[0]), p2 = map.mouseEventToContainerPoint(e.touches[1]);
            this._centerPoint = map.getSize()._divideBy(2);
            this._startLatLng = map.containerPointToLatLng(this._centerPoint);
            if (map.options.touchZoom !== "center") {
              this._pinchStartLatLng = map.containerPointToLatLng(p1.add(p2)._divideBy(2));
            }
            this._startDist = p1.distanceTo(p2);
            this._startZoom = map.getZoom();
            this._moved = false;
            this._zooming = true;
            map._stop();
            on(document, "touchmove", this._onTouchMove, this);
            on(document, "touchend touchcancel", this._onTouchEnd, this);
            preventDefault(e);
          },
          _onTouchMove: function(e) {
            if (!e.touches || e.touches.length !== 2 || !this._zooming) {
              return;
            }
            var map = this._map, p1 = map.mouseEventToContainerPoint(e.touches[0]), p2 = map.mouseEventToContainerPoint(e.touches[1]), scale2 = p1.distanceTo(p2) / this._startDist;
            this._zoom = map.getScaleZoom(scale2, this._startZoom);
            if (!map.options.bounceAtZoomLimits && (this._zoom < map.getMinZoom() && scale2 < 1 || this._zoom > map.getMaxZoom() && scale2 > 1)) {
              this._zoom = map._limitZoom(this._zoom);
            }
            if (map.options.touchZoom === "center") {
              this._center = this._startLatLng;
              if (scale2 === 1) {
                return;
              }
            } else {
              var delta = p1._add(p2)._divideBy(2)._subtract(this._centerPoint);
              if (scale2 === 1 && delta.x === 0 && delta.y === 0) {
                return;
              }
              this._center = map.unproject(map.project(this._pinchStartLatLng, this._zoom).subtract(delta), this._zoom);
            }
            if (!this._moved) {
              map._moveStart(true, false);
              this._moved = true;
            }
            cancelAnimFrame(this._animRequest);
            var moveFn = bind(map._move, map, this._center, this._zoom, { pinch: true, round: false }, void 0);
            this._animRequest = requestAnimFrame(moveFn, this, true);
            preventDefault(e);
          },
          _onTouchEnd: function() {
            if (!this._moved || !this._zooming) {
              this._zooming = false;
              return;
            }
            this._zooming = false;
            cancelAnimFrame(this._animRequest);
            off(document, "touchmove", this._onTouchMove, this);
            off(document, "touchend touchcancel", this._onTouchEnd, this);
            if (this._map.options.zoomAnimation) {
              this._map._animateZoom(this._center, this._map._limitZoom(this._zoom), true, this._map.options.zoomSnap);
            } else {
              this._map._resetView(this._center, this._map._limitZoom(this._zoom));
            }
          }
        });
        Map2.addInitHook("addHandler", "touchZoom", TouchZoom);
        Map2.BoxZoom = BoxZoom;
        Map2.DoubleClickZoom = DoubleClickZoom;
        Map2.Drag = Drag;
        Map2.Keyboard = Keyboard;
        Map2.ScrollWheelZoom = ScrollWheelZoom;
        Map2.TapHold = TapHold;
        Map2.TouchZoom = TouchZoom;
        exports2.Bounds = Bounds;
        exports2.Browser = Browser;
        exports2.CRS = CRS;
        exports2.Canvas = Canvas;
        exports2.Circle = Circle;
        exports2.CircleMarker = CircleMarker;
        exports2.Class = Class;
        exports2.Control = Control;
        exports2.DivIcon = DivIcon;
        exports2.DivOverlay = DivOverlay;
        exports2.DomEvent = DomEvent;
        exports2.DomUtil = DomUtil;
        exports2.Draggable = Draggable;
        exports2.Evented = Evented;
        exports2.FeatureGroup = FeatureGroup;
        exports2.GeoJSON = GeoJSON;
        exports2.GridLayer = GridLayer;
        exports2.Handler = Handler;
        exports2.Icon = Icon;
        exports2.ImageOverlay = ImageOverlay;
        exports2.LatLng = LatLng;
        exports2.LatLngBounds = LatLngBounds;
        exports2.Layer = Layer;
        exports2.LayerGroup = LayerGroup;
        exports2.LineUtil = LineUtil;
        exports2.Map = Map2;
        exports2.Marker = Marker;
        exports2.Mixin = Mixin;
        exports2.Path = Path;
        exports2.Point = Point;
        exports2.PolyUtil = PolyUtil;
        exports2.Polygon = Polygon;
        exports2.Polyline = Polyline;
        exports2.Popup = Popup;
        exports2.PosAnimation = PosAnimation;
        exports2.Projection = index;
        exports2.Rectangle = Rectangle;
        exports2.Renderer = Renderer;
        exports2.SVG = SVG;
        exports2.SVGOverlay = SVGOverlay;
        exports2.TileLayer = TileLayer;
        exports2.Tooltip = Tooltip;
        exports2.Transformation = Transformation;
        exports2.Util = Util;
        exports2.VideoOverlay = VideoOverlay;
        exports2.bind = bind;
        exports2.bounds = toBounds;
        exports2.canvas = canvas;
        exports2.circle = circle;
        exports2.circleMarker = circleMarker;
        exports2.control = control;
        exports2.divIcon = divIcon;
        exports2.extend = extend;
        exports2.featureGroup = featureGroup;
        exports2.geoJSON = geoJSON;
        exports2.geoJson = geoJson;
        exports2.gridLayer = gridLayer;
        exports2.icon = icon;
        exports2.imageOverlay = imageOverlay;
        exports2.latLng = toLatLng;
        exports2.latLngBounds = toLatLngBounds;
        exports2.layerGroup = layerGroup;
        exports2.map = createMap;
        exports2.marker = marker;
        exports2.point = toPoint;
        exports2.polygon = polygon;
        exports2.polyline = polyline;
        exports2.popup = popup;
        exports2.rectangle = rectangle;
        exports2.setOptions = setOptions;
        exports2.stamp = stamp;
        exports2.svg = svg;
        exports2.svgOverlay = svgOverlay;
        exports2.tileLayer = tileLayer;
        exports2.tooltip = tooltip;
        exports2.transformation = toTransformation;
        exports2.version = version;
        exports2.videoOverlay = videoOverlay;
        var oldL = window.L;
        exports2.noConflict = function() {
          window.L = oldL;
          return this;
        };
        window.L = exports2;
      }));
    }
  });

  // node_modules/@capacitor/core/dist/index.js
  var ExceptionCode, CapacitorException, getPlatformId, createCapacitor, initCapacitorGlobal, Capacitor, registerPlugin, WebPlugin, encode, decode, CapacitorCookiesPluginWeb, CapacitorCookies, readBlobAsBase64, normalizeHttpHeaders, buildUrlParams, buildRequestInit, CapacitorHttpPluginWeb, CapacitorHttp, SystemBarsStyle, SystemBarType, SystemBarsPluginWeb, SystemBars;
  var init_dist = __esm({
    "node_modules/@capacitor/core/dist/index.js"() {
      (function(ExceptionCode2) {
        ExceptionCode2["Unimplemented"] = "UNIMPLEMENTED";
        ExceptionCode2["Unavailable"] = "UNAVAILABLE";
      })(ExceptionCode || (ExceptionCode = {}));
      CapacitorException = class extends Error {
        constructor(message, code, data) {
          super(message);
          this.message = message;
          this.code = code;
          this.data = data;
        }
      };
      getPlatformId = (win) => {
        var _a, _b;
        if (win === null || win === void 0 ? void 0 : win.androidBridge) {
          return "android";
        } else if ((_b = (_a = win === null || win === void 0 ? void 0 : win.webkit) === null || _a === void 0 ? void 0 : _a.messageHandlers) === null || _b === void 0 ? void 0 : _b.bridge) {
          return "ios";
        } else {
          return "web";
        }
      };
      createCapacitor = (win) => {
        const capCustomPlatform = win.CapacitorCustomPlatform || null;
        const cap = win.Capacitor || {};
        const Plugins = cap.Plugins = cap.Plugins || {};
        const getPlatform = () => {
          return capCustomPlatform !== null ? capCustomPlatform.name : getPlatformId(win);
        };
        const isNativePlatform = () => getPlatform() !== "web";
        const isPluginAvailable = (pluginName) => {
          const plugin = registeredPlugins.get(pluginName);
          if (plugin === null || plugin === void 0 ? void 0 : plugin.platforms.has(getPlatform())) {
            return true;
          }
          if (getPluginHeader(pluginName)) {
            return true;
          }
          return false;
        };
        const getPluginHeader = (pluginName) => {
          var _a;
          return (_a = cap.PluginHeaders) === null || _a === void 0 ? void 0 : _a.find((h) => h.name === pluginName);
        };
        const handleError = (err) => win.console.error(err);
        const registeredPlugins = /* @__PURE__ */ new Map();
        const registerPlugin2 = (pluginName, jsImplementations = {}) => {
          const registeredPlugin = registeredPlugins.get(pluginName);
          if (registeredPlugin) {
            console.warn(`Capacitor plugin "${pluginName}" already registered. Cannot register plugins twice.`);
            return registeredPlugin.proxy;
          }
          const platform = getPlatform();
          const pluginHeader = getPluginHeader(pluginName);
          let jsImplementation;
          const loadPluginImplementation = async () => {
            if (!jsImplementation && platform in jsImplementations) {
              jsImplementation = typeof jsImplementations[platform] === "function" ? jsImplementation = await jsImplementations[platform]() : jsImplementation = jsImplementations[platform];
            } else if (capCustomPlatform !== null && !jsImplementation && "web" in jsImplementations) {
              jsImplementation = typeof jsImplementations["web"] === "function" ? jsImplementation = await jsImplementations["web"]() : jsImplementation = jsImplementations["web"];
            }
            return jsImplementation;
          };
          const createPluginMethod = (impl, prop) => {
            var _a, _b;
            if (pluginHeader) {
              const methodHeader = pluginHeader === null || pluginHeader === void 0 ? void 0 : pluginHeader.methods.find((m) => prop === m.name);
              if (methodHeader) {
                if (methodHeader.rtype === "promise") {
                  return (options) => cap.nativePromise(pluginName, prop.toString(), options);
                } else {
                  return (options, callback) => cap.nativeCallback(pluginName, prop.toString(), options, callback);
                }
              } else if (impl) {
                return (_a = impl[prop]) === null || _a === void 0 ? void 0 : _a.bind(impl);
              }
            } else if (impl) {
              return (_b = impl[prop]) === null || _b === void 0 ? void 0 : _b.bind(impl);
            } else {
              throw new CapacitorException(`"${pluginName}" plugin is not implemented on ${platform}`, ExceptionCode.Unimplemented);
            }
          };
          const createPluginMethodWrapper = (prop) => {
            let remove;
            const wrapper = (...args) => {
              const p = loadPluginImplementation().then((impl) => {
                const fn = createPluginMethod(impl, prop);
                if (fn) {
                  const p2 = fn(...args);
                  remove = p2 === null || p2 === void 0 ? void 0 : p2.remove;
                  return p2;
                } else {
                  throw new CapacitorException(`"${pluginName}.${prop}()" is not implemented on ${platform}`, ExceptionCode.Unimplemented);
                }
              });
              if (prop === "addListener") {
                p.remove = async () => remove();
              }
              return p;
            };
            wrapper.toString = () => `${prop.toString()}() { [capacitor code] }`;
            Object.defineProperty(wrapper, "name", {
              value: prop,
              writable: false,
              configurable: false
            });
            return wrapper;
          };
          const addListener = createPluginMethodWrapper("addListener");
          const removeListener = createPluginMethodWrapper("removeListener");
          const addListenerNative = (eventName, callback) => {
            const call = addListener({ eventName }, callback).then((callbackId) => callbackId);
            const remove = async () => {
              const callbackId = await call;
              await removeListener({
                eventName,
                callbackId
              });
            };
            const p = new Promise((resolve) => call.then(() => resolve({ remove })));
            p.remove = async () => {
              console.warn(`Using addListener() without 'await' is deprecated.`);
              await remove();
            };
            return p;
          };
          const proxy = new Proxy({}, {
            get(_, prop) {
              switch (prop) {
                // https://github.com/facebook/react/issues/20030
                case "$$typeof":
                  return void 0;
                case "toJSON":
                  return () => ({});
                case "addListener":
                  return pluginHeader ? addListenerNative : addListener;
                case "removeListener":
                  return removeListener;
                default:
                  return createPluginMethodWrapper(prop);
              }
            }
          });
          Plugins[pluginName] = proxy;
          registeredPlugins.set(pluginName, {
            name: pluginName,
            proxy,
            platforms: /* @__PURE__ */ new Set([...Object.keys(jsImplementations), ...pluginHeader ? [platform] : []])
          });
          return proxy;
        };
        if (!cap.convertFileSrc) {
          cap.convertFileSrc = (filePath) => filePath;
        }
        cap.getPlatform = getPlatform;
        cap.handleError = handleError;
        cap.isNativePlatform = isNativePlatform;
        cap.isPluginAvailable = isPluginAvailable;
        cap.registerPlugin = registerPlugin2;
        cap.Exception = CapacitorException;
        cap.DEBUG = !!cap.DEBUG;
        cap.isLoggingEnabled = !!cap.isLoggingEnabled;
        return cap;
      };
      initCapacitorGlobal = (win) => win.Capacitor = createCapacitor(win);
      Capacitor = /* @__PURE__ */ initCapacitorGlobal(typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : {});
      registerPlugin = Capacitor.registerPlugin;
      WebPlugin = class {
        constructor() {
          this.listeners = {};
          this.retainedEventArguments = {};
          this.windowListeners = {};
        }
        addListener(eventName, listenerFunc) {
          let firstListener = false;
          const listeners = this.listeners[eventName];
          if (!listeners) {
            this.listeners[eventName] = [];
            firstListener = true;
          }
          this.listeners[eventName].push(listenerFunc);
          const windowListener = this.windowListeners[eventName];
          if (windowListener && !windowListener.registered) {
            this.addWindowListener(windowListener);
          }
          if (firstListener) {
            this.sendRetainedArgumentsForEvent(eventName);
          }
          const remove = async () => this.removeListener(eventName, listenerFunc);
          const p = Promise.resolve({ remove });
          return p;
        }
        async removeAllListeners() {
          this.listeners = {};
          for (const listener in this.windowListeners) {
            this.removeWindowListener(this.windowListeners[listener]);
          }
          this.windowListeners = {};
        }
        notifyListeners(eventName, data, retainUntilConsumed) {
          const listeners = this.listeners[eventName];
          if (!listeners) {
            if (retainUntilConsumed) {
              let args = this.retainedEventArguments[eventName];
              if (!args) {
                args = [];
              }
              args.push(data);
              this.retainedEventArguments[eventName] = args;
            }
            return;
          }
          listeners.forEach((listener) => listener(data));
        }
        hasListeners(eventName) {
          var _a;
          return !!((_a = this.listeners[eventName]) === null || _a === void 0 ? void 0 : _a.length);
        }
        registerWindowListener(windowEventName, pluginEventName) {
          this.windowListeners[pluginEventName] = {
            registered: false,
            windowEventName,
            pluginEventName,
            handler: (event) => {
              this.notifyListeners(pluginEventName, event);
            }
          };
        }
        unimplemented(msg = "not implemented") {
          return new Capacitor.Exception(msg, ExceptionCode.Unimplemented);
        }
        unavailable(msg = "not available") {
          return new Capacitor.Exception(msg, ExceptionCode.Unavailable);
        }
        async removeListener(eventName, listenerFunc) {
          const listeners = this.listeners[eventName];
          if (!listeners) {
            return;
          }
          const index = listeners.indexOf(listenerFunc);
          if (index !== -1) {
            this.listeners[eventName].splice(index, 1);
          }
          if (!this.listeners[eventName].length) {
            this.removeWindowListener(this.windowListeners[eventName]);
          }
        }
        addWindowListener(handle) {
          window.addEventListener(handle.windowEventName, handle.handler);
          handle.registered = true;
        }
        removeWindowListener(handle) {
          if (!handle) {
            return;
          }
          window.removeEventListener(handle.windowEventName, handle.handler);
          handle.registered = false;
        }
        sendRetainedArgumentsForEvent(eventName) {
          const args = this.retainedEventArguments[eventName];
          if (!args) {
            return;
          }
          delete this.retainedEventArguments[eventName];
          args.forEach((arg) => {
            this.notifyListeners(eventName, arg);
          });
        }
      };
      encode = (str) => encodeURIComponent(str).replace(/%(2[346B]|5E|60|7C)/g, decodeURIComponent).replace(/[()]/g, escape);
      decode = (str) => str.replace(/(%[\dA-F]{2})+/gi, decodeURIComponent);
      CapacitorCookiesPluginWeb = class extends WebPlugin {
        async getCookies() {
          const cookies = document.cookie;
          const cookieMap = {};
          cookies.split(";").forEach((cookie) => {
            if (cookie.length <= 0)
              return;
            let [key, value] = cookie.replace(/=/, "CAP_COOKIE").split("CAP_COOKIE");
            key = decode(key).trim();
            value = decode(value).trim();
            cookieMap[key] = value;
          });
          return cookieMap;
        }
        async setCookie(options) {
          try {
            const encodedKey = encode(options.key);
            const encodedValue = encode(options.value);
            const expires = options.expires ? `; expires=${options.expires.replace("expires=", "")}` : "";
            const path = (options.path || "/").replace("path=", "");
            const domain = options.url != null && options.url.length > 0 ? `domain=${options.url}` : "";
            document.cookie = `${encodedKey}=${encodedValue || ""}${expires}; path=${path}; ${domain};`;
          } catch (error) {
            return Promise.reject(error);
          }
        }
        async deleteCookie(options) {
          try {
            document.cookie = `${options.key}=; Max-Age=0`;
          } catch (error) {
            return Promise.reject(error);
          }
        }
        async clearCookies() {
          try {
            const cookies = document.cookie.split(";") || [];
            for (const cookie of cookies) {
              document.cookie = cookie.replace(/^ +/, "").replace(/=.*/, `=;expires=${(/* @__PURE__ */ new Date()).toUTCString()};path=/`);
            }
          } catch (error) {
            return Promise.reject(error);
          }
        }
        async clearAllCookies() {
          try {
            await this.clearCookies();
          } catch (error) {
            return Promise.reject(error);
          }
        }
      };
      CapacitorCookies = registerPlugin("CapacitorCookies", {
        web: () => new CapacitorCookiesPluginWeb()
      });
      readBlobAsBase64 = async (blob) => new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
          const base64String = reader.result;
          resolve(base64String.indexOf(",") >= 0 ? base64String.split(",")[1] : base64String);
        };
        reader.onerror = (error) => reject(error);
        reader.readAsDataURL(blob);
      });
      normalizeHttpHeaders = (headers = {}) => {
        const originalKeys = Object.keys(headers);
        const loweredKeys = Object.keys(headers).map((k) => k.toLocaleLowerCase());
        const normalized = loweredKeys.reduce((acc, key, index) => {
          acc[key] = headers[originalKeys[index]];
          return acc;
        }, {});
        return normalized;
      };
      buildUrlParams = (params, shouldEncode = true) => {
        if (!params)
          return null;
        const output = Object.entries(params).reduce((accumulator, entry) => {
          const [key, value] = entry;
          let encodedValue;
          let item;
          if (Array.isArray(value)) {
            item = "";
            value.forEach((str) => {
              encodedValue = shouldEncode ? encodeURIComponent(str) : str;
              item += `${key}=${encodedValue}&`;
            });
            item.slice(0, -1);
          } else {
            encodedValue = shouldEncode ? encodeURIComponent(value) : value;
            item = `${key}=${encodedValue}`;
          }
          return `${accumulator}&${item}`;
        }, "");
        return output.substr(1);
      };
      buildRequestInit = (options, extra = {}) => {
        const output = Object.assign({ method: options.method || "GET", headers: options.headers }, extra);
        const headers = normalizeHttpHeaders(options.headers);
        const type = headers["content-type"] || "";
        if (typeof options.data === "string") {
          output.body = options.data;
        } else if (type.includes("application/x-www-form-urlencoded")) {
          const params = new URLSearchParams();
          for (const [key, value] of Object.entries(options.data || {})) {
            params.set(key, value);
          }
          output.body = params.toString();
        } else if (type.includes("multipart/form-data") || options.data instanceof FormData) {
          const form = new FormData();
          if (options.data instanceof FormData) {
            options.data.forEach((value, key) => {
              form.append(key, value);
            });
          } else {
            for (const key of Object.keys(options.data)) {
              form.append(key, options.data[key]);
            }
          }
          output.body = form;
          const headers2 = new Headers(output.headers);
          headers2.delete("content-type");
          output.headers = headers2;
        } else if (type.includes("application/json") || typeof options.data === "object") {
          output.body = JSON.stringify(options.data);
        }
        return output;
      };
      CapacitorHttpPluginWeb = class extends WebPlugin {
        /**
         * Perform an Http request given a set of options
         * @param options Options to build the HTTP request
         */
        async request(options) {
          const requestInit = buildRequestInit(options, options.webFetchExtra);
          const urlParams = buildUrlParams(options.params, options.shouldEncodeUrlParams);
          const url = urlParams ? `${options.url}?${urlParams}` : options.url;
          const response = await fetch(url, requestInit);
          const contentType = response.headers.get("content-type") || "";
          let { responseType = "text" } = response.ok ? options : {};
          if (contentType.includes("application/json")) {
            responseType = "json";
          }
          let data;
          let blob;
          switch (responseType) {
            case "arraybuffer":
            case "blob":
              blob = await response.blob();
              data = await readBlobAsBase64(blob);
              break;
            case "json":
              data = await response.json();
              break;
            case "document":
            case "text":
            default:
              data = await response.text();
          }
          const headers = {};
          response.headers.forEach((value, key) => {
            headers[key] = value;
          });
          return {
            data,
            headers,
            status: response.status,
            url: response.url
          };
        }
        /**
         * Perform an Http GET request given a set of options
         * @param options Options to build the HTTP request
         */
        async get(options) {
          return this.request(Object.assign(Object.assign({}, options), { method: "GET" }));
        }
        /**
         * Perform an Http POST request given a set of options
         * @param options Options to build the HTTP request
         */
        async post(options) {
          return this.request(Object.assign(Object.assign({}, options), { method: "POST" }));
        }
        /**
         * Perform an Http PUT request given a set of options
         * @param options Options to build the HTTP request
         */
        async put(options) {
          return this.request(Object.assign(Object.assign({}, options), { method: "PUT" }));
        }
        /**
         * Perform an Http PATCH request given a set of options
         * @param options Options to build the HTTP request
         */
        async patch(options) {
          return this.request(Object.assign(Object.assign({}, options), { method: "PATCH" }));
        }
        /**
         * Perform an Http DELETE request given a set of options
         * @param options Options to build the HTTP request
         */
        async delete(options) {
          return this.request(Object.assign(Object.assign({}, options), { method: "DELETE" }));
        }
      };
      CapacitorHttp = registerPlugin("CapacitorHttp", {
        web: () => new CapacitorHttpPluginWeb()
      });
      (function(SystemBarsStyle2) {
        SystemBarsStyle2["Dark"] = "DARK";
        SystemBarsStyle2["Light"] = "LIGHT";
        SystemBarsStyle2["Default"] = "DEFAULT";
      })(SystemBarsStyle || (SystemBarsStyle = {}));
      (function(SystemBarType2) {
        SystemBarType2["StatusBar"] = "StatusBar";
        SystemBarType2["NavigationBar"] = "NavigationBar";
      })(SystemBarType || (SystemBarType = {}));
      SystemBarsPluginWeb = class extends WebPlugin {
        async setStyle() {
          this.unavailable("not available for web");
        }
        async getStyle() {
          throw this.unavailable("not available for web");
        }
        async setAnimation() {
          this.unavailable("not available for web");
        }
        async show() {
          this.unavailable("not available for web");
        }
        async hide() {
          this.unavailable("not available for web");
        }
      };
      SystemBars = registerPlugin("SystemBars", {
        web: () => new SystemBarsPluginWeb()
      });
    }
  });

  // node_modules/@capacitor/geolocation/dist/esm/web.js
  var web_exports = {};
  __export(web_exports, {
    Geolocation: () => Geolocation,
    GeolocationWeb: () => GeolocationWeb
  });
  var GeolocationWeb, Geolocation;
  var init_web = __esm({
    "node_modules/@capacitor/geolocation/dist/esm/web.js"() {
      init_dist();
      GeolocationWeb = class extends WebPlugin {
        constructor() {
          super();
          this.latestOrientation = null;
          if (typeof window !== "undefined") {
            const win = window;
            if ("ondeviceorientationabsolute" in win) {
              win.addEventListener("deviceorientationabsolute", (event) => this.updateOrientation(event, true), true);
            } else if ("ondeviceorientation" in win) {
              win.addEventListener("deviceorientation", (event) => this.updateOrientation(event, false), true);
            }
          }
        }
        updateOrientation(event, isAbsolute) {
          let trueHeading = null;
          let magneticHeading = null;
          let headingAccuracy = null;
          if (isAbsolute && event.alpha !== null) {
            trueHeading = (360 - event.alpha) % 360;
          } else if (event.webkitCompassHeading !== void 0 && event.webkitCompassHeading !== null) {
            magneticHeading = event.webkitCompassHeading;
            headingAccuracy = event.webkitCompassAccuracy;
          } else if (event.alpha !== null && event.absolute === true) {
            trueHeading = (360 - event.alpha) % 360;
          } else if (event.alpha !== null) {
            magneticHeading = (360 - event.alpha) % 360;
          }
          if (trueHeading !== null || magneticHeading !== null) {
            this.latestOrientation = {
              trueHeading,
              magneticHeading,
              headingAccuracy
            };
          }
        }
        augmentPosition(pos, isWatch = false) {
          var _a, _b, _c, _d, _e, _f, _g;
          const coords = pos.coords;
          const orientation2 = isWatch ? this.latestOrientation : null;
          const heading = (_c = (_b = (_a = orientation2 === null || orientation2 === void 0 ? void 0 : orientation2.trueHeading) !== null && _a !== void 0 ? _a : orientation2 === null || orientation2 === void 0 ? void 0 : orientation2.magneticHeading) !== null && _b !== void 0 ? _b : isWatch ? coords.heading : null) !== null && _c !== void 0 ? _c : null;
          return {
            timestamp: pos.timestamp,
            coords: {
              latitude: coords.latitude,
              longitude: coords.longitude,
              accuracy: coords.accuracy,
              altitude: coords.altitude,
              altitudeAccuracy: coords.altitudeAccuracy,
              speed: coords.speed,
              heading,
              magneticHeading: (_d = orientation2 === null || orientation2 === void 0 ? void 0 : orientation2.magneticHeading) !== null && _d !== void 0 ? _d : null,
              trueHeading: (_e = orientation2 === null || orientation2 === void 0 ? void 0 : orientation2.trueHeading) !== null && _e !== void 0 ? _e : null,
              headingAccuracy: (_f = orientation2 === null || orientation2 === void 0 ? void 0 : orientation2.headingAccuracy) !== null && _f !== void 0 ? _f : null,
              course: (_g = isWatch ? coords.heading : null) !== null && _g !== void 0 ? _g : null
            }
          };
        }
        async getCurrentPosition(options) {
          return new Promise((resolve, reject) => {
            navigator.geolocation.getCurrentPosition((pos) => {
              resolve(this.augmentPosition(pos, false));
            }, (err) => {
              reject(err);
            }, Object.assign({ enableHighAccuracy: false, timeout: 1e4, maximumAge: 0 }, options));
          });
        }
        async watchPosition(options, callback) {
          const id = navigator.geolocation.watchPosition((pos) => {
            callback(this.augmentPosition(pos, true));
          }, (err) => {
            callback(null, err);
          }, Object.assign({ enableHighAccuracy: false, timeout: 1e4, maximumAge: 0, minimumUpdateInterval: 5e3 }, options));
          return `${id}`;
        }
        async clearWatch(options) {
          navigator.geolocation.clearWatch(parseInt(options.id, 10));
        }
        async checkPermissions() {
          if (typeof navigator === "undefined" || !navigator.permissions) {
            throw this.unavailable("Permissions API not available in this browser");
          }
          const permission = await navigator.permissions.query({
            name: "geolocation"
          });
          return { location: permission.state, coarseLocation: permission.state };
        }
        async requestPermissions() {
          throw this.unimplemented("Not implemented on web.");
        }
        async getLocationButtonState() {
          return { state: "unavailable" };
        }
      };
      Geolocation = new GeolocationWeb();
    }
  });

  // node_modules/@capacitor-community/admob/dist/esm/consent/consent-status.enum.js
  var AdmobConsentStatus;
  var init_consent_status_enum = __esm({
    "node_modules/@capacitor-community/admob/dist/esm/consent/consent-status.enum.js"() {
      (function(AdmobConsentStatus2) {
        AdmobConsentStatus2["NOT_REQUIRED"] = "NOT_REQUIRED";
        AdmobConsentStatus2["OBTAINED"] = "OBTAINED";
        AdmobConsentStatus2["REQUIRED"] = "REQUIRED";
        AdmobConsentStatus2["UNKNOWN"] = "UNKNOWN";
      })(AdmobConsentStatus || (AdmobConsentStatus = {}));
    }
  });

  // node_modules/@capacitor-community/admob/dist/esm/consent/privacy-options-requirement-status.enum.js
  var PrivacyOptionsRequirementStatus;
  var init_privacy_options_requirement_status_enum = __esm({
    "node_modules/@capacitor-community/admob/dist/esm/consent/privacy-options-requirement-status.enum.js"() {
      (function(PrivacyOptionsRequirementStatus2) {
        PrivacyOptionsRequirementStatus2["NOT_REQUIRED"] = "NOT_REQUIRED";
        PrivacyOptionsRequirementStatus2["REQUIRED"] = "REQUIRED";
        PrivacyOptionsRequirementStatus2["UNKNOWN"] = "UNKNOWN";
      })(PrivacyOptionsRequirementStatus || (PrivacyOptionsRequirementStatus = {}));
    }
  });

  // node_modules/@capacitor-community/admob/dist/esm/web.js
  var web_exports2 = {};
  __export(web_exports2, {
    AdMobWeb: () => AdMobWeb
  });
  var AdMobWeb;
  var init_web2 = __esm({
    "node_modules/@capacitor-community/admob/dist/esm/web.js"() {
      init_dist();
      init_consent_status_enum();
      init_privacy_options_requirement_status_enum();
      AdMobWeb = class extends WebPlugin {
        async initialize() {
          console.log("initialize");
        }
        async requestTrackingAuthorization() {
          console.log("requestTrackingAuthorization");
        }
        async trackingAuthorizationStatus() {
          return {
            status: "authorized"
          };
        }
        async requestConsentInfo(options) {
          console.log("requestConsentInfo", options);
          return {
            status: AdmobConsentStatus.REQUIRED,
            isConsentFormAvailable: true,
            canRequestAds: true,
            privacyOptionsRequirementStatus: PrivacyOptionsRequirementStatus.REQUIRED
          };
        }
        async showPrivacyOptionsForm() {
          console.log("showPrivacyOptionsForm");
        }
        async showConsentForm() {
          console.log("showConsentForm");
          return {
            status: AdmobConsentStatus.REQUIRED,
            canRequestAds: true,
            privacyOptionsRequirementStatus: PrivacyOptionsRequirementStatus.REQUIRED
          };
        }
        async resetConsentInfo() {
          console.log("resetConsentInfo");
        }
        async setApplicationMuted(options) {
          console.log("setApplicationMuted", options);
        }
        async setApplicationVolume(options) {
          console.log("setApplicationVolume", options);
        }
        async getAdaptiveBannerSize() {
          throw this.unavailable("Adaptive banner sizes are only available on iOS and Android");
        }
        async getBannerSize() {
          return { width: 0, height: 0 };
        }
        async prepareBanner(options) {
          console.log("prepareBanner", options);
        }
        async showBanner(options) {
          console.log("showBanner", options);
        }
        async hideBanner() {
          console.log("hideBanner");
        }
        async resumeBanner() {
          console.log("resumeBanner");
        }
        async removeBanner() {
          console.log("removeBanner");
        }
        async startNativeAdFeed() {
          throw new Error("Native ads are only available on iOS and Android");
        }
        async destroyNativeAdFeed(options) {
          console.log("destroyNativeAdFeed", options);
        }
        async loadNativeAd() {
          throw new Error("Native ads are only available on iOS and Android");
        }
        async updateNativeAdPlacements(options) {
          console.log("updateNativeAdPlacements", options);
        }
        async removeNativeAd(options) {
          console.log("removeNativeAd", options);
        }
        async prepareInterstitial(options) {
          console.log("prepareInterstitial", options);
          return {
            adUnitId: options.adId
          };
        }
        async showInterstitial(options) {
          console.log("showInterstitial", options);
        }
        async prepareRewardVideoAd(options) {
          console.log("prepareRewardVideoAd", options);
          return {
            adUnitId: options.adId
          };
        }
        async showRewardVideoAd(options) {
          console.log("showRewardVideoAd", options);
          return {
            type: "",
            amount: 0
          };
        }
        async prepareRewardInterstitialAd(options) {
          console.log("prepareRewardInterstitialAd", options);
          return {
            adUnitId: options.adId
          };
        }
        async showRewardInterstitialAd(options) {
          console.log("showRewardInterstitialAd", options);
          return {
            type: "",
            amount: 0
          };
        }
        async loadAppOpen(options) {
          console.log("loadAppOpen", options);
          return {
            adUnitId: options.adId
          };
        }
        async showAppOpen(options) {
          console.log("showAppOpen", options);
        }
        async isAppOpenLoaded() {
          return { value: false };
        }
        addListener(eventName, listenerFunc) {
          void listenerFunc;
          console.log("addListener", eventName);
          return Promise.resolve({ remove: () => Promise.resolve() });
        }
      };
    }
  });

  // src/app.js
  var import_leaflet = __toESM(require_leaflet_src());

  // node_modules/@capacitor/geolocation/dist/esm/index.js
  init_dist();

  // node_modules/@capacitor/synapse/dist/synapse.mjs
  function s(t) {
    t.CapacitorUtils.Synapse = new Proxy(
      {},
      {
        get(e, n) {
          return new Proxy({}, {
            get(w, o) {
              return (c, p, r) => {
                const i = t.Capacitor.Plugins[n];
                if (i === void 0) {
                  r(new Error(`Capacitor plugin ${n} not found`));
                  return;
                }
                if (typeof i[o] != "function") {
                  r(new Error(`Method ${o} not found in Capacitor plugin ${n}`));
                  return;
                }
                (async () => {
                  try {
                    const a = await i[o](c);
                    p(a);
                  } catch (a) {
                    r(a);
                  }
                })();
              };
            }
          });
        }
      }
    );
  }
  function u(t) {
    t.CapacitorUtils.Synapse = new Proxy(
      {},
      {
        get(e, n) {
          return t.cordova.plugins[n];
        }
      }
    );
  }
  function f(t = false) {
    typeof window > "u" || (window.CapacitorUtils = window.CapacitorUtils || {}, window.Capacitor !== void 0 && !t ? s(window) : window.cordova !== void 0 && u(window));
  }

  // node_modules/@capacitor/geolocation/dist/esm/location-button.js
  init_dist();
  var FirstFrameDeadline = class {
    constructor(timeoutMs, onTimeout) {
      this.timeoutMs = timeoutMs;
      this.onTimeout = onTimeout;
      this.phase = {
        name: "idle"
      };
      this.timedOut = false;
    }
    /** A new view is being created, so it gets a full deadline. */
    rearm() {
      this.cancel();
      this.phase = { name: "idle" };
    }
    /** Starts counting, if this view's deadline has not started yet and `ready` says it may. */
    start(ready) {
      if (this.phase.name !== "idle" || !ready())
        return;
      const timer = setTimeout(() => {
        this.phase = { name: "spent" };
        this.timedOut = true;
        this.onTimeout();
      }, this.timeoutMs);
      this.phase = { name: "running", timer };
    }
    cancel() {
      if (this.phase.name !== "running")
        return;
      clearTimeout(this.phase.timer);
      this.phase = { name: "spent" };
    }
    /** The view drew; true when it had already been reported late. */
    drawn() {
      this.cancel();
      const late = this.timedOut;
      this.timedOut = false;
      return late;
    }
  };
  function globalSingleton(name, create) {
    const key = /* @__PURE__ */ Symbol.for(`@capacitor/native-islands/${name}`);
    const scope = typeof window === "undefined" ? globalThis : window;
    const existing = scope[key];
    if (existing !== void 0)
      return existing;
    const value = create();
    scope[key] = value;
    return value;
  }
  var hostState = globalSingleton("hosts/v1", () => ({ hosts: /* @__PURE__ */ new WeakSet(), changes: /* @__PURE__ */ new WeakMap() }));
  function noteHostedChange(host, child) {
    const current = hostState.changes.get(host);
    if (current === "all")
      return;
    if (child === null)
      hostState.changes.set(host, "all");
    else if (current)
      current.add(child);
    else
      hostState.changes.set(host, /* @__PURE__ */ new Set([child]));
  }
  function markIslandHost(element) {
    hostState.hosts.add(element);
  }
  function islandHostOf(element) {
    const parent = element.parentElement;
    return parent && hostState.hosts.has(parent) ? parent : null;
  }
  function changesOnlyHostedContent(target, childList) {
    if (childList && hostState.hosts.has(target))
      return true;
    for (let node = target, parent = target.parentElement; parent; node = parent, parent = parent.parentElement) {
      if (hostState.hosts.has(parent))
        return node.hasAttribute("data-native-islands-hosted");
    }
    return false;
  }
  var contracts = globalSingleton("contracts/v1", () => /* @__PURE__ */ new Map());
  function registerIslandContract(nativeComponent, contract) {
    const existing = contracts.get(nativeComponent);
    if (!existing) {
      contracts.set(nativeComponent, contract);
      return;
    }
    if (JSON.stringify(existing) !== JSON.stringify(contract)) {
      throw new Error(`Native component "${nativeComponent}" is already registered by <${existing.tagName}>.`);
    }
  }
  var IslandLifecycle = class {
    constructor(firstFrame) {
      this.firstFrame = firstFrame;
      this.state = "pending";
      this.instance = 1;
    }
    get holdsView() {
      return this.state === "created" || this.state === "drawn";
    }
    transition(event) {
      const next = this.next(event);
      if (next === null)
        return false;
      if (next === "released" && this.holdsView || event.type === "restarted")
        this.instance += 1;
      this.state = next;
      return true;
    }
    next(event) {
      const { state } = this;
      if (state === "failed")
        return event.type === "restarted" ? "pending" : null;
      switch (event.type) {
        case "sent":
          return state === "pending" || state === "released" ? "staged" : null;
        case "applied":
          if (event.holds)
            return this.holdsView ? null : this.firstFrame ? "created" : "drawn";
          return this.holdsView ? "released" : null;
        case "drawn":
          return state === "created" && event.instance === this.instance ? "drawn" : null;
        case "failed":
          return "failed";
        case "reset":
          return state === "pending" ? null : "released";
        case "restarted":
          return null;
      }
    }
  };
  var NATIVE_PRESENTATION = /* @__PURE__ */ new Map([
    ["background-clip", "text"],
    ["-webkit-background-clip", "text"],
    ["border-image-source", "linear-gradient(transparent, transparent)"],
    ["border-image-slice", "1"],
    ["user-select", "none"],
    ["-webkit-user-select", "none"],
    ["-webkit-touch-callout", "none"]
  ]);
  var ACCESSIBILITY_FACE_STYLE = /* @__PURE__ */ new Map([
    ["position", "absolute"],
    ["width", "1px"],
    ["height", "1px"],
    ["padding", "0"],
    ["margin", "-1px"],
    ["overflow", "hidden"],
    ["clip", "rect(0, 0, 0, 0)"],
    ["clip-path", "inset(50%)"],
    ["white-space", "nowrap"],
    ["border", "0"],
    ["pointer-events", "none"]
  ]);
  var IslandPresentation = class {
    constructor(element, options) {
      this.element = element;
      this.options = options;
      this.nativePaint = null;
      this.fallbackAttributes = /* @__PURE__ */ new Map();
      this.fallbackOnClick = null;
      this.accessibilityFace = null;
    }
    /** Shows the browser implementation, marked with `data-native-islands-fallback`. */
    showWeb() {
      var _a;
      const { element } = this;
      this.restoreWebPaint();
      this.undoFallback();
      const before = new Map(element.getAttributeNames().map((name) => [name, element.getAttribute(name)]));
      const beforeOnClick = element.onclick;
      this.options.render(element);
      for (const name of /* @__PURE__ */ new Set([...before.keys(), ...element.getAttributeNames()])) {
        if (name === "data-native-islands-fallback")
          continue;
        const was = (_a = before.get(name)) !== null && _a !== void 0 ? _a : null;
        const now = element.getAttribute(name);
        if (was !== now)
          this.fallbackAttributes.set(name, { before: was, after: now });
      }
      if (beforeOnClick !== element.onclick)
        this.fallbackOnClick = { before: beforeOnClick, after: element.onclick };
      element.setAttribute("data-native-islands-fallback", "");
    }
    /** Takes the browser implementation down and hides the element's own paint over the native view. */
    showNative() {
      this.undoFallback();
      this.refreshAccessibility();
      this.hideWebPaint();
    }
    /** Renders the accessibility face again from the element's current state. */
    refreshAccessibility() {
      var _a;
      if (!this.options.webAccessibility)
        return;
      (_a = this.accessibilityFace) === null || _a === void 0 ? void 0 : _a.remove();
      const face = document.createElement("div");
      for (const name of this.element.getAttributeNames()) {
        if (name === "id" || name === "style" || name === "data-native-islands-fallback")
          continue;
        const value = this.element.getAttribute(name);
        if (value !== null)
          face.setAttribute(name, value);
      }
      this.options.render(face);
      face.setAttribute("data-native-islands-accessibility-face", "");
      for (const [property, value] of ACCESSIBILITY_FACE_STYLE)
        face.style.setProperty(property, value, "important");
      this.element.append(face);
      this.accessibilityFace = face;
    }
    removeAccessibility() {
      var _a;
      (_a = this.accessibilityFace) === null || _a === void 0 ? void 0 : _a.remove();
      this.accessibilityFace = null;
    }
    /** Gives the element its own paint back, where the author has not changed it since. */
    restoreWebPaint() {
      const original = this.nativePaint;
      if (!original)
        return;
      const { style } = this.element;
      for (const [property, value] of NATIVE_PRESENTATION) {
        if (style.getPropertyValue(property) !== value || style.getPropertyPriority(property) !== "important")
          continue;
        const previous = original.get(property);
        if (previous === null || previous === void 0 ? void 0 : previous.value)
          style.setProperty(property, previous.value, previous.priority);
        else
          style.removeProperty(property);
      }
      this.element.removeAttribute("data-native-islands-presentation-hidden");
      this.nativePaint = null;
    }
    hideWebPaint() {
      const { style } = this.element;
      if (this.nativePaint || typeof style.getPropertyValue !== "function")
        return;
      this.nativePaint = new Map(Array.from(NATIVE_PRESENTATION.keys(), (property) => [
        property,
        { value: style.getPropertyValue(property), priority: style.getPropertyPriority(property) }
      ]));
      for (const [property, value] of NATIVE_PRESENTATION)
        style.setProperty(property, value, "important");
      this.element.setAttribute("data-native-islands-presentation-hidden", "");
    }
    /** Undoes what the browser implementation set, where the author has not changed it since. */
    undoFallback() {
      const { element } = this;
      element.removeAttribute("data-native-islands-fallback");
      for (const [name, change] of this.fallbackAttributes) {
        if (element.getAttribute(name) !== change.after)
          continue;
        if (change.before === null)
          element.removeAttribute(name);
        else
          element.setAttribute(name, change.before);
      }
      this.fallbackAttributes.clear();
      if (this.fallbackOnClick && element.onclick === this.fallbackOnClick.after) {
        element.onclick = this.fallbackOnClick.before;
      }
      this.fallbackOnClick = null;
      this.removeAccessibility();
      if (!this.options.keepsChildren)
        this.clearChildren();
    }
    clearChildren() {
      const { element } = this;
      if (typeof element.replaceChildren === "function") {
        element.replaceChildren();
        return;
      }
      while (element.firstChild)
        element.removeChild(element.firstChild);
    }
  };
  var MAX_REFUSALS = 3;
  var REFUSAL_WINDOW_MS = 2e3;
  var LayoutRefusals = class {
    constructor() {
      this.islands = /* @__PURE__ */ new Map();
      this.unnamed = null;
    }
    /** Notes that native refused `payload`; returns the islands that have now failed. */
    refuse(payload, reason, lastSent) {
      var _a;
      const ids = payload.components.map((component) => component.id);
      const named = ids.filter((id) => reason.includes(`'${id}'`));
      const now = performance.now();
      const refusedSeq = (_a = payload.layoutSeq) !== null && _a !== void 0 ? _a : Number.POSITIVE_INFINITY;
      const strike = (previous) => {
        if (previous && refusedSeq <= previous.seq)
          return null;
        const count = previous && now - previous.at < REFUSAL_WINDOW_MS ? previous.count + 1 : 1;
        return { count, at: now, seq: lastSent };
      };
      if (named.length === 0) {
        const strikes = strike(this.unnamed);
        if (!strikes)
          return [];
        this.unnamed = strikes;
        if (strikes.count < MAX_REFUSALS || ids.length === 0)
          return [];
        this.unnamed = null;
        for (const id of ids)
          this.islands.delete(id);
        return ids;
      }
      const failed = [];
      for (const id of named) {
        const strikes = strike(this.islands.get(id));
        if (!strikes)
          continue;
        if (strikes.count >= MAX_REFUSALS) {
          this.islands.delete(id);
          failed.push(id);
        } else {
          this.islands.set(id, Object.assign(Object.assign({}, strikes), { held: true, reason }));
        }
      }
      return failed;
    }
    /** Notes that native accepted `accepted`; returns whether that frees an island held out. */
    accept(accepted) {
      var _a;
      this.unnamed = null;
      let released = false;
      for (const [id, strikes] of this.islands) {
        if (strikes.held) {
          if (((_a = accepted.layoutSeq) !== null && _a !== void 0 ? _a : Number.POSITIVE_INFINITY) <= strikes.seq)
            continue;
          strikes.held = false;
          released = true;
        } else if (accepted.components.some((component) => component.id === id && component.active)) {
          this.islands.delete(id);
        }
      }
      return released;
    }
    /** Why native refused the island's last layout, while the island is held out of layouts. */
    heldReason(islandId) {
      const strikes = this.islands.get(islandId);
      return (strikes === null || strikes === void 0 ? void 0 : strikes.held) ? strikes.reason : void 0;
    }
  };
  function createWebTransport() {
    return {
      available: false,
      innerScrollMode: "unsupported",
      async applyLayout() {
        return void 0;
      },
      async applyScrollOffsets() {
        return void 0;
      },
      async command() {
        return void 0;
      },
      reset() {
        return void 0;
      },
      on() {
        return () => void 0;
      }
    };
  }
  var styleMemo = null;
  var planMemos = null;
  var readStyles = null;
  var readMemos = null;
  function withPlanScope(read) {
    const previous = { styleMemo, planMemos };
    styleMemo = /* @__PURE__ */ new WeakMap();
    planMemos = /* @__PURE__ */ new Map();
    try {
      return read();
    } finally {
      ({ styleMemo, planMemos } = previous);
    }
  }
  function withCompositionReadScope(read) {
    const previous = { readStyles, readMemos };
    readStyles = /* @__PURE__ */ new WeakMap();
    readMemos = /* @__PURE__ */ new Map();
    try {
      return read();
    } finally {
      ({ readStyles, readMemos } = previous);
    }
  }
  function remember(memos, name, key, compute) {
    if (!memos)
      return compute();
    let memo = memos.get(name);
    if (!memo) {
      memo = /* @__PURE__ */ new WeakMap();
      memos.set(name, memo);
    }
    if (memo.has(key))
      return memo.get(key);
    const value = compute();
    memo.set(key, value);
    return value;
  }
  function planMemo$1(name, key, compute) {
    return remember(planMemos, name, key, compute);
  }
  function readMemo(name, key, compute) {
    return remember(readMemos, name, key, compute);
  }
  function readStyleFact(name, style, read) {
    return readStyles ? planMemo$1(name, style, read) : read();
  }
  function computedStyle(el, pseudo) {
    var _a, _b;
    const key = pseudo !== null && pseudo !== void 0 ? pseudo : "own";
    const cached = (_a = readStyles === null || readStyles === void 0 ? void 0 : readStyles.get(el)) === null || _a === void 0 ? void 0 : _a[key];
    if (cached)
      return cached;
    let style = pseudo ? void 0 : styleMemo === null || styleMemo === void 0 ? void 0 : styleMemo.get(el);
    if (!style) {
      style = pseudo ? getComputedStyle(el, pseudo) : getComputedStyle(el);
      if (!pseudo)
        styleMemo === null || styleMemo === void 0 ? void 0 : styleMemo.set(el, style);
    }
    if (readStyles) {
      const scope = readStyles;
      style = readPhaseStyle(style, scope);
      const declarations = (_b = scope.get(el)) !== null && _b !== void 0 ? _b : {};
      declarations[key] = style;
      scope.set(el, declarations);
    }
    return style;
  }
  var STYLE_READ = /* @__PURE__ */ Symbol("styleRead");
  var readPhasePrototype = Object.create(new Proxy({}, {
    get: (_, key, receiver) => {
      const read = receiver[STYLE_READ];
      if (typeof key !== "string")
        return Reflect.get(read.declaration, key, read.declaration);
      Object.defineProperty(readPhasePrototype, key, {
        get() {
          return readStyleValue(this[STYLE_READ], key);
        }
      });
      return readStyleValue(read, key);
    }
  }));
  function readPhaseStyle(declaration, scope) {
    const values = /* @__PURE__ */ new Map();
    const property = (name) => {
      const key = `css:${name}`;
      if (readStyles === scope && values.has(key))
        return values.get(key);
      const value = declaration.getPropertyValue(name);
      if (readStyles === scope)
        values.set(key, value);
      return value;
    };
    const style = Object.create(readPhasePrototype);
    style[STYLE_READ] = { declaration, scope, values, property };
    return style;
  }
  function readStyleValue(read, name) {
    if (name === "getPropertyValue")
      return read.property;
    const remember2 = readStyles === read.scope;
    if (remember2) {
      const value2 = read.values.get(name);
      if (value2 !== void 0 || read.values.has(name))
        return value2;
    }
    const value = Reflect.get(read.declaration, name, read.declaration);
    const bound = typeof value === "function" ? value.bind(read.declaration) : value;
    if (remember2)
      read.values.set(name, bound);
    return bound;
  }
  function propertyIsActive(style, name, initial = "none") {
    const value = style.getPropertyValue(name).trim();
    return value !== "" && value !== initial;
  }
  function hasBackdropFilter(style) {
    return propertyIsActive(style, "backdrop-filter") || propertyIsActive(style, "-webkit-backdrop-filter");
  }
  function borderWidths(style) {
    return [style.borderTopWidth, style.borderRightWidth, style.borderBottomWidth, style.borderLeftWidth].map((width) => Number.parseFloat(width) || 0);
  }
  function hasTextShadow(style) {
    return style.textShadow !== "" && style.textShadow !== "none";
  }
  function composedParentElement(element) {
    return readMemo("composedParent", element, () => readComposedParent(element));
  }
  function readComposedParent(element) {
    if (typeof HTMLElement !== "undefined" && element instanceof HTMLElement && element.assignedSlot) {
      return element.assignedSlot;
    }
    if (element.parentElement)
      return element.parentElement;
    if (typeof element.getRootNode !== "function")
      return null;
    const root = element.getRootNode();
    return typeof ShadowRoot !== "undefined" && root instanceof ShadowRoot && typeof HTMLElement !== "undefined" && root.host instanceof HTMLElement ? root.host : null;
  }
  function containsComposed(ancestor, element) {
    for (let node = element; node; node = composedParentElement(node)) {
      if (node === ancestor)
        return true;
    }
    return false;
  }
  function trace(event, detail) {
    const sink = globalThis.__nativeIslandsTrace;
    if (Array.isArray(sink))
      sink.push(Object.assign({ at: performance.now(), event }, detail));
  }
  function tracing() {
    return Array.isArray(globalThis.__nativeIslandsTrace);
  }
  var LAYER_SELECTOR = "[data-native-islands-opaque-surface]";
  function elementsOf(root) {
    const descendants = Array.from(root.querySelectorAll("*"));
    return root instanceof HTMLElement ? [root, ...descendants] : descendants;
  }
  var DocumentWatcher = class {
    constructor(page) {
      this.page = page;
      this.elements = /* @__PURE__ */ new Set();
      this.layers = /* @__PURE__ */ new WeakSet();
      this.shadowObservers = /* @__PURE__ */ new Map();
    }
    watchDocument() {
      this.elements.add(document.documentElement);
      this.scan(document.body);
      new MutationObserver((records) => this.handleMutations(records)).observe(document.body, {
        attributes: true,
        attributeFilter: ["data-native-islands-opaque-surface"],
        childList: true,
        subtree: true
      });
    }
    /** Watches every shadow tree `element` sits in, up to the document. */
    watchRootsOf(element) {
      if (typeof ShadowRoot === "undefined" || typeof element.getRootNode !== "function")
        return;
      const visited = /* @__PURE__ */ new Set();
      for (let current = element; current; current = composedParentElement(current)) {
        const root = current.getRootNode();
        if (root instanceof ShadowRoot && !visited.has(root)) {
          visited.add(root);
          this.watchShadowRoot(root);
        }
      }
    }
    watchShadowRoot(root) {
      if (this.shadowObservers.has(root))
        return;
      this.page.observeEffectRoot(root);
      this.scan(root);
      const observer = new MutationObserver((records) => {
        this.handleMutations(records);
        this.page.handleDomMutations(records);
      });
      observer.observe(root, { attributes: true, characterData: true, childList: true, subtree: true });
      this.shadowObservers.set(root, observer);
    }
    handleMutations(records) {
      if (!tracing())
        return this.applyMutations(records);
      const start = performance.now();
      try {
        this.applyMutations(records);
      } finally {
        trace("scan", { ms: performance.now() - start, records: records.length });
      }
    }
    applyMutations(records) {
      for (const record of records) {
        if (record.type === "attributes" && record.target instanceof HTMLElement) {
          if (record.target.matches(LAYER_SELECTOR))
            this.addLayer(record.target);
          else if (this.layers.delete(record.target))
            this.page.unregister(record.target);
          continue;
        }
        for (const node of record.addedNodes) {
          if (node instanceof HTMLElement)
            this.scan(node);
        }
        for (const node of record.removedNodes) {
          if (node instanceof HTMLElement)
            this.forget(node);
        }
      }
    }
    scan(root) {
      if (root instanceof HTMLElement && root.matches(LAYER_SELECTOR))
        this.addLayer(root);
      for (const layer of root.querySelectorAll(LAYER_SELECTOR))
        this.addLayer(layer);
      for (const element of elementsOf(root)) {
        this.elements.add(element);
        if (element.shadowRoot)
          this.watchShadowRoot(element.shadowRoot);
      }
    }
    addLayer(el) {
      if (this.layers.has(el))
        return;
      this.layers.add(el);
      this.page.registerLayer({ el });
    }
    /** Forgets a removed subtree and every open shadow tree in it. */
    forget(tree) {
      var _a;
      if (tree instanceof ShadowRoot) {
        (_a = this.shadowObservers.get(tree)) === null || _a === void 0 ? void 0 : _a.disconnect();
        this.shadowObservers.delete(tree);
        this.page.unobserveEffectRoot(tree);
      }
      for (const element of elementsOf(tree)) {
        this.elements.delete(element);
        if (element.matches(LAYER_SELECTOR)) {
          this.layers.delete(element);
          this.page.unregister(element);
        }
        if (element.shadowRoot)
          this.forget(element.shadowRoot);
      }
    }
  };
  var NativeEvents = class {
    constructor() {
      this.transport = null;
      this.channels = /* @__PURE__ */ new Map();
      this.nextOrder = 0;
    }
    /** Subscribes every event someone listens for on `transport`, instead of the previous one. */
    attach(transport) {
      var _a;
      for (const channel of this.channels.values()) {
        (_a = channel.unsubscribe) === null || _a === void 0 ? void 0 : _a.call(channel);
        channel.unsubscribe = void 0;
      }
      this.transport = transport;
      for (const [eventName, channel] of this.channels)
        this.subscribe(eventName, channel);
    }
    /** Listens for `eventName` from every island, or only from `islandId`; returns the way to stop. */
    listen(eventName, callback, islandId) {
      var _a;
      let channel = this.channels.get(eventName);
      if (!channel) {
        channel = { broadcast: /* @__PURE__ */ new Set(), islands: /* @__PURE__ */ new Map() };
        this.channels.set(eventName, channel);
        this.subscribe(eventName, channel);
      }
      const listener = { callback, order: this.nextOrder++, active: true };
      const listeners = islandId === void 0 ? channel.broadcast : (_a = channel.islands.get(islandId)) !== null && _a !== void 0 ? _a : /* @__PURE__ */ new Set();
      listeners.add(listener);
      if (islandId !== void 0)
        channel.islands.set(islandId, listeners);
      const owner = channel;
      return () => {
        var _a2;
        if (!listener.active)
          return;
        listener.active = false;
        listeners.delete(listener);
        if (islandId !== void 0 && listeners.size === 0)
          owner.islands.delete(islandId);
        if (owner.broadcast.size === 0 && owner.islands.size === 0) {
          (_a2 = owner.unsubscribe) === null || _a2 === void 0 ? void 0 : _a2.call(owner);
          this.channels.delete(eventName);
        }
      };
    }
    subscribe(eventName, channel) {
      if (!this.transport)
        return;
      channel.unsubscribe = this.transport.on(eventName, (event) => {
        const targeted = typeof event.island === "string" ? channel.islands.get(event.island) : void 0;
        const listeners = [...channel.broadcast, ...targeted !== null && targeted !== void 0 ? targeted : []].sort((a, b) => a.order - b.order);
        for (const listener of listeners) {
          if (listener.active)
            listener.callback(event);
        }
      });
    }
  };
  var SQUARE = [0, 0, 0, 0];
  var projectBounds = null;
  var boundsMemo = null;
  function withBoundsReadScope(read) {
    const previous = boundsMemo;
    boundsMemo = { bounds: /* @__PURE__ */ new WeakMap() };
    try {
      return read();
    } finally {
      boundsMemo = previous;
    }
  }
  function withoutBoundsReadScope(read) {
    const previous = boundsMemo;
    boundsMemo = null;
    try {
      return read();
    } finally {
      boundsMemo = previous;
    }
  }
  function withBoundsProjection(project, read) {
    const previous = projectBounds;
    const previousMemo = boundsMemo;
    projectBounds = project;
    if (boundsMemo)
      boundsMemo = { bounds: /* @__PURE__ */ new WeakMap(), scroll: boundsMemo.scroll };
    try {
      return read();
    } finally {
      projectBounds = previous;
      boundsMemo = previousMemo;
    }
  }
  function withoutBoundsProjection(read) {
    return withBoundsProjection((_element, bounds) => bounds, read);
  }
  function readBounds(element, bounds) {
    var _a;
    const cached = bounds ? void 0 : boundsMemo === null || boundsMemo === void 0 ? void 0 : boundsMemo.bounds.get(element);
    if (cached)
      return cached;
    const measured = bounds !== null && bounds !== void 0 ? bounds : element.getBoundingClientRect();
    const projected = (_a = projectBounds === null || projectBounds === void 0 ? void 0 : projectBounds(element, measured)) !== null && _a !== void 0 ? _a : measured;
    if (!bounds)
      boundsMemo === null || boundsMemo === void 0 ? void 0 : boundsMemo.bounds.set(element, projected);
    return projected;
  }
  function round2(value) {
    return Math.round(value * 100) / 100;
  }
  function cssCornerRadii(style, width, height) {
    const radii = [];
    for (const corner of [
      style.borderTopLeftRadius,
      style.borderTopRightRadius,
      style.borderBottomRightRadius,
      style.borderBottomLeftRadius
    ]) {
      const [horizontal, vertical = horizontal] = corner.trim().split(/\s+/);
      const rx = cssLength(horizontal, width);
      const ry = cssLength(vertical, height);
      if (rx === null || ry === null || Math.abs(rx - ry) > 0.5)
        return null;
      radii.push((rx + ry) / 2);
    }
    const [topLeft, topRight, bottomRight, bottomLeft] = radii;
    return fitRadii([topLeft, topRight, bottomRight, bottomLeft], width, height);
  }
  function inscribedCornerRadii(style, width, height) {
    const radii = cornerSpans(style, width, height).map(([horizontal, vertical]) => Math.min(horizontal, vertical));
    return fitRadii([radii[0], radii[1], radii[2], radii[3]], width, height);
  }
  function hasEllipticalCorners(style, width, height) {
    return cornerSpans(style, width, height).some(([horizontal, vertical]) => Math.abs(horizontal - vertical) > 0.5);
  }
  function cornerSpans(style, width, height) {
    return [
      style.borderTopLeftRadius,
      style.borderTopRightRadius,
      style.borderBottomRightRadius,
      style.borderBottomLeftRadius
    ].map((corner) => {
      var _a, _b;
      const [horizontal, vertical = horizontal] = (corner !== null && corner !== void 0 ? corner : "").trim().split(/\s+/);
      return [(_a = cssLength(horizontal !== null && horizontal !== void 0 ? horizontal : "0", width)) !== null && _a !== void 0 ? _a : 0, (_b = cssLength(vertical !== null && vertical !== void 0 ? vertical : "0", height)) !== null && _b !== void 0 ? _b : 0];
    });
  }
  function fitRadii([topLeft, topRight, bottomRight, bottomLeft], width, height) {
    const fit = (sum, side) => sum > 0 ? side / sum : 1;
    const scale = Math.min(1, fit(topLeft + topRight, width), fit(bottomLeft + bottomRight, width), fit(topLeft + bottomLeft, height), fit(topRight + bottomRight, height));
    const radius = (value) => round2(Math.max(0, value) * scale);
    return [radius(topLeft), radius(topRight), radius(bottomRight), radius(bottomLeft)];
  }
  function insetRadii(radii, inset) {
    const [topLeft, topRight, bottomRight, bottomLeft] = radii.map((radius) => round2(Math.max(0, radius - inset)));
    return [topLeft, topRight, bottomRight, bottomLeft];
  }
  function cssLength(value, basis) {
    if (/^0+(?:\.0*)?$/.test(value))
      return 0;
    const match = /^(\S+?)(px|%)$/.exec(value);
    if (!match)
      return null;
    const number = Number(match[1]);
    if (!Number.isFinite(number) || number < 0)
      return null;
    return match[2] === "%" ? number * basis / 100 : number;
  }
  function docRect(element) {
    var _a;
    const scroll = boundsMemo ? (_a = boundsMemo.scroll) !== null && _a !== void 0 ? _a : boundsMemo.scroll = windowScroll() : windowScroll();
    return roundedBounds(readBounds(element), scroll.x, scroll.y);
  }
  function windowScroll() {
    return { x: window.scrollX, y: window.scrollY };
  }
  function viewportRect(element) {
    return roundedBounds(readBounds(element), 0, 0);
  }
  function windowRect(space) {
    return space === "document" ? { x: window.scrollX, y: window.scrollY, w: window.innerWidth, h: window.innerHeight } : { x: 0, y: 0, w: window.innerWidth, h: window.innerHeight };
  }
  function documentToViewport(rect) {
    return Object.assign(Object.assign({}, rect), { x: round2(rect.x - window.scrollX), y: round2(rect.y - window.scrollY) });
  }
  function clientToDocument(bounds) {
    return { x: bounds.left + window.scrollX, y: bounds.top + window.scrollY, w: bounds.width, h: bounds.height };
  }
  function roundedBounds(bounds, offsetX, offsetY) {
    const x = round2(bounds.left + offsetX);
    const y = round2(bounds.top + offsetY);
    const right = round2(bounds.left + bounds.width + offsetX);
    const bottom = round2(bounds.top + bounds.height + offsetY);
    return { x, y, w: round2(right - x), h: round2(bottom - y) };
  }
  function hasArea(rect) {
    return rect !== null && rect.w > 0 && rect.h > 0;
  }
  function isSafeBridgeRect(rect) {
    var _a;
    const radii = (_a = rect.r) !== null && _a !== void 0 ? _a : SQUARE;
    return [rect.x, rect.y, rect.w, rect.h, ...radii].every(Number.isFinite) && rect.w > 0 && rect.h > 0 && radii.every((radius) => radius >= 0);
  }
  function intersects(left, right) {
    return left.x < right.x + right.w && right.x < left.x + left.w && left.y < right.y + right.h && right.y < left.y + left.h;
  }
  function intersection(left, right) {
    const x = Math.max(left.x, right.x);
    const y = Math.max(left.y, right.y);
    const rightEdge = Math.min(left.x + left.w, right.x + right.w);
    const bottomEdge = Math.min(left.y + left.h, right.y + right.h);
    if (rightEdge <= x || bottomEdge <= y)
      return null;
    return {
      x: round2(x),
      y: round2(y),
      w: round2(rightEdge - x),
      h: round2(bottomEdge - y)
    };
  }
  var CONTAINMENT_EPSILON = 0.5;
  function union(left, right) {
    const x = Math.min(left.x, right.x);
    const y = Math.min(left.y, right.y);
    return {
      x,
      y,
      w: Math.max(left.x + left.w, right.x + right.w) - x,
      h: Math.max(left.y + left.h, right.y + right.h) - y
    };
  }
  function contains(outer, inner) {
    return inner.x >= outer.x - CONTAINMENT_EPSILON && inner.y >= outer.y - CONTAINMENT_EPSILON && inner.x + inner.w <= outer.x + outer.w + CONTAINMENT_EPSILON && inner.y + inner.h <= outer.y + outer.h + CONTAINMENT_EPSILON;
  }
  function partialOverlap(left, right) {
    return intersects(left, right) && !contains(left, right) && !contains(right, left);
  }
  function disjointHoles(holes) {
    const area = (rect) => rect.w * rect.h;
    const survivors = holes.filter((hole, index) => !holes.some((other, otherIndex) => {
      if (otherIndex === index || !contains(other, hole))
        return false;
      const otherArea = area(other);
      const holeArea = area(hole);
      return otherArea > holeArea || otherArea === holeArea && otherIndex < index;
    }));
    const remaining = new Set(survivors.map((_, index) => index));
    const output = [];
    while (remaining.size > 0) {
      const seed = remaining.values().next().value;
      const component = [seed];
      remaining.delete(seed);
      for (const current of component) {
        for (const candidate of Array.from(remaining)) {
          if (!intersects(survivors[current], survivors[candidate]))
            continue;
          component.push(candidate);
          remaining.delete(candidate);
        }
      }
      const rects = component.map((index) => survivors[index]);
      if (rects.length === 1 || rects.some(hasComplexOpaqueShape)) {
        output.push(...rects);
        continue;
      }
      output.push(...cellRuns(rects, (covered) => covered));
    }
    return output.sort((left, right) => left.y - right.y || left.x - right.x || left.w - right.w || left.h - right.h);
  }
  function complementRects(layer, holes) {
    const clipped = holes.reduce((values, hole) => {
      const value = intersection(layer, hole);
      if (value)
        values.push(value);
      return values;
    }, []);
    if (clipped.length === 0)
      return [Object.assign(Object.assign({}, layer), { r: SQUARE })];
    return cellRuns(clipped, (covered) => !covered, layer).map((rect) => Object.assign(Object.assign({}, rect), { r: SQUARE }));
  }
  function cellRuns(rects, keep, bounds) {
    const edges = (start, size) => {
      const values = bounds ? [bounds[start], bounds[start] + bounds[size]] : [];
      for (const rect of rects)
        values.push(rect[start], rect[start] + rect[size]);
      return Array.from(new Set(values)).sort((a, b) => a - b);
    };
    const xs = edges("x", "w");
    const ys = edges("y", "h");
    const output = [];
    for (let yIndex = 0; yIndex < ys.length - 1; yIndex++) {
      const y = ys[yIndex];
      const height = ys[yIndex + 1] - y;
      let runStart = null;
      for (let xIndex = 0; xIndex < xs.length - 1; xIndex++) {
        const x = xs[xIndex];
        const kept = keep(rects.some((rect) => x >= rect.x && xs[xIndex + 1] <= rect.x + rect.w && y >= rect.y && ys[yIndex + 1] <= rect.y + rect.h));
        if (kept && runStart === null)
          runStart = x;
        const last = xIndex === xs.length - 2;
        if (runStart === null || kept && !last)
          continue;
        const right = kept && last ? xs[xIndex + 1] : x;
        const width = right - runStart;
        const left = runStart;
        const previous = output.find((rect) => rect.x === left && rect.w === width && rect.y + rect.h === y);
        if (previous)
          previous.h += height;
        else
          output.push({ x: left, y, w: width, h: height });
        runStart = null;
      }
    }
    return output;
  }
  function opaqueContainsRect(outer, inner) {
    var _a, _b;
    if (!contains(outer, inner))
      return false;
    if (Math.abs(outer.x - inner.x) <= CONTAINMENT_EPSILON && Math.abs(outer.y - inner.y) <= CONTAINMENT_EPSILON && Math.abs(outer.w - inner.w) <= CONTAINMENT_EPSILON && Math.abs(outer.h - inner.h) <= CONTAINMENT_EPSILON && ((_a = outer.r) !== null && _a !== void 0 ? _a : SQUARE).every((radius, index) => {
      var _a2;
      return Math.abs(radius - ((_a2 = inner.r) !== null && _a2 !== void 0 ? _a2 : SQUARE)[index]) <= CONTAINMENT_EPSILON;
    })) {
      return true;
    }
    const [topLeft, topRight, bottomRight, bottomLeft] = fitRadii((_b = outer.r) !== null && _b !== void 0 ? _b : SQUARE, outer.w, outer.h);
    const corners = [
      [inner.x, inner.y, topLeft],
      [inner.x + inner.w, inner.y, topRight],
      [inner.x, inner.y + inner.h, bottomLeft],
      [inner.x + inner.w, inner.y + inner.h, bottomRight]
    ];
    return corners.every(([x, y, radius], index) => {
      if (radius <= 0)
        return true;
      const left = index === 0 || index === 2;
      const top = index < 2;
      const centerX = left ? outer.x + radius : outer.x + outer.w - radius;
      const centerY = top ? outer.y + radius : outer.y + outer.h - radius;
      const insideCorner = (left ? x < centerX : x > centerX) && (top ? y < centerY : y > centerY);
      return !insideCorner || (x - centerX) ** 2 + (y - centerY) ** 2 <= radius ** 2;
    });
  }
  function hasComplexOpaqueShape(rect) {
    var _a;
    return ((_a = rect.r) !== null && _a !== void 0 ? _a : SQUARE).some((radius) => radius > 0);
  }
  function knockoutPathData(layer, holes) {
    const width = round2(layer.w);
    const height = round2(layer.h);
    let path = `M0 0 H${width} V${height} H0 Z`;
    for (const hole of holes)
      path += holePathData(layer, hole);
    return path;
  }
  function holePathData(layer, hole) {
    var _a;
    const x = round2(hole.x - layer.x);
    const y = round2(hole.y - layer.y);
    const [topLeft, topRight, bottomRight, bottomLeft] = fitRadii((_a = hole.r) !== null && _a !== void 0 ? _a : SQUARE, hole.w, hole.h);
    return ` M${round2(x + topLeft)} ${y} A${topLeft} ${topLeft} 0 0 0 ${x} ${round2(y + topLeft)} L${x} ${round2(y + hole.h - bottomLeft)} A${bottomLeft} ${bottomLeft} 0 0 0 ${round2(x + bottomLeft)} ${round2(y + hole.h)} L${round2(x + hole.w - bottomRight)} ${round2(y + hole.h)} A${bottomRight} ${bottomRight} 0 0 0 ${round2(x + hole.w)} ${round2(y + hole.h - bottomRight)} L${round2(x + hole.w)} ${round2(y + topRight)} A${topRight} ${topRight} 0 0 0 ${round2(x + hole.w - topRight)} ${y} Z`;
  }
  function knockoutPath(layer, holes) {
    return `path("${knockoutPathData(layer, holes)}")`;
  }
  function knockoutMaskDefinition(layer, holes) {
    const width = round2(layer.w);
    const height = round2(layer.h);
    const removed = holes.map((hole) => `<path d="${holePathData(layer, hole).trim()}" fill="black"/>`).join("");
    return `<mask id="ni-knockout" maskUnits="userSpaceOnUse" maskContentUnits="userSpaceOnUse" x="0" y="0" width="${width}" height="${height}" style="mask-type:luminance"><rect width="${width}" height="${height}" fill="white"/>${removed}</mask>`;
  }
  function knockoutMaskSvg(layer, holes) {
    const width = round2(layer.w);
    const height = round2(layer.h);
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><defs>${knockoutMaskDefinition(layer, holes)}</defs><rect width="${width}" height="${height}" fill="white" mask="url(#ni-knockout)"/></svg>`;
  }
  function round3(value) {
    return Math.round(value * 1e3) / 1e3;
  }
  function round4(value) {
    return Math.round(value * 1e4) / 1e4;
  }
  function scaledRadii([topLeft, topRight, bottomRight, bottomLeft], factor) {
    return [
      round2(topLeft * factor),
      round2(topRight * factor),
      round2(bottomRight * factor),
      round2(bottomLeft * factor)
    ];
  }
  function radiiDrawnAt(style, width, height, [scaleX, scaleY]) {
    if (scaleX === 1 && scaleY === 1)
      return cssCornerRadii(style, width, height);
    const own = cssCornerRadii(style, width / scaleX, height / scaleY);
    return own && scaledRadii(own, scaleX);
  }
  function failureReason(error, prefix, fallback) {
    return error instanceof Error && error.message ? `${prefix}: ${error.message}` : fallback;
  }
  function clockNow() {
    return round3(performance.now());
  }
  function scrollChannel(name) {
    const channel = name ? globalThis[`nativeIslandsScroll_${name}`] : void 0;
    return typeof (channel === null || channel === void 0 ? void 0 : channel.postMessage) === "function" ? channel : void 0;
  }
  var NativeSession = class {
    constructor(transport, host) {
      this.transport = transport;
      this.host = host;
      this.status = { phase: "resetting" };
      this.ended = false;
      this.holdsEarlyOffsets = false;
      this.layoutsInFlight = 0;
      this.waitingOffsets = null;
      this.repairing = false;
      this.ready = Promise.resolve().then(() => transport.reset()).then((capabilities) => {
        if (this.ended)
          return;
        this.holdsEarlyOffsets = (capabilities === null || capabilities === void 0 ? void 0 : capabilities.heldOffsets) === true;
        this.status = { phase: "ready" };
        host.ready(capabilities !== null && capabilities !== void 0 ? capabilities : {});
      }).catch((error) => {
        const failure = new Error(failureReason(error, "Native initialization failed", "Native initialization failed while resetting the platform bridge."));
        if (!this.ended)
          this.fail(failure);
        throw failure;
      });
      void this.ready.catch(() => void 0);
    }
    get state() {
      return this.status;
    }
    get current() {
      return !this.ended;
    }
    end() {
      this.ended = true;
    }
    fail(failure) {
      this.status = { phase: "failed", failure };
      this.host.failed(failure);
    }
    applyLayout(payload) {
      this.layoutsInFlight++;
      const settled = () => {
        if (this.ended)
          return;
        this.layoutsInFlight--;
        this.flushOffsets();
      };
      const sentAt = clockNow();
      return this.transport.applyLayout(Object.assign(Object.assign({}, payload), { sentAt })).catch((error) => {
        if (!this.ended && this.state.phase !== "failed") {
          const reason = failureReason(error, "Native layout rejected", "Native layout rejected by the platform bridge.");
          this.host.refused(payload, reason);
        }
        throw error;
      }).then((acknowledgement) => {
        if (this.ended)
          return;
        if (this.state.phase !== "failed" && (acknowledgement === null || acknowledgement === void 0 ? void 0 : acknowledgement.heldOffsets) === true)
          this.holdsEarlyOffsets = true;
        if (typeof (acknowledgement === null || acknowledgement === void 0 ? void 0 : acknowledgement.appliedAt) === "number")
          this.host.applied(acknowledgement.appliedAt - sentAt);
        settled();
      }, (error) => {
        settled();
        throw error;
      });
    }
    /** Sends `payload`, or keeps it as the one sample waiting when it cannot be sent yet. */
    sendOffsets(payload) {
      if (this.state.phase !== "ready")
        return;
      this.waitingOffsets = payload;
      this.flushOffsets();
    }
    /** Native could not apply offsets sent in this session. */
    offsetsRefused(error) {
      if (this.ended || this.state.phase !== "ready" || this.repairing)
        return;
      void this.repairOffsets(error);
    }
    flushOffsets() {
      var _a;
      const payload = this.waitingOffsets;
      if (!payload || this.repairing || this.offsetsBlocked())
        return;
      this.waitingOffsets = null;
      const sample = Object.assign(Object.assign({}, payload), { sentAt: (_a = payload.sentAt) !== null && _a !== void 0 ? _a : clockNow() });
      const channel = scrollChannel(this.transport.scrollChannel);
      if (channel) {
        channel.postMessage(JSON.stringify(sample));
        return;
      }
      this.transport.applyScrollOffsets(sample).catch((error) => this.offsetsRefused(error));
    }
    offsetsBlocked() {
      return this.state.phase !== "ready" || this.layoutsInFlight > 0 && !this.holdsEarlyOffsets;
    }
    async repairOffsets(error) {
      var _a, _b;
      this.repairing = true;
      let repair = null;
      try {
        await this.host.republish();
        if (this.ended || this.state.phase === "failed")
          return;
        repair = this.host.captureOffsets();
        if (repair)
          await this.transport.applyScrollOffsets(repair);
      } catch (_c) {
        if (this.ended || this.state.phase === "failed")
          return;
        this.host.scrollFailed((_b = (_a = repair !== null && repair !== void 0 ? repair : this.waitingOffsets) === null || _a === void 0 ? void 0 : _a.offsets.map((offset) => offset.id)) !== null && _b !== void 0 ? _b : [], failureReason(error, "Native scroll synchronization failed", "Native scroll synchronization failed."));
      } finally {
        if (!this.ended) {
          this.repairing = false;
          this.flushOffsets();
        }
      }
    }
  };
  var NativeIslandError = class extends Error {
    constructor(message) {
      super(message);
      this.code = "invalid_request";
      this.name = "NativeIslandError";
    }
  };
  function validateCommand(island, nativeComponent, command, properties) {
    if (!island) {
      throw new NativeIslandError("Invalid native island id.");
    }
    if (!nativeComponent) {
      throw new NativeIslandError("Invalid native component name.");
    }
    if (!command) {
      throw new NativeIslandError("Invalid native command.");
    }
    if (properties === void 0)
      return;
    if (properties === null || typeof properties !== "object" || Array.isArray(properties)) {
      throw new NativeIslandError("Native island properties must be a JSON object.");
    }
    let json;
    try {
      json = JSON.stringify(properties);
    } catch (_a) {
      throw new NativeIslandError("Native island properties must be JSON-compatible.");
    }
    if (json === void 0) {
      throw new NativeIslandError("Native island properties must be JSON-compatible.");
    }
  }
  function clipsOverflow(style) {
    return [style.overflowX, style.overflowY].some((value) => value === "hidden" || value === "clip");
  }
  function axisScrolls(overflow) {
    return overflow === "auto" || overflow === "scroll" || overflow === "hidden";
  }
  function clipsThroughPaintContainment(style) {
    return /(?:^|\s)(?:paint|strict|content)(?:\s|$)/.test(style.getPropertyValue("contain").trim());
  }
  function hasOverflowClipMargin(style) {
    const clipMargin = style.getPropertyValue("overflow-clip-margin").trim();
    return clipMargin !== "" && clipMargin !== "0" && clipMargin !== "0px";
  }
  function runtimeOwnsClip(el, style) {
    if (!el.hasAttribute("data-ni-runtime-clip"))
      return false;
    const inline = el.style.getPropertyValue("clip-path");
    return inline !== "" && el.style.getPropertyPriority("clip-path") === "" && style.clipPath === inline;
  }
  var MASK_PROPERTIES = [
    "mask-image",
    "mask-size",
    "mask-position",
    "mask-repeat",
    "mask-mode",
    "mask-composite",
    "mask-clip",
    "mask-origin"
  ];
  function runtimeOwnsMask(el, style) {
    return el.hasAttribute("data-ni-runtime-clip") && MASK_PROPERTIES.every((property) => el.style.getPropertyValue(property) !== "" && el.style.getPropertyPriority(property) === "" && style.getPropertyValue(property) === el.style.getPropertyValue(property));
  }
  var scrollStructure = null;
  function withScrollStructure(read) {
    const previous = scrollStructure;
    scrollStructure = previous !== null && previous !== void 0 ? previous : /* @__PURE__ */ new WeakMap();
    try {
      return read();
    } finally {
      scrollStructure = previous;
    }
  }
  function scrolls(el, style) {
    const decided = scrollStructure === null || scrollStructure === void 0 ? void 0 : scrollStructure.get(el);
    if (decided !== void 0)
      return decided;
    const scrolling = axisScrolls(style.overflowX) && el.scrollWidth > el.clientWidth + 1 || axisScrolls(style.overflowY) && el.scrollHeight > el.clientHeight + 1;
    scrollStructure === null || scrollStructure === void 0 ? void 0 : scrollStructure.set(el, scrolling);
    return scrolling;
  }
  function independentScrollContainers(element) {
    return [...planMemo$1("scrollContainers", element, () => readIndependentScrollContainers(element))];
  }
  function readIndependentScrollContainers(element) {
    const containers = [];
    let position = computedStyle(element).position;
    let node = composedParentElement(element);
    while (node) {
      const style = computedStyle(node);
      const contains2 = position === "fixed" ? establishesFixedContainingBlock(node) : position !== "absolute" || style.position !== "static" || establishesFixedContainingBlock(node);
      if (contains2) {
        if (node !== document.body && node !== document.documentElement && scrolls(node, style))
          containers.push(node);
        position = style.position;
      }
      node = composedParentElement(node);
    }
    return containers;
  }
  function establishesFixedContainingBlock(element) {
    const style = computedStyle(element);
    const active = (value) => value !== void 0 && value !== "" && value !== "none";
    const contain = new Set(style.contain.split(/\s+/).filter(Boolean));
    const willChange = new Set(style.willChange.split(",").map((value) => value.trim()).filter(Boolean));
    const individualTransform = ["translate", "scale", "rotate"].some((property) => propertyIsActive(style, property)) || willChange.has("transform");
    return active(style.transform) || individualTransform || active(style.perspective) || active(style.filter) || active(style.getPropertyValue("backdrop-filter")) || contain.has("layout") || contain.has("paint") || contain.has("strict") || contain.has("content") || style.contentVisibility === "auto" || style.contentVisibility === "hidden" || willChange.has("perspective") || willChange.has("filter");
  }
  function overflowClipShape(node, style, around) {
    var _a;
    const bounds = readBounds(node);
    const width = bounds.right - bounds.left;
    const height = bounds.bottom - bounds.top;
    const radii = (_a = cssCornerRadii(style, width, height)) !== null && _a !== void 0 ? _a : inscribedCornerRadii(style, width, height);
    const [borderTop, borderRight, borderBottom, borderLeft] = borderWidths(style);
    const innerRadii = insetRadii(radii, Math.min(borderTop, borderRight, borderBottom, borderLeft));
    const paintContains = clipsThroughPaintContainment(style);
    const hasRadii = innerRadii.some((radius) => radius > 0);
    const clipsX = paintContains || hasRadii || style.overflowX !== "visible";
    const clipsY = paintContains || hasRadii || style.overflowY !== "visible";
    const margin = overflowClipMargin(style);
    const left = bounds.left + borderLeft - margin;
    const top = bounds.top + borderTop - margin;
    return {
      x: clipsX ? left : Math.min(left, around.left),
      y: clipsY ? top : Math.min(top, around.top),
      w: clipsX ? Math.max(0, width - borderLeft - borderRight + 2 * margin) : Math.max(bounds.right, around.right) - Math.min(left, around.left),
      h: clipsY ? Math.max(0, height - borderTop - borderBottom + 2 * margin) : Math.max(bounds.bottom, around.bottom) - Math.min(top, around.top),
      r: margin > 0 ? innerRadii.map((radius) => radius > 0 ? radius + margin : 0) : innerRadii
    };
  }
  function overflowClipMargin(style) {
    var _a;
    const length = ((_a = style.getPropertyValue("overflow-clip-margin")) !== null && _a !== void 0 ? _a : "").match(/(-?[\d.]+)px/);
    return length ? Math.max(0, Number.parseFloat(length[1])) : 0;
  }
  function clipOpaqueShapeContains(node, style, rect) {
    const inner = { x: rect.left, y: rect.top, w: rect.right - rect.left, h: rect.bottom - rect.top };
    return opaqueContainsRect(overflowClipShape(node, style, rect), inner);
  }
  function clipPathShape(node, style) {
    var _a;
    const value = ((_a = style.clipPath) !== null && _a !== void 0 ? _a : "").trim();
    const match = value.match(/^(inset|circle|ellipse)\((.*)\)(?:\s+[a-z-]+)?$/);
    if (!match)
      return null;
    const bounds = readBounds(node);
    const width = bounds.right - bounds.left;
    const height = bounds.bottom - bounds.top;
    const length = (part, basis) => {
      var _a2;
      return (_a2 = cssLength(part !== null && part !== void 0 ? part : "0", basis)) !== null && _a2 !== void 0 ? _a2 : 0;
    };
    const [shape, args] = [match[1], match[2]];
    if (shape === "inset") {
      const [box, round] = args.split(/\s+round\s+/);
      const parts = box.trim().split(/\s+/);
      const [top, right = top, bottom = top, left = right] = parts;
      const t = length(top, height);
      const r = length(right, width);
      const b = length(bottom, height);
      const l = length(left, width);
      const w = Math.max(0, width - l - r);
      const h = Math.max(0, height - t - b);
      const radius2 = round ? length(round.trim().split(/\s+/)[0], Math.min(w, h)) : 0;
      return { x: bounds.left + l, y: bounds.top + t, w, h, r: fitRadii([radius2, radius2, radius2, radius2], w, h) };
    }
    const [size, at = "50% 50%"] = args.split(/\s+at\s+/);
    const [cx, cy = cx] = at.trim().split(/\s+/);
    const centreX = bounds.left + length(cx, width);
    const centreY = bounds.top + length(cy, height);
    const sizes = size.trim() === "" ? [] : size.trim().split(/\s+/);
    const side = (part, basis, near, far) => part === void 0 || part === "closest-side" ? Math.min(near, far) : part === "farthest-side" ? Math.max(near, far) : length(part, basis);
    const rx = shape === "circle" ? side(sizes[0], Math.hypot(width, height) / Math.SQRT2, Math.min(centreX - bounds.left, centreY - bounds.top), Math.min(bounds.right - centreX, bounds.bottom - centreY)) : side(sizes[0], width, centreX - bounds.left, bounds.right - centreX);
    const ry = shape === "circle" ? rx : side(sizes[1], height, centreY - bounds.top, bounds.bottom - centreY);
    const radius = Math.min(rx, ry);
    return { x: centreX - rx, y: centreY - ry, w: 2 * rx, h: 2 * ry, r: [radius, radius, radius, radius] };
  }
  function clipsOnlyOffscreen(node, style) {
    const root = document.scrollingElement;
    let fixed = false;
    for (let current = node; current && !fixed; current = composedParentElement(current)) {
      fixed = computedStyle(current).position === "fixed";
    }
    const still = fixed || !!root && root.scrollHeight <= root.clientHeight && root.scrollWidth <= root.clientWidth;
    if (!still || !(window.innerWidth > 0) || !(window.innerHeight > 0))
      return false;
    const screen = { left: 0, top: 0, right: window.innerWidth, bottom: window.innerHeight };
    return clipOpaqueShapeContains(node, style, screen);
  }
  function paddingBox(element) {
    const bounds = readBounds(element);
    const left = bounds.left + element.clientLeft;
    const top = bounds.top + element.clientTop;
    return {
      x: left,
      y: top,
      w: Math.min(element.clientWidth, bounds.width - element.clientLeft),
      h: Math.min(element.clientHeight, bounds.height - element.clientTop)
    };
  }
  function innerClip(node, style) {
    const bounds = readBounds(node);
    const radii = cssCornerRadii(style, bounds.width, bounds.height);
    if (radii === null)
      return null;
    const border = borderWidths(style);
    const [top, right, bottom, left] = border;
    return {
      x: bounds.left + left,
      y: bounds.top + top,
      w: Math.max(0, bounds.width - left - right),
      h: Math.max(0, bounds.height - top - bottom),
      r: insetRadii(radii, Math.max(...border))
    };
  }
  function sharedCorners(clip, port) {
    const near = (a, b) => Math.abs(a - b) <= 0.5;
    const left = near(clip.x, port.x);
    const top = near(clip.y, port.y);
    const right = near(clip.x + clip.w, port.x + port.w);
    const bottom = near(clip.y + clip.h, port.y + port.h);
    return [left && top, right && top, right && bottom, left && bottom];
  }
  function inheritedCornerRadii(element, port) {
    const radii = [0, 0, 0, 0];
    let node = composedParentElement(element);
    for (let depth = 0; node && depth < 16; depth++, node = composedParentElement(node)) {
      if (node === document.documentElement || node === document.body)
        break;
      const style = computedStyle(node);
      if (!clipsOverflow(style) && !clipsThroughPaintContainment(style))
        continue;
      if (node.scrollWidth > node.clientWidth + 1 || node.scrollHeight > node.clientHeight + 1)
        break;
      const clip = innerClip(node, style);
      if (!(clip === null || clip === void 0 ? void 0 : clip.r))
        break;
      const shared = sharedCorners(clip, port);
      if (!shared.some(Boolean))
        break;
      shared.forEach((corner, index) => {
        var _a, _b;
        if (corner)
          radii[index] = Math.max(radii[index], (_b = (_a = clip.r) === null || _a === void 0 ? void 0 : _a[index]) !== null && _b !== void 0 ? _b : 0);
      });
    }
    return fitRadii(radii, port.w, port.h);
  }
  function roundsScrollport(node, style, port) {
    const clip = innerClip(node, style);
    if (!(clip === null || clip === void 0 ? void 0 : clip.r))
      return false;
    const shared = sharedCorners(clip, port);
    const [topLeft, topRight, bottomRight, bottomLeft] = clip.r.map((radius, index) => shared[index] ? 0 : radius);
    const radii = [topLeft, topRight, bottomRight, bottomLeft];
    return opaqueContainsRect(Object.assign(Object.assign({}, clip), { r: radii }), port);
  }
  var alphas = /* @__PURE__ */ new Map();
  var ALPHAS_KEPT = 512;
  function colorAlpha(value) {
    const known = alphas.get(value);
    if (known !== void 0)
      return known;
    const alpha = readColorAlpha(value);
    if (alphas.size >= ALPHAS_KEPT)
      alphas.clear();
    alphas.set(value, alpha);
    return alpha;
  }
  function readColorAlpha(value) {
    var _a, _b;
    const color = value.trim().toLowerCase();
    if (color === "transparent")
      return 0;
    const body = (_a = color.match(/^[a-z]+\((.*)\)$/)) === null || _a === void 0 ? void 0 : _a[1];
    if (!body)
      return null;
    const slashAlpha = (_b = body.match(/\/\s*([+-]?(?:\d+\.?\d*|\.\d+)%?)(?:\s|$)/)) === null || _b === void 0 ? void 0 : _b[1];
    const commaParts = body.split(",").map((part) => part.trim());
    const alpha = slashAlpha !== null && slashAlpha !== void 0 ? slashAlpha : commaParts.length === 4 ? commaParts[3] : null;
    if (alpha === null)
      return 1;
    const parsed = Number.parseFloat(alpha);
    if (!Number.isFinite(parsed))
      return null;
    return Math.min(1, Math.max(0, alpha.endsWith("%") ? parsed / 100 : parsed));
  }
  function isTransparent(color) {
    return color === "transparent" || color === "rgba(0, 0, 0, 0)";
  }
  function parseRgba(value) {
    const match = value.trim().match(/^rgba?\(([^)]*)\)$/i);
    if (!match)
      return null;
    const parts = match[1].split(/[\s,/]+/).filter(Boolean).map(Number);
    if (parts.length < 3 || parts.some((part) => !Number.isFinite(part)))
      return null;
    const [red, green, blue, alpha = 1] = parts;
    return [red, green, blue, Math.min(1, Math.max(0, alpha))];
  }
  var colorProbe = null;
  function srgba(value) {
    const direct = parseRgba(value);
    if (direct)
      return direct;
    if (typeof document === "undefined" || typeof document.createElement !== "function")
      return null;
    if ((colorProbe === null || colorProbe === void 0 ? void 0 : colorProbe.document) !== document) {
      const canvas = document.createElement("canvas");
      canvas.width = 1;
      canvas.height = 1;
      colorProbe = { document, context: canvas.getContext("2d", { willReadFrequently: true }) };
    }
    const context = colorProbe.context;
    if (!context || typeof CSS !== "undefined" && !CSS.supports("color", value))
      return null;
    context.clearRect(0, 0, 1, 1);
    context.fillStyle = value;
    context.fillRect(0, 0, 1, 1);
    const [red, green, blue, alpha] = context.getImageData(0, 0, 1, 1).data;
    return [red, green, blue, alpha / 255];
  }
  function compositeColor(colors) {
    const alphas2 = colors.map(colorAlpha);
    if (alphas2.some((alpha2) => alpha2 === null))
      return null;
    const base = Math.max(0, alphas2.lastIndexOf(1));
    const shown = colors.slice(base).filter((_, index) => {
      var _a;
      return ((_a = alphas2[base + index]) !== null && _a !== void 0 ? _a : 0) > 0;
    });
    if (shown.length === 1 && colorAlpha(shown[0]) === 1)
      return shown[0];
    let result = [0, 0, 0, 0];
    for (const color of shown) {
      const top = srgba(color);
      if (!top)
        return null;
      const alpha2 = top[3] + result[3] * (1 - top[3]);
      if (alpha2 === 0)
        continue;
      const channel = (index) => (top[index] * top[3] + result[index] * result[3] * (1 - top[3])) / alpha2;
      result = [channel(0), channel(1), channel(2), alpha2];
    }
    const [red, green, blue, alpha] = result;
    const byte = (value) => Math.round(Math.min(255, Math.max(0, value)));
    return `rgba(${byte(red)}, ${byte(green)}, ${byte(blue)}, ${round2(alpha)})`;
  }
  function opaqueHexColor(value) {
    const color = srgba(value);
    if (!color || color[3] !== 1)
      return null;
    const channels = color.slice(0, 3).map((channel) => Math.round(channel));
    if (channels.some((channel) => channel < 0 || channel > 255))
      return null;
    return `#${channels.map((channel) => channel.toString(16).padStart(2, "0")).join("")}`;
  }
  var canvasProbe = null;
  function pageCanvasColor() {
    var _a, _b, _c;
    if (typeof getComputedStyle !== "function" || typeof matchMedia !== "function")
      return null;
    const root = document.documentElement;
    const rootStyle = getComputedStyle(root);
    const painted = [rootStyle, document.body ? getComputedStyle(document.body) : null].find((style) => {
      var _a2;
      return style && ((_a2 = colorAlpha(style.backgroundColor)) !== null && _a2 !== void 0 ? _a2 : 0) > 0;
    });
    if (painted)
      return opaqueHexColor(painted.backgroundColor);
    const meta = (_c = (_b = (_a = document.querySelector) === null || _a === void 0 ? void 0 : _a.call(document, 'meta[name="color-scheme"]')) === null || _b === void 0 ? void 0 : _b.content) !== null && _c !== void 0 ? _c : "";
    const key = `${rootStyle.colorScheme}|${meta}|${matchMedia("(prefers-color-scheme: dark)").matches}`;
    if ((canvasProbe === null || canvasProbe === void 0 ? void 0 : canvasProbe.key) !== key) {
      const probe = document.createElement("div");
      probe.style.cssText = "position:absolute;width:0;height:0;background-color:Canvas";
      root.append(probe);
      canvasProbe = { key, color: opaqueHexColor(getComputedStyle(probe).backgroundColor) };
      probe.remove();
    }
    return canvasProbe.color;
  }
  var NAMED_EASINGS = {
    ease: [0.25, 0.1, 0.25, 1],
    "ease-in": [0.42, 0, 1, 1],
    "ease-out": [0, 0, 0.58, 1],
    "ease-in-out": [0.42, 0, 0.58, 1]
  };
  function parseEasing(value) {
    var _a;
    const easing = (value !== null && value !== void 0 ? value : "linear").trim().toLowerCase();
    if (easing === "linear" || easing === "")
      return void 0;
    const named = NAMED_EASINGS[easing];
    if (named)
      return { bezier: named };
    if (easing === "step-start")
      return { steps: 1, jump: "start" };
    if (easing === "step-end")
      return { steps: 1, jump: "end" };
    const call = /^([a-z-]+)\((.*)\)$/.exec(easing);
    if (!call)
      return null;
    const args = call[2].split(",").map((arg) => arg.trim());
    if (call[1] === "cubic-bezier") {
      const points = args.map(Number);
      if (points.length !== 4 || !points.every(Number.isFinite) || points[0] < 0 || points[0] > 1)
        return null;
      if (points[2] < 0 || points[2] > 1)
        return null;
      return { bezier: [points[0], points[1], points[2], points[3]] };
    }
    if (call[1] === "steps") {
      const steps = Number(args[0]);
      const position = (_a = args[1]) !== null && _a !== void 0 ? _a : "end";
      const jump = {
        start: "start",
        "jump-start": "start",
        end: "end",
        "jump-end": "end",
        "jump-none": "none",
        "jump-both": "both"
      }[position];
      if (!Number.isInteger(steps) || steps < (jump === "none" ? 2 : 1) || !jump || args.length > 2)
        return null;
      return { steps, jump };
    }
    if (call[1] === "linear")
      return linearStops(args);
    return null;
  }
  function linearStops(args) {
    var _a, _b;
    var _c, _d;
    const stops = [];
    for (const arg of args) {
      const parts = arg.split(/\s+/);
      const output = Number(parts[0]);
      if (!Number.isFinite(output) || parts.length > 3)
        return null;
      const inputs = parts.slice(1).map((part) => part.endsWith("%") ? Number(part.slice(0, -1)) / 100 : Number.NaN);
      if (!inputs.every(Number.isFinite))
        return null;
      if (inputs.length === 0)
        stops.push({ output, input: null });
      for (const input of inputs)
        stops.push({ output, input });
    }
    if (stops.length < 2)
      return null;
    (_a = (_c = stops[0]).input) !== null && _a !== void 0 ? _a : _c.input = 0;
    (_b = (_d = stops[stops.length - 1]).input) !== null && _b !== void 0 ? _b : _d.input = 1;
    let largest = -Infinity;
    for (const stop of stops) {
      if (stop.input === null)
        continue;
      stop.input = Math.max(stop.input, largest);
      largest = stop.input;
    }
    for (let index = 1; index < stops.length; index++) {
      if (stops[index].input !== null)
        continue;
      let next = index;
      while (stops[next].input === null)
        next++;
      const from = stops[index - 1].input;
      const to = stops[next].input;
      for (let gap = index; gap < next; gap++) {
        stops[gap].input = from + (to - from) * (gap - index + 1) / (next - index + 1);
      }
    }
    return { points: stops.flatMap((stop) => [round4(stop.input), round4(stop.output)]) };
  }
  function resolveLength(value, size, pxScale = 1) {
    const tokens = value.match(/-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?(?:px|rem|%)?|[()+\-*/]|calc\(|[a-z-]+\(|\S/gi);
    if (!tokens)
      return null;
    let index = 0;
    const expression = () => {
      let left = term();
      while (left && (tokens[index] === "+" || tokens[index] === "-")) {
        const sign = tokens[index++] === "+" ? 1 : -1;
        const right = term();
        if (!right || right.number !== left.number)
          return null;
        left = { px: left.px + sign * right.px, fraction: left.fraction + sign * right.fraction, number: left.number };
      }
      return left;
    };
    const term = () => {
      let left = factor();
      while (left && (tokens[index] === "*" || tokens[index] === "/")) {
        const operator = tokens[index++];
        const right = factor();
        if (!right)
          return null;
        if (operator === "/") {
          if (!right.number || right.px === 0)
            return null;
          left = { px: left.px / right.px, fraction: left.fraction / right.px, number: left.number };
        } else if (right.number) {
          left = { px: left.px * right.px, fraction: left.fraction * right.px, number: left.number };
        } else if (left.number) {
          left = { px: right.px * left.px, fraction: right.fraction * left.px, number: false };
        } else {
          return null;
        }
      }
      return left;
    };
    const factor = () => {
      const token = tokens[index++];
      if (token === void 0)
        return null;
      if (token === "(" || token.toLowerCase() === "calc(") {
        const inner = expression();
        return tokens[index++] === ")" ? inner : null;
      }
      if (token === "-" && tokens[index] !== void 0) {
        const negated = factor();
        return negated && { px: -negated.px, fraction: -negated.fraction, number: negated.number };
      }
      const number = Number.parseFloat(token);
      if (!Number.isFinite(number))
        return null;
      if (token.endsWith("%"))
        return { px: 0, fraction: number / 100, number: false };
      if (token.toLowerCase().endsWith("px"))
        return { px: number * pxScale, fraction: 0, number: false };
      if (token.toLowerCase().endsWith("rem")) {
        const fontSize = Number.parseFloat(computedStyle(document.documentElement).fontSize);
        return Number.isFinite(fontSize) ? { px: number * fontSize, fraction: 0, number: false } : null;
      }
      return { px: number, fraction: 0, number: true };
    };
    const result = expression();
    if (!result || index !== tokens.length)
      return null;
    if (result.number && result.px !== 0)
      return null;
    return result.px + result.fraction * size;
  }
  function splitTopLevel(value, separator) {
    const parts = [];
    let depth = 0;
    let current = "";
    for (const character of value) {
      if (character === "(")
        depth++;
      if (character === ")")
        depth--;
      if (depth === 0 && separator.test(character)) {
        parts.push(current.trim());
        current = "";
      } else {
        current += character;
      }
    }
    parts.push(current.trim());
    return parts.filter(Boolean);
  }
  function translationOf(value, property, width, height, pxScale = 1) {
    const motion = transformOf(value, property, width, height, pxScale);
    return motion && motion.sx === 1 && motion.sy === 1 ? { x: motion.x, y: motion.y } : null;
  }
  function transformOf(value, property, width, height, pxScale = 1) {
    const text = value.trim();
    if (text === "" || text === "none")
      return { x: 0, y: 0, sx: 1, sy: 1 };
    const resolve = (length, size) => length === void 0 ? 0 : resolveLength(length, size, pxScale);
    if (property === "translate") {
      const parts = splitTopLevel(text, /\s/);
      if (parts.length > 3)
        return null;
      const x2 = resolve(parts[0], width);
      const y2 = resolve(parts[1], height);
      const z = parts[2] === void 0 ? 0 : resolve(parts[2], 0);
      return x2 === null || y2 === null || z === null ? null : { x: x2, y: y2, sx: 1, sy: 1 };
    }
    if (property === "scale") {
      const [sx2, sy2 = sx2, ...rest] = splitTopLevel(text, /\s/).map(scaleFactor);
      if (sx2 === null || sx2 === void 0 || sy2 === null || rest.length > 1 || rest.includes(null))
        return null;
      return { x: 0, y: 0, sx: sx2, sy: sy2 };
    }
    let x = 0;
    let y = 0;
    let sx = 1;
    let sy = 1;
    const functions = /([a-z0-9]+)\(((?:[^()]|\((?:[^()]|\([^()]*\))*\))*)\)/gi;
    let consumed = 0;
    for (let match = functions.exec(text); match; match = functions.exec(text)) {
      if (text.slice(consumed, match.index).trim() !== "")
        return null;
      consumed = match.index + match[0].length;
      const step = transformStep(match[1].toLowerCase(), splitTopLevel(match[2], /,/), resolve, width, height, pxScale);
      if (!step)
        return null;
      if ((step.dx !== 0 || step.dy !== 0) && (sx !== 1 || sy !== 1))
        return null;
      x += step.dx;
      y += step.dy;
      sx *= step.fx;
      sy *= step.fy;
    }
    if (text.slice(consumed).trim() !== "" || consumed === 0)
      return null;
    return { x, y, sx, sy };
  }
  function transformStep(name, args, resolve, width, height, pxScale) {
    const step = (dx = 0, dy = 0, fx = 1, fy = 1) => dx === null || dy === null || fx === null || fy === null ? null : { dx, dy, fx, fy };
    if (name === "translate" && args.length <= 2)
      return step(resolve(args[0], width), resolve(args[1], height));
    if (name === "translatex" && args.length === 1)
      return step(resolve(args[0], width));
    if (name === "translatey" && args.length === 1)
      return step(0, resolve(args[0], height));
    if (name === "translatez" && args.length === 1)
      return resolve(args[0], 0) === null ? null : step();
    if (name === "translate3d" && args.length === 3) {
      if (resolve(args[2], 0) === null)
        return null;
      return step(resolve(args[0], width), resolve(args[1], height));
    }
    if (name === "scale" && args.length <= 2 || name === "scale3d" && args.length === 3) {
      if (name === "scale3d" && scaleFactor(args[2]) === null)
        return null;
      const fx = scaleFactor(args[0]);
      return step(0, 0, fx, name === "scale" && args.length === 1 ? fx : scaleFactor(args[1]));
    }
    if (name === "scalex" && args.length === 1)
      return step(0, 0, scaleFactor(args[0]));
    if (name === "scaley" && args.length === 1)
      return step(0, 0, 1, scaleFactor(args[0]));
    if (name === "matrix" || name === "matrix3d") {
      const values = args.map(Number);
      if (values.length !== (name === "matrix" ? 6 : 16) || !values.every(Number.isFinite))
        return null;
      const offDiagonal = name === "matrix" ? [1, 2] : [1, 2, 3, 4, 6, 7, 8, 9, 11];
      if (offDiagonal.some((entryIndex) => Math.abs(values[entryIndex]) > 1e-6))
        return null;
      if (name === "matrix3d" && Math.abs(values[15] - 1) > 1e-6)
        return null;
      return name === "matrix" ? step(values[4] * pxScale, values[5] * pxScale, values[0], values[3]) : step(values[12] * pxScale, values[13] * pxScale, values[0], values[5]);
    }
    return null;
  }
  function scaleFactor(value) {
    if (value === void 0)
      return null;
    const text = value.trim();
    const number = Number.parseFloat(text);
    if (!Number.isFinite(number) || !/^-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?%?$/i.test(text))
      return null;
    return text.endsWith("%") ? number / 100 : number;
  }
  var nearZero = (value) => Math.abs(value) < 1e-5;
  var nearOne = (value) => Math.abs(value - 1) < 1e-5;
  var IDENTITY = [1, 0, 0, 1];
  function multiply$1([a1, b1, c1, d1], [a2, b2, c2, d2]) {
    return [a1 * a2 + c1 * b2, b1 * a2 + d1 * b2, a1 * c2 + c1 * d2, b1 * c2 + d1 * d2];
  }
  function applyLinear([a, b, c, d], x, y) {
    return [a * x + c * y, b * x + d * y];
  }
  function invertLinear([a, b, c, d]) {
    const determinant = a * d - b * c;
    return determinant === 0 ? null : [d / determinant, -b / determinant, -c / determinant, a / determinant];
  }
  function isAxisAligned([, b, c]) {
    return nearZero(b) && nearZero(c);
  }
  function isIdentity$1(linear) {
    return isAxisAligned(linear) && nearOne(linear[0]) && nearOne(linear[3]);
  }
  function scaleOf([a, b, c, d]) {
    return [round4(Math.hypot(a, b)), round4(Math.hypot(c, d))];
  }
  function transformLinear(transform) {
    const match = transform.match(/^matrix(3d)?\(([^)]+)\)$/);
    if (!match)
      return IDENTITY;
    const values = match[2].split(",").map((value) => Number(value.trim()));
    if (!values.every(Number.isFinite))
      return IDENTITY;
    if (!match[1] && values.length === 6)
      return [values[0], values[1], values[2], values[3]];
    if (match[1] && values.length === 16)
      return [values[0], values[1], values[4], values[5]];
    return IDENTITY;
  }
  function scaleLinear(style) {
    const value = style.getPropertyValue("scale").trim();
    if (value === "" || value === "none")
      return IDENTITY;
    const [x, y = x] = value.split(/\s+/).map(scaleFactor);
    return x === null || y === null || x === void 0 ? IDENTITY : [x, 0, 0, y];
  }
  var ANGLE_UNITS = { deg: 1, rad: 180 / Math.PI, grad: 0.9, turn: 360 };
  function degrees(value) {
    var _a;
    const unit = value.match(/^([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)(deg|rad|grad|turn)?$/i);
    return unit ? Number(unit[1]) * ANGLE_UNITS[((_a = unit[2]) !== null && _a !== void 0 ? _a : "deg").toLowerCase()] : null;
  }
  function rotateLinear(style) {
    var _a;
    const value = style.getPropertyValue("rotate").trim();
    if (value === "" || value === "none")
      return IDENTITY;
    const parts = value.split(/\s+/);
    const turn = degrees((_a = parts[parts.length - 1]) !== null && _a !== void 0 ? _a : "");
    if (turn === null)
      return IDENTITY;
    const angle = turn * Math.PI / 180;
    const named = { x: [1, 0, 0], y: [0, 1, 0], z: [0, 0, 1] };
    const axis = parts.length === 1 ? named.z : parts.length === 2 ? named[parts[0].toLowerCase()] : parts.slice(0, 3).map(Number);
    const length = axis ? Math.hypot(...axis) : 0;
    if (!axis || !(length > 0))
      return IDENTITY;
    const [x, y, z] = axis.map((component) => component / length);
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    const t = 1 - cos;
    return [t * x * x + cos, t * x * y + z * sin, t * x * y - z * sin, t * y * y + cos];
  }
  function offsetRotateLinear(style) {
    var _a;
    const path = style.getPropertyValue("offset-path").trim();
    if (path === "" || path === "none")
      return IDENTITY;
    let turn = 0;
    for (const part of (style.getPropertyValue("offset-rotate").trim() || "auto").split(/\s+/)) {
      if (part === "auto" || part === "reverse")
        turn += pathDirection(path, style) + (part === "reverse" ? 180 : 0);
      else
        turn += (_a = degrees(part)) !== null && _a !== void 0 ? _a : 0;
    }
    const angle = turn * Math.PI / 180;
    return [Math.cos(angle), Math.sin(angle), -Math.sin(angle), Math.cos(angle)];
  }
  function pathDirection(path, style) {
    var _a, _b;
    const ray = path.match(/^ray\(\s*(\S+)/);
    if (ray)
      return ((_a = degrees(ray[1])) !== null && _a !== void 0 ? _a : 90) - 90;
    const data = (_b = path.match(/^path\((?:\s*(?:nonzero|evenodd)\s*,)?\s*(["'])([^]*)\1\s*\)$/)) === null || _b === void 0 ? void 0 : _b[2];
    if (!data)
      return 0;
    const line = document.createElementNS("http://www.w3.org/2000/svg", "path");
    line.setAttribute("d", data);
    const length = line.getTotalLength();
    if (!(length > 0))
      return 0;
    const distance = style.getPropertyValue("offset-distance").trim();
    const along = distance.endsWith("%") ? Number.parseFloat(distance) / 100 * length : Number.parseFloat(distance) || 0;
    const at = Math.min(Math.max(along, 0), length);
    const step = Math.min(0.5, length / 2);
    const from = line.getPointAtLength(Math.max(0, at - step));
    const to = line.getPointAtLength(Math.min(length, at + step));
    return Math.atan2(to.y - from.y, to.x - from.x) * 180 / Math.PI;
  }
  function ownLinear(style) {
    return multiply$1(offsetRotateLinear(style), multiply$1(rotateLinear(style), multiply$1(scaleLinear(style), transformLinear(style.transform))));
  }
  function drawnLinear(el) {
    return composedLinear(el).map(round4);
  }
  function composedLinear(el) {
    return planMemo$1("composedLinear", el, () => {
      const parent = composedParentElement(el);
      const own = ownLinear(computedStyle(el));
      return parent ? multiply$1(composedLinear(parent), own) : own;
    });
  }
  function inPerspective(style, parent) {
    var _a;
    const match = style.transform.match(/^matrix3d\(([^)]+)\)$/);
    const values = match ? match[1].split(",").map((value) => Number(value.trim())) : null;
    if (values && [3, 7, 11].some((index) => !nearZero(values[index])))
      return true;
    const perspective = (_a = parent === null || parent === void 0 ? void 0 : parent.getPropertyValue("perspective").trim()) !== null && _a !== void 0 ? _a : "none";
    if (perspective === "" || perspective === "none")
      return false;
    const rotate = style.getPropertyValue("rotate").trim().split(/\s+/);
    const turnsInDepth = rotate.length > 1 && rotate[0].toLowerCase() !== "z";
    return turnsInDepth || !!values && [2, 6, 8, 9].some((index) => !nearZero(values[index]));
  }
  function translatesInPlane(style) {
    const value = style.getPropertyValue("translate").trim();
    if (value === "" || value === "none")
      return true;
    const parts = value.split(/\s+/);
    if (parts.length <= 2)
      return true;
    return parts.length === 3 && /^[+-]?(?:0+(?:\.0*)?|\.(?:0+))(?:px)?$/i.test(parts[2]);
  }
  function hasMotionPath(style) {
    const offsetRotate = style.getPropertyValue("offset-rotate").trim();
    const defaultOffsetRotate = offsetRotate === "" || offsetRotate === "auto" || offsetRotate === "auto 0deg";
    return propertyIsActive(style, "offset-path") || !defaultOffsetRotate;
  }
  function isZoomed(style) {
    const zoom = style.getPropertyValue("zoom").trim();
    return zoom !== "" && zoom !== "1" && zoom !== "normal";
  }
  function onlyTranslates(style) {
    return isIdentity$1(ownLinear(style)) && isPlaneTranslation(style.transform) && translatesInPlane(style) && !hasMotionPath(style) && !isZoomed(style);
  }
  function isPlaneTranslation(transform) {
    const match = transform.match(/^matrix3d\(([^)]+)\)$/);
    if (!match)
      return true;
    const values = match[1].split(",").map((value) => Number(value.trim()));
    return values.length === 16 && [2, 3, 6, 7, 8, 9, 11, 14].every((index) => nearZero(values[index])) && nearOne(values[10]) && nearOne(values[15]);
  }
  function hasRootContainment(style) {
    return propertyIsActive(style, "contain") || propertyIsActive(style, "content-visibility", "visible") || propertyIsActive(style, "container-type", "normal");
  }
  function hasBackgroundImage(style) {
    return style.backgroundImage !== "" && style.backgroundImage !== "none";
  }
  function isViewportRootElement(node, style) {
    return node === document.documentElement || node === document.body && !hasRootContainment(style) && !hasRootContainment(computedStyle(document.documentElement));
  }
  function bodyBackgroundPropagates() {
    const root = document.documentElement;
    const body = document.body;
    if (!body || body.parentElement !== root)
      return false;
    const rootStyle = computedStyle(root);
    if (hasBackgroundImage(rootStyle) || colorAlpha(rootStyle.backgroundColor) !== 0)
      return false;
    return !hasRootContainment(rootStyle) && !hasRootContainment(computedStyle(body));
  }
  function separableBackgroundPaint(style) {
    const image = style.backgroundImage.trim() || "none";
    const alpha = colorAlpha(style.backgroundColor);
    if ((alpha === null || alpha === 0) && image === "none")
      return null;
    const imageIsPortable = image === "none" || !/(?:url|image-set|cross-fade|element|paint)\s*\(/i.test(image) && /(?:repeating-)?(?:linear|radial|conic)-gradient\s*\(/i.test(image);
    const layers = (value) => value.split(",").map((layer) => layer.trim());
    if (!imageIsPortable || layers(style.backgroundClip).some((value) => value !== "border-box") || layers(style.backgroundOrigin).some((value) => value !== "padding-box") || layers(style.backgroundAttachment).some((value) => value !== "scroll") || layers(style.backgroundBlendMode).some((value) => (value || "normal") !== "normal")) {
      return null;
    }
    return {
      color: style.backgroundColor,
      image,
      size: style.backgroundSize,
      position: style.backgroundPosition,
      repeat: style.backgroundRepeat,
      origin: style.backgroundOrigin,
      clip: style.backgroundClip,
      attachment: style.backgroundAttachment,
      blendMode: style.backgroundBlendMode,
      borderWidths: [style.borderTopWidth, style.borderRightWidth, style.borderBottomWidth, style.borderLeftWidth]
    };
  }
  function backgroundColorClip(style) {
    var _a;
    const clips = style.backgroundClip.split(",").map((value) => value.trim()).filter(Boolean);
    return (_a = clips[clips.length - 1]) !== null && _a !== void 0 ? _a : "border-box";
  }
  function hasVisiblePseudoElement(el, includeTranslucentFills = false) {
    return ["::before", "::after"].some((pseudo) => pseudoPaints(computedStyle(el, pseudo), includeTranslucentFills));
  }
  function pseudoPaints(style, includeTranslucentFills = false) {
    var _a, _b, _c;
    const content = ((_a = style.content) !== null && _a !== void 0 ? _a : "").trim();
    if (content === "" || content === "none" || content === "normal" || style.display === "none" || style.visibility === "hidden" || Number.parseFloat(style.opacity) === 0) {
      return false;
    }
    if (content !== '""' && content !== "''")
      return true;
    const fill = style.backgroundColor === "" ? 0 : (_b = colorAlpha(style.backgroundColor)) !== null && _b !== void 0 ? _b : 1;
    return ((_c = style.display) !== null && _c !== void 0 ? _c : "").includes("list-item") || (includeTranslucentFills ? fill > 0 : fill === 1) || hasBackgroundImage(style) || insetShadow(style) || style.borderImageSource != null && style.borderImageSource !== "" && style.borderImageSource !== "none" || propertyIsActive(style, "filter") || hasBackdropFilter(style) || borderWidths(style).some((width) => width > 0);
  }
  function insetShadow(style) {
    var _a;
    return /\binset\b/.test((_a = style.boxShadow) !== null && _a !== void 0 ? _a : "");
  }
  function hasOuterDecoration(style) {
    var _a;
    const shadows = ((_a = style.boxShadow) !== null && _a !== void 0 ? _a : "").split(/,(?![^(]*\))/);
    return shadows.some((shadow) => shadow.trim() !== "" && shadow.trim() !== "none" && !/\binset\b/.test(shadow)) || style.outlineStyle !== "" && style.outlineStyle !== "none" && Number.parseFloat(style.outlineWidth) > 0;
  }
  var paintedElementNames = /* @__PURE__ */ new Set(["BUTTON", "CANVAS", "IFRAME", "IMG", "INPUT", "SELECT", "TEXTAREA", "VIDEO"]);
  function hasSparsePaint(el, style) {
    return readStyleFact("sparsePaint", style, () => {
      var _a;
      if (paintedElementNames.has(el.tagName))
        return true;
      if (Array.from(el.childNodes).some((node) => {
        var _a2, _b;
        return node.nodeType === Node.TEXT_NODE && ((_b = (_a2 = node.textContent) === null || _a2 === void 0 ? void 0 : _a2.trim().length) !== null && _b !== void 0 ? _b : 0) > 0;
      }) && ((_a = colorAlpha(style.color)) !== null && _a !== void 0 ? _a : 0) > 0) {
        return true;
      }
      if (Array.from(el.children).some((child) => ["CANVAS", "IFRAME", "IMG", "SVG", "VIDEO"].includes(child.tagName))) {
        return true;
      }
      const hasBorder = [
        [style.borderTopWidth, style.borderTopColor],
        [style.borderRightWidth, style.borderRightColor],
        [style.borderBottomWidth, style.borderBottomColor],
        [style.borderLeftWidth, style.borderLeftColor]
      ].some(([width, color]) => {
        var _a2;
        return Number.parseFloat(width) > 0 && ((_a2 = colorAlpha(color)) !== null && _a2 !== void 0 ? _a2 : 0) > 0;
      });
      return hasBorder || hasVisiblePseudoElement(el) || insetShadow(style) || hasTextShadow(style);
    });
  }
  function isTranslucentFill(el, fadedByNative = false) {
    var _a;
    const style = computedStyle(el);
    const alpha = ((_a = colorAlpha(style.backgroundColor)) !== null && _a !== void 0 ? _a : 0) * (fadedByNative ? 1 : Number.parseFloat(style.opacity));
    return alpha < 1 && style.backgroundImage === "none" && el.children.length === 0 && !hasSparsePaint(el, style);
  }
  function paintEscapesBorderBox(el) {
    const style = computedStyle(el);
    if (style.position !== "static" && style.overflowX !== "visible" && style.overflowY !== "visible") {
      return propertyIsActive(style, "filter") || ["::before", "::after"].some((pseudo) => computedStyle(el, pseudo).position === "fixed");
    }
    return hasPaintOutsideBorderBox(el, style) || overflowPaintEscapes(el, style);
  }
  function hasPaintOutsideBorderBox(el, style) {
    return hasTextShadow(style) || pseudoPaintEscapes(el);
  }
  function overflowPaintEscapes(el, style) {
    const ownOutsetPaint = hasTextShadow(style) || propertyIsActive(style, "filter");
    return ownOutsetPaint || overflowsVisibly(el, style.overflowX === "visible", style.overflowY === "visible") && contentLeavesBox(el);
  }
  function styleEscapesBorderBox(el, style) {
    return hasTextShadow(style) || propertyIsActive(style, "filter") || pseudoPaintEscapes(el);
  }
  function overflowsVisibly(el, visibleX, visibleY) {
    return visibleX && el.scrollWidth > el.clientWidth + 1 || visibleY && el.scrollHeight > el.clientHeight + 1;
  }
  function contentLeavesBox(el) {
    if (typeof document.createRange !== "function")
      return true;
    const box = readBounds(el);
    const leaves = (rect) => rect.width > 0 && rect.height > 0 && (rect.left < box.left - 1 || rect.top < box.top - 1 || rect.right > box.right + 1 || rect.bottom > box.bottom + 1);
    const range = document.createRange();
    const pending = Array.from(el.childNodes);
    for (let walked = 0; pending.length > 0; walked += 1) {
      if (walked === 256)
        return true;
      const node = pending.pop();
      if (node.nodeType === Node.TEXT_NODE) {
        range.selectNodeContents(node);
        if (leaves(readBounds(el, range.getBoundingClientRect())))
          return true;
      } else if (node instanceof HTMLElement) {
        if (node.shadowRoot || leaves(readBounds(node)))
          return true;
        pending.push(...Array.from(node.childNodes));
      }
    }
    return false;
  }
  var pseudoEscapes = /* @__PURE__ */ new WeakMap();
  function forgetPseudoPaint(element) {
    if (element)
      pseudoEscapes.delete(element);
    else
      pseudoEscapes = /* @__PURE__ */ new WeakMap();
  }
  function pseudoPaintEscapes(el) {
    const known = pseudoEscapes.get(el);
    if (known !== void 0)
      return known;
    const escapes = ["::before", "::after"].some((pseudo) => {
      var _a;
      const style = computedStyle(el, pseudo);
      if (!pseudoPaints(style))
        return false;
      const margins = [style.marginTop, style.marginRight, style.marginBottom, style.marginLeft];
      return (style.position || "static") !== "static" || ((_a = style.display) !== null && _a !== void 0 ? _a : "").includes("list-item") || margins.some((margin) => Number.parseFloat(margin !== null && margin !== void 0 ? margin : "") < 0) || propertyIsActive(style, "transform") || propertyIsActive(style, "translate") || propertyIsActive(style, "filter") || style.textShadow !== void 0 && hasTextShadow(style) || hasOuterDecoration(style);
    });
    pseudoEscapes.set(el, escapes);
    return escapes;
  }
  var COLOR_STOP = /^([a-z-]+\([^()]*\)|#[\da-f]+|[a-z]+)(?:\s+(.+))?$/i;
  function soleLinearGradient(style) {
    var _a;
    const image = style.backgroundImage.trim();
    return splitTopLevel(image, /,/).length === 1 ? (_a = image.match(/^linear-gradient\((.*)\)$/)) === null || _a === void 0 ? void 0 : _a[1] : void 0;
  }
  function downwardStops(body) {
    var _a;
    const stops = splitTopLevel(body, /,/);
    if (/^(to bottom|180deg)$/.test((_a = stops[0]) !== null && _a !== void 0 ? _a : ""))
      stops.shift();
    return stops;
  }
  function opaqueGradientDepth(el, height) {
    var _a;
    const positions = opaqueGradientStops(el);
    if (positions === null)
      return null;
    let depth = 0;
    for (const position of positions)
      depth = Math.max(depth, (_a = resolveLength(position, height)) !== null && _a !== void 0 ? _a : 0);
    return depth > 0 ? Math.min(depth, height) : null;
  }
  function opaqueGradientStops(el) {
    const style = computedStyle(el);
    const body = soleLinearGradient(style);
    if (!body || colorAlpha(style.backgroundColor) !== 0 || backgroundColorClip(style) !== "border-box" || style.backgroundSize.trim() !== "auto" || !["0% 0%", "0px 0px", "left top"].includes(style.backgroundPosition.trim()) || borderWidths(style).some((width) => width !== 0) || hasPaintOutsideBorderBox(el, style)) {
      return null;
    }
    const positions = [];
    for (const stop of downwardStops(body)) {
      const match = stop.match(COLOR_STOP);
      if (!match || colorAlpha(match[1]) !== 1)
        break;
      if (match[2] === void 0)
        continue;
      if (resolveLength(match[2], 100) === null)
        return null;
      positions.push(match[2]);
    }
    return positions.length > 0 ? positions : null;
  }
  function alphaGradientStops(el, height) {
    var _a, _b, _c, _d;
    if (opaqueGradientDepth(el, height) === null)
      return null;
    const style = computedStyle(el);
    if (style.backgroundOrigin !== "padding-box" || style.backgroundAttachment !== "scroll" || style.backgroundBlendMode !== "normal")
      return null;
    const body = soleLinearGradient(style);
    if (!body)
      return null;
    const parts = downwardStops(body);
    const stops = [];
    for (const [index, part] of parts.entries()) {
      const match = part.match(COLOR_STOP);
      if (!match)
        return null;
      let position;
      if (match[2] !== void 0)
        position = resolveLength(match[2], height);
      else if (index === 0)
        position = 0;
      else if (index === parts.length - 1)
        position = height;
      else
        position = null;
      if (position === null || position < 0 || position > height || position / height < ((_b = (_a = stops[stops.length - 1]) === null || _a === void 0 ? void 0 : _a.offset) !== null && _b !== void 0 ? _b : 0))
        return null;
      stops.push({ color: match[1], offset: position / height });
    }
    if (((_c = stops[0]) === null || _c === void 0 ? void 0 : _c.offset) > 0)
      stops.unshift(Object.assign(Object.assign({}, stops[0]), { offset: 0 }));
    if (((_d = stops[stops.length - 1]) === null || _d === void 0 ? void 0 : _d.offset) !== 1 || stops.length < 2 || stops.length > 8)
      return null;
    return stops;
  }
  function fadesIn(element) {
    if (typeof element.getAnimations !== "function")
      return false;
    return element.getAnimations().some((animation) => {
      if (animation.playState === "finished" || animation.playState === "idle")
        return false;
      const effect = animation.effect;
      const frames = typeof (effect === null || effect === void 0 ? void 0 : effect.getKeyframes) === "function" ? effect.getKeyframes() : [];
      return frames.some((frame) => frame.opacity !== void 0 && Number.parseFloat(String(frame.opacity)) > 0);
    });
  }
  function inheritedOpacity(el, skip = /* @__PURE__ */ new Set()) {
    let opacity = 1;
    for (let node = el; node; node = composedParentElement(node)) {
      if (skip.has(node))
        continue;
      const value = Number.parseFloat(computedStyle(node).opacity);
      if (Number.isFinite(value))
        opacity *= value;
    }
    return opacity;
  }
  function hasAncestorBackdropFilter(el) {
    for (let node = composedParentElement(el); node; node = composedParentElement(node)) {
      if (hasBackdropFilter(computedStyle(node)))
        return true;
    }
    return false;
  }
  function auditIslandComposition(el, modeledScrollContainers = []) {
    var _a;
    const scrollers = new Set(modeledScrollContainers);
    const islandRect = readBounds(el);
    const clips = [];
    const approximations = /* @__PURE__ */ new Set();
    let scrollClip = null;
    for (let node = el; node; node = composedParentElement(node)) {
      const style = computedStyle(node);
      if (Number.parseFloat(style.opacity) === 0 && !fadesIn(node))
        return { transparent: true, clips: [], approximations: [] };
      const parent = composedParentElement(node);
      if (hasDetachedEffect(style) || !runtimeOwnsMask(node, style) && (propertyIsActive(style, "mask-image") || propertyIsActive(style, "-webkit-mask-image")))
        approximations.add("effects");
      if (inPerspective(style, parent ? computedStyle(parent) : null))
        approximations.add("perspective");
      const isViewportRoot = isViewportRootElement(node, style);
      const overflowClips = clipsOverflow(style);
      const paintContains = clipsThroughPaintContainment(style);
      const modeledScrollClip = scrollers.has(node) && (overflowClips || axisScrolls(style.overflowX) || axisScrolls(style.overflowY)) && !paintContains && !hasOverflowClipMargin(style);
      if (modeledScrollClip) {
        scrollClip = { bounds: readBounds(node), port: paddingBox(node), moves: false };
      } else if (scrollClip && (style.position === "fixed" || style.position === "sticky")) {
        scrollClip.moves = true;
      }
      if (node !== el && !isViewportRoot && (overflowClips || paintContains) && !modeledScrollClip && (hasOverflowClipMargin(style) || !clipHoldsIsland(node, style, islandRect, scrollClip))) {
        clips.push({ el: node, rect: overflowClipShape(node, style, islandRect) });
      }
      const clipPath = ((_a = style.clipPath) !== null && _a !== void 0 ? _a : "").trim();
      if (clipPath !== "" && clipPath !== "none" && !runtimeOwnsClip(node, style)) {
        const shape = clipPathShape(node, style);
        if (shape)
          clips.push({ el: node, rect: shape });
        if (!shape || clipPath.startsWith("ellipse") && Math.abs(shape.w - shape.h) > 0.5)
          approximations.add("clip-shape");
      }
    }
    return { transparent: false, clips, approximations: [...approximations] };
  }
  function clipHoldsIsland(node, style, islandRect, scrollClip) {
    return clipOpaqueShapeContains(node, style, islandRect) || clipsOnlyOffscreen(node, style) || !!scrollClip && !scrollClip.moves && (clipOpaqueShapeContains(node, style, scrollClip.bounds) || roundsScrollport(node, style, scrollClip.port));
  }
  var geometryFacts = null;
  function geometryFact(check) {
    const value = check();
    geometryFacts === null || geometryFacts === void 0 ? void 0 : geometryFacts.push({ check, value });
    return value;
  }
  function recordGeometry(classify) {
    const previous = geometryFacts;
    const facts = [];
    geometryFacts = facts;
    try {
      return { value: classify(), facts };
    } finally {
      geometryFacts = previous;
      previous === null || previous === void 0 ? void 0 : previous.push(...facts);
    }
  }
  function geometryHolds(facts) {
    return facts.every((fact) => fact.check() === fact.value);
  }
  function auditWebLayerCutoutComposition(el, modeledScrollContainers = [], { backgroundOnly = false, allowViewportPosition = false } = {}) {
    return auditWebLayer(el, modeledScrollContainers, { backgroundOnly, allowViewportPosition, followSticky: false });
  }
  function auditWebPaintAboveUnderlay(el, modeledScrollContainers, allowViewportPosition, island) {
    return walkWebLayer(el, modeledScrollContainers, { backgroundOnly: true, allowViewportPosition, followSticky: false }, island);
  }
  function auditWebLayer(el, containers, audit) {
    var _a, _b;
    const successful = readMemo("successfulWebAudits", el, () => []);
    const reused = successful.find((entry) => entry.audit.backgroundOnly === audit.backgroundOnly && entry.audit.allowViewportPosition === audit.allowViewportPosition && entry.audit.followSticky === audit.followSticky && entry.containers.length === containers.length && entry.containers.every((container, index) => container === containers[index]));
    if (reused) {
      geometryFacts === null || geometryFacts === void 0 ? void 0 : geometryFacts.push(...reused.facts);
      return null;
    }
    const firstFact = (_a = geometryFacts === null || geometryFacts === void 0 ? void 0 : geometryFacts.length) !== null && _a !== void 0 ? _a : 0;
    const issue = walkWebLayer(el, containers, audit, null);
    if (issue === null) {
      successful.push({ containers: [...containers], audit, facts: (_b = geometryFacts === null || geometryFacts === void 0 ? void 0 : geometryFacts.slice(firstFact)) !== null && _b !== void 0 ? _b : [] });
    }
    return issue;
  }
  var TRANSLUCENT_LAYER = "translucent, filtered, blended, clipped, or masked web layers cannot use box-shaped native cutouts";
  function walkWebLayer(el, containers, audit, aboveIsland) {
    const scrollers = new Set(containers);
    let clipSource2 = el;
    let stickyAllowed = audit.followSticky;
    for (let node = el; node; node = composedParentElement(node)) {
      const style = computedStyle(node);
      if (style.position === "sticky" && stickyAllowed) {
        stickyAllowed = false;
      } else if (style.position === "sticky" || !audit.allowViewportPosition && style.position === "fixed") {
        return {
          reason: "fixed and sticky web layers cannot use document-space native cutouts",
          mayMoveWithoutRefresh: true
        };
      }
      if (aboveIsland === null && Number.parseFloat(style.opacity) !== 1 || readStyleFact("webCutoutEffects", style, () => hasDetachedEffect(style)) || !runtimeOwnsClip(node, style) && propertyIsActive(style, "clip-path") || !runtimeOwnsMask(node, style) && (propertyIsActive(style, "mask-image") || propertyIsActive(style, "-webkit-mask-image"))) {
        return { reason: TRANSLUCENT_LAYER, mayMoveWithoutRefresh: false };
      }
      if (!readStyleFact("webCutoutTransforms", style, () => onlyTranslates(style))) {
        return {
          reason: "opaque web surface coordinates are unsafe under 3D translation, scale, rotation, skew, perspective, motion paths, or zoom",
          mayMoveWithoutRefresh: false
        };
      }
      if (node === el && !(node === document.documentElement || node === document.body && bodyBackgroundPropagates()) && !audit.backgroundOnly && geometryFact(() => overflowPaintEscapes(el, computedStyle(el)))) {
        return {
          reason: "web surfaces with out-of-bounds paint or visible overflow cannot use a box-bounded cutout",
          mayMoveWithoutRefresh: false
        };
      }
      const paintContains = clipsThroughPaintContainment(style);
      if (node !== el && !isViewportRootElement(node, style) && (clipsOverflow(style) || paintContains) && !isModeledScrollClip(scrollers, node, style) && !(aboveIsland !== null && containsComposed(node, aboveIsland)) && (hasOverflowClipMargin(style) || !geometryFact(clipHoldsLayer(node, clipSource2)))) {
        return {
          reason: `opaque web surface coordinates are unsafe under a partially clipping ${paintContains ? "paint-containment" : "overflow"} ancestor`,
          mayMoveWithoutRefresh: false
        };
      }
      if (scrollers.has(node))
        clipSource2 = node;
    }
    return null;
  }
  function hasFilterOrBlend(style) {
    return propertyIsActive(style, "filter") || propertyIsActive(style, "mix-blend-mode", "normal");
  }
  function hasDetachedEffect(style) {
    return hasFilterOrBlend(style) || hasBackdropFilter(style);
  }
  function isModeledScrollClip(scrollers, node, style) {
    return scrollers.has(node) && clipsOverflow(style) && !clipsThroughPaintContainment(style) && !hasOverflowClipMargin(style);
  }
  function clipHoldsLayer(node, source) {
    return () => {
      const style = computedStyle(node);
      return clipOpaqueShapeContains(node, style, readBounds(source)) || clipsOnlyOffscreen(node, style);
    };
  }
  function automaticWebLayerCutoutIssue(el, modeledScrollContainer = null, allowViewportPosition = false, requireOpaqueBox = false, followSticky = false) {
    const style = computedStyle(el);
    const alpha = colorAlpha(style.backgroundColor);
    if ((alpha === 0 || alpha === null) && !hasBackgroundImage(style) && !hasSparsePaint(el, style))
      return void 0;
    const audit = () => auditWebLayer(el, modeledScrollContainer ? [modeledScrollContainer] : [], {
      backgroundOnly: false,
      allowViewportPosition,
      followSticky
    });
    const opaqueBorderBox = alpha === 1 && backgroundColorClip(style) === "border-box";
    if (requireOpaqueBox && (!opaqueBorderBox || hasPaintOutsideBorderBox(el, style))) {
      const opaqueGradient = !opaqueBorderBox && opaqueGradientStops(el) !== null && audit() === null;
      return Object.assign({ reason: "web paint above an overlay island must be fully opaque across its bounded box", mayMoveWithoutRefresh: false }, opaqueGradient ? { opaqueGradient: true } : {});
    }
    if (el.children.length > 0 && (!opaqueBorderBox || hasPaintOutsideBorderBox(el, style))) {
      return {
        reason: "sparse, translucent, or partially painted web content cannot use a box-shaped native cutout",
        mayMoveWithoutRefresh: false
      };
    }
    return audit();
  }
  var sceneReadScope = null;
  function sceneScope() {
    return sceneReadScope;
  }
  function withoutSceneReadScope(read) {
    const previous = sceneReadScope;
    sceneReadScope = null;
    try {
      return read();
    } finally {
      sceneReadScope = previous;
    }
  }
  function withSceneReadScope(read) {
    const previous = sceneReadScope;
    sceneReadScope = {
      ancestors: /* @__PURE__ */ new WeakMap(),
      visibility: /* @__PURE__ */ new WeakMap(),
      styleVisibility: /* @__PURE__ */ new WeakMap(),
      scrollports: /* @__PURE__ */ new WeakMap(),
      scrollOffsets: /* @__PURE__ */ new WeakMap(),
      horizontalTravel: /* @__PURE__ */ new WeakMap(),
      clippedBounds: /* @__PURE__ */ new WeakMap()
    };
    try {
      return withBoundsReadScope(() => withCompositionReadScope(read));
    } finally {
      sceneReadScope = previous;
    }
  }
  function isElementVisible(el) {
    const scope = sceneReadScope;
    if (!scope)
      return readElementVisibility(el);
    const cached = scope.visibility.get(el);
    if (cached !== void 0)
      return cached;
    const visible = readElementVisibility(el);
    scope.visibility.set(el, visible);
    return visible;
  }
  function styleVisibility(el) {
    var _a, _b;
    const cached = sceneReadScope === null || sceneReadScope === void 0 ? void 0 : sceneReadScope.styleVisibility.get(el);
    if (cached)
      return cached;
    const style = computedStyle(el);
    const parent = composedParentElement(el);
    const own = el.hidden || style.visibility === "hidden" || style.visibility === "collapse" || style.contentVisibility === "hidden" || Number.parseFloat(style.opacity) === 0 && !fadesIn(el);
    const above2 = own || !parent ? null : styleVisibility(parent);
    const result = {
      hidden: own || ((_a = above2 === null || above2 === void 0 ? void 0 : above2.hidden) !== null && _a !== void 0 ? _a : false),
      automatic: style.contentVisibility === "auto" || ((_b = above2 === null || above2 === void 0 ? void 0 : above2.automatic) !== null && _b !== void 0 ? _b : false)
    };
    sceneReadScope === null || sceneReadScope === void 0 ? void 0 : sceneReadScope.styleVisibility.set(el, result);
    return result;
  }
  function readElementVisibility(el) {
    if (!el.isConnected || el.hidden)
      return false;
    const visibilityProbe = el.checkVisibility;
    const probe = (options) => {
      try {
        return !!(visibilityProbe === null || visibilityProbe === void 0 ? void 0 : visibilityProbe.call(el, options));
      } catch (_a) {
        return false;
      }
    };
    if (typeof visibilityProbe === "function" ? !probe() : el.getClientRects().length === 0)
      return false;
    const { hidden: hidden2, automatic } = styleVisibility(el);
    return !hidden2 && (!automatic || probe({ contentVisibilityAuto: true }));
  }
  function isViewportFixed(element) {
    let ancestor = composedParentElement(element);
    while (ancestor && ancestor !== document.documentElement) {
      if (establishesFixedContainingBlock(ancestor))
        return false;
      ancestor = composedParentElement(ancestor);
    }
    return true;
  }
  function fixedOrStickyAncestor(el) {
    return planMemo$1("positionedAncestor", el, () => {
      const position = computedStyle(el).position;
      if (position === "fixed" || position === "sticky") {
        return { element: el, position, viewportFixed: position === "fixed" && isViewportFixed(el) };
      }
      const parent = composedParentElement(el);
      return parent ? fixedOrStickyAncestor(parent) : null;
    });
  }
  function rendered(element) {
    let at = element;
    while (at && typeof at.checkVisibility === "function") {
      if (at.checkVisibility())
        return true;
      if (computedStyle(at).display !== "contents")
        return false;
      at = at.parentElement;
    }
    return true;
  }
  function inertAncestor(el) {
    let current = el;
    while (current) {
      if (current.inert || current.hasAttribute("inert"))
        return current;
      current = composedParentElement(current);
    }
    return null;
  }
  function composedAncestry(element) {
    const cached = sceneReadScope === null || sceneReadScope === void 0 ? void 0 : sceneReadScope.ancestors.get(element);
    if (cached)
      return cached;
    const visited = /* @__PURE__ */ new Set();
    let current = element;
    while (current && !visited.has(current)) {
      visited.add(current);
      current = composedParentElement(current);
    }
    sceneReadScope === null || sceneReadScope === void 0 ? void 0 : sceneReadScope.ancestors.set(element, visited);
    return visited;
  }
  function isComposedAncestor(ancestor, element) {
    if (sceneReadScope)
      return composedAncestry(element).has(ancestor);
    const visited = /* @__PURE__ */ new Set();
    let current = element;
    while (current && !visited.has(current)) {
      if (current === ancestor)
        return true;
      visited.add(current);
      current = composedParentElement(current);
    }
    return false;
  }
  function hasComposedAncestorIn(element, ancestors) {
    for (const ancestor of composedAncestry(element)) {
      if (ancestors.has(ancestor))
        return true;
    }
    return false;
  }
  function zIndex(el) {
    const value = Number.parseInt(computedStyle(el).zIndex, 10);
    return Number.isFinite(value) ? value : 0;
  }
  function descendantsOf(root) {
    var _a, _b;
    if (typeof root.querySelectorAll === "function")
      return root.querySelectorAll("*");
    const found = [];
    const pending = Array.from((_a = root.children) !== null && _a !== void 0 ? _a : []);
    while (pending.length > 0) {
      const element = pending.pop();
      found.push(element);
      pending.push(...Array.from((_b = element.children) !== null && _b !== void 0 ? _b : []));
    }
    return found;
  }
  function outermost(roots) {
    const unique = Array.from(new Set(roots));
    return unique.filter((root) => !unique.some((other) => {
      var _a;
      return other !== root && ((_a = other.contains) === null || _a === void 0 ? void 0 : _a.call(other, root));
    }));
  }
  function modalBackdrops() {
    return Array.from(document.querySelectorAll("dialog")).filter((dialog) => {
      try {
        return dialog.matches(":modal");
      } catch (_a) {
        return false;
      }
    }).map((dialog) => ({ dialog, color: srgba(getComputedStyle(dialog, "::backdrop").backgroundColor) }));
  }
  function sameBox(left, right) {
    return left !== null && right !== null && Math.abs(left.x - right.x) < 0.5 && Math.abs(left.y - right.y) < 0.5 && Math.abs(left.w - right.w) < 0.5 && Math.abs(left.h - right.h) < 0.5;
  }
  var MAX_TRANSITION_TAG_LENGTH = 128;
  function normalizedTransitionTag(value) {
    const trimmed = value === null || value === void 0 ? void 0 : value.trim();
    return trimmed && trimmed.length <= MAX_TRANSITION_TAG_LENGTH ? trimmed : void 0;
  }
  function elementTransitionTag(el) {
    return normalizedTransitionTag(el.getAttribute("transition-tag"));
  }
  function directTextIntersects(element, rect) {
    var _a;
    for (const node of element.childNodes) {
      if (node.nodeType !== Node.TEXT_NODE || !((_a = node.textContent) === null || _a === void 0 ? void 0 : _a.trim()))
        continue;
      const range = document.createRange();
      range.selectNodeContents(node);
      for (const bounds of range.getClientRects()) {
        if (intersects(rect, clientToDocument(bounds))) {
          range.detach();
          return true;
        }
      }
      range.detach();
    }
    return false;
  }
  function pageScrollSize() {
    var _a, _b;
    const root = document.documentElement;
    const body = document.body;
    return {
      w: Math.max(root.scrollWidth, (_a = body === null || body === void 0 ? void 0 : body.scrollWidth) !== null && _a !== void 0 ? _a : 0),
      h: Math.max(root.scrollHeight, (_b = body === null || body === void 0 ? void 0 : body.scrollHeight) !== null && _b !== void 0 ? _b : 0)
    };
  }
  function documentCanvasRect() {
    const page = pageScrollSize();
    return {
      x: 0,
      y: 0,
      w: round2(Math.max(window.innerWidth, page.w)),
      h: round2(Math.max(window.innerHeight, page.h))
    };
  }
  var IDLE_FOLLOW_FRAMES = 30;
  var IDLE_FOLLOW_MS = 150;
  var WATCH_FRAMES = 30;
  var ACTIVE_WATCH_MS = 1e3;
  var IDLE_WATCH_MS = 250;
  var SCROLL_IDLE_MS = 100;
  function afterNextPaint() {
    return new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
  }
  var FrameLoop = class {
    constructor(canRun, onFrame) {
      this.canRun = canRun;
      this.onFrame = onFrame;
      this.interval = 1e3 / 60;
      this.lastFrameTime = null;
      this.following = false;
      this.lastPlanAt = Number.NEGATIVE_INFINITY;
      this.asked = false;
      this.askedUrgently = false;
      this.asks = 0;
      this.unseen = [];
      this.unseenAt = -1;
      this.scheduled = false;
      this.watchFrames = 0;
      this.activeUntil = Number.NEGATIVE_INFINITY;
      this.idleWatch = null;
      this.lookAgain = false;
      this.idleFollowFrames = 0;
      this.lastScrollAt = Number.NEGATIVE_INFINITY;
    }
    schedule() {
      if (!this.canRun() || this.scheduled)
        return;
      this.scheduled = true;
      requestAnimationFrame((frameTime) => {
        this.scheduled = false;
        this.onFrame(frameTime);
      });
    }
    /** A plan is asked for: the next frame plans. */
    ask() {
      this.askedUrgently = true;
      this.asks += 1;
      this.asked = true;
      this.wake();
    }
    /**
     * A page change at `hosts` asks for a plan, without making it urgent. `deferrable`: the plan may
     * be withdrawn as the frame starts if nothing else asked for it.
     */
    askForChange(hosts, deferrable) {
      const deferring = deferrable && (!this.asked || this.unseen.length > 0 && this.unseenAt === this.asks);
      const urgent = this.askedUrgently;
      this.ask();
      this.askedUrgently = urgent;
      if (deferring) {
        this.unseen.push(...hosts);
        this.unseenAt = this.asks;
      } else {
        this.unseen = [];
      }
    }
    /** Whether a plan is asked for. */
    get requested() {
      return this.asked;
    }
    /** Asked for with a cause besides a page change, which a curtain does not hold back. */
    get urgent() {
      return this.askedUrgently;
    }
    /** A plan is being made: what asked for it is answered. */
    taken() {
      this.asked = false;
      this.askedUrgently = false;
    }
    /**
     * A frame starts at `frameTime`. A plan asked for only by changes inside subtrees the browser does
     * not render is withdrawn. Returns false when no plan is asked for and the page is hidden, so the
     * frame is not looked at.
     */
    beginFrame(frameTime) {
      this.withdrawUnseen();
      if (!this.asked && document.visibilityState === "hidden")
        return false;
      this.noteFrame(frameTime);
      return true;
    }
    /** The page was touched: frames are looked at for ACTIVE_WATCH_MS from now. */
    wake() {
      this.activeUntil = performance.now() + ACTIVE_WATCH_MS;
      if (this.idleWatch !== null) {
        clearTimeout(this.idleWatch);
        this.idleWatch = null;
      }
      this.schedule();
    }
    /**
     * A frame found nothing to plan: the next is looked at while the scene is followed, the page
     * was touched, or a plan was just made; else, while `islands` can show, in IDLE_WATCH_MS.
     */
    idleFrame(islands) {
      const showable = islands();
      if (this.following || showable && this.active || this.watching())
        this.schedule();
      else if (showable)
        this.idle(false);
    }
    /**
     * A frame found every island away: one a plan was asked for is watched afterwards as a plan would
     * be, and the ask is dropped. While `islands` can show, the page is read again in IDLE_WATCH_MS.
     */
    awayFrame(islands) {
      const requested = this.asked;
      this.asked = false;
      if (requested)
        this.watch();
      if (this.watching())
        this.schedule();
      else if (islands())
        this.idle(true);
    }
    get active() {
      return performance.now() < this.activeUntil;
    }
    /** Looks again in IDLE_WATCH_MS; `lookAgain` has a page whose islands are away read again then. */
    idle(lookAgain) {
      if (this.idleWatch !== null)
        return;
      this.idleWatch = setTimeout(() => {
        this.idleWatch = null;
        if (lookAgain)
          this.lookAgain = true;
        this.schedule();
      }, IDLE_WATCH_MS);
    }
    takeLookAgain() {
      const look = this.lookAgain;
      this.lookAgain = false;
      return look;
    }
    /** How long before `frameTime` the last plan was made. */
    sincePlan(frameTime) {
      return frameTime - this.lastPlanAt;
    }
    noteFrame(frameTime) {
      if (!Number.isFinite(frameTime))
        return;
      if (this.lastFrameTime !== null) {
        const interval = frameTime - this.lastFrameTime;
        if (interval >= 4 && interval <= 50)
          this.interval = this.interval * 0.9 + interval * 0.1;
      }
      this.lastFrameTime = frameTime;
    }
    noteScroll() {
      this.lastScrollAt = performance.now();
      this.idleFollowFrames = 0;
    }
    get scrolling() {
      return performance.now() - this.lastScrollAt < SCROLL_IDLE_MS;
    }
    /** Frames after a plan are looked at for WATCH_FRAMES more. */
    watch() {
      this.watchFrames = WATCH_FRAMES;
    }
    /** Counts one watched frame off; whether any remain. */
    watching() {
      return --this.watchFrames > 0;
    }
    /** Whether a followed scene is due a plan at `frameTime`; motion `started` this frame restarts the count. */
    followDue(frameTime, started) {
      if (started)
        this.idleFollowFrames = 0;
      return this.following && (this.idleFollowFrames < IDLE_FOLLOW_FRAMES || frameTime - this.lastPlanAt >= IDLE_FOLLOW_MS);
    }
    /** Whether this frame's plan already read its layout, and nothing has asked for another since. */
    get plannedThisFrame() {
      var _a;
      return !this.requested && ((_a = document.timeline) === null || _a === void 0 ? void 0 : _a.currentTime) === this.lastPlanAt;
    }
    /** A plan was made at `frameTime`; a followed scene planned the same again counts toward idling. */
    planned(frameTime, unchanged) {
      this.lastPlanAt = frameTime;
      this.watch();
      this.idleFollowFrames = this.following && unchanged ? this.idleFollowFrames + 1 : 0;
    }
    withdrawUnseen() {
      if (this.unseen.length === 0)
        return;
      const unseen = this.unseenAt === this.asks && !this.unseen.some((host) => rendered(host));
      this.unseen = [];
      if (!unseen)
        return;
      trace("unseen");
      this.asked = false;
    }
  };
  var INACTIVE_ATTRIBUTE = "data-native-islands-inactive";
  var APPROXIMATED_ATTRIBUTE = "data-native-islands-approximated";
  var IslandStatus = class {
    constructor(writes) {
      this.writes = writes;
      this.ready = [];
      this.resumeSince = /* @__PURE__ */ new Map();
    }
    present(natives) {
      var _a;
      this.ready = [];
      for (const native of natives) {
        const { handle, inactiveReason } = native;
        this.setApproximations(handle, native.active ? (_a = native.approximations) !== null && _a !== void 0 ? _a : [] : []);
        if (inactiveReason === null && native.active && native.el.hasAttribute(INACTIVE_ATTRIBUTE)) {
          this.ready.push(handle);
          continue;
        }
        this.setInactive(handle, inactiveReason);
      }
    }
    /** The islands the last presentation found ready to show again; the plan that sends them owns them now. */
    takeReady() {
      const ready = this.ready;
      this.ready = [];
      for (const handle of Array.from(this.resumeSince.keys())) {
        if (!ready.includes(handle))
          this.resumeSince.delete(handle);
      }
      return ready;
    }
    /** `resuming` went to native in the layout with `sequence`. */
    noteSent(resuming, sequence) {
      for (const handle of resuming) {
        if (!this.resumeSince.has(handle))
          this.resumeSince.set(handle, sequence);
      }
    }
    /** Hides the fallbacks of islands native now shows again. */
    resume(resuming) {
      for (const handle of resuming) {
        this.resumeSince.delete(handle);
        if (handle.el.isConnected)
          this.setInactive(handle, null);
      }
    }
    /** Native applied `layout`, a superseded plan's: it still shows the islands it resumes. */
    resumeShownBy(layout, sequence) {
      for (const [handle, since] of Array.from(this.resumeSince)) {
        if (sequence < since)
          continue;
        if (!layout.components.some((component) => component.id === handle.islandId && component.active))
          continue;
        this.resumeSince.delete(handle);
        if (handle.el.isConnected)
          this.setInactive(handle, null);
      }
    }
    setApproximations(handle, approximations) {
      const value = approximations.length > 0 ? Array.from(new Set(approximations)).sort().join(" ") : null;
      if (handle.el.getAttribute(APPROXIMATED_ATTRIBUTE) === value)
        return;
      if (value === null)
        handle.el.removeAttribute(APPROXIMATED_ATTRIBUTE);
      else
        handle.el.setAttribute(APPROXIMATED_ATTRIBUTE, value);
      this.writes.attribute(handle.el, APPROXIMATED_ATTRIBUTE);
    }
    setInactive(handle, reason) {
      const previous = handle.el.getAttribute(INACTIVE_ATTRIBUTE);
      handle.setNativeInactive(reason);
      if (handle.el.getAttribute(INACTIVE_ATTRIBUTE) !== previous)
        this.writes.attribute(handle.el, INACTIVE_ATTRIBUTE);
    }
  };
  function isVisibleInScroller(component, previous, next) {
    if (!component.rect || component.scrollPath.length === 0)
      return true;
    const scrollerFor = (id) => {
      var _a;
      return (_a = next.scrollContainers.find((entry) => entry.id === id)) !== null && _a !== void 0 ? _a : previous.scrollContainers.find((entry) => entry.id === id);
    };
    let x = component.rect.x;
    let y = component.rect.y;
    for (const id of component.scrollPath) {
      const scroller = scrollerFor(id);
      if (!scroller)
        continue;
      x -= scroller.offsetX;
      y -= scroller.offsetY;
    }
    for (const id of component.scrollPath) {
      const scroller = scrollerFor(id);
      if (!scroller || scroller.rect.w <= 0 || scroller.rect.h <= 0)
        continue;
      let scrollerX = scroller.rect.x;
      let scrollerY = scroller.rect.y;
      for (const ancestorId of scroller.scrollPath) {
        const ancestor = scrollerFor(ancestorId);
        if (!ancestor)
          continue;
        scrollerX -= ancestor.offsetX;
        scrollerY -= ancestor.offsetY;
      }
      if (x + component.rect.w <= scrollerX || x >= scrollerX + scroller.rect.w || y + component.rect.h <= scrollerY || y >= scrollerY + scroller.rect.h) {
        return false;
      }
    }
    return true;
  }
  function retirementOf(previous, next, covered) {
    var _a, _b;
    if (!previous)
      return null;
    const shown = new Set(next.components.filter((component) => component.active).map((component) => component.id));
    const retired = new Set(previous.components.filter((component) => component.active && isVisibleInScroller(component, previous, next) && (!shown.has(component.id) || covered.has(component.id) && component.plane === "overlay")).map((component) => component.id));
    if (retired.size === 0)
      return null;
    const keep = (regions) => regions && Object.fromEntries(Object.entries(regions).filter(([id]) => !retired.has(id)));
    return Object.assign(Object.assign({}, previous), { components: previous.components.map((component) => retired.has(component.id) ? Object.assign(Object.assign({}, component), { active: false }) : component), order: previous.order.filter((id) => !retired.has(id)), cutouts: (_a = keep(previous.cutouts)) !== null && _a !== void 0 ? _a : {}, exclusions: (_b = keep(previous.exclusions)) !== null && _b !== void 0 ? _b : {}, tints: keep(previous.tints), panes: previous.panes && Object.fromEntries(Object.entries(previous.panes).map(([id, pane]) => [
      id,
      pane.under !== void 0 && retired.has(pane.under) ? { color: pane.color } : pane
    ])) });
  }
  function sameScrollerIds(before, after) {
    return before.length === after.length && before.every((container, index) => container.id === after[index].id);
  }
  var BOX_KEYS = /* @__PURE__ */ new Set(["x", "y", "w", "h"]);
  function onPixels(dpr) {
    return (key, value) => typeof value === "number" && BOX_KEYS.has(key) ? Math.round(value * dpr) : value;
  }
  function structuralSignature$1(payload, mode) {
    const pixels2 = onPixels(typeof window !== "undefined" && window.devicePixelRatio > 0 ? window.devicePixelRatio : 1);
    if (mode !== "bridge")
      return JSON.stringify(payload, pixels2);
    return JSON.stringify(Object.assign(Object.assign({}, payload), { scrollContainers: payload.scrollContainers.map((container) => Object.assign(Object.assign({}, container), { offsetX: 0, offsetY: 0 })) }), pixels2);
  }
  function withMotionsHeld(sent, held) {
    var _a;
    return Object.assign(Object.assign({}, sent), { motions: (_a = sent.motions) === null || _a === void 0 ? void 0 : _a.map((motion) => Object.assign(Object.assign({}, motion), { animations: motion.animations.map((animation) => held.has(animation) ? Object.assign(Object.assign({}, animation), { keyframes: animation.keyframes.map((frame) => Object.assign(Object.assign({}, frame), { value: animation.keyframes[0].value })) }) : animation) })) });
  }
  var scriptScrollersAtRest = false;
  function withScriptScrollersAtRest(atRest, read) {
    scriptScrollersAtRest = atRest;
    try {
      return read();
    } finally {
      scriptScrollersAtRest = false;
    }
  }
  function scrollsOnlyFromScript(style) {
    return ![style.overflowX, style.overflowY].some((value) => value === "auto" || value === "scroll");
  }
  var scrollAxes = /* @__PURE__ */ new WeakMap();
  function physicalScrollOffset(element) {
    var _a, _b;
    const cached = (_a = sceneScope()) === null || _a === void 0 ? void 0 : _a.scrollOffsets.get(element);
    if (cached)
      return cached;
    let axes = sceneScope() ? void 0 : scrollAxes.get(element);
    if (!axes) {
      const style = computedStyle(element);
      axes = {
        horizontalReversed: style.direction === "rtl" || style.flexDirection === "row-reverse",
        verticalReversed: style.flexDirection === "column-reverse",
        scriptOnly: scrollsOnlyFromScript(style)
      };
      scrollAxes.set(element, axes);
    }
    if (scriptScrollersAtRest && axes.scriptOnly)
      return { x: 0, y: 0 };
    const { horizontalReversed, verticalReversed } = axes;
    const offset = {
      x: round2(horizontalReversed ? element.scrollWidth - element.clientWidth + element.scrollLeft : element.scrollLeft),
      y: round2(verticalReversed ? element.scrollHeight - element.clientHeight + element.scrollTop : element.scrollTop)
    };
    (_b = sceneScope()) === null || _b === void 0 ? void 0 : _b.scrollOffsets.set(element, offset);
    return offset;
  }
  function coordinateBasis(element, discovered = scrollPath(element)) {
    return { coordinateSpace: inViewport(element) ? "viewport" : "document", scrollPath: discovered };
  }
  function inViewport(element) {
    let positioned = fixedOrStickyAncestor(element);
    while ((positioned === null || positioned === void 0 ? void 0 : positioned.position) === "sticky") {
      const parent = composedParentElement(positioned.element);
      positioned = parent ? fixedOrStickyAncestor(parent) : null;
    }
    return (positioned === null || positioned === void 0 ? void 0 : positioned.viewportFixed) === true;
  }
  function basisRect(element, basis) {
    return basis.coordinateSpace === "viewport" ? rectInScrollPathCoordinates(viewportRect(element), basis.scrollPath) : rectInScrollPathCoordinates(docRect(element), basis.scrollPath);
  }
  function scrollPath(element) {
    return independentScrollContainers(element).reverse();
  }
  function innermostScroller(path) {
    var _a;
    return (_a = path[path.length - 1]) !== null && _a !== void 0 ? _a : null;
  }
  function sameScrollPath(left, right) {
    return left.length === right.length && left.every((element, index) => element === right[index]);
  }
  function startsWithScrollPath(path, prefix) {
    return prefix.length <= path.length && prefix.every((element, index) => element === path[index]);
  }
  function commonScrollPrefixLength(left, right) {
    const shared = Math.min(left.length, right.length);
    let index = 0;
    while (index < shared && left[index] === right[index])
      index += 1;
    return index;
  }
  function clippedPaintBound(side) {
    var _a, _b;
    const cached = side.el && ((_a = sceneScope()) === null || _a === void 0 ? void 0 : _a.clippedBounds.get(side.el));
    if (cached && sameCoordinatePath(cached, side))
      return cached.rect;
    const rect = readClippedPaintBound(side);
    if (side.el)
      (_b = sceneScope()) === null || _b === void 0 ? void 0 : _b.clippedBounds.set(side.el, {
        coordinateSpace: side.coordinateSpace,
        scrollPath: side.scrollPath.slice(),
        rect
      });
    return rect;
  }
  function readClippedPaintBound(side) {
    var _a;
    let ancestor = side.el ? composedParentElement(side.el) : null;
    while (ancestor) {
      const style = computedStyle(ancestor);
      if (["hidden", "clip"].includes(style.overflowX) && ["hidden", "clip"].includes(style.overflowY) && !hasOverflowClipMargin(style) && ((_a = fixedOrStickyAncestor(ancestor)) === null || _a === void 0 ? void 0 : _a.position) !== "sticky" && sameCoordinatePath(side, coordinateBasis(ancestor))) {
        return docRect(ancestor);
      }
      ancestor = composedParentElement(ancestor);
    }
    return null;
  }
  function escapingPaintBound(side) {
    var _a, _b;
    const clip = clippedPaintBound(side);
    const swept = side.escapesByMoving && side.travel && side.paintRect ? sweep(side.paintRect, side.travel) : null;
    if (swept)
      return clip ? (_a = intersection(clip, swept)) !== null && _a !== void 0 ? _a : Object.assign(Object.assign({}, swept), { w: 0, h: 0 }) : swept;
    if (clip || !side.el || ((_b = side.movers) === null || _b === void 0 ? void 0 : _b.length))
      return clip;
    const el = side.el;
    return planMemo$1("textPaintBound", el, () => {
      var _a2;
      const style = computedStyle(el);
      if (el.childNodes.length === 0 || Array.from(el.childNodes).some((node) => node.nodeType !== Node.TEXT_NODE) || el.shadowRoot || el.getRootNode() instanceof ShadowRoot || style.display.includes("list-item") || ((_a2 = fixedOrStickyAncestor(el)) === null || _a2 === void 0 ? void 0 : _a2.position) === "sticky" || hasOuterDecoration(style) || hasTextShadow(style) || hasVisiblePseudoElement(el, true) || typeof document.createRange !== "function")
        return null;
      for (let node = el; node; node = composedParentElement(node)) {
        const filter = computedStyle(node).filter;
        if (filter !== "" && filter !== "none" || typeof node.getAnimations !== "function" || node.getAnimations().length)
          return null;
      }
      const range = document.createRange();
      range.selectNodeContents(el);
      const bounds = readBounds(el, range.getBoundingClientRect());
      range.detach();
      return union(docRect(el), clientToDocument(bounds));
    });
  }
  function reachableBound(side, sharedDepth) {
    var _a, _b, _c;
    const outermostUnmatched = side.scrollPath[sharedDepth];
    if (outermostUnmatched !== void 0) {
      const scrollport = scrollContainerRect(outermostUnmatched);
      if (!scrollport || side.scrollPath.length !== sharedDepth + 1 || side.paintEscapesRect || !side.paintRect)
        return scrollport;
      let travelX = (_a = sceneScope()) === null || _a === void 0 ? void 0 : _a.horizontalTravel.get(outermostUnmatched);
      if (travelX === void 0) {
        travelX = Math.max(0, outermostUnmatched.scrollWidth - outermostUnmatched.clientWidth);
        (_b = sceneScope()) === null || _b === void 0 ? void 0 : _b.horizontalTravel.set(outermostUnmatched, travelX);
      }
      if (!Number.isFinite(travelX))
        return scrollport;
      return Object.assign(Object.assign({}, scrollport), { x: side.paintRect.x - travelX, w: side.paintRect.w + travelX * 2 });
    }
    return side.paintEscapesRect ? escapingPaintBound(side) : (_c = side.paintRect) !== null && _c !== void 0 ? _c : null;
  }
  function sameCoordinatePath(left, right) {
    return left.coordinateSpace === right.coordinateSpace && sameScrollPath(left.scrollPath, right.scrollPath);
  }
  function visibleScrollport(scroller, scrollport, space) {
    let shown = scrollport;
    for (let node = composedParentElement(scroller); node && shown; node = composedParentElement(node)) {
      if (node === document.documentElement || node === document.body)
        break;
      const style = computedStyle(node);
      if (!["hidden", "clip", "auto", "scroll"].some((value) => style.overflowX === value || style.overflowY === value)) {
        continue;
      }
      const box = paddingBox(node);
      shown = intersection(shown, space === "viewport" ? box : Object.assign(Object.assign({}, box), { x: box.x + window.scrollX, y: box.y + window.scrollY }));
    }
    return shown;
  }
  function stationaryCoordinatePaths(left, right) {
    if (sameCoordinatePath(left, right))
      return true;
    if (left.scrollPath.length > 0 || right.scrollPath.length > 0)
      return false;
    const root = document.scrollingElement;
    return root != null && root.scrollWidth <= root.clientWidth && root.scrollHeight <= root.clientHeight;
  }
  function staticallyAbove(outer, inner) {
    if (outer.coordinateSpace !== inner.coordinateSpace || !startsWithScrollPath(inner.scrollPath, outer.scrollPath))
      return false;
    return inner.scrollPath.slice(outer.scrollPath.length).every((element) => {
      const style = computedStyle(element);
      return [style.overflowX, style.overflowY].every((value) => value === "hidden" || value === "clip");
    });
  }
  function scrollPathOffset(path) {
    return path.reduce((total, element) => {
      const offset = physicalScrollOffset(element);
      const [a, b, c, d] = drawnLinear(element);
      total.x += a * offset.x + c * offset.y;
      total.y += b * offset.x + d * offset.y;
      return total;
    }, { x: 0, y: 0 });
  }
  function rectInScrollPathCoordinates(rect, path) {
    const offset = scrollPathOffset(path);
    return Object.assign(Object.assign({}, rect), { x: round2(rect.x + offset.x), y: round2(rect.y + offset.y) });
  }
  function visibleRectInsideScrollPath(rect, path) {
    let visible = rect;
    for (const container of path) {
      const scrollport = scrollContainerRect(container);
      if (!scrollport || !visible)
        return null;
      visible = intersection(visible, scrollport);
    }
    return visible;
  }
  function scrollPathViewport(path) {
    const [outer, ...inner] = path;
    const scrollport = outer && scrollContainerRect(outer);
    return scrollport ? visibleRectInsideScrollPath(scrollport, inner) : null;
  }
  function pathsMayCross(leftRect, leftViewport, rightRect, rightViewport) {
    if (intersects(leftRect, rightRect))
      return true;
    return leftViewport !== null && intersects(leftViewport, rightRect) || rightViewport !== null && intersects(leftRect, rightViewport) || leftViewport !== null && rightViewport !== null && intersects(leftViewport, rightViewport);
  }
  function addSymmetricPathDifference(target, left, right) {
    const leftSet = new Set(left);
    const rightSet = new Set(right);
    for (const element of left) {
      if (!rightSet.has(element))
        target.add(element);
    }
    for (const element of right) {
      if (!leftSet.has(element))
        target.add(element);
    }
  }
  function scrollContainerRect(element) {
    const scope = sceneScope();
    if (!scope)
      return readScrollContainerRect(element);
    const cached = scope.scrollports.get(element);
    if (cached !== void 0)
      return cached;
    const rect = readScrollContainerRect(element);
    scope.scrollports.set(element, rect);
    return rect;
  }
  function readScrollContainerRect(element) {
    const bounds = readBounds(element);
    const style = computedStyle(element);
    const radii = cssCornerRadii(style, bounds.width, bounds.height);
    if (radii === null)
      return null;
    const borderLeft = element.clientLeft;
    const borderTop = element.clientTop;
    const borderRight = Math.max(0, bounds.width - element.clientWidth - borderLeft);
    const borderBottom = Math.max(0, bounds.height - element.clientHeight - borderTop);
    const ownRadii = insetRadii(radii, Math.max(borderLeft, borderTop, borderRight, borderBottom));
    const inherited = inheritedCornerRadii(element, paddingBox(element));
    const [topLeft, topRight, bottomRight, bottomLeft] = ownRadii.map((radius, index) => Math.max(radius, inherited[index]));
    const innerRadii = [topLeft, topRight, bottomRight, bottomLeft];
    const left = bounds.left + window.scrollX + borderLeft;
    const top = bounds.top + window.scrollY + borderTop;
    const x = round2(left);
    const y = round2(top);
    return {
      x,
      y,
      w: round2(round2(left + Math.min(element.clientWidth, bounds.width - borderLeft)) - x),
      h: round2(round2(top + Math.min(element.clientHeight, bounds.height - borderTop)) - y),
      r: innerRadii
    };
  }
  function viewportReachableBound(side) {
    const pane = side.scrollPath[0];
    if (pane !== void 0) {
      const aperture = scrollContainerRect(pane);
      return aperture && documentToViewport(aperture);
    }
    if (!side.paintEscapesRect)
      return side.rect;
    const clip = escapingPaintBound(side);
    return clip && documentToViewport(clip);
  }
  function rootScrollCanCross(documentRect, viewportRect2) {
    const scope = sceneScope();
    let range = scope === null || scope === void 0 ? void 0 : scope.rootScrollRange;
    if (!range) {
      const page = pageScrollSize();
      range = { x: Math.max(0, page.w - window.innerWidth), y: Math.max(0, page.h - window.innerHeight) };
      if (scope)
        scope.rootScrollRange = range;
    }
    const { x: maxX, y: maxY } = range;
    const axisCanCross = (documentStart, documentSize, viewportStart, viewportSize, maximumOffset) => {
      const lowerOffset = documentStart - (viewportStart + viewportSize);
      const upperOffset = documentStart + documentSize - viewportStart;
      return Math.max(0, lowerOffset) < Math.min(maximumOffset, upperOffset) || maximumOffset === 0 && lowerOffset < 0 && upperOffset > 0;
    };
    return axisCanCross(documentRect.x, documentRect.w, viewportRect2.x, viewportRect2.w, maxX) && axisCanCross(documentRect.y, documentRect.h, viewportRect2.y, viewportRect2.h, maxY);
  }
  function canMoveIntoIntersection(left, right) {
    if (left.coordinateSpace === right.coordinateSpace) {
      const shared = commonScrollPrefixLength(left.scrollPath, right.scrollPath);
      const leftBound = reachableBound(left, shared);
      const rightBound = reachableBound(right, shared);
      return !leftBound || !rightBound || intersects(leftBound, rightBound);
    }
    if (left.visualRect && right.visualRect && intersects(left.visualRect, right.visualRect))
      return true;
    const documentSide = left.coordinateSpace === "document" ? left : right;
    const viewportSide = left.coordinateSpace === "viewport" ? left : right;
    const documentBound = reachableBound(documentSide, 0);
    const viewportBound = viewportReachableBound(viewportSide);
    if (!documentBound || !viewportBound)
      return true;
    return rootScrollCanCross(documentBound, viewportBound);
  }
  function sweep(rect, travel) {
    return {
      x: rect.x + travel.minX,
      y: rect.y + travel.minY,
      w: rect.w + travel.maxX - travel.minX,
      h: rect.h + travel.maxY - travel.minY
    };
  }
  var SCROLL_SETTLE_MS = 120;
  var ScrollOffsets = class {
    constructor(host) {
      this.host = host;
      this.send = null;
      this.followed = /* @__PURE__ */ new Map();
      this.sentTopology = /* @__PURE__ */ new Map();
      this.acknowledged = null;
      this.currentMode = "unsupported";
      this.ids = /* @__PURE__ */ new WeakMap();
      this.nextId = 1;
      this.sequence = 0;
      this.disposers = /* @__PURE__ */ new Map();
      this.scheduled = false;
      this.settledPending = false;
      this.endTimer = null;
      this.sentRange = null;
      this.seenAt = null;
      this.onScroll = (event) => {
        var _a;
        const frame = (_a = document.timeline) === null || _a === void 0 ? void 0 : _a.currentTime;
        this.seenAt = typeof frame === "number" ? frame : event.timeStamp;
        this.schedule(false);
        this.scheduleSettlement();
      };
    }
    get mode() {
      return this.currentMode;
    }
    set mode(mode) {
      if (typeof window !== "undefined" && typeof window.removeEventListener === "function" && this.mode === "bridge") {
        window.removeEventListener("scroll", this.onScroll);
      }
      this.currentMode = mode;
      if (typeof window !== "undefined" && typeof window.addEventListener === "function" && mode === "bridge") {
        window.addEventListener("scroll", this.onScroll, { passive: true });
      }
    }
    idFor(element) {
      const existing = this.ids.get(element);
      if (existing)
        return existing;
      const id = `scroll-${this.nextId++}`;
      this.ids.set(element, id);
      return id;
    }
    /** How far the document scrolls, in `bridge` mode, where native needs it; null otherwise. */
    documentScrollRange() {
      var _a;
      if (this.mode !== "bridge")
        return null;
      const root = (_a = document.scrollingElement) !== null && _a !== void 0 ? _a : document.documentElement;
      return {
        x: Math.max(0, round2(root.scrollWidth - root.clientWidth)),
        y: Math.max(0, round2(root.scrollHeight - root.clientHeight))
      };
    }
    nextSequence() {
      return ++this.sequence;
    }
    /**
     * `layout` is on its way to native. Returns each scroller it sends as native binds it to a scroll
     * view, offsets aside, which native has once it acknowledges the layout.
     */
    noteSent(layout) {
      var _a;
      this.sentRange = (_a = layout.documentScrollRange) !== null && _a !== void 0 ? _a : null;
      this.sentTopology = this.mode === "bridge" ? new Map(layout.scrollContainers.map((container) => [
        container.id,
        JSON.stringify(Object.assign(Object.assign({}, container), { offsetX: 0, offsetY: 0 }))
      ])) : /* @__PURE__ */ new Map();
      return this.sentTopology;
    }
    acknowledge(sequence, topology) {
      var _a, _b;
      if (sequence > ((_b = (_a = this.acknowledged) === null || _a === void 0 ? void 0 : _a.sequence) !== null && _b !== void 0 ? _b : -1))
        this.acknowledged = { sequence, topology };
    }
    forgetLayouts() {
      this.acknowledged = null;
      this.sentRange = null;
      this.sentTopology.clear();
    }
    /** Follows exactly `containers`. */
    sync(containers) {
      var _a;
      const next = new Map(containers.map((element) => [this.idFor(element), element]));
      for (const [id, element] of this.followed) {
        if (next.has(id))
          continue;
        (_a = this.disposers.get(id)) === null || _a === void 0 ? void 0 : _a();
        this.disposers.delete(id);
        this.followed.delete(id);
        this.host.unobserve(element);
      }
      for (const [id, element] of next) {
        if (!this.followed.has(id))
          this.host.observe(element);
        this.followed.set(id, element);
        if (this.disposers.has(id))
          continue;
        if (this.mode !== "bridge") {
          if (this.mode !== "native" || !scrollsOnlyFromScript(computedStyle(element)))
            continue;
          const onScriptScroll = () => this.host.refresh();
          element.addEventListener("scroll", onScriptScroll, { passive: true });
          this.disposers.set(id, () => element.removeEventListener("scroll", onScriptScroll));
          continue;
        }
        const onScrollEnd = () => {
          this.clearEndTimer();
          this.schedule(true);
        };
        element.addEventListener("scroll", this.onScroll, { passive: true });
        element.addEventListener("scrollend", onScrollEnd, { passive: true });
        this.disposers.set(id, () => {
          element.removeEventListener("scroll", this.onScroll);
          element.removeEventListener("scrollend", onScrollEnd);
        });
      }
      if (next.size === 0)
        this.clearEndTimer();
    }
    /** A sample of every followed scroller; with none, only when the document's range changed. */
    capture(settled = false) {
      if (!this.host.ready())
        return null;
      const range = this.documentScrollRange();
      if (this.followed.size === 0 && (range === null || sameRange(range, this.sentRange)))
        return null;
      const seenAt = this.seenAt;
      this.seenAt = null;
      if (range)
        this.sentRange = range;
      return Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({}, seenAt !== null && !settled ? { sentAt: round3(seenAt) } : {}), { sequence: ++this.sequence, layoutSeq: this.host.layoutSequence() }), this.mode === "bridge" ? { documentOffsetY: round2(window.scrollY) } : {}), range ? { documentScrollRange: range } : {}), { offsets: Array.from(this.followed, ([id, element]) => Object.assign({ id }, physicalScrollOffset(element))) }), settled ? { settled: true } : {});
    }
    publish() {
      if (this.mode === "bridge")
        void this.flush(false);
    }
    flush(settled) {
      const send = this.send;
      const payload = send ? this.capture(settled) : null;
      if (!payload || !send)
        return Promise.resolve();
      const installed = this.acknowledged;
      if (installed && installed.sequence < this.host.layoutSequence()) {
        const offsets = payload.offsets.filter(({ id }) => installed.topology.has(id) && installed.topology.get(id) === this.sentTopology.get(id));
        if (offsets.length > 0) {
          void send(Object.assign(Object.assign({}, payload), { layoutSeq: installed.sequence, offsets })).catch(() => void 0);
          payload.sequence = ++this.sequence;
        }
      }
      return send(payload).catch(() => void 0);
    }
    schedule(settled) {
      if (this.mode !== "bridge" || !this.send)
        return;
      if (settled) {
        if (this.scheduled)
          this.settledPending = true;
        else
          void this.flush(true);
        return;
      }
      if (this.scheduled)
        return;
      this.scheduled = true;
      const flush = () => {
        if (!this.scheduled)
          return;
        this.scheduled = false;
        const finalSample = this.settledPending;
        this.settledPending = false;
        void this.flush(finalSample);
      };
      queueMicrotask(flush);
      requestAnimationFrame(flush);
    }
    scheduleSettlement() {
      this.clearEndTimer();
      this.endTimer = window.setTimeout(() => {
        this.endTimer = null;
        this.schedule(true);
      }, SCROLL_SETTLE_MS);
    }
    clearEndTimer() {
      if (this.endTimer !== null)
        window.clearTimeout(this.endTimer);
      this.endTimer = null;
    }
  };
  function sameRange(a, b) {
    return a.x === (b === null || b === void 0 ? void 0 : b.x) && a.y === b.y;
  }
  var FENCE_RANGE = 1024;
  var FENCE_SENTINEL_Y = 0.6875;
  function afterThisFrameReachesApp() {
    return new Promise((resolve) => requestAnimationFrame(() => resolve()));
  }
  var ignore = () => void 0;
  var NativeLink = class {
    /**
     * `natives` are the islands registered, which the link reads and never changes. `motion` starts
     * the motion held for a plan once native has it; `sizes` keeps a followed scroller's size watched.
     */
    constructor(natives, owner, motion, sizes, writes) {
      this.natives = natives;
      this.owner = owner;
      this.motion = motion;
      this.session = { state: "ready" };
      this.supported = {};
      this.ordered = false;
      this.sendLayout = null;
      this.refusals = new LayoutRefusals();
      this.lastPlan = null;
      this.delivered = null;
      this.waitingFor = null;
      this.refreshAfter = null;
      this.layoutSeq = 0;
      this.generation = 0;
      this.confirmation = { phase: "confirmed", signature: "" };
      this.waiters = /* @__PURE__ */ new Set();
      this.fenceSentinel = null;
      this.fenceSequence = 0;
      this.inFlight = /* @__PURE__ */ new Map();
      this.planes = /* @__PURE__ */ new Map();
      this.planeSequence = -1;
      this.geometry = /* @__PURE__ */ new Map();
      this.canvasColor = null;
      this.held = /* @__PURE__ */ new Set();
      this.sentIn = /* @__PURE__ */ new Map();
      this.appliedSequence = -1;
      this.status = new IslandStatus(writes);
      this.offsets = new ScrollOffsets({
        ready: () => this.session.state === "ready",
        layoutSequence: () => this.layoutSeq,
        refresh: () => owner.refresh(),
        observe: (element) => sizes.observeSize(element),
        unobserve: (element) => sizes.unobserveSize(element)
      });
    }
    /** Takes on how the transport carries plans: set as a transport is picked. */
    configure(innerScrollMode, commandsFollowLayouts) {
      this.offsets.mode = innerScrollMode;
      this.ordered = commandsFollowLayouts;
    }
    get innerScrollMode() {
      return this.offsets.mode;
    }
    /** What the native host said it supports when the session began. */
    get capabilities() {
      return this.supported;
    }
    /** Starts sending plans through `send` and inner scroll offsets through `sendOffsets`; false when already started. */
    attach(send, sendOffsets) {
      if (this.sendLayout)
        return false;
      this.sendLayout = send;
      this.offsets.send = sendOffsets;
      return true;
    }
    /** Plans can be sent: the link is attached and the session is ready. */
    get ready() {
      return this.sendLayout !== null && this.session.state === "ready";
    }
    /** Why native is off, once its session failed. */
    get failure() {
      return this.session.state === "failed" ? this.session.error : null;
    }
    /**
     * Native starts over, as a transport session begins: every plan sent and what native held of it
     * is forgotten. Returns what the session reports to as the reset settles and while it lasts; with
     * `notifyAvailable`, islands hear that native has become available once it says what it supports.
     */
    beginSession(notifyAvailable = false) {
      this.motion.reset();
      this.session = { state: "pending" };
      this.offsets.forgetLayouts();
      this.held.clear();
      for (const handle of /* @__PURE__ */ new Set([...this.natives, ...this.sentIn.keys()]))
        handle.nativeReset();
      this.sentIn.clear();
      this.supported = {};
      this.lastPlan = null;
      this.delivered = null;
      this.waitingFor = null;
      this.forgetSentPlans();
      return {
        ready: (capabilities) => {
          this.supported = capabilities;
          if (notifyAvailable)
            for (const handle of this.natives)
              handle.onTransportAvailable();
          this.completeSession();
        },
        failed: (failure) => this.failSession(failure),
        refused: (payload, reason) => {
          var _a;
          const failed = this.refusals.refuse(payload, reason, this.layoutSeq);
          this.owner.refresh();
          for (const id of failed)
            (_a = this.natives.find((handle) => handle.islandId === id)) === null || _a === void 0 ? void 0 : _a.failNative(reason);
        },
        applied: (latency) => this.motion.noteApplyLatency(latency),
        republish: () => this.owner.republish(),
        captureOffsets: () => this.offsets.capture(),
        scrollFailed: (ids, reason) => this.failScrollContainers(ids, reason)
      };
    }
    /** `handle` is registered: it takes over what native holds for an island registered under its id. */
    registered(handle) {
      for (const held of Array.from(this.held)) {
        if (held.islandId === handle.islandId && held !== handle) {
          this.held.delete(held);
          this.held.add(handle);
        }
      }
      for (const [held, sequence] of Array.from(this.sentIn.entries())) {
        if (held.islandId === handle.islandId && held !== handle) {
          this.sentIn.delete(held);
          this.sentIn.set(handle, sequence);
        }
      }
      if (this.confirmation.phase === "sending")
        this.confirmation.confirmed = "";
      else
        this.confirmation.signature = "";
    }
    /** Drops the plan on its way: what it delivers settles nothing, and the next plan is sent. */
    invalidate() {
      this.generation++;
      this.confirmation = { phase: "confirmed", signature: "" };
    }
    /** Native could not follow the inner scrollers `ids`: the islands in them fail. */
    failScrollContainers(ids, reason) {
      const failed = new Set(ids);
      for (const handle of this.natives) {
        const affected = independentScrollContainers(handle.el).some((container) => failed.has(this.offsets.idFor(container)));
        if (affected)
          handle.failNative(reason);
      }
    }
    /** Settles once native has applied the next plan, which `request` asks for. */
    nextApplied(request) {
      const session = this.session;
      if (session.state === "failed")
        return Promise.reject(session.error);
      if (!this.sendLayout)
        return Promise.resolve();
      return new Promise((resolve, reject) => {
        this.waiters.add({ resolve, reject });
        request();
      });
    }
    /** Someone waits for the next plan to reach native. */
    get awaited() {
      return this.waiters.size > 0;
    }
    /**
     * Whether the next plan waits for the paint the last one waits for; it plans again once that
     * paint is done. A `changed` page whose plan, made now, takes islands away goes ahead of that
     * paint where native starts motion at its own commit, so they leave with the paint that covers
     * them rather than frames after it.
     */
    waitsForPaint(changed, plan) {
      const waiting = this.waitingFor;
      if (!waiting)
        return false;
      if (changed && this.supported.motionStartsAtCommit) {
        const { payload, covered } = plan();
        if (retirementOf(this.delivered, payload, covered) !== null)
          return false;
      }
      trace("paintWait");
      if (this.refreshAfter !== waiting) {
        this.refreshAfter = waiting;
        void waiting.then(this.owner.refresh);
      }
      return true;
    }
    /** An island native does not hold yet is near enough the screen to be created now. */
    awaitsCreation() {
      return this.natives.some((handle) => {
        if (!handle.canAttemptNative() || this.held.has(handle))
          return false;
        const box = handle.el.getBoundingClientRect();
        return box.bottom > -120 && box.top < window.innerHeight + 120 && box.right > -120 && box.left < window.innerWidth + 120;
      });
    }
    /** The last plan sent turns every registered island off, and nothing is on its way or awaited. */
    holdsOff() {
      const sent = this.lastPlan;
      if (!sent || this.natives.length === 0 || sent.components.length !== this.natives.length || this.waiters.size > 0 || this.confirmation.phase !== "confirmed")
        return false;
      if (sent.components.some((component) => component.active))
        return false;
      for (const handle of this.natives) {
        let carried = false;
        for (const component of sent.components) {
          if (component.id !== handle.islandId)
            continue;
          carried = true;
          break;
        }
        if (!carried)
          return false;
      }
      return true;
    }
    /**
     * Sends `plan`, made in `frame`, unless native already has it, starting the motion held for it.
     * Returns whether native has, or is about to have, the same.
     */
    send(plan, frame) {
      const ticket = {
        session: this.session,
        waiters: Array.from(this.waiters),
        generation: this.generation
      };
      const { payload, covered, geometry } = plan;
      const entering = this.entersUnderlay(payload, covered);
      const starting = this.motion.startWithPlan(entering ? 2 * frame.frameInterval : 0);
      const atCommit = !!this.supported.motionStartsAtCommit;
      const followsAtCommit = atCommit && !entering && frame.fresh.length === 0 && !starting;
      const resuming = this.status.takeReady();
      const signature = structuralSignature$1(payload, this.offsets.mode);
      const state = this.confirmation;
      const unchanged = signature === (state.phase === "sending" ? state.delivery.signature : state.signature);
      if (!followsAtCommit)
        this.owner.schedule();
      if (this.repeat(signature, payload, ticket, resuming)) {
        if (followsAtCommit)
          this.owner.schedule();
        return unchanged;
      }
      const fenced = !entering && this.fencesToCommit(plan, frame.changes, frame.still && !starting);
      this.dispatch({
        ticket,
        payload,
        signature,
        geometry,
        resuming,
        retirement: atCommit && !entering ? retirementOf(this.delivered, payload, covered) : null,
        fenced,
        waitsForPaint: entering || atCommit && !fenced,
        followsAtCommit,
        starting,
        paused: frame.paused
      });
      return unchanged;
    }
    /** Whether `record` is the runtime telling native which commit carries a layout. */
    isFenceRecord(record) {
      if (!this.fenceSentinel)
        return false;
      if (record.target === this.fenceSentinel)
        return true;
      const nodes = [...Array.from(record.addedNodes), ...Array.from(record.removedNodes)];
      return record.type === "childList" && nodes.length > 0 && nodes.every((node) => node === this.fenceSentinel);
    }
    /** Sends the inner scroll offsets now, where native follows them from the page. */
    publishOffsets() {
      this.offsets.publish();
    }
    // What a plan reads of native.
    /** The plane native shows `islandId` on, by the last acknowledged layout. */
    planeOf(islandId) {
      return this.planes.get(islandId);
    }
    /** Whether native shows, or is about to show, `islandId` under the WebView. */
    mayShowUnder(islandId) {
      if (this.planes.get(islandId) === "underlay")
        return true;
      return Array.from(this.inFlight.values()).some(({ geometry }) => geometry.has(islandId));
    }
    /** Where native shows `islandId` under the WebView, or the latest layout on its way puts it. */
    placedUnder(islandId) {
      var _a;
      const shown = this.planes.get(islandId) === "underlay" ? this.geometry.get(islandId) : void 0;
      if (shown)
        return shown;
      let placed;
      for (const { geometry } of this.inFlight.values())
        placed = (_a = geometry.get(islandId)) !== null && _a !== void 0 ? _a : placed;
      return placed;
    }
    /** The canvas color native paints behind islands under the WebView, or the latest sent. */
    shownCanvasColor() {
      var _a;
      if (this.canvasColor !== null)
        return this.canvasColor;
      let color = null;
      for (const planned2 of this.inFlight.values())
        color = (_a = planned2.canvasColor) !== null && _a !== void 0 ? _a : color;
      return color;
    }
    /** Why native refused the island's last layout, while the island is held out of layouts. */
    refusedBecause(islandId) {
      return this.refusals.heldReason(islandId);
    }
    /**
     * The plan found `natives` so: each shows its web implementation or not. Returns the islands it
     * sends, so native keeps a view for each: those showing, and the inactive ones native already holds.
     */
    planned(natives) {
      const held = /* @__PURE__ */ new Set();
      for (const native of natives) {
        if (native.active)
          held.add(native.handle);
      }
      for (const native of natives) {
        if (!native.active && native.handle.canAttemptNative() && this.held.has(native.handle))
          held.add(native.handle);
      }
      this.held = held;
      this.status.present(natives);
      return held;
    }
    /** The scrollers islands sit in, by id, as native is sent them. */
    get scrollers() {
      return this.offsets;
    }
    completeSession() {
      if (this.session.state !== "pending")
        return;
      this.session.state = "ready";
      if (this.supported.paintFence)
        this.writeFence();
      this.owner.refresh();
    }
    failSession(error) {
      this.motion.release();
      if (this.session.state === "failed")
        return;
      this.session = { state: "failed", error };
      this.forgetSentPlans();
      for (const waiter of this.waiters)
        waiter.reject(error);
      this.waiters.clear();
      for (const handle of this.natives)
        handle.failNative(error.message);
    }
    /** Forgets every plan sent and what native confirmed of them, and the paint written for them. */
    forgetSentPlans() {
      this.invalidate();
      this.planes.clear();
      this.geometry.clear();
      this.inFlight.clear();
      this.canvasColor = null;
      this.owner.forgetPaint();
    }
    /**
     * Whether the plan lowers an island native shows above the WebView. It waits for the page to
     * paint its holes, unless a layer painted over it hides it there anyway, as a page pushed over
     * the islands does.
     */
    entersUnderlay(payload, covered) {
      return payload.components.some((component) => component.active && component.plane === "underlay" && this.planes.get(component.id) === "overlay" && !covered.has(component.id));
    }
    /**
     * Whether the layout goes now, fenced to the commit of the frame about to paint: a script drag,
     * or a change to a page otherwise `still`, has already set that frame. Others wait for their frame.
     */
    fencesToCommit(plan, changes, still) {
      if (!this.supported.paintFence)
        return false;
      if (changes.scriptTranslated)
        return true;
      const lastSent = this.lastPlan;
      const sameScrollers = lastSent !== null && sameScrollerIds(lastSent.scrollContainers, plan.payload.scrollContainers);
      return changes.domChanged && sameScrollers && still && !plan.follow;
    }
    /** A plan with nothing new to send: native already has it, or it is on its way. Returns whether it was. */
    repeat(signature, payload, ticket, resuming) {
      const state = this.confirmation;
      if (state.phase === "confirmed" && state.signature === signature) {
        this.offsets.publish();
        this.settle(ticket, ticket.generation);
        this.status.resume(resuming);
        if (this.refusals.accept(payload))
          this.owner.refresh();
        return true;
      }
      if (state.phase === "sending" && state.delivery.signature === signature) {
        this.offsets.publish();
        void state.applied.then(() => {
          this.settle(ticket, ticket.generation);
          this.status.resume(resuming);
        }, (error) => this.settle(ticket, ticket.generation, { error }));
        return true;
      }
      return false;
    }
    dispatch(plan) {
      var _a;
      const { ticket, payload } = plan;
      const generation = ++this.generation;
      this.lastPlan = payload;
      const layoutSeq = ++this.layoutSeq;
      this.status.noteSent(plan.resuming, layoutSeq);
      const sent = Object.assign(Object.assign({}, payload), { layoutSeq, offsetSeq: this.offsets.nextSequence() });
      trace("sent", { layoutSeq, payload: sent });
      const retiredGeometry = this.latestGeometry();
      this.noteSending(layoutSeq, plan.geometry, (_a = sent.canvasColor) !== null && _a !== void 0 ? _a : null);
      const scrollTopology = this.offsets.noteSent(sent);
      const delivery = {
        session: ticket.session,
        generation,
        payload,
        sent,
        geometry: plan.geometry,
        scrollTopology,
        signature: plan.signature
      };
      const frameFence = plan.retirement ? this.sendRetirement(delivery, plan.retirement, retiredGeometry) : void 0;
      if (plan.fenced)
        sent.fence = frameFence !== null && frameFence !== void 0 ? frameFence : this.writeFence();
      if (plan.waitsForPaint)
        this.waitForPaint(plan.followsAtCommit ? afterThisFrameReachesApp() : afterNextPaint());
      if (plan.followsAtCommit)
        this.owner.schedule();
      const deliver = () => this.deliverStartingMotion(delivery, plan.starting);
      const apply = (this.waitingFor ? this.waitingFor.then(deliver) : deliver()).finally(() => {
        if (generation === this.generation)
          this.motion.release(plan.paused);
      });
      if (plan.starting)
        this.waitForPaint(apply.then(ignore, ignore));
      const confirmed = this.confirmation.phase === "sending" ? this.confirmation.confirmed : this.confirmation.signature;
      const sending = { phase: "sending", delivery, applied: apply, confirmed };
      if (generation === this.generation)
        this.confirmation = sending;
      void apply.then(() => this.settle(ticket, generation), (error) => this.settle(ticket, generation, { error }));
      void apply.then(() => this.applied(delivery, plan.resuming)).catch(() => {
        if (generation === this.generation && this.confirmation === sending)
          this.confirmation = { phase: "confirmed", signature: sending.confirmed };
      });
    }
    writeFence() {
      var _a;
      if (!((_a = this.fenceSentinel) === null || _a === void 0 ? void 0 : _a.isConnected)) {
        this.fenceSentinel = document.createElement("div");
        this.fenceSentinel.setAttribute("aria-hidden", "true");
        this.fenceSentinel.style.cssText = "position:fixed;left:0;top:0;width:1px;height:1px;pointer-events:none;z-index:2147483647;will-change:transform";
        document.documentElement.append(this.fenceSentinel);
      }
      const fence = this.fenceSequence++ % FENCE_RANGE;
      this.fenceSentinel.style.transform = `translate(${fence / FENCE_RANGE}px, ${FENCE_SENTINEL_Y}px)`;
      return fence;
    }
    /**
     * Sends the last layout without the islands `delivery` takes away, ahead of it, which then goes
     * under later sequences. Returns the fence it carries, which the plan's own layout shares.
     */
    sendRetirement(delivery, retirement, geometry) {
      const fence = this.supported.paintFence ? this.writeFence() : void 0;
      const layout = Object.assign(Object.assign(Object.assign({}, retirement), { layoutSeq: ++this.layoutSeq, offsetSeq: this.offsets.nextSequence() }), fence !== void 0 ? { fence } : {});
      void this.deliver(delivery, layout, geometry).catch(ignore);
      delivery.sent.layoutSeq = ++this.layoutSeq;
      delivery.sent.offsetSeq = this.offsets.nextSequence();
      return fence;
    }
    waitForPaint(paint) {
      const waiting = paint.then(() => {
        if (this.waitingFor === waiting)
          this.waitingFor = null;
      });
      this.waitingFor = waiting;
    }
    isCurrent(delivery) {
      return delivery.session === this.session && delivery.generation === this.generation;
    }
    /** Settles the waiters of `ticket`, unless a later plan or transport session has taken them over. */
    settle(ticket, generation, failure) {
      const { session } = ticket;
      if (session !== this.session || session.state !== "ready" || generation !== this.generation)
        return;
      for (const waiter of ticket.waiters) {
        if (!this.waiters.delete(waiter))
          continue;
        if (failure)
          waiter.reject(failure.error);
        else
          waiter.resolve();
      }
    }
    /**
     * Delivers the plan. Motion held to start with it goes first paused, in a layout of its own,
     * and starts once native has that, with the plan sent again.
     */
    deliverStartingMotion(delivery, starting) {
      if (!this.isCurrent(delivery))
        return Promise.resolve();
      if (!starting)
        return this.deliver(delivery);
      const { motion } = this;
      if (!motion.waitsFor(starting)) {
        this.restamp(delivery);
        return this.deliver(delivery);
      }
      const held = new Set(starting.entries.map((entry) => entry.payload));
      return this.deliver(delivery, withMotionsHeld(delivery.sent, held)).then(() => {
        if (!this.isCurrent(delivery))
          return;
        motion.startHeld(starting);
        delivery.sent.layoutSeq = ++this.layoutSeq;
        delivery.sent.offsetSeq = this.offsets.nextSequence();
        this.restamp(delivery);
        return this.deliver(delivery);
      });
    }
    /** Starting motion stamps its start time into the payload. */
    restamp(delivery) {
      delivery.signature = structuralSignature$1(delivery.payload, this.offsets.mode);
    }
    /** Sends one layout of the plan, and follows what native confirms of it. */
    deliver(delivery, layout = delivery.sent, geometry = delivery.geometry) {
      var _a, _b, _c;
      const { session, generation } = delivery;
      if (!this.isCurrent(delivery))
        return Promise.resolve();
      const sequence = layout.layoutSeq;
      this.noteSending(sequence, geometry, (_a = layout.canvasColor) !== null && _a !== void 0 ? _a : null);
      const sending = (_c = (_b = this.sendLayout) === null || _b === void 0 ? void 0 : _b.call(this, layout)) !== null && _c !== void 0 ? _c : Promise.resolve();
      this.delivered = layout;
      this.noteSent(layout);
      const creating = this.ordered ? this.nativeApplied(layout) : null;
      return sending.then(() => {
        const current = session === this.session;
        if (current && session.state === "ready") {
          this.offsets.acknowledge(sequence, delivery.scrollTopology);
          if (this.acknowledge(layout))
            this.owner.raised();
        }
        if (!current)
          return;
        const created = creating !== null && creating !== void 0 ? creating : this.nativeApplied(layout);
        if (generation === this.generation)
          return created;
        if (layout !== delivery.sent)
          return;
        if (this.ordered)
          this.status.resumeShownBy(layout, sequence);
        if (session.state === "ready" && this.refusals.accept(layout))
          this.owner.refresh();
      });
    }
    applied(delivery, resuming) {
      if (delivery.generation !== this.generation) {
        if (delivery.session === this.session) {
          if (this.confirmation.phase === "sending")
            this.confirmation.confirmed = "";
          else
            this.confirmation.signature = "";
        }
        return;
      }
      this.status.resume(resuming);
      this.confirmation = { phase: "confirmed", signature: delivery.signature };
      if (this.refusals.accept(delivery.sent))
        this.owner.refresh();
    }
    /** Where the latest layout sent puts the islands under the WebView. */
    latestGeometry() {
      let geometry = this.geometry;
      for (const planned2 of this.inFlight.values())
        geometry = planned2.geometry;
      return geometry;
    }
    /** A layout with `sequence` is on its way, placing islands under the WebView at `geometry`. */
    noteSending(sequence, geometry, canvasColor) {
      if (!this.inFlight.has(sequence))
        this.inFlight.set(sequence, { geometry, canvasColor });
    }
    /** `layout` went to native: the islands it carries are held there now. */
    noteSent(layout) {
      const ids = new Set(layout.components.map((component) => component.id));
      for (const handle of this.natives) {
        if (!ids.has(handle.islandId))
          continue;
        this.sentIn.set(handle, layout.layoutSeq);
        handle.nativeLayoutSent();
      }
    }
    /**
     * Native acknowledged `layout`. Returns whether it raised above the WebView an island an earlier
     * layout put under it, so the holes kept for it can go.
     */
    acknowledge(layout) {
      var _a, _b, _c;
      const sequence = layout.layoutSeq;
      if (sequence <= this.planeSequence)
        return false;
      const planes = new Map(layout.components.filter((component) => component.active).map((component) => [component.id, component.plane]));
      const raised = Array.from(this.planes).some(([id, plane]) => plane === "underlay" && planes.get(id) !== "underlay") || Array.from(this.inFlight).some(([planned2, { geometry }]) => planned2 < sequence && Array.from(geometry.keys()).some((id) => planes.get(id) !== "underlay"));
      this.planeSequence = sequence;
      this.geometry = (_b = (_a = this.inFlight.get(sequence)) === null || _a === void 0 ? void 0 : _a.geometry) !== null && _b !== void 0 ? _b : /* @__PURE__ */ new Map();
      for (const planned2 of this.inFlight.keys()) {
        if (planned2 <= sequence)
          this.inFlight.delete(planned2);
      }
      this.planes = planes;
      this.canvasColor = (_c = layout.canvasColor) !== null && _c !== void 0 ? _c : null;
      return raised;
    }
    /** Native applied `layout`: tells each island it holds whether it is still held, once per sequence. */
    nativeApplied(layout) {
      const sequence = layout.layoutSeq;
      if (sequence <= this.appliedSequence)
        return Promise.resolve();
      this.appliedSequence = sequence;
      const ids = new Set(layout.components.map((component) => component.id));
      const creations = [];
      for (const [handle, sent] of this.sentIn) {
        const holds2 = ids.has(handle.islandId);
        const creation = handle.nativeLayoutApplied(holds2);
        if (holds2 && creation)
          creations.push(creation);
        if (!holds2 && sequence > sent)
          this.sentIn.delete(handle);
      }
      return Promise.all(creations).then(() => void 0);
    }
  };
  var HYDRATION_PROBE_FRAMES = 120;
  function isCustomElement(element) {
    return element.localName.includes("-");
  }
  var CompositionObserver = class {
    constructor(invalidate, onOpenRoot = () => void 0) {
      this.invalidate = invalidate;
      this.onOpenRoot = onOpenRoot;
      this.ancestors = /* @__PURE__ */ new Set();
      this.roots = /* @__PURE__ */ new Map();
      this.hydrationWatches = /* @__PURE__ */ new Map();
      this.pendingDefinitions = /* @__PURE__ */ new Map();
      this.hydrationFrameScheduled = false;
    }
    sync(elements) {
      const ancestors = /* @__PURE__ */ new Set();
      const desiredRoots = /* @__PURE__ */ new Set();
      for (const element of elements) {
        let ancestor = composedParentElement(element);
        const visited = /* @__PURE__ */ new Set();
        while (ancestor && !visited.has(ancestor)) {
          visited.add(ancestor);
          if (isCustomElement(ancestor)) {
            ancestors.add(ancestor);
            if (ancestor.shadowRoot)
              desiredRoots.add(ancestor.shadowRoot);
          }
          ancestor = composedParentElement(ancestor);
        }
      }
      this.ancestors = ancestors;
      for (const element of Array.from(this.hydrationWatches.keys())) {
        if (!ancestors.has(element))
          this.hydrationWatches.delete(element);
      }
      for (const [root, observation] of this.roots) {
        if (desiredRoots.has(root))
          continue;
        observation.observer.disconnect();
        root.removeEventListener("slotchange", observation.slotChange, true);
        this.roots.delete(root);
      }
      for (const root of desiredRoots)
        this.observeRoot(root);
      for (const ancestor of ancestors) {
        if (ancestor.shadowRoot) {
          this.hydrationWatches.delete(ancestor);
          continue;
        }
        this.watchAfterUpgrade(ancestor);
      }
    }
    observeRoot(root) {
      if (this.roots.has(root))
        return;
      const observer = new MutationObserver(() => this.invalidate());
      observer.observe(root, {
        attributes: true,
        characterData: true,
        childList: true,
        subtree: true
      });
      const slotChange = () => this.invalidate();
      root.addEventListener("slotchange", slotChange, true);
      this.roots.set(root, { observer, slotChange });
      this.onOpenRoot(root);
    }
    watchAfterUpgrade(element) {
      if (typeof customElements === "undefined")
        return;
      const name = element.localName;
      if (customElements.get(name)) {
        this.armHydrationWatch(element);
        return;
      }
      let definition = this.pendingDefinitions.get(name);
      if (!definition) {
        definition = customElements.whenDefined(name);
        this.pendingDefinitions.set(name, definition);
      }
      void definition.then(() => {
        this.pendingDefinitions.delete(name);
        let upgradedAncestor = false;
        for (const ancestor of this.ancestors) {
          if (ancestor.localName !== name)
            continue;
          upgradedAncestor = true;
          if (ancestor.shadowRoot)
            this.observeRoot(ancestor.shadowRoot);
          else
            this.armHydrationWatch(ancestor);
        }
        if (upgradedAncestor)
          this.invalidate();
      });
    }
    armHydrationWatch(element) {
      if (!this.ancestors.has(element) || this.hydrationWatches.has(element))
        return;
      this.hydrationWatches.set(element, HYDRATION_PROBE_FRAMES);
      this.scheduleHydrationFrame();
    }
    scheduleHydrationFrame() {
      if (this.hydrationFrameScheduled || this.hydrationWatches.size === 0)
        return;
      this.hydrationFrameScheduled = true;
      requestAnimationFrame(() => {
        this.hydrationFrameScheduled = false;
        let discoveredRoot = false;
        for (const [element, remaining] of this.hydrationWatches) {
          if (!this.ancestors.has(element) || !element.isConnected) {
            this.hydrationWatches.delete(element);
            continue;
          }
          if (element.shadowRoot) {
            this.hydrationWatches.delete(element);
            this.observeRoot(element.shadowRoot);
            discoveredRoot = true;
            continue;
          }
          if (remaining <= 1)
            this.hydrationWatches.delete(element);
          else
            this.hydrationWatches.set(element, remaining - 1);
        }
        if (discoveredRoot)
          this.invalidate();
        this.scheduleHydrationFrame();
      });
    }
  };
  var scriptedAnimations = {
    listeners: /* @__PURE__ */ new Set(),
    count: 0,
    /** A frozen prototype could not be wrapped: animations are then listed every frame. */
    unwatched: false,
    /** Paused animations a script set the time of since a plan took them, as a drag scrubs one. */
    scrubbed: /* @__PURE__ */ new Set()
  };
  var SCRIPTED_ANIMATION_WATCH = /* @__PURE__ */ Symbol.for("@capacitor/native-islands/scripted-animation-watch");
  function watchScriptedAnimations() {
    const wrap = (owner, name) => {
      const methods = owner;
      const original = methods === null || methods === void 0 ? void 0 : methods[name];
      if (!methods || typeof original !== "function" || original[SCRIPTED_ANIMATION_WATCH])
        return;
      const watched = function(...args) {
        const result = original.apply(this, args);
        scriptedAnimations.count += 1;
        for (const listener of scriptedAnimations.listeners)
          listener();
        return result;
      };
      Object.defineProperty(watched, SCRIPTED_ANIMATION_WATCH, { value: true });
      try {
        methods[name] = watched;
      } catch (_a) {
        scriptedAnimations.unwatched = true;
      }
    };
    if (typeof Element !== "undefined")
      wrap(Element.prototype, "animate");
    if (typeof Animation !== "undefined")
      wrap(Animation.prototype, "play");
    if (typeof Animation !== "undefined")
      wrap(Animation.prototype, "reverse");
    const time = typeof Animation !== "undefined" ? Object.getOwnPropertyDescriptor(Animation.prototype, "currentTime") : void 0;
    const setTime = time === null || time === void 0 ? void 0 : time.set;
    if (time && setTime && !setTime[SCRIPTED_ANIMATION_WATCH]) {
      const watched = function(value) {
        setTime.call(this, value);
        if (this.playState !== "paused")
          return;
        scriptedAnimations.scrubbed.add(this);
        for (const listener of scriptedAnimations.listeners)
          listener();
      };
      Object.defineProperty(watched, SCRIPTED_ANIMATION_WATCH, { value: true });
      try {
        Object.defineProperty(Animation.prototype, "currentTime", Object.assign(Object.assign({}, time), { set: watched }));
      } catch (_a) {
        scriptedAnimations.unwatched = true;
      }
    }
    const keyframes = typeof KeyframeEffect !== "undefined" ? KeyframeEffect.prototype : void 0;
    const setKeyframes = keyframes === null || keyframes === void 0 ? void 0 : keyframes.setKeyframes;
    if (keyframes && typeof setKeyframes === "function" && !setKeyframes[SCRIPTED_ANIMATION_WATCH]) {
      const watched = function(...args) {
        keyframeImpacts.delete(this);
        setKeyframes.apply(this, args);
      };
      Object.defineProperty(watched, SCRIPTED_ANIMATION_WATCH, { value: true });
      try {
        keyframes.setKeyframes = watched;
      } catch (_b) {
        keyframeImpactsUnwatched = true;
      }
    }
  }
  var keyframeImpacts = /* @__PURE__ */ new WeakMap();
  var keyframeImpactsUnwatched = false;
  function forgetKeyframeImpacts() {
    keyframeImpacts = /* @__PURE__ */ new WeakMap();
  }
  function effectImpactForProperty(propertyName) {
    if (/^(transform|transform-origin|transform-style|translate|scale|rotate|perspective|offset-.+)$/i.test(propertyName)) {
      return "local-composition";
    }
    if (/^(visibility|opacity|filter|backdrop-filter|mix-blend-mode|isolation|will-change|clip|clip-path|mask(?:-.+)?|background(?:-.+)?|border(?:-.+)?-radius|border-radius|z-index)$/i.test(propertyName)) {
      return "repaint";
    }
    if (/^(color|accent-color|caret-color|border(?:-(?:top|right|bottom|left|block(?:-start|-end)?|inline(?:-start|-end)?))?-color|outline-color|column-rule-color|text-decoration(?:-.+)?|text-emphasis(?:-.+)?|text-underline-offset|fill(?:-opacity)?|stroke(?:-.+)?|stop-(?:color|opacity)|flood-(?:color|opacity)|lighting-color|box-shadow|text-shadow)$/i.test(propertyName)) {
      return "none";
    }
    return "global-layout";
  }
  function transitionImpact(target, propertyName) {
    const impact = effectImpactForProperty(propertyName);
    if (impact !== "global-layout")
      return impact;
    if (/^outline-(width|offset|style)$/.test(propertyName))
      return "repaint";
    if (/^(border(-(top|right|bottom|left))?-width|padding(-(top|right|bottom|left))?)$/.test(propertyName) && target instanceof HTMLElement && hasFixedBorderBox(target)) {
      return "repaint";
    }
    return impact;
  }
  function hasFixedBorderBox(el) {
    if (typeof CSSUnitValue === "undefined" || computedStyle(el).boxSizing !== "border-box")
      return false;
    const style = el.computedStyleMap();
    return ["width", "height"].every((property) => {
      const value = style.get(property);
      return value instanceof CSSUnitValue && value.unit === "px";
    });
  }
  function normalizedCssPropertyName(propertyName) {
    return propertyName.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
  }
  var INLINE_TRANSLATION = /(^|;\s*)transform:\s*translate3d\(\s*-?[\d.]+px,\s*-?[\d.]+px,\s*0(?:px)?\s*\)\s*(?=;|$)/;
  var TRANSLATE_DECLARATION = /^transform:\s*translate3d\(\s*-?[\d.]+px,\s*-?[\d.]+px,\s*0(?:px)?\s*\)$/;
  function movesByTranslation(before, after) {
    if (before === after)
      return false;
    const declarations = (style) => (style !== null && style !== void 0 ? style : "").split(";").map((declaration) => declaration.trim()).filter(Boolean);
    const [was, now] = [declarations(before), declarations(after)];
    const transforms = [...was, ...now].filter((declaration) => declaration.startsWith("transform:"));
    if (transforms.length === 0 || !transforms.every((declaration) => TRANSLATE_DECLARATION.test(declaration)))
      return false;
    const rest = (list) => list.filter((declaration) => !declaration.startsWith("transform:")).join(";");
    return rest(was) === rest(now);
  }
  function translationOnly(before, after) {
    if (before === null || after === null)
      return false;
    const rest = (style) => {
      if (!INLINE_TRANSLATION.test(style))
        return null;
      const without = style.replace(INLINE_TRANSLATION, "$1");
      return without.includes("transform") ? null : without;
    };
    const restBefore = rest(before);
    return restBefore !== null && restBefore === rest(after);
  }
  var KEYFRAME_TIMING_FIELDS = /* @__PURE__ */ new Set(["offset", "computedOffset", "easing", "composite"]);
  function transitionPropertyOf(animation) {
    const property = animation.transitionProperty;
    return typeof property === "string" ? property : void 0;
  }
  function animationImpact(animation) {
    const transitionProperty = transitionPropertyOf(animation);
    if (transitionProperty !== void 0) {
      return transitionImpact(animationTarget(animation), transitionProperty);
    }
    const effect = animation.effect;
    if (typeof (effect === null || effect === void 0 ? void 0 : effect.getKeyframes) !== "function")
      return "global-layout";
    const known = keyframeImpactsUnwatched ? void 0 : keyframeImpacts.get(effect);
    if (known !== void 0)
      return known;
    const impact = keyframeImpact(effect);
    if (!keyframeImpactsUnwatched)
      keyframeImpacts.set(effect, impact);
    return impact;
  }
  function keyframeImpact(effect) {
    try {
      let impact = "none";
      for (const keyframe of effect.getKeyframes()) {
        for (const propertyName of Object.keys(keyframe)) {
          if (KEYFRAME_TIMING_FIELDS.has(propertyName))
            continue;
          const propertyImpact = effectImpactForProperty(normalizedCssPropertyName(propertyName));
          if (propertyImpact === "global-layout")
            return propertyImpact;
          if (impact !== "local-composition" && propertyImpact !== "none")
            impact = propertyImpact;
        }
      }
      return impact;
    } catch (_a) {
      return "global-layout";
    }
  }
  function animationTarget(animation) {
    var _a;
    const target = (_a = animation.effect) === null || _a === void 0 ? void 0 : _a.target;
    if (target instanceof Element)
      return target;
    const originatingElement = target === null || target === void 0 ? void 0 : target.element;
    return originatingElement instanceof Element ? originatingElement : null;
  }
  var contextMemo = /* @__PURE__ */ new WeakMap();
  var nearestContextMemo = /* @__PURE__ */ new WeakMap();
  var planMemo = null;
  var freshPlanMemo = () => ({
    order: /* @__PURE__ */ new WeakMap(),
    level: /* @__PURE__ */ new WeakMap(),
    phase: /* @__PURE__ */ new WeakMap(),
    topLayer: /* @__PURE__ */ new WeakMap()
  });
  var topLayerRoots = () => [document];
  function setTopLayerRoots(roots) {
    topLayerRoots = roots;
  }
  function queryState(root, selector) {
    if (typeof root.querySelector !== "function")
      return null;
    try {
      return root.querySelector(selector) !== null;
    } catch (_a) {
      return false;
    }
  }
  function anyTopLayerOpen() {
    if (document.fullscreenElement)
      return true;
    for (const root of topLayerRoots()) {
      for (const state of [":modal", ":popover-open"]) {
        const found = queryState(root, state);
        if (found !== false)
          return true;
      }
    }
    return false;
  }
  var topLayerSequence = 0;
  var topLayerOrder = /* @__PURE__ */ new WeakMap();
  function matchesState(element, selector) {
    try {
      return element.matches(selector);
    } catch (_a) {
      return false;
    }
  }
  function activeTopLayerAncestor(element) {
    var _a;
    if (planMemo) {
      (_a = planMemo.topLayerOpen) !== null && _a !== void 0 ? _a : planMemo.topLayerOpen = anyTopLayerOpen();
      if (!planMemo.topLayerOpen)
        return null;
    }
    let current = element;
    while (current) {
      if (current === document.fullscreenElement || matchesState(current, ":modal") || matchesState(current, ":popover-open")) {
        return current;
      }
      current = composedParentElement(current);
    }
    return null;
  }
  function noteTopLayerState(element, active) {
    if (active) {
      if (!topLayerOrder.has(element))
        topLayerOrder.set(element, ++topLayerSequence);
    } else {
      topLayerOrder.delete(element);
    }
  }
  function resetPaintOrderCache() {
    contextMemo = /* @__PURE__ */ new WeakMap();
    nearestContextMemo = /* @__PURE__ */ new WeakMap();
    if (planMemo)
      planMemo = freshPlanMemo();
  }
  function withPaintOrderScope(read) {
    const previous = planMemo;
    resetPaintOrderCache();
    planMemo = freshPlanMemo();
    try {
      return read();
    } finally {
      planMemo = previous;
    }
  }
  function remembered(memo, key, compute) {
    if (!memo)
      return compute();
    if (memo.has(key))
      return memo.get(key);
    const value = compute();
    memo.set(key, value);
    return value;
  }
  function isFlexOrGridItem(el) {
    const parent = composedParentElement(el);
    if (!parent)
      return false;
    const display = computedStyle(parent).display;
    return display === "flex" || display === "inline-flex" || display === "grid" || display === "inline-grid";
  }
  function hasEffectiveZIndex(el, style) {
    return style.zIndex !== "auto" && (style.position !== "static" || isFlexOrGridItem(el));
  }
  function establishesStackingContext(el) {
    const cached = contextMemo.get(el);
    if (cached !== void 0)
      return cached;
    let result;
    if (el === document.documentElement) {
      result = true;
    } else {
      const cs = computedStyle(el);
      result = hasEffectiveZIndex(el, cs) || cs.position === "fixed" || cs.position === "sticky" || parseFloat(cs.opacity) < 1 || cs.transform !== "none" || cs.translate !== void 0 && cs.translate !== "none" && cs.translate !== "" || cs.perspective !== "none" || cs.filter !== "none" || cs.backdropFilter !== void 0 && cs.backdropFilter !== "none" && cs.backdropFilter !== "" || cs.mixBlendMode !== "normal" || cs.isolation === "isolate" || cs.clipPath !== void 0 && cs.clipPath !== "none" && cs.clipPath !== "" || cs.maskImage !== void 0 && cs.maskImage !== "none" && cs.maskImage !== "" || /transform|opacity|filter|perspective|clip-path/.test(cs.willChange || "") || /paint|layout|strict|content/.test(cs.contain || "") || cs.containerType === "size" || cs.containerType === "inline-size";
    }
    contextMemo.set(el, result);
    return result;
  }
  function nearestContext(el) {
    const cached = nearestContextMemo.get(el);
    if (cached !== void 0)
      return cached;
    let parent = composedParentElement(el);
    while (parent && !establishesStackingContext(parent))
      parent = composedParentElement(parent);
    nearestContextMemo.set(el, parent);
    return parent;
  }
  function participationChain(el) {
    const chain = [el];
    for (let context = nearestContext(el); context; context = nearestContext(context))
      chain.push(context);
    return chain;
  }
  function paintsBelowAncestor(descendant, ancestor) {
    if (establishesStackingContext(ancestor))
      return false;
    let participant = descendant;
    let context = nearestContext(descendant);
    while (context && context !== ancestor && isComposedAncestor(ancestor, context)) {
      participant = context;
      context = nearestContext(context);
    }
    return stackLevel(participant) < 0;
  }
  function stackLevel(el) {
    return remembered(planMemo === null || planMemo === void 0 ? void 0 : planMemo.level, el, () => {
      const cs = computedStyle(el);
      if (hasEffectiveZIndex(el, cs)) {
        const z = parseInt(cs.zIndex, 10);
        if (!Number.isNaN(z))
          return z;
      }
      return 0;
    });
  }
  function paintUnit(el, context) {
    if (computedStyle(el).position !== "static" || establishesStackingContext(el))
      return el;
    for (let node = composedParentElement(el); node && node !== context; node = composedParentElement(node)) {
      if (computedStyle(node).position !== "static")
        return node;
    }
    return el;
  }
  function paintPhase(el) {
    return remembered(planMemo === null || planMemo === void 0 ? void 0 : planMemo.phase, el, () => {
      const cs = computedStyle(el);
      const level = stackLevel(el);
      if (level < 0)
        return 0;
      if (level > 0)
        return 5;
      if (establishesStackingContext(el) || cs.position !== "static")
        return 4;
      if (cs.float !== void 0 && cs.float !== "none")
        return 2;
      if (/^(inline|inline-block|inline-flex|inline-grid|ruby)/.test(cs.display))
        return 3;
      return 1;
    });
  }
  function compareComposedTreeOrder(a, b) {
    const chainA = [];
    const chainB = [];
    let current = a;
    while (current) {
      chainA.push(current);
      current = composedParentElement(current);
    }
    current = b;
    while (current) {
      chainB.push(current);
      current = composedParentElement(current);
    }
    const positionsB = new Map(chainB.map((element, index) => [element, index]));
    const commonIndexA = chainA.findIndex((element) => positionsB.has(element));
    if (commonIndexA < 0)
      return 0;
    const common = chainA[commonIndexA];
    const commonIndexB = positionsB.get(common);
    if (commonIndexB === void 0)
      return 0;
    if (commonIndexA === 0)
      return -1;
    if (commonIndexB === 0)
      return 1;
    const branchA = chainA[commonIndexA - 1];
    const branchB = chainB[commonIndexB - 1];
    if (branchA === branchB)
      return 0;
    const commonDisplay = computedStyle(common).display;
    if (/^(?:inline-)?(?:flex|grid)$/.test(commonDisplay)) {
      const orderA = Number.parseInt(computedStyle(branchA).order, 10) || 0;
      const orderB = Number.parseInt(computedStyle(branchB).order, 10) || 0;
      if (orderA !== orderB)
        return orderA - orderB;
    }
    const position = branchA.compareDocumentPosition(branchB);
    if (position & Node.DOCUMENT_POSITION_FOLLOWING)
      return -1;
    if (position & Node.DOCUMENT_POSITION_PRECEDING)
      return 1;
    return 0;
  }
  function comparePaintOrder(a, b) {
    var _a, _b;
    if (a === b)
      return 0;
    const memo = planMemo === null || planMemo === void 0 ? void 0 : planMemo.order;
    const known = (_a = memo === null || memo === void 0 ? void 0 : memo.get(a)) === null || _a === void 0 ? void 0 : _a.get(b);
    if (known !== void 0)
      return known;
    const order = paintOrder(a, b);
    if (memo) {
      for (const [first, second, value] of [
        [a, b, order],
        [b, a, -order]
      ]) {
        const row = (_b = memo.get(first)) !== null && _b !== void 0 ? _b : /* @__PURE__ */ new Map();
        row.set(second, value);
        memo.set(first, row);
      }
    }
    return order;
  }
  function paintOrder(a, b) {
    var _a, _b;
    const topA = remembered(planMemo === null || planMemo === void 0 ? void 0 : planMemo.topLayer, a, () => activeTopLayerAncestor(a));
    const topB = remembered(planMemo === null || planMemo === void 0 ? void 0 : planMemo.topLayer, b, () => activeTopLayerAncestor(b));
    if (topA !== topB) {
      if (topA && !topB)
        return 1;
      if (topB && !topA)
        return -1;
      if (topA && topB) {
        const orderA = (_a = topLayerOrder.get(topA)) !== null && _a !== void 0 ? _a : 0;
        const orderB = (_b = topLayerOrder.get(topB)) !== null && _b !== void 0 ? _b : 0;
        if (orderA !== orderB)
          return orderA - orderB;
        return compareComposedTreeOrder(topA, topB);
      }
    }
    if (isComposedAncestor(a, b))
      return paintsBelowAncestor(b, a) ? 1 : -1;
    if (isComposedAncestor(b, a))
      return paintsBelowAncestor(a, b) ? -1 : 1;
    const chainA = participationChain(a);
    const chainB = participationChain(b);
    const setB = new Set(chainB);
    const common = chainA.find((element) => setB.has(element));
    if (!common)
      return 0;
    if (common === a)
      return -1;
    if (common === b)
      return 1;
    let repA = chainA[chainA.indexOf(common) - 1];
    let repB = chainB[chainB.indexOf(common) - 1];
    if (repA === repB)
      return 0;
    const unitA = paintUnit(repA, common);
    const unitB = paintUnit(repB, common);
    if (unitA !== unitB) {
      repA = unitA;
      repB = unitB;
    }
    const levelA = stackLevel(repA);
    const levelB = stackLevel(repB);
    if (levelA !== levelB)
      return levelA - levelB;
    const phaseA = paintPhase(repA);
    const phaseB = paintPhase(repB);
    if (phaseA !== phaseB)
      return phaseA - phaseB;
    return compareComposedTreeOrder(repA, repB);
  }
  var STRUCTURAL = /* @__PURE__ */ new Set([
    "has",
    "not",
    "is",
    "where",
    "matches",
    "nth-child",
    "nth-last-child",
    "nth-of-type",
    "nth-last-of-type",
    "first-child",
    "last-child",
    "only-child",
    "first-of-type",
    "last-of-type",
    "only-of-type",
    "empty",
    "root"
  ]);
  function selectorInputs(selector) {
    var _a;
    if (selector.includes("\\"))
      return null;
    const unquoted = selector.replace(/"[^"]*"|'[^']*'/g, '""');
    const attributes = /* @__PURE__ */ new Set();
    let readable = true;
    const text = unquoted.replace(/\[[^\]]*\]/g, (bracket) => {
      var _a2;
      const name = (_a2 = /^\[\s*(?:[\w*-]*\|)?([\w-]+)\s*(?:[~|^$*]?=|\])/.exec(bracket)) === null || _a2 === void 0 ? void 0 : _a2[1];
      if (name)
        attributes.add(name.toLowerCase());
      else
        readable = false;
      return "[]";
    }).replace(/::[\w-]+/g, "");
    if (!readable)
      return null;
    if (text.includes("#"))
      attributes.add("id");
    const classes = /* @__PURE__ */ new Set();
    for (const name of (_a = text.match(/\.[^\s.#:[\]()>+~,*]+/g)) !== null && _a !== void 0 ? _a : [])
      classes.add(name.slice(1));
    return { classes, attributes, state: readsState(text), focus: /:focus/i.test(text) };
  }
  function subjectClasses(selector) {
    if (selector.includes("\\"))
      return [];
    let compound = lastCompound(selector).replace(/\[[^\]]*\]/g, "");
    for (let previous = ""; previous !== compound; ) {
      previous = compound;
      compound = compound.replace(/\([^()]*\)/g, "");
    }
    return Array.from(compound.matchAll(/\.([^\s.#:[\]()>+~,*]+)/g), (match) => match[1]);
  }
  function bare(selector) {
    const mask = (part) => part[0] + "_".repeat(part.length - 2) + part[part.length - 1];
    return selector.replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g, mask).replace(/\[[^\]]*\]/g, mask);
  }
  function readsState(compound) {
    var _a;
    for (const name of (_a = compound.match(/:[\w-]+/g)) !== null && _a !== void 0 ? _a : [])
      if (!STRUCTURAL.has(name.slice(1).toLowerCase()))
        return true;
    return false;
  }
  function stateAnchorsOf(selector) {
    const compounds = [];
    let depth = 0;
    let quote = "";
    let start = 0;
    for (let index = 0; index <= selector.length; index += 1) {
      const character = selector[index];
      if (quote !== "") {
        if (character === "\\")
          index += 1;
        else if (character === quote)
          quote = "";
      } else if (character === '"' || character === "'")
        quote = character;
      else if (character === "(" || character === "[")
        depth += 1;
      else if (character === ")" || character === "]")
        depth -= 1;
      else if (index === selector.length || depth === 0 && /[\s>+~]/.test(character)) {
        const compound = selector.slice(start, index).trim();
        if (compound !== "")
          compounds.push(compound);
        start = index + 1;
      }
    }
    const anchors = [];
    compounds.forEach((compound, index) => {
      if (!readsState(bare(compound)))
        return;
      if (index < compounds.length - 1)
        anchors.push(withoutPseudoClasses(compound));
      else if (/:has\(\s*[+~]|:(?:is|where|not|matches)\([^)]*[\s>+~]/i.test(bare(compound)))
        anchors.push("*");
    });
    return anchors;
  }
  function isNonLocal(selector) {
    const text = bare(selector);
    return /[+~]/.test(text) || /:(?:has|nth-|first-child|last-child|only-child|first-of-type|last-of-type|only-of-type|empty)/i.test(text);
  }
  function splitSelectorList(text) {
    const out = [];
    let depth = 0;
    let quote = null;
    let current = "";
    for (const character of text) {
      if (quote) {
        current += character;
        if (character === quote)
          quote = null;
        continue;
      }
      if (character === '"' || character === "'")
        quote = character;
      else if (character === "(" || character === "[")
        depth += 1;
      else if (character === ")" || character === "]")
        depth -= 1;
      else if (character === "," && depth === 0) {
        if (current.trim())
          out.push(current.trim());
        current = "";
        continue;
      }
      current += character;
    }
    if (current.trim())
      out.push(current.trim());
    return out;
  }
  function withoutPseudoElements(selector) {
    return selector.replace(/::[\w-]+(?:\([^)]*\))?/g, "").replace(/:(?:before|after|first-line|first-letter)\b/gi, "").trim();
  }
  function lastCompound(selector) {
    let depth = 0;
    let start = 0;
    const text = bare(selector);
    for (let index = 0; index < text.length; index += 1) {
      const character = text[index];
      if (character === "(" || character === "[")
        depth += 1;
      else if (character === ")" || character === "]")
        depth -= 1;
      else if (depth === 0 && /[\s>+~]/.test(character))
        start = index + 1;
    }
    return selector.slice(start).trim();
  }
  function withoutPseudoClasses(compound) {
    let out = "";
    let depth = 0;
    let skipping = false;
    for (const character of compound) {
      if (!skipping && depth === 0 && character === ":") {
        skipping = true;
        continue;
      }
      if (skipping) {
        if (character === "(")
          depth += 1;
        else if (character === ")")
          depth -= 1;
        else if (depth === 0 && /[.#[:]/.test(character)) {
          skipping = false;
          if (character === ":") {
            skipping = true;
            continue;
          }
          out += character;
        }
        continue;
      }
      out += character;
    }
    return out.trim() || "*";
  }
  var StyleScope = class {
    constructor(hasShadowRoots = () => false) {
      this.hasShadowRoots = hasShadowRoots;
      this.index = { phase: "unread" };
      this.sheets = [];
      this.matches = /* @__PURE__ */ new Map();
      this.containers = /* @__PURE__ */ new Map();
      this.changes = null;
    }
    get scoped() {
      return this.scopedRules() !== null;
    }
    /** The rules, where every change can be traced through them. */
    scopedRules() {
      return this.index.phase === "whole" && !this.hasShadowRoots() ? this.index.rules : null;
    }
    /** Reads the page's stylesheets ahead of the first plan that needs them. */
    readAhead() {
      var _a;
      for (const sheet of (_a = documentSheets()) !== null && _a !== void 0 ? _a : [])
        sheetSelectors(sheet);
    }
    invalidateIndex() {
      if (this.index.phase !== "unread")
        this.index = { phase: "stale" };
    }
    noteChange(records) {
      var _a;
      this.keepPresent(records);
      if (this.changes === "any")
        return;
      if (!records) {
        this.changes = "any";
        return;
      }
      const touched = (_a = this.changes) !== null && _a !== void 0 ? _a : { classes: /* @__PURE__ */ new Set(), attributes: /* @__PURE__ */ new Set(), style: false };
      this.changes = touched;
      for (const record of records) {
        const target = record.target;
        const name = record.attributeName;
        if (record.type !== "attributes" || !name || typeof target.getAttribute !== "function") {
          this.changes = "any";
          return;
        }
        if (name === "class") {
          const before = classTokens(record.oldValue);
          const now = classTokens(target.getAttribute("class"));
          for (const token of before)
            if (!now.has(token))
              touched.classes.add(token);
          for (const token of now)
            if (!before.has(token))
              touched.classes.add(token);
        } else if (name === "style") {
          touched.style = true;
        } else {
          touched.attributes.add(name.toLowerCase());
        }
      }
    }
    keepPresent(records) {
      var _a, _b, _c;
      const present = this.present;
      if (!present)
        return;
      if (!records) {
        this.present = void 0;
        return;
      }
      for (const record of records) {
        if (record.type === "attributes" && record.attributeName === "class") {
          for (const name of classTokens((_c = (_b = (_a = record.target).getAttribute) === null || _b === void 0 ? void 0 : _b.call(_a, "class")) !== null && _c !== void 0 ? _c : null))
            present.add(name);
        } else if (record.type === "childList") {
          for (const node of Array.from(record.addedNodes)) {
            if (typeof node.querySelectorAll !== "function")
              continue;
            const element = node;
            const classed = [element, ...Array.from(element.querySelectorAll("[class]"))];
            if (!classed.every((each) => addClasses(each, present))) {
              this.present = void 0;
              return;
            }
          }
        }
      }
    }
    collect() {
      const { phase } = this.index;
      if ((phase === "partial" || phase === "whole") && this.sheetsChanged())
        this.index = { phase: "stale" };
      if (this.index.phase === "unread" || this.index.phase === "stale") {
        const first = this.index.phase === "unread";
        this.rebuild(this.changes === null ? this.matches : null);
        this.changes = null;
        return first ? [] : "all";
      }
      const rules = this.scopedRules();
      if (!rules) {
        if (this.changes !== null)
          this.changes = "any";
        return [];
      }
      const changes = this.changes;
      this.changes = null;
      return [...changes === null ? [] : this.changedRoots(rules, changes), ...this.resizedContainers()];
    }
    /** The elements whose non-local rules matched differently after `changes`. */
    changedRoots(rules, changes) {
      var _a;
      const roots = [];
      const compare = (selector) => {
        var _a2;
        const now = new Set(queryAll(selector));
        const before = (_a2 = this.matches.get(selector)) !== null && _a2 !== void 0 ? _a2 : NONE;
        for (const element of now)
          if (!before.has(element))
            roots.push(element);
        for (const element of before)
          if (!now.has(element) && element.isConnected)
            roots.push(element);
        this.matches.set(selector, now);
      };
      const unmatched = [];
      for (const [selector, read] of rules.nonLocal) {
        if (changes !== "any" && !reads(read.inputs, changes))
          continue;
        if (((_a = this.matches.get(selector)) !== null && _a !== void 0 ? _a : NONE).size > 0) {
          compare(selector);
          continue;
        }
        if (this.possible(read.required))
          unmatched.push(selector);
      }
      for (const selector of matching(unmatched))
        compare(selector);
      for (const subject of rules.subjects)
        roots.push(...queryAll(subject));
      this.findContainers(rules);
      return roots;
    }
    /** The size containers whose size changed since last read, which restyles what they hold. */
    resizedContainers() {
      const resized = [];
      for (const [container, watched] of this.containers) {
        if (!container.isConnected) {
          this.containers.delete(container);
          continue;
        }
        const now = sizeKey(container, watched.type);
        if (now === watched.size)
          continue;
        watched.size = now;
        resized.push(container);
      }
      return resized;
    }
    rebuild(kept) {
      this.index = { phase: "partial" };
      this.matches = /* @__PURE__ */ new Map();
      this.containers.clear();
      this.present = void 0;
      const sheets = documentSheets();
      if (!sheets)
        return;
      this.sheets = sheets;
      const rules = readRuleIndex(sheets);
      if (!rules)
        return;
      this.index = { phase: "whole", rules };
      this.snapshot(rules, kept);
    }
    stateReach(target) {
      var _a;
      const rules = this.scopedRules();
      if (!rules || this.sheetsChanged())
        return "all";
      const anchors = rules.stateAnchors;
      const own = [];
      const subtrees = [];
      try {
        for (let node = target; node; node = node.parentElement) {
          own.push(node);
          if (anchors !== "" && node.matches(anchors))
            subtrees.push((_a = node.parentElement) !== null && _a !== void 0 ? _a : node);
        }
      } catch (_b) {
        return "all";
      }
      return { own, subtrees };
    }
    sheetsChanged() {
      const current = documentSheets();
      if (!current)
        return false;
      return current.length !== this.sheets.length || current.some((sheet, index) => sheet !== this.sheets[index]);
    }
    /** Whether a rule whose subject needs the `required` classes can match, from the classes on the page. */
    possible(required) {
      if (required.length === 0)
        return true;
      if (this.present === void 0)
        this.present = presentClasses();
      const present = this.present;
      return present === null || required.every((name) => present.has(name));
    }
    snapshot(rules, kept) {
      const unread = [];
      for (const [selector, read] of rules.nonLocal) {
        const known = kept === null || kept === void 0 ? void 0 : kept.get(selector);
        if (known)
          this.matches.set(selector, known);
        else if (this.possible(read.required))
          unread.push(selector);
      }
      for (const selector of matching(unread))
        this.matches.set(selector, new Set(queryAll(selector)));
      this.findContainers(rules);
    }
    findContainers(rules) {
      const found = /* @__PURE__ */ new Map();
      const visited = /* @__PURE__ */ new Set();
      for (const selector of rules.containerRules) {
        for (const element of queryAll(selector)) {
          for (let node = element.parentElement; node; node = node.parentElement) {
            if (visited.has(node))
              break;
            visited.add(node);
            const style = computedStyle(node);
            const type = style.getPropertyValue("container-type").trim();
            if (type === "" || type === "normal")
              continue;
            const vertical = /^vertical|^sideways/.test(style.getPropertyValue("writing-mode").trim());
            found.set(node, `${type}${vertical ? " vertical" : ""}`);
          }
        }
      }
      for (const container of this.containers.keys())
        if (!found.has(container))
          this.containers.delete(container);
      for (const [container, type] of found) {
        if (!this.containers.has(container))
          this.containers.set(container, { type, size: sizeKey(container, type) });
      }
    }
  };
  function readRuleIndex(sheets) {
    const all = sheetSelectorSets();
    for (const sheet of sheets) {
      const read = sheetSelectors(sheet);
      if (!read)
        return null;
      for (const kind of SELECTOR_KINDS)
        for (const selector of read[kind])
          all[kind].add(selector);
    }
    return {
      nonLocal: new Map(Array.from(all.nonLocal, (selector) => [selector, selectorRead(selector)])),
      subjects: [...all.subjects],
      containerRules: [...all.containerRules],
      stateAnchors: [...all.stateAnchors].join(", ")
    };
  }
  var selectorReads = /* @__PURE__ */ new Map();
  function selectorRead(selector) {
    let read = selectorReads.get(selector);
    if (!read) {
      read = { inputs: selectorInputs(selector), required: subjectClasses(selector) };
      selectorReads.set(selector, read);
    }
    return read;
  }
  function documentSheets() {
    var _a;
    if (typeof document === "undefined" || !document.styleSheets)
      return null;
    return [
      ...Array.from(document.styleSheets),
      ...(_a = document.adoptedStyleSheets) !== null && _a !== void 0 ? _a : []
    ];
  }
  var SELECTOR_KINDS = ["nonLocal", "subjects", "containerRules", "stateAnchors"];
  function sheetSelectorSets() {
    return { nonLocal: /* @__PURE__ */ new Set(), subjects: /* @__PURE__ */ new Set(), containerRules: /* @__PURE__ */ new Set(), stateAnchors: /* @__PURE__ */ new Set() };
  }
  var sheetReads = /* @__PURE__ */ new WeakMap();
  function sheetSelectors(sheet) {
    let rules;
    try {
      rules = sheet.cssRules;
    } catch (_a) {
      return null;
    }
    const known = sheetReads.get(sheet);
    if (known && known.rules === rules.length)
      return known.read;
    const read = sheetSelectorSets();
    let imports = false;
    const walk = (list, inContainer, parent) => {
      var _a, _b;
      for (const rule of Array.from(list)) {
        const style = rule;
        if (typeof style.selectorText === "string") {
          const selectors = splitSelectorList(style.selectorText).map((selector) => nested(selector, parent));
          const nestedRules = style.cssRules;
          if (nestedRules && nestedRules.length > 0) {
            const own = selectors.map(withoutPseudoElements).filter((selector) => selector !== "");
            if (own.length === 0 || !walk(nestedRules, inContainer, own.join(", ")))
              return false;
          }
          for (const selector of selectors) {
            const queried = withoutPseudoElements(selector);
            if (queried === "")
              continue;
            if (inContainer)
              read.containerRules.add(queried);
            for (const anchor of stateAnchorsOf(queried))
              read.stateAnchors.add(queryable(anchor) ? anchor : "*");
            if (!isNonLocal(selector))
              continue;
            if (queryable(queried))
              read.nonLocal.add(queried);
            else {
              const subject = withoutPseudoClasses(lastCompound(queried));
              if (!queryable(subject))
                return false;
              read.subjects.add(subject);
            }
          }
          continue;
        }
        const name = (_b = (_a = rule.constructor) === null || _a === void 0 ? void 0 : _a.name) !== null && _b !== void 0 ? _b : "";
        if (name === "CSSScopeRule")
          return false;
        const imported = rule.styleSheet;
        if (imported) {
          imports = true;
          let inner;
          try {
            inner = imported.cssRules;
          } catch (_c) {
            return false;
          }
          if (!walk(inner, inContainer, parent))
            return false;
          continue;
        }
        const grouped = rule.cssRules;
        if (grouped && !walk(grouped, inContainer || name === "CSSContainerRule", parent))
          return false;
      }
      return true;
    };
    const result = walk(rules, false, null) ? read : null;
    if (!imports)
      sheetReads.set(sheet, { rules: rules.length, read: result });
    return result;
  }
  function classTokens(value) {
    return new Set((value !== null && value !== void 0 ? value : "").split(/\s+/).filter(Boolean));
  }
  function reads(inputs, touched) {
    if (!inputs)
      return true;
    for (const name of touched.classes)
      if (inputs.classes.has(name))
        return true;
    if (touched.classes.size > 0 && inputs.attributes.has("class"))
      return true;
    if (touched.style && (inputs.focus || inputs.attributes.has("style")))
      return true;
    if (touched.attributes.size > 0) {
      if (inputs.state)
        return true;
      for (const name of touched.attributes)
        if (inputs.attributes.has(name))
          return true;
    }
    return false;
  }
  function nested(selector, parent) {
    if (parent === null)
      return selector;
    const anchor = `:is(${parent})`;
    return selector.includes("&") ? selector.split("&").join(anchor) : `${anchor} ${selector}`;
  }
  function recordRoots(record) {
    var _a;
    const target = record.target;
    if (typeof ShadowRoot !== "undefined" && target instanceof ShadowRoot)
      return "all";
    const element = target instanceof Element ? target : target.parentElement;
    if (!element)
      return [];
    if (isStyleSource(element))
      return "all";
    if (record.type !== "childList")
      return [element];
    const roots = [element];
    for (const node of [...Array.from(record.addedNodes), ...Array.from(record.removedNodes)]) {
      if (!(node instanceof Element))
        continue;
      if (isStyleSource(node) || ((_a = node.querySelector) === null || _a === void 0 ? void 0 : _a.call(node, 'style, link[rel~="stylesheet"]')))
        return "all";
    }
    for (const node of Array.from(record.addedNodes))
      if (node instanceof Element)
        roots.push(node);
    return roots;
  }
  function isStyleSource(element) {
    var _a;
    const tag = element.tagName.toUpperCase();
    return tag === "STYLE" || tag === "LINK" && /(?:^|\s)stylesheet(?:\s|$)/i.test((_a = element.getAttribute("rel")) !== null && _a !== void 0 ? _a : "");
  }
  function queryAll(selector) {
    try {
      return Array.from(document.querySelectorAll(selector));
    } catch (_a) {
      return [];
    }
  }
  var NONE = /* @__PURE__ */ new Set();
  var UNMATCHED_BATCH = 8;
  function matching(selectors) {
    const found = [];
    for (let start = 0; start < selectors.length; start += UNMATCHED_BATCH) {
      const batch = selectors.slice(start, start + UNMATCHED_BATCH);
      if (batch.length > 1 && queryNone(batch.join(", ")))
        continue;
      found.push(...batch);
    }
    return found;
  }
  function presentClasses() {
    try {
      const found = /* @__PURE__ */ new Set();
      for (const element of Array.from(document.querySelectorAll("[class]")))
        if (!addClasses(element, found))
          return null;
      return found;
    } catch (_a) {
      return null;
    }
  }
  function addClasses(element, into) {
    const list = element.classList;
    if (!list)
      return false;
    for (const name of Array.from(list))
      into.add(name);
    return true;
  }
  function queryNone(selectors) {
    try {
      return document.querySelectorAll(selectors).length === 0;
    } catch (_a) {
      return false;
    }
  }
  function queryable(selector) {
    if (selector === "")
      return false;
    try {
      document.querySelectorAll(selector);
      return true;
    } catch (_a) {
      return false;
    }
  }
  function sizeKey(element, type) {
    const box = element.getBoundingClientRect();
    const width = Math.round(box.width * 2);
    const height = Math.round(box.height * 2);
    if (!/\binline-size\b/.test(type))
      return `${width}x${height}`;
    return /\bvertical\b/.test(type) ? `${height}` : `${width}`;
  }
  var SCOPED_STATE_EVENTS = /* @__PURE__ */ new Set([
    "pointerover",
    "pointerout",
    "pointerdown",
    "pointerup",
    "pointercancel",
    "focusin",
    "focusout",
    "input",
    "change"
  ]);
  var STYLE_STATE_EVENTS = [
    ...SCOPED_STATE_EVENTS,
    "beforetoggle",
    "toggle",
    "close",
    "cancel",
    "contentvisibilityautostatechange"
  ];
  function passingNodes(records) {
    const seen = /* @__PURE__ */ new Set();
    const passing = /* @__PURE__ */ new Set();
    for (const record of records) {
      if (record.type !== "childList")
        continue;
      for (const node of record.removedNodes)
        seen.add(node);
      for (const node of record.addedNodes) {
        if (!seen.has(node) && !node.isConnected)
          passing.add(node);
        seen.add(node);
      }
    }
    return passing;
  }
  function leftNoTrace(record, passing) {
    if (!record.target.isConnected)
      return true;
    if (record.type !== "childList")
      return false;
    const nodes = [...record.addedNodes, ...record.removedNodes];
    return nodes.length > 0 && nodes.every((node) => passing.has(node));
  }
  var PageWatch = class {
    constructor(host, onOpenRoot) {
      this.host = host;
      this.noted = { scriptTranslated: false, domChanged: false };
      this.styleScope = new StyleScope(() => this.shadowRoots().length > 0);
      this.mutationObserver = null;
      this.resizeObserver = null;
      this.sheetsAhead = false;
      this.sized = /* @__PURE__ */ new Map();
      this.roots = /* @__PURE__ */ new Set();
      this.listeners = [
        ...this.host.effects.listeners,
        ["load", (event) => this.onLoad(event)],
        ...STYLE_STATE_EVENTS.flatMap((eventName) => [
          [eventName, (event) => this.onStyleStateChange(event)],
          [eventName, (event) => this.onTopLayerState(event)]
        ])
      ];
      this.onScroll = (event) => {
        const target = event === null || event === void 0 ? void 0 : event.target;
        const scroller = target instanceof Element && target !== document.scrollingElement ? target : null;
        const scriptScroller = scroller !== null && this.host.link.innerScrollMode === "native" && scrollsOnlyFromScript(computedStyle(scroller));
        const movesIslands = scroller === null || this.host.natives.some((handle) => isComposedAncestor(scroller, handle.el));
        if (movesIslands && !scriptScroller)
          this.host.frames.noteScroll();
        this.host.frames.wake();
      };
      this.compositionObserver = new CompositionObserver(() => host.refresh(), onOpenRoot);
    }
    start() {
      this.readSheetsAhead();
      watchScriptedAnimations();
      scriptedAnimations.listeners.add(() => {
        this.host.effects.markDue();
        if (scriptedAnimations.scrubbed.size > 0 && !this.host.effects.scrubsFollowed())
          this.host.refresh();
        else
          this.host.frames.wake();
      });
      setTopLayerRoots(() => [document, ...this.shadowRoots()]);
      this.mutationObserver = new MutationObserver((records) => this.host.handleDomMutations(records));
      this.mutationObserver.observe(document.documentElement, {
        attributes: true,
        attributeOldValue: true,
        characterData: true,
        childList: true,
        subtree: true
      });
      if (typeof ResizeObserver !== "undefined") {
        this.resizeObserver = new ResizeObserver((entries) => {
          const root = entries.find((entry) => entry.target === document.documentElement);
          const width = root === null || root === void 0 ? void 0 : root.contentRect.width;
          const widened = width !== void 0 && width !== this.rootWidth;
          if (width !== void 0)
            this.rootWidth = width;
          if (!this.styleScope.scoped || widened)
            this.host.scene.forgetLayers();
          else if (this.host.frames.plannedThisFrame)
            return;
          this.host.refresh();
        });
        this.resizeObserver.observe(document.documentElement);
        for (const element of this.sized.keys())
          this.resizeObserver.observe(element);
      }
      this.observeRoot(document);
    }
    /** Watches `element`'s size until as many `unobserveSize` calls release it. */
    observeSize(element) {
      var _a, _b;
      const count = (_a = this.sized.get(element)) !== null && _a !== void 0 ? _a : 0;
      this.sized.set(element, count + 1);
      if (count === 0)
        (_b = this.resizeObserver) === null || _b === void 0 ? void 0 : _b.observe(element);
    }
    unobserveSize(element) {
      var _a;
      const count = this.sized.get(element);
      if (count === void 0)
        return;
      if (count > 1) {
        this.sized.set(element, count - 1);
        return;
      }
      this.sized.delete(element);
      (_a = this.resizeObserver) === null || _a === void 0 ? void 0 : _a.unobserve(element);
    }
    observeRoot(root) {
      if (this.roots.has(root))
        return;
      this.roots.add(root);
      for (const [eventName, listener] of this.listeners)
        root.addEventListener(eventName, listener, true);
      root.addEventListener("scroll", this.onScroll, { capture: true, passive: true });
    }
    unobserveRoot(root) {
      if (!this.roots.delete(root))
        return;
      for (const [eventName, listener] of this.listeners)
        root.removeEventListener(eventName, listener, true);
      root.removeEventListener("scroll", this.onScroll, { capture: true });
    }
    /**
     * Mutations not yet delivered, except the runtime's own writes to `box`'s style, which a read
     * made: those that found it as one of `written`. The page's own change to it is kept.
     */
    takePendingMutations(box, written) {
      var _a, _b;
      return ((_b = (_a = this.mutationObserver) === null || _a === void 0 ? void 0 : _a.takeRecords()) !== null && _b !== void 0 ? _b : []).filter((record) => record.target !== box || record.attributeName !== "style" || !written.has(record.oldValue));
    }
    /** What changed since the last plan. */
    get changes() {
      return this.noted;
    }
    /** What changed since the last plan; the next plan starts from nothing. */
    takeChanges() {
      const changes = Object.assign({}, this.noted);
      this.noted.scriptTranslated = false;
      this.noted.domChanged = false;
      return changes;
    }
    /** Where style may have changed since the last plan, or 'all'; the next plan starts from nothing. */
    takeRestyled() {
      return this.styleScope.collect();
    }
    /** Watches what can change how `elements` composite without a mutation or a resize. */
    observeComposition(elements) {
      this.compositionObserver.sync(elements);
    }
    /** Notes what `records` changed and forgets the layers it reaches; null when it changed nothing seen. */
    noteMutations(records) {
      const passing = passingNodes(records);
      if (records.some((record) => record.type === "childList" && !leftNoTrace(record, passing)))
        this.host.effects.forgetRoots();
      const change = { records: [], hosts: [], reachesAll: false, uncovering: false };
      const roots = [];
      for (const record of records) {
        if (this.host.link.isFenceRecord(record) || leftNoTrace(record, passing))
          continue;
        if (typeof ShadowRoot !== "undefined" && record.target instanceof ShadowRoot) {
          change.reachesAll = true;
          continue;
        }
        const target = record.target instanceof Element ? record.target : record.target.parentElement;
        if (!target || this.changesNothing(record, target) || this.dragFollowed(record, target))
          continue;
        if (this.host.scene.notePageChange(target, record.type === "attributes" ? record.attributeName : void 0))
          change.uncovering = true;
        change.records.push(record);
        change.hosts.push(record.type === "attributes" ? target.parentElement : target);
        if (record.type === "attributes" && record.attributeName === "style") {
          const style = target.getAttribute("style");
          if (movesByTranslation(record.oldValue, style)) {
            this.noted.scriptTranslated = true;
            this.host.effects.noteTranslated(target);
          }
          if (translationOnly(record.oldValue, style))
            continue;
        }
        this.noted.domChanged = true;
        const reached = recordRoots(record);
        if (reached === "all")
          change.reachesAll = true;
        else
          roots.push(...reached);
      }
      if (!change.reachesAll && change.records.length === 0)
        return null;
      if (change.reachesAll) {
        this.styleScope.invalidateIndex();
        forgetKeyframeImpacts();
      }
      if (change.reachesAll || !this.styleScope.scoped)
        this.host.scene.forgetLayers();
      else {
        this.styleScope.noteChange(change.records);
        for (const root of outermost(roots))
          this.host.scene.forgetLayers(root);
      }
      return change;
    }
    /** Whether `record` only moves `target` on with the touch native already drags it with. */
    dragFollowed(record, target) {
      if (record.type !== "attributes" || record.attributeName !== "style")
        return false;
      const style = target.getAttribute("style");
      if (!translationOnly(record.oldValue, style) || !this.host.effects.followsDrag(target))
        return false;
      this.noted.scriptTranslated = true;
      return true;
    }
    shadowRoots() {
      return Array.from(this.roots).filter((root) => typeof ShadowRoot !== "undefined" && root instanceof ShadowRoot);
    }
    /** A change inside hosted content, to an attribute's own value, or that the runtime wrote itself. */
    changesNothing(record, target) {
      if (changesOnlyHostedContent(target, record.type === "childList"))
        return true;
      if (record.type !== "attributes")
        return false;
      if (record.attributeName && target.getAttribute(record.attributeName) === record.oldValue)
        return true;
      return target instanceof HTMLElement && this.host.writes.wrote(target, record.attributeName);
    }
    onLoad(event) {
      var _a;
      if (event.target instanceof HTMLStyleElement || event.target instanceof HTMLLinkElement && /(?:^|\s)stylesheet(?:\s|$)/i.test((_a = event.target.getAttribute("rel")) !== null && _a !== void 0 ? _a : "")) {
        this.styleScope.invalidateIndex();
        this.host.scene.forgetLayers();
        this.readSheetsAhead();
      }
      this.host.refresh();
    }
    /** Reads the page's stylesheets once it is next idle, so a plan does not wait on them. */
    readSheetsAhead() {
      var _a;
      if (this.sheetsAhead)
        return;
      this.sheetsAhead = true;
      const idle = (_a = globalThis.requestIdleCallback) !== null && _a !== void 0 ? _a : ((read) => setTimeout(read));
      idle(() => {
        this.sheetsAhead = false;
        this.styleScope.readAhead();
      });
    }
    onStyleStateChange(event) {
      const pointerType = event.pointerType;
      if ((pointerType === "touch" || pointerType === "") && event.type !== "pointerup") {
        if (event.type === "pointerdown")
          this.host.link.publishOffsets();
        this.host.frames.wake();
        return;
      }
      const reach = SCOPED_STATE_EVENTS.has(event.type) && event.target instanceof Element ? this.styleScope.stateReach(event.target) : "all";
      if (reach === "all")
        this.host.scene.forgetLayers();
      else {
        for (const element of reach.own)
          this.host.scene.forgetLayers(element, true);
        for (const root of outermost(reach.subtrees))
          this.host.scene.forgetLayers(root);
      }
      this.host.refresh();
    }
    onTopLayerState(event) {
      if (!(event.target instanceof Element))
        return;
      if (event.type === "beforetoggle") {
        noteTopLayerState(event.target, event.newState === "open");
      } else if (event.type === "close" || event.type === "cancel") {
        noteTopLayerState(event.target, false);
      } else {
        const owner = activeTopLayerAncestor(event.target);
        if (owner)
          noteTopLayerState(owner, true);
      }
    }
  };
  var MIN_SAMPLED_SCALE = 0.05;
  var lengthZoom = null;
  function transitionLengthZoom() {
    var _a, _b, _c, _d;
    if ((lengthZoom === null || lengthZoom === void 0 ? void 0 : lengthZoom.document) === document)
      return lengthZoom.zoom;
    let zoom = 1;
    let probe = null;
    try {
      probe = document.createElement("div");
      probe.style.cssText = "position:fixed;left:0;top:0;width:1px;height:1px;visibility:hidden;pointer-events:none;transition:transform 1000s linear";
      ((_a = document.body) !== null && _a !== void 0 ? _a : document.documentElement).append(probe);
      void getComputedStyle(probe).transform;
      probe.style.transform = "translateX(100px)";
      const transition = probe.getAnimations().find((animation) => transitionPropertyOf(animation) === "transform");
      const keyframes = (_c = (_b = transition === null || transition === void 0 ? void 0 : transition.effect) === null || _b === void 0 ? void 0 : _b.getKeyframes()) !== null && _c !== void 0 ? _c : [];
      const to = (_d = keyframes[keyframes.length - 1]) === null || _d === void 0 ? void 0 : _d.transform;
      const read = typeof to === "string" ? translationOf(to, "transform", 1, 1) : null;
      if (read && read.x > 0)
        zoom = round4(read.x / 100);
      transition === null || transition === void 0 ? void 0 : transition.cancel();
    } catch (_e) {
      zoom = 1;
    } finally {
      probe === null || probe === void 0 ? void 0 : probe.remove();
    }
    lengthZoom = { document, zoom };
    return zoom;
  }
  function isIdentity(transform) {
    const motion = transformOf(transform, "transform", 0, 0);
    return !!motion && motion.x === 0 && motion.y === 0 && motion.sx === 1 && motion.sy === 1;
  }
  function currentScale(element, property) {
    const motion = transformOf(computedStyle(element).getPropertyValue(property), property, 0, 0);
    return motion && [motion.sx, motion.sy];
  }
  function ownScale(element, width, height) {
    var _a;
    const style = computedStyle(element);
    const property = transformOf(style.getPropertyValue("scale"), "scale", width, height);
    const transform = (_a = transformOf(style.transform, "transform", width, height)) !== null && _a !== void 0 ? _a : { sx: 1, sy: 1 };
    if (!property)
      return null;
    return { sx: property.sx * transform.sx, sy: property.sy * transform.sy };
  }
  function scaleSample(element, property) {
    var _a;
    const current = currentScale(element, property);
    const origin = ((_a = computedStyle(element).transformOrigin) !== null && _a !== void 0 ? _a : "").trim().split(/\s+/).map((part) => Number.parseFloat(part));
    if (!current || origin.length < 2 || !origin.slice(0, 2).every(Number.isFinite))
      return null;
    return { property, current, originX: round4(origin[0]), originY: round4(origin[1]) };
  }
  function elementFrame(element, allowScale) {
    const rect = element.getBoundingClientRect();
    const html = element instanceof HTMLElement ? element : null;
    const scaled = (drawn, laid) => laid === void 0 || laid <= 0 || Math.abs(drawn - laid) <= 1 ? { size: drawn, scale: 1 } : { size: laid, scale: drawn / laid };
    const horizontal = scaled(rect.width, html === null || html === void 0 ? void 0 : html.offsetWidth);
    const vertical = scaled(rect.height, html === null || html === void 0 ? void 0 : html.offsetHeight);
    const own = allowScale ? ownScale(element, horizontal.size, vertical.size) : { sx: 1, sy: 1 };
    if (own === null)
      return null;
    const parent = composedParentElement(element);
    const turned = parent ? drawnLinear(parent) : IDENTITY;
    return {
      width: horizontal.size,
      height: vertical.size,
      parent: isAxisAligned(turned) ? [
        own.sx === 1 ? horizontal.scale : rect.width / (horizontal.size || 1) / own.sx,
        0,
        0,
        own.sy === 1 ? vertical.scale : rect.height / (vertical.size || 1) / own.sy
      ] : turned
    };
  }
  function percent(value) {
    if (typeof value === "number")
      return value;
    const unit = value;
    return (unit === null || unit === void 0 ? void 0 : unit.unit) === "percent" && typeof unit.value === "number" ? unit.value : Number.NaN;
  }
  function pixels$1(value) {
    const unit = value;
    return (unit === null || unit === void 0 ? void 0 : unit.unit) === "px" && typeof unit.value === "number" ? unit.value : Number.NaN;
  }
  function scrollRangeOf(animation) {
    var _a;
    const timeline = animation.timeline;
    if (!timeline || !("source" in timeline))
      return void 0;
    const source = timeline.source;
    if (!source)
      return null;
    const style = computedStyle(source);
    if (((_a = style.writingMode) !== null && _a !== void 0 ? _a : "") !== "" && !style.writingMode.startsWith("horizontal"))
      return null;
    const axis = timeline.axis === "inline" || timeline.axis === "x" ? "x" : "y";
    if (axis === "x" && style.direction === "rtl")
      return null;
    if ("subject" in timeline) {
      const start = pixels$1(timeline.startOffset);
      const end2 = pixels$1(timeline.endOffset);
      return end2 > start ? { source, axis, start: round2(start), end: round2(end2) } : null;
    }
    const end = axis === "y" ? source.scrollHeight - source.clientHeight : source.scrollWidth - source.clientWidth;
    return end > 0 ? { source, axis, start: 0, end: round2(end) } : null;
  }
  function filledInRange(timing, range, rate) {
    const end = range.end - range.start;
    const max = range.axis === "y" ? range.source.scrollHeight - range.source.clientHeight : range.source.scrollWidth - range.source.clientWidth;
    const local = (offset) => {
      var _a;
      return ((offset - range.start) / end * 100 - ((_a = timing.scrollStart) !== null && _a !== void 0 ? _a : 0)) * rate;
    };
    const [first, last] = [local(Math.max(range.start, 0)), local(Math.min(range.end, max))].sort((a, b) => a - b);
    const active = timing.delay + timing.duration * timing.iterations;
    const backwards = timing.fill === "backwards" || timing.fill === "both";
    const forwards = timing.fill === "forwards" || timing.fill === "both";
    return (backwards || first >= timing.delay - 0.01) && (forwards || last <= active + 0.01);
  }
  function readTiming(animation, effect, captureGeometry, range) {
    var _a, _b, _c, _d, _e;
    const timing = effect.getComputedTiming();
    const time = range ? percent : (value) => typeof value === "number" ? value : Number.NaN;
    const easing = parseEasing(typeof timing.easing === "string" ? timing.easing : void 0);
    const duration = time(timing.duration);
    const iterations = (_a = timing.iterations) !== null && _a !== void 0 ? _a : 1;
    const delay = time((_b = timing.delay) !== null && _b !== void 0 ? _b : 0);
    const endDelay = time((_c = timing.endDelay) !== null && _c !== void 0 ? _c : 0);
    const fill = timing.fill === "auto" || timing.fill === void 0 ? "none" : timing.fill;
    const direction = (_d = timing.direction) !== null && _d !== void 0 ? _d : "normal";
    const iterationStart = (_e = timing.iterationStart) !== null && _e !== void 0 ? _e : 0;
    const currentTime = range ? percent(animation.currentTime) : typeof animation.currentTime === "number" ? animation.currentTime : 0;
    if (easing === null || !Number.isFinite(duration) || duration <= 0 || !(iterations >= 0))
      return null;
    if (!Number.isFinite(delay) || !Number.isFinite(endDelay) || !Number.isFinite(currentTime))
      return null;
    if (!Number.isFinite(animation.playbackRate) || animation.playbackRate === 0)
      return null;
    const read = { easing, duration, iterations, delay, endDelay, iterationStart, direction, fill, currentTime };
    if (range) {
      const scrollStart = percent(animation.startTime);
      if (!Number.isFinite(scrollStart))
        return null;
      const scrolled = Object.assign(Object.assign({}, read), { measuresNow: captureGeometry, startsAtFirstFrame: false, scrollStart });
      return filledInRange(scrolled, range, animation.playbackRate) ? scrolled : null;
    }
    const roundedStart = delay === 0 && currentTime < 0 && currentTime >= -0.5 && direction === "normal" && !iterationStart;
    if (currentTime < delay && fill !== "backwards" && fill !== "both" && !roundedStart)
      return null;
    return Object.assign(Object.assign({}, read), { measuresNow: captureGeometry || roundedStart, startsAtFirstFrame: !iterationStart && (direction === "normal" || direction === "alternate") });
  }
  function keyframeValues(name, value, frame, properties, allowScale, pxScale) {
    if (name === "transform" || name === "translate") {
      if (properties.transform !== null && properties.transform !== name)
        return null;
      properties.transform = name;
      const motion = transformOf(value, name, frame.width, frame.height, pxScale);
      if (!motion)
        return null;
      const values = [];
      if (name === "transform" && allowScale) {
        if (properties.scale !== null && properties.scale !== "transform")
          return null;
        properties.scale = "transform";
        values.push(["scale", [round4(motion.sx), round4(motion.sy)]]);
      } else if (motion.sx !== 1 || motion.sy !== 1) {
        return null;
      }
      values.push(["translate", applyLinear(frame.parent, motion.x, motion.y).map(round4)]);
      return values;
    }
    if (name === "scale" && allowScale) {
      if (properties.scale !== null && properties.scale !== "scale")
        return null;
      properties.scale = "scale";
      const motion = transformOf(value, "scale", frame.width, frame.height);
      return motion && [["scale", [round4(motion.sx), round4(motion.sy)]]];
    }
    if (name === "visibility")
      return [];
    if (name === "opacity") {
      const opacity = Number.parseFloat(value);
      return Number.isFinite(opacity) ? [["opacity", [round4(Math.min(1, Math.max(0, opacity)))]]] : null;
    }
    return null;
  }
  function channelKeyframes(effect, frame, properties, allowScale, pxScale) {
    var _a, _b;
    const perChannel = /* @__PURE__ */ new Map();
    for (const keyframe of effect.getKeyframes()) {
      const offset = (_a = keyframe.computedOffset) !== null && _a !== void 0 ? _a : keyframe.offset;
      if (typeof offset !== "number" || !Number.isFinite(offset))
        return null;
      if (keyframe.composite !== void 0 && keyframe.composite !== "auto" && keyframe.composite !== "replace") {
        return null;
      }
      const easing = parseEasing(typeof keyframe.easing === "string" ? keyframe.easing : void 0);
      if (easing === null)
        return null;
      for (const [name, raw] of Object.entries(keyframe)) {
        if (KEYFRAME_TIMING_FIELDS.has(name))
          continue;
        const value = typeof raw === "string" ? raw : typeof raw === "number" ? String(raw) : null;
        if (value === null)
          return null;
        const values = keyframeValues(name, value, frame, properties, allowScale, pxScale);
        if (!values)
          return null;
        for (const [channel, point] of values) {
          const list = (_b = perChannel.get(channel)) !== null && _b !== void 0 ? _b : [];
          list.push(Object.assign({ offset: round4(offset), value: point }, easing ? { easing } : {}));
          perChannel.set(channel, list);
        }
      }
    }
    const scales = perChannel.get("scale");
    if (scales === null || scales === void 0 ? void 0 : scales.every((point) => point.value[0] === 1 && point.value[1] === 1))
      perChannel.delete("scale");
    else if (scales === null || scales === void 0 ? void 0 : scales.some((point) => !(point.value[0] >= 0 && point.value[1] >= 0)))
      return null;
    return perChannel;
  }
  function anchorOf(element, channel, frames, frame, properties, timing) {
    if (channel === "translate" && properties.transform) {
      const property = properties.transform;
      const measured = timing.measuresNow ? transformOf(computedStyle(element).getPropertyValue(property), property, frame.width, frame.height) : null;
      if (!measured)
        return { anchored: false, geometry: {} };
      const undo = invertLinear(frame.parent);
      if (!undo)
        return null;
      const anchored = timing.startsAtFirstFrame;
      const [firstX, firstY] = applyLinear(undo, frames[0].value[0], frames[0].value[1]);
      const at = anchored ? { x: firstX, y: firstY } : { x: measured.x, y: measured.y };
      return {
        anchored,
        geometry: {
          translation: Object.assign(Object.assign({
            anchored,
            property
          }, at), { width: frame.width, height: frame.height, parent: frame.parent })
        }
      };
    }
    if (channel === "scale") {
      const sample = properties.scale && scaleSample(element, properties.scale);
      if (!sample)
        return null;
      const anchored = timing.measuresNow && timing.startsAtFirstFrame;
      const sampled = anchored ? frames[0].value : sample.current;
      if (!(sampled[0] >= MIN_SAMPLED_SCALE && sampled[1] >= MIN_SAMPLED_SCALE))
        return null;
      return {
        anchored,
        geometry: {
          scaling: Object.assign(Object.assign({ anchored, property: sample.property }, timing.measuresNow ? { x: sampled[0], y: sampled[1] } : {}), { originX: sample.originX, originY: sample.originY })
        }
      };
    }
    return { anchored: false, geometry: {} };
  }
  function describeMotion(element, animations, captureGeometry = false, allowScale = false, scrollerOf) {
    var _a;
    if (animations.length === 0)
      return null;
    const frame = elementFrame(element, allowScale);
    if (!frame)
      return null;
    const entries = [];
    const channels = /* @__PURE__ */ new Set();
    const properties = { transform: null, scale: null };
    for (const animation of animations) {
      const effect = animation.effect;
      if (!effect || typeof effect.getKeyframes !== "function" || typeof effect.getComputedTiming !== "function") {
        return null;
      }
      if (effect.pseudoElement || effect.composite !== void 0 && effect.composite !== "replace")
        return null;
      const range = scrollRangeOf(animation);
      const timeline = range === void 0 ? void 0 : range && scrollerOf ? timelineOf(range, scrollerOf) : null;
      if (timeline === null)
        return null;
      const timing = readTiming(animation, effect, captureGeometry, range !== null && range !== void 0 ? range : void 0);
      if (!timing)
        return null;
      const transition = transitionPropertyOf(animation) !== void 0;
      const perChannel = channelKeyframes(effect, frame, properties, allowScale, transition ? 1 / transitionLengthZoom() : 1);
      if (!perChannel)
        return null;
      for (const [channel, frames] of perChannel) {
        if (channels.has(channel))
          return null;
        if (frames[0].offset !== 0 || frames[frames.length - 1].offset !== 1)
          return null;
        channels.add(channel);
        const anchor = anchorOf(element, channel, frames, frame, properties, timing);
        if (!anchor)
          return null;
        const { anchored, geometry } = anchor;
        entries.push(Object.assign(Object.assign({ animation, measuredAt: performance.now() }, geometry), { payload: Object.assign(Object.assign(Object.assign({ channel, keyframes: frames }, timing.easing ? { easing: timing.easing } : {}), { delay: round4(timing.delay), endDelay: round4(timing.endDelay), duration: round4(timing.duration), iterations: Number.isFinite(timing.iterations) ? timing.iterations : null, iterationStart: timing.iterationStart, direction: timing.direction, fill: timing.fill, startTime: (_a = timing.scrollStart) !== null && _a !== void 0 ? _a : typeof animation.startTime === "number" ? round4(animation.startTime) : 0, playbackRate: animation.playbackRate, sampledTime: anchored ? 0 : round4(timing.currentTime) }), timeline ? { timeline } : {}) }));
      }
    }
    if (entries.length === 0)
      return null;
    return drawsAsCarried(element, channels, properties) ? entries : null;
  }
  function timelineOf(range, scrollerOf) {
    const { source, axis, start, end } = range;
    if (source === document.scrollingElement || source === document.documentElement)
      return { axis, start, end };
    const scroller = scrollerOf(source);
    return scroller === null ? null : { scroller, axis, start, end };
  }
  function drawsAsCarried(element, channels, properties) {
    if (channels.has("scale")) {
      const style = computedStyle(element);
      if (propertyIsActive(style, "rotate"))
        return false;
      if (properties.scale === "scale" && (properties.transform === "transform" || !isIdentity(style.transform))) {
        return false;
      }
    }
    const html = element instanceof HTMLElement ? element : null;
    return !(channels.has("opacity") && html && html.children.length > 0 && Number.parseFloat(computedStyle(html).opacity) === 0);
  }
  function startMotionAt(animations, at) {
    var _a;
    for (const animation of animations) {
      if (animation.playState !== "running")
        continue;
      try {
        const effect = animation.effect;
        const timing = (_a = effect === null || effect === void 0 ? void 0 : effect.getTiming) === null || _a === void 0 ? void 0 : _a.call(effect);
        if (effect && timing && !timing.delay && (timing.fill === "none" || timing.fill === "forwards" || timing.fill === "auto")) {
          effect.updateTiming({ fill: timing.fill === "forwards" ? "both" : "backwards" });
        }
        animation.startTime = at;
      } catch (_b) {
        continue;
      }
    }
  }
  function startsThisFrame(animation, frame, fresh) {
    if (animation.pending && animation.startTime === null)
      return true;
    return fresh && frame !== null && typeof animation.startTime === "number" && Math.abs(animation.startTime - frame) < 0.5;
  }
  function motionStartTime(earliest, frameTime, frameInterval) {
    if (frameTime === null || !Number.isFinite(frameTime) || frameTime > earliest || !(frameInterval > 0)) {
      return earliest;
    }
    return frameTime + Math.ceil((earliest - frameTime) / frameInterval) * frameInterval;
  }
  function drawnOrigin(target, scaling) {
    const { offsetWidth = 0, offsetHeight = 0 } = target;
    if (!(offsetWidth > 0 && offsetHeight > 0))
      return null;
    const drawn = target.getBoundingClientRect();
    return {
      x: drawn.left + drawn.width / offsetWidth * scaling.originX,
      y: drawn.top + drawn.height / offsetHeight * scaling.originY
    };
  }
  var MATCH_PX = 0.5;
  var PointerDrags = class {
    /** `letGo` runs when a touch native follows ends, so a plan takes the drag back. */
    constructor(letGo) {
      this.letGo = letGo;
      this.touch = null;
      this.moved = /* @__PURE__ */ new Set();
      this.samples = /* @__PURE__ */ new Map();
      this.followed = /* @__PURE__ */ new Map();
      this.listeners = [
        ["pointerdown", (event) => this.onPointer(event)],
        ["pointermove", (event) => this.onPointer(event)],
        ["pointerup", (event) => this.onPointerEnd(event)],
        ["pointercancel", (event) => this.onPointerEnd(event)]
      ];
    }
    /** A script moved `target` since the last plan. */
    noteMoved(target) {
      this.moved.add(target);
    }
    /**
     * Whether native still moves `target` right: the last plan sent it as a drag, and it has moved
     * one for one with the touch since. Then a script moving it again needs no plan.
     */
    follows(target) {
      const followed = this.followed.get(target);
      if (!followed || !this.touch)
        return false;
      return tracks(followed, this.sample(target, this.touch), followed.axis);
    }
    /** Whether `target` moves with the touch: native follows it, or this plan will send it as a drag. */
    tracksTouch(target) {
      if (this.follows(target))
        return true;
      const previous = this.samples.get(target);
      return !!previous && !!this.touch && followedAxis(previous, this.sample(target, this.touch)) !== null;
    }
    /**
     * The elements that follow the touch, with where the touch is: those moved since the last plan
     * as far as the touch went, and those native already moves that still track it.
     */
    take() {
      const drags = /* @__PURE__ */ new Map();
      const samples = /* @__PURE__ */ new Map();
      const followed = /* @__PURE__ */ new Map();
      const touch = this.touch;
      if (touch) {
        for (const target of /* @__PURE__ */ new Set([...this.moved, ...this.followed.keys()])) {
          const sample = this.sample(target, touch);
          samples.set(target, sample);
          const previous = this.followed.get(target);
          const axis = previous ? tracks(previous, sample, previous.axis) && previous.axis : this.moved.has(target) && followedAxis(this.samples.get(target), sample);
          if (!axis)
            continue;
          drags.set(target, { axis, at: [round2(touch.x), round2(touch.y)] });
          followed.set(target, Object.assign(Object.assign({}, sample), { axis }));
        }
      }
      this.samples = samples;
      this.followed = followed;
      this.moved.clear();
      return drags;
    }
    sample(target, touch) {
      const { left: x, top: y } = target.getBoundingClientRect();
      return { x, y, touchX: touch.x, touchY: touch.y };
    }
    onPointer(event) {
      const pointer = event;
      if (pointer.pointerType === "mouse" || !pointer.isPrimary)
        return;
      this.touch = { id: pointer.pointerId, x: pointer.clientX, y: pointer.clientY };
    }
    onPointerEnd(event) {
      var _a;
      if (event.pointerId !== ((_a = this.touch) === null || _a === void 0 ? void 0 : _a.id))
        return;
      this.touch = null;
      this.samples.clear();
      if (this.followed.size === 0)
        return;
      this.followed.clear();
      this.letGo();
    }
  };
  function tracks(from, to, axis) {
    const across = axis === "x" ? "y" : "x";
    const moved = { x: to.x - from.x, y: to.y - from.y };
    const touched = { x: to.touchX - from.touchX, y: to.touchY - from.touchY };
    return Math.abs(moved[axis] - touched[axis]) <= MATCH_PX && Math.abs(moved[across]) < MATCH_PX;
  }
  function followedAxis(from, to) {
    var _a;
    if (!from)
      return null;
    const axes = ["y", "x"];
    return (_a = axes.find((axis) => Math.abs(to[axis] - from[axis]) >= MATCH_PX && tracks(from, to, axis))) !== null && _a !== void 0 ? _a : null;
  }
  var APPLY_LATENCY_SAMPLES = 12;
  var MAX_MOTION_LEAD_FRAMES = 2;
  function pageTime() {
    var _a;
    return typeof ((_a = document.timeline) === null || _a === void 0 ? void 0 : _a.currentTime) === "number" ? document.timeline.currentTime : null;
  }
  var RunningEffects = class {
    constructor(host) {
      this.host = host;
      this.planned = /* @__PURE__ */ new WeakSet();
      this.announced = /* @__PURE__ */ new Map();
      this.watched = /* @__PURE__ */ new WeakSet();
      this.delayed = /* @__PURE__ */ new WeakSet();
      this.roots = null;
      this.due = true;
      this.listed = [];
      this.scriptedSeen = -1;
      this.frameAnimations = null;
      this.paused = /* @__PURE__ */ new Set();
      this.starting = null;
      this.session = 0;
      this.held = /* @__PURE__ */ new WeakSet();
      this.sentStarts = /* @__PURE__ */ new WeakMap();
      this.applyLatencies = [];
      this.fresh = /* @__PURE__ */ new Set();
      this.timeline = null;
      this.pointers = new PointerDrags(() => this.host.refresh());
      this.listeners = [
        ["transitionrun", (event) => this.onTransitionRun(event)],
        ["transitionend", (event) => this.onTransitionEnd(event)],
        ["transitioncancel", (event) => this.onTransitionEnd(event)],
        ["animationstart", (event) => this.onAnimationStart(event)],
        ["animationend", (event) => this.onAnimationEnd(event)],
        ["animationcancel", (event) => this.onAnimationEnd(event)],
        ...this.pointers.listeners
      ];
    }
    /** A script moved `target` by its inline translation since the last plan. */
    noteTranslated(target) {
      this.pointers.noteMoved(target);
    }
    /** Whether native moves `target` with the touch, as the last plan sent it, and it still follows. */
    followsDrag(target) {
      return this.pointers.follows(target);
    }
    /** Whether every animation a script scrubbed since the last plan moves what native drags with the touch. */
    scrubsFollowed() {
      for (const animation of scriptedAnimations.scrubbed) {
        const target = animationTarget(animation);
        if (!target || !this.pointers.follows(target))
          return false;
      }
      return scriptedAnimations.scrubbed.size > 0;
    }
    /** What scripts moved since the last plan that follows a touch one for one. */
    drags() {
      return this.pointers.take();
    }
    /** Something may have started an animation: the next frame lists them again. */
    markDue() {
      this.due = true;
    }
    /** What is registered, or the DOM's structure, changed. */
    forgetRoots() {
      this.roots = null;
    }
    /**
     * Lists the running animations for this frame's plan. Returns those no plan has seen yet, and
     * holds those of them that start this frame; while the page is `scrolling`, those far from every
     * island count as seen.
     */
    listFrame(scrolling) {
      if (this.due || scriptedAnimations.unwatched || this.scriptedSeen !== scriptedAnimations.count) {
        this.due = false;
        this.scriptedSeen = scriptedAnimations.count;
        this.listed = this.running();
      } else {
        this.listed = this.listed.filter((animation) => this.isRunning(animation));
      }
      this.frameAnimations = this.listed;
      const fresh = [];
      for (const animation of this.listed) {
        if (this.planned.has(animation))
          continue;
        if (scrolling && !this.mayReachIsland(animation)) {
          this.planned.add(animation);
          continue;
        }
        fresh.push(animation);
      }
      this.holdStarting(fresh);
      return fresh;
    }
    endFrame() {
      this.frameAnimations = null;
    }
    mayReachIsland(animation) {
      var _a, _b;
      const target = (_b = (_a = animation.effect) === null || _a === void 0 ? void 0 : _a.target) !== null && _b !== void 0 ? _b : null;
      return !target || this.host.mayReachIsland(target);
    }
    /** The effects a plan reads: the frame's animations, less those still in their delay, and those events announced. */
    collect() {
      var _a, _b;
      const running = [];
      for (const animation of (_a = this.frameAnimations) !== null && _a !== void 0 ? _a : this.running()) {
        if (this.waitingOutDelay(animation))
          continue;
        const impact = animationImpact(animation);
        const target = animationTarget(animation);
        if (!target || impact === "none")
          continue;
        this.watchEnd(animation);
        const pseudo = !!((_b = animation.effect) === null || _b === void 0 ? void 0 : _b.pseudoElement);
        running.push({ target, impact, animation, pseudo });
      }
      for (const [target, effects] of this.announced) {
        for (const [key, impact] of effects)
          running.push({ target, impact, key });
      }
      for (const animation of scriptedAnimations.scrubbed) {
        const target = animationTarget(animation);
        const impact = animationImpact(animation);
        if (!target || impact === "none" || this.paused.has(animation))
          continue;
        this.pointers.noteMoved(target);
        if (this.pointers.tracksTouch(target))
          continue;
        running.push({ target, impact, key: "scrub" });
      }
      scriptedAnimations.scrubbed.clear();
      return running;
    }
    pruneDetached() {
      for (const element of this.announced.keys()) {
        if (!element.isConnected)
          this.announced.delete(element);
      }
    }
    /** Whether motion is held for, or starting with, a plan still to be delivered. */
    get busy() {
      return this.paused.size > 0 || this.starting !== null;
    }
    /** Held motion waits for the layout that starts it. */
    get preparing() {
      return this.paused.size > 0 && this.starting !== null;
    }
    /**
     * A plan starts with `fresh`, the animations no plan has seen, and sees every animation this
     * frame listed; returns the motion held paused now.
     */
    beginPlan(fresh) {
      var _a;
      this.fresh = new Set(fresh);
      this.timeline = pageTime();
      const paused = new Set(this.paused);
      for (const animation of (_a = this.frameAnimations) !== null && _a !== void 0 ? _a : [])
        this.planned.add(animation);
      return paused;
    }
    /** Holds those of `fresh`, the animations no plan has seen, that start this frame. */
    holdStarting(fresh) {
      const timeline = pageTime();
      for (const animation of fresh) {
        if (startsThisFrame(animation, timeline, true))
          this.hold(animation);
      }
    }
    /**
     * Starts the motion held for this plan, `delay` after the next frame it can reach native in,
     * unless it still waits for native: returns that motion, which the plan then carries paused.
     */
    startWithPlan(delay) {
      if (this.preparing)
        return this.starting;
      this.start(delay);
      return null;
    }
    hold(animation) {
      var _a, _b, _c;
      const target = (_a = animation.effect) === null || _a === void 0 ? void 0 : _a.target;
      if (this.host.scriptTranslated() || !this.host.motionStartsAtCommit() || scrollRangeOf(animation) !== void 0 || this.paused.has(animation) || this.held.has(animation) || !target || !this.host.natives.some((handle) => isComposedAncestor(target, handle.el)))
        return;
      const siblings = Array.from(/* @__PURE__ */ new Set([animation, ...(_c = (_b = target.getAnimations) === null || _b === void 0 ? void 0 : _b.call(target, { subtree: true })) !== null && _c !== void 0 ? _c : []])).filter((sibling) => {
        var _a2;
        return ((_a2 = sibling.effect) === null || _a2 === void 0 ? void 0 : _a2.target) === target || animationTarget(sibling) === target;
      });
      const described = describeMotion(target, siblings.filter((sibling) => {
        var _a2;
        return !((_a2 = sibling.effect) === null || _a2 === void 0 ? void 0 : _a2.pseudoElement) && (sibling.playState === "running" || sibling.pending);
      }));
      if (!described || described.some((entry) => entry.payload.delay !== 0 || entry.payload.playbackRate <= 0))
        return;
      const start = animation.startTime;
      const session = this.session;
      const held = /* @__PURE__ */ new Set();
      for (const sibling of siblings) {
        if (this.held.has(sibling) || sibling.startTime !== start || sibling.playState !== "running" && !sibling.pending)
          continue;
        sibling.pause();
        sibling.currentTime = 0;
        this.paused.add(sibling);
        this.held.add(sibling);
        held.add(sibling);
      }
      void afterNextPaint().then(() => {
        var _a2;
        if (session !== this.session)
          return;
        if (!Array.from(held).some((sibling) => this.paused.has(sibling)))
          return;
        if ((_a2 = this.starting) === null || _a2 === void 0 ? void 0 : _a2.animations.has(animation))
          this.start(0);
        else
          this.release(held);
      });
    }
    /** Whether `starting` still waits paused for the layout that carries it. */
    waitsFor(starting) {
      return this.starting === starting && Array.from(starting.animations).some((animation) => this.paused.has(animation) && animation.playState === "paused");
    }
    /** Native has the layout that carries `starting` paused: it starts now, unless motion moved on. */
    startHeld(starting) {
      if (this.starting === starting)
        this.start(0);
    }
    /** Starts the motion held for the plan, `delay` after the next frame it can reach native in. */
    start(delay) {
      const starting = this.starting;
      this.starting = null;
      if (!starting) {
        this.release();
        return;
      }
      this.release(starting.animations);
      const atCommit = this.host.motionStartsAtCommit();
      const earliest = performance.now() + delay + this.lead();
      const at = atCommit ? performance.now() : round3(motionStartTime(earliest, this.host.clock.lastFrameTime, this.host.clock.interval));
      if (!atCommit)
        startMotionAt(starting.animations, at);
      for (const entry of starting.entries) {
        const own = entry.animation.startTime;
        entry.payload.startTime = this.sentStart(entry.animation, typeof own === "number" ? own : at);
      }
    }
    release(animations = this.paused) {
      for (const animation of animations) {
        if (!this.paused.delete(animation))
          continue;
        if (animation.playState === "paused")
          animation.play();
      }
    }
    /** Releases everything and forgets what was held, as a new transport session starts. */
    reset() {
      this.release();
      this.session += 1;
      this.held = /* @__PURE__ */ new WeakSet();
      this.applyLatencies = [];
    }
    noteApplyLatency(latency) {
      if (!Number.isFinite(latency) || latency < 0)
        return;
      this.applyLatencies.push(latency);
      if (this.applyLatencies.length > APPLY_LATENCY_SAMPLES)
        this.applyLatencies.shift();
    }
    /**
     * The motions of `targets` as the plan sends them. Motion starting with this plan is stamped with
     * its start, or, where it must wait for native, kept as `starting`.
     */
    payloads(motion, targets, effects) {
      var _a, _b;
      const entries = Array.from(targets).flatMap((target) => {
        var _a2;
        return (_a2 = motion.entries.get(target)) !== null && _a2 !== void 0 ? _a2 : [];
      }).filter((entry) => !entry.payload.timeline);
      const startsNow = (animation) => this.paused.has(animation) || startsThisFrame(animation, this.timeline, this.fresh.has(animation));
      const started = entries.filter((entry) => startsNow(entry.animation));
      this.starting = null;
      if (started.length > 0 && this.host.motionStartsAtCommit() && this.paused.size === 0) {
        for (const entry of started) {
          const start = entry.animation.startTime;
          entry.payload.startTime = typeof start === "number" ? start : (_a = this.timeline) !== null && _a !== void 0 ? _a : entry.payload.startTime;
        }
      } else if (started.length > 0) {
        this.starting = {
          entries: started,
          animations: /* @__PURE__ */ new Set([
            ...started.map((entry) => entry.animation),
            ...effects.flatMap((effect) => effect.animation && startsNow(effect.animation) ? [effect.animation] : [])
          ])
        };
      }
      const deferred = new Set((_b = this.starting) === null || _b === void 0 ? void 0 : _b.entries);
      for (const entry of entries) {
        if (!deferred.has(entry))
          entry.payload.startTime = this.sentStart(entry.animation, entry.payload.startTime);
      }
      return Array.from(targets, (target) => {
        var _a2;
        const drag = motion.drags.get(target);
        return Object.assign({ id: motion.idFor(target), animations: ((_a2 = motion.entries.get(target)) !== null && _a2 !== void 0 ? _a2 : []).map((entry) => entry.payload) }, drag ? { drag } : {});
      });
    }
    /** The start native was first sent for `animation`, kept once WebKit resolves its own. */
    sentStart(animation, start) {
      const own = typeof animation.startTime === "number" ? animation.startTime : null;
      const sent = this.sentStarts.get(animation);
      if (sent && (sent.own === own || sent.own === null && sent.guessed)) {
        sent.own = own;
        return sent.sent;
      }
      this.sentStarts.set(animation, { sent: start, own, guessed: own === null && animation.playState !== "paused" });
      return start;
    }
    lead() {
      const interval = this.host.clock.interval;
      if (this.applyLatencies.length === 0)
        return interval;
      const sorted = [...this.applyLatencies].sort((left, right) => right - left);
      return Math.min(sorted[Math.min(2, sorted.length - 1)], MAX_MOTION_LEAD_FRAMES * interval);
    }
    isRunning(animation) {
      return animation.playState === "running" || animation.pending || this.paused.has(animation);
    }
    running() {
      const found = /* @__PURE__ */ new Set();
      const append = (animation) => {
        if (this.isRunning(animation))
          found.add(animation);
      };
      const getDocumentAnimations = document.getAnimations;
      if (typeof getDocumentAnimations === "function") {
        for (const animation of Array.from(getDocumentAnimations.call(document)))
          append(animation);
      }
      for (const root of this.shadowRootsHolding()) {
        const getAnimations = root.getAnimations;
        if (typeof getAnimations === "function") {
          for (const animation of Array.from(getAnimations.call(root)))
            append(animation);
        }
      }
      return Array.from(found);
    }
    shadowRootsHolding() {
      if (this.roots)
        return this.roots;
      const roots = /* @__PURE__ */ new Set();
      for (const handle of [...this.host.natives, ...this.host.layers]) {
        let current = handle.el;
        while (current) {
          const root = current.getRootNode();
          if (root instanceof ShadowRoot)
            roots.add(root);
          current = composedParentElement(current);
        }
      }
      this.roots = [...roots];
      return this.roots;
    }
    /** An animation still in its delay with no backwards fill draws nothing yet, so it is planned when it starts. */
    waitingOutDelay(animation) {
      var _a;
      const effect = animation.effect;
      if (!effect || animation.playState !== "running" || typeof effect.getComputedTiming !== "function")
        return false;
      const timing = effect.getComputedTiming();
      const local = timing.localTime;
      const delay = (_a = timing.delay) !== null && _a !== void 0 ? _a : 0;
      if (timing.progress !== null || typeof local !== "number" || local >= delay || animation.playbackRate <= 0) {
        return false;
      }
      if (!this.delayed.has(animation)) {
        this.delayed.add(animation);
        window.setTimeout(() => {
          this.delayed.delete(animation);
          this.host.refresh();
        }, (delay - local) / animation.playbackRate);
      }
      return true;
    }
    watchEnd(animation) {
      if (this.watched.has(animation))
        return;
      this.watched.add(animation);
      const ended = () => {
        if (this.followsScroll(animation))
          return;
        if (this.endsUnseen(animationTarget(animation), animationImpact(animation)))
          return;
        this.host.refresh();
      };
      void animation.finished.then(ended, ended);
    }
    /** Whether an effect ending changed no layout and neither holds an island nor paints where one is. */
    endsUnseen(target, impact) {
      if (!target || impact === void 0 || impact === "global-layout")
        return false;
      return !this.host.mayReachIsland(target);
    }
    begin(target, key, impact, animation) {
      var _a;
      this.due = true;
      if (!(target instanceof Element) || impact === "none")
        return;
      if (animation && !this.planned.has(animation))
        this.hold(animation);
      const effects = (_a = this.announced.get(target)) !== null && _a !== void 0 ? _a : /* @__PURE__ */ new Map();
      effects.set(key, impact);
      this.announced.set(target, effects);
      if (!animation || !this.planned.has(animation))
        this.host.refresh();
    }
    /**
     * Whether a plan carried `animation` and it is scroll-driven: past its range it draws what that
     * plan sent, so its end, as the page scrolls out of the range, asks for nothing.
     */
    followsScroll(animation) {
      return this.planned.has(animation) && scrollRangeOf(animation) !== void 0;
    }
    end(target, key, animation) {
      this.due = true;
      if (!(target instanceof Element))
        return;
      const effects = this.announced.get(target);
      const impact = effects === null || effects === void 0 ? void 0 : effects.get(key);
      if (effects) {
        effects.delete(key);
        if (effects.size === 0)
          this.announced.delete(target);
      }
      if (animation && this.followsScroll(animation) || this.endsUnseen(target, impact))
        return;
      this.host.refresh();
    }
    onTransitionRun(event) {
      if (!(event instanceof TransitionEvent))
        return;
      const element = event.target;
      const getAnimations = element instanceof Element ? element.getAnimations : void 0;
      const transition = typeof getAnimations === "function" ? Array.from(getAnimations.call(element)).find((candidate) => transitionPropertyOf(candidate) === event.propertyName) : void 0;
      this.begin(element, `transition:${event.propertyName}`, transitionImpact(element, event.propertyName), transition);
    }
    onTransitionEnd(event) {
      if (event instanceof TransitionEvent)
        this.end(event.target, `transition:${event.propertyName}`);
    }
    onAnimationStart(event) {
      if (!(event instanceof AnimationEvent) || !(event.target instanceof Element))
        return;
      const animation = this.cssAnimationsOf(event, event.target).find((candidate) => this.isRunning(candidate));
      this.begin(event.target, `animation:${event.animationName}`, animation ? animationImpact(animation) : "global-layout", animation);
    }
    cssAnimationsOf(event, target) {
      const getAnimations = target.getAnimations;
      if (typeof getAnimations !== "function")
        return [];
      return Array.from(getAnimations.call(target, { subtree: true })).filter((candidate) => {
        var _a;
        const effect = candidate.effect;
        return (effect === null || effect === void 0 ? void 0 : effect.target) === target && ((_a = effect.pseudoElement) !== null && _a !== void 0 ? _a : "") === event.pseudoElement && candidate.animationName === event.animationName;
      });
    }
    onAnimationEnd(event) {
      if (!(event instanceof AnimationEvent))
        return;
      const animations = event.target instanceof Element ? this.cssAnimationsOf(event, event.target) : [];
      this.end(event.target, `animation:${event.animationName}`, animations.find((animation) => this.followsScroll(animation)));
    }
  };
  var BACKGROUND_PROPERTIES = [
    "background-color",
    "background-image",
    "background-size",
    "background-position",
    "background-repeat",
    "background-origin",
    "background-clip",
    "background-attachment",
    "background-blend-mode"
  ];
  var TRANSPARENT_PAINT = {
    color: "transparent",
    image: "none",
    size: "auto",
    position: "0% 0%",
    repeat: "repeat",
    origin: "padding-box",
    clip: "border-box",
    attachment: "scroll",
    blendMode: "normal",
    borderWidths: ["0px", "0px", "0px", "0px"]
  };
  function maskStyleKey(element) {
    const style = computedStyle(element);
    return JSON.stringify([
      element.style.cssText,
      ...MASK_PROPERTIES.map((property) => style.getPropertyValue(property))
    ]);
  }
  function backgroundValues(background) {
    var _a;
    const { rect, holes, unionMask, attachment, source } = background;
    const width = round2(rect.w);
    const height = round2(rect.h);
    const box = attachment === "local" ? "padding-box" : "border-box";
    const values = /* @__PURE__ */ new Map([
      ["background-color", "transparent"],
      ["background-repeat", "no-repeat"],
      ["background-origin", box],
      ["background-clip", box],
      ["background-attachment", attachment],
      ["background-blend-mode", "normal"]
    ]);
    if (source.image === "none" && !unionMask) {
      const images = [];
      const sizes = [];
      const positions = [];
      for (const tile of complementRects(rect, holes)) {
        images.push(`linear-gradient(${source.color}, ${source.color})`);
        sizes.push(`${round2(tile.w)}px ${round2(tile.h)}px`);
        positions.push(`${round2(tile.x - rect.x)}px ${round2(tile.y - rect.y)}px`);
      }
      for (const hole of holes) {
        const [topLeft, topRight, bottomRight, bottomLeft] = fitRadii((_a = hole.r) !== null && _a !== void 0 ? _a : SQUARE, hole.w, hole.h);
        const left = round2(hole.x - rect.x);
        const top = round2(hole.y - rect.y);
        for (const [radius, center, x, y] of [
          [topLeft, "100% 100%", left, top],
          [topRight, "0% 100%", round2(left + hole.w - topRight), top],
          [bottomLeft, "100% 0%", left, round2(top + hole.h - bottomLeft)],
          [bottomRight, "0% 0%", round2(left + hole.w - bottomRight), round2(top + hole.h - bottomRight)]
        ]) {
          if (radius <= 0)
            continue;
          images.push(`radial-gradient(circle at ${center}, transparent ${radius}px, ${source.color} ${radius}px)`);
          sizes.push(`${radius}px ${radius}px`);
          positions.push(`${x}px ${y}px`);
        }
      }
      if (images.length > 512)
        return null;
      values.set("background-image", images.length > 0 ? images.join(", ") : "none");
      values.set("background-size", sizes.length > 0 ? sizes.join(", ") : "auto");
      values.set("background-position", positions.length > 0 ? positions.join(", ") : "0px 0px");
      return values;
    }
    const escapeXml = (value) => value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const path = escapeXml(knockoutPathData(rect, holes));
    const svg = [
      `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"`,
      ` viewBox="0 0 ${width} ${height}" preserveAspectRatio="none">`,
      unionMask ? knockoutMaskDefinition(rect, holes) : `<mask id="ni-knockout" maskUnits="userSpaceOnUse" x="0" y="0" width="${width}" height="${height}"><path fill="white" fill-rule="evenodd" d="${path}"/></mask>`,
      source.image === "none" ? `<rect width="${width}" height="${height}" fill="${escapeXml(source.color)}" mask="url(#ni-knockout)"/>` : `<foreignObject width="${width}" height="${height}" mask="url(#ni-knockout)"><div xmlns="http://www.w3.org/1999/xhtml" style="${escapeXml([
        "box-sizing:border-box",
        `width:${width}px`,
        `height:${height}px`,
        `border-style:solid`,
        `border-color:transparent`,
        `border-width:${source.borderWidths.join(" ")}`,
        `background-color:${source.color}`,
        `background-image:${source.image}`,
        `background-size:${source.size}`,
        `background-position:${source.position}`,
        `background-repeat:${source.repeat}`,
        `background-origin:${source.origin}`,
        `background-clip:${source.clip}`,
        `background-attachment:${source.attachment}`,
        `background-blend-mode:${source.blendMode}`
      ].join(";"))}"></div></foreignObject>`,
      "</svg>"
    ].join("");
    values.set("background-image", `url("data:image/svg+xml,${encodeURIComponent(svg)}")`);
    values.set("background-size", `${width}px ${height}px`);
    values.set("background-position", "0px 0px");
    return values;
  }
  function inOwnBox(desired, [scaleX, scaleY]) {
    if (scaleX === 1 && scaleY === 1)
      return desired;
    const { rect } = desired;
    const own = (box) => Object.assign({ x: round2(rect.x + (box.x - rect.x) / scaleX), y: round2(rect.y + (box.y - rect.y) / scaleY), w: round2(box.w / scaleX), h: round2(box.h / scaleY) }, box.r && { r: scaledRadii(box.r, 1 / scaleX) });
    return Object.assign(Object.assign({}, desired), { rect: own(rect), holes: desired.holes.map(own) });
  }
  function clipValues(clip) {
    const box = clip.rect;
    if (clip.kind === "mask")
      return /* @__PURE__ */ new Map([
        ["mask-image", `url("data:image/svg+xml,${encodeURIComponent(knockoutMaskSvg(box, clip.holes))}")`],
        ["mask-size", "100% 100%"],
        ["mask-position", "0px 0px"],
        ["mask-repeat", "no-repeat"],
        ["mask-mode", "alpha"],
        ["mask-composite", "add"],
        ["mask-clip", "border-box"],
        ["mask-origin", "border-box"]
      ]);
    return /* @__PURE__ */ new Map([
      [
        "clip-path",
        clip.holes.some((hole) => opaqueContainsRect(hole, box)) ? "inset(50%)" : knockoutPath(box, clip.holes)
      ]
    ]);
  }
  function roundedHolesOverlap(holes) {
    return holes.some((left, index) => holes.slice(index + 1).some((right) => intersects(left, right) && (hasComplexOpaqueShape(left) || hasComplexOpaqueShape(right))));
  }
  function stuckBy(sticky) {
    const outer = sticky.within ? stuckBy(sticky.within) : { x: 0, y: 0 };
    return { x: outer.x + sticky.shift.x, y: outer.y + sticky.shift.y };
  }
  function coversViewport(layer) {
    if (layer.el === document.documentElement)
      return true;
    if (layer.el === document.body && bodyBackgroundPropagates())
      return true;
    return layer.scrollPath.length === 0 && contains(layer.visualRect, windowRect(layer.coordinateSpace));
  }
  var UNFOLLOWED_STICKY = {
    reason: "web layers in a sticky box native cannot follow cannot use native cutouts",
    mayMoveWithoutRefresh: true
  };
  function edgeStrip(cover, island) {
    const spansX = cover.x <= island.x && cover.x + cover.w >= island.x + island.w;
    const spansY = cover.y <= island.y && cover.y + cover.h >= island.y + island.h;
    return spansX && (cover.y <= island.y || cover.y + cover.h >= island.y + island.h) || spansY && (cover.x <= island.x || cover.x + cover.w >= island.x + island.w);
  }
  var clipsProtectedSurface = (native) => !!(native.handle.requiresUnobscuredSurface && native.handle.supportsProtectedSurfaceClip);
  var above = (a, b) => {
    const paintOrder2 = comparePaintOrder(a.el, b.el);
    if (paintOrder2 !== 0)
      return paintOrder2 > 0;
    return a.z !== b.z ? a.z > b.z : a.dom > b.dom;
  };
  var touchable = (layer) => {
    const style = computedStyle(layer.el);
    return style.visibility === "visible" && style.pointerEvents !== "none" && inertAncestor(layer.el) === null;
  };
  var notCarrying = (targets, native) => (targets !== null && targets !== void 0 ? targets : []).some((target) => !isComposedAncestor(target, native.el));
  function movesAgainst(layer, native) {
    return notCarrying(layer.movers, native);
  }
  function animatesAgainst(layer, native) {
    return notCarrying(layer.animators, native);
  }
  function animatesAgainstCut(layer, native) {
    return notCarrying(layer.cutAnimators, native);
  }
  function reachFrom(layer, native) {
    return movesAgainst(layer, native) ? Object.assign(Object.assign({}, layer), { paintEscapesRect: true, escapesByMoving: !layer.paintEscapesRect }) : layer;
  }
  function canMeet(left, right) {
    return canMoveIntoIntersection(reachFrom(left, right), reachFrom(right, left));
  }
  var SIDES = ["Top", "Right", "Bottom", "Left"];
  function ownBoxPaints(element) {
    const style = computedStyle(element);
    const visible = (color) => {
      var _a;
      return ((_a = colorAlpha(color)) !== null && _a !== void 0 ? _a : 1) > 0;
    };
    const border = SIDES.some((side) => Number.parseFloat(style[`border${side}Width`]) > 0 && style[`border${side}Style`] !== "none" && visible(style[`border${side}Color`]));
    return visible(style.backgroundColor) || hasBackgroundImage(style) || border || style.boxShadow !== "" && style.boxShadow !== "none" || hasOuterDecoration(style) || hasVisiblePseudoElement(element, true);
  }
  function paintsUnderIsland(ancestor, island, rect, repainted) {
    let budget = 256;
    const visit = (element) => {
      const ownPaint = !repainted.has(element) && ownBoxPaints(element);
      if (--budget < 0 || ownPaint || directTextIntersects(element, rect))
        return true;
      let onPath = false;
      for (const child of Array.from(element.children)) {
        if (child === island) {
          onPath = true;
        } else if (isComposedAncestor(child, island)) {
          onPath = true;
          if (visit(child))
            return true;
        } else if (isElementVisible(child) && intersects(docRect(child), rect)) {
          return true;
        }
      }
      return !onPath;
    };
    return visit(ancestor);
  }
  function borderContains(element, rect) {
    const style = computedStyle(element);
    const bounds = docRect(element);
    const widths = borderWidths(style);
    const painted = SIDES.some((side, index) => style[`border${side}Style`] !== "none" && !isTransparent(style[`border${side}Color`]) && widths[index] > 0);
    if (!painted)
      return true;
    const [top, right, bottom, left] = widths;
    return contains({
      x: bounds.x + left,
      y: bounds.y + top,
      w: Math.max(0, bounds.w - left - right),
      h: Math.max(0, bounds.h - top - bottom)
    }, rect);
  }
  var CROSS_PATH_OVERLAP_REASON = "overlapping native islands from different scroll containers are unsupported";
  var COMPLEX_OVERLAP_REASON = "partially overlapping complex opaque regions require native path boolean support";
  function scrolledGeometry(placed) {
    const { rect, paintRect, coordinateSpace, scrollPath: scrollPath2 } = placed;
    if (coordinateSpace !== "document" || scrollPath2.length === 0 || !rect || !paintRect)
      return placed;
    const offset = scrollPathOffset(scrollPath2);
    const scrolled = Object.assign(Object.assign({}, paintRect), { x: round2(rect.x - offset.x), y: round2(rect.y - offset.y) });
    return Object.assign(Object.assign({}, placed), { paintRect: scrolled, visualRect: visibleRectInsideScrollPath(scrolled, scrollPath2) });
  }
  function hasResolvedGeometry(state) {
    return state.active && state.rect !== null && state.visualRect !== null;
  }
  function hasPlanGeometry(state) {
    return state.active && state.rect !== null && state.paintRect !== null;
  }
  function planned(natives, plane) {
    return natives.filter((native) => hasPlanGeometry(native) && (plane === void 0 || native.plane === plane));
  }
  function hasUnsupportedPartialOverlap(left, right) {
    return partialOverlap(left.visualRect, right.visualRect) && (hasComplexOpaqueShape(left.rect) || hasComplexOpaqueShape(right.rect));
  }
  function hasUnsupportedRoundedContainment(outer, inner) {
    return hasComplexOpaqueShape(outer.rect) && contains(outer.visualRect, inner.visualRect) && !opaqueContainsRect(outer.visualRect, inner.visualRect);
  }
  function samePathOverlapReason(left, right) {
    if (hasUnsupportedPartialOverlap(left, right))
      return COMPLEX_OVERLAP_REASON;
    if (hasUnsupportedRoundedContainment(left, right))
      return COMPLEX_OVERLAP_REASON;
    if (hasUnsupportedRoundedContainment(right, left))
      return COMPLEX_OVERLAP_REASON;
    return null;
  }
  function planeSeparatedOverlap(left, right) {
    if (left.plane === "overlay" && right.plane === "overlay")
      return true;
    if (left.plane === right.plane)
      return false;
    return left.plane === "overlay" ? above(left, right) : above(right, left);
  }
  function unsupportedOverlapReason(left, right) {
    if (!intersects(left.visualRect, right.visualRect) || planeSeparatedOverlap(left, right))
      return null;
    if (left.plane === "underlay" && right.plane === "underlay" && stationaryCoordinatePaths(left, right))
      return null;
    if (sameCoordinatePath(left, right))
      return samePathOverlapReason(left, right);
    return CROSS_PATH_OVERLAP_REASON;
  }
  function scrollingHoleCarries(native, layer) {
    const scroller = innermostScroller(native.scrollPath);
    if (!scroller || !(layer.el === scroller || isComposedAncestor(layer.el, scroller)))
      return false;
    const basis = coordinateBasis(scroller);
    return native.coordinateSpace === basis.coordinateSpace && sameScrollPath(native.scrollPath.slice(0, -1), basis.scrollPath) && staticallyAbove(layer, basis);
  }
  function hidesIsland(cover, native, shown) {
    var _a, _b;
    return cover.cutoutIssue === null && !cover.translucentFill && ((_b = (_a = cover.animators) === null || _a === void 0 ? void 0 : _a.length) !== null && _b !== void 0 ? _b : 0) === 0 && isElementVisible(cover.el) && above(cover, native) && opaqueContainsRect(cover.visualRect, shown);
  }
  function smallerNative(left, right) {
    return left.rect.w * left.rect.h <= right.rect.w * right.rect.h ? left : right;
  }
  function suspendNative(state, reason) {
    state.inactiveReason = reason;
    state.active = false;
    state.rect = null;
    state.visualRect = null;
  }
  function knockoutCandidates(natives, layer) {
    if (layer.cutoutIssue !== null)
      return [];
    const found = [];
    for (const native of planned(natives, "underlay")) {
      if (sameCoordinatePath(native, layer)) {
        if (intersects(native.rect, layer.rect) && above(native, layer))
          found.push({ native, hole: native.rect });
        continue;
      }
      const visual = native.visualRect;
      if (visual === null || !intersects(visual, layer.visualRect) || !above(native, layer))
        continue;
      const hole = layer.coordinateSpace === "viewport" ? Object.assign(Object.assign({}, visual), { x: visual.x - window.scrollX, y: visual.y - window.scrollY }) : visual;
      found.push({ native, hole: Object.assign(Object.assign({}, rectInScrollPathCoordinates(hole, layer.scrollPath)), { r: native.rect.r }) });
    }
    return found;
  }
  function canClipLayerAsUnit(layer, native) {
    return establishesStackingContext(layer.el) && !isComposedAncestor(layer.el, native) && auditWebLayerCutoutComposition(layer.el, layer.scrollPath, {
      allowViewportPosition: layer.coordinateSpace === "viewport"
    }) === null;
  }
  var MAX_PAINT_PASSES = 8;
  var MASK_OVERRIDDEN = "authored mask properties override native knockout geometry";
  var BACKGROUND_INSEPARABLE = "the page background cannot be separated from its web content";
  function transitionsBackground(style) {
    var _a, _b;
    const properties = ((_a = style.transitionProperty) !== null && _a !== void 0 ? _a : "").split(",").map((property) => property.trim());
    const durations = ((_b = style.transitionDuration) !== null && _b !== void 0 ? _b : "").split(",").map((duration) => parseFloat(duration) || 0);
    return properties.some((property, index) => {
      var _a2;
      return (property === "all" || property.startsWith("background")) && ((_a2 = durations[index % durations.length]) !== null && _a2 !== void 0 ? _a2 : 0) > 0;
    });
  }
  function finishBackgroundTransitions(element) {
    var _a, _b, _c;
    for (const animation of (_b = (_a = element.getAnimations) === null || _a === void 0 ? void 0 : _a.call(element)) !== null && _b !== void 0 ? _b : []) {
      if ((_c = transitionPropertyOf(animation)) === null || _c === void 0 ? void 0 : _c.startsWith("background"))
        animation.finish();
    }
  }
  var CLIP_ATTRIBUTE = "data-ni-runtime-clip";
  var BACKGROUND_ATTRIBUTE = "data-ni-runtime-background";
  function inlineValues(element, properties) {
    return new Map(Array.from(properties, (property) => [property, element.style.getPropertyValue(property)]));
  }
  function snapshotStyle(element, properties) {
    return new Map(Array.from(properties, (property) => [
      property,
      { value: element.style.getPropertyValue(property), priority: element.style.getPropertyPriority(property) }
    ]));
  }
  function holds(element, property, value) {
    return element.style.getPropertyValue(property) === value && element.style.getPropertyPriority(property) === "";
  }
  function writeStyle(element, values) {
    let wrote = false;
    for (const [property, value] of values) {
      if (holds(element, property, value))
        continue;
      element.style.setProperty(property, value);
      wrote = true;
    }
    return wrote;
  }
  function takenOver(element, attribute, written, mark) {
    if (attribute === "style") {
      return !Array.from(written.applied).every(([property, value]) => holds(element, property, value));
    }
    return attribute === mark ? !element.hasAttribute(mark) : null;
  }
  var RuntimeWrites = class {
    constructor() {
      this.styles = /* @__PURE__ */ new WeakMap();
      this.attributes = /* @__PURE__ */ new WeakMap();
    }
    /** Whether a change to `attribute` on `element` leaves it as the runtime last wrote it. */
    wrote(element, attribute) {
      if (attribute === "style")
        return this.styles.get(element) === element.style.cssText;
      const written = this.attributes.get(element);
      return attribute !== null && (written === null || written === void 0 ? void 0 : written.has(attribute)) === true && written.get(attribute) === element.getAttribute(attribute);
    }
    /** The runtime set or removed `name` on `element`. */
    attribute(element, name) {
      let attributes = this.attributes.get(element);
      if (!attributes)
        this.attributes.set(element, attributes = /* @__PURE__ */ new Map());
      attributes.set(name, element.getAttribute(name));
    }
    /** The runtime wrote `element`'s inline style. */
    style(element) {
      this.styles.set(element, element.style.cssText);
    }
  };
  var RuntimePaint = class {
    constructor(host) {
      this.host = host;
      this.clips = /* @__PURE__ */ new Map();
      this.backgrounds = /* @__PURE__ */ new Map();
      this.desired = /* @__PURE__ */ new Map();
      this.panes = /* @__PURE__ */ new Map();
      this.ownScrollerPaint = /* @__PURE__ */ new Map();
      this.rejectedMasks = /* @__PURE__ */ new Map();
      this.rejectedBackgrounds = /* @__PURE__ */ new Set();
      this.sourcesDirty = false;
      this.anchoredHoles = [];
    }
    /** Each scroller pane native paints, with its color. */
    get paneColors() {
      return this.panes;
    }
    /** The scrollers whose background the runtime took, with their own solid color before it did. */
    get scrollerPaint() {
      return this.ownScrollerPaint;
    }
    /** The background paint the page draws on `element` while the runtime holds it, if it does. */
    backgroundSource(element) {
      var _a;
      return (_a = this.backgrounds.get(element)) === null || _a === void 0 ? void 0 : _a.source;
    }
    /** Whether the runtime holds a clip it wrote on `element`. */
    ownsClip(element) {
      return this.clips.has(element);
    }
    /** The page changed: a write it refused may take now. */
    pageChanged() {
      this.rejectedMasks.clear();
      this.rejectedBackgrounds.clear();
    }
    /** `element` no longer takes part in plans: a mask it refused is forgotten. */
    forgetMask(element) {
      this.rejectedMasks.delete(element);
    }
    /**
     * Style may have changed on `element` (and in it, unless `own`), or anywhere: a background the
     * runtime holds there may no longer be what the page paints, so the next plan takes it again.
     */
    restyled(element, own = false) {
      var _a;
      if (!element) {
        this.pageChanged();
        this.sourcesDirty = this.backgrounds.size > 0;
        return;
      }
      for (const held of this.backgrounds.keys()) {
        if (held === element || !own && ((_a = element.contains) === null || _a === void 0 ? void 0 : _a.call(element, held)))
          this.sourcesDirty = true;
      }
    }
    /** Gives back every background held, once the page may have restyled one since it was written. */
    releaseStaleBackgrounds() {
      if (this.sourcesDirty)
        this.releaseBackgrounds();
    }
    /**
     * Writes the paint the plan wants, planning again while a write changes what it read (a clip
     * that makes a stacking context, a background the page would not draw). Returns the pages that
     * keep holes for islands native may still show under them.
     */
    apply(natives, layers, canvas, covered = [], handoffs = /* @__PURE__ */ new Map()) {
      for (let pass = 1; ; pass++) {
        const { paint, held } = this.desirePaint(natives, layers, canvas, covered, handoffs);
        if (this.reconcile(paint) || pass === MAX_PAINT_PASSES)
          return held;
      }
    }
    desirePaint(natives, layers, stack, covered, handoffs) {
      var _a;
      const clippedLayers = [...layers, ...covered];
      const current = new Set(clippedLayers.map((layer) => layer.el));
      for (const element of this.rejectedMasks.keys()) {
        if (!current.has(element))
          this.rejectedMasks.delete(element);
      }
      for (const [element, clip] of this.clips) {
        if (clip.kind === "mask" && !runtimeOwnsMask(element, computedStyle(element)))
          this.rejectedMasks.set(element, maskStyleKey(element));
      }
      for (; ; ) {
        let suspended = false;
        const suspend = (native, reason) => {
          if (!native.active || native.holding)
            return;
          suspendNative(native, reason);
          suspended = true;
        };
        const paint = /* @__PURE__ */ new Map();
        const held = /* @__PURE__ */ new Map();
        const desire = (element) => {
          let entry = paint.get(element);
          if (!entry)
            paint.set(element, entry = {});
          return entry;
        };
        const separable = (element, background) => !this.rejectedBackgrounds.has(element) && backgroundValues(background) !== null;
        let relocated = /* @__PURE__ */ new Set();
        if (stack && natives.some((native) => native.active && native.plane === "underlay")) {
          const canvas = layers.filter((layer) => stack.elements.has(layer.el)).flatMap(({ el, rect, backgroundPaint }) => backgroundPaint === null ? [] : [{ el, rect, backgroundPaint }]).map((layer) => ({
            el: layer.el,
            background: {
              rect: layer.rect,
              holes: [layer.rect],
              unionMask: false,
              attachment: "scroll",
              source: layer.backgroundPaint,
              anchored: false
            }
          }));
          if (canvas.every(({ el, background }) => separable(el, background))) {
            for (const { el, background } of canvas)
              desire(el).background = background;
            relocated = stack.elements;
          }
        }
        for (const layer of layers) {
          if (relocated.has(layer.el) || !this.maskRejected(layer.el))
            continue;
          const candidates = knockoutCandidates(natives, layer);
          if (!roundedHolesOverlap(candidates.map((candidate) => candidate.hole)))
            continue;
          for (const { native } of candidates)
            suspend(native, MASK_OVERRIDDEN);
        }
        const scrolling = this.host.compositionEnabled ? withSceneReadScope(() => this.planScrollingHoles(natives.filter((native) => !native.holding || native.heldInPlace), layers, relocated)) : { scrollports: /* @__PURE__ */ new Map(), backgrounds: /* @__PURE__ */ new Map() };
        for (const layer of clippedLayers) {
          if (relocated.has(layer.el))
            continue;
          const handoff = handoffs.get(layer.el);
          const hidden2 = (handoff === null || handoff === void 0 ? void 0 : handoff.state) === "covered";
          const kept = handoff && !hidden2 ? handoff.islands : [];
          if (scrolling.backgrounds.has(layer.el) && kept.length === 0)
            continue;
          const keptCandidates = knockoutCandidates(kept, Object.assign(Object.assign({}, layer), { cutoutIssue: null }));
          const holeCandidates = [
            ...knockoutCandidates(natives, layer).filter(({ native }) => (native.holding || stationaryCoordinatePaths(native, layer)) && !kept.some((old) => old.handle === native.handle)),
            ...keptCandidates
          ];
          const clipCandidates = kept.length > 0 ? keptCandidates : holeCandidates;
          const scrollports = (_a = scrolling.scrollports.get(layer.el)) !== null && _a !== void 0 ? _a : [];
          const rawHoles = this.host.compositionEnabled ? hidden2 ? [layer.rect] : [
            ...clipCandidates.map((candidate) => candidate.hole),
            ...kept.length === 0 ? scrollports.map(({ hole }) => hole) : []
          ] : [];
          const unionMask = roundedHolesOverlap(rawHoles);
          const holes = unionMask ? rawHoles : disjointHoles(rawHoles);
          if (holes.length === 0)
            continue;
          const clipLayerAsUnit = hidden2 || kept.length > 0 || layer.backgroundPaint !== null && scrollports.length === 0 && holeCandidates.every(({ native }) => canClipLayerAsUnit(layer, native.handle.el));
          const backgroundCandidates = kept.length > 0 ? holeCandidates.filter(({ native }) => !kept.some((old) => old.handle === native.handle)) : holeCandidates;
          const backgroundHoles = kept.length > 0 ? [...backgroundCandidates.map(({ hole }) => hole), ...scrollports.map(({ hole }) => hole)] : holes;
          const backgroundMask = kept.length > 0 ? roundedHolesOverlap(backgroundHoles) : unionMask;
          if (layer.backgroundPaint && (!clipLayerAsUnit || kept.length > 0 && backgroundHoles.length > 0)) {
            const background = {
              rect: layer.rect,
              holes: kept.length > 0 && !backgroundMask ? disjointHoles(backgroundHoles) : backgroundHoles,
              unionMask: backgroundMask,
              attachment: "scroll",
              source: layer.backgroundPaint,
              // A hole stays where its island holds on screen; one whose island travels with the
              // surface moves with it.
              anchored: backgroundCandidates.some(({ native }) => native.holding)
            };
            if (separable(layer.el, background))
              desire(layer.el).background = background;
            else
              for (const native of [
                ...backgroundCandidates.map(({ native: native2 }) => native2),
                ...scrollports.flatMap(({ islands }) => islands)
              ])
                suspend(native, BACKGROUND_INSEPARABLE);
            if (!clipLayerAsUnit)
              continue;
          }
          const kind = !hidden2 && (unionMask || clipCandidates.some(({ native }) => !native.interactive)) ? "mask" : "path";
          if (kind === "mask" && this.maskRejected(layer.el)) {
            for (const { native } of clipCandidates)
              suspend(native, MASK_OVERRIDDEN);
            continue;
          }
          desire(layer.el).clip = {
            kind,
            rect: layer.rect,
            holes,
            anchored: !hidden2 && clipCandidates.some(({ native }) => native.holding)
          };
          if (hidden2)
            held.set(layer.el, planned(natives, "underlay").map((native) => Object.assign({}, native)));
          else if (kept.length > 0)
            held.set(layer.el, kept);
        }
        for (const [scroller, { rect, color, islands }] of scrolling.backgrounds) {
          const paneColor = this.host.capabilities.paneColor ? opaqueHexColor(color) : null;
          const holes = islands.filter((native) => native.active).map((native) => native.rect);
          const unionMask = !paneColor && roundedHolesOverlap(holes);
          const background = Object.assign({ rect, holes: paneColor ? [rect] : unionMask ? holes : disjointHoles(holes), unionMask, attachment: "local", source: Object.assign(Object.assign({}, TRANSPARENT_PAINT), { color }), anchored: false }, paneColor && { paneColor });
          if (separable(scroller, background))
            desire(scroller).background = background;
          else
            for (const native of islands)
              suspend(native, BACKGROUND_INSEPARABLE);
        }
        if (!suspended)
          return { paint, held };
      }
    }
    planScrollingHoles(natives, layers, relocatedCanvas) {
      var _a, _b;
      const plan = { scrollports: /* @__PURE__ */ new Map(), backgrounds: /* @__PURE__ */ new Map() };
      const groups = /* @__PURE__ */ new Map();
      const refuse = (native) => {
        if (!native.holding)
          suspendNative(native, "a hole cut in web paint cannot follow the scroller that moves this island");
      };
      for (const layer of layers) {
        if (relocatedCanvas.has(layer.el))
          continue;
        const candidates = new Set(knockoutCandidates(natives, layer).map(({ native }) => native));
        if (layer.cutoutIssue === null) {
          for (const native of planned(natives, "underlay")) {
            if (scrollingHoleCarries(native, layer) && canMeet(native, layer) && above(native, layer))
              candidates.add(native);
          }
        }
        for (const native of candidates) {
          if (stationaryCoordinatePaths(native, layer))
            continue;
          const scroller = innermostScroller(native.scrollPath);
          if (scroller)
            groups.set(scroller, ((_a = groups.get(scroller)) !== null && _a !== void 0 ? _a : /* @__PURE__ */ new Set()).add(native));
          else
            refuse(native);
        }
      }
      for (const [scroller, group] of groups) {
        const basis = coordinateBasis(scroller);
        const documentPort = scrollContainerRect(scroller);
        const scrollport = documentPort && basis.coordinateSpace === "viewport" ? documentToViewport(documentPort) : documentPort;
        const islands = Array.from(group).filter((native) => native.active);
        const ownLayer = layers.find((layer) => layer.el === scroller);
        const outside = layers.filter((layer) => layer.el !== scroller && !relocatedCanvas.has(layer.el) && isComposedAncestor(layer.el, scroller) && layer.backgroundPaint !== null);
        let ownPaint = this.ownScrollerPaint.get(scroller);
        if (ownPaint === void 0 || !this.backgrounds.has(scroller)) {
          const own = computedStyle(scroller);
          ownPaint = own.backgroundImage === "none" ? own.backgroundColor : null;
          this.ownScrollerPaint.set(scroller, ownPaint);
        }
        const color = scrollport && ownPaint !== null ? compositeColor([
          ...outside.slice().sort((left, right) => comparePaintOrder(left.el, right.el)).map((layer) => {
            var _a2, _b2;
            return (_b2 = (_a2 = layer.backgroundPaint) === null || _a2 === void 0 ? void 0 : _a2.color) !== null && _b2 !== void 0 ? _b2 : "";
          }),
          ownPaint
        ]) : null;
        const movable = scrollport !== null && color !== null && islands.every((native) => native.coordinateSpace === basis.coordinateSpace && sameScrollPath(native.scrollPath.slice(0, -1), basis.scrollPath)) && outside.every((layer) => {
          var _a2;
          const shown = visibleScrollport(scroller, scrollport, basis.coordinateSpace);
          const cut = shown && rectInScrollPathCoordinates(shown, layer.scrollPath);
          return cut !== null && ((_a2 = layer.backgroundPaint) === null || _a2 === void 0 ? void 0 : _a2.image) === "none" && staticallyAbove(layer, basis) && contains(layer.rect, cut);
        }) && !(ownLayer && knockoutCandidates(natives, ownLayer).some(({ native }) => stationaryCoordinatePaths(native, ownLayer))) && !layers.some((layer) => layer.el !== scroller && !isComposedAncestor(layer.el, scroller) && !isComposedAncestor(scroller, layer.el) && comparePaintOrder(layer.el, scroller) < 0 && isElementVisible(layer.el) && documentPort !== null && intersects(layer.visualRect, documentPort));
        if (!movable) {
          for (const native of islands)
            refuse(native);
          continue;
        }
        for (const layer of outside) {
          const hole = Object.assign(Object.assign({}, rectInScrollPathCoordinates(scrollport, layer.scrollPath)), { r: scrollport.r });
          plan.scrollports.set(layer.el, [...(_b = plan.scrollports.get(layer.el)) !== null && _b !== void 0 ? _b : [], { hole, islands }]);
        }
        const origin = rectInScrollPathCoordinates(scrollport, basis.scrollPath);
        plan.backgrounds.set(scroller, {
          rect: { x: origin.x, y: origin.y, w: round2(scroller.scrollWidth), h: round2(scroller.scrollHeight) },
          color,
          islands
        });
      }
      return plan;
    }
    /**
     * An author changed `attribute` on `target`: paint they took over is let go. `releaseCoveredClip`
     * lets go of the whole clip on a covered page that no longer holds an island.
     */
    noteAuthorChange(target, attribute, releaseCoveredClip) {
      var _a;
      const clip = this.clips.get(target);
      if (clip && ((_a = takenOver(target, attribute, clip, CLIP_ATTRIBUTE)) !== null && _a !== void 0 ? _a : releaseCoveredClip))
        this.releaseClip(target);
      const background = this.backgrounds.get(target);
      if (!background)
        return;
      const taken = takenOver(target, attribute, background, BACKGROUND_ATTRIBUTE);
      if (taken === null)
        this.sourcesDirty = true;
      else if (taken)
        this.releaseBackground(target);
    }
    /** Lets go of everything written. */
    release() {
      this.anchoredHoles = [];
      for (const element of this.clips.keys())
        this.releaseClip(element);
      this.releaseBackgrounds();
      this.desired = /* @__PURE__ */ new Map();
    }
    /** Marks `element` with `attribute`; true when it was not already marked. */
    mark(element, attribute) {
      if (element.hasAttribute(attribute))
        return false;
      element.setAttribute(attribute, "");
      this.host.writes.attribute(element, attribute);
      return true;
    }
    /**
     * Puts back what `element` had for each property that still holds what the runtime applied, and
     * takes off `attribute`.
     */
    giveBack(element, written, attribute) {
      for (const [property, value] of written.applied) {
        if (!holds(element, property, value))
          continue;
        const original = written.original.get(property);
        if (original === null || original === void 0 ? void 0 : original.value)
          element.style.setProperty(property, original.value, original.priority);
        else
          element.style.removeProperty(property);
      }
      if (element.hasAttribute(attribute)) {
        element.removeAttribute(attribute);
        this.host.writes.attribute(element, attribute);
      }
      this.host.writes.style(element);
    }
    releaseClip(element) {
      const state = this.clips.get(element);
      if (!state)
        return;
      this.giveBack(element, state, CLIP_ATTRIBUTE);
      this.clips.delete(element);
      resetPaintOrderCache();
    }
    releaseBackground(element) {
      this.ownScrollerPaint.delete(element);
      this.panes.delete(element);
      const state = this.backgrounds.get(element);
      if (!state)
        return;
      this.giveBack(element, state, BACKGROUND_ATTRIBUTE);
      if (state.transitions)
        finishBackgroundTransitions(element);
      this.backgrounds.delete(element);
    }
    releaseBackgrounds() {
      for (const element of this.backgrounds.keys())
        this.releaseBackground(element);
      this.sourcesDirty = false;
    }
    writeBackground(element, background) {
      let state = this.backgrounds.get(element);
      if (!state) {
        state = {
          original: snapshotStyle(element, BACKGROUND_PROPERTIES),
          applied: /* @__PURE__ */ new Map(),
          source: background.source,
          transitions: transitionsBackground(computedStyle(element))
        };
        this.backgrounds.set(element, state);
      }
      const values = backgroundValues(inOwnBox(background, this.host.drawnAt(element)));
      if (!values)
        return false;
      let wrote = writeStyle(element, values);
      state.applied = inlineValues(element, BACKGROUND_PROPERTIES);
      if (this.mark(element, BACKGROUND_ATTRIBUTE))
        wrote = true;
      this.host.writes.style(element);
      if (!wrote && state.verified)
        return true;
      state.verified = false;
      if (state.transitions)
        finishBackgroundTransitions(element);
      const applied = computedStyle(element);
      const image = values.get("background-image");
      if (isTransparent(applied.backgroundColor) && (image === "none" ? applied.backgroundImage === "none" : hasBackgroundImage(applied))) {
        state.verified = true;
        return true;
      }
      this.releaseBackground(element);
      this.rejectedBackgrounds.add(element);
      return false;
    }
    writeClip(element, clip) {
      const values = clipValues(inOwnBox(clip, this.host.drawnAt(element)));
      let state = this.clips.get(element);
      if (!state) {
        state = { kind: clip.kind, original: snapshotStyle(element, values.keys()), applied: /* @__PURE__ */ new Map() };
        this.clips.set(element, state);
      }
      if (writeStyle(element, values))
        resetPaintOrderCache();
      state.applied = inlineValues(element, values.keys());
      this.mark(element, CLIP_ATTRIBUTE);
      this.host.writes.style(element);
      if (clip.kind === "mask" && !runtimeOwnsMask(element, computedStyle(element))) {
        this.releaseClip(element);
        this.rejectedMasks.set(element, maskStyleKey(element));
        return false;
      }
      return true;
    }
    /** Moves the holes of anchored paint with its element, which moved in the document since the plan. */
    followAnchoredHoles() {
      for (const anchored of this.anchoredHoles) {
        const { el, channel } = anchored;
        const wanted = this.desired.get(el);
        const applied = channel === "clip" ? this.clips.get(el) : this.backgrounds.get(el);
        if (!el.isConnected || !(wanted === null || wanted === void 0 ? void 0 : wanted[channel]) || !applied)
          continue;
        const box = docRect(el);
        if (Math.abs(box.x - anchored.rect.x) < 0.25 && Math.abs(box.y - anchored.rect.y) < 0.25)
          continue;
        anchored.rect = Object.assign(Object.assign({}, anchored.rect), { x: box.x, y: box.y });
        if (channel === "clip" && wanted.clip)
          this.writeClip(el, Object.assign(Object.assign({}, wanted.clip), { rect: anchored.rect }));
        if (channel === "background" && wanted.background) {
          this.writeBackground(el, Object.assign(Object.assign({}, wanted.background), { rect: anchored.rect }));
        }
      }
    }
    maskRejected(element) {
      const rejected = this.rejectedMasks.get(element);
      if (rejected === void 0)
        return false;
      if (rejected === maskStyleKey(element))
        return true;
      this.rejectedMasks.delete(element);
      return false;
    }
    /**
     * Writes `paint` and lets go of what it no longer wants; false when a write was refused or
     * changed which elements establish stacking contexts, so the plan it came from is stale.
     */
    reconcile(paint) {
      var _a, _b, _c;
      let settled = true;
      for (const [element, clip] of this.clips) {
        if (((_b = (_a = paint.get(element)) === null || _a === void 0 ? void 0 : _a.clip) === null || _b === void 0 ? void 0 : _b.kind) === clip.kind)
          continue;
        const before = establishesStackingContext(element);
        this.releaseClip(element);
        if (establishesStackingContext(element) !== before)
          settled = false;
      }
      for (const element of this.backgrounds.keys()) {
        if (!((_c = paint.get(element)) === null || _c === void 0 ? void 0 : _c.background))
          this.releaseBackground(element);
      }
      for (const [element, { clip, background }] of paint) {
        if (background && !this.writeBackground(element, background))
          settled = false;
        if (!clip)
          continue;
        const before = this.clips.has(element) ? null : establishesStackingContext(element);
        if (!this.writeClip(element, clip))
          settled = false;
        else if (before !== null && establishesStackingContext(element) !== before)
          settled = false;
      }
      this.remember(paint);
      return settled;
    }
    remember(paint) {
      this.desired = new Map(paint);
      this.anchoredHoles = [];
      this.panes.clear();
      for (const [el, { clip, background }] of paint) {
        if ((clip === null || clip === void 0 ? void 0 : clip.anchored) && this.clips.has(el)) {
          this.anchoredHoles.push({ el, channel: "clip", rect: clip.rect });
        }
        if (!background || !this.backgrounds.has(el))
          continue;
        if (background.anchored)
          this.anchoredHoles.push({ el, channel: "background", rect: background.rect });
        if (background.paneColor)
          this.panes.set(el, background.paneColor);
      }
    }
  };
  var IDENTITY4 = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
  function multiply(left, right) {
    const product = new Array(16);
    for (let row = 0; row < 4; row++) {
      for (let column = 0; column < 4; column++) {
        let sum = 0;
        for (let k = 0; k < 4; k++)
          sum += left[row * 4 + k] * right[k * 4 + column];
        product[row * 4 + column] = sum;
      }
    }
    return product;
  }
  function translate(x, y, z = 0) {
    return [1, 0, 0, x, 0, 1, 0, y, 0, 0, 1, z, 0, 0, 0, 1];
  }
  function pixels(value) {
    const lengths = value.trim().split(/\s+/).map((part) => /^-?[\d.]+(?:e-?\d+)?(?:px)?$/i.test(part) ? Number.parseFloat(part) : Number.NaN);
    return lengths.every(Number.isFinite) ? lengths : null;
  }
  function transformMatrix(value) {
    if (value === "" || value === "none")
      return IDENTITY4;
    const match = value.match(/^matrix(3d)?\(([^)]+)\)$/);
    const values = match === null || match === void 0 ? void 0 : match[2].split(",").map((part) => Number(part.trim()));
    if (!(values === null || values === void 0 ? void 0 : values.every(Number.isFinite)))
      return null;
    if (!(match === null || match === void 0 ? void 0 : match[1]) && values.length === 6) {
      const [a, b, c, d, e, f2] = values;
      return [a, c, 0, e, b, d, 0, f2, 0, 0, 1, 0, 0, 0, 0, 1];
    }
    return values.length === 16 ? IDENTITY4.map((_, index) => values[index % 4 * 4 + Math.floor(index / 4)]) : null;
  }
  function rotateMatrix(value) {
    var _a;
    if (value === "" || value === "none")
      return IDENTITY4;
    const parts = value.trim().split(/\s+/);
    const turn = degrees((_a = parts[parts.length - 1]) !== null && _a !== void 0 ? _a : "");
    const named = { x: [1, 0, 0], y: [0, 1, 0], z: [0, 0, 1] };
    const axis = parts.length === 1 ? named.z : parts.length === 2 ? named[parts[0].toLowerCase()] : parts.slice(0, 3).map(Number);
    const length = axis ? Math.hypot(...axis) : 0;
    if (turn === null || !axis || !(length > 0))
      return null;
    const [x, y, z] = axis.map((component) => component / length);
    const angle = turn * Math.PI / 180;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    const t = 1 - cos;
    return [
      t * x * x + cos,
      t * x * y - z * sin,
      t * x * z + y * sin,
      0,
      t * x * y + z * sin,
      t * y * y + cos,
      t * y * z - x * sin,
      0,
      t * x * z - y * sin,
      t * y * z + x * sin,
      t * z * z + cos,
      0,
      0,
      0,
      0,
      1
    ];
  }
  function scaleMatrix(value) {
    if (value === "" || value === "none")
      return IDENTITY4;
    const [x, y = x, z = 1] = value.trim().split(/\s+/).map(scaleFactor);
    if (x === null || y === null || z === null || x === void 0)
      return null;
    return [x, 0, 0, 0, 0, y, 0, 0, 0, 0, z, 0, 0, 0, 0, 1];
  }
  function ownMatrix(style) {
    var _a, _b, _c, _d;
    const offsetPath = style.getPropertyValue("offset-path").trim();
    if (offsetPath !== "" && offsetPath !== "none")
      return null;
    const translation = style.getPropertyValue("translate").trim();
    const moved = translation === "" || translation === "none" ? [0, 0, 0] : pixels(translation);
    const origin = pixels((_a = style.transformOrigin) !== null && _a !== void 0 ? _a : "");
    const parts = [
      moved && translate((_b = moved[0]) !== null && _b !== void 0 ? _b : 0, (_c = moved[1]) !== null && _c !== void 0 ? _c : 0, (_d = moved[2]) !== null && _d !== void 0 ? _d : 0),
      rotateMatrix(style.getPropertyValue("rotate")),
      scaleMatrix(style.getPropertyValue("scale")),
      transformMatrix(style.transform)
    ];
    if (!origin || parts.some((part) => part === null))
      return null;
    const [x = 0, y = 0, z = 0] = origin;
    return [translate(x, y, z), ...parts, translate(-x, -y, -z)].reduce(multiply);
  }
  function perspectiveMatrix(style) {
    var _a, _b;
    const value = (_a = style.perspective) !== null && _a !== void 0 ? _a : "";
    if (value === "" || value === "none")
      return IDENTITY4;
    const [distance] = (_b = pixels(value)) !== null && _b !== void 0 ? _b : [];
    const origin = pixels(style.getPropertyValue("perspective-origin"));
    if (!(distance > 0) || !origin)
      return null;
    const [x = 0, y = 0] = origin;
    const projection = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, -1 / distance, 1];
    return [translate(x, y), projection, translate(-x, -y)].reduce(multiply);
  }
  function flatten(matrix) {
    return matrix.map((value, index) => index >= 8 && index < 12 ? 0 : value);
  }
  function layoutOrigin(el) {
    var _a, _b;
    let x = 0;
    let y = 0;
    for (let node = el; node; ) {
      const parent = node.offsetParent;
      x += node.offsetLeft + ((_a = parent === null || parent === void 0 ? void 0 : parent.clientLeft) !== null && _a !== void 0 ? _a : 0);
      y += node.offsetTop + ((_b = parent === null || parent === void 0 ? void 0 : parent.clientTop) !== null && _b !== void 0 ? _b : 0);
      node = parent;
    }
    for (let node = composedParentElement(el); node; node = composedParentElement(node)) {
      x -= node.scrollLeft;
      y -= node.scrollTop;
    }
    return { x, y };
  }
  function untransformedBox(el, drawn) {
    const own = ownMatrix(computedStyle(el));
    if (!own || own[12] !== 0 || own[13] !== 0 || own[15] !== 1)
      return null;
    const [width, height] = [el.offsetWidth, el.offsetHeight];
    const corners = [
      [0, 0],
      [width, 0],
      [0, height],
      [width, height]
    ];
    const left = Math.min(...corners.map(([x, y]) => own[0] * x + own[1] * y + own[3]));
    const top = Math.min(...corners.map(([x, y]) => own[4] * x + own[5] * y + own[7]));
    return { x: round2(drawn.x - left), y: round2(drawn.y - top), w: width, h: height };
  }
  function sticksOnScreenAxes(box) {
    const holder = composedParentElement(box);
    return (!holder || isAxisAligned(drawnLinear(holder))) && perspectiveTop(box) === null;
  }
  function perspectiveTop(el) {
    let top = null;
    for (let node = el; node; node = composedParentElement(node)) {
      const parent = composedParentElement(node);
      if (parent && inPerspective(computedStyle(node), computedStyle(parent)))
        top = node;
    }
    return top;
  }
  function projectedTransform(el, width, height, drawn) {
    const top = perspectiveTop(el);
    if (!top || !(width > 0 && height > 0))
      return null;
    let matrix = IDENTITY4;
    let node = el;
    for (; ; ) {
      const own = ownMatrix(computedStyle(node));
      const parent = composedParentElement(node);
      if (!own || !parent)
        return null;
      const perspective = perspectiveMatrix(computedStyle(parent));
      if (!perspective)
        return null;
      const at = layoutOrigin(node);
      const from = layoutOrigin(parent);
      matrix = [perspective, translate(at.x - from.x, at.y - from.y), own, matrix].reduce(multiply);
      if (computedStyle(parent).transformStyle !== "preserve-3d")
        matrix = flatten(matrix);
      if (node === top)
        break;
      node = parent;
    }
    const topParent = composedParentElement(top);
    if (!topParent)
      return null;
    const [a, b, c, d] = drawnLinear(topParent);
    const rows = [
      [0, 1, 3].map((index) => a * matrix[index] + c * matrix[4 + index]),
      [0, 1, 3].map((index) => b * matrix[index] + d * matrix[4 + index]),
      [12, 13, 15].map((index) => matrix[index])
    ];
    const corners = [
      [0, 0],
      [width, 0],
      [0, height],
      [width, height]
    ].map(([x2, y2]) => rows.map(([u2, v, w2]) => u2 * x2 + v * y2 + w2));
    if (corners.some(([, , w2]) => !(w2 > 0)))
      return null;
    const xs = corners.map(([x2, , w2]) => x2 / w2);
    const ys = corners.map(([, y2, w2]) => y2 / w2);
    const [minX, minY] = [Math.min(...xs), Math.min(...ys)];
    const spanX = Math.max(...xs) - minX;
    const spanY = Math.max(...ys) - minY;
    const fitX = spanX > 0 ? drawn.w / spanX : 1;
    const fitY = spanY > 0 ? drawn.h / spanY : 1;
    const [x, y, w] = rows;
    const across = x.map((value, index) => fitX * (value - minX * w[index]));
    const down = y.map((value, index) => fitY * (value - minY * w[index]));
    const scale = w[2];
    return {
      size: [round2(width), round2(height)],
      matrix: [across[0], down[0], across[1], down[1]].map((value) => round4(value / scale)).concat([across[2], down[2]].map((value) => round2(value / scale))),
      perspective: [w[0], w[1]].map((value) => Number((value / scale).toPrecision(6)))
    };
  }
  function readNativeState(handle, dom, reading) {
    const { el } = handle;
    const { motion } = reading;
    const attempting = handle.canAttemptNative();
    const visible = attempting && isElementVisible(el);
    const positionedAncestor = attempting ? fixedOrStickyAncestor(el) : null;
    const basis = coordinateBasis(el, visible ? scrollPath(el) : []);
    const { coordinateSpace } = basis;
    const linear = visible ? drawnLinear(el) : IDENTITY;
    const top = visible && reading.capabilities.projection3d ? perspectiveTop(el) : null;
    const projected = top !== null;
    const stickyBox = (positionedAncestor === null || positionedAncestor === void 0 ? void 0 : positionedAncestor.position) === "sticky" ? positionedAncestor.element : null;
    const sticky = stickyBox ? reading.stickyMotion(stickyBox, basis) : null;
    const overlayOnly = (
      // Holes cut around a turned or skewed island would be square to the screen; a sticky one moves
      // over the page it scrolls with, which holes under it could not follow.
      !isAxisAligned(linear) || projected || stickyBox !== null || handle.requiresUnobscuredSurface === true || reading.refusedUnderlays.has(el) || visible && hasAncestorBackdropFilter(el)
    );
    const plane = coordinateSpace === "viewport" || overlayOnly ? "overlay" : "underlay";
    const modeledScrollPath = reading.innerScrollMode === "unsupported" ? [] : basis.scrollPath;
    const audit = visible ? auditIslandComposition(el, modeledScrollPath) : null;
    const backdrops = reading.backdrops.filter(({ dialog }) => !isComposedAncestor(dialog, el)).flatMap(({ color }) => color && color[3] > 0 ? [color] : []);
    const covered = backdrops.some((color) => color[3] >= 1) || outsideFullscreen(el);
    let inactiveReason = refusal(handle, reading);
    let active = visible && inactiveReason === null && !(audit === null || audit === void 0 ? void 0 : audit.transparent) && !covered;
    const scrollIssue = active ? scrollPathIssue(basis.scrollPath, reading.innerScrollMode) : null;
    if (scrollIssue !== null) {
      active = false;
      inactiveReason = scrollIssue;
    }
    const activeScrollPath = active ? basis.scrollPath : [];
    const replanned = visible && replans(el, top, stickyBox, basis.scrollPath, motion);
    const placeNow = () => place(handle, { coordinateSpace, scrollPath: activeScrollPath }, linear, projected);
    const placement = active ? replanned ? withoutBoundsProjection(placeNow) : placeNow() : { rect: null, visualRect: null, paintRect: null, placed: false, issue: null };
    if (active && !placement.placed) {
      active = false;
      inactiveReason = placement.issue;
    }
    const clips = active && audit ? audit.clips.map((clip) => clipSource(clip, reading)) : [];
    const approximations = active && audit ? audit.approximations.filter((code) => {
      var _a;
      return code !== "perspective" || !((_a = placement.transform) === null || _a === void 0 ? void 0 : _a.perspective);
    }) : [];
    const scroller = innermostScroller(basis.scrollPath);
    const carried = reading.capabilities.stickyScrollers && stickyBox !== null && scroller !== null && isComposedAncestor(stickyBox, scroller);
    if (active && stickyBox && !sticky && !carried)
      approximations.push("unfollowed-sticky");
    if (active && hasEllipticalCorners(computedStyle(el), el.offsetWidth, el.offsetHeight))
      approximations.push("elliptical-corners");
    return Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({
      handle,
      el,
      z: zIndex(el),
      dom,
      active,
      interactive: handle.interactive && computedStyle(el).pointerEvents !== "none" && inertAncestor(el) === null,
      rect: placement.rect,
      visualRect: placement.visualRect,
      paintRect: sticky && placement.paintRect ? union(placement.paintRect, sticky.reach) : placement.paintRect,
      plane,
      overlayOnly,
      coordinateSpace,
      scrollPath: activeScrollPath,
      motionDependencies: new Set(activeScrollPath),
      opacity: active ? inheritedOpacity(el, reading.fading) : 1
    }, active && placement.transform ? { transform: placement.transform } : {}), active && sticky ? { sticky } : {}), clips.length > 0 ? { clips } : {}), active && backdrops.length > 0 ? { backdrops } : {}), approximations.length > 0 ? { approximations } : {}), { inactiveReason }), replanned ? { replans: true } : {}), motion.entries.size > 0 ? {
      movers: motion.targets(el).filter((target) => {
        var _a;
        return (_a = motion.entries.get(target)) === null || _a === void 0 ? void 0 : _a.some((entry) => entry.payload.channel === "translate" || entry.payload.channel === "scale");
      })
    } : {});
  }
  function replans(el, top, stickyBox, path, motion) {
    if (stickyBox && !sticksOnScreenAxes(stickyBox))
      return true;
    if (!top)
      return false;
    const projects = (element) => element === top || isComposedAncestor(top, element);
    return stickyBox !== null && projects(stickyBox) || path.some(projects) || motion.targets(el).some(projects) || animatedUnder(el, top);
  }
  function animatedUnder(el, top) {
    for (let element = el; element; element = composedParentElement(element)) {
      if (typeof element.getAnimations === "function" && element.getAnimations().length > 0)
        return true;
      if (element === top)
        return false;
    }
    return false;
  }
  function refusal(handle, reading) {
    const refused = reading.refusedBecause(handle.islandId);
    return refused === void 0 ? null : `native refused this island's last layout: ${refused}`;
  }
  function outsideFullscreen(el) {
    const fullscreen = document.fullscreenElement;
    return !!fullscreen && !isComposedAncestor(fullscreen, el);
  }
  function scrollPathIssue(path, mode) {
    if (path.length === 0)
      return null;
    if (mode === "unsupported")
      return "independent scroll containers are not supported by the active native transport";
    const unsafe = path.some((container) => {
      const scrollport = scrollContainerRect(container);
      return !scrollport || !isSafeBridgeRect(scrollport);
    });
    return unsafe ? "the scroll container geometry cannot be represented safely by the native host" : null;
  }
  function clipSource({ el, rect }, reading) {
    const basis = coordinateBasis(el);
    const page = basis.coordinateSpace === "document" ? { x: window.scrollX, y: window.scrollY } : { x: 0, y: 0 };
    const positioned = fixedOrStickyAncestor(el);
    const sticky = (positioned === null || positioned === void 0 ? void 0 : positioned.position) === "sticky" ? reading.stickyMotion(positioned.element, basis) : null;
    return {
      el,
      coordinateSpace: basis.coordinateSpace,
      scrollPath: basis.scrollPath,
      rect: rectInScrollPathCoordinates(Object.assign(Object.assign({}, rect), { x: round2(rect.x + page.x), y: round2(rect.y + page.y), w: round2(rect.w), h: round2(rect.h) }), basis.scrollPath),
      sticky
    };
  }
  function place(handle, basis, linear, projected) {
    var _a;
    const { el } = handle;
    const bounds = basisRect(el, basis);
    const paintRect = docRect(el);
    const visualRect = visibleRectInsideScrollPath(paintRect, basis.scrollPath);
    const style = computedStyle(el);
    const transform = (_a = projected ? projectedTransform(el, el.offsetWidth, el.offsetHeight, bounds) : null) !== null && _a !== void 0 ? _a : isIdentity$1(linear) ? void 0 : islandTransform(el.offsetWidth, el.offsetHeight, linear, bounds);
    const own = transform ? { w: transform.size[0], h: transform.size[1] } : bounds;
    const rect = Object.assign(Object.assign({}, bounds), { r: inscribedCornerRadii(style, own.w, own.h) });
    const empty = (rect.w <= 0 || rect.h <= 0) && isSafeBridgeRect(Object.assign(Object.assign({}, rect), { w: 1, h: 1 }));
    if (empty || !isSafeBridgeRect(rect)) {
      return {
        rect: null,
        visualRect: null,
        paintRect: null,
        placed: false,
        // An island with no area is simply not shown.
        issue: empty ? null : "native island geometry exceeds the shared safe coordinate or size range"
      };
    }
    return Object.assign(Object.assign({ rect, visualRect, paintRect }, transform ? { transform } : {}), { placed: true, issue: null });
  }
  function islandTransform(width, height, linear, drawn) {
    if (!(width > 0 && height > 0))
      return void 0;
    const corners = [
      [0, 0],
      [width, 0],
      [0, height],
      [width, height]
    ].map(([x, y]) => [linear[0] * x + linear[2] * y, linear[1] * x + linear[3] * y]);
    const xs = corners.map(([x]) => x);
    const ys = corners.map(([, y]) => y);
    const spanX = Math.max(...xs) - Math.min(...xs);
    const spanY = Math.max(...ys) - Math.min(...ys);
    const fitX = spanX > 0 ? drawn.w / spanX : 1;
    const fitY = spanY > 0 ? drawn.h / spanY : 1;
    return {
      size: [round2(width), round2(height)],
      matrix: [
        round4(linear[0] * fitX),
        round4(linear[1] * fitY),
        round4(linear[2] * fitX),
        round4(linear[3] * fitY),
        round2(0 - Math.min(...xs) * fitX),
        round2(0 - Math.min(...ys) * fitY)
      ]
    };
  }
  function overlayIssue(classification, unfollowedSticky) {
    if (classification === void 0) {
      return {
        reason: "web paint above an overlay island must be opaque across its bounded box",
        mayMoveWithoutRefresh: false
      };
    }
    return unfollowedSticky ? UNFOLLOWED_STICKY : classification;
  }
  var LayerBuilder = class {
    /**
     * `candidates` lists every element that may paint over or under an island; `settleWrite` hands
     * back the page's own changes made while a read took `box` out of flow.
     */
    constructor(host, candidates, settleWrite) {
      this.host = host;
      this.candidates = candidates;
      this.settleWrite = settleWrite;
      this.stickyBoxes = /* @__PURE__ */ new Map();
      this.classifications = /* @__PURE__ */ new WeakMap();
      this.ownPaint = /* @__PURE__ */ new WeakMap();
      this.unpainted = /* @__PURE__ */ new WeakMap();
      this.layout = /* @__PURE__ */ new WeakMap();
    }
    /** Forgets what was read of `element`, or of every element. */
    forget(element) {
      if (element) {
        this.classifications.delete(element);
        this.ownPaint.delete(element);
        this.unpainted.delete(element);
        this.layout.delete(element);
      } else {
        this.classifications = /* @__PURE__ */ new WeakMap();
        this.ownPaint = /* @__PURE__ */ new WeakMap();
        this.unpainted = /* @__PURE__ */ new WeakMap();
        this.layout = /* @__PURE__ */ new WeakMap();
      }
    }
    build(effects = []) {
      var _a, _b;
      this.stickyBoxes.clear();
      const over = (element, kept) => effects.filter((effect) => kept(effect) && isComposedAncestor(effect.target, element)).map(({ target }) => target);
      const moves = (element) => over(element, (effect) => effect.impact === "local-composition");
      const animates = (element) => over(element, (effect) => effect.impact !== "global-layout");
      const glides = this.host.motion.gliding();
      const cutAnimates = (element) => over(element, (effect) => effect.impact !== "global-layout" && (effect.pseudo || !glides.has(effect.target)));
      const explicitElements = new Set(this.host.layers.map((layer) => layer.el));
      const layers = this.host.layers.filter((layer) => layer.el.isConnected && (isElementVisible(layer.el) || this.host.motion.fadesIn(layer.el))).map((layer, dom2) => {
        var _a2;
        const style = computedStyle(layer.el);
        const positionedAncestor = fixedOrStickyAncestor(layer.el);
        const basis = coordinateBasis(layer.el);
        const { coordinateSpace, scrollPath: layerScrollPath } = basis;
        const allowFixedPosition = coordinateSpace === "viewport";
        const sticky = (positionedAncestor === null || positionedAncestor === void 0 ? void 0 : positionedAncestor.position) === "sticky" ? this.stickyMotion(positionedAncestor.element, basis) : null;
        const box = docRect(layer.el);
        const radius = radiiDrawnAt(style, box.w, box.h, this.host.motion.drawnAt(layer.el));
        const wholeLayerIssue = auditWebLayerCutoutComposition(layer.el, layerScrollPath, {
          allowViewportPosition: allowFixedPosition
        });
        const backgroundPaint = layer.el.children.length > 0 && (radius === null || wholeLayerIssue !== null || hasOuterDecoration(style)) ? (_a2 = this.host.paint.backgroundSource(layer.el)) !== null && _a2 !== void 0 ? _a2 : separableBackgroundPaint(style) : null;
        const overlayClassification = automaticWebLayerCutoutIssue(layer.el, innermostScroller(layerScrollPath), allowFixedPosition, true, true);
        return {
          el: layer.el,
          z: zIndex(layer.el),
          dom: dom2,
          rect: Object.assign(Object.assign({}, basisRect(layer.el, basis)), { r: radius !== null && radius !== void 0 ? radius : SQUARE }),
          visualRect: Object.assign(Object.assign({}, box), { r: radius !== null && radius !== void 0 ? radius : SQUARE }),
          paintRect: sticky ? union(box, sticky.reach) : box,
          sticky,
          paintEscapesRect: paintEscapesBorderBox(layer.el),
          movers: moves(layer.el),
          animators: animates(layer.el),
          cutAnimators: cutAnimates(layer.el),
          translucentFill: isTranslucentFill(layer.el, this.host.motion.fades(layer.el)),
          coordinateSpace,
          scrollPath: layerScrollPath,
          backgroundPaint,
          cutoutIssue: backgroundPaint !== null ? auditWebLayerCutoutComposition(layer.el, layerScrollPath, {
            backgroundOnly: true,
            allowViewportPosition: allowFixedPosition
          }) : radius === null ? {
            reason: "declared opaque surfaces require a uniform pixel border-radius",
            mayMoveWithoutRefresh: false
          } : wholeLayerIssue,
          overlayCutoutIssue: overlayIssue(radius === null ? void 0 : overlayClassification, (positionedAncestor === null || positionedAncestor === void 0 ? void 0 : positionedAncestor.position) === "sticky" && !sticky)
        };
      }).filter((layer) => hasArea(layer.rect));
      if (!this.host.compositionEnabled || this.host.natives.length === 0)
        return layers;
      const nativeElements = new Set(this.host.natives.map((native) => native.el));
      const bodyPaintsCanvas = this.host.paint.backgroundSource(document.documentElement) === void 0 && bodyBackgroundPropagates();
      const nativeBounds = this.host.natives.filter((native) => native.el.isConnected && (isElementVisible(native.el) || this.host.motion.fadesIn(native.el))).map((native) => {
        const basis = coordinateBasis(native.el);
        const { coordinateSpace, scrollPath: nativeScrollPath } = basis;
        const rect = basisRect(native.el, basis);
        return {
          el: native.el,
          rect,
          visualRect: docRect(native.el),
          paintRect: docRect(native.el),
          paintEscapesRect: false,
          movers: moves(native.el),
          travel: this.host.motion.travel(native.el),
          coordinateSpace,
          scrollPath: nativeScrollPath
        };
      });
      let dom = layers.length;
      let lastMet = 0;
      const meets = (reach) => {
        for (let offset = 0; offset < nativeBounds.length; offset++) {
          const index = (lastMet + offset) % nativeBounds.length;
          if (canMeet(reach, nativeBounds[index])) {
            lastMet = index;
            return true;
          }
        }
        return false;
      };
      const sealed = /* @__PURE__ */ new Map();
      const effectTargets = effects.map((effect) => effect.target);
      const seals = (element) => {
        const { flows, boxed } = this.readLayout(element);
        return flows && boxed && element.firstElementChild !== null && !effectTargets.some((target) => target !== element && isComposedAncestor(element, target)) && this.farAway(element, moves, meets) && contentStaysIn(element);
      };
      const insideSeal = (element) => {
        if (!this.readLayout(element).flows || element.parentElement === null)
          return false;
        const parent = element.parentElement;
        let known = sealed.get(parent);
        if (known === void 0) {
          known = insideSeal(parent) || seals(parent);
          sealed.set(parent, known);
        }
        return known;
      };
      for (const element of this.candidates()) {
        if (!element.isConnected || explicitElements.has(element) || nativeElements.has(element) || insideSeal(element) || this.farAway(element, moves, meets) || this.paintsNothing(element) || this.settledAway(element, moves, meets) || hasComposedAncestorIn(element, nativeElements) || !(isElementVisible(element) || this.host.motion.fadesIn(element))) {
          continue;
        }
        const positionedAncestor = fixedOrStickyAncestor(element);
        const basis = coordinateBasis(element);
        const { coordinateSpace, scrollPath: layerScrollPath } = basis;
        const allowFixedPosition = coordinateSpace === "viewport";
        const sourceBackground = (_a = this.host.paint.backgroundSource(element)) !== null && _a !== void 0 ? _a : separableBackgroundPaint(computedStyle(element));
        const isViewportRoot = element === document.body || element === document.documentElement;
        const paintsDocumentCanvas = element === document.documentElement || element === document.body && bodyPaintsCanvas;
        const backgroundPaint = sourceBackground !== null && (element.children.length > 0 || isViewportRoot) ? sourceBackground : null;
        const scroller = innermostScroller(layerScrollPath);
        const known = this.classifications.get(element);
        const classification = (known === null || known === void 0 ? void 0 : known.scroller) === scroller && geometryHolds(known.facts) ? known : void 0;
        const cached = classification === null || classification === void 0 ? void 0 : classification.issue;
        let issue;
        if (backgroundPaint !== null) {
          issue = auditWebLayerCutoutComposition(element, layerScrollPath, {
            backgroundOnly: true,
            allowViewportPosition: allowFixedPosition
          });
        } else if (cached === void 0) {
          const recorded = recordGeometry(() => automaticWebLayerCutoutIssue(element, scroller, allowFixedPosition));
          issue = recorded.value;
          this.classifications.set(element, {
            scroller,
            issue: issue === void 0 ? false : issue,
            facts: recorded.facts
          });
        } else {
          issue = cached === false ? void 0 : cached;
        }
        if (issue === void 0)
          continue;
        const visualRect = paintsDocumentCanvas ? documentCanvasRect() : docRect(element);
        const rect = paintsDocumentCanvas ? visualRect : basisRect(element, { coordinateSpace, scrollPath: layerScrollPath });
        const sticky = (positionedAncestor === null || positionedAncestor === void 0 ? void 0 : positionedAncestor.position) === "sticky" ? this.stickyMotion(positionedAncestor.element, basis) : null;
        const reach = {
          el: element,
          rect,
          visualRect,
          paintRect: sticky ? union(visualRect, sticky.reach) : visualRect,
          paintEscapesRect: paintEscapesBorderBox(element),
          movers: moves(element),
          travel: this.host.motion.travel(element),
          animators: animates(element),
          cutAnimators: cutAnimates(element),
          coordinateSpace,
          scrollPath: layerScrollPath,
          sticky
        };
        if (!hasArea(rect) || !meets(reach))
          continue;
        const entry = this.classifications.get(element);
        const current = (entry === null || entry === void 0 ? void 0 : entry.scroller) === scroller ? entry : void 0;
        let overlay = (current === null || current === void 0 ? void 0 : current.overlay) !== void 0 && geometryHolds((_b = current.overlayFacts) !== null && _b !== void 0 ? _b : []) ? current.overlay : void 0;
        if (overlay === void 0) {
          const strict = recordGeometry(() => automaticWebLayerCutoutIssue(element, scroller, allowFixedPosition, true, true));
          overlay = strict.value === void 0 ? false : strict.value;
          if (current) {
            current.overlay = overlay;
            current.overlayFacts = strict.facts;
          }
        }
        const overlayCutoutIssue = overlayIssue(overlay === false ? void 0 : overlay, (positionedAncestor === null || positionedAncestor === void 0 ? void 0 : positionedAncestor.position) === "sticky" && !sticky);
        const radius = paintsDocumentCanvas ? SQUARE : radiiDrawnAt(computedStyle(element), rect.w, rect.h, this.host.motion.drawnAt(element));
        layers.push(Object.assign(Object.assign({}, reach), { el: element, z: zIndex(element), dom: dom++, rect: Object.assign(Object.assign({}, rect), { r: radius !== null && radius !== void 0 ? radius : SQUARE }), visualRect: Object.assign(Object.assign({}, visualRect), { r: radius !== null && radius !== void 0 ? radius : SQUARE }), translucentFill: isTranslucentFill(element, this.host.motion.fades(element)), backgroundPaint, cutoutIssue: radius === null ? {
          reason: "automatically detected web surfaces require a uniform pixel border-radius",
          mayMoveWithoutRefresh: false
        } : issue, overlayCutoutIssue }));
      }
      return layers;
    }
    /**
     * Whether `element`, in flow, is too far from every island to reach one even with what its
     * decoration may paint past its box. Rules most of a page out from one rect read.
     */
    farAway(element, moves, meets) {
      var _a;
      if (element === document.body || element === document.documentElement)
        return false;
      if (((_a = fixedOrStickyAncestor(element)) === null || _a === void 0 ? void 0 : _a.position) === "sticky")
        return false;
      const position = computedStyle(element).position;
      if (position !== "static" && position !== "relative")
        return false;
      const basis = coordinateBasis(element);
      const rect = basisRect(element, basis);
      if (!hasArea(rect))
        return false;
      const reach = this.reachOf(element, basis, grow(rect, DECORATION_REACH), grow(docRect(element), DECORATION_REACH), moves);
      return !meets(reach);
    }
    /** Whether `element` paints only inside its box and that box cannot reach any island. */
    settledAway(element, moves, meets) {
      var _a;
      if (element === document.body || element === document.documentElement)
        return false;
      const own = this.readOwnPaint(element);
      if (own.positioned || own.escapes || ((_a = fixedOrStickyAncestor(element)) === null || _a === void 0 ? void 0 : _a.position) === "sticky")
        return false;
      if (element.firstChild && overflowsVisibly(element, own.overflowX, own.overflowY))
        return false;
      const basis = coordinateBasis(element);
      const rect = basisRect(element, basis);
      if (!hasArea(rect))
        return true;
      return !meets(this.reachOf(element, basis, rect, docRect(element), moves));
    }
    /** `element` reaching from `rect` in its basis and painting `visualRect`, as far as it moves. */
    reachOf(element, basis, rect, visualRect, moves) {
      return {
        el: element,
        rect,
        visualRect,
        paintRect: visualRect,
        paintEscapesRect: false,
        movers: moves(element),
        travel: this.host.motion.travel(element),
        coordinateSpace: basis.coordinateSpace,
        scrollPath: basis.scrollPath
      };
    }
    /** Whether `element`'s own style paints nothing a cutout could cover: no background, border, text or media. */
    paintsNothing(element) {
      if (element === document.body || element === document.documentElement)
        return false;
      if (this.host.paint.backgroundSource(element) !== void 0)
        return false;
      let unpainted = this.unpainted.get(element);
      if (unpainted === void 0) {
        const style = computedStyle(element);
        unpainted = !colorAlpha(style.backgroundColor) && !hasBackgroundImage(style) && !hasSparsePaint(element, style);
        this.unpainted.set(element, unpainted);
      }
      return unpainted;
    }
    readLayout(element) {
      let layout = this.layout.get(element);
      if (!layout) {
        const { position, display } = computedStyle(element);
        layout = {
          flows: position === "static" || position === "relative",
          boxed: display !== "inline" && display !== "contents" && display !== "none"
        };
        this.layout.set(element, layout);
      }
      return layout;
    }
    readOwnPaint(element) {
      let own = this.ownPaint.get(element);
      if (!own) {
        const style = computedStyle(element);
        own = {
          positioned: style.position === "fixed" || style.position === "sticky",
          escapes: styleEscapesBorderBox(element, style),
          overflowX: style.overflowX === "visible" && style.display !== "inline",
          overflowY: style.overflowY === "visible" && style.display !== "inline"
        };
        this.ownPaint.set(element, own);
      }
      return own;
    }
    /** How `box`, the sticky box a layer sits in, moves the layer with coordinates in `basis`. */
    stickyMotion(box, basis) {
      const boxBasis = coordinateBasis(box);
      if (!sameCoordinatePath(boxBasis, basis))
        return null;
      if (!sticksOnScreenAxes(box))
        return null;
      const motion = this.stickyBox(box);
      return motion && motion.scroller === innermostScroller(basis.scrollPath) ? motion : null;
    }
    /** How sticky `box` moves what it holds, measured once per plan in its own basis. */
    stickyBox(box) {
      let motion = this.stickyBoxes.get(box);
      if (motion === void 0) {
        motion = this.measureStickyBox(box, coordinateBasis(box));
        this.stickyBoxes.set(box, motion);
      }
      return motion;
    }
    measureStickyBox(box, basis) {
      var _a;
      const scroller = (_a = independentScrollContainers(box)[0]) !== null && _a !== void 0 ? _a : null;
      const parent = composedParentElement(box);
      if (!parent || scroller === null && basis.coordinateSpace !== "document")
        return null;
      const style = computedStyle(box);
      const padding = scroller ? computedStyle(scroller) : null;
      const inset = (value, side) => {
        var _a2;
        return value === "auto" ? void 0 : /^-?[\d.]+px$/.test(value) ? Number.parseFloat(value) + (Number.parseFloat((_a2 = padding === null || padding === void 0 ? void 0 : padding.getPropertyValue(`padding-${side}`)) !== null && _a2 !== void 0 ? _a2 : "") || 0) : null;
      };
      const insets = {
        top: inset(style.top, "top"),
        right: inset(style.right, "right"),
        bottom: inset(style.bottom, "bottom"),
        left: inset(style.left, "left")
      };
      if (Object.values(insets).some((value) => value === null))
        return null;
      const laidOut = (drawn) => {
        var _a2;
        return (_a2 = untransformedBox(box, drawn)) !== null && _a2 !== void 0 ? _a2 : drawn;
      };
      const current = laidOut(basisRect(box, basis));
      const natural = laidOut(this.inFlow(box, () => basisRect(box, basis)));
      const parentBox = readBounds(parent);
      const parentStyle = computedStyle(parent);
      const edge = (name) => Number.parseFloat(parentStyle.getPropertyValue(name)) || 0;
      const boundsDoc = parent === scroller ? {
        x: parentBox.left + window.scrollX + parent.clientLeft - parent.scrollLeft,
        y: parentBox.top + window.scrollY + parent.clientTop - parent.scrollTop,
        w: parent.scrollWidth,
        h: parent.scrollHeight
      } : {
        x: parentBox.left + window.scrollX + edge("border-left-width") + edge("padding-left"),
        y: parentBox.top + window.scrollY + edge("border-top-width") + edge("padding-top"),
        w: parentBox.width - edge("border-left-width") - edge("border-right-width") - edge("padding-left") - edge("padding-right"),
        h: parentBox.height - edge("border-top-width") - edge("border-bottom-width") - edge("padding-top") - edge("padding-bottom")
      };
      const margin = (side) => Number.parseFloat(style.getPropertyValue(`margin-${side}`)) || 0;
      const [top, right, bottom, left] = ["top", "right", "bottom", "left"].map(margin);
      const travel = {
        x: boundsDoc.x + left,
        y: boundsDoc.y + top,
        w: boundsDoc.w - left - right,
        h: boundsDoc.h - top - bottom
      };
      const toBasis = (rect) => rectInScrollPathCoordinates(basis.coordinateSpace === "viewport" ? Object.assign(Object.assign({}, rect), { x: rect.x - window.scrollX, y: rect.y - window.scrollY }) : rect, basis.scrollPath);
      const safe = (rect) => ({
        x: round2(rect.x),
        y: round2(rect.y),
        w: round2(Math.max(rect.w, 0)),
        h: round2(Math.max(rect.h, 0))
      });
      const outer = this.host.capabilities.nestedSticky ? fixedOrStickyAncestor(parent) : null;
      const within = (outer === null || outer === void 0 ? void 0 : outer.position) === "sticky" ? this.stickyBox(outer.element) : null;
      const nested2 = (within === null || within === void 0 ? void 0 : within.scroller) === scroller ? within : null;
      const back = nested2 ? stuckBy(nested2) : { x: 0, y: 0 };
      const unstuck = (rect) => Object.assign(Object.assign({}, rect), { x: round2(rect.x - back.x), y: round2(rect.y - back.y) });
      return Object.assign({ scroller, natural: unstuck(natural), bounds: unstuck(safe(toBasis(travel))), shift: { x: round2(current.x - natural.x), y: round2(current.y - natural.y) }, insets: Object.fromEntries(Object.entries(insets).filter(([, value]) => value !== void 0)), reach: boundsDoc }, nested2 ? { within: nested2 } : {});
    }
    inFlow(box, read) {
      const hadStyle = box.hasAttribute("style");
      const written = /* @__PURE__ */ new Set([box.getAttribute("style")]);
      const value = box.style.getPropertyValue("position");
      const priority = box.style.getPropertyPriority("position");
      const scrollers = independentScrollContainers(box);
      if (document.scrollingElement)
        scrollers.push(document.scrollingElement);
      const offsets = scrollers.map((element) => [element.scrollLeft, element.scrollTop]);
      box.style.setProperty("position", "static", "important");
      written.add(box.getAttribute("style"));
      try {
        return withoutSceneReadScope(() => withCompositionReadScope(() => withoutBoundsReadScope(read)));
      } finally {
        if (value)
          box.style.setProperty("position", value, priority);
        else
          box.style.removeProperty("position");
        written.add(box.getAttribute("style"));
        if (!hadStyle && box.getAttribute("style") === "")
          box.removeAttribute("style");
        scrollers.forEach((element, index) => {
          const [left, top] = offsets[index];
          if (element.scrollLeft !== left)
            element.scrollLeft = left;
          if (element.scrollTop !== top)
            element.scrollTop = top;
        });
        this.settleWrite(box, written);
      }
    }
  };
  var DECORATION_REACH = 64;
  function contentStaysIn(element) {
    if (typeof document.createRange !== "function")
      return false;
    const range = document.createRange();
    range.selectNodeContents(element);
    const content = range.getBoundingClientRect();
    range.detach();
    if (content.width === 0 && content.height === 0)
      return true;
    const box = element.getBoundingClientRect();
    return content.left >= box.left - 1 && content.top >= box.top - 1 && content.right <= box.right + 1 && content.bottom <= box.bottom + 1;
  }
  function grow(rect, by) {
    return { x: rect.x - by, y: rect.y - by, w: rect.w + by * 2, h: rect.h + by * 2 };
  }
  function islandRegions(natives, layers, writer, planes, motion) {
    const regions = new RegionPlan(natives, layers, writer, planes, motion);
    const result = { cutouts: {}, exclusions: {}, tints: {}, blurs: {} };
    for (const native of natives) {
      if (!native.active || !native.rect)
        continue;
      const id = native.handle.islandId;
      result.cutouts[id] = [];
      result.exclusions[id] = [];
      if (!hasPlanGeometry(native))
        continue;
      writer.scrollers = native.motionDependencies;
      const island = regions.island(native);
      if (native.plane === "overlay") {
        result.cutouts[id] = island.overlayCutouts();
        const tints = island.tints();
        if (tints.length > 0)
          result.tints[id] = tints;
      } else {
        const blurs = island.blurs();
        if (blurs.length > 0)
          result.blurs[id] = blurs;
      }
      result.exclusions[id] = island.exclusions();
      if (native.handle.requiresUnobscuredSurface) {
        result.cutouts[id] = pruneSubsumedRegions([...result.cutouts[id], ...result.exclusions[id]]);
      }
    }
    writer.scrollers = null;
    return result;
  }
  function pruneSubsumedRegions(regions) {
    if (regions.length <= 1)
      return regions.slice();
    return regions.filter((candidate, index) => !regions.some((other, otherIndex) => otherIndex !== index && regionSubsumes(other, candidate) && (!regionSubsumes(candidate, other) || otherIndex < index)));
  }
  function regionSubsumes(outer, inner) {
    const a = outer.rect;
    const b = inner.rect;
    if (a.x > b.x || a.y > b.y || a.x + a.w < b.x + b.w || a.y + a.h < b.y + b.h)
      return false;
    if (outer.coordinateSpace !== inner.coordinateSpace)
      return false;
    if (!sameIds(outer.scrollPath, inner.scrollPath))
      return false;
    if (!sameIds(outer.motionPath, inner.motionPath))
      return false;
    if (!sameMotionOrigins(outer, inner))
      return false;
    if (!sameSticky(outer.sticky, inner.sticky))
      return false;
    return roundedRectEncloses(a, b);
  }
  function sameIds(left, right) {
    const a = left !== null && left !== void 0 ? left : [];
    const b = right !== null && right !== void 0 ? right : [];
    return a.length === b.length && a.every((id, index) => id === b[index]);
  }
  function sameMotionOrigins(outer, inner) {
    const a = outer.motionOrigins;
    const b = inner.motionOrigins;
    if (!a && !b)
      return true;
    if (!a || !b || a.length !== b.length)
      return false;
    return a.every(([ax, ay], index) => {
      const [bx, by] = b[index];
      if (ax === 0 && ay === 0 && bx === 0 && by === 0)
        return true;
      return Math.abs(outer.rect.x + ax - (inner.rect.x + bx)) <= 0.02 && Math.abs(outer.rect.y + ay - (inner.rect.y + by)) <= 0.02;
    });
  }
  function sameRect(left, right) {
    var _a, _b;
    if (left.x !== right.x || left.y !== right.y || left.w !== right.w || left.h !== right.h)
      return false;
    const a = (_a = left.r) !== null && _a !== void 0 ? _a : SQUARE;
    const b = (_b = right.r) !== null && _b !== void 0 ? _b : SQUARE;
    return a[0] === b[0] && a[1] === b[1] && a[2] === b[2] && a[3] === b[3];
  }
  function sameSticky(left, right) {
    if (!left || !right)
      return left === right;
    return left.scroller === right.scroller && left.top === right.top && left.right === right.right && left.bottom === right.bottom && left.left === right.left && sameRect(left.natural, right.natural) && sameRect(left.bounds, right.bounds) && sameSticky(left.within, right.within);
  }
  function roundedRectEncloses(outer, inner) {
    var _a, _b;
    const radiiOuter = fitRadii((_a = outer.r) !== null && _a !== void 0 ? _a : SQUARE, outer.w, outer.h);
    if (radiiOuter.every((radius) => radius <= 0))
      return true;
    const radiiInner = fitRadii((_b = inner.r) !== null && _b !== void 0 ? _b : SQUARE, inner.w, inner.h);
    const corners = [
      [true, true, 0],
      [false, true, 1],
      [false, false, 2],
      [true, false, 3]
    ];
    for (const [left, top, index] of corners) {
      const rOuter = radiiOuter[index];
      if (rOuter <= 0)
        continue;
      const bx = left ? inner.x : inner.x + inner.w;
      const by = top ? inner.y : inner.y + inner.h;
      const cOuterX = left ? outer.x + rOuter : outer.x + outer.w - rOuter;
      const cOuterY = top ? outer.y + rOuter : outer.y + outer.h - rOuter;
      if ((left ? bx >= cOuterX : bx <= cOuterX) || (top ? by >= cOuterY : by <= cOuterY))
        continue;
      const rInner = radiiInner[index];
      const cInnerX = left ? bx + rInner : bx - rInner;
      const cInnerY = top ? by + rInner : by - rInner;
      const inCornerX = (x) => left ? x < cOuterX : x > cOuterX;
      const inCornerY = (y) => top ? y < cOuterY : y > cOuterY;
      if (inCornerX(cInnerX) && Math.hypot(cInnerX - cOuterX, by - cOuterY) > rOuter + 1e-9)
        return false;
      if (inCornerY(cInnerY) && Math.hypot(bx - cOuterX, cInnerY - cOuterY) > rOuter + 1e-9)
        return false;
      const u2 = left ? cOuterX - cInnerX : cInnerX - cOuterX;
      const v = top ? cOuterY - cInnerY : cInnerY - cOuterY;
      if (u2 > 0 && v > 0 && Math.hypot(u2, v) + rInner > rOuter + 1e-9)
        return false;
    }
    return true;
  }
  var RegionPlan = class {
    constructor(natives, layers, writer, planes, motion) {
      this.natives = natives;
      this.layers = layers;
      this.writer = writer;
      this.planes = planes;
      this.motion = motion;
      this.tintColors = /* @__PURE__ */ new Map();
      this.fading = motion.fading();
    }
    island(native) {
      return new IslandRegionPlan(this, native);
    }
    /** Each layer stretched over where its motion takes it within the next frame. */
    leading() {
      var _a;
      return (_a = this.leadingLayers) !== null && _a !== void 0 ? _a : this.leadingLayers = this.layers.map((layer) => {
        const { lead } = layer;
        if (!lead)
          return layer;
        const reach = (rect) => union(rect, Object.assign(Object.assign({}, rect), { x: rect.x + lead.x, y: rect.y + lead.y }));
        return Object.assign(Object.assign({}, layer), { rect: reach(layer.rect), visualRect: reach(layer.visualRect), paintRect: reach(layer.paintRect) });
      });
    }
    tinting() {
      var _a;
      return (_a = this.tintLayers) !== null && _a !== void 0 ? _a : this.tintLayers = this.layers.filter((layer) => (layer.translucentFill || !!this.planes.gradientTint(layer)) && (isElementVisible(layer.el) || this.motion.fadesIn(layer.el)));
    }
    touchable() {
      var _a;
      return (_a = this.touchableLayers) !== null && _a !== void 0 ? _a : this.touchableLayers = this.layers.filter(touchable);
    }
    tintColor(layer) {
      var _a, _b, _c;
      if (this.tintColors.has(layer))
        return (_a = this.tintColors.get(layer)) !== null && _a !== void 0 ? _a : null;
      const color = (_c = (_b = this.planes.gradientTint(layer)) === null || _b === void 0 ? void 0 : _b.color) !== null && _c !== void 0 ? _c : srgba(computedStyle(layer.el).backgroundColor);
      const alpha = color ? round3(color[3] * inheritedOpacity(layer.el, this.fading)) : 0;
      const tint = color && alpha > 0 ? [...color.slice(0, 3).map(Math.round), alpha] : null;
      this.tintColors.set(layer, tint);
      return tint;
    }
    /** `side` as far as it can move against `partner`, while any motion is planned. */
    moving(side, partner) {
      return this.motion.entries.size > 0 ? reachFrom(side, partner) : side;
    }
  };
  var IslandRegionPlan = class {
    constructor(plan, native) {
      this.plan = plan;
      this.native = native;
      this.reach = /* @__PURE__ */ new Map();
    }
    /** Whether `layer` paints above the island anywhere either can move to. */
    reachesAbove(layer) {
      const known = this.reach.get(layer);
      if (known !== void 0)
        return known;
      const { native, plan } = this;
      const reaches = canMoveIntoIntersection(plan.moving(layer, native), plan.moving(native, layer)) && above(layer, native);
      this.reach.set(layer, reaches);
      return reaches;
    }
    /** For an island that must not be obscured: the parts of `layer` that would cover it. */
    protectedRegions(layer) {
      const { native, plan } = this;
      if (movesAgainst(layer, native) && !layer.translucentFill && above(layer, native) && isElementVisible(layer.el) && canMoveIntoIntersection(reachFrom(layer, native), native)) {
        return [plan.writer.nativeRegion(native)];
      }
      if (layer.translucentFill)
        return [];
      const source = plan.planes.protectedWebRegion(native, layer);
      if (source)
        return [plan.writer.region(source)];
      return source === null && !plan.planes.protectedCoveredByAncestor(native, layer, plan.layers) ? [plan.writer.region(layer)] : [];
    }
    overlayCutouts() {
      const { native, plan } = this;
      if (clipsProtectedSurface(native)) {
        return pruneSubsumedRegions(plan.layers.flatMap((layer) => this.protectedRegions(layer)));
      }
      return pruneSubsumedRegions(plan.leading().filter((layer) => !layer.translucentFill && isElementVisible(layer.el) && this.reachesAbove(layer) && (layer.overlayCutoutIssue === null ? layer.cutoutIssue === null || !!layer.sticky : !plan.planes.opaqueWebCover(layer, native, plan.layers))).map((layer) => {
        var _a;
        if (!plan.planes.gradientTint(layer, native))
          return plan.writer.region(layer);
        const height = opaqueGradientDepth(layer.el, layer.rect.h);
        if (height === null)
          return plan.writer.region(layer);
        const r = (_a = layer.rect.r) !== null && _a !== void 0 ? _a : SQUARE;
        return plan.writer.region(Object.assign(Object.assign({}, layer), { rect: Object.assign(Object.assign({}, layer.rect), { h: height, r: height < layer.rect.h ? [r[0], r[1], 0, 0] : r }) }));
      }));
    }
    tints() {
      var _a;
      const { native, plan } = this;
      if (native.handle.requiresUnobscuredSurface)
        return [];
      const backdrops = ((_a = native.backdrops) !== null && _a !== void 0 ? _a : []).map((color) => Object.assign(Object.assign({}, plan.writer.region({
        rect: { x: 0, y: 0, w: window.innerWidth, h: window.innerHeight },
        coordinateSpace: "viewport",
        scrollPath: [],
        sticky: null
      })), { color: [...color] }));
      return backdrops.concat(plan.tinting().flatMap((layer) => {
        if (!this.reachesAbove(layer))
          return [];
        const color = plan.tintColor(layer);
        if (!color)
          return [];
        const gradient = plan.planes.gradientTint(layer, native);
        if (!layer.translucentFill && !gradient)
          return [];
        return [
          Object.assign(Object.assign(Object.assign({}, plan.writer.region(layer)), { color: color.slice() }), gradient ? { alphaStops: gradient.alphaStops } : {})
        ];
      }));
    }
    blurs() {
      const { native, plan } = this;
      return plan.layers.flatMap((layer) => {
        const radius = isElementVisible(layer.el) && this.reachesAbove(layer) && plan.planes.backdropBlur(layer, native);
        return radius ? [Object.assign(Object.assign({}, plan.writer.region(layer)), { radius })] : [];
      });
    }
    exclusions() {
      const { native, plan } = this;
      const layers = plan.touchable();
      let exclusions;
      if (clipsProtectedSurface(native)) {
        exclusions = layers.flatMap((layer) => this.protectedRegions(layer));
      } else {
        const reaching = layers.filter((layer) => this.reachesAbove(layer));
        exclusions = reaching.filter((layer) => layer.overlayCutoutIssue !== UNFOLLOWED_STICKY || !plan.planes.opaqueWebCover(layer, native, reaching)).map((layer) => plan.writer.region(layer));
      }
      for (const other of plan.natives) {
        if (other !== native && hasPlanGeometry(other) && canMoveIntoIntersection(plan.moving(other, native), plan.moving(native, other)) && above(other, native)) {
          exclusions.push(plan.writer.nativeRegion(other));
        }
      }
      return pruneSubsumedRegions(exclusions);
    }
  };
  function cornerOf(rect, coordinateSpace, scrollPath2) {
    return () => {
      const offset = scrollPathOffset(scrollPath2);
      const page = coordinateSpace === "document" ? { x: window.scrollX, y: window.scrollY } : { x: 0, y: 0 };
      return { x: rect.x - offset.x - page.x, y: rect.y - offset.y - page.y };
    };
  }
  var RegionWriter = class {
    constructor(scrollOffsets, motion) {
      this.scrollOffsets = scrollOffsets;
      this.motion = motion;
      this.sentMotions = /* @__PURE__ */ new Set();
      this.scrollers = null;
      this.regions = /* @__PURE__ */ new WeakMap();
      this.paths = /* @__PURE__ */ new Map();
      this.origins = /* @__PURE__ */ new Map();
    }
    region(source) {
      var _a;
      const { coordinateSpace, scrollPath: scrollPath2, rect, sticky, el } = source;
      for (const element of scrollPath2)
        (_a = this.scrollers) === null || _a === void 0 ? void 0 : _a.add(element);
      const motion = this.motionPath(el, cornerOf(rect, coordinateSpace, scrollPath2));
      let payload = this.regions.get(source);
      if (!payload) {
        payload = Object.assign({ rect: sticky ? this.unstuck(rect, sticky) : rect, coordinateSpace, scrollPath: scrollPath2.map((element) => this.scrollOffsets.idFor(element)) }, sticky && { sticky: this.sticky(sticky) });
        this.regions.set(source, payload);
      }
      return Object.assign(Object.assign(Object.assign(Object.assign({}, payload), { scrollPath: payload.scrollPath.slice() }), payload.sticky && { sticky: Object.assign({}, payload.sticky) }), motion);
    }
    /** `rect`, read where `sticky` holds it now, where it sits unstuck. */
    unstuck(rect, sticky) {
      const shift = stuckBy(sticky);
      return Object.assign(Object.assign({}, rect), { x: round2(rect.x - shift.x), y: round2(rect.y - shift.y) });
    }
    /** How native moves what `sticky` holds. */
    sticky(sticky) {
      return Object.assign(Object.assign(Object.assign(Object.assign({}, sticky.scroller && { scroller: this.scrollOffsets.idFor(sticky.scroller) }), { natural: sticky.natural, bounds: sticky.bounds }), sticky.insets), sticky.within && { within: this.sticky(sticky.within) });
    }
    nativeRegion(native) {
      var _a;
      for (const element of native.scrollPath)
        (_a = this.scrollers) === null || _a === void 0 ? void 0 : _a.add(element);
      return Object.assign(Object.assign({}, this.motionPath(native.el, cornerOf(native.rect, native.coordinateSpace, native.scrollPath))), { rect: native.rect, coordinateSpace: native.coordinateSpace, scrollPath: native.scrollPath.map((element) => this.scrollOffsets.idFor(element)) });
    }
    /** The motions `element` travels with, and where each that scales does so from `corner`. */
    motionPath(element, corner) {
      if (!element)
        return {};
      let path = this.paths.get(element);
      if (!path) {
        const targets = this.motion.targets(element);
        path = { targets, ids: targets.map((target) => this.motion.idFor(target)) };
        this.paths.set(element, path);
      }
      for (const target of path.targets)
        this.sentMotions.add(target);
      if (path.ids.length === 0)
        return {};
      const scaling = path.targets.map((target) => {
        var _a, _b;
        if (!((_a = this.motion.entries.get(target)) === null || _a === void 0 ? void 0 : _a.some((entry) => entry.payload.channel === "scale")))
          return null;
        if (!this.origins.has(target))
          this.origins.set(target, this.motion.sampledOrigin(target));
        return (_b = this.origins.get(target)) !== null && _b !== void 0 ? _b : null;
      });
      if (!corner || scaling.every((origin) => origin === null))
        return { motionPath: path.ids.slice() };
      const at = corner();
      return {
        motionPath: path.ids.slice(),
        motionOrigins: scaling.map((origin) => origin ? [round2(origin.x - at.x), round2(origin.y - at.y)] : [0, 0])
      };
    }
  };
  function writeLayout(natives, layers, effects, canvasColor, context) {
    const { scrollOffsets } = context;
    const order = natives.filter((native) => native.active).sort((a, b) => above(a, b) ? 1 : above(b, a) ? -1 : 0).map((native) => native.handle.islandId);
    const writer = new RegionWriter(scrollOffsets, context.motion);
    const regions = islandRegions(natives, layers, writer, context.planes, context.motion);
    const written = natives.filter((native) => context.holds(native.handle)).map((native) => {
      const portal = native.handle.portal;
      const transitionTag = elementTransitionTag(native.el);
      return Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({ id: native.handle.islandId, type: native.handle.type, plane: native.plane, coordinateSpace: native.coordinateSpace, scrollPath: native.scrollPath.map((element) => scrollOffsets.idFor(element)), motionDependencies: Array.from(native.motionDependencies, (element) => scrollOffsets.idFor(element)), rect: native.rect && native.sticky ? writer.unstuck(native.rect, native.sticky) : native.rect, interactive: native.interactive, active: native.active }, native.opacity < 1 ? { opacity: round2(native.opacity) } : {}), native.transform ? { transform: native.transform } : {}), native.sticky ? { sticky: writer.sticky(native.sticky) } : {}), native.clips ? { clips: native.clips.map((clip) => writer.region(clip)) } : {}), portal ? { portal } : {}), transitionTag ? { transitionTag } : {}), native.replans ? {} : writer.motionPath(native.el, native.rect ? cornerOf(native.rect, native.coordinateSpace, native.scrollPath) : void 0));
    });
    const { containers, shifts } = scrollContainerPayloads(natives, writer, context);
    const unstick = (held) => unstuckIn(held, shifts);
    const unstickEach = (byIsland) => Object.fromEntries(Object.entries(byIsland).map(([id, list]) => [id, list.map(unstick)]));
    const scrollContainers = containers.map(unstick);
    const components = written.map((component) => {
      const unstuck = unstick(component);
      return unstuck.clips ? Object.assign(Object.assign({}, unstuck), { clips: unstuck.clips.map(unstick) }) : unstuck;
    });
    const cutouts = unstickEach(regions.cutouts);
    const exclusions = unstickEach(regions.exclusions);
    const tints = unstickEach(regions.tints);
    const blurs = unstickEach(regions.blurs);
    const sent = new Set(scrollContainers.map((container) => container.id));
    const panes = {};
    const ordered = order.map((id) => {
      var _a;
      return (_a = natives.find((native) => native.handle.islandId === id)) === null || _a === void 0 ? void 0 : _a.el;
    });
    for (const [pane, color] of context.paneColors) {
      const id = scrollOffsets.idFor(pane);
      if (!sent.has(id))
        continue;
      const under = ordered.findIndex((el) => el !== void 0 && (isComposedAncestor(pane, el) || comparePaintOrder(el, pane) > 0));
      panes[id] = under < 0 ? { color } : { color, under: order[under] };
    }
    for (const component of components) {
      component.motionDependencies = component.motionDependencies.filter((id) => sent.has(id));
      if (!component.active && !component.scrollPath.every((id) => sent.has(id)))
        component.scrollPath = [];
    }
    const motions = context.motionPayloads(writer.sentMotions, effects);
    const documentScrollRange = scrollOffsets.documentScrollRange();
    return Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({
      components,
      scrollContainers,
      order,
      cutouts,
      exclusions
    }, canvasColor ? { canvasColor } : {}), Object.keys(panes).length > 0 ? { panes } : {}), motions.length > 0 ? { motions } : {}), Object.keys(tints).length > 0 ? { tints } : {}), Object.keys(blurs).length > 0 ? { blurs } : {}), documentScrollRange ? { documentScrollRange } : {});
  }
  function scrollContainerPayloads(natives, writer, context) {
    var _a, _b;
    const { scrollOffsets } = context;
    const timed = context.motion.timelineScrollers(writer.sentMotions);
    const dependencies = (include) => Array.from(/* @__PURE__ */ new Set([...natives.filter(include).flatMap((native) => Array.from(native.motionDependencies)), ...timed]));
    scrollOffsets.sync(dependencies((native) => native.active).filter((element) => hasArea(scrollContainerRect(element))));
    const referencedSet = new Set(dependencies((native) => context.holds(native.handle)));
    for (const element of Array.from(referencedSet)) {
      for (const ancestor of coordinateBasis(element).scrollPath)
        referencedSet.add(ancestor);
    }
    const referenced = Array.from(referencedSet).sort((left, right) => comparePaintOrder(right, left));
    const activeIds = /* @__PURE__ */ new Set();
    for (const element of referenced) {
      if (hasArea(scrollContainerRect(element)))
        activeIds.add(scrollOffsets.idFor(element));
    }
    const containers = [];
    const shifts = /* @__PURE__ */ new Map();
    for (const element of referenced) {
      const visualRect = scrollContainerRect(element);
      if (!hasArea(visualRect))
        continue;
      const basis = coordinateBasis(element);
      const originRect = basis.coordinateSpace === "viewport" ? documentToViewport(visualRect) : visualRect;
      const offset = physicalScrollOffset(element);
      const [a, b, c, d] = drawnLinear(element);
      const box = fixedOrStickyAncestor(element);
      const sticky = (box === null || box === void 0 ? void 0 : box.position) === "sticky" ? (_b = (_a = context.stickyMotion) === null || _a === void 0 ? void 0 : _a.call(context, box.element, basis)) !== null && _b !== void 0 ? _b : null : null;
      const rect = rectInScrollPathCoordinates(originRect, basis.scrollPath);
      if (sticky)
        shifts.set(scrollOffsets.idFor(element), stuckBy(sticky));
      containers.push(Object.assign(Object.assign(Object.assign({ id: scrollOffsets.idFor(element), rect: sticky ? writer.unstuck(rect, sticky) : rect, scrollPath: basis.scrollPath.map((ancestor) => scrollOffsets.idFor(ancestor)).filter((id) => activeIds.has(id)), coordinateSpace: basis.coordinateSpace, contentWidth: round2(element.scrollWidth), contentHeight: round2(element.scrollHeight), offsetX: offset.x, offsetY: offset.y }, isIdentity$1([a, b, c, d]) ? {} : { linear: [a, b, c, d] }), writer.motionPath(element, () => ({ x: visualRect.x - window.scrollX, y: visualRect.y - window.scrollY }))), sticky ? { sticky: writer.sticky(sticky) } : {}));
    }
    return { containers, shifts };
  }
  function unstuckIn(held, shifts) {
    var _a, _b;
    if (shifts.size === 0)
      return held;
    let x = 0;
    let y = 0;
    for (const id of held.scrollPath) {
      const shift = shifts.get(id);
      x += (_a = shift === null || shift === void 0 ? void 0 : shift.x) !== null && _a !== void 0 ? _a : 0;
      y += (_b = shift === null || shift === void 0 ? void 0 : shift.y) !== null && _b !== void 0 ? _b : 0;
    }
    if (x === 0 && y === 0)
      return held;
    const back = (rect) => Object.assign(Object.assign({}, rect), { x: round2(rect.x - x), y: round2(rect.y - y) });
    return Object.assign(Object.assign(Object.assign({}, held), held.rect ? { rect: back(held.rect) } : {}), held.sticky ? { sticky: Object.assign(Object.assign({}, held.sticky), { natural: back(held.sticky.natural), bounds: back(held.sticky.bounds) }) } : {});
  }
  var MotionPlan = class {
    constructor() {
      this.entries = /* @__PURE__ */ new Map();
      this.drags = /* @__PURE__ */ new Map();
      this.ids = /* @__PURE__ */ new WeakMap();
      this.nextId = 1;
    }
    /**
     * Reads what each target's running effects move, as native can run them; `scrollerOf` names the
     * scroller native follows for a scroll-driven animation, or null when it follows none there.
     */
    describe(effects, capabilities, scrollerOf) {
      var _a, _b, _c;
      const motions = /* @__PURE__ */ new Map();
      const byTarget = /* @__PURE__ */ new Map();
      for (const effect of effects) {
        const list = (_a = byTarget.get(effect.target)) !== null && _a !== void 0 ? _a : [];
        list.push(effect);
        byTarget.set(effect.target, list);
      }
      for (const [target, list] of byTarget) {
        const animations = Array.from(new Set(list.flatMap((effect) => effect.animation && !effect.pseudo ? [effect.animation] : [])));
        const all = list.flatMap((effect) => effect.animation ? [effect.animation] : []);
        const explained = list.every((effect) => effect.animation !== void 0 || all.some((animation) => effect.key === `transition:${transitionPropertyOf(animation)}` || effect.key === `animation:${animation.animationName}`));
        if (!explained || animations.length === 0)
          continue;
        const entries = describeMotion(target, animations, capabilities.motionStartsAtCommit, capabilities.motionScale, capabilities.scrollTimelines ? scrollerOf : void 0);
        if (entries) {
          if (capabilities.motionStartsAtCommit) {
            for (const entry of entries) {
              if (!entry.payload.timeline && !((_b = entry.translation) === null || _b === void 0 ? void 0 : _b.anchored) && !((_c = entry.scaling) === null || _c === void 0 ? void 0 : _c.anchored) && entry.animation.playState === "running" && typeof entry.animation.startTime === "number") {
                entry.payload.sampledTime = (entry.measuredAt - entry.animation.startTime) * entry.animation.playbackRate;
              }
            }
          }
          motions.set(target, entries);
        }
      }
      this.entries = motions;
    }
    /** Targets whose every motion native plays (moves, scales and fades), so a cut through them
     * follows them natively and the page is not planned again each frame to move it. */
    gliding() {
      return new Set([...this.entries.keys()].filter((target) => !this.fadesItself(target)));
    }
    /** The scrollers that time the motions of `targets`, other than the document. */
    timelineScrollers(targets) {
      var _a, _b, _c;
      const scrollers = /* @__PURE__ */ new Set();
      for (const target of targets) {
        for (const entry of (_a = this.entries.get(target)) !== null && _a !== void 0 ? _a : []) {
          if (((_b = entry.payload.timeline) === null || _b === void 0 ? void 0 : _b.scroller) === void 0)
            continue;
          const source = (_c = entry.animation.timeline) === null || _c === void 0 ? void 0 : _c.source;
          if (source)
            scrollers.add(source);
        }
      }
      return [...scrollers];
    }
    fading() {
      return new Set([...this.entries.keys()].filter((target) => this.fadesItself(target)));
    }
    fadesItself(target) {
      var _a, _b;
      return (_b = (_a = this.entries.get(target)) === null || _a === void 0 ? void 0 : _a.some((entry) => entry.payload.channel === "opacity")) !== null && _b !== void 0 ? _b : false;
    }
    /**
     * The [x, y] factors `element` is drawn at in the box a plan reads for it: the scales on it and
     * around it now, carried back to the motions' samples the plan's geometry is read at.
     */
    drawnAt(element) {
      const [x, y] = scaleOf(drawnLinear(element));
      if (this.targets(element).length === 0)
        return [x, y];
      const read = readBounds(element);
      const live = element.getBoundingClientRect();
      const at = (scale, sampled, now) => {
        const value = now > 0 ? scale * sampled / now : scale;
        return Math.abs(value - 1) < 1e-4 ? 1 : round4(value);
      };
      return [at(x, read.width, live.width), at(y, read.height, live.height)];
    }
    targets(element) {
      if (this.entries.size === 0 && this.drags.size === 0)
        return [];
      const targets = [];
      for (let current = element; current; current = composedParentElement(current)) {
        if (this.entries.has(current) || this.drags.has(current))
          targets.unshift(current);
      }
      return targets;
    }
    fades(element) {
      return this.targets(element).some((target) => this.fadesItself(target));
    }
    fadesIn(element) {
      if (element.children.length > 0 || !this.fades(element))
        return false;
      const parent = composedParentElement(element);
      if (parent instanceof HTMLElement && !isElementVisible(parent))
        return false;
      const style = computedStyle(element);
      return !element.hidden && style.display !== "none" && (style.visibility !== "hidden" || element.getAnimations().some((animation) => transitionPropertyOf(animation) === "visibility"));
    }
    idFor(element) {
      const existing = this.ids.get(element);
      if (existing)
        return existing;
      const id = `motion-${this.nextId++}`;
      this.ids.set(element, id);
      return id;
    }
    /** How far the motions native runs can move `element` from where it is drawn now; null when unbounded. */
    travel(element) {
      var _a;
      const targets = this.targets(element);
      if (targets.length === 0 || targets.some((target) => this.drags.has(target)))
        return null;
      const travel = { minX: 0, maxX: 0, minY: 0, maxY: 0 };
      for (const target of targets) {
        const entries = (_a = this.entries.get(target)) !== null && _a !== void 0 ? _a : [];
        const moves = entries.filter((entry) => entry.payload.channel !== "opacity");
        if (moves.length === 0)
          continue;
        const [move] = moves;
        const sample = move.translation;
        const { channel, keyframes, easing } = move.payload;
        if (moves.length > 1 || channel !== "translate" || !sample || overshoots(easing))
          return null;
        if (keyframes.some((keyframe) => overshoots(keyframe.easing)))
          return null;
        const current = transformOf(computedStyle(target).getPropertyValue(sample.property), sample.property, sample.width, sample.height);
        if (!current)
          return null;
        const drawn = keyframes.map(({ value }) => applyLinear(sample.parent, value[0] - current.x, value[1] - current.y));
        const xs = drawn.map(([x]) => x);
        const ys = drawn.map(([, y]) => y);
        travel.minX += Math.min(0, ...xs);
        travel.maxX += Math.max(0, ...xs);
        travel.minY += Math.min(0, ...ys);
        travel.maxY += Math.max(0, ...ys);
      }
      return travel;
    }
    bounds(element, bounds) {
      const targets = this.targets(element);
      if (targets.length === 0)
        return bounds;
      const { x, y, w, h } = this.rebase(targets, bounds.left, bounds.top, bounds.width, bounds.height);
      return x === bounds.left && y === bounds.top && w === bounds.width && h === bounds.height ? bounds : DOMRect.fromRect({ x, y, width: w, height: h });
    }
    /**
     * A box drawn now under `targets` (outermost first), as drawn at the motions' samples. Inner
     * motions are undone first, each about where its origin is drawn now under the ones around it.
     */
    rebase(targets, x, y, w, h) {
      var _a;
      for (let index = targets.length - 1; index >= 0; index--) {
        const target = targets[index];
        const entries = this.entries.get(target);
        const scale = this.sampleScale(target, entries);
        if (scale) {
          x = scale.originX + scale.kx * (x - scale.originX);
          y = scale.originY + scale.ky * (y - scale.originY);
          w *= scale.kx;
          h *= scale.ky;
        }
        const sample = (_a = entries === null || entries === void 0 ? void 0 : entries.find((entry) => entry.translation)) === null || _a === void 0 ? void 0 : _a.translation;
        if (!sample)
          continue;
        const current = transformOf(getComputedStyle(target).getPropertyValue(sample.property), sample.property, sample.width, sample.height);
        if (!current)
          continue;
        const [dx, dy] = applyLinear(sample.parent, sample.x - current.x, sample.y - current.y);
        x += dx;
        y += dy;
      }
      return { x, y, w, h };
    }
    /** How a target's sampled scale differs from the one it draws now, about its origin as drawn now. */
    sampleScale(target, entries) {
      var _a;
      const scaling = (_a = entries === null || entries === void 0 ? void 0 : entries.find((entry) => entry.scaling)) === null || _a === void 0 ? void 0 : _a.scaling;
      if (!scaling || scaling.x === void 0 || scaling.y === void 0)
        return null;
      const current = currentScale(target, scaling.property);
      if (!current || !(current[0] > 0 && current[1] > 0))
        return null;
      const kx = scaling.x / current[0];
      const ky = scaling.y / current[1];
      if (kx === 1 && ky === 1)
        return null;
      const origin = drawnOrigin(target, scaling);
      return origin && { kx, ky, originX: origin.x, originY: origin.y };
    }
    /** Where a scaling target's origin is drawn at its sample, in viewport px. */
    sampledOrigin(target) {
      var _a;
      const entries = this.entries.get(target);
      const scaling = (_a = entries === null || entries === void 0 ? void 0 : entries.find((entry) => entry.scaling)) === null || _a === void 0 ? void 0 : _a.scaling;
      const drawn = scaling && drawnOrigin(target, scaling);
      if (!drawn)
        return null;
      const targets = this.targets(target);
      const own = this.rebase([target], drawn.x, drawn.y, 0, 0);
      const placed = this.rebase(targets.slice(0, -1), own.x, own.y, 0, 0);
      return { x: placed.x, y: placed.y };
    }
  };
  function overshoots(easing) {
    var _a, _b;
    if (easing === null || easing === void 0 ? void 0 : easing.bezier)
      return easing.bezier[1] < 0 || easing.bezier[1] > 1 || easing.bezier[3] < 0 || easing.bezier[3] > 1;
    return (_b = (_a = easing === null || easing === void 0 ? void 0 : easing.points) === null || _a === void 0 ? void 0 : _a.some((point) => point < 0 || point > 1)) !== null && _b !== void 0 ? _b : false;
  }
  var ScenePlanes = class {
    constructor(host) {
      this.host = host;
    }
    /**
     * Refuses the underlay of one island of each overlapping pair no plane order separates: it is
     * planned again above the WebView, where native stacks the two as the page does.
     */
    refuseInseparableOverlaps(states) {
      states.forEach((left, leftIndex) => {
        for (let rightIndex = leftIndex + 1; rightIndex < states.length && hasResolvedGeometry(left); rightIndex++) {
          const right = states[rightIndex];
          if (!hasResolvedGeometry(right))
            continue;
          const reason = unsupportedOverlapReason(left, right);
          if (reason === null)
            continue;
          const under = [left, right].filter((native) => native.plane === "underlay");
          suspendNative(under.length === 2 ? smallerNative(left, right) : under[0], reason);
        }
      });
    }
    resolveHostPlanes(natives, layers) {
      raiseUntilStable(natives, (native) => this.mustCrossWebView(native, natives, layers));
      raiseUntilStable(natives, (native) => !this.drawnUnderSomething(native, natives, layers));
    }
    /** Whether an underlay island must cross the WebView to be drawn right. */
    mustCrossWebView(native, natives, layers) {
      return this.underlayConflict(native, layers) !== null || layers.some((layer) => (layer.coordinateSpace === "viewport" || (animatesAgainst(layer, native) || this.holedAgainst(native, layer)) && isElementVisible(layer.el)) && canMeet(native, layer) && above(native, layer)) || natives.some((other) => other !== native && other.plane === "overlay" && hasPlanGeometry(other) && canMoveIntoIntersection(native, other) && above(native, other));
    }
    /** Whether web paint, or another underlay island, is drawn over an underlay island. */
    drawnUnderSomething(native, natives, layers) {
      return layers.some((layer) => this.webCutsAbove(layer, native, layers) && isElementVisible(layer.el)) || natives.some((other) => other !== native && other.plane === "underlay" && hasPlanGeometry(other) && canMoveIntoIntersection(other, native) && above(other, native));
    }
    /** Whether `layer` paints over `native` where a cutout cannot show it, so it must stay above. */
    webCutsAbove(layer, native, layers) {
      return (layer.overlayCutoutIssue !== null || animatesAgainstCut(layer, native)) && !this.gradientTint(layer, native) && canMeet(layer, native) && above(layer, native) && !this.opaqueWebCover(layer, native, layers);
    }
    resolveWebUnderlays(natives, layers) {
      const overlayNatives = planned(natives, "overlay");
      if (overlayNatives.length === 0)
        return;
      const webAbove = this.webAboveScan(overlayNatives, layers);
      for (const native of overlayNatives) {
        if (!webAbove(native))
          continue;
        const group = overlaysUnder(native, natives);
        if (Array.from(group).every((candidate) => this.canSink(candidate, layers))) {
          for (const candidate of group)
            candidate.plane = "underlay";
        }
      }
    }
    /**
     * Asks whether web paint must stay above an overlay island. When the overlay islands share one
     * scroll path, the layers that hold still in it are sorted by top so each island asks only
     * those that can reach its rows; the rest are asked always.
     */
    webAboveScan(overlayNatives, layers) {
      const cutsAbove = (layer, native) => this.webCutsAbove(layer, native, layers);
      const basis = overlayNatives[0];
      const bounded2 = [];
      const rest = [];
      if (overlayNatives.every((native) => holdsStillIn(native, basis))) {
        for (const layer of layers)
          (!layer.sticky && holdsStillIn(layer, basis) ? bounded2 : rest).push(layer);
      }
      if (bounded2.length === 0)
        return (native) => layers.some((layer) => cutsAbove(layer, native));
      bounded2.sort((left, right) => left.paintRect.y - right.paintRect.y);
      const maxHeight = bounded2.reduce((tallest, layer) => Math.max(tallest, layer.paintRect.h), 0);
      return (native) => {
        let low = 0;
        let high = bounded2.length;
        while (low < high) {
          const middle = Math.floor((low + high) / 2);
          if (bounded2[middle].paintRect.y + maxHeight <= native.paintRect.y)
            low = middle + 1;
          else
            high = middle;
        }
        const bottom = native.paintRect.y + native.paintRect.h;
        for (let index = low; index < bounded2.length && bounded2[index].paintRect.y < bottom; index++) {
          if (cutsAbove(bounded2[index], native))
            return true;
        }
        return rest.some((layer) => cutsAbove(layer, native));
      };
    }
    /** Whether an overlay island can be drawn under the WebView with what lies about it. */
    canSink(candidate, layers) {
      return !candidate.overlayOnly && this.underlayConflict(candidate, layers) === null && layers.every((layer) => !canMeet(candidate, layer) || (above(candidate, layer) ? !animatesAgainst(layer, candidate) && !this.holedAgainst(candidate, layer) && (stationaryCoordinatePaths(candidate, layer) || scrollingHoleCarries(candidate, layer)) : auditWebPaintAboveUnderlay(layer.el, layer.scrollPath, layer.coordinateSpace === "viewport", candidate.el) === null));
    }
    detectBackgroundPaintConflicts(natives, layers) {
      for (const layer of layers) {
        if (!layer.backgroundPaint || this.host.paint.scrollerPaint.has(layer.el))
          continue;
        const style = computedStyle(layer.el);
        const backgroundClip = backgroundColorClip(style);
        for (const native of natives) {
          if (!native.active || native.plane !== "underlay" || !native.visualRect || !intersects(native.visualRect, layer.visualRect) || !above(native, layer)) {
            continue;
          }
          if (canClipLayerAsUnit(layer, native.handle.el))
            continue;
          const unsafe = backgroundClip !== "border-box" || directTextIntersects(layer.el, native.visualRect) || hasVisiblePseudoElement(layer.el, true) || /\binset\b/i.test(style.boxShadow) || style.boxShadow !== "none" && style.boxShadow !== "" && !contains(layer.visualRect, native.visualRect) || !borderContains(layer.el, native.visualRect);
          if (unsafe)
            suspendNative(native, "overlapping web paint cannot be separated from its background");
        }
      }
    }
    /**
     * Why `native` cannot be drawn under the WebView, or null. Judged by where it and each layer can
     * come to overlap, not by what shows now: native scrolls it into view without another plan.
     */
    underlayConflict(native, layers) {
      var _a;
      if (!this.host.compositionEnabled || !hasPlanGeometry(native))
        return null;
      for (const layer of layers) {
        const issue = (_a = layer.cutoutIssue) !== null && _a !== void 0 ? _a : !isSafeBridgeRect(layer.rect) ? {
          reason: "opaque web surface geometry exceeds the shared safe coordinate or size range",
          mayMoveWithoutRefresh: false
        } : null;
        if (!issue || !issue.mayMoveWithoutRefresh && !canMeet(native, layer) || !above(native, layer)) {
          continue;
        }
        const covered = layers.some((cover) => cover !== layer && cover.cutoutIssue === null && !cover.translucentFill && opaqueContainsRect(cover.visualRect, layer.visualRect) && isElementVisible(cover.el) && above(cover, native));
        if (covered)
          continue;
        if (isComposedAncestor(layer.el, native.el) && !paintsUnderIsland(layer.el, native.el, native.paintRect, this.host.paint.scrollerPaint)) {
          continue;
        }
        return issue.reason;
      }
      return null;
    }
    detectLayerCoordinateConflicts(natives, layers) {
      for (const native of planned(natives, "underlay")) {
        const reason = this.underlayConflict(native, layers);
        if (reason !== null)
          suspendNative(native, reason);
      }
    }
    /**
     * Whether what is cut out of an overlay island moves under it, so the cuts are followed every
     * frame. A cover native cannot carry exactly is cut by its box where it is now, followed the
     * same way, and noted on the island. An underlay island with moving paint under it has already
     * risen.
     */
    overlayCutsFollow(natives, layers) {
      var _a;
      let follow = false;
      for (const native of planned(natives, "overlay")) {
        if (clipsProtectedSurface(native))
          continue;
        const over = (layer) => canMeet(layer, native) && above(layer, native);
        const reaches = (layer) => !layer.translucentFill && over(layer) && !this.opaqueWebCover(layer, native, layers);
        const boxCut = layers.filter((layer) => layer.overlayCutoutIssue !== null && reaches(layer));
        if (boxCut.length > 0)
          ((_a = native.approximations) !== null && _a !== void 0 ? _a : native.approximations = []).push("box-cut");
        follow || (follow = boxCut.some((layer) => {
          var _a2;
          return ((_a2 = layer.overlayCutoutIssue) === null || _a2 === void 0 ? void 0 : _a2.mayMoveWithoutRefresh) === true;
        }) || layers.some((layer) => animatesAgainstCut(layer, native) && (layer.translucentFill ? !native.handle.requiresUnobscuredSurface && !this.host.motion.fades(layer.el) && over(layer) : reaches(layer))));
      }
      return follow;
    }
    resolveMotionDependencies(natives, layers) {
      const candidates = [...layers, ...natives.filter(hasPlanGeometry)];
      const viewports = /* @__PURE__ */ new Map();
      const viewport = (path) => {
        var _a;
        if (!viewports.has(path))
          viewports.set(path, scrollPathViewport(path));
        return (_a = viewports.get(path)) !== null && _a !== void 0 ? _a : null;
      };
      for (const native of natives) {
        native.motionDependencies = new Set(native.scrollPath);
        if (!hasPlanGeometry(native))
          continue;
        for (const other of candidates) {
          if (other !== native && !sameCoordinatePath(other, native) && pathsMayCross(native.paintRect, viewport(native.scrollPath), other.paintRect, viewport(other.scrollPath))) {
            addSymmetricPathDifference(native.motionDependencies, native.scrollPath, other.scrollPath);
          }
        }
      }
    }
    holedAgainst(native, layer) {
      var _a;
      return movesAgainst(native, layer) && layer.cutoutIssue === null && !((_a = this.host.planCanvas) === null || _a === void 0 ? void 0 : _a.elements.has(layer.el));
    }
    /**
     * How far `layer`'s backdrop filter blurs an island below the WebView, CSS px: the page's own
     * filter cannot reach the native view under it, so native blurs it. Null where native does not.
     */
    backdropBlur(layer, native) {
      var _a, _b;
      if (!this.host.capabilities.backdropBlur || native.plane !== "underlay")
        return null;
      const style = computedStyle(layer.el);
      const filter = style.getPropertyValue("backdrop-filter") || style.getPropertyValue("-webkit-backdrop-filter");
      const radius = Number.parseFloat((_b = (_a = filter.match(/\bblur\(\s*([\d.]+)px\s*\)/)) === null || _a === void 0 ? void 0 : _a[1]) !== null && _b !== void 0 ? _b : "");
      return radius > 0 ? radius : null;
    }
    gradientTint(layer, native) {
      var _a;
      if (!this.host.capabilities.tintAlphaGradient || !((_a = layer.overlayCutoutIssue) === null || _a === void 0 ? void 0 : _a.opaqueGradient) || native && (native.handle.requiresUnobscuredSurface || animatesAgainstCut(layer, native)))
        return null;
      return planMemo$1("alphaGradientTint", layer.el, () => {
        const stops = alphaGradientStops(layer.el, layer.rect.h);
        if (!stops)
          return null;
        const colors = [];
        for (const stop of stops) {
          const color = srgba(stop.color);
          if (!color)
            return null;
          colors.push(color);
        }
        const first = colors[0];
        if (!first || colors.some((color) => color[3] > 0 && first.slice(0, 3).some((value, i) => Math.abs(value - color[i]) > 1)))
          return null;
        return {
          color: [first[0], first[1], first[2], 1],
          alphaStops: stops.map((stop, index) => [stop.offset, colors[index][3]])
        };
      });
    }
    protectedWebRegion(native, layer) {
      if (!above(layer, native) || !isElementVisible(layer.el) || !canMoveIntoIntersection(layer, native))
        return;
      const horizontalScroll = [document.documentElement, document.body, ...native.scrollPath, ...layer.scrollPath].some((element) => element.scrollWidth > element.clientWidth + 1);
      if (!horizontalScroll) {
        const positioned = fixedOrStickyAncestor(layer.el);
        if (stickyFooterBelow(native, layer, positioned) || paintsLeftOf(native, layer))
          return;
        const sticky = positioned === null || positioned === void 0 ? void 0 : positioned.element;
        if (sticky && isFullWidthStickyHeader(sticky, layer)) {
          if (sticky === layer.el && !hasComplexOpaqueShape(layer.rect)) {
            return { rect: viewportRect(sticky), coordinateSpace: "viewport", scrollPath: [], el: sticky };
          }
          if (!layer.paintEscapesRect && contains(viewportRect(sticky), viewportRect(layer.el)))
            return;
        }
        if (tuckedIntoBottomCorners(native, layer))
          return Object.assign(Object.assign({}, layer), { rect: Object.assign(Object.assign({}, layer.rect), { r: SQUARE }) });
      }
      if (hasComplexOpaqueShape(layer.rect) || layer.cutoutIssue !== null || layer.overlayCutoutIssue !== null)
        return null;
      if (sameCoordinatePath(layer, native)) {
        if (!intersects(layer.rect, native.rect))
          return;
        return edgeStrip(layer.rect, native.rect) ? layer : null;
      }
      if (!horizontalScroll && layer.coordinateSpace === "viewport" && layer.scrollPath.length === 0 && native.coordinateSpace === "document" && edgeStrip(layer.rect, windowRect("viewport")))
        return layer;
      return null;
    }
    protectedCoveredByAncestor(native, layer, layers) {
      return !layer.paintEscapesRect && layers.some((cover) => cover !== layer && isComposedAncestor(cover.el, layer.el) && stationaryCoordinatePaths(cover, layer) && opaqueContainsRect(cover.visualRect, layer.visualRect) && !!this.protectedWebRegion(native, cover));
    }
    opaqueWebCover(layer, native, layers) {
      return layers.some((cover) => {
        var _a, _b;
        const opaque = this.opaqueLayerRect(cover);
        return cover !== layer && (cover.cutoutIssue === null || !!cover.sticky) && !animatesAgainst(cover, native) && above(cover, native) && isElementVisible(cover.el) && (opaque !== null && ((_a = cover.sticky) !== null && _a !== void 0 ? _a : null) === ((_b = layer.sticky) !== null && _b !== void 0 ? _b : null) && stationaryCoordinatePaths(cover, layer) && opaqueContainsRect(opaque, layer.visualRect) && (!reachFrom(layer, native).paintEscapesRect || isComposedAncestor(cover.el, layer.el) && computedStyle(cover.el).overflow === "hidden") || this.stickyCoverClipsDescendant(cover, layer));
      });
    }
    opaqueLayerRect(layer) {
      var _a;
      const height = layer.overlayCutoutIssue === null ? layer.visualRect.h : layer.overlayCutoutIssue.opaqueGradient ? opaqueGradientDepth(layer.el, layer.visualRect.h) : null;
      if (height === null)
        return null;
      const [topLeft, topRight] = (_a = layer.visualRect.r) !== null && _a !== void 0 ? _a : SQUARE;
      return height >= layer.visualRect.h ? layer.visualRect : Object.assign(Object.assign({}, layer.visualRect), { h: height, r: [topLeft, topRight, 0, 0] });
    }
    stickyCoverClipsDescendant(cover, layer) {
      var _a, _b;
      const scroller = layer.scrollPath[cover.scrollPath.length];
      const opaque = this.opaqueLayerRect(cover);
      if (opaque === null || !cover.sticky || layer.overlayCutoutIssue !== UNFOLLOWED_STICKY || layer.paintEscapesRect || movesAgainst(layer, cover) || animatesAgainst(layer, cover) || cover.coordinateSpace !== layer.coordinateSpace || !scroller || !startsWithScrollPath(layer.scrollPath, cover.scrollPath) || !isComposedAncestor(cover.el, scroller) || !isComposedAncestor(scroller, layer.el) || ((_a = fixedOrStickyAncestor(cover.el)) === null || _a === void 0 ? void 0 : _a.element) !== ((_b = fixedOrStickyAncestor(layer.el)) === null || _b === void 0 ? void 0 : _b.element) || !sameCoordinatePath(cover, coordinateBasis(scroller)) || touchable(layer) && !touchable(cover))
        return false;
      const style = computedStyle(scroller);
      if (!["hidden", "clip", "auto", "scroll"].includes(style.overflowX) || !["hidden", "clip", "auto", "scroll"].includes(style.overflowY) || hasOverflowClipMargin(style))
        return false;
      for (let node = scroller; node && node !== cover.el; node = composedParentElement(node)) {
        const inherited = computedStyle(node);
        if (establishesFixedContainingBlock(node) || Number.parseFloat(inherited.opacity) !== 1 || paintEscapesBorderBox(node) || hasOuterDecoration(inherited) || hasOverflowClipMargin(inherited))
          return false;
      }
      const aperture = scrollContainerRect(scroller);
      return aperture !== null && opaqueContainsRect(opaque, aperture);
    }
  };
  function raiseUntilStable(natives, rises) {
    const pending = new Set(planned(natives, "underlay"));
    for (const native of pending) {
      pending.delete(native);
      if (native.plane !== "underlay" || !rises(native))
        continue;
      native.plane = "overlay";
      for (const other of planned(natives, "underlay")) {
        if (other !== native && canMoveIntoIntersection(native, other))
          pending.add(other);
      }
    }
  }
  function overlaysUnder(native, natives) {
    const group = /* @__PURE__ */ new Set([native]);
    for (const upper of group) {
      for (const lower of natives) {
        if (hasPlanGeometry(lower) && lower.plane === "overlay" && canMoveIntoIntersection(upper, lower) && above(upper, lower))
          group.add(lower);
      }
    }
    return group;
  }
  function holdsStillIn(item, basis) {
    var _a, _b, _c;
    const rect = item.paintRect;
    return !item.paintEscapesRect && ((_b = (_a = item.movers) === null || _a === void 0 ? void 0 : _a.length) !== null && _b !== void 0 ? _b : 0) === 0 && ((_c = fixedOrStickyAncestor(item.el)) === null || _c === void 0 ? void 0 : _c.position) !== "sticky" && rect != null && [rect.x, rect.y, rect.w, rect.h, rect.x + rect.w, rect.y + rect.h].every(Number.isFinite) && rect.w > 0 && rect.h > 0 && sameCoordinatePath(basis, item);
  }
  function stickyFooterBelow(native, layer, positioned) {
    const owner = innermostScroller(layer.scrollPath);
    const stickyParent = positioned === null || positioned === void 0 ? void 0 : positioned.element.parentElement;
    if ((positioned === null || positioned === void 0 ? void 0 : positioned.position) !== "sticky" || positioned.element === layer.el || native.coordinateSpace !== "document" || !sameCoordinatePath(layer, native) || computedStyle(positioned.element).bottom !== "0px" || !owner || !stickyParent)
      return false;
    const ownerBox = readBounds(owner);
    return Math.abs(ownerBox.top) <= 1 && ownerBox.height >= window.innerHeight - 1 && readBounds(stickyParent).height >= owner.scrollHeight - 1 && readBounds(positioned.element).top > native.rect.y + native.rect.h;
  }
  function paintsLeftOf(native, layer) {
    var _a, _b, _c;
    if (layer.coordinateSpace !== "viewport" || layer.scrollPath.length !== 0)
      return false;
    const box = readBounds(layer.el);
    const islandLeft = readBounds(native.el).left;
    return box.left + Math.max(box.width, layer.el.scrollWidth) < islandLeft && !((_c = (_b = (_a = layer.el).getAnimations) === null || _b === void 0 ? void 0 : _b.call(_a, { subtree: true })) !== null && _c !== void 0 ? _c : []).some((animation) => animation.playState === "running") && [layer.el, ...layer.el.querySelectorAll("*")].every((element) => {
      const style = computedStyle(element);
      return readBounds(element).right < islandLeft && style.textShadow === "none" && style.filter === "none";
    });
  }
  function isFullWidthStickyHeader(sticky, layer) {
    const style = computedStyle(sticky);
    const scroller = innermostScroller(layer.scrollPath);
    if (style.position !== "sticky" || style.top !== "0px" || !/^rgb\(\d+,\d+,\d+\)$/.test(style.backgroundColor.replace(/\s/g, "")) || !scroller || !sticky.parentElement)
      return false;
    const scrollBox = readBounds(scroller);
    const box = readBounds(sticky);
    return Math.abs(scrollBox.left) <= 1 && Math.abs(scrollBox.top) <= 1 && scrollBox.width >= window.innerWidth - 1 && scrollBox.height >= window.innerHeight - 1 && readBounds(sticky.parentElement).height >= scroller.scrollHeight - 1 && Math.abs(box.top - scrollBox.top) <= 1 && box.left <= 0 && box.right >= window.innerWidth - 1;
  }
  function tuckedIntoBottomCorners(native, layer) {
    var _a, _b;
    const layerRadius = Math.max(...(_a = layer.rect.r) !== null && _a !== void 0 ? _a : SQUARE);
    const [, , nativeBottomRight, nativeBottomLeft] = (_b = native.rect.r) !== null && _b !== void 0 ? _b : SQUARE;
    const nativeRadius = Math.min(nativeBottomRight, nativeBottomLeft);
    return layerRadius > 0 && nativeRadius >= layerRadius && sameCoordinatePath(layer, native) && layer.rect.y >= native.rect.y + native.rect.h - nativeRadius && layer.rect.y < native.rect.y + native.rect.h && layer.rect.x + layerRadius <= native.rect.x + nativeRadius && layer.rect.x + layer.rect.w - layerRadius >= native.rect.x + native.rect.w - nativeRadius && !layer.paintEscapesRect && colorAlpha(computedStyle(layer.el).backgroundColor) === 1;
  }
  var SceneFacts = class {
    constructor(natives, layers, writes) {
      this.natives = natives;
      this.layers = layers;
      this.writes = writes;
      this.compositionEnabled = false;
      this.capabilities = {};
      this.planCanvas = null;
      this.motion = new MotionPlan();
      this.paint = new RuntimePaint(this);
    }
    drawnAt(element) {
      return this.motion.drawnAt(element);
    }
  };
  var RESTING_INPUTS = {
    compositionEnabled: false,
    capabilities: {},
    innerScrollMode: "unsupported",
    frameInterval: 1e3 / 60
  };
  var ScenePlanner = class {
    constructor(ports) {
      this.ports = ports;
      this.inputs = RESTING_INPUTS;
      this.heldUnder = /* @__PURE__ */ new Map();
      this.pageHandoffs = /* @__PURE__ */ new Map();
      this.planEffects = [];
      this.animatedTargets = /* @__PURE__ */ new Set();
      this.descendantFacts = /* @__PURE__ */ new WeakMap();
      this.motionSamples = /* @__PURE__ */ new Map();
      this.facts = new SceneFacts(ports.natives, ports.layers, ports.writes);
      this.layerBuilder = new LayerBuilder(this.facts, () => ports.candidates(), (box, written) => ports.settleWrite(box, written));
      this.planes = new ScenePlanes(this.facts);
    }
    /** Plans the scene, writing the paint it wants on the page. */
    plan(inputs) {
      this.begin(inputs);
      const { motion } = this.facts;
      motion.entries.clear();
      return withScriptScrollersAtRest(inputs.innerScrollMode === "native", () => withScrollStructure(() => withPlanScope(() => withPaintOrderScope(() => withBoundsProjection((element, bounds) => motion.bounds(element, bounds), () => this.planScene())))));
    }
    /** The islands and layers as a plan first reads them, before planes are chosen. */
    read(inputs) {
      this.begin(inputs);
      const layers = this.layerBuilder.build();
      return { natives: this.buildNatives(), layers };
    }
    /**
     * Forgets what was read of `element` (alone when `own`, else with everything in it), or of the
     * whole page.
     */
    forgetLayers(element, own = false) {
      const { paint } = this.facts;
      if (!element) {
        this.layerBuilder.forget();
        forgetPseudoPaint();
        paint.restyled();
        return;
      }
      if (element instanceof HTMLElement)
        this.layerBuilder.forget(element);
      forgetPseudoPaint(element);
      if (!own) {
        for (const descendant of descendantsOf(element)) {
          this.layerBuilder.forget(descendant);
          forgetPseudoPaint(descendant);
        }
      }
      paint.restyled(element, own);
    }
    /**
     * Notes an author's change at `target`, to its `attribute` when the change is to one. Returns
     * whether it changed a covered page that islands below the WebView still show through, which
     * uncovers them.
     */
    notePageChange(target, attribute) {
      var _a, _b;
      const { paint } = this.facts;
      paint.pageChanged();
      if (attribute === void 0 || !(target instanceof HTMLElement))
        return false;
      const coveredPage = paint.ownsClip(target) && attribute !== "style" && attribute !== CLIP_ATTRIBUTE && ((_a = this.pageHandoffs.get(target)) === null || _a === void 0 ? void 0 : _a.state) === "covered";
      const holding = coveredPage && !!((_b = this.heldUnder.get(target)) === null || _b === void 0 ? void 0 : _b.some((native) => this.ports.native.mayShowUnder(native.handle.islandId)));
      paint.noteAuthorChange(target, attribute, coveredPage && !holding);
      return holding;
    }
    /** Whether what `target` paints may reach an island: it holds one, or overlaps one above the WebView. */
    mayReachIsland(target) {
      const box = target.getBoundingClientRect();
      let stickyCover = null;
      for (let el = composedParentElement(target); el; el = composedParentElement(el)) {
        if (this.layerBuilder.stickyBoxes.get(el)) {
          stickyCover = el.getBoundingClientRect();
          break;
        }
      }
      return this.ports.natives.some((native) => {
        if (isComposedAncestor(target, native.el))
          return true;
        if (this.ports.native.planeOf(native.islandId) !== "overlay")
          return false;
        if (stickyCover && box.top >= stickyCover.top - 1 && box.bottom <= stickyCover.bottom + 1)
          return false;
        const island = native.el.getBoundingClientRect();
        return box.left < island.right && island.left < box.right && box.top < island.bottom && island.top < box.bottom;
      });
    }
    /** Moves the holes kept where their islands hold with their elements, which moved since the plan. */
    followAnchoredHoles() {
      this.facts.paint.followAnchoredHoles();
    }
    /** `element` is no longer registered: a mask it refused is forgotten. */
    unregistered(element) {
      this.facts.paint.forgetMask(element);
    }
    /** Native raised islands it showed under the WebView: pages keep holes only for those it may still show there. */
    releaseRaised() {
      for (const [page, islands] of this.heldUnder) {
        const still = islands.filter((native) => this.ports.native.mayShowUnder(native.handle.islandId));
        if (still.length > 0)
          this.heldUnder.set(page, still);
        else
          this.heldUnder.delete(page);
      }
    }
    /** Gives the page back every hole written for the plans sent. */
    releasePaint() {
      this.facts.paint.release();
      this.heldUnder.clear();
      this.pageHandoffs.clear();
    }
    begin(inputs) {
      this.inputs = inputs;
      this.facts.compositionEnabled = inputs.compositionEnabled;
      this.facts.capabilities = inputs.capabilities;
    }
    buildNatives(refusedUnderlays = /* @__PURE__ */ new Set()) {
      const { motion } = this.facts;
      const { natives } = this.ports;
      const reading = {
        motion,
        innerScrollMode: this.inputs.innerScrollMode,
        capabilities: this.facts.capabilities,
        refusedUnderlays,
        backdrops: modalBackdrops(),
        fading: motion.fading(),
        refusedBecause: (islandId) => this.ports.native.refusedBecause(islandId),
        stickyMotion: (box, basis) => this.layerBuilder.stickyMotion(box, basis)
      };
      for (const handle of natives)
        handle.reconcileObservedStyles();
      resetPaintOrderCache();
      return withSceneReadScope(() => natives.map((handle, dom) => readNativeState(handle, dom, reading)));
    }
    planScene() {
      const { natives } = this.ports;
      const { motion, paint } = this.facts;
      const anyShown = natives.some((handle) => handle.canAttemptNative() && isElementVisible(handle.el));
      this.catchUp(anyShown);
      const effects = anyShown ? this.ports.effects.collect() : [];
      this.planEffects = effects;
      const animated = new Set(effects.map((effect) => effect.target));
      const targets = [.../* @__PURE__ */ new Set([...animated, ...this.animatedTargets])];
      const kept = targets.filter((target) => this.keepsDescendants(target, effects));
      for (const target of kept)
        this.forgetLayers(target, true);
      for (const target of outermost(targets.filter((target2) => !kept.includes(target2))))
        this.forgetLayers(target);
      this.animatedTargets = animated;
      motion.describe(effects, this.facts.capabilities, (source) => scrollPathIssue([source], this.inputs.innerScrollMode) === null ? this.ports.native.scrollers.idFor(source) : null);
      motion.drags = this.facts.capabilities.pointerDrags ? this.ports.effects.drags() : /* @__PURE__ */ new Map();
      const { layers, covered } = this.readLayers(anyShown, effects);
      this.leadMovingLayers(layers);
      const moves = this.movesIslands(effects);
      const handoffs = this.planPageHandoffs(covered);
      let refused = /* @__PURE__ */ new Set();
      let plan = this.planNatives(layers, refused, covered, handoffs);
      let cutsFollow = plan.cutsFollow;
      while (plan.refusedUnderlays.size > 0) {
        refused = /* @__PURE__ */ new Set([...refused, ...plan.refusedUnderlays]);
        plan = this.planNatives(layers, refused, covered, handoffs);
        cutsFollow || (cutsFollow = plan.cutsFollow);
      }
      const { natives: states, canvasColor } = plan;
      this.pageHandoffs = handoffs;
      const follow = moves || cutsFollow || states.some((state) => state.replans === true);
      const geometry = new Map(planned(states, "underlay").map(({ handle, rect, visualRect, paintRect, coordinateSpace, scrollPath: scrollPath2 }) => [
        handle.islandId,
        { rect, visualRect, paintRect, coordinateSpace, scrollPath: scrollPath2 }
      ]));
      const { hidden: hidden2, curtain } = this.findCovers(states, layers);
      const held = this.ports.native.planned(states);
      resetPaintOrderCache();
      const payload = withSceneReadScope(() => writeLayout(states, layers, effects, canvasColor, Object.assign({ scrollOffsets: this.ports.native.scrollers, motion, planes: this.planes, paneColors: paint.paneColors, holds: (handle) => held.has(handle), motionPayloads: (targets2, running) => this.ports.motionPayloads(motion, targets2, running) }, this.facts.capabilities.stickyScrollers && {
        stickyMotion: (box, basis) => this.layerBuilder.stickyMotion(box, basis)
      })));
      return { payload, covered: hidden2, geometry, curtain, follow };
    }
    /** Brings what was read up to date with the changes since the last plan. */
    catchUp(anyShown) {
      const reached = anyShown ? this.ports.page.takeRestyled() : [];
      if (reached === "all") {
        forgetKeyframeImpacts();
        this.forgetLayers();
      } else
        for (const root of outermost(reached))
          this.forgetLayers(root);
      this.facts.paint.releaseStaleBackgrounds();
      this.ports.effects.pruneDetached();
      this.ports.page.observeComposition([
        ...this.ports.natives.map((handle) => handle.el),
        ...this.ports.layers.map((handle) => handle.el)
      ]);
    }
    /** The page's layers, less those inside a page covered whole; and the covered pages. */
    readLayers(anyShown, effects) {
      return withSceneReadScope(() => {
        const all = anyShown ? this.layerBuilder.build(effects) : [];
        const covered = this.facts.compositionEnabled ? coveredWebLayers(all, this.ports.natives) : [];
        const coveredElements = new Set(covered.map((layer) => layer.el));
        return {
          layers: all.filter((layer) => activeTopLayerAncestor(layer.el) !== null || !hasComposedAncestorIn(layer.el, coveredElements)),
          covered
        };
      });
    }
    /** Whether reads inside `target` still hold: it only moves or fades, as opaque and translated as last plan. */
    keepsDescendants(target, effects) {
      const neutral = effects.filter((effect) => effect.target === target).every((effect) => {
        var _a, _b;
        return (_b = (_a = animatedProperties(effect)) === null || _a === void 0 ? void 0 : _a.every((name) => DESCENDANT_NEUTRAL.has(name))) !== null && _b !== void 0 ? _b : false;
      });
      const style = neutral ? computedStyle(target) : null;
      const facts = style ? `${style.opacity === "1"} ${onlyTranslates(style)}` : void 0;
      const previous = this.descendantFacts.get(target);
      if (facts === void 0)
        this.descendantFacts.delete(target);
      else
        this.descendantFacts.set(target, facts);
      return facts !== void 0 && facts === previous;
    }
    movesIslands(effects) {
      const { motion } = this.facts;
      return effects.some((effect) => effect.impact === "global-layout" || !effect.pseudo && !motion.entries.has(effect.target) && (effect.impact === "local-composition" || effect.impact === "repaint") && this.ports.natives.some((handle) => isComposedAncestor(effect.target, handle.el)));
    }
    /** Layers moved by what native does not run are cut a frame ahead of where they are. */
    leadMovingLayers(layers) {
      var _a;
      const { motion } = this.facts;
      const now = performance.now();
      const moving = /* @__PURE__ */ new Set();
      for (const layer of layers) {
        if (!((_a = layer.movers) === null || _a === void 0 ? void 0 : _a.some((target) => !motion.entries.has(target))))
          continue;
        moving.add(layer.el);
        const previous = this.motionSamples.get(layer.el);
        this.motionSamples.set(layer.el, { x: layer.visualRect.x, y: layer.visualRect.y, at: now });
        const elapsed = previous ? now - previous.at : 0;
        if (!previous || elapsed < 4 || elapsed > 100)
          continue;
        const ahead = this.inputs.frameInterval / elapsed;
        const x = round2((layer.visualRect.x - previous.x) * ahead);
        const y = round2((layer.visualRect.y - previous.y) * ahead);
        if (Math.abs(x) >= 0.5 || Math.abs(y) >= 0.5)
          layer.lead = { x, y };
      }
      for (const element of this.motionSamples.keys()) {
        if (!moving.has(element))
          this.motionSamples.delete(element);
      }
    }
    planPageHandoffs(covered) {
      var _a;
      const handoffs = /* @__PURE__ */ new Map();
      for (const layer of covered)
        handoffs.set(layer.el, { state: "covered", islands: [] });
      for (const [page, recorded] of this.heldUnder) {
        if (handoffs.has(page))
          continue;
        const islands = recorded.filter((native) => this.ports.native.mayShowUnder(native.handle.islandId));
        const state = ((_a = this.pageHandoffs.get(page)) === null || _a === void 0 ? void 0 : _a.state) === "covered" ? "uncovering" : islands.length > 0 ? "held" : "settled";
        handoffs.set(page, { state, islands });
      }
      return handoffs;
    }
    planNatives(layers, refusedUnderlays, covered, handoffs) {
      var _a, _b;
      const natives = this.buildNatives(refusedUnderlays);
      const canvas = canvasStack(natives, layers);
      this.facts.planCanvas = canvas;
      const plannable = natives.filter((native) => native.active);
      let cutsFollow = false;
      withSceneReadScope(() => {
        const { planes } = this;
        planes.resolveHostPlanes(natives, layers);
        planes.resolveWebUnderlays(natives, layers);
        planes.refuseInseparableOverlaps(natives);
        planes.detectBackgroundPaintConflicts(natives, layers);
        planes.detectLayerCoordinateConflicts(natives, layers);
        cutsFollow = planes.overlayCutsFollow(natives, layers);
        planes.resolveMotionDependencies(natives, layers);
      });
      const revealed = this.holdingUnderlays(natives);
      this.heldUnder = this.facts.paint.apply(revealed, layers, canvas, covered, handoffs);
      resetPaintOrderCache();
      const canvasColor = (_b = (_a = canvas === null || canvas === void 0 ? void 0 : canvas.color) !== null && _a !== void 0 ? _a : revealed.some((native) => native.holding) ? this.ports.native.shownCanvasColor() : null) !== null && _b !== void 0 ? _b : pageCanvasColor();
      const refused = plannable.filter((native) => !native.active && native.plane === "underlay");
      return { natives, canvasColor, refusedUnderlays: new Set(refused.map((native) => native.el)), cutsFollow };
    }
    /** Islands native may still show under the WebView stay there, where native shows them, until it raises them. */
    holdingUnderlays(natives) {
      const held = new Map(Array.from(this.heldUnder.values()).flatMap((islands) => islands.map((native) => [native.handle, native])));
      return natives.map((native) => {
        var _a;
        const id = native.handle.islandId;
        if (!native.active || native.plane !== "overlay" || !this.ports.native.mayShowUnder(id))
          return native;
        const placed = (_a = held.get(native.handle)) !== null && _a !== void 0 ? _a : this.ports.native.placedUnder(id);
        const old = placed && scrolledGeometry(placed);
        return Object.assign(Object.assign(Object.assign({}, native), { plane: "underlay" }), old && {
          holding: true,
          heldInPlace: !this.planEffects.some((effect) => effect.impact !== "repaint" && isComposedAncestor(effect.target, native.el)) && sameCoordinatePath(old, native) && sameBox(old.rect, native.rect),
          rect: old.rect,
          visualRect: old.visualRect,
          paintRect: old.paintRect,
          coordinateSpace: old.coordinateSpace,
          scrollPath: old.scrollPath
        });
      });
    }
    /**
     * The islands under the WebView paint covers, and the layer that covers them all: an island
     * above the page is hidden by cutting all of it out; one below, by the paint over it.
     */
    findCovers(natives, layers) {
      var _a, _b;
      const viewport = windowRect("document");
      const hiddenBy = (native, covers) => {
        const shown = native.visualRect && intersection(native.visualRect, viewport);
        return shown === null || covers.some((cover) => hidesIsland(cover, native, shown));
      };
      const hidden2 = new Set(planned(natives, "underlay").filter((native) => hiddenBy(native, layers)).map((native) => native.handle.islandId));
      const showing = natives.filter((native) => native.active);
      const under = planned(showing);
      const curtain = showing.length > 0 && under.length === showing.length ? (_b = (_a = layers.find((cover) => coversViewport(cover) && under.every((native) => hiddenBy(native, [cover])))) === null || _a === void 0 ? void 0 : _a.el) !== null && _b !== void 0 ? _b : null : null;
      return { hidden: hidden2, curtain };
    }
  };
  function coveredWebLayers(layers, natives) {
    const viewport = windowRect("document");
    const covers = layers.filter((layer) => {
      var _a, _b, _c;
      const paint = (_a = layer.backgroundPaint) !== null && _a !== void 0 ? _a : separableBackgroundPaint(computedStyle(layer.el));
      return layer.cutoutIssue === null && (paint === null || paint === void 0 ? void 0 : paint.image) === "none" && colorAlpha(paint.color) === 1 && ((_c = (_b = layer.animators) === null || _b === void 0 ? void 0 : _b.length) !== null && _c !== void 0 ? _c : 0) === 0 && document.scrollingElement != null && stationaryCoordinatePaths(layer, { coordinateSpace: "viewport", scrollPath: [] }) && opaqueContainsRect(layer.visualRect, viewport) && natives.some((native) => native.el.isConnected && comparePaintOrder(layer.el, native.el) < 0);
    });
    const covered = layers.filter((layer) => covers.some((cover) => above(cover, layer)) && establishesStackingContext(layer.el) && !natives.some((native) => isElementVisible(native.el) && isComposedAncestor(layer.el, native.el)));
    const elements = new Set(covered.map((layer) => layer.el));
    return covered.filter((layer) => {
      const parent = composedParentElement(layer.el);
      return parent === null || !hasComposedAncestorIn(parent, elements);
    });
  }
  function canvasStack(natives, layers) {
    var _a, _b, _c, _d;
    const islands = natives.filter((native) => native.active);
    const elements = /* @__PURE__ */ new Set();
    let color = null;
    let top = null;
    const candidates = layers.filter((layer) => layer.backgroundPaint !== null && coversViewport(layer)).sort((left, right) => comparePaintOrder(left.el, right.el));
    for (const layer of candidates) {
      const paint = layer.backgroundPaint;
      if (layer.el === document.documentElement && paint && colorAlpha(paint.color) === 0 && paint.image === "none")
        continue;
      const solid = (paint === null || paint === void 0 ? void 0 : paint.image) === "none" ? opaqueHexColor(paint.color) : null;
      if (!solid || layer.cutoutIssue !== null || ((_b = (_a = layer.animators) === null || _a === void 0 ? void 0 : _a.length) !== null && _b !== void 0 ? _b : 0) > 0 || ((_d = (_c = layer.movers) === null || _c === void 0 ? void 0 : _c.length) !== null && _d !== void 0 ? _d : 0) > 0 || !islands.every((native) => isComposedAncestor(layer.el, native.el) || comparePaintOrder(layer.el, native.el) < 0))
        break;
      elements.add(layer.el);
      color = solid;
      top = layer.el;
    }
    const stackTop = top;
    if (stackTop === null || color === null)
      return null;
    const exposed = layers.some((layer) => !elements.has(layer.el) && !isComposedAncestor(stackTop, layer.el) && comparePaintOrder(layer.el, stackTop) < 0);
    return exposed ? null : { color, elements };
  }
  var DESCENDANT_NEUTRAL = /* @__PURE__ */ new Set(["transform", "translate", "opacity"]);
  function animatedProperties(effect) {
    var _a, _b, _c;
    if ((_a = effect.key) === null || _a === void 0 ? void 0 : _a.startsWith("transition:"))
      return [effect.key.slice("transition:".length)];
    if (!effect.animation)
      return null;
    const transition = transitionPropertyOf(effect.animation);
    if (transition !== void 0)
      return [transition];
    const keyframes = (_c = (_b = effect.animation.effect) === null || _b === void 0 ? void 0 : _b.getKeyframes) === null || _c === void 0 ? void 0 : _c.call(_b);
    if (!keyframes)
      return null;
    return keyframes.flatMap((keyframe) => Object.keys(keyframe).filter((name) => !KEYFRAME_TIMING_FIELDS.has(name)));
  }
  var HOLD_LIMIT_MS = 1e3;
  var NO_ANIMATIONS = /* @__PURE__ */ new Set();
  var NO_CHANGES = { scriptTranslated: false, domChanged: false };
  var SCROLL_PLAN_INTERVAL_MS = 250;
  var CURTAIN_PLAN_INTERVAL_MS = 200;
  var StackingService = class {
    /**
     * `onOpenRoot` hears of each open shadow root found where islands composite;
     * `automaticLayerCandidates` lists every element that may paint over or under an island.
     * `runningEffects`, where it answers, stands in for the effects the page runs, as a test page
     * that runs none needs.
     */
    constructor(onOpenRoot = () => void 0, automaticLayerCandidates = () => [], runningEffects = () => void 0) {
      this.natives = [];
      this.layers = [];
      this.compositionEnabled = false;
      this.holds = 0;
      this.gate = { state: "open" };
      this.writes = new RuntimeWrites();
      this.frames = new FrameLoop(() => this.link.ready, (frameTime) => this.runFrame(frameTime));
      this.effects = new RunningEffects({
        natives: this.natives,
        layers: this.layers,
        refresh: () => this.refresh(),
        mayReachIsland: (target) => this.scene.mayReachIsland(target),
        clock: this.frames,
        motionStartsAtCommit: () => !!this.link.capabilities.motionStartsAtCommit,
        scriptTranslated: () => this.pageWatch.changes.scriptTranslated
      });
      this.link = new NativeLink(this.natives, {
        refresh: () => this.refresh(),
        schedule: () => this.frames.schedule(),
        raised: () => {
          this.scene.releaseRaised();
          this.refresh();
        },
        forgetPaint: () => this.scene.releasePaint(),
        republish: () => this.republish()
      }, this.effects, {
        observeSize: (element) => this.pageWatch.observeSize(element),
        unobserveSize: (element) => this.pageWatch.unobserveSize(element)
      }, this.writes);
      this.canShow = () => this.natives.some((handle) => handle.canAttemptNative());
      this.refresh = () => {
        this.frames.ask();
        this.effects.markDue();
      };
      this.resolveNow = () => this.resolve();
      this.scene = new ScenePlanner({
        natives: this.natives,
        layers: this.layers,
        candidates: automaticLayerCandidates,
        settleWrite: (box, written) => {
          const pending = this.pageWatch.takePendingMutations(box, written);
          if (pending.length > 0)
            queueMicrotask(() => this.handleDomMutations(pending));
        },
        writes: this.writes,
        native: this.link,
        effects: {
          collect: () => {
            var _a;
            return (_a = runningEffects()) !== null && _a !== void 0 ? _a : this.effects.collect();
          },
          pruneDetached: () => this.effects.pruneDetached(),
          drags: () => this.effects.drags()
        },
        page: {
          takeRestyled: () => this.pageWatch.takeRestyled(),
          observeComposition: (elements) => this.pageWatch.observeComposition(elements)
        },
        motionPayloads: (motion, targets, effects) => this.effects.payloads(motion, targets, effects)
      });
      this.pageWatch = new PageWatch({
        effects: this.effects,
        writes: this.writes,
        scene: this.scene,
        frames: this.frames,
        link: this.link,
        natives: this.natives,
        refresh: () => this.refresh(),
        handleDomMutations: (records) => this.handleDomMutations(records)
      }, onOpenRoot);
    }
    /** Takes on how the transport carries plans: set as a transport is picked. */
    configure(configuration) {
      this.compositionEnabled = configuration.compositionEnabled;
      this.link.configure(configuration.innerScrollMode, configuration.commandsFollowLayouts);
    }
    registerNative(handle) {
      trace("register", { island: handle.islandId });
      if (this.natives.some((candidate) => candidate.el === handle.el))
        return;
      const priorIndex = this.natives.findIndex((candidate) => candidate.islandId === handle.islandId && candidate.el !== handle.el);
      if (priorIndex >= 0) {
        const [prior] = this.natives.splice(priorIndex, 1);
        this.pageWatch.unobserveSize(prior.el);
      }
      this.link.registered(handle);
      this.natives.push(handle);
      this.effects.forgetRoots();
      this.pageWatch.observeSize(handle.el);
      const failure = this.link.failure;
      if (failure)
        handle.failNative(failure.message);
    }
    registerLayer(handle) {
      if (this.layers.some((candidate) => candidate.el === handle.el))
        return;
      this.link.invalidate();
      this.layers.push(handle);
      this.effects.forgetRoots();
      this.pageWatch.observeSize(handle.el);
      this.refresh();
    }
    unregister(el) {
      this.scene.unregistered(el);
      this.effects.forgetRoots();
      const nativeIndex = this.natives.findIndex((candidate) => candidate.el === el);
      if (nativeIndex >= 0) {
        this.link.invalidate();
        this.natives.splice(nativeIndex, 1);
        this.pageWatch.unobserveSize(el);
      }
      const layerIndex = this.layers.findIndex((candidate) => candidate.el === el);
      if (layerIndex >= 0) {
        this.link.invalidate();
        this.layers.splice(layerIndex, 1);
        this.pageWatch.unobserveSize(el);
      }
      this.refresh();
    }
    findNative(id) {
      return this.natives.find((native) => native.islandId === id);
    }
    /**
     * Native starts over, as a transport session begins: every plan sent and what native held of it
     * is forgotten. Returns what the session reports as the reset settles and while it lasts; with
     * `notifyAvailable`, islands hear that native has become available once it says what it supports.
     */
    beginTransportReset(notifyAvailable = false) {
      this.gate = { state: "open" };
      return this.link.beginSession(notifyAvailable);
    }
    /** Forgets what was read of `root` and everything in it, or of the whole page. */
    invalidateAutomaticLayers(root) {
      this.scene.forgetLayers(root);
    }
    /** See `holdNativeIslands`. */
    hold() {
      this.holds += 1;
      trace("hold", { holds: this.holds });
      let released = null;
      const release = () => {
        if (released)
          return released;
        clearTimeout(limit);
        this.holds -= 1;
        trace("release", { holds: this.holds });
        released = this.link.nextApplied(() => {
          if (this.holds === 0)
            this.refresh();
        });
        released.catch(() => void 0);
        return released;
      };
      const limit = setTimeout(() => void release(), HOLD_LIMIT_MS);
      return release;
    }
    synchronize() {
      const failure = this.link.failure;
      if (failure)
        return Promise.reject(failure);
      this.scene.forgetLayers();
      return this.link.nextApplied(this.refresh);
    }
    republish() {
      this.link.invalidate();
      return this.synchronize();
    }
    start(onChange, onScroll) {
      if (!this.link.attach(onChange, onScroll !== null && onScroll !== void 0 ? onScroll : null))
        return;
      this.pageWatch.start();
      this.refresh();
    }
    observeEffectRoot(root) {
      this.pageWatch.observeRoot(root);
    }
    unobserveEffectRoot(root) {
      this.pageWatch.unobserveRoot(root);
    }
    handleDomMutations(records) {
      this.effects.markDue();
      if (!tracing())
        return this.noteDomMutations(records);
      const start = performance.now();
      const before = this.pageWatch.changes.domChanged;
      try {
        this.noteDomMutations(records);
      } finally {
        trace("mutations", {
          ms: performance.now() - start,
          records: records.length,
          // What changed, and whether it counted as a change to plan for.
          changed: !before && this.pageWatch.changes.domChanged,
          what: records.slice(0, 6).map((record) => {
            var _a, _b;
            const target = record.target;
            const name = `${(_b = (_a = target.nodeName) === null || _a === void 0 ? void 0 : _a.toLowerCase()) !== null && _b !== void 0 ? _b : "?"}${typeof target.className === "string" && target.className ? `.${target.className.split(" ").filter(Boolean).slice(0, 2).join(".")}` : ""}`;
            return record.type === "attributes" ? `${name}[${record.attributeName}]` : `${name} ${record.type}`;
          })
        });
      }
    }
    /** Plans the scene now, writing the paint it wants, without sending it; returns the layout. */
    planScene() {
      return this.resolve().payload;
    }
    noteDomMutations(records) {
      var _a;
      const change = this.pageWatch.noteMutations(records);
      if (!change)
        return;
      const { reachesAll, uncovering } = change;
      const gate = this.gate;
      if (gate.state !== "away" || reachesAll || uncovering || change.records.some((record) => this.reachesIsland(record))) {
        if (gate.state === "curtained" && (reachesAll || records.some((record) => touchesCurtain(record, gate.curtain))))
          this.gate = { state: "open" };
        this.frames.askForChange(change.hosts, !reachesAll && !uncovering);
      }
      if (uncovering)
        this.runFrame((_a = this.frames.lastFrameTime) !== null && _a !== void 0 ? _a : performance.now());
    }
    /** Whether a change is to an island, to something holding one, or adds or takes one away. */
    reachesIsland(record) {
      const target = record.target;
      if (this.natives.some((handle) => {
        var _a;
        return target === handle.el || ((_a = target.contains) === null || _a === void 0 ? void 0 : _a.call(target, handle.el));
      }))
        return true;
      if (record.type !== "childList")
        return false;
      return [...Array.from(record.addedNodes), ...Array.from(record.removedNodes)].some((node) => this.natives.some((handle) => {
        var _a;
        return node === handle.el || ((_a = node.contains) === null || _a === void 0 ? void 0 : _a.call(node, handle.el));
      }));
    }
    /** Plans the scene. Islands are never away when it runs, so the curtain it finds is the whole gate. */
    resolve() {
      const plan = this.scene.plan({
        compositionEnabled: this.compositionEnabled,
        capabilities: this.link.capabilities,
        innerScrollMode: this.link.innerScrollMode,
        frameInterval: this.frames.interval
      });
      const { curtain } = plan;
      this.frames.following = plan.follow;
      this.gate = curtain ? { state: "curtained", curtain } : { state: "open" };
      return plan;
    }
    runFrame(frameTime) {
      const start = tracing() ? performance.now() : 0;
      try {
        const frame = this.frameGate(frameTime);
        if (frame)
          this.sendPlan(frameTime, frame);
      } finally {
        this.effects.endFrame();
        if (tracing())
          trace("frame", { ms: performance.now() - start });
      }
    }
    /** Whether this frame plans, and what it found running; a frame that does not schedules the next look. */
    frameGate(frameTime) {
      if (!this.link.ready)
        return null;
      if (this.holds > 0) {
        trace("held");
        return null;
      }
      if (!this.frames.beginFrame(frameTime))
        return null;
      if (this.staysAway())
        return null;
      this.scene.followAnchoredHoles();
      const scrolling = this.frames.scrolling;
      const fresh = this.effects.listFrame(scrolling);
      const started = fresh.length > 0;
      const still = !scrolling && !fresh.some((animation) => this.effects.mayReachIsland(animation));
      const follow = this.frames.followDue(frameTime, started);
      if (!this.frames.requested && !started && !follow) {
        this.idleFrame();
        return null;
      }
      if (this.waits(frameTime, started, follow, scrolling))
        return null;
      trace("plan", { started, follow, preparing: this.effects.preparing });
      return { fresh, still, paused: NO_ANIMATIONS, changes: NO_CHANGES, frameInterval: 0 };
    }
    /**
     * No island can show and native already has every one off, so a plan would send the same
     * again: a page busy changing where no island is (another tab, a page over them) costs
     * nothing here. Only a change to the page, or the idle watch, looks again, as looking reads
     * style: a change that shows an island wakes the loop, and the idle watch catches the rest.
     */
    staysAway() {
      const lookAgain = this.frames.takeLookAgain();
      const away = this.gate.state === "away";
      if (!away || this.frames.requested || lookAgain || this.link.awaited) {
        if (this.islandsAway())
          this.gate = { state: "away" };
        else if (away)
          this.gate = { state: "open" };
      }
      if (this.gate.state !== "away")
        return false;
      trace("away");
      this.frames.awayFrame(this.canShow);
      return true;
    }
    /** Every island is out of the rendered page, and the last plan native has turned all of them off. */
    islandsAway() {
      if (this.effects.busy || !this.link.holdsOff())
        return false;
      return this.natives.every((handle) => !(handle.canAttemptNative() && isElementVisible(handle.el)));
    }
    idleFrame() {
      trace("idle");
      this.frames.idleFrame(this.canShow);
    }
    /** Whether a frame asked to plan waits: under a curtain, while the page scrolls, or for paint. */
    waits(frameTime, started, follow, scrolling) {
      const needsCreate = this.link.awaitsCreation();
      const sincePlan = this.frames.sincePlan(frameTime);
      if (this.gate.state === "curtained" && !started && !this.frames.urgent && !needsCreate && !this.link.awaited && sincePlan < CURTAIN_PLAN_INTERVAL_MS) {
        trace("curtained");
        this.frames.schedule();
        return true;
      }
      if (!started && !follow && !this.link.awaited && scrolling && (this.link.innerScrollMode === "bridge" ? !needsCreate : sincePlan < SCROLL_PLAN_INTERVAL_MS)) {
        trace("scrolling");
        this.frames.schedule();
        return true;
      }
      return this.link.waitsForPaint(this.pageWatch.changes.domChanged, this.resolveNow);
    }
    /** Plans the scene and sends it, unless native already has it. */
    sendPlan(frameTime, frame) {
      this.frames.taken();
      frame.paused = this.effects.beginPlan(frame.fresh);
      const plan = this.resolve();
      frame.changes = this.pageWatch.takeChanges();
      frame.frameInterval = this.frames.interval;
      this.tracePlanned(plan.payload);
      this.frames.planned(frameTime, this.link.send(plan, frame));
    }
    tracePlanned(payload) {
      if (!tracing())
        return;
      trace("planned", {
        registered: this.natives.map((handle) => handle.islandId),
        components: payload.components.map((component) => `${component.id}${component.active ? "" : "(off)"}`),
        visible: this.natives.map((handle) => isElementVisible(handle.el))
      });
    }
  };
  function touchesCurtain(record, curtain) {
    if (curtain.isConnected === false)
      return true;
    const target = record.target instanceof Element ? record.target : record.target.parentElement;
    if (!target)
      return false;
    if (isComposedAncestor(target, curtain) || isComposedAncestor(curtain, target)) {
      return record.type !== "childList" || target === curtain || isComposedAncestor(curtain, target);
    }
    return false;
  }
  var NATIVE_ISLANDS_TRANSPORT_PRIORITY = {
    unavailable: 0,
    carrier: 10,
    dedicated: 20
  };
  var DEFAULT_INITIALIZATION = {
    identity: "custom",
    priority: NATIVE_ISLANDS_TRANSPORT_PRIORITY.carrier
  };
  var RESTYLING_MEDIA = [
    "(prefers-color-scheme: dark)",
    "(prefers-contrast: more)",
    "(forced-colors: active)",
    "(prefers-reduced-motion: reduce)"
  ];
  var NativeIslandsRuntime = class {
    constructor() {
      this.transport = createWebTransport();
      this.transportPriority = Number.NEGATIVE_INFINITY;
      this.stacking = new StackingService((root) => this.watcher.watchShadowRoot(root), () => this.watcher.elements);
      this.watcher = new DocumentWatcher(this.stacking);
      this.events = new NativeEvents();
      this.transportDisposers = [];
      this.session = null;
      this.reports = null;
      this.started = false;
    }
    get available() {
      return this.transport.available;
    }
    initialize(transport, options = DEFAULT_INITIALIZATION) {
      const priority = transport.available ? options.priority : NATIVE_ISLANDS_TRANSPORT_PRIORITY.unavailable;
      if (this.transportIdentity !== void 0 && (options.identity === this.transportIdentity || this.transport.available || priority <= this.transportPriority)) {
        return false;
      }
      for (const dispose of this.transportDisposers.splice(0))
        dispose();
      this.transport = transport;
      this.transportIdentity = options.identity;
      this.transportPriority = priority;
      this.stacking.configure({
        compositionEnabled: transport.available,
        innerScrollMode: transport.innerScrollMode,
        commandsFollowLayouts: transport.ordered === true
      });
      this.events.attach(transport);
      if (transport.available) {
        this.beginSession(transport, true);
        this.listenToTransport(transport);
        this.autostart();
      }
      return true;
    }
    registerIsland(handle) {
      this.watcher.watchRootsOf(handle.el);
      this.stacking.registerNative(handle);
      if (this.started)
        this.stacking.refresh();
    }
    unregister(el) {
      this.stacking.unregister(el);
    }
    refresh() {
      this.stacking.refresh();
    }
    synchronize() {
      return Promise.resolve().then(() => this.stacking.synchronize());
    }
    hold() {
      return this.stacking.hold();
    }
    /** Sends a component command once native is reset; one issued before a later reset is dropped. */
    command(island, nativeComponent, method, properties, instance) {
      try {
        validateCommand(island, nativeComponent, method, properties);
      } catch (error) {
        return Promise.reject(error);
      }
      if (tracing())
        trace("command", { island, component: nativeComponent, method, properties });
      const request = Object.assign({ island, islandType: nativeComponent, method, params: properties }, instance !== void 0 && { instance });
      const issuedIn = this.session;
      if (!issuedIn)
        return this.transport.command(request);
      return this.afterReset(issuedIn, (session) => session === issuedIn ? session.transport.command(request) : Promise.resolve());
    }
    listen(eventName, listener, islandId) {
      return this.events.listen(eventName, listener, islandId);
    }
    listenToTransport(transport) {
      const reasonOf = (event, fallback) => typeof event.reason === "string" ? event.reason : fallback;
      this.transportDisposers.push(this.listen("islandError", (event) => {
        var _a;
        if (!event.island)
          return;
        const instance = typeof event.instance === "number" ? event.instance : void 0;
        (_a = this.stacking.findNative(event.island)) === null || _a === void 0 ? void 0 : _a.failNative(reasonOf(event, "Native component failed."), instance);
      }), this.listen("scrollError", (event) => {
        var _a;
        if (!Array.isArray(event.containers))
          return;
        (_a = this.reports) === null || _a === void 0 ? void 0 : _a.scrollFailed(event.containers.filter((id) => typeof id === "string"), reasonOf(event, "Native scroll synchronization failed."));
      }), this.listen("scrollRejected", (event) => {
        var _a;
        (_a = this.session) === null || _a === void 0 ? void 0 : _a.offsetsRefused(new Error(reasonOf(event, "Native refused scroll offsets.")));
      }));
      if (typeof window === "undefined")
        return;
      const resetOnPageHide = () => this.beginSession(transport);
      const reconcileOnPageShow = (event) => {
        if (event.persisted)
          void this.restoreAfterPageShow(this.beginSession(transport));
      };
      window.addEventListener("pagehide", resetOnPageHide);
      window.addEventListener("pageshow", reconcileOnPageShow);
      this.transportDisposers.push(() => window.removeEventListener("pagehide", resetOnPageHide), () => window.removeEventListener("pageshow", reconcileOnPageShow));
    }
    beginSession(transport, notifyAvailable = false) {
      var _a;
      (_a = this.session) === null || _a === void 0 ? void 0 : _a.end();
      this.reports = this.stacking.beginTransportReset(notifyAvailable);
      this.session = new NativeSession(transport, this.reports);
      return this.session;
    }
    /** Runs `action` in the session current once its reset settles, following any reset begun meanwhile. */
    async afterReset(from, action) {
      let session = from;
      await session.ready.catch(() => void 0);
      while (session !== this.session && this.session) {
        session = this.session;
        await session.ready.catch(() => void 0);
      }
      if (session.state.phase === "failed")
        throw session.state.failure;
      return action(session);
    }
    async restoreAfterPageShow(session) {
      let restoring;
      try {
        await this.afterReset(session, (current) => {
          restoring = current;
          return this.stacking.republish();
        });
        if (restoring === null || restoring === void 0 ? void 0 : restoring.current)
          this.stacking.refresh();
      } catch (error) {
        if (!(restoring === null || restoring === void 0 ? void 0 : restoring.current) || restoring.state.phase === "failed")
          return;
        restoring.fail(new Error(failureReason(error, "Native restoration failed", "Native components could not be restored after page show.")));
      }
    }
    autostart() {
      if (typeof document === "undefined")
        return;
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => this.start(), { once: true });
      } else {
        this.start();
      }
    }
    start() {
      if (this.started || !document.body)
        return;
      this.started = true;
      this.watcher.watchDocument();
      this.stacking.start((payload) => {
        var _a, _b;
        return (_b = (_a = this.session) === null || _a === void 0 ? void 0 : _a.applyLayout(payload)) !== null && _b !== void 0 ? _b : Promise.resolve();
      }, (payload) => {
        var _a;
        (_a = this.session) === null || _a === void 0 ? void 0 : _a.sendOffsets(payload);
        return Promise.resolve();
      });
      this.refreshOnPageChanges();
    }
    /** Page changes that can move or restyle what islands sit in without a DOM mutation. */
    refreshOnPageChanges() {
      var _a, _b, _c, _d;
      const refresh = () => this.refresh();
      const restyle = () => {
        this.stacking.invalidateAutomaticLayers();
        this.refresh();
      };
      window.addEventListener("resize", refresh, { passive: true });
      window.addEventListener("load", restyle, { once: true });
      window.addEventListener("hashchange", restyle);
      document.addEventListener("fullscreenchange", restyle);
      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible")
          this.refresh();
      });
      void ((_b = (_a = document.fonts) === null || _a === void 0 ? void 0 : _a.ready) === null || _b === void 0 ? void 0 : _b.then(refresh).catch(() => void 0));
      (_c = document.fonts) === null || _c === void 0 ? void 0 : _c.addEventListener("loadingdone", refresh);
      (_d = document.fonts) === null || _d === void 0 ? void 0 : _d.addEventListener("loadingerror", refresh);
      for (const query of RESTYLING_MEDIA)
        window.matchMedia(query).addEventListener("change", restyle);
    }
  };
  var nativeIslandsRuntime = globalSingleton("runtime/v1", () => new NativeIslandsRuntime());
  function initializeNativeIslands(transport, options) {
    return nativeIslandsRuntime.initialize(transport, options);
  }
  var definitionState = globalSingleton("definitions/v1", () => ({
    commandGeneration: 0,
    commandsSuspended: false,
    islandSequence: 0,
    lifecycleListenersInstalled: false,
    definitions: /* @__PURE__ */ new Map()
  }));
  function installCommandLifecycleListeners() {
    if (definitionState.lifecycleListenersInstalled || typeof window === "undefined")
      return;
    definitionState.lifecycleListenersInstalled = true;
    window.addEventListener("pagehide", () => {
      definitionState.commandGeneration += 1;
      definitionState.commandsSuspended = true;
    });
    window.addEventListener("pageshow", () => {
      definitionState.commandsSuspended = false;
    });
  }
  function nextIslandId() {
    return `native-island-${++definitionState.islandSequence}`;
  }
  var CommandFailures = class {
    constructor() {
      this.times = [];
      this.retry = null;
    }
    /** Records a failure of `command`; true when it makes too many within the window. */
    record(command) {
      const now = Date.now();
      this.times = this.times.filter((at) => now - at < REFUSAL_WINDOW_MS);
      this.times.push(now);
      if (this.times.length >= MAX_REFUSALS)
        return true;
      this.retry = this.retry === "create" ? "create" : command;
      return false;
    }
    forget() {
      this.times = [];
      this.retry = null;
    }
  };
  function validated(options) {
    var _a;
    if (!options.tagName.includes("-")) {
      throw new TypeError("tagName must be a valid custom-element name.");
    }
    if (!options.nativeComponent.trim()) {
      throw new TypeError("nativeComponent must not be empty.");
    }
    const firstFrame = options.firstFrame && {
      event: options.firstFrame.event,
      timeoutMs: (_a = options.firstFrame.timeoutMs) !== null && _a !== void 0 ? _a : 2e3
    };
    if (firstFrame && (!firstFrame.event.trim() || !Number.isFinite(firstFrame.timeoutMs) || firstFrame.timeoutMs <= 0)) {
      throw new TypeError("firstFrame requires a native event and a positive timeoutMs.");
    }
    return firstFrame;
  }
  function structuralSignature(options, observedAttributes, observedStyles, firstFrame) {
    var _a, _b, _c, _d, _e, _f, _g, _h;
    return JSON.stringify({
      isInteractive: (_a = options.isInteractive) !== null && _a !== void 0 ? _a : false,
      accessibility: (_b = options.accessibility) !== null && _b !== void 0 ? _b : "web",
      requiresUnobscuredSurface: (_c = options.requiresUnobscuredSurface) !== null && _c !== void 0 ? _c : false,
      supportsProtectedSurfaceClip: (_d = options.supportsProtectedSurfaceClip) !== null && _d !== void 0 ? _d : false,
      observedAttributes: [...observedAttributes].sort(),
      observedStyles: [...observedStyles].sort(),
      preserveChildren: (_e = options.preserveChildren) !== null && _e !== void 0 ? _e : false,
      hostsChildren: (_f = options.hostsChildren) !== null && _f !== void 0 ? _f : false,
      firstFrame: firstFrame && Object.assign(Object.assign({}, firstFrame), ((_g = options.firstFrame) === null || _g === void 0 ? void 0 : _g.startWhen) && { startWhen: true }),
      events: Object.entries((_h = options.events) !== null && _h !== void 0 ? _h : {}).sort(([left], [right]) => left < right ? -1 : left > right ? 1 : 0)
    });
  }
  function defineNativeIsland(options) {
    var _a, _b, _c, _d, _e;
    installCommandLifecycleListeners();
    const firstFrame = validated(options);
    const observedAttributes = [...new Set((_a = options.observedAttributes) !== null && _a !== void 0 ? _a : [])];
    const observedStyles = [
      ...new Set(((_b = options.observedStyles) !== null && _b !== void 0 ? _b : []).map((property) => property.trim()).filter(Boolean))
    ];
    const signature = structuralSignature(options, observedAttributes, observedStyles, firstFrame);
    const handlers = {
      getProperties: options.getProperties,
      renderFallback: options.renderFallback,
      firstFrameStartWhen: (_c = options.firstFrame) === null || _c === void 0 ? void 0 : _c.startWhen
    };
    const existing = definitionState.definitions.get(options.tagName);
    if (existing) {
      if (existing.nativeComponent !== options.nativeComponent) {
        throw new Error(`<${options.tagName}> is already registered for "${existing.nativeComponent}".`);
      }
      if (existing.structuralSignature !== signature) {
        throw new Error(`<${options.tagName}> is already registered with a different definition contract.`);
      }
      Object.assign(existing.handlers, handlers);
      return existing.constructor;
    }
    if (customElements.get(options.tagName)) {
      throw new Error(`<${options.tagName}> was defined outside Native Islands.`);
    }
    registerIslandContract(options.nativeComponent, {
      tagName: options.tagName,
      observedAttributes,
      requiresUnobscuredSurface: (_d = options.requiresUnobscuredSurface) !== null && _d !== void 0 ? _d : false,
      supportsProtectedSurfaceClip: (_e = options.supportsProtectedSurfaceClip) !== null && _e !== void 0 ? _e : false
    });
    const constructor = defineIslandElement(options, handlers, observedAttributes, observedStyles, firstFrame);
    definitionState.definitions.set(options.tagName, {
      nativeComponent: options.nativeComponent,
      constructor,
      structuralSignature: signature,
      handlers
    });
    return constructor;
  }
  function defineIslandElement(options, handlers, observedAttributes, observedStyles, firstFrame) {
    const reflectedAttributes = /* @__PURE__ */ new Set();
    const portalOwners = /* @__PURE__ */ new Map();
    class DefinedNativeIsland extends HTMLElement {
      constructor() {
        var _a, _b, _c, _d;
        super();
        this._islandId = nextIslandId();
        this.type = options.nativeComponent;
        this.interactive = (_a = options.isInteractive) !== null && _a !== void 0 ? _a : false;
        this.requiresUnobscuredSurface = (_b = options.requiresUnobscuredSurface) !== null && _b !== void 0 ? _b : false;
        this.supportsProtectedSurfaceClip = (_c = options.supportsProtectedSurfaceClip) !== null && _c !== void 0 ? _c : false;
        this.placement = { kind: "detached" };
        this.lifecycle = new IslandLifecycle(firstFrame !== void 0);
        this.presentation = new IslandPresentation(this, {
          render: (element) => handlers.renderFallback(element),
          keepsChildren: !!(options.preserveChildren || options.hostsChildren),
          webAccessibility: ((_d = options.accessibility) !== null && _d !== void 0 ? _d : "web") === "web"
        });
        this.firstFrameDeadline = firstFrame && new FirstFrameDeadline(firstFrame.timeoutMs, () => this.reportError(`Native first frame was not reported within ${firstFrame.timeoutMs} ms.`, "firstFrameTimeout"));
        this.failures = new CommandFailures();
        this.mountGeneration = 0;
        this.disconnectGeneration = 0;
        this.nativeInactiveReason = null;
        this.eventDisposers = [];
        this.updateScheduled = false;
        this.observedStyleSnapshot = null;
        const properties = this;
        for (const attribute of reflectedAttributes) {
          if (!Object.prototype.hasOwnProperty.call(this, attribute))
            continue;
          const value = properties[attribute];
          delete properties[attribute];
          properties[attribute] = value;
        }
      }
      static get observedAttributes() {
        return observedAttributes;
      }
      get el() {
        return this;
      }
      get islandId() {
        return this._islandId;
      }
      get portal() {
        var _a, _b;
        const value = (_b = (_a = this.getAttribute("data-native-island-portal")) === null || _a === void 0 ? void 0 : _a.trim()) !== null && _b !== void 0 ? _b : "";
        return value.length > 0 && value.length <= 128 ? value : null;
      }
      get connected() {
        return this.placement.kind !== "detached";
      }
      get failed() {
        return this.lifecycle.state === "failed";
      }
      get drawn() {
        return !firstFrame || this.lifecycle.state === "drawn";
      }
      canAttemptNative() {
        return this.connected && !this.failed && nativeIslandsRuntime.available;
      }
      connectedCallback() {
        this.disconnectGeneration += 1;
        if (this.connected)
          return;
        this.mountGeneration += 1;
        this.placement = { kind: "web" };
        if (options.hostsChildren)
          markIslandHost(this);
        if (nativeIslandsRuntime.available && this.becomeHosted())
          return;
        this.adoptPortalView();
        const portalKey = this.portal;
        if (portalKey)
          portalOwners.set(portalKey, this);
        nativeIslandsRuntime.registerIsland(this);
        if (!nativeIslandsRuntime.available) {
          this.presentation.showWeb();
          return;
        }
        this.activateNative();
      }
      disconnectedCallback() {
        if (this.placement.kind === "detached")
          return;
        if (this.placement.kind === "hosted") {
          const { host } = this.placement;
          this.placement = { kind: "detached" };
          this.removeAttribute("data-native-islands-hosted");
          host.hostedChildrenChanged(this);
          return;
        }
        const generation = ++this.disconnectGeneration;
        queueMicrotask(() => {
          var _a;
          if (generation !== this.disconnectGeneration || this.isConnected)
            return;
          const portalKey = this.portal;
          if (portalKey && portalOwners.get(portalKey) === this)
            portalOwners.delete(portalKey);
          this.mountGeneration += 1;
          this.placement = { kind: "detached" };
          this.lifecycle.transition({ type: "restarted" });
          this.failures.forget();
          this.nativeInactiveReason = null;
          (_a = this.firstFrameDeadline) === null || _a === void 0 ? void 0 : _a.cancel();
          this.observedStyleSnapshot = null;
          this.presentation.restoreWebPaint();
          this.stopListening();
          nativeIslandsRuntime.unregister(this);
        });
      }
      attributeChangedCallback(_name, oldValue, newValue) {
        if (!this.connected || oldValue === newValue)
          return;
        if (this.placement.kind === "hosted") {
          this.placement.host.hostedChildrenChanged(this);
          return;
        }
        nativeIslandsRuntime.refresh();
        this.propertiesChanged();
      }
      hostedIsland() {
        if (this.placement.kind !== "hosted")
          return null;
        return {
          element: this,
          nativeComponent: options.nativeComponent,
          properties: () => {
            var _a, _b;
            return (_b = (_a = handlers.getProperties) === null || _a === void 0 ? void 0 : _a.call(handlers, this)) !== null && _b !== void 0 ? _b : {};
          },
          dispatchNativeEvent: (event, detail) => {
            var _a;
            const domEvent = (_a = options.events) === null || _a === void 0 ? void 0 : _a[event];
            if (!domEvent)
              return false;
            this.dispatchEvent(new CustomEvent(domEvent, { bubbles: true, composed: true, detail }));
            return true;
          }
        };
      }
      hostedChildrenChanged(child) {
        noteHostedChange(this, child !== null && child !== void 0 ? child : null);
        if (this.placement.kind === "native")
          this.scheduleUpdate(false);
      }
      onTransportAvailable() {
        if (this.placement.kind !== "web" || this.failed)
          return;
        if (this.becomeHosted()) {
          nativeIslandsRuntime.unregister(this);
          return;
        }
        this.activateNative();
        nativeIslandsRuntime.refresh();
      }
      failNative(reason, instance) {
        var _a;
        if (instance !== void 0 && instance !== this.lifecycle.instance)
          return;
        if (!this.lifecycle.transition({ type: "failed" }))
          return;
        (_a = this.firstFrameDeadline) === null || _a === void 0 ? void 0 : _a.cancel();
        if (this.placement.kind === "native")
          this.placement = { kind: "web" };
        this.failures.retry = null;
        this.stopListening();
        this.presentation.removeAccessibility();
        this.reportError(reason);
      }
      nativeLayoutSent() {
        this.lifecycle.transition({ type: "sent" });
      }
      /** Native applied a layout that holds this island's view or not; holding, resolves once it is created. */
      nativeLayoutApplied(holds2) {
        var _a, _b;
        if (!this.lifecycle.transition({ type: "applied", holds: holds2 }))
          return holds2 ? this.creation : void 0;
        this.mountGeneration += 1;
        this.failures.retry = null;
        if (!holds2) {
          this.creation = void 0;
          (_a = this.firstFrameDeadline) === null || _a === void 0 ? void 0 : _a.cancel();
          if (firstFrame && this.connected)
            this.presentation.showWeb();
          return;
        }
        if (this.placement.kind !== "native")
          return;
        if (!this.drawn) {
          (_b = this.firstFrameDeadline) === null || _b === void 0 ? void 0 : _b.rearm();
          this.presentation.showWeb();
        }
        return this.creation = this.send("create");
      }
      nativeReset() {
        var _a;
        if (!this.lifecycle.transition({ type: "reset" }))
          return;
        this.mountGeneration += 1;
        this.creation = void 0;
        this.failures.retry = null;
        (_a = this.firstFrameDeadline) === null || _a === void 0 ? void 0 : _a.cancel();
        if (firstFrame && this.connected)
          this.presentation.showWeb();
      }
      /** Planned: shown natively (null), or held out for `reason` with the web implementation showing. */
      setNativeInactive(reason) {
        const retry = this.lifecycle.holdsView ? this.failures.retry : null;
        if (retry) {
          this.failures.retry = null;
          void this.send(retry);
        }
        if (this.nativeInactiveReason === reason)
          return;
        this.nativeInactiveReason = reason;
        if (reason === null) {
          this.removeAttribute("data-native-islands-inactive");
          if (this.placement.kind === "native")
            this.presentNative();
        } else {
          this.setAttribute("data-native-islands-inactive", "");
          this.presentation.showWeb();
        }
      }
      reconcileObservedStyles() {
        if (!this.connected || observedStyles.length === 0)
          return;
        const next = this.readObservedStyles();
        const previous = this.observedStyleSnapshot;
        this.observedStyleSnapshot = next;
        if (previous !== null && next !== previous)
          this.propertiesChanged();
      }
      /** Hands the view of the island holding this one's portal key over to this one. */
      adoptPortalView() {
        const portalKey = this.portal;
        if (!portalKey)
          return;
        const donor = portalOwners.get(portalKey);
        if (!donor || donor === this || donor.portal !== portalKey || !donor.lifecycle.holdsView)
          return;
        donor.surrenderView(this);
      }
      surrenderView(recipient) {
        var _a;
        this.mountGeneration += 1;
        (_a = this.firstFrameDeadline) === null || _a === void 0 ? void 0 : _a.cancel();
        this.stopListening();
        this.presentation.restoreWebPaint();
        recipient._islandId = this._islandId;
        recipient.lifecycle.state = this.lifecycle.state;
        recipient.lifecycle.instance = this.lifecycle.instance;
        this._islandId = nextIslandId();
        this.lifecycle.state = "pending";
        this.lifecycle.instance = 1;
        if (!this.isConnected) {
          this.placement = { kind: "detached" };
          nativeIslandsRuntime.unregister(this);
          return;
        }
        this.placement = { kind: "web" };
        this.activateNative();
      }
      /** Hands this island to the hosting island it sits in, if there is one. */
      becomeHosted() {
        const host = islandHostOf(this);
        if (!host)
          return false;
        this.placement = { kind: "hosted", host };
        this.setAttribute("data-native-islands-hosted", "");
        host.hostedChildrenChanged(this);
        return true;
      }
      activateNative() {
        var _a;
        if (this.placement.kind !== "web" || this.failed || !nativeIslandsRuntime.available)
          return;
        this.placement = { kind: "native" };
        if (this.drawn)
          this.presentation.showNative();
        else
          this.presentation.showWeb();
        this.listenToNative();
        if (this.lifecycle.holdsView)
          void this.send("create");
        else
          (_a = handlers.getProperties) === null || _a === void 0 ? void 0 : _a.call(handlers, this);
      }
      presentNative() {
        if (this.drawn)
          this.presentation.showNative();
      }
      listenToNative() {
        var _a;
        const listen = (event, callback) => {
          this.eventDisposers.push(nativeIslandsRuntime.listen(event, callback, this.islandId));
        };
        if (firstFrame)
          listen(firstFrame.event, (event) => this.firstFrameDrawn(event.instance));
        for (const [nativeEvent, domEvent] of Object.entries((_a = options.events) !== null && _a !== void 0 ? _a : {})) {
          listen(nativeEvent, (event) => {
            if (typeof event.instance === "number" && event.instance !== this.lifecycle.instance)
              return;
            const detail = Object.assign({}, event);
            delete detail.island;
            delete detail.instance;
            this.dispatchEvent(new CustomEvent(domEvent, { bubbles: true, composed: true, detail }));
          });
        }
      }
      firstFrameDrawn(instance) {
        var _a, _b;
        if (!this.connected || !this.lifecycle.transition({ type: "drawn", instance }))
          return;
        const late = (_b = (_a = this.firstFrameDeadline) === null || _a === void 0 ? void 0 : _a.drawn()) !== null && _b !== void 0 ? _b : false;
        if (late && this.failures.retry === null)
          this.removeAttribute("data-native-islands-error");
        if (this.nativeInactiveReason === null)
          this.presentNative();
        nativeIslandsRuntime.refresh();
      }
      stopListening() {
        for (const dispose of this.eventDisposers.splice(0))
          dispose();
      }
      reportError(reason, code) {
        this.setAttribute("data-native-islands-error", "");
        nativeIslandsRuntime.refresh();
        this.dispatchEvent(new CustomEvent("nativeislanderror", {
          bubbles: true,
          composed: true,
          detail: code ? { reason, code } : { reason }
        }));
      }
      propertiesChanged() {
        if (this.placement.kind === "native")
          this.scheduleUpdate();
        else if (!nativeIslandsRuntime.available)
          this.presentation.showWeb();
      }
      readObservedStyles() {
        const style = computedStyle(this);
        return JSON.stringify(observedStyles.map((property) => style.getPropertyValue(property)));
      }
      async send(command) {
        var _a, _b, _c;
        const generation = this.mountGeneration;
        try {
          if (observedStyles.length > 0)
            this.observedStyleSnapshot = this.readObservedStyles();
          const properties = (_a = handlers.getProperties) === null || _a === void 0 ? void 0 : _a.call(handlers, this, { command });
          if (!this.drawn)
            (_b = this.firstFrameDeadline) === null || _b === void 0 ? void 0 : _b.start(() => {
              var _a2;
              return ((_a2 = handlers.firstFrameStartWhen) === null || _a2 === void 0 ? void 0 : _a2.call(handlers, this)) !== false;
            });
          await nativeIslandsRuntime.command(this.islandId, options.nativeComponent, command, properties, command === "create" ? this.lifecycle.instance : void 0);
        } catch (error) {
          if (!this.connected || generation !== this.mountGeneration || this.failed)
            return;
          const reason = error instanceof Error ? error.message : "Native command failed.";
          if (this.failures.record(command))
            this.failNative(reason);
          else
            this.reportError(reason);
          return;
        }
        const clean = generation === this.mountGeneration && !this.failed && this.failures.retry === null && !((_c = this.firstFrameDeadline) === null || _c === void 0 ? void 0 : _c.timedOut);
        if (clean)
          this.removeAttribute("data-native-islands-error");
      }
      /** Sends the island's properties once this task is done, however many changed in it. */
      scheduleUpdate(refreshAccessibility = true) {
        if (this.updateScheduled)
          return;
        this.updateScheduled = true;
        const commandGeneration = definitionState.commandGeneration;
        queueMicrotask(() => {
          this.updateScheduled = false;
          if (!this.connected || this.failed || !nativeIslandsRuntime.available || definitionState.commandsSuspended || commandGeneration !== definitionState.commandGeneration) {
            return;
          }
          if (refreshAccessibility && this.drawn)
            this.presentation.refreshAccessibility();
          if (this.lifecycle.holdsView)
            void this.send("update");
        });
      }
    }
    for (const attribute of observedAttributes) {
      if (attribute in DefinedNativeIsland.prototype)
        continue;
      reflectedAttributes.add(attribute);
      Object.defineProperty(DefinedNativeIsland.prototype, attribute, {
        configurable: true,
        enumerable: true,
        get() {
          return this.getAttribute(attribute);
        },
        set(value) {
          if (value === null || value === void 0)
            this.removeAttribute(attribute);
          else
            this.setAttribute(attribute, String(value));
        }
      });
    }
    customElements.define(options.tagName, DefinedNativeIsland);
    return DefinedNativeIsland;
  }
  var ANDROID_DIRECT_CHANNELS = /* @__PURE__ */ new WeakMap();
  function parseJson(text) {
    try {
      return JSON.parse(text);
    } catch (_a) {
      return null;
    }
  }
  function nativeError(reported, fallbackMessage) {
    const message = typeof (reported === null || reported === void 0 ? void 0 : reported.message) === "string" ? reported.message : fallbackMessage;
    return Object.assign(new Error(message), { code: typeof (reported === null || reported === void 0 ? void 0 : reported.code) === "string" ? reported.code : void 0 });
  }
  function androidDirectState(listener) {
    const existing = ANDROID_DIRECT_CHANNELS.get(listener);
    if (existing)
      return existing;
    const state = { nextId: 0, queue: [], timer: null, pending: /* @__PURE__ */ new Map() };
    ANDROID_DIRECT_CHANNELS.set(listener, state);
    listener.addEventListener("message", (event) => {
      var _a;
      const parsed = parseJson(String((_a = event.data) !== null && _a !== void 0 ? _a : ""));
      if (typeof (parsed === null || parsed === void 0 ? void 0 : parsed.id) !== "number")
        return;
      const entry = state.pending.get(parsed.id);
      if (!entry)
        return;
      state.pending.delete(parsed.id);
      if (parsed.error)
        entry.reject(nativeError(parsed.error, "Native Islands command failed."));
      else
        entry.resolve(parsed.result);
    });
    return state;
  }
  function asError(error) {
    return error instanceof Error ? error : new Error(String(error));
  }
  function androidDirectChannel(channel) {
    const state = androidDirectState(channel);
    const post = (id, message) => {
      try {
        channel.postMessage(message);
      } catch (error) {
        const pending = state.pending.get(id);
        state.pending.delete(id);
        pending === null || pending === void 0 ? void 0 : pending.reject(asError(error));
      }
    };
    return (operation, payload) => new Promise((resolve, reject) => {
      var _a;
      const id = ++state.nextId;
      state.pending.set(id, { resolve, reject });
      const message = JSON.stringify({ id, operation, payload });
      const layout = operation === "applyLayout" ? payload : null;
      const deferUntilCommit = layout !== null && Array.isArray(layout.order) && layout.order.length === 0 && Array.isArray(layout.components) && layout.components.length > 0;
      if (!deferUntilCommit && state.timer === null) {
        post(id, message);
        return;
      }
      state.queue.push({ id, message });
      (_a = state.timer) !== null && _a !== void 0 ? _a : state.timer = setTimeout(() => {
        state.timer = null;
        for (const item of state.queue.splice(0))
          post(item.id, item.message);
      }, 0);
    });
  }
  function webkitDirectChannel(handler) {
    return async (operation, payload) => {
      try {
        return await handler.postMessage(JSON.stringify({ operation, payload }));
      } catch (error) {
        const text = error instanceof Error ? error.message : String(error);
        throw nativeError(parseJson(text), text);
      }
    };
  }
  function directChannel(pluginName, platform = "ios") {
    var _a, _b;
    if (platform === "android") {
      const listener = globalThis[`nativeIslandsDirect_${pluginName}`];
      if (typeof (listener === null || listener === void 0 ? void 0 : listener.postMessage) !== "function" || typeof listener.addEventListener !== "function")
        return null;
      return androidDirectChannel(listener);
    }
    const handler = (_b = (_a = globalThis.webkit) === null || _a === void 0 ? void 0 : _a.messageHandlers) === null || _b === void 0 ? void 0 : _b[`ni.${pluginName}`];
    return typeof (handler === null || handler === void 0 ? void 0 : handler.postMessage) === "function" ? webkitDirectChannel(handler) : null;
  }
  var DEFAULT_METHODS = {
    applyLayout: "applyLayout",
    applyScrollOffsets: "applyScrollOffsets",
    command: "command",
    reset: "reset"
  };
  var REGISTERED_PLUGIN_PROXIES = globalSingleton("capacitor-proxies/v1", () => /* @__PURE__ */ new Map());
  function pluginProxy(options) {
    if (options.plugin)
      return options.plugin;
    const existing = REGISTERED_PLUGIN_PROXIES.get(options.pluginName);
    if (existing)
      return existing;
    const plugin = registerPlugin(options.pluginName);
    REGISTERED_PLUGIN_PROXIES.set(options.pluginName, plugin);
    return plugin;
  }
  function createCapacitorTransport(options) {
    const methods = Object.assign(Object.assign({}, DEFAULT_METHODS), options.methods);
    const plugin = pluginProxy(options);
    const platform = Capacitor.getPlatform();
    let resetBarrier = Promise.resolve();
    const available = Capacitor.isNativePlatform() && (options.platforms === void 0 || options.platforms.includes(platform)) && Capacitor.isPluginAvailable(options.pluginName);
    async function invokeForResult(methodName, payload) {
      const method = plugin[methodName];
      if (typeof method !== "function") {
        throw new TypeError(`Capacitor plugin "${options.pluginName}" does not implement ${methodName}().`);
      }
      return await method.call(plugin, payload);
    }
    const findDirect = () => available && (platform === "ios" || platform === "android") ? directChannel(options.pluginName, platform) : null;
    const direct = findDirect();
    const resolveDirect = () => direct !== null && direct !== void 0 ? direct : findDirect();
    let bridged = Promise.resolve();
    function send(operation, payload) {
      return resetBarrier.then(() => {
        const channel = resolveDirect();
        if (channel)
          return bridged.then(() => channel(operation, payload));
        const call = invokeForResult(methods[operation], payload);
        bridged = call.catch(() => void 0);
        return call;
      });
    }
    return {
      available,
      innerScrollMode: platform === "ios" ? "native" : platform === "android" ? "bridge" : "unsupported",
      scrollChannel: options.pluginName,
      ordered: true,
      applyLayout(payload) {
        return send("applyLayout", payload);
      },
      applyScrollOffsets(payload) {
        return resetBarrier.then(() => invokeForResult(methods.applyScrollOffsets, payload)).then(() => void 0);
      },
      command(request) {
        return send("command", request).then(() => void 0);
      },
      // A reset reaches native after any earlier one, so it does not wait for an earlier answer, which a
      // page frozen in the back/forward cache never gets.
      reset() {
        const started = invokeForResult(methods.reset, {});
        resetBarrier = started.then(() => void 0, () => void 0);
        return started;
      },
      on(eventName, listener) {
        var _a;
        let active = true;
        let remove;
        const nativeEventName = `${(_a = options.eventPrefix) !== null && _a !== void 0 ? _a : ""}${eventName}`;
        void plugin.addListener(nativeEventName, (event) => {
          if (active)
            listener(event);
        }).then((handle) => {
          remove = () => handle.remove();
          if (!active)
            return handle.remove();
        }).catch(() => void 0);
        return () => {
          if (!active)
            return;
          active = false;
          if (remove)
            void remove().catch(() => void 0);
        };
      }
    };
  }
  var TEXT_TYPES = [
    "use-precise-location",
    "share-precise-location",
    "near-my-precise-location",
    "near-your-precise-location",
    "precise-location",
    "none"
  ];
  var STYLE_PROPERTIES = {
    backgroundColor: "background-color",
    textColor: "color",
    iconTint: "--os-location-button-icon-color",
    strokeColor: "border-top-color",
    strokeWidth: "border-top-width"
  };
  var OBSERVED_ATTRIBUTES = ["text-type", "maximum-age", "timeout", "enable-location-fallback"];
  var OBSERVED_STYLES = [
    STYLE_PROPERTIES.backgroundColor,
    STYLE_PROPERTIES.textColor,
    STYLE_PROPERTIES.iconTint,
    STYLE_PROPERTIES.strokeColor,
    STYLE_PROPERTIES.strokeWidth,
    "border-top-left-radius"
  ];
  var HEX_COLOR = /^#[0-9A-Fa-f]{6}$/;
  var RGB_COLOR = /^rgba?\((.+)\)$/;
  function textType(element) {
    var _a;
    const value = (_a = element.getAttribute("text-type")) !== null && _a !== void 0 ? _a : "use-precise-location";
    return TEXT_TYPES.includes(value) ? value : "use-precise-location";
  }
  function colorStyle(style, name, fallback) {
    var _a;
    const value = style.getPropertyValue(name).trim();
    if (HEX_COLOR.test(value))
      return value.toUpperCase();
    const match = value.match(RGB_COLOR);
    if (!match)
      return fallback;
    const channels = (_a = match[1].match(/\d+(?:\.\d+)?/g)) === null || _a === void 0 ? void 0 : _a.map(Number);
    if (!channels || channels.length < 3 || channels.slice(0, 3).some((channel) => channel < 0 || channel > 255)) {
      return fallback;
    }
    if (channels.length > 3 && channels[3] < 1)
      return fallback;
    return `#${channels.slice(0, 3).map((channel) => Math.round(channel).toString(16).padStart(2, "0")).join("").toUpperCase()}`;
  }
  function pixelStyle(style, name, minimum, maximum, fallback) {
    const value = style.getPropertyValue(name).trim();
    if (!value.endsWith("px"))
      return fallback;
    const number = Number.parseFloat(value);
    return Number.isFinite(number) && number >= minimum && number <= maximum ? number : fallback;
  }
  function nonNegativeIntegerAttribute(element, name, fallback, minimum = 0) {
    const value = element.getAttribute(name);
    if (value === null)
      return fallback;
    const number = Number.parseInt(value, 10);
    return Number.isFinite(number) && number >= minimum ? number : fallback;
  }
  function booleanAttribute(element, name, fallback) {
    const value = element.getAttribute(name);
    if (value === null)
      return fallback;
    if (value === "true")
      return true;
    if (value === "false")
      return false;
    return fallback;
  }
  var installedStyleRoots = /* @__PURE__ */ new WeakSet();
  function styleRootFor(element) {
    const root = element.getRootNode();
    return root instanceof ShadowRoot ? root : document;
  }
  function installStyles(root = document) {
    if (installedStyleRoots.has(root))
      return;
    installedStyleRoots.add(root);
    if (root.querySelector("style[data-os-location-button]"))
      return;
    const style = document.createElement("style");
    style.dataset.osLocationButton = "";
    style.textContent = `
    :where(os-location-button) {
      display: inline-block;
      inline-size: 100%;
      min-inline-size: 3rem;
      block-size: 3rem;
      min-block-size: 3rem;
      max-block-size: 136px;
      box-sizing: border-box;
      overflow: hidden;
      border: 0 solid #000000;
      border-radius: 16px;
      background-color: #0b57d0;
      color: #ffffff;
    }

    :where(os-location-button[data-native-islands-fallback]) {
      background-clip: text !important;
      border-image-source: linear-gradient(transparent, transparent) !important;
      border-image-slice: 1 !important;
    }
  `;
    if (root instanceof ShadowRoot) {
      root.append(style);
      return;
    }
    if (document.head) {
      document.head.append(style);
      return;
    }
    document.addEventListener("DOMContentLoaded", () => {
      var _a;
      if (!document.querySelector("style[data-os-location-button]")) {
        (_a = document.head) === null || _a === void 0 ? void 0 : _a.append(style);
      }
    }, { once: true });
  }
  function registerLocationButton(protectedSurface) {
    if (typeof document === "undefined" || typeof HTMLElement === "undefined" || typeof customElements === "undefined" || customElements.get("os-location-button")) {
      return;
    }
    defineNativeIsland({
      tagName: "os-location-button",
      nativeComponent: "os.locationButton",
      isInteractive: true,
      accessibility: "native",
      requiresUnobscuredSurface: protectedSurface,
      supportsProtectedSurfaceClip: protectedSurface,
      observedAttributes: OBSERVED_ATTRIBUTES,
      observedStyles: OBSERVED_STYLES,
      getProperties: (element) => {
        installStyles(styleRootFor(element));
        const style = getComputedStyle(element);
        const cornerRadius = pixelStyle(style, "border-top-left-radius", 0, 68, 16);
        const textColor = colorStyle(style, STYLE_PROPERTIES.textColor, "#FFFFFF");
        return {
          textType: textType(element),
          backgroundColor: colorStyle(style, STYLE_PROPERTIES.backgroundColor, "#0B57D0"),
          textColor,
          iconTint: colorStyle(style, STYLE_PROPERTIES.iconTint, textColor),
          strokeColor: colorStyle(style, STYLE_PROPERTIES.strokeColor, "#000000"),
          cornerRadius,
          strokeWidth: pixelStyle(style, STYLE_PROPERTIES.strokeWidth, 0, 3, 0),
          maximumAge: nonNegativeIntegerAttribute(element, "maximum-age", 0),
          timeout: nonNegativeIntegerAttribute(element, "timeout", 1e4, 1),
          enableLocationFallback: booleanAttribute(element, "enable-location-fallback", true)
        };
      },
      renderFallback: () => void 0,
      events: {
        grant: "location-grant",
        position: "location-position",
        buttonError: "location-error"
      }
    });
  }
  function defineHiddenLocationButton() {
    if (typeof customElements === "undefined" || typeof HTMLElement === "undefined")
      return;
    if (customElements.get("os-location-button"))
      return;
    customElements.define("os-location-button", class extends HTMLElement {
      connectedCallback() {
        this.style.setProperty("display", "none", "important");
      }
    });
  }
  function registerLocationButtonElement(geolocationPlugin) {
    if (Capacitor.getPlatform() !== "android") {
      defineHiddenLocationButton();
      return;
    }
    const dedicatedNativeIslands = Capacitor.isPluginAvailable("NativeIslands");
    initializeNativeIslands(createCapacitorTransport(dedicatedNativeIslands ? {
      pluginName: "NativeIslands",
      platforms: ["android"]
    } : {
      pluginName: "Geolocation",
      plugin: geolocationPlugin,
      methods: {
        applyLayout: "nativeIslandsApplyLayout",
        applyScrollOffsets: "nativeIslandsApplyScrollOffsets",
        command: "nativeIslandsCommand",
        reset: "nativeIslandsReset"
      },
      eventPrefix: "nativeIslands:",
      platforms: ["android"]
    }), {
      identity: dedicatedNativeIslands ? "@capacitor/native-islands" : "@capacitor/geolocation/location-button",
      priority: dedicatedNativeIslands ? NATIVE_ISLANDS_TRANSPORT_PRIORITY.dedicated : NATIVE_ISLANDS_TRANSPORT_PRIORITY.carrier
    });
    void geolocationPlugin.getLocationButtonState().then(
      ({ state }) => {
        installStyles();
        registerLocationButton(state === "system");
      },
      // The native side can't tell, for example an older native binary that doesn't have the method: treat it as
      // unavailable instead of leaving an unhandled rejection and an undefined element.
      defineHiddenLocationButton
    );
  }

  // node_modules/@capacitor/geolocation/dist/esm/index.js
  var Geolocation2 = registerPlugin("Geolocation", {
    web: () => Promise.resolve().then(() => (init_web(), web_exports)).then((m) => new m.GeolocationWeb())
  });
  registerLocationButtonElement(Geolocation2);
  f();

  // node_modules/@capacitor-community/admob/dist/esm/index.js
  init_dist();

  // node_modules/@capacitor-community/admob/dist/esm/native-ads/native-ad-feed.js
  init_dist();

  // node_modules/@webview-native-ui/engine/dist/projection/styles.js
  var hidden = ":is([data-native-ui-snapshot-source], [data-native-ui-snapshot-prepared], [data-native-ui-snapshot-content])";
  var snapshotStyles = `
@layer native-ui-projection {
${hidden}, ${hidden} *, ${hidden}::part(native) { visibility: hidden !important; }
${hidden}::before, ${hidden}::after,
${hidden} *::before, ${hidden} *::after {
  visibility: hidden !important;
}
}
[data-native-ui-snapshot-visible][data-native-ui-snapshot-positioned] { position:relative!important; }
`;

  // node_modules/@capacitor-community/admob/dist/esm/native-ads/native-ad-template.enum.js
  var NativeAdTemplate;
  (function(NativeAdTemplate2) {
    NativeAdTemplate2["Small"] = "small";
    NativeAdTemplate2["Medium"] = "medium";
  })(NativeAdTemplate || (NativeAdTemplate = {}));

  // node_modules/@capacitor-community/admob/dist/esm/native-ads/native-ad-feed.js
  var bridge;
  var configureNativeAdBridge = (adMobBridge) => {
    bridge = adMobBridge;
  };

  // node_modules/@capacitor-community/admob/dist/esm/definitions.js
  var MaxAdContentRating;
  (function(MaxAdContentRating2) {
    MaxAdContentRating2["General"] = "General";
    MaxAdContentRating2["ParentalGuidance"] = "ParentalGuidance";
    MaxAdContentRating2["Teen"] = "Teen";
    MaxAdContentRating2["MatureAudience"] = "MatureAudience";
  })(MaxAdContentRating || (MaxAdContentRating = {}));

  // node_modules/@capacitor-community/admob/dist/esm/banner/banner-ad-plugin-events.enum.js
  var BannerAdPluginEvents;
  (function(BannerAdPluginEvents2) {
    BannerAdPluginEvents2["SizeChanged"] = "bannerAdSizeChanged";
    BannerAdPluginEvents2["Loaded"] = "bannerAdLoaded";
    BannerAdPluginEvents2["FailedToLoad"] = "bannerAdFailedToLoad";
    BannerAdPluginEvents2["Opened"] = "bannerAdOpened";
    BannerAdPluginEvents2["Closed"] = "bannerAdClosed";
    BannerAdPluginEvents2["AdImpression"] = "bannerAdImpression";
    BannerAdPluginEvents2["AdPaid"] = "bannerAdPaid";
  })(BannerAdPluginEvents || (BannerAdPluginEvents = {}));

  // node_modules/@capacitor-community/admob/dist/esm/banner/banner-ad-position.enum.js
  var BannerAdPosition;
  (function(BannerAdPosition2) {
    BannerAdPosition2["TOP_CENTER"] = "TOP_CENTER";
    BannerAdPosition2["CENTER"] = "CENTER";
    BannerAdPosition2["BOTTOM_CENTER"] = "BOTTOM_CENTER";
  })(BannerAdPosition || (BannerAdPosition = {}));

  // node_modules/@capacitor-community/admob/dist/esm/banner/banner-ad-size.enum.js
  var BannerAdSize;
  (function(BannerAdSize2) {
    BannerAdSize2["BANNER"] = "BANNER";
    BannerAdSize2["FULL_BANNER"] = "FULL_BANNER";
    BannerAdSize2["LARGE_BANNER"] = "LARGE_BANNER";
    BannerAdSize2["MEDIUM_RECTANGLE"] = "MEDIUM_RECTANGLE";
    BannerAdSize2["LEADERBOARD"] = "LEADERBOARD";
    BannerAdSize2["ADAPTIVE_BANNER"] = "ADAPTIVE_BANNER";
    BannerAdSize2["SMART_BANNER"] = "SMART_BANNER";
  })(BannerAdSize || (BannerAdSize = {}));

  // node_modules/@capacitor-community/admob/dist/esm/interstitial/interstitial-ad-plugin-events.enum.js
  var InterstitialAdPluginEvents;
  (function(InterstitialAdPluginEvents2) {
    InterstitialAdPluginEvents2["Loaded"] = "interstitialAdLoaded";
    InterstitialAdPluginEvents2["FailedToLoad"] = "interstitialAdFailedToLoad";
    InterstitialAdPluginEvents2["Showed"] = "interstitialAdShowed";
    InterstitialAdPluginEvents2["FailedToShow"] = "interstitialAdFailedToShow";
    InterstitialAdPluginEvents2["Dismissed"] = "interstitialAdDismissed";
    InterstitialAdPluginEvents2["AdImpression"] = "interstitialAdImpression";
  })(InterstitialAdPluginEvents || (InterstitialAdPluginEvents = {}));

  // node_modules/@capacitor-community/admob/dist/esm/reward-interstitial/reward-interstitial-ad-plugin-events.enum.js
  var RewardInterstitialAdPluginEvents;
  (function(RewardInterstitialAdPluginEvents2) {
    RewardInterstitialAdPluginEvents2["Loaded"] = "onRewardedInterstitialAdLoaded";
    RewardInterstitialAdPluginEvents2["FailedToLoad"] = "onRewardedInterstitialAdFailedToLoad";
    RewardInterstitialAdPluginEvents2["Showed"] = "onRewardedInterstitialAdShowed";
    RewardInterstitialAdPluginEvents2["FailedToShow"] = "onRewardedInterstitialAdFailedToShow";
    RewardInterstitialAdPluginEvents2["Dismissed"] = "onRewardedInterstitialAdDismissed";
    RewardInterstitialAdPluginEvents2["Rewarded"] = "onRewardedInterstitialAdReward";
    RewardInterstitialAdPluginEvents2["AdImpression"] = "onRewardedInterstitialAdImpression";
  })(RewardInterstitialAdPluginEvents || (RewardInterstitialAdPluginEvents = {}));

  // node_modules/@capacitor-community/admob/dist/esm/reward/reward-ad-plugin-events.enum.js
  var RewardAdPluginEvents;
  (function(RewardAdPluginEvents2) {
    RewardAdPluginEvents2["adClicked"] = "onRewardedVideoAdClicked";
    RewardAdPluginEvents2["Loaded"] = "onRewardedVideoAdLoaded";
    RewardAdPluginEvents2["FailedToLoad"] = "onRewardedVideoAdFailedToLoad";
    RewardAdPluginEvents2["Showed"] = "onRewardedVideoAdShowed";
    RewardAdPluginEvents2["FailedToShow"] = "onRewardedVideoAdFailedToShow";
    RewardAdPluginEvents2["Dismissed"] = "onRewardedVideoAdDismissed";
    RewardAdPluginEvents2["Rewarded"] = "onRewardedVideoAdReward";
    RewardAdPluginEvents2["AdImpression"] = "onRewardedVideoAdImpression";
  })(RewardAdPluginEvents || (RewardAdPluginEvents = {}));

  // node_modules/@capacitor-community/admob/dist/esm/consent/index.js
  init_consent_status_enum();

  // node_modules/@capacitor-community/admob/dist/esm/consent/consent-debug-geography.enum.js
  var AdmobConsentDebugGeography;
  (function(AdmobConsentDebugGeography2) {
    AdmobConsentDebugGeography2[AdmobConsentDebugGeography2["DISABLED"] = 0] = "DISABLED";
    AdmobConsentDebugGeography2[AdmobConsentDebugGeography2["EEA"] = 1] = "EEA";
    AdmobConsentDebugGeography2[AdmobConsentDebugGeography2["NOT_EEA"] = 2] = "NOT_EEA";
    AdmobConsentDebugGeography2[AdmobConsentDebugGeography2["US"] = 3] = "US";
    AdmobConsentDebugGeography2[AdmobConsentDebugGeography2["OTHER"] = 4] = "OTHER";
  })(AdmobConsentDebugGeography || (AdmobConsentDebugGeography = {}));

  // node_modules/@capacitor-community/admob/dist/esm/shared/ad-mob-revenue-data.interface.js
  var AdValuePrecision;
  (function(AdValuePrecision2) {
    AdValuePrecision2[AdValuePrecision2["Unknown"] = 0] = "Unknown";
    AdValuePrecision2[AdValuePrecision2["Estimated"] = 1] = "Estimated";
    AdValuePrecision2[AdValuePrecision2["PublisherProvided"] = 2] = "PublisherProvided";
    AdValuePrecision2[AdValuePrecision2["Precise"] = 3] = "Precise";
  })(AdValuePrecision || (AdValuePrecision = {}));

  // node_modules/@capacitor-community/admob/dist/esm/app-open/app-open-ad-plugin-events.enum.js
  var AppOpenAdPluginEvents;
  (function(AppOpenAdPluginEvents2) {
    AppOpenAdPluginEvents2["Loaded"] = "appOpenAdLoaded";
    AppOpenAdPluginEvents2["FailedToLoad"] = "appOpenAdFailedToLoad";
    AppOpenAdPluginEvents2["Opened"] = "appOpenAdOpened";
    AppOpenAdPluginEvents2["Closed"] = "appOpenAdClosed";
    AppOpenAdPluginEvents2["FailedToShow"] = "appOpenAdFailedToShow";
    AppOpenAdPluginEvents2["AdImpression"] = "appOpenAdImpression";
  })(AppOpenAdPluginEvents || (AppOpenAdPluginEvents = {}));

  // node_modules/@capacitor-community/admob/dist/esm/native-ads/native-ad-plugin-events.enum.js
  var NativeAdPluginEvents;
  (function(NativeAdPluginEvents2) {
    NativeAdPluginEvents2["Loaded"] = "nativeAdLoaded";
    NativeAdPluginEvents2["FailedToLoad"] = "nativeAdFailedToLoad";
    NativeAdPluginEvents2["Clicked"] = "nativeAdClicked";
    NativeAdPluginEvents2["AdImpression"] = "nativeAdImpression";
    NativeAdPluginEvents2["Opened"] = "nativeAdOpened";
    NativeAdPluginEvents2["Closed"] = "nativeAdClosed";
    NativeAdPluginEvents2["AdPaid"] = "nativeAdPaid";
  })(NativeAdPluginEvents || (NativeAdPluginEvents = {}));

  // node_modules/@capacitor-community/admob/dist/esm/index.js
  var nativeAdBridge = registerPlugin("AdMob", {
    web: () => Promise.resolve().then(() => (init_web2(), web_exports2)).then((m) => new m.AdMobWeb())
  });
  var AdMob = nativeAdBridge;
  configureNativeAdBridge(nativeAdBridge);

  // src/app.js
  var yerler = [
    ["Muradiye Camii ve K\xFClliyesi", "\u015Eehzadeler", 38.6117, 27.4322],
    ["Sultan Camii ve K\xFClliyesi", "\u015Eehzadeler", 38.6127, 27.4288],
    ["Ulu Camii", "\u015Eehzadeler", 38.6096, 27.4262],
    ["A\u011Flayan Kaya (Niobe)", "Spil Da\u011F\u0131 etekleri", 38.6035, 27.4265],
    ["Sardes Antik Kenti", "Salihli", 38.488, 28.04],
    ["Thyateira Antik Kenti", "Akhisar", 38.92, 27.838],
    ["Aigai Antik Kenti", "Yunusemre", 38.8313, 27.1888],
    ["Philadelphia (St. Jean Kilisesi)", "Ala\u015Fehir", 38.35, 28.5186],
    ["Tarihi Kula evleri", "Kula", 38.5469, 28.6486]
  ].map(([ad, ilce, lat, lon]) => ({ ad, ilce, lat, lon }));
  var $ = (id) => document.getElementById(id);
  var harita = import_leaflet.default.map("harita").setView([38.62, 27.9], 9);
  import_leaflet.default.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",
    { maxZoom: 19, attribution: "Harita \xA9 Esri" }
  ).addTo(harita);
  var ben = null;
  var benIsaret = null;
  var km = (a, b) => import_leaflet.default.latLng(a).distanceTo(b) / 1e3;
  var yolUrl = (y) => `https://www.google.com/maps/dir/?api=1&destination=${y.lat},${y.lon}`;
  yerler.forEach((y) => {
    y.isaret = import_leaflet.default.circleMarker([y.lat, y.lon], { radius: 9, color: "#fff", weight: 2, fillColor: "#0d6e73", fillOpacity: 1 }).addTo(harita);
    y.isaret.bindPopup(() => `<b>${y.ad}</b><br>${y.ilce}${ben ? `<br>Ku\u015F u\xE7u\u015Fu ${km(ben, [y.lat, y.lon]).toFixed(1)} km` : ""}<br><a href="${yolUrl(y)}" target="_blank">Yol tarifi al</a>`);
  });
  function ciz() {
    const s2 = [...yerler];
    if (ben) s2.sort((a, b) => km(ben, [a.lat, a.lon]) - km(ben, [b.lat, b.lon]));
    $("liste").replaceChildren(...s2.map((y) => {
      const li = document.createElement("li");
      li.tabIndex = 0;
      li.innerHTML = `<div>${y.ad}<small>${y.ilce}</small></div><b class="km">${ben ? km(ben, [y.lat, y.lon]).toFixed(1) + " km" : ""}</b><a class="yol" href="${yolUrl(y)}" target="_blank">Yol tarifi</a>`;
      const sec = (e) => {
        if (e.target.closest("a")) return;
        harita.setView([y.lat, y.lon], 14);
        y.isaret.openPopup();
      };
      li.onclick = sec;
      li.onkeydown = (e) => {
        if (e.key === "Enter") sec(e);
      };
      return li;
    }));
  }
  function konumAyarla(p, metin) {
    ben = p;
    if (benIsaret) benIsaret.setLatLng(p);
    else benIsaret = import_leaflet.default.circleMarker(p, { radius: 8, color: "#fff", weight: 3, fillColor: "#d1345b", fillOpacity: 1 }).addTo(harita).bindTooltip("Buradas\u0131n");
    $("durum").textContent = metin + " Liste en yak\u0131ndan uza\u011Fa s\u0131raland\u0131 (ku\u015F u\xE7u\u015Fu).";
    ciz();
  }
  var hata = "Konum al\u0131namad\u0131. \u0130zni kontrol et ya da haritada bulundu\u011Fun noktaya dokun.";
  $("konum").onclick = async () => {
    $("durum").textContent = "Konum al\u0131n\u0131yor\u2026";
    try {
      const r = await Geolocation2.getCurrentPosition({ enableHighAccuracy: true, timeout: 1e4 });
      const p = [r.coords.latitude, r.coords.longitude];
      konumAyarla(p, "Konumun al\u0131nd\u0131.");
      harita.setView(p, 11);
    } catch (e) {
      $("durum").textContent = hata;
    }
  };
  harita.on("click", (e) => konumAyarla([e.latlng.lat, e.latlng.lng], "Se\xE7ti\u011Fin nokta kullan\u0131l\u0131yor."));
  ciz();
  var TEST = true;
  var BANNER_ID = "ca-app-pub-3940256099942544/6300978111";
  async function reklam() {
    try {
      await AdMob.initialize();
      let izin = await AdMob.requestConsentInfo();
      if (izin.isConsentFormAvailable && izin.status === AdmobConsentStatus.REQUIRED) izin = await AdMob.showConsentForm();
      if (izin.canRequestAds === false) return;
      await AdMob.addListener(BannerAdPluginEvents.SizeChanged, (s2) => {
        document.documentElement.style.setProperty("--reklam", s2.height + "px");
        harita.invalidateSize();
      });
      await AdMob.showBanner({ adId: BANNER_ID, adSize: BannerAdSize.ADAPTIVE_BANNER, position: BannerAdPosition.BOTTOM_CENTER, isTesting: TEST });
    } catch (e) {
      console.warn("Reklam y\xFCklenemedi", e);
    }
  }
  reklam();
})();
/*! Bundled license information:

leaflet/dist/leaflet-src.js:
  (* @preserve
   * Leaflet 1.9.4, a JS library for interactive maps. https://leafletjs.com
   * (c) 2010-2023 Vladimir Agafonkin, (c) 2010-2011 CloudMade
   *)

@capacitor/core/dist/index.js:
  (*! Capacitor: https://capacitorjs.com/ - MIT License *)
*/
