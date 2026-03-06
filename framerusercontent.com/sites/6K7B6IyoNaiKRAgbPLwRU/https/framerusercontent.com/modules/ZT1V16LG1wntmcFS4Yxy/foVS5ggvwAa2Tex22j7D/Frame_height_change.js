import { jsx as _jsx } from "react/jsx-runtime";
import { forwardRef, useEffect, useRef, useState } from "react";
import { createStore } from "https://framer.com/m/framer/store.js@^1.0.0";
import { useMotionValue, useSpring } from "framer"; // Create a store for configuration
const useStore = createStore({
  maxHeight: 560,
  minHeight: 440,
  maxDistance: 640,
});
export function withMouseDistanceHeight(Component) {
  return /*#__PURE__*/ forwardRef((props, ref) => {
    const [store] = useStore();
    const frameRef = useRef(null);
    const [isLargeScreen, setIsLargeScreen] = useState(false);
    const targetHeight = useMotionValue(store.maxHeight);
    const smoothHeight = useSpring(targetHeight, {
      damping: 25,
      stiffness: 150,
    }); // Check screen size
    useEffect(() => {
      const checkScreenSize = () => {
        setIsLargeScreen(window.innerWidth >= 1200);
      }; // Initial check
      checkScreenSize(); // Listen for resize events
      window.addEventListener("resize", checkScreenSize);
      return () => window.removeEventListener("resize", checkScreenSize);
    }, []);
    useEffect(() => {
      // Only add mouse move listener on large screens
      if (!isLargeScreen) {
        // Reset height to default when not on large screen
        targetHeight.set(store.maxHeight);
        return;
      }
      const handleMouseMove = (e) => {
        if (!frameRef.current) return;
        const frameRect = frameRef.current.getBoundingClientRect();
        const frameCenterX = frameRect.left + frameRect.width / 2;
        const mouseX = e.clientX;
        const distance = Math.abs(mouseX - frameCenterX);
        const clampedDistance = Math.min(distance, store.maxDistance);
        const heightDiff = store.maxHeight - store.minHeight;
        const newHeight =
          store.maxHeight - (clampedDistance / store.maxDistance) * heightDiff;
        targetHeight.set(newHeight);
      };
      document.addEventListener("mousemove", handleMouseMove);
      return () => {
        document.removeEventListener("mousemove", handleMouseMove);
      };
    }, [store.maxHeight, store.minHeight, store.maxDistance, isLargeScreen]);
    return /*#__PURE__*/ _jsx(Component, {
      ref: (node) => {
        frameRef.current = node;
        if (typeof ref === "function") {
          ref(node);
        } else if (ref) {
          ref.current = node;
        }
      },
      ...props,
      style: {
        ...props.style,
        height: isLargeScreen ? smoothHeight : undefined,
      },
    });
  });
}
export const __FramerMetadata__ = {
  exports: {
    withMouseDistanceHeight: {
      type: "reactHoc",
      name: "withMouseDistanceHeight",
      annotations: { framerContractVersion: "1" },
    },
    __FramerMetadata__: { type: "variable" },
  },
};
//# sourceMappingURL=./Frame_height_change.map
