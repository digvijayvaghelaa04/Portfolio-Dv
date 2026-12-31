import React, { useEffect, useRef, useState } from "react";
import { IDENTITY_SPLIT } from "../../data/portfolioContent";

export const PieChartGraphic: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  });

  useEffect(() => {
    if (visible) return;
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const designerPct = IDENTITY_SPLIT.designerPercent;
  const coderPct = IDENTITY_SPLIT.coderPercent;
  const radius = 122;
  const circumference = 2 * Math.PI * radius;
  const coderLength = (coderPct / 100) * circumference;
  const designerLength = (designerPct / 100) * circumference;

  return (
    <div ref={ref} className="split-chart-wrap" style={{ textAlign: "center" }}>
      <svg
        viewBox="0 0 320 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label={`Discipline split: ${designerPct}% Designer and ${coderPct}% Coder`}
        className="split-chart-svg"
      >
        {/* Background track */}
        <circle
          cx="160"
          cy="160"
          r={radius}
          stroke="var(--color-border)"
          strokeWidth="38"
        />

        {/* Designer segment (40%, left arc sweeping up to 12 o'clock) */}
        <circle
          cx="160"
          cy="160"
          r={radius}
          stroke="var(--color-muted)"
          strokeWidth="38"
          strokeDasharray={`${visible ? designerLength : 0} ${circumference}`}
          strokeDashoffset={0}
          transform={`rotate(${-90 - (designerPct / 100) * 360} 160 160)`}
          style={{ transition: "stroke-dasharray 0.9s cubic-bezier(0.22, 1, 0.36, 1)" }}
        />

        {/* Coder segment (60%, sweeping clockwise from 12 o'clock down right side) */}
        <circle
          cx="160"
          cy="160"
          r={radius}
          stroke="var(--color-ink-strong)"
          strokeWidth="38"
          strokeDasharray={`${visible ? coderLength : 0} ${circumference}`}
          strokeDashoffset={0}
          transform="rotate(-90 160 160)"
          style={{ transition: "stroke-dasharray 1s cubic-bezier(0.22, 1, 0.36, 1) 0.1s" }}
        />

        {/* Center split readout inside the donut */}
        <line
          x1="160"
          y1="108"
          x2="160"
          y2="212"
          stroke="var(--color-border)"
          strokeWidth="1.5"
        />

        <text
          x="116"
          y="156"
          textAnchor="middle"
          fill="var(--color-muted)"
          fontFamily="var(--font-display)"
          fontSize="30"
          fontWeight="700"
        >
          {designerPct}%
        </text>
        <text
          x="116"
          y="179"
          textAnchor="middle"
          fill="var(--color-muted)"
          fontFamily="var(--font-sans)"
          fontSize="12.5"
          fontWeight="700"
          letterSpacing="0.5"
        >
          DESIGNER
        </text>

        <text
          x="204"
          y="156"
          textAnchor="middle"
          fill="var(--color-ink-strong)"
          fontFamily="var(--font-display)"
          fontSize="30"
          fontWeight="700"
        >
          {coderPct}%
        </text>
        <text
          x="204"
          y="179"
          textAnchor="middle"
          fill="var(--color-ink-strong)"
          fontFamily="var(--font-sans)"
          fontSize="12.5"
          fontWeight="700"
          letterSpacing="0.5"
        >
          CODER
        </text>
      </svg>
    </div>
  );
};
