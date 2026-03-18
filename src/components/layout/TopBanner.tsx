"use client";

import { useState, useEffect } from "react";

const BANNER_HEIGHT = 36;

export function TopBanner() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    document.documentElement.style.setProperty(
      "--banner-height",
      visible ? `${BANNER_HEIGHT}px` : "0px"
    );
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      className="fixed top-0 left-0 right-0 z-[60] bg-[#0A2540] text-white/90 text-center text-sm leading-none flex items-center justify-center"
      style={{ height: BANNER_HEIGHT }}
    >
      <a
        href="https://www.linkedin.com/posts/writetoaniketparihar_i-keep-hitting-the-claude-code-usage-limit-activity-7431248823735279617-rRZO"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:underline font-medium"
      >
        I built Claude Spend, now used by 200+ users. Read the story &rarr;
      </a>
      <button
        onClick={() => setVisible(false)}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-white/70 hover:text-white text-lg leading-none"
        aria-label="Dismiss banner"
      >
        &times;
      </button>
    </div>
  );
}
