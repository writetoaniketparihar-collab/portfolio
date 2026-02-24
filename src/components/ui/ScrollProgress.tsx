"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed left-0 right-0 h-[2px] z-[60] origin-left"
      style={{
        top: "var(--banner-height, 0px)",
        scaleX,
        background: "linear-gradient(90deg, #635BFF 0%, #818CF8 50%, #635BFF 100%)",
      }}
    />
  );
}
