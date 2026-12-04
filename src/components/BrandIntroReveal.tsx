"use client";

import React, { useEffect, useState } from "react";
import {
  BrandWordmark,
  LOGO_DOT_RECT,
  LOGO_PIECE_LEFT,
  LOGO_PIECE_RIGHT,
} from "./BrandLogo";

/**
 * Splash intro preloader bergaya Framer 3-piece assembly (seperti native.web.id).
 * Berjalan setiap kali halaman pertama kali dibuka atau di-refresh.
 */
export const BrandIntroReveal: React.FC = () => {
  const [visible, setVisible] = useState(true);
  const [assemble, setAssemble] = useState(false);
  const [expand, setExpand] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const previousOverflow = document.documentElement.style.overflow;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(false);
      return;
    }

    document.documentElement.style.overflow = "hidden";

    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => setAssemble(true));
    });

    const expandTimer = window.setTimeout(() => {
      setExpand(true);
    }, 900);

    const exitTimer = window.setTimeout(() => {
      setExiting(true);
      document.documentElement.style.overflow = previousOverflow;
    }, 2400);

    const removeTimer = window.setTimeout(() => {
      setVisible(false);
    }, 3150);

    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      clearTimeout(expandTimer);
      clearTimeout(exitTimer);
      clearTimeout(removeTimer);
      document.documentElement.style.overflow = previousOverflow;
    };
  }, []);

  if (!visible) return null;

  const classes = [
    "intro-preloader",
    assemble ? "stage-assemble" : "",
    expand ? "stage-expand" : "",
    exiting ? "exit" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes} id="intro-preloader" aria-hidden="true">
      <div className="intro-ambient-glow" />
      <div className="intro-brand-lockup">
        <div className="intro-logo-mark" aria-label="My School ID">
          <svg viewBox="0 0 96 96" fill="none" className="intro-piece intro-piece-left">
            <path d={LOGO_PIECE_LEFT} fill="#FFFFFF" />
          </svg>
          <svg viewBox="0 0 96 96" fill="none" className="intro-piece intro-piece-right">
            <path d={LOGO_PIECE_RIGHT} fill="#2DD4BF" />
          </svg>
          <svg viewBox="0 0 96 96" fill="none" className="intro-piece intro-piece-dot">
            <rect
              x={LOGO_DOT_RECT.x}
              y={LOGO_DOT_RECT.y}
              width={LOGO_DOT_RECT.width}
              height={LOGO_DOT_RECT.height}
              rx={LOGO_DOT_RECT.rx}
              fill="#5EEAD4"
            />
          </svg>
        </div>

        <div className="intro-wordmark-slot">
          <div className="intro-wordmark">
            <BrandWordmark variant="dark" showTagline />
          </div>
        </div>
      </div>
    </div>
  );
};
