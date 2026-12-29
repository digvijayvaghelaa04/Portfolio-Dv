import { useEffect, useRef } from "react";
import { useTheme } from "../../context/ThemeContext";

interface TrailPoint {
  x: number;
  y: number;
  age: number;
}

interface DustMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  age: number;
  maxAge: number;
  rotation: number;
  vRot: number;
  rgb: readonly [number, number, number];
  peakAlpha: number;
}

type CursorMode = "default" | "interactive" | "project" | "hidden";

const DESKTOP_MIN_WIDTH = 768;
const TRAIL_MAX_POINTS = 18;
const TRAIL_MAX_AGE = 0.28;
const MAX_MOTES = 20;
const MAGNETIC_MAX_SHIFT = 4.5;

const LIGHT_MOTES = [
  { rgb: [161, 124, 82] as const, alpha: 0.42 }, // Muted bronze
  { rgb: [85, 92, 67] as const, alpha: 0.34 }, // Deep olive
  { rgb: [37, 37, 31] as const, alpha: 0.26 }, // Charcoal ink
] as const;

const DARK_MOTES = [
  { rgb: [196, 155, 108] as const, alpha: 0.46 }, // Antique bronze
  { rgb: [244, 240, 230] as const, alpha: 0.36 }, // Warm ivory
  { rgb: [139, 148, 116] as const, alpha: 0.34 }, // Sage olive
] as const;

export function EditorialCursor() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const followerRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);

  const { theme } = useTheme();
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    const follower = followerRef.current;
    if (!follower) return;
    const state = follower.dataset.state as CursorMode | undefined;
    const isDark = theme === "dark";
    if (state === "project") {
      follower.style.backgroundColor = isDark
        ? "rgba(239, 234, 224, 0.94)"
        : "rgba(37, 37, 31, 0.94)";
      follower.style.borderColor = isDark ? "#C49B6C" : "#A17C52";
      follower.style.color = isDark ? "#181714" : "#F4F0E6";
    } else if (state === "interactive") {
      follower.style.backgroundColor = isDark
        ? "rgba(196, 155, 108, 0.08)"
        : "rgba(161, 124, 82, 0.08)";
      follower.style.borderColor = isDark
        ? "rgba(196, 155, 108, 0.72)"
        : "rgba(85, 92, 67, 0.65)";
    } else {
      follower.style.borderColor = isDark
        ? "rgba(196, 155, 108, 0.45)"
        : "rgba(161, 124, 82, 0.5)";
    }
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const follower = followerRef.current;
    const label = labelRef.current;
    if (!canvas || !follower || !label) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reducedMotionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarsePointerMq = window.matchMedia("(pointer: coarse)");
    const noHoverMq = window.matchMedia("(hover: none)");

    const trail: TrailPoint[] = [];
    const motes: DustMote[] = [];

    let rafId: number | null = null;
    let lastFrameTime = 0;
    let colorIndex = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;

    let pointerActive = false;
    let pointerPressed = false;
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let lastSpawnPoint: { x: number; y: number } | null = null;
    let currentMode: CursorMode = "default";
    let activeMagneticEl: HTMLElement | null = null;

    const isAllowed = () =>
      !reducedMotionMq.matches &&
      !coarsePointerMq.matches &&
      !noHoverMq.matches &&
      window.innerWidth >= DESKTOP_MIN_WIDTH;

    const resetMagnetic = (el?: HTMLElement | null) => {
      const target = el ?? activeMagneticEl;
      if (target) {
        target.style.transform = "";
        target.style.willChange = "";
        if (target === activeMagneticEl) activeMagneticEl = null;
      }
    };

    const applyModeStyles = (mode: CursorMode) => {
      currentMode = mode;
      const isDark = themeRef.current === "dark";

      if (!pointerActive || mode === "hidden") {
        follower.style.opacity = "0";
        label.style.opacity = "0";
        return;
      }

      follower.style.opacity = "1";
      const pressScale = pointerPressed ? 0.88 : 1;

      if (mode === "project") {
        follower.style.width = "58px";
        follower.style.height = "58px";
        follower.style.borderRadius = "9999px";
        follower.style.backgroundColor = isDark
          ? "rgba(239, 234, 224, 0.94)"
          : "rgba(37, 37, 31, 0.94)";
        follower.style.borderColor = isDark ? "#C49B6C" : "#A17C52";
        follower.style.borderWidth = "1px";
        follower.style.color = isDark ? "#181714" : "#F4F0E6";
        follower.dataset.state = "project";
        label.style.opacity = "1";
        follower.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%) scale(${pressScale})`;
        return;
      }

      label.style.opacity = "0";

      if (mode === "interactive") {
        follower.style.width = "38px";
        follower.style.height = "38px";
        follower.style.borderRadius = "2px";
        follower.style.backgroundColor = isDark
          ? "rgba(196, 155, 108, 0.08)"
          : "rgba(161, 124, 82, 0.08)";
        follower.style.borderColor = isDark
          ? "rgba(196, 155, 108, 0.72)"
          : "rgba(85, 92, 67, 0.65)";
        follower.style.borderWidth = "1px";
        follower.dataset.state = "interactive";
      } else {
        follower.style.width = "24px";
        follower.style.height = "24px";
        follower.style.borderRadius = "9999px";
        follower.style.backgroundColor = "transparent";
        follower.style.borderColor = isDark
          ? "rgba(196, 155, 108, 0.45)"
          : "rgba(161, 124, 82, 0.5)";
        follower.style.borderWidth = "1px";
        follower.dataset.state = "default";
      }

      follower.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%) scale(${pressScale})`;
    };

    const clearAll = () => {
      trail.length = 0;
      motes.length = 0;
      lastSpawnPoint = null;
      pointerActive = false;
      pointerPressed = false;
      resetMagnetic();
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      follower.style.opacity = "0";
      label.style.opacity = "0";
    };

    const resizeCanvas = () => {
      if (!isAllowed()) {
        clearAll();
        return;
      }
      width = Math.max(1, window.innerWidth);
      height = Math.max(1, window.innerHeight);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    };

    const spawnMote = (x: number, y: number, dx: number, dy: number) => {
      if (motes.length >= MAX_MOTES) {
        motes.shift();
      }
      const palette = themeRef.current === "dark" ? DARK_MOTES : LIGHT_MOTES;
      const swatch = palette[colorIndex % palette.length];
      colorIndex += 1;

      motes.push({
        x: x + (Math.random() - 0.5) * 6,
        y: y + (Math.random() - 0.5) * 6,
        vx: -dx * 0.6 + (Math.random() - 0.5) * 18,
        vy: -dy * 0.6 + (Math.random() - 0.7) * 18,
        size: 1.3 + Math.random() * 1.4,
        age: 0,
        maxAge: 0.48 + Math.random() * 0.34,
        rotation: Math.random() * Math.PI,
        vRot: (Math.random() - 0.5) * 2.4,
        rgb: swatch.rgb,
        peakAlpha: swatch.alpha,
      });
    };

    const drawRibbon = (isDark: boolean) => {
      if (trail.length < 2) return;

      const strokeRgb = isDark ? "196, 155, 108" : "161, 124, 82";
      const accentRgb = isDark ? "239, 234, 224" : "85, 92, 67";

      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      for (let i = 1; i < trail.length; i += 1) {
        const prev = trail[i - 1];
        const curr = trail[i];
        const life = Math.max(0, 1 - curr.age / TRAIL_MAX_AGE);
        const progress = i / (trail.length - 1);
        const alpha = life * progress * (isDark ? 0.38 : 0.42);
        if (alpha <= 0.01) continue;

        ctx.beginPath();
        ctx.moveTo(prev.x, prev.y);
        if (i < trail.length - 1) {
          const next = trail[i + 1];
          const midX = (curr.x + next.x) * 0.5;
          const midY = (curr.y + next.y) * 0.5;
          ctx.quadraticCurveTo(curr.x, curr.y, midX, midY);
        } else {
          ctx.lineTo(curr.x, curr.y);
        }
        ctx.strokeStyle = `rgba(${strokeRgb}, ${alpha})`;
        ctx.lineWidth = Math.max(0.45, progress * 2.1 * life);
        ctx.stroke();

        // Hairline editorial double-nib accent near cursor tip
        if (progress > 0.55) {
          ctx.beginPath();
          ctx.moveTo(prev.x + 1.5, prev.y + 1.5);
          ctx.lineTo(curr.x + 1.5, curr.y + 1.5);
          ctx.strokeStyle = `rgba(${accentRgb}, ${alpha * 0.35})`;
          ctx.lineWidth = 0.65;
          ctx.stroke();
        }
      }
    };

    const drawMotes = (dt: number) => {
      for (let i = motes.length - 1; i >= 0; i -= 1) {
        const m = motes[i];
        m.age += dt;
        if (m.age >= m.maxAge) {
          motes.splice(i, 1);
          continue;
        }
        const progress = m.age / m.maxAge;
        m.vx *= 1 - Math.min(0.85, 2.4 * dt);
        m.vy = m.vy * (1 - Math.min(0.85, 2.0 * dt)) + 8 * dt;
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        m.rotation += m.vRot * dt;

        const fadeIn = Math.min(1, progress / 0.15);
        const fadeOut = Math.pow(1 - progress, 1.7);
        const alpha = m.peakAlpha * fadeIn * fadeOut;
        if (alpha <= 0.01) continue;

        const [r, g, b] = m.rgb;
        const s = m.size * (1 - progress * 0.35);

        ctx.save();
        ctx.translate(m.x, m.y);
        ctx.rotate(m.rotation);
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
        ctx.beginPath();
        ctx.moveTo(0, -s);
        ctx.lineTo(s * 0.72, 0);
        ctx.lineTo(0, s);
        ctx.lineTo(-s * 0.72, 0);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    };

    const renderFrame = (timestamp: number) => {
      if (!isAllowed() || document.hidden) {
        clearAll();
        return;
      }

      const dt = lastFrameTime
        ? Math.min((timestamp - lastFrameTime) / 1000, 0.05)
        : 0.016;
      lastFrameTime = timestamp;

      // Age trail nodes smoothly
      for (let i = trail.length - 1; i >= 0; i -= 1) {
        trail[i].age += dt;
        if (trail[i].age >= TRAIL_MAX_AGE) {
          trail.splice(i, 1);
        }
      }

      // Smooth damped spring interpolation for custom reticle
      const followRate = 1 - Math.exp(-18 * dt);
      currentX += (targetX - currentX) * followRate;
      currentY += (targetY - currentY) * followRate;

      const pressScale = pointerPressed ? 0.88 : 1;
      if (pointerActive && currentMode !== "hidden") {
        follower.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%) scale(${pressScale})`;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      drawRibbon(themeRef.current === "dark");
      drawMotes(dt);

      const settled =
        Math.abs(targetX - currentX) < 0.08 &&
        Math.abs(targetY - currentY) < 0.08;

      if (trail.length > 0 || motes.length > 0 || (pointerActive && !settled)) {
        rafId = window.requestAnimationFrame(renderFrame);
      } else {
        rafId = null;
        lastFrameTime = 0;
      }
    };

    const ensureLoop = () => {
      if (rafId === null && !document.hidden && isAllowed()) {
        lastFrameTime = 0;
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const resolveTargetContext = (targetEl: EventTarget | null) => {
      if (!(targetEl instanceof Element)) {
        resetMagnetic();
        return "default" as CursorMode;
      }

      if (targetEl.closest('input, textarea, select, [contenteditable="true"]')) {
        resetMagnetic();
        return "hidden" as CursorMode;
      }

      const magneticTarget = targetEl.closest<HTMLElement>("[data-magnetic]");
      if (activeMagneticEl && activeMagneticEl !== magneticTarget) {
        resetMagnetic(activeMagneticEl);
      }
      if (magneticTarget) {
        activeMagneticEl = magneticTarget;
      }

      if (targetEl.closest('[data-cursor="project"]')) {
        return "project" as CursorMode;
      }

      if (targetEl.closest('a, button, [role="button"], [role="tab"]')) {
        return "interactive" as CursorMode;
      }

      return "default" as CursorMode;
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType && event.pointerType !== "mouse") return;
      if (!isAllowed() || document.hidden) return;

      const x = event.clientX;
      const y = event.clientY;

      if (!pointerActive) {
        pointerActive = true;
        currentX = x;
        currentY = y;
      }

      targetX = x;
      targetY = y;

      const nextMode = resolveTargetContext(event.target);
      applyModeStyles(nextMode);

      // Update magnetic element subtle attraction
      if (activeMagneticEl) {
        const rect = activeMagneticEl.getBoundingClientRect();
        const cx = rect.left + rect.width * 0.5;
        const cy = rect.top + rect.height * 0.5;
        const normX = rect.width > 0 ? (x - cx) / (rect.width * 0.5) : 0;
        const normY = rect.height > 0 ? (y - cy) / (rect.height * 0.5) : 0;
        const pullX = Math.max(-MAGNETIC_MAX_SHIFT, Math.min(MAGNETIC_MAX_SHIFT, normX * MAGNETIC_MAX_SHIFT));
        const pullY = Math.max(-MAGNETIC_MAX_SHIFT, Math.min(MAGNETIC_MAX_SHIFT, normY * MAGNETIC_MAX_SHIFT));
        activeMagneticEl.style.willChange = "transform";
        activeMagneticEl.style.transition = "transform 180ms cubic-bezier(0.22, 1, 0.36, 1)";
        activeMagneticEl.style.transform = `translate3d(${pullX.toFixed(2)}px, ${pullY.toFixed(2)}px, 0)`;
      }

      // Append trail point & occasional delicate dust mote
      trail.push({ x, y, age: 0 });
      if (trail.length > TRAIL_MAX_POINTS) {
        trail.shift();
      }

      if (lastSpawnPoint) {
        const dx = x - lastSpawnPoint.x;
        const dy = y - lastSpawnPoint.y;
        const dist = Math.hypot(dx, dy);
        if (dist >= 18) {
          spawnMote(x, y, dx, dy);
          lastSpawnPoint = { x, y };
        }
      } else {
        lastSpawnPoint = { x, y };
      }

      ensureLoop();
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType && event.pointerType !== "mouse") return;
      if (!isAllowed()) return;
      pointerPressed = true;
      applyModeStyles(currentMode);
    };

    const handlePointerUp = () => {
      if (!pointerPressed) return;
      pointerPressed = false;
      applyModeStyles(currentMode);
    };

    const handlePointerLeaveWindow = (event: MouseEvent) => {
      if (event.relatedTarget === null) {
        clearAll();
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        clearAll();
      }
    };

    const handleConstraintChange = () => {
      if (!isAllowed()) {
        clearAll();
      } else {
        resizeCanvas();
      }
    };

    resizeCanvas();
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    document.addEventListener("mouseout", handlePointerLeaveWindow, { passive: true });
    window.addEventListener("blur", clearAll);
    window.addEventListener("resize", handleConstraintChange, { passive: true });
    document.addEventListener("visibilitychange", handleVisibilityChange);
    reducedMotionMq.addEventListener("change", handleConstraintChange);
    coarsePointerMq.addEventListener("change", handleConstraintChange);
    noHoverMq.addEventListener("change", handleConstraintChange);

    return () => {
      clearAll();
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      document.removeEventListener("mouseout", handlePointerLeaveWindow);
      window.removeEventListener("blur", clearAll);
      window.removeEventListener("resize", handleConstraintChange);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      reducedMotionMq.removeEventListener("change", handleConstraintChange);
      coarsePointerMq.removeEventListener("change", handleConstraintChange);
      noHoverMq.removeEventListener("change", handleConstraintChange);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        data-testid="editorial-cursor-canvas"
        className="hidden md:block pointer-events-none fixed inset-0 z-40 w-full h-full"
      />
      <div
        ref={followerRef}
        aria-hidden="true"
        data-testid="editorial-cursor-ring"
        data-state="default"
        style={{
          opacity: 0,
          width: "24px",
          height: "24px",
          transition:
            "width 200ms cubic-bezier(0.22, 1, 0.36, 1), height 200ms cubic-bezier(0.22, 1, 0.36, 1), border-radius 200ms ease, background-color 180ms ease, border-color 180ms ease, opacity 180ms ease",
        }}
        className="hidden md:flex fixed top-0 left-0 z-[60] pointer-events-none items-center justify-center border"
      >
        <span
          ref={labelRef}
          style={{ opacity: 0, transition: "opacity 140ms ease" }}
          className="font-mono-meta text-[9px] font-semibold uppercase tracking-[0.14em] leading-none select-none"
        >
          View
        </span>
      </div>
    </>
  );
}
