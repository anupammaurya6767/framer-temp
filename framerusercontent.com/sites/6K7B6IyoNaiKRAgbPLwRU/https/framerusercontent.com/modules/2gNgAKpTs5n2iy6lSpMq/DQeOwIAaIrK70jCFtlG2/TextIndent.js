import { jsx as _jsx } from "react/jsx-runtime";
export function withIndentedParagraph(Component) {
  return (props) => {
    return /*#__PURE__*/ _jsx(Component, {
      ...props,
      style: {
        ...props.style,
        columnCount: 4,
        columnGap: "16px",
        textIndent: "calc(20% + 16px)",
      },
    });
  };
}
export const __FramerMetadata__ = {
  exports: {
    withIndentedParagraph: {
      type: "reactHoc",
      name: "withIndentedParagraph",
      annotations: { framerContractVersion: "1" },
    },
    __FramerMetadata__: { type: "variable" },
  },
};
//# sourceMappingURL=./TextIndent.map
