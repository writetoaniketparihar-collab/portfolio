"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

interface FlipCounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}

function FlipDigit({ digit }: { digit: string }) {
  const [display, setDisplay] = useState(digit);
  const [isFlipping, setIsFlipping] = useState(false);
  const prevDigit = useRef(digit);

  useEffect(() => {
    if (digit !== prevDigit.current) {
      setIsFlipping(true);
      const timer = setTimeout(() => {
        setDisplay(digit);
        setIsFlipping(false);
        prevDigit.current = digit;
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [digit]);

  const isNumber = /\d/.test(digit);

  if (!isNumber) {
    return <span>{digit}</span>;
  }

  return (
    <span
      className="relative inline-block overflow-hidden"
      style={{
        width: "0.62em",
        height: "1.15em",
        lineHeight: "1.15em",
        textAlign: "center",
      }}
    >
      <span className="absolute inset-0 rounded-[2px] bg-[#0A2540]/[0.03]" />
      <span
        className="inline-block w-full transition-transform duration-150"
        style={{
          transform: isFlipping ? "translateY(-100%)" : "translateY(0)",
        }}
      >
        {display}
      </span>
      {/* Divider line */}
      <span className="absolute left-0 right-0 top-1/2 h-px bg-[#E3E8EE]/40 z-10" />
    </span>
  );
}

export function FlipCounter({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
}: FlipCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [currentValue, setCurrentValue] = useState(0);
  const hasStarted = useRef(false);

  useEffect(() => {
    if (!isInView || hasStarted.current) return;
    hasStarted.current = true;

    // Check reduced motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCurrentValue(value);
      return;
    }

    const totalDuration = 1600; // ms
    const steps = 24;
    const stepDuration = totalDuration / steps;
    let step = 0;

    const interval = setInterval(() => {
      step++;
      // Ease-out: fast start, slow end
      const progress = 1 - Math.pow(1 - step / steps, 3);
      const current = value * progress;

      if (step >= steps) {
        setCurrentValue(value);
        clearInterval(interval);
      } else {
        // Round to appropriate precision
        setCurrentValue(
          decimals > 0
            ? Math.round(current * 10) / 10
            : Math.round(current)
        );
      }
    }, stepDuration);

    return () => clearInterval(interval);
  }, [isInView, value, decimals]);

  const displayStr = currentValue.toFixed(decimals);
  const digits = displayStr.split("");

  return (
    <span ref={ref} className="inline-flex items-baseline">
      {prefix && <span>{prefix}</span>}
      <span className="inline-flex items-baseline">
        {digits.map((d, i) => (
          <FlipDigit key={`${i}-${digits.length}`} digit={d} />
        ))}
      </span>
      {suffix && <span>{suffix}</span>}
    </span>
  );
}
