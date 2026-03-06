export const BROWSER = typeof window !== "undefined";
export const createElement = (tagName, optionsOrChildren, _children) => {
  const element = document.createElement(tagName);
  const [options, children] = Array.isArray(optionsOrChildren)
    ? [undefined, optionsOrChildren]
    : [optionsOrChildren, _children];
  if (options) Object.assign(element, options);
  children === null || children === void 0
    ? void 0
    : children.forEach((child) => element.appendChild(child));
  return element;
}; // Makeshift .offsetRight
export const offset = (el, justify) => {
  var _this;
  var _offsetWidth;
  return justify === "left"
    ? el.offsetLeft
    : ((_offsetWidth =
        (_this =
          el.offsetParent instanceof HTMLElement ? el.offsetParent : null) ===
          null || _this === void 0
          ? void 0
          : _this.offsetWidth) !== null && _offsetWidth !== void 0
        ? _offsetWidth
        : 0) -
        el.offsetWidth -
        el.offsetLeft;
};
export const visible = (el) => el.offsetWidth > 0 && el.offsetHeight > 0; // HMR-safe customElements.define
export const define = (name, constructor) => {
  if (BROWSER && customElements.get(name) !== constructor)
    customElements.define(name, constructor);
};
export function forEach(arr, fn, { reverse = false } = {}) {
  const len = arr.length;
  for (
    let i = reverse ? len - 1 : 0;
    reverse ? i >= 0 : i < len;
    reverse ? i-- : i++
  ) {
    fn(arr[i], i);
  }
} // Math.max that handles nullish numbers
export const max = (n1, n2) => {
  if (n1 == null) return n2;
  if (n2 == null) return n1;
  return Math.max(n1, n2);
};
export const html = String.raw;
export const css = String.raw;
export const __FramerMetadata__ = {
  exports: {
    Mutable: { type: "tsType", annotations: { framerContractVersion: "1" } },
    Justify: { type: "tsType", annotations: { framerContractVersion: "1" } },
    define: { type: "variable", annotations: { framerContractVersion: "1" } },
    css: { type: "variable", annotations: { framerContractVersion: "1" } },
    visible: { type: "variable", annotations: { framerContractVersion: "1" } },
    offset: { type: "variable", annotations: { framerContractVersion: "1" } },
    html: { type: "variable", annotations: { framerContractVersion: "1" } },
    createElement: {
      type: "variable",
      annotations: { framerContractVersion: "1" },
    },
    forEach: { type: "function", annotations: { framerContractVersion: "1" } },
    max: { type: "variable", annotations: { framerContractVersion: "1" } },
    BROWSER: { type: "variable", annotations: { framerContractVersion: "1" } },
    HTMLProps: { type: "tsType", annotations: { framerContractVersion: "1" } },
    __FramerMetadata__: { type: "variable" },
  },
};
//# sourceMappingURL=./util.map
