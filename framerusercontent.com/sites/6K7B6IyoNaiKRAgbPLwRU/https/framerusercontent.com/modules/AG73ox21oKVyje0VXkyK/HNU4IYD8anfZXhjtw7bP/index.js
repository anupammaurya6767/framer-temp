function _define_property(obj, key, value) {
  if (key in obj) {
    Object.defineProperty(obj, key, {
      value: value,
      enumerable: true,
      configurable: true,
      writable: true,
    });
  } else {
    obj[key] = value;
  }
  return obj;
}
import {
  createElement,
  offset,
  visible,
  max,
  forEach,
} from "https://framerusercontent.com/modules/Gdw4PFaebBg7otYjbV0a/dcn7aXLoeairMqUE2xn1/util.js";
import { ServerSafeHTMLElement } from "https://framerusercontent.com/modules/OgWgndAFyvu2Uat4ngWh/46M5bSSTGskoeUN6XI4j/ssr.js";
import styles, {
  supportsMod,
  supportsLinear,
  dxVar,
  opacityDeltaVar,
  prefersReducedMotion,
  supportsAtProperty,
  widthDeltaVar,
  deltaVar,
} from "https://framerusercontent.com/modules/a9L165TciBHZyMGFIwtU/yEBIwtxcNyYOPf43vN85/styles.js";
export { prefersReducedMotion } from "https://framerusercontent.com/modules/a9L165TciBHZyMGFIwtU/yEBIwtxcNyYOPf43vN85/styles.js";
export { renderInnerHTML } from "https://framerusercontent.com/modules/OgWgndAFyvu2Uat4ngWh/46M5bSSTGskoeUN6XI4j/ssr.js";
export * from "https://framerusercontent.com/modules/nND5KreKFoT8ms7HKata/Vmif4IbMKvsbPZXwEHBz/formatter.js";
export {
  BROWSER,
  define,
} from "https://framerusercontent.com/modules/Gdw4PFaebBg7otYjbV0a/dcn7aXLoeairMqUE2xn1/util.js";
export const canAnimate = supportsMod && supportsLinear && supportsAtProperty;
let styleSheet; // This one is used internally for framework wrappers, and
// doesn't include things like attribute support:
export class NumberFlowLite extends ServerSafeHTMLElement {
  get animated() {
    return this._animated;
  }
  set animated(val) {
    var // Finish any in-flight animations (instead of cancel, which won't trigger their finish events):
      _this_shadowRoot;
    if (this.animated === val) return;
    this._animated = val;
    (_this_shadowRoot = this.shadowRoot) === null || _this_shadowRoot === void 0
      ? void 0
      : _this_shadowRoot.getAnimations().forEach((a) => a.finish());
  }
  set data(data) {
    if (data == null) {
      return;
    }
    const { pre, integer, fraction, post, value } = data; // Initialize if needed
    if (!this.created) {
      this._data = data; // This will overwrite the DSD if any:
      this.attachShadow({ mode: "open" }); // Add stylesheet
      if (
        typeof CSSStyleSheet !== "undefined" &&
        this.shadowRoot.adoptedStyleSheets
      ) {
        if (!styleSheet) {
          styleSheet = new CSSStyleSheet();
          styleSheet.replaceSync(styles);
        }
        this.shadowRoot.adoptedStyleSheets = [styleSheet];
      } else {
        const style = document.createElement("style");
        style.textContent = styles;
        this.shadowRoot.appendChild(style);
      }
      this._pre = new SymbolSection(this, pre, {
        justify: "right",
        part: "left",
      });
      this.shadowRoot.appendChild(this._pre.el);
      this._num = new Num(this, integer, fraction);
      this.shadowRoot.appendChild(this._num.el);
      this._post = new SymbolSection(this, post, {
        justify: "left",
        part: "right",
      });
      this.shadowRoot.appendChild(this._post.el);
    } else {
      const prev = this._data;
      this._data = data;
      this.computedTrend =
        typeof this.trend === "function"
          ? this.trend(prev.value, value)
          : this.trend;
      this.startingPos = undefined;
      if (this.computedTrend && this.continuous) {
        // Find the starting pos based on the parts, not the value,
        // to handle e.g. compact notation where value = 1000 and integer part = 1
        const prevNumber = prev.integer
          .concat(prev.fraction)
          .filter((p) => p.type === "integer" || p.type === "fraction");
        const number = data.integer
          .concat(data.fraction)
          .filter((p) => p.type === "integer" || p.type === "fraction");
        const firstChangedPrev = prevNumber.find(
          (pp) => !number.find((p) => p.pos === pp.pos && p.value === pp.value)
        );
        const firstChanged = number.find(
          (p) =>
            !prevNumber.find((pp) => p.pos === pp.pos && p.value === pp.value)
        );
        this.startingPos = max(
          firstChangedPrev === null || firstChangedPrev === void 0
            ? void 0
            : firstChangedPrev.pos,
          firstChanged === null || firstChanged === void 0
            ? void 0
            : firstChanged.pos
        );
      }
      this.computedAnimated =
        canAnimate &&
        this._animated &&
        (!this.respectMotionPreference ||
          !(prefersReducedMotion === null || prefersReducedMotion === void 0
            ? void 0
            : prefersReducedMotion.matches)) && // https://github.com/barvian/number-flow/issues/9
        visible(this);
      if (!this.manual) this.willUpdate();
      this._pre.update(pre);
      this._num.update({ integer, fraction });
      this._post.update(post);
      if (!this.manual) this.didUpdate();
    }
    this.created = true;
  }
  willUpdate() {
    // Not super safe to check animated here, b/c the prop may not have been updated yet:
    this._pre.willUpdate();
    this._num.willUpdate();
    this._post.willUpdate();
  }
  didUpdate() {
    // Safe to call this here because we know the animated prop is up-to-date
    if (!this.computedAnimated) return; // If we're already animating, cancel the previous animationsfinish event:
    if (this._abortAnimationsFinish) this._abortAnimationsFinish.abort();
    else this.dispatchEvent(new Event("animationsstart"));
    this._pre.didUpdate();
    this._num.didUpdate();
    this._post.didUpdate();
    const controller = new AbortController();
    Promise.all(this.shadowRoot.getAnimations().map((a) => a.finished)).then(
      () => {
        if (!controller.signal.aborted) {
          this.dispatchEvent(new Event("animationsfinish"));
          this._abortAnimationsFinish = undefined;
        }
      }
    );
    this._abortAnimationsFinish = controller;
  }
  constructor() {
    super();
    _define_property(this, "_animated", void 0);
    _define_property(this, "created", false);
    _define_property(this, "_pre", void 0);
    _define_property(this, "_num", void 0);
    _define_property(this, "_post", void 0);
    _define_property(this, "computedTrend", void 0);
    _define_property(this, "startingPos", void 0);
    _define_property(this, "computedAnimated", void 0);
    _define_property(this, "_data", void 0);
    _define_property(this, "manual", false);
    _define_property(this, "_abortAnimationsFinish", void 0);
    const { animated, ...props } = this.constructor.defaultProps;
    this._animated = this.computedAnimated = animated;
    Object.assign(this, props);
  }
}
/**
 * Use `private _private` properties instead of `#private` to avoid # polyfill and
 * reduce bundle size. Also, use `readonly` properties instead of getters to save on bundle
 * size, even though you have to do gross stuff like `(this as Mutable<...>)` until TS
 * supports e.g. https://github.com/microsoft/TypeScript/issues/37487
 */ _define_property(NumberFlowLite, "defaultProps", {
  transformTiming: {
    duration: 900, // Make sure to keep this minified:
    easing: `linear(0,.005,.019,.039,.066,.096,.129,.165,.202,.24,.278,.316,.354,.39,.426,.461,.494,.526,.557,.586,.614,.64,.665,.689,.711,.731,.751,.769,.786,.802,.817,.831,.844,.856,.867,.877,.887,.896,.904,.912,.919,.925,.931,.937,.942,.947,.951,.955,.959,.962,.965,.968,.971,.973,.976,.978,.98,.981,.983,.984,.986,.987,.988,.989,.99,.991,.992,.992,.993,.994,.994,.995,.995,.996,.996,.9963,.9967,.9969,.9972,.9975,.9977,.9979,.9981,.9982,.9984,.9985,.9987,.9988,.9989,1)`,
  },
  spinTiming: undefined,
  opacityTiming: { duration: 450, easing: "ease-out" },
  animated: true,
  trend: (oldValue, value) => Math.sign(value - oldValue),
  continuous: false,
  respectMotionPreference: true,
  digits: undefined,
});
class Num {
  willUpdate() {
    this._prevWidth = this.el.offsetWidth;
    this._prevLeft = this.el.getBoundingClientRect().left;
    this._integer.willUpdate();
    this._fraction.willUpdate();
  }
  update({ integer, fraction }) {
    this._integer.update(integer);
    this._fraction.update(fraction);
  }
  didUpdate() {
    const rect = this.el.getBoundingClientRect(); // Do this before starting to animate:
    this._integer.didUpdate();
    this._fraction.didUpdate();
    const dx = this._prevLeft - rect.left;
    const width = this.el.offsetWidth; // We convert scale to width delta in px to better handle interruptions and keep them in
    // sync with translations:
    const dWidth = this._prevWidth - width;
    this.el.style.setProperty("--width", String(width));
    this.el.animate(
      { [dxVar]: [`${dx}px`, "0px"], [widthDeltaVar]: [dWidth, 0] },
      { ...this.flow.transformTiming, composite: "accumulate" }
    );
  }
  constructor(flow, integer, fraction, { className, ...props } = {}) {
    _define_property(this, "flow", void 0);
    _define_property(this, "el", void 0);
    _define_property(this, "_inner", void 0);
    _define_property(this, "_integer", void 0);
    _define_property(this, "_fraction", void 0);
    _define_property(this, "_prevWidth", void 0);
    _define_property(this, "_prevLeft", void 0);
    this.flow = flow;
    this._integer = new NumberSection(flow, integer, {
      justify: "right",
      part: "integer",
    });
    this._fraction = new NumberSection(flow, fraction, {
      justify: "left",
      part: "fraction",
    });
    this._inner = createElement("span", { className: `number__inner` }, [
      this._integer.el,
      this._fraction.el,
    ]);
    this.el = createElement(
      "span",
      {
        ...props,
        part: "number",
        className: `number ${
          className !== null && className !== void 0 ? className : ""
        }`,
      },
      [this._inner]
    );
  }
}
class Section {
  addChar(part, { startDigitsAtZero = false, ...props } = {}) {
    const comp =
      part.type === "integer" || part.type === "fraction"
        ? new Digit(
            this,
            part.type,
            startDigitsAtZero ? 0 : part.value,
            part.pos,
            { ...props, onRemove: this.onCharRemove(part.key) }
          )
        : new Sym(this, part.type, part.value, {
            ...props,
            onRemove: this.onCharRemove(part.key),
          });
    this.children.set(part.key, comp);
    return comp;
  }
  unpop(char) {
    char.el.classList.remove("section__exiting");
    char.el.style.top = "";
    char.el.style[this.justify] = "";
  }
  pop(chars) {
    // Calculate offsets for removed before popping, to avoid layout thrashing:
    chars.forEach((char) => {
      char.el.style.top = `${char.el.offsetTop}px`;
      char.el.style[this.justify] = `${offset(char.el, this.justify)}px`;
    });
    chars.forEach((char) => {
      char.el.classList.add("section__exiting");
      char.present = false;
    });
  }
  addNewAndUpdateExisting(parts) {
    const added = new Map();
    const updated = new Map(); // Add new parts before any other updates, so we can save their position correctly:
    const reverse = this.justify === "left";
    const op = reverse ? "prepend" : "append";
    forEach(
      parts,
      (part) => {
        let comp; // Already exists/needs update, so set aside for now
        if (this.children.has(part.key)) {
          comp = this.children.get(part.key);
          updated.set(part, comp);
          this.unpop(comp);
          comp.present = true;
        } else {
          // New part
          comp = this.addChar(part, {
            startDigitsAtZero: true,
            animateIn: true,
          });
          added.set(part, comp);
        }
        this.el[op](comp.el);
      },
      { reverse }
    );
    if (this.flow.computedAnimated) {
      const rect = this.el.getBoundingClientRect(); // this should only cause a layout if there were added children
      added.forEach((comp) => {
        comp.willUpdate(rect);
      });
    } // Update added children to their initial value (we start them at 0)
    added.forEach((comp, part) => {
      comp.update(part.value);
    }); // Update any updated children
    updated.forEach((comp, part) => {
      comp.update(part.value);
    });
  }
  willUpdate() {
    const rect = this.el.getBoundingClientRect();
    this._prevOffset = rect[this.justify];
    this.children.forEach((comp) => comp.willUpdate(rect));
  }
  didUpdate() {
    const rect = this.el.getBoundingClientRect(); // Make sure to pass this in before starting to animate:
    this.children.forEach((comp) => comp.didUpdate(rect));
    const offset = rect[this.justify];
    const dx = this._prevOffset - offset; // Technically checking for children could get weird during multiple interruptions
    // but probably still worth it;
    if (dx && this.children.size)
      this.el.animate(
        { transform: [`translateX(${dx}px)`, "none"] },
        { ...this.flow.transformTiming, composite: "accumulate" }
      );
  }
  constructor(flow, parts, { justify, className, ...props }, children) {
    _define_property(this, "flow", void 0);
    _define_property(this, "el", void 0);
    _define_property(this, "justify", void 0); // All children in the DOM:
    _define_property(this, "children", void 0);
    _define_property(this, "onCharRemove", void 0);
    _define_property(this, "_prevOffset", void 0);
    this.flow = flow;
    this.children = new Map();
    this.onCharRemove = (key) => () => {
      this.children.delete(key);
    };
    this.justify = justify;
    const chars = parts.map((p) => this.addChar(p).el);
    this.el = createElement(
      "span",
      {
        ...props,
        className: `section section--justify-${justify} ${
          className !== null && className !== void 0 ? className : ""
        }`,
      },
      children ? children(chars) : chars
    );
  }
}
class NumberSection extends Section {
  update(parts) {
    const removed = new Map();
    this.children.forEach((comp, key) => {
      // Keep track of removed children:
      if (!parts.find((p) => p.key === key)) {
        removed.set(key, comp);
      } // Put everything back into the flow briefly, to recompute offsets:
      this.unpop(comp);
    });
    this.addNewAndUpdateExisting(parts); // Set all removed digits to 0, for mathematical correctness:
    removed.forEach((comp) => {
      if (comp instanceof Digit) comp.update(0);
    }); // Then end with them popped out again:
    this.pop(removed);
  }
}
class SymbolSection extends Section {
  update(parts) {
    const removed = new Map();
    this.children.forEach((comp, key) => {
      // Keep track of removed children:
      if (!parts.find((p) => p.key === key)) {
        removed.set(key, comp);
      }
    }); // Pop them, before any additions
    this.pop(removed);
    this.addNewAndUpdateExisting(parts);
  }
}
class AnimatePresence {
  get present() {
    return this._present;
  }
  set present(val) {
    if (this._present === val) return;
    this._present = val;
    if (!this.flow.computedAnimated) {
      if (!val) this._remove();
      return;
    }
    this.el.style.setProperty("--_number-flow-d-opacity", val ? "0" : "-.999");
    this.el.animate(
      { [opacityDeltaVar]: val ? [-0.9999, 0] : [0.999, 0] },
      { ...this.flow.opacityTiming, composite: "accumulate" }
    );
    if (val) this.flow.removeEventListener("animationsfinish", this._remove);
    else
      this.flow.addEventListener("animationsfinish", this._remove, {
        once: true,
      });
  }
  constructor(flow, el, { onRemove, animateIn = false } = {}) {
    _define_property(this, "flow", void 0);
    _define_property(this, "el", void 0);
    _define_property(this, "_present", void 0);
    _define_property(this, "_onRemove", void 0);
    _define_property(this, "_remove", void 0);
    this.flow = flow;
    this.el = el;
    this._present = true;
    this._remove = () => {
      var _this__onRemove, _this;
      this.el.remove();
      (_this__onRemove = (_this = this)._onRemove) === null ||
      _this__onRemove === void 0
        ? void 0
        : _this__onRemove.call(_this);
    };
    this.el.classList.add("animate-presence"); // This craziness is the only way I could figure out how to get the opacity
    // accumulation to work in all browsers. Accumulating -1 onto opacity directly
    // failed in both FF and Safari, and setting a delta to -1 still failed in FF
    if (this.flow.computedAnimated && animateIn) {
      this.el.animate(
        { [opacityDeltaVar]: [-0.9999, 0] },
        { ...this.flow.opacityTiming, composite: "accumulate" }
      );
    }
    this._onRemove = onRemove;
  }
}
class Char extends AnimatePresence {
  constructor(section, value, el, props) {
    super(section.flow, el, props);
    _define_property(this, "section", void 0);
    _define_property(this, "value", void 0);
    _define_property(this, "el", void 0);
    this.section = section;
    this.value = value;
    this.el = el;
  }
}
class Digit extends Char {
  willUpdate(parentRect) {
    const rect = this.el.getBoundingClientRect();
    this._prevValue = this.value;
    const prevOffset =
      rect[this.section.justify] - parentRect[this.section.justify];
    const halfWidth = rect.width / 2;
    this._prevCenter =
      this.section.justify === "left"
        ? prevOffset + halfWidth
        : prevOffset - halfWidth;
  }
  update(value) {
    var _this__numbers_this_value, _this__numbers_value;
    (_this__numbers_this_value = this._numbers[this.value]) === null ||
    _this__numbers_this_value === void 0
      ? void 0
      : _this__numbers_this_value.classList.remove("is-current");
    this.el.style.setProperty("--current", String(value));
    (_this__numbers_value = this._numbers[value]) === null ||
    _this__numbers_value === void 0
      ? void 0
      : _this__numbers_value.classList.add("is-current");
    this.value = value;
  }
  didUpdate(parentRect) {
    const rect = this.el.getBoundingClientRect();
    const offset =
      rect[this.section.justify] - parentRect[this.section.justify];
    const halfWidth = rect.width / 2;
    const center =
      this.section.justify === "left" ? offset + halfWidth : offset - halfWidth;
    const dx = this._prevCenter - center;
    if (dx)
      this.el.animate(
        { transform: [`translateX(${dx}px)`, "none"] },
        { ...this.flow.transformTiming, composite: "accumulate" }
      );
    const diff = this.diff;
    if (!diff) return;
    this.el.classList.add("is-spinning");
    var _this_flow_spinTiming;
    this.el.animate(
      { [deltaVar]: [-diff, 0] },
      {
        ...((_this_flow_spinTiming = this.flow.spinTiming) !== null &&
        _this_flow_spinTiming !== void 0
          ? _this_flow_spinTiming
          : this.flow.transformTiming),
        composite: "accumulate",
      }
    ); // Hoisting the callback out prevents duplicates:
    this.flow.addEventListener("animationsfinish", this._onAnimationsFinish, {
      once: true,
    });
  }
  get diff() {
    let trend = this.flow.computedTrend;
    const diff = this.value - this._prevValue; // Loop once if it's continuous:
    if (
      !diff &&
      this.flow.startingPos != null &&
      this.flow.startingPos >= this.pos
    ) {
      return (
        this._length * trend // trend must exist if there's a startingPos
      );
    } // Make it per-digit if no root trend:
    trend || (trend = Math.sign(diff)); // Loop around if need be:
    if (trend < 0 && this.value > this._prevValue)
      return this.value - this._length - this._prevValue;
    else if (trend > 0 && this.value < this._prevValue)
      return this._length - this._prevValue + this.value;
    return diff;
  }
  constructor(section, type, value, pos, props) {
    var _section_flow_digits_pos, _section_flow_digits;
    var _section_flow_digits_pos_max;
    const length =
      ((_section_flow_digits_pos_max =
        (_section_flow_digits = section.flow.digits) === null ||
        _section_flow_digits === void 0
          ? void 0
          : (_section_flow_digits_pos = _section_flow_digits[pos]) === null ||
            _section_flow_digits_pos === void 0
          ? void 0
          : _section_flow_digits_pos.max) !== null &&
      _section_flow_digits_pos_max !== void 0
        ? _section_flow_digits_pos_max
        : 9) + 1;
    const numbers = Array.from({ length }).map((_, i) => {
      const num = createElement(
        "span",
        { className: `digit__num${i === value ? " is-current" : ""}` },
        [document.createTextNode(String(i))]
      );
      num.style.setProperty("--n", String(i));
      return num;
    });
    const el = createElement(
      "span",
      { part: `digit ${type}-digit`, className: `digit` },
      numbers
    );
    el.style.setProperty("--current", String(value));
    el.style.setProperty("--length", String(length));
    super(section, value, el, props);
    _define_property(this, "pos", void 0);
    _define_property(this, "_numbers", void 0);
    _define_property(this, "_length", void 0);
    _define_property(this, "_prevValue", void 0); // Relative to parent:
    _define_property(this, "_prevCenter", void 0);
    _define_property(this, "_onAnimationsFinish", void 0);
    this.pos = pos;
    this._onAnimationsFinish = () => {
      this.el.classList.remove("is-spinning");
    };
    this._numbers = numbers;
    this._length = length;
  }
}
class Sym extends Char {
  willUpdate(parentRect) {
    if (this.type === "decimal") return; // decimal never needs animation b/c it's the first in a left aligned section and never moves
    const rect = this.el.getBoundingClientRect();
    this._prevOffset =
      rect[this.section.justify] - parentRect[this.section.justify];
  }
  update(value) {
    if (this.value !== value) {
      // Pop the current value:
      const current = this._children.get(this.value);
      current.present = false;
      current.el.classList.add("symbol__exiting"); // If we already have the new value and it hasn't finished removing, reclaim it:
      if (this._children.has(value)) {
        const prev = this._children.get(value);
        prev.present = true;
        prev.el.classList.remove("symbol__exiting");
      } else {
        // Otherwise, create a new one:
        const newVal = createElement("span", {
          className: "symbol__value",
          textContent: value,
        });
        this.el.appendChild(newVal);
        this._children.set(
          value,
          new AnimatePresence(this.flow, newVal, {
            animateIn: true,
            onRemove: this._onChildRemove(value),
          })
        );
      }
    }
    this.value = value;
  }
  didUpdate(parentRect) {
    if (this.type === "decimal") return;
    const rect = this.el.getBoundingClientRect();
    const offset =
      rect[this.section.justify] - parentRect[this.section.justify];
    const dx = this._prevOffset - offset;
    if (dx)
      this.el.animate(
        { transform: [`translateX(${dx}px)`, "none"] },
        { ...this.flow.transformTiming, composite: "accumulate" }
      );
  }
  constructor(section, type, value, props) {
    const val = createElement("span", {
      className: "symbol__value",
      textContent: value,
    });
    super(
      section,
      value,
      createElement("span", { part: `symbol ${type}`, className: `symbol` }, [
        val,
      ]),
      props
    );
    _define_property(this, "type", void 0);
    _define_property(this, "_children", void 0);
    _define_property(this, "_prevOffset", void 0);
    _define_property(this, "_onChildRemove", void 0);
    this.type = type;
    this._children = new Map();
    this._onChildRemove = (key) => () => {
      this._children.delete(key);
    };
    this._children.set(
      value,
      new AnimatePresence(this.flow, val, {
        onRemove: this._onChildRemove(value),
      })
    );
  }
}
export const __FramerMetadata__ = {
  exports: {
    Trend: { type: "tsType", annotations: { framerContractVersion: "1" } },
    Props: { type: "tsType", annotations: { framerContractVersion: "1" } },
    prefersReducedMotion: {
      type: "variable",
      annotations: { framerContractVersion: "1" },
    },
    NumberFlowLite: {
      type: "class",
      annotations: { framerContractVersion: "1" },
    },
    BROWSER: { type: "variable", annotations: { framerContractVersion: "1" } },
    define: { type: "variable", annotations: { framerContractVersion: "1" } },
    Digits: { type: "tsType", annotations: { framerContractVersion: "1" } },
    DigitOptions: {
      type: "tsType",
      annotations: { framerContractVersion: "1" },
    },
    renderInnerHTML: {
      type: "variable",
      annotations: { framerContractVersion: "1" },
    },
    canAnimate: {
      type: "variable",
      annotations: { framerContractVersion: "1" },
    },
    __FramerMetadata__: { type: "variable" },
  },
};
