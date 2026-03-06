// Image parallax component with vertical scroll effect
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import { addPropertyControls, ControlType, useIsStaticRenderer } from "framer";
import { startTransition } from "react";
/**
 * @framerDisableUnlink
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight fixed
 * @framerIntrinsicWidth 400
 * @framerIntrinsicHeight 400
 */ export default function ImageParallaxVerticalNoize(props) {
  const {
    image = {
      src: "https://framerusercontent.com/images/GfGkADagM4KEibNcIiRUWlfrR0.jpg",
      alt: "Gradient 1 - Blue",
    },
    parallax = 200,
    noizeVisible = true,
    noizeOpacity = 0.5,
    style,
  } = props;
  const containerRef = React.useRef(null);
  const [translateY, setTranslateY] = React.useState(0);
  const [ready, setReady] = React.useState(false);
  const isStatic = useIsStaticRenderer();
  React.useEffect(() => {
    if (typeof window === "undefined" || isStatic) {
      setReady(true);
      return;
    }
    const calculateParallax = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const elementHeight = rect.height;
      const startPosition = windowHeight - rect.top;
      const endPosition = -rect.bottom;
      const totalTravel = windowHeight + elementHeight;
      let progress = 0;
      if (startPosition >= 0 && endPosition <= 0) {
        progress = startPosition / totalTravel;
      } else if (startPosition < 0) {
        progress = 0;
      } else if (endPosition > 0) {
        progress = 1;
      }
      startTransition(() => {
        setTranslateY(parallax - progress * parallax);
        setReady(true);
      });
    };
    window.addEventListener("scroll", calculateParallax, { passive: true });
    calculateParallax();
    return () => window.removeEventListener("scroll", calculateParallax);
  }, [parallax, isStatic]);
  return /*#__PURE__*/ _jsxs("div", {
    ref: containerRef,
    style: {
      overflow: "hidden",
      position: "relative",
      backgroundColor: "#ffffff",
      width: "100%",
      height: "100%",
      ...style,
    },
    children: [
      image &&
        ready &&
        /*#__PURE__*/ _jsx("img", {
          src: image.src,
          style: {
            width: "100%",
            height: isStatic ? "100%" : `calc(100% + ${parallax}px)`,
            objectFit: "cover",
            transform: isStatic
              ? "translateY(0px)"
              : `translateY(${-translateY}px)`,
            display: "block",
          },
          alt: image.alt || "Parallax Image",
        }),
      noizeVisible &&
        /*#__PURE__*/ _jsx("div", {
          style: {
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: isStatic ? "100%" : `calc(100% + ${parallax}px)`,
            backgroundImage:
              "url(https://framerusercontent.com/images/hfyi67pKwBIagdce3cECqq02Do.png)",
            backgroundRepeat: "repeat",
            backgroundSize: "100px 100px",
            opacity: noizeOpacity,
            pointerEvents: "none",
            zIndex: 1,
            transform: isStatic
              ? "translateY(0px)"
              : `translateY(${-translateY}px)`,
            mixBlendMode: "overlay",
          },
        }),
    ],
  });
}
addPropertyControls(ImageParallaxVerticalNoize, {
  image: { type: ControlType.ResponsiveImage, title: "Image" },
  parallax: {
    type: ControlType.Number,
    title: "Parallax Intensity",
    defaultValue: 200,
    min: 0,
    max: 500,
    step: 10,
    unit: "px",
  },
  noizeVisible: {
    type: ControlType.Boolean,
    title: "Noize",
    defaultValue: true,
    enabledTitle: "Yes",
    disabledTitle: "No",
  },
  noizeOpacity: {
    type: ControlType.Number,
    title: "Noize Opacity",
    defaultValue: 0.5,
    min: 0,
    max: 1,
    step: 0.1,
    description: "Component made by Anton Drukarov",
  },
});
export const __FramerMetadata__ = {
  exports: {
    default: {
      type: "reactComponent",
      name: "ImageParallaxVerticalNoize",
      slots: [],
      annotations: {
        framerIntrinsicWidth: "400",
        framerContractVersion: "1",
        framerDisableUnlink: "* @framerSupportedLayoutWidth fixed",
        framerIntrinsicHeight: "400",
        framerSupportedLayoutHeight: "fixed",
      },
    },
    __FramerMetadata__: { type: "variable" },
  },
};
//# sourceMappingURL=./ImageParallaxVerticalNoize.map
