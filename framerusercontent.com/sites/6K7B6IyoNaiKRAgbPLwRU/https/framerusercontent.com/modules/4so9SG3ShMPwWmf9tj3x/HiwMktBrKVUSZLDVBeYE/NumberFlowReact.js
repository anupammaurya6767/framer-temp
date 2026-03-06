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
var _React_version_match;
import { jsx as _jsx } from "react/jsx-runtime";
import * as React from "react";
import {
  renderInnerHTML,
  formatToData,
  NumberFlowLite,
  prefersReducedMotion as _prefersReducedMotion,
  canAnimate as _canAnimate,
  define,
  BROWSER,
} from "https://framerusercontent.com/modules/AG73ox21oKVyje0VXkyK/HNU4IYD8anfZXhjtw7bP/index.js";
const REACT_MAJOR = parseInt(
  (_React_version_match = React.version.match(/^(\d+)\./)) === null ||
    _React_version_match === void 0
    ? void 0
    : _React_version_match[1]
);
const isReact19 = REACT_MAJOR >= 19; // Can't wait to not have to do this in React 19:
const OBSERVED_ATTRIBUTES = ["data", "digits"];
export class NumberFlowElement extends NumberFlowLite {
  attributeChangedCallback(attr, _oldValue, newValue) {
    this[attr] = JSON.parse(newValue);
  }
}
_define_property(
  NumberFlowElement,
  "observedAttributes",
  isReact19 ? [] : OBSERVED_ATTRIBUTES
);
define("number-flow-react", NumberFlowElement); // You're supposed to cache these between uses:
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/toLocaleString
// Serialize to strings b/c React:
const formatters = {}; // Tiny workaround to support React 19 until it's released:
const serialize = isReact19 ? (p) => p : JSON.stringify;
function splitProps(props) {
  const {
    transformTiming,
    spinTiming,
    opacityTiming,
    animated,
    respectMotionPreference,
    trend,
    continuous,
    ...rest
  } = props;
  return [
    {
      transformTiming,
      spinTiming,
      opacityTiming,
      animated,
      respectMotionPreference,
      trend,
      continuous,
    },
    rest,
  ];
} // We need a class component to use getSnapshotBeforeUpdate:
class NumberFlowImpl extends React.Component {
  // Update the non-`data` props to avoid JSON serialization
  // Data needs to be set in render still:
  updateProperties(prevProps) {
    if (!this.el) return;
    this.el.manual = !this.props.isolate;
    const [nonData] = splitProps(this.props);
    Object.entries(nonData).forEach(([k, v]) => {
      // @ts-ignore
      this.el[k] =
        v !== null && v !== void 0 ? v : NumberFlowElement.defaultProps[k];
    });
    if (
      prevProps === null || prevProps === void 0
        ? void 0
        : prevProps.onAnimationsStart
    )
      this.el.removeEventListener(
        "animationsstart",
        prevProps.onAnimationsStart
      );
    if (this.props.onAnimationsStart)
      this.el.addEventListener("animationsstart", this.props.onAnimationsStart);
    if (
      prevProps === null || prevProps === void 0
        ? void 0
        : prevProps.onAnimationsFinish
    )
      this.el.removeEventListener(
        "animationsfinish",
        prevProps.onAnimationsFinish
      );
    if (this.props.onAnimationsFinish)
      this.el.addEventListener(
        "animationsfinish",
        this.props.onAnimationsFinish
      );
  }
  componentDidMount() {
    this.updateProperties();
    if (isReact19 && this.el) {
      // React 19 needs this because the attributeChangedCallback isn't called:
      this.el.digits = this.props.digits;
      this.el.data = this.props.data;
    }
  }
  getSnapshotBeforeUpdate(prevProps) {
    this.updateProperties(prevProps);
    if (prevProps.data !== this.props.data) {
      if (this.props.group) {
        this.props.group.willUpdate();
        return () => {
          var _this_props_group;
          return (_this_props_group = this.props.group) === null ||
            _this_props_group === void 0
            ? void 0
            : _this_props_group.didUpdate();
        };
      }
      if (!this.props.isolate) {
        var _this_el_willUpdate, _this_el;
        (_this_el = this.el) === null || _this_el === void 0
          ? void 0
          : (_this_el_willUpdate = _this_el.willUpdate) === null ||
            _this_el_willUpdate === void 0
          ? void 0
          : _this_el_willUpdate.call(_this_el);
        return () => {
          var _this_el;
          return (_this_el = this.el) === null || _this_el === void 0
            ? void 0
            : _this_el.didUpdate();
        };
      }
    }
    return null;
  }
  componentDidUpdate(_, __, didUpdate) {
    didUpdate === null || didUpdate === void 0 ? void 0 : didUpdate();
  }
  handleRef(el) {
    if (this.props.innerRef) this.props.innerRef.current = el;
    this.el = el;
  }
  render() {
    const [
      _,
      {
        innerRef,
        className,
        data,
        willChange,
        isolate,
        group,
        digits,
        onAnimationsStart,
        onAnimationsFinish,
        ...rest
      },
    ] = splitProps(this.props);
    return (
      // @ts-expect-error missing types
      /*#__PURE__*/ _jsx("number-flow-react", {
        ref: this.handleRef,
        "data-will-change": willChange ? "" : undefined, // Have to rename this:
        class: className,
        "aria-label": data.valueAsString,
        ...rest,
        role: "img",
        dangerouslySetInnerHTML: {
          __html: BROWSER ? "" : renderInnerHTML(data),
        },
        suppressHydrationWarning: true,
        digits: serialize(digits), // Make sure data is set last, everything else is updated:
        data: serialize(data),
      })
    );
  }
  constructor(props) {
    super(props);
    _define_property(this, "el", void 0);
    this.handleRef = this.handleRef.bind(this);
  }
}
const NumberFlow = /*#__PURE__*/ React.forwardRef(function NumberFlow(
  { value, locales, format, prefix, suffix, ...props },
  _ref
) {
  React.useImperativeHandle(_ref, () => ref.current, []);
  const ref = React.useRef();
  const group = React.useContext(NumberFlowGroupContext);
  group === null || group === void 0 ? void 0 : group.useRegister(ref);
  const localesString = React.useMemo(
    () => (locales ? JSON.stringify(locales) : ""),
    [locales]
  );
  const formatString = React.useMemo(
    () => (format ? JSON.stringify(format) : ""),
    [format]
  );
  const data = React.useMemo(() => {
    var _formatters, _ref;
    var _;
    const formatter =
      (_ = (_formatters = formatters)[
        (_ref = `${localesString}:${formatString}`)
      ]) !== null && _ !== void 0
        ? _
        : (_formatters[_ref] = new Intl.NumberFormat(locales, format));
    return formatToData(value, formatter, prefix, suffix);
  }, [value, localesString, formatString, prefix, suffix]);
  return /*#__PURE__*/ _jsx(NumberFlowImpl, {
    ...props,
    group: group,
    data: data,
    innerRef: ref,
  });
});
export default NumberFlow;
const NumberFlowGroupContext = /*#__PURE__*/ React.createContext(undefined);
export function NumberFlowGroup({ children }) {
  const flows = React.useRef(new Set());
  const updating = React.useRef(false);
  const pending = React.useRef(new WeakMap());
  const value = React.useMemo(
    () => ({
      useRegister(ref) {
        React.useEffect(() => {
          flows.current.add(ref);
          return () => {
            flows.current.delete(ref);
          };
        }, []);
      },
      willUpdate() {
        if (updating.current) return;
        updating.current = true;
        flows.current.forEach((ref) => {
          const f = ref.current;
          if (!f || !f.created) return;
          f.willUpdate();
          pending.current.set(f, true);
        });
      },
      didUpdate() {
        flows.current.forEach((ref) => {
          const f = ref.current;
          if (!f || !pending.current.get(f)) return;
          f.didUpdate();
          pending.current.delete(f);
        });
        updating.current = false;
      },
    }),
    []
  );
  return /*#__PURE__*/ _jsx(NumberFlowGroupContext.Provider, {
    value: value,
    children: children,
  });
}
export const useIsSupported = () =>
  React.useSyncExternalStore(
    () => () => {},
    () => _canAnimate,
    () => false
  );
export const usePrefersReducedMotion = () =>
  React.useSyncExternalStore(
    (cb) => {
      _prefersReducedMotion === null || _prefersReducedMotion === void 0
        ? void 0
        : _prefersReducedMotion.addEventListener("change", cb);
      return () =>
        _prefersReducedMotion === null || _prefersReducedMotion === void 0
          ? void 0
          : _prefersReducedMotion.removeEventListener("change", cb);
    },
    () => _prefersReducedMotion.matches,
    () => false
  );
export function useCanAnimate({ respectMotionPreference = true } = {}) {
  const isSupported = useIsSupported();
  const reducedMotion = usePrefersReducedMotion();
  return isSupported && (!respectMotionPreference || !reducedMotion);
}
export const __FramerMetadata__ = {
  exports: {
    Trend: { type: "variable", annotations: { framerContractVersion: "1" } },
    useCanAnimate: {
      type: "function",
      annotations: { framerContractVersion: "1" },
    },
    NumberFlowElement: {
      type: "class",
      annotations: { framerContractVersion: "1" },
    },
    default: { type: "variable", annotations: { framerContractVersion: "1" } },
    NumberFlowProps: {
      type: "tsType",
      annotations: { framerContractVersion: "1" },
    },
    NumberPartType: {
      type: "variable",
      annotations: { framerContractVersion: "1" },
    },
    NumberFlowGroup: {
      type: "reactComponent",
      name: "NumberFlowGroup",
      slots: ["children"],
      annotations: { framerContractVersion: "1" },
    },
    usePrefersReducedMotion: {
      type: "variable",
      annotations: { framerContractVersion: "1" },
    },
    useIsSupported: {
      type: "variable",
      annotations: { framerContractVersion: "1" },
    },
    Format: { type: "variable", annotations: { framerContractVersion: "1" } },
    Value: { type: "variable", annotations: { framerContractVersion: "1" } },
    __FramerMetadata__: { type: "variable" },
  },
};
