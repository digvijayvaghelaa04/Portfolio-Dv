export function PremiumBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[-1] pointer-events-none overflow-hidden bg-[#F4F0E6] dark:bg-[#181714] transition-colors duration-500"
    >
      {/* Subtle architectural vertical grid margins on desktop */}
      <div className="hidden lg:block container-fluid h-full border-x border-[#B8AD9B]/25 dark:border-[#36322A]/50" />

      {/* Subtle warm top paper vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(161,124,82,0.06),transparent_65%)] dark:bg-[radial-gradient(ellipse_at_top,_rgba(196,155,108,0.05),transparent_65%)]" />
    </div>
  );
}
