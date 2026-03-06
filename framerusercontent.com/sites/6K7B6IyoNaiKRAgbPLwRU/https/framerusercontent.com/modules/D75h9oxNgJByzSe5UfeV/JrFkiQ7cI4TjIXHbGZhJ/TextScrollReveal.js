import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { addPropertyControls, ControlType } from "framer";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef, Fragment } from "react";
/**
 * @framerDisableUnlink
 *
 * @framerSupportedLayoutWidth any-prefer
 * @framerIntrinsicWidth 600
 * @framerSupportedLayoutHeight any-prefer
 * @framerIntrinsicHeight 300
 */ export default function TextScrollReveal({
  text,
  type,
  font,
  color,
  htmlTag,
  opacity: { minOpacity, maxOpacity },
  style,
  appear: { start, end, transition },
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: [`0 ${start}`, `0 ${end}`],
  });
  const words = text.split(" ");
  const Tag = htmlTag;
  return /*#__PURE__*/ _jsx(Tag, {
    ref: ref,
    style: { ...style, textAlign: font.textAlign },
    children: words.map((word, wordIndex) => {
      return /*#__PURE__*/ _jsx(
        Fragment,
        {
          children:
            type === "word"
              ? /*#__PURE__*/ _jsx(Word, {
                  word: word,
                  wordIndex: wordIndex,
                  numberOfWords: words.length,
                  scrollYProgress: scrollYProgress,
                  minOpacity: minOpacity,
                  maxOpacity: maxOpacity,
                  style: { color, fontWeight: "normal", ...font },
                  transition: transition,
                })
              : /*#__PURE__*/ _jsx(Character, {
                  word: word,
                  wordIndex: wordIndex,
                  numberOfWords: words.length,
                  scrollYProgress: scrollYProgress,
                  minOpacity: minOpacity,
                  maxOpacity: maxOpacity,
                  style: { color, fontWeight: "normal", ...font },
                  transition: transition,
                }),
        },
        word + wordIndex
      );
    }),
  });
}
const Character = ({
  word,
  wordIndex,
  numberOfWords,
  scrollYProgress,
  minOpacity,
  maxOpacity,
  style,
  transition,
}) => {
  const wordStart = wordIndex / numberOfWords;
  const wordEnd = wordStart + 1 / numberOfWords;
  return /*#__PURE__*/ _jsxs(
    motion.span,
    {
      style: style,
      children: [
        word.split("").map((char, charIndex) => {
          const charStart =
            wordStart + (charIndex / word.length) * (wordEnd - wordStart);
          const charEnd =
            wordStart + ((charIndex + 1) / word.length) * (wordEnd - wordStart);
          const scaleY = useSpring(scrollYProgress, transition);
          const opacity = useTransform(
            scaleY,
            [charStart, charEnd],
            [minOpacity, maxOpacity]
          );
          return /*#__PURE__*/ _jsx(
            motion.span,
            { style: { opacity, ...style }, children: char },
            `${wordIndex}-${charIndex}`
          );
        }),
        wordIndex < numberOfWords - 1 && " ",
      ],
    },
    word + wordIndex
  );
};
const Word = ({
  word,
  wordIndex,
  numberOfWords,
  scrollYProgress,
  minOpacity,
  maxOpacity,
  style,
  transition,
}) => {
  const wordStart = wordIndex / numberOfWords;
  const wordEnd = wordStart + 1 / numberOfWords;
  const scaleY = useSpring(scrollYProgress, transition);
  const opacity = useTransform(
    scaleY,
    [wordStart, wordEnd],
    [minOpacity, maxOpacity]
  );
  return /*#__PURE__*/ _jsxs(
    motion.span,
    {
      style: { opacity, ...style },
      children: [word, wordIndex < numberOfWords - 1 && " "],
    },
    word + wordIndex
  );
};
TextScrollReveal.displayName = "Text Scroll Reveal";
addPropertyControls(TextScrollReveal, {
  text: {
    title: "Text",
    type: ControlType.String,
    displayTextArea: true,
    defaultValue:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  htmlTag: {
    type: ControlType.Enum,
    title: "Tag",
    defaultValue: "h1",
    options: ["h1", "h2", "h3", "h4", "h5", "h6", "span", "p"],
    optionTitles: ["h1", "h2", "h3", "h4", "h5", "h6", "span", "p"],
  },
  type: {
    title: "Type",
    type: ControlType.Enum,
    defaultValue: "word",
    options: ["word", "character"],
    optionTitles: ["Word", "Character"],
  },
  font: { type: ControlType.Font, title: "Font", controls: "extended" },
  color: { title: "Color", type: ControlType.Color, defaultValue: "#000" },
  opacity: {
    title: "Opacity",
    type: ControlType.Object,
    controls: {
      minOpacity: {
        title: "Min",
        type: ControlType.Number,
        defaultValue: 0.2,
        min: 0,
        max: 1,
        step: 0.1,
        displayStepper: true,
      },
      maxOpacity: {
        title: "Max",
        type: ControlType.Number,
        defaultValue: 1,
        min: 0,
        max: 1,
        step: 0.1,
        displayStepper: true,
      },
    },
  },
  appear: {
    title: "Scroll Trigger",
    type: ControlType.Object,
    controls: {
      start: {
        title: "Start",
        type: ControlType.Enum,
        defaultValue: "1",
        options: ["1", "0.75", "0.5"],
        optionTitles: [
          "Bottom of Screen",
          "3/4 Down Screen",
          "Middle of Screen",
        ],
      },
      end: {
        title: "End",
        type: ControlType.Enum,
        defaultValue: "0",
        options: ["0", "0.25", "0.5"],
        optionTitles: ["Top of Screen", "1/4 Down Screen", "Middle of Screen"],
      },
      transition: { title: "Transition", type: ControlType.Transition },
    },
    description: "Full tutorial on [NewOffset](https://newoffset.com)",
  },
});
export const __FramerMetadata__ = {
  exports: {
    default: {
      type: "reactComponent",
      name: "TextScrollReveal",
      slots: [],
      annotations: {
        framerDisableUnlink: "*",
        framerIntrinsicWidth: "600",
        framerContractVersion: "1",
        framerSupportedLayoutWidth: "any-prefer",
        framerSupportedLayoutHeight: "any-prefer",
        framerIntrinsicHeight: "300",
      },
    },
    __FramerMetadata__: { type: "variable" },
  },
};
//# sourceMappingURL=./TextScrollReveal.map
