import React from "react";

interface LogoMarkProps {
  className?: string;
  size?: number;
}

/**
 * Minimalist geometric DV monogram adapting automatically via currentColor
 * (white on dark header/theme, black on light footer/theme).
 */
export const LogoMark: React.FC<LogoMarkProps> = ({ className, size }) => {
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="28.5" stroke="currentColor" strokeWidth="3.5" />
      {/* Geometric D */}
      <path
        d="M16 44V20H24.2C31.5 20 35.8 24.4 35.8 32C35.8 39.6 31.5 44 24.2 44H16ZM20.8 39.6H24.1C28.4 39.6 30.8 36.7 30.8 32C30.8 27.3 28.4 24.4 24.1 24.4H20.8V39.6Z"
        fill="currentColor"
      />
      {/* Interlocking Geometric V */}
      <path
        d="M33.2 20H38.5L43.2 35.8L47.9 20H53L45.7 44H40.7L33.2 20Z"
        fill="currentColor"
      />
    </svg>
  );
};
