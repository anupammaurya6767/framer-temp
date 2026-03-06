// Merge the plus and minus sign types
export function formatToData(value, formatter, prefix, suffix) {
  const parts = formatter.formatToParts(value);
  if (prefix) parts.unshift({ type: "prefix", value: prefix });
  if (suffix) parts.push({ type: "suffix", value: suffix });
  console.log(prefix, suffix);
  const pre = [];
  const _integer = []; // we do a second pass to key these from RTL
  const fraction = [];
  const post = [];
  const counts = {};
  const generateKey = (type) => {
    var _counts_type;
    return `${type}:${(counts[type] =
      ((_counts_type = counts[type]) !== null && _counts_type !== void 0
        ? _counts_type
        : -1) + 1)}`;
  };
  let valueAsString = "";
  let seenInteger = false,
    seenDecimal = false;
  for (const part of parts) {
    valueAsString += part.value; // Merge plus and minus sign types (doing it this way appeases TypeScript)
    const type =
      part.type === "minusSign" || part.type === "plusSign"
        ? "sign"
        : part.type;
    if (type === "integer") {
      seenInteger = true;
      _integer.push(
        ...part.value.split("").map((d) => ({ type, value: parseInt(d) }))
      );
    } else if (type === "group") {
      _integer.push({ type, value: part.value });
    } else if (type === "decimal") {
      seenDecimal = true;
      fraction.push({ type, value: part.value, key: generateKey(type) });
    } else if (type === "fraction") {
      fraction.push(
        ...part.value
          .split("")
          .map((d) => ({
            type,
            value: parseInt(d),
            key: generateKey(type),
            pos: -1 - counts[type],
          }))
      );
    } else {
      (seenInteger || seenDecimal ? post : pre).push({
        type,
        value: part.value,
        key: generateKey(type),
      });
    }
  }
  const integer = []; // Key the integer parts RTL, for better layout animations
  for (let i = _integer.length - 1; i >= 0; i--) {
    const p = _integer[i];
    integer.unshift(
      p.type === "integer"
        ? { ...p, key: generateKey(p.type), pos: counts[p.type] }
        : { ...p, key: generateKey(p.type) }
    );
  }
  return {
    pre,
    integer,
    fraction,
    post,
    valueAsString,
    value: typeof value == "string" ? parseFloat(value) : value,
  };
}
export const __FramerMetadata__ = {
  exports: {
    KeyedSymbolPart: {
      type: "tsType",
      annotations: { framerContractVersion: "1" },
    },
    formatToData: {
      type: "function",
      annotations: { framerContractVersion: "1" },
    },
    Value: { type: "tsType", annotations: { framerContractVersion: "1" } },
    KeyedDigitPart: {
      type: "tsType",
      annotations: { framerContractVersion: "1" },
    },
    NumberPartKey: {
      type: "tsType",
      annotations: { framerContractVersion: "1" },
    },
    Format: { type: "tsType", annotations: { framerContractVersion: "1" } },
    NumberPartType: {
      type: "tsType",
      annotations: { framerContractVersion: "1" },
    },
    Data: { type: "tsType", annotations: { framerContractVersion: "1" } },
    KeyedNumberPart: {
      type: "tsType",
      annotations: { framerContractVersion: "1" },
    },
    __FramerMetadata__: { type: "variable" },
  },
};
//# sourceMappingURL=./formatter.map
