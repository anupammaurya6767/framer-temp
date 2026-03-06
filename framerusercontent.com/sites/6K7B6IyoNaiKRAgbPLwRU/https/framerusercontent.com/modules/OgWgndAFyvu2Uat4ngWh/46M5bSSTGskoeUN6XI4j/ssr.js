import {
  css,
  html,
  BROWSER,
} from "https://framerusercontent.com/modules/Gdw4PFaebBg7otYjbV0a/dcn7aXLoeairMqUE2xn1/util.js";
import {
  charHeight,
  halfMaskHeight,
  maskHeight,
} from "https://framerusercontent.com/modules/a9L165TciBHZyMGFIwtU/yEBIwtxcNyYOPf43vN85/styles.js";
export const ServerSafeHTMLElement = BROWSER ? HTMLElement : class {}; // for types
const styles = css`
	:host {
		display: inline-block;
		direction: ltr;
		white-space: nowrap;
		line-height: ${charHeight} !important;
	}

	span {
		display: inline-block;
	}

	:host([data-will-change]) span {
		will-change: transform;
	}

	.number,
	.digit {
		padding: ${halfMaskHeight} 0;
	}

	.symbol {
		white-space: pre; /* some symbols are spaces or thin spaces */
	}
`;
const renderPart = (part) =>
  `<span class="${
    part.type === "integer" || part.type === "fraction" ? "digit" : "symbol"
  }" part="${
    part.type === "integer" || part.type === "fraction"
      ? `digit ${part.type}-digit`
      : part.type
  }">${part.value}</span>`;
const renderSection = (section, part) =>
  `<span part="${part}">${section.reduce(
    (str, p) => str + renderPart(p),
    ""
  )}</span>`;
export const renderInnerHTML = (
  data // shadowroot="open" non-standard attribute for old Chrome:
) =>
  html`<template shadowroot="open" shadowrootmode="open"
			><style>
				${styles}</style
			>${renderSection(data.pre, "left")}<span part="number" class="number"
				>${renderSection(data.integer, "integer")}${renderSection(
    data.fraction,
    "fraction"
  )}</span
			>${renderSection(data.post, "right")}</template
		><span
			style="font-kerning: none; display: inline-block; line-height: ${charHeight} !important; padding: ${maskHeight} 0;"
			>${data.valueAsString}</span
		>`; // ^ fallback for browsers that don't support DSD
export const __FramerMetadata__ = {
  exports: {
    ServerSafeHTMLElement: {
      type: "variable",
      annotations: { framerContractVersion: "1" },
    },
    renderInnerHTML: {
      type: "variable",
      annotations: { framerContractVersion: "1" },
    },
    __FramerMetadata__: { type: "variable" },
  },
};
//# sourceMappingURL=./ssr.map
