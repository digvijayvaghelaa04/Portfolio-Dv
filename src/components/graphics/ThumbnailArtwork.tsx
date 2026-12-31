import React from "react";
import type { VisualTheme } from "../../data/siteData";
import designSystemImg from "../../assets/generated/work-design-system.jpg";
import uiBookImg from "../../assets/generated/work-ui-book.jpg";
import leanSystemImg from "../../assets/generated/work-lean-system.jpg";

interface ThumbnailArtworkProps {
  theme: VisualTheme;
  title: string;
}

export const ThumbnailArtwork: React.FC<ThumbnailArtworkProps> = ({ theme, title }) => {
  if (theme === "design-system") {
    return <img src={designSystemImg} alt={title} loading="lazy" decoding="async" />;
  }
  if (theme === "ui-book") {
    return <img src={uiBookImg} alt={title} loading="lazy" decoding="async" />;
  }
  if (theme === "lean-system") {
    return <img src={leanSystemImg} alt={title} loading="lazy" decoding="async" />;
  }

  return (
    <svg
      viewBox="0 0 640 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={title}
      style={{ width: "100%", height: "100%", display: "block" }}
    >
      <rect width="640" height="400" fill="#F4F5F7" />
      {renderThemeScene(theme)}
    </svg>
  );
};

function renderThemeScene(theme: VisualTheme) {
  switch (theme) {
    case "news-feed":
      return (
        <g>
          <rect x="64" y="42" width="512" height="316" rx="14" fill="#FFFFFF" stroke="#E5E7EB" />
          <rect x="88" y="68" width="144" height="128" rx="8" fill="#E7D8C9" />
          <rect x="248" y="68" width="144" height="128" rx="8" fill="#CBD5E1" />
          <rect x="408" y="68" width="144" height="128" rx="8" fill="#D1D5DB" />
          <rect x="88" y="212" width="144" height="120" rx="8" fill="#F3F4F6" />
          <rect x="248" y="212" width="144" height="120" rx="8" fill="#E2E8F0" />
          <rect x="408" y="212" width="144" height="120" rx="8" fill="#FDE68A" />
          <rect x="104" y="228" width="84" height="10" rx="5" fill="#9CA3AF" />
          <rect x="264" y="228" width="96" height="10" rx="5" fill="#64748B" />
        </g>
      );
    case "map-search":
      return (
        <g>
          <rect x="52" y="40" width="536" height="320" rx="14" fill="#FFFFFF" stroke="#E2E8F0" />
          <rect x="276" y="56" width="296" height="288" rx="10" fill="#EBF3FA" />
          <path d="M295 160 C340 120, 410 150, 460 110 C500 85, 530 130, 550 180" stroke="#93C5FD" strokeWidth="4" strokeDasharray="6 6" />
          <rect x="330" y="130" width="66" height="28" rx="14" fill="#DC2626" />
          <rect x="445" y="102" width="66" height="28" rx="14" fill="#111827" />
          <rect x="392" y="220" width="66" height="28" rx="14" fill="#FFFFFF" stroke="#CBD5E1" />
          <rect x="70" y="64" width="186" height="72" rx="8" fill="#F8FAFC" stroke="#E2E8F0" />
          <rect x="70" y="152" width="186" height="72" rx="8" fill="#F8FAFC" stroke="#E2E8F0" />
          <rect x="70" y="240" width="186" height="72" rx="8" fill="#F8FAFC" stroke="#E2E8F0" />
          <rect x="86" y="82" width="96" height="12" rx="6" fill="#1E293B" />
          <rect x="86" y="104" width="64" height="8" rx="4" fill="#94A3B8" />
        </g>
      );
    case "homepage-refresh":
      return (
        <g>
          <rect x="60" y="42" width="520" height="316" rx="14" fill="#FFFFFF" stroke="#E2E8F0" />
          <rect x="60" y="42" width="520" height="148" rx="14" fill="#1E293B" />
          <rect x="108" y="148" width="424" height="68" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />
          <rect x="128" y="168" width="110" height="28" rx="6" fill="#F1F5F9" />
          <rect x="252" y="168" width="110" height="28" rx="6" fill="#F1F5F9" />
          <rect x="376" y="168" width="136" height="28" rx="6" fill="#E11D48" />
          <rect x="108" y="236" width="132" height="96" rx="8" fill="#F1F5F9" />
          <rect x="254" y="236" width="132" height="96" rx="8" fill="#F1F5F9" />
          <rect x="400" y="236" width="132" height="96" rx="8" fill="#F1F5F9" />
        </g>
      );
    case "talk":
      return (
        <g>
          <rect x="68" y="46" width="504" height="308" rx="14" fill="#18181B" />
          <rect x="112" y="90" width="240" height="22" rx="6" fill="#A78BFA" />
          <rect x="112" y="132" width="380" height="14" rx="6" fill="#52525B" />
          <rect x="112" y="160" width="310" height="14" rx="6" fill="#52525B" />
          <rect x="112" y="216" width="128" height="86" rx="8" fill="#27272A" stroke="#3F3F46" />
          <rect x="256" y="216" width="128" height="86" rx="8" fill="#27272A" stroke="#3F3F46" />
          <rect x="400" y="216" width="128" height="86" rx="8" fill="#27272A" stroke="#3F3F46" />
        </g>
      );
    case "mobile-app":
      return (
        <g>
          <rect x="218" y="34" width="204" height="332" rx="28" fill="#111827" />
          <rect x="230" y="54" width="180" height="292" rx="18" fill="#FFFFFF" />
          <rect x="248" y="76" width="144" height="68" rx="10" fill="#EFF6FF" />
          <path d="M262 126 L288 106 L314 114 L344 88 L376 96" stroke="#0284C7" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="248" y="162" width="144" height="44" rx="8" fill="#F8FAFC" stroke="#E2E8F0" />
          <rect x="248" y="218" width="144" height="44" rx="8" fill="#F8FAFC" stroke="#E2E8F0" />
          <rect x="248" y="274" width="144" height="44" rx="8" fill="#F8FAFC" stroke="#E2E8F0" />
        </g>
      );
    case "emails":
      return (
        <g>
          <rect x="148" y="38" width="344" height="324" rx="14" fill="#FFFFFF" stroke="#E2E8F0" />
          <rect x="148" y="38" width="344" height="72" rx="14" fill="#059669" />
          <rect x="180" y="136" width="280" height="16" rx="6" fill="#1F2937" />
          <rect x="180" y="168" width="220" height="10" rx="5" fill="#9CA3AF" />
          <rect x="180" y="198" width="130" height="74" rx="8" fill="#ECFDF5" />
          <rect x="330" y="198" width="130" height="74" rx="8" fill="#ECFDF5" />
          <rect x="236" y="294" width="168" height="38" rx="8" fill="#111827" />
        </g>
      );
    case "segment-builder":
      return (
        <g>
          <rect x="68" y="48" width="504" height="304" rx="14" fill="#FFFFFF" stroke="#E2E8F0" />
          <rect x="96" y="82" width="448" height="58" rx="8" fill="#F8FAFC" stroke="#CBD5E1" />
          <rect x="114" y="100" width="96" height="22" rx="6" fill="#DBEAFE" />
          <rect x="224" y="100" width="118" height="22" rx="6" fill="#E2E8F0" />
          <rect x="356" y="100" width="120" height="22" rx="6" fill="#FFFFFF" stroke="#CBD5E1" />
          <rect x="128" y="156" width="48" height="24" rx="12" fill="#2563EB" />
          <rect x="96" y="196" width="448" height="58" rx="8" fill="#F8FAFC" stroke="#CBD5E1" />
          <rect x="114" y="214" width="128" height="22" rx="6" fill="#DBEAFE" />
          <rect x="256" y="214" width="96" height="22" rx="6" fill="#E2E8F0" />
          <rect x="96" y="282" width="150" height="36" rx="8" fill="#111827" />
        </g>
      );
    case "ab-testing":
      return (
        <g>
          <rect x="68" y="48" width="240" height="304" rx="14" fill="#FFFFFF" stroke="#CBD5E1" />
          <rect x="332" y="48" width="240" height="304" rx="14" fill="#FFFFFF" stroke="#0D9488" strokeWidth="2.5" />
          <rect x="94" y="84" width="84" height="24" rx="12" fill="#E2E8F0" />
          <rect x="358" y="84" width="96" height="24" rx="12" fill="#CCFBF1" />
          <rect x="94" y="138" width="188" height="90" rx="8" fill="#F1F5F9" />
          <rect x="358" y="138" width="188" height="90" rx="8" fill="#F0FDFA" />
          <rect x="94" y="256" width="140" height="38" rx="8" fill="#64748B" />
          <rect x="358" y="256" width="140" height="38" rx="8" fill="#0D9488" />
        </g>
      );
    default:
      return (
        <g>
          <rect x="68" y="46" width="504" height="308" rx="14" fill="#FFFFFF" stroke="#E2E8F0" />
          <rect x="98" y="78" width="160" height="20" rx="6" fill="#111827" />
          <rect x="98" y="114" width="290" height="12" rx="6" fill="#CBD5E1" />
          <rect x="98" y="148" width="212" height="168" rx="10" fill="#F8FAFC" stroke="#E2E8F0" />
          <rect x="330" y="148" width="212" height="76" rx="10" fill="#EEF2FF" />
          <rect x="330" y="240" width="212" height="76" rx="10" fill="#F1F5F9" />
        </g>
      );
  }
}
