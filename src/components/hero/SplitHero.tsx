import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import heroDesignerImg from "../../assets/personal/hero-designer-portrait.webp";
import heroCoderImg from "../../assets/personal/hero-coder-portrait.webp";
import { ArrowLeftIcon, ArrowRightIcon } from "../graphics/ArrowIcons";

type MobileFocus = "balanced" | "designer" | "developer";

export const SplitHero: React.FC = () => {
  const navigate = useNavigate();
  const containerRef = useRef<HTMLDivElement>(null);
  const mobileStageRef = useRef<HTMLDivElement>(null);
  const [xp, setXp] = useState(520);
  const [entered, setEntered] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  });
  const targetRef = useRef(520);
  const currentRef = useRef(520);
  const rafRef = useRef<number | null>(null);

  // Mobile touch-swipe / horizontal drag interactive split state
  const [mobileFocus, setMobileFocus] = useState<MobileFocus>("balanced");
  const [mobileDragX, setMobileDragX] = useState<number | null>(null);
  const [isDraggingMobile, setIsDraggingMobile] = useState(false);
  const dragSessionRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    lastX: number;
    intent: "pending" | "horizontal" | "vertical";
    moved: boolean;
    startedOnLink: boolean;
  } | null>(null);
  const suppressNextClickRef = useRef(false);

  useEffect(() => {
    const t = window.setTimeout(() => setEntered(true), 60);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    let active = true;

    const tick = () => {
      if (!active) return;
      const diff = targetRef.current - currentRef.current;
      if (Math.abs(diff) > 0.25) {
        currentRef.current += diff * 0.11;
        setXp(currentRef.current);
      } else if (currentRef.current !== targetRef.current) {
        currentRef.current = targetRef.current;
        setXp(currentRef.current);
      }
      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);
    return () => {
      active = false;
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = Math.max(0, Math.min(1040, e.clientX - rect.left));
    targetRef.current = relX;
  };

  const handleMouseLeave = () => {
    targetRef.current = 520;
  };

  // Zeno-eased visual geometry derived from xp in [0, 1040], rest = 520
  const delta = 520 - xp; // positive when pointer is on left (designer) side
  const seamX = Math.max(160, Math.min(880, 520 + delta * 0.72));
  const shiftX = delta * 0.08;
  const bgParallaxX = delta * 0.05;

  const designerOpacity = Math.max(0.08, Math.min(1, (1040 - xp) / 520));
  const coderOpacity = Math.max(0.08, Math.min(1, xp / 520));

  // Derived mobile interactive geometry:
  // pos in [0.12, 0.88] -> 0.5 balanced, < 0.5 Designer focused (left), > 0.5 Developer focused (right)
  const clampMobilePos = (val: number) => Math.max(0.12, Math.min(0.88, val));
  const mobilePos =
    mobileDragX !== null
      ? mobileDragX
      : mobileFocus === "designer"
        ? 0.14
        : mobileFocus === "developer"
          ? 0.86
          : 0.5;
  const mobileSeamPct = Math.round((1 - mobilePos) * 1000) / 10;
  const mobileShiftX = (0.5 - mobilePos) * 18;
  const mobileDesignerOpacity = Math.max(0.22, Math.min(1, (1 - mobilePos) * 1.45));
  const mobileCoderOpacity = Math.max(0.22, Math.min(1, mobilePos * 1.45));

  const getRelativeXRatio = (clientX: number) => {
    const el = mobileStageRef.current;
    if (!el) return 0.5;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return 0.5;
    return clampMobilePos((clientX - rect.left) / rect.width);
  };

  const handleMobilePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    const targetEl = e.target as HTMLElement | null;
    dragSessionRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      intent: "pending",
      moved: false,
      startedOnLink: Boolean(targetEl?.closest("a")),
    };
    suppressNextClickRef.current = false;
  };

  const handleMobilePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const session = dragSessionRef.current;
    if (!session || session.pointerId !== e.pointerId) return;

    const dx = e.clientX - session.startX;
    const dy = e.clientY - session.startY;
    session.lastX = e.clientX;

    if (session.intent === "pending") {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      if (Math.abs(dy) > Math.abs(dx) * 1.1) {
        session.intent = "vertical";
        return;
      }
      session.intent = "horizontal";
      session.moved = true;
      suppressNextClickRef.current = true;
      setIsDraggingMobile(true);
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if pointer capture unsupported
      }
    }

    if (session.intent === "horizontal") {
      setMobileDragX(getRelativeXRatio(e.clientX));
    }
  };

  const finishMobileGesture = (e: React.PointerEvent<HTMLDivElement>, cancelled = false) => {
    const session = dragSessionRef.current;
    if (!session || session.pointerId !== e.pointerId) return;
    dragSessionRef.current = null;
    setIsDraggingMobile(false);

    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore
      }
    }

    if (cancelled || session.intent === "vertical") {
      setMobileDragX(null);
      return;
    }

    if (session.moved) {
      const dx = e.clientX - session.startX;
      const endPos = getRelativeXRatio(e.clientX);
      if (dx <= -26 || endPos < 0.42) {
        setMobileFocus("designer");
      } else if (dx >= 26 || endPos > 0.58) {
        setMobileFocus("developer");
      } else {
        setMobileFocus("balanced");
      }
      setMobileDragX(null);
      window.setTimeout(() => {
        suppressNextClickRef.current = false;
      }, 60);
      return;
    }

    setMobileDragX(null);

    // Pure tap on non-link portrait surface focuses side first, then opens route on second tap
    if (!session.startedOnLink) {
      const tapPos = getRelativeXRatio(e.clientX);
      const tappedSide: MobileFocus = tapPos < 0.5 ? "designer" : "developer";
      if (mobileFocus === "balanced") {
        setMobileFocus(tappedSide);
      } else if (mobileFocus === tappedSide) {
        navigate(tappedSide === "designer" ? "/designer" : "/developer");
      } else {
        setMobileFocus(tappedSide);
      }
    }
  };

  const handleMobileKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setMobileFocus("designer");
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setMobileFocus("developer");
    } else if (e.key === "Escape" || e.key === "Home") {
      setMobileFocus("balanced");
    } else if (e.key === "Enter" && mobileFocus !== "balanced") {
      navigate(mobileFocus === "designer" ? "/designer" : "/developer");
    }
  };

  return (
    <section className="hero-section" id="section">
      {/* Desktop Interactive Split Hero (>= 1140px) */}
      <div
        ref={containerRef}
        id="face"
        className="hero-face-desktop"
        style={{ isolation: "isolate", backgroundColor: "#ffffff" }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {/* Left link: designer -> /designer */}
        <Link
          to="/designer"
          id="designer"
          className="hero-side-link is-designer"
          aria-label="Explore Designer portfolio"
        >
          <div
            id="designer-desc"
            className="hero-side-desc"
            style={{
              opacity: entered ? designerOpacity : 0,
              transform: entered ? "translateY(0)" : "translateY(12px)",
              transition: entered ? "none" : "opacity 0.6s ease, transform 0.6s ease",
            }}
          >
            <h2>designer</h2>
            <p>Explore my creativity — brand identity, visual direction, and UI/UX design.</p>
          </div>
        </Link>

        {/* Right link: developer -> /developer */}
        <Link
          to="/developer"
          id="coder"
          className="hero-side-link is-coder"
          aria-label="Explore Developer portfolio"
        >
          <div
            id="coder-desc"
            className="hero-side-desc"
            style={{
              opacity: entered ? coderOpacity : 0,
              transform: entered ? "translateY(0)" : "translateY(12px)",
              transition: entered ? "none" : "opacity 0.6s ease, transform 0.6s ease",
            }}
          >
            <h2>developer</h2>
            <p>Full-stack developer building React interfaces, APIs, and production web apps.</p>
          </div>
        </Link>

        {/* Decorative paint splatter behind designer shoulder */}
        <div
          id="designer-bg"
          className="hero-bg-layer is-designer"
          style={{
            opacity: entered ? designerOpacity * 0.92 : 0,
            transform: `translateX(${bgParallaxX}px)`,
            transition: entered ? "none" : "opacity 0.9s ease 0.2s",
          }}
        >
          <svg viewBox="0 0 420 210" fill="none" aria-hidden="true" style={{ width: "100%", height: "100%" }}>
            <path
              d="M28 195 C46 150, 74 118, 108 134 C122 140, 120 175, 134 195 Z"
              fill="#F3D677"
              opacity="0.65"
            />
            <path
              d="M72 195 C92 140, 130 112, 162 128 C176 135, 166 172, 180 195 Z"
              fill="#92C9C2"
              opacity="0.62"
            />
            <path
              d="M8 198 C24 168, 56 156, 86 168 C102 174, 102 190, 114 198 Z"
              fill="#E7A79B"
              opacity="0.6"
            />
            <circle cx="48" cy="128" r="5" fill="#DFAD36" opacity="0.55" />
            <circle cx="118" cy="102" r="3.5" fill="#5FB2A8" opacity="0.6" />
          </svg>
        </div>

        {/* Decorative code snippets behind coder shoulder */}
        <div
          id="coder-bg"
          className="hero-bg-layer is-coder"
          style={{
            opacity: entered ? coderOpacity * 0.55 : 0,
            transform: `translateX(${bgParallaxX}px)`,
            transition: entered ? "none" : "opacity 0.9s ease 0.2s",
            fontFamily: "var(--font-mono)",
            fontSize: "1.4rem",
            lineHeight: 1.55,
            color: "#888888",
            textAlign: "right",
            padding: "2.4rem 3.2rem 0 0",
          }}
        >
          <div>&lt;App /&gt;</div>
          <div>FastAPI &middot; Python</div>
          <div>class=&quot;full-stack&quot;&gt;</div>
          <div style={{ fontSize: "2.1rem", fontWeight: 600, color: "#666666" }}>
            React &middot; TS
          </div>
          <div>Firebase &amp; REST</div>
          <div>Tailwind CSS3</div>
        </div>

        {/* Designer Painted Half-Face Layer (clipped at seamX) */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            clipPath: `inset(0 ${1040 - seamX}px 0 0)`,
            pointerEvents: "none",
            zIndex: 6,
            mixBlendMode: "multiply",
            transform: entered
              ? `translateX(${shiftX}px)`
              : "translateX(-120px)",
            opacity: entered ? 1 : 0,
            transition: entered
              ? "none"
              : "transform 0.9s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.8s ease",
          }}
        >
          <img
            src={heroDesignerImg}
            width={900}
            height={900}
            loading="eager"
            decoding="async"
            alt="Digvijay Vaghela illustrated designer portrait"
            style={{
              position: "absolute",
              left: "50%",
              top: "-24px",
              width: "640px",
              height: "640px",
              maxWidth: "none",
              transform: "translateX(-50%)",
              filter: "brightness(1.03) contrast(1.04)",
              objectFit: "contain",
            }}
          />
        </div>

        {/* Coder Monochrome Photo Half-Face Layer (clipped at seamX) */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            clipPath: `inset(0 0 0 ${seamX}px)`,
            pointerEvents: "none",
            zIndex: 5,
            mixBlendMode: "multiply",
            transform: entered
              ? `translateX(${shiftX}px)`
              : "translateX(120px)",
            opacity: entered ? 1 : 0,
            transition: entered
              ? "none"
              : "transform 0.9s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.8s ease",
          }}
        >
          <img
            src={heroCoderImg}
            width={900}
            height={900}
            loading="eager"
            decoding="async"
            alt="Digvijay Vaghela monochrome developer portrait"
            style={{
              position: "absolute",
              left: "50%",
              top: "-24px",
              width: "640px",
              height: "640px",
              maxWidth: "none",
              transform: "translateX(-50%)",
              filter: "brightness(1.03) contrast(1.04)",
              objectFit: "contain",
            }}
          />
        </div>
      </div>

      {/* Mobile / Tablet Touch-Interactive Split Hero (< 1140px) */}
      <div className="hero-face-mobile">
        <div
          ref={mobileStageRef}
          className={`hero-mobile-stage is-${mobileFocus} ${isDraggingMobile ? "is-dragging" : ""}`}
          role="region"
          tabIndex={0}
          aria-label="Interactive Designer and Developer hero. Drag or use Left and Right arrow keys to explore Designer or Developer."
          onPointerDown={handleMobilePointerDown}
          onPointerMove={handleMobilePointerMove}
          onPointerUp={(e) => finishMobileGesture(e, false)}
          onPointerCancel={(e) => finishMobileGesture(e, true)}
          onClickCapture={(e) => {
            if (suppressNextClickRef.current) {
              e.preventDefault();
              e.stopPropagation();
            }
          }}
          onKeyDown={handleMobileKeyDown}
        >
          {/* Identity Overlays positioned above portrait shoulders */}
          <Link
            to="/designer"
            className={`hero-mobile-identity is-designer ${mobileFocus === "designer" ? "is-active" : ""}`}
            style={{ opacity: entered ? mobileDesignerOpacity : 0 }}
            aria-label="Explore Designer work"
          >
            <h2>designer</h2>
            <p>Brand, posters &amp; UI/UX</p>
            <span className="hero-mobile-open-link">
              <span>Explore Designer</span>
              <ArrowRightIcon size={13} />
            </span>
          </Link>

          <Link
            to="/developer"
            className={`hero-mobile-identity is-coder ${mobileFocus === "developer" ? "is-active" : ""}`}
            style={{ opacity: entered ? mobileCoderOpacity : 0 }}
            aria-label="Explore Developer case studies"
          >
            <h2>developer</h2>
            <p>React, TS &amp; FastAPI</p>
            <span className="hero-mobile-open-link">
              <span>Explore Developer</span>
              <ArrowRightIcon size={13} />
            </span>
          </Link>

          {/* Subtle background accents moving dynamically with focus */}
          <div
            className="hero-mobile-bg-left"
            style={{ opacity: mobileDesignerOpacity * 0.72 }}
            aria-hidden="true"
          >
            <svg viewBox="0 0 220 120" fill="none" style={{ width: "100%", height: "100%" }}>
              <path d="M12 118 C28 84, 54 66, 78 78 C90 84, 88 106, 98 118 Z" fill="#F3D677" opacity="0.7" />
              <path d="M52 118 C68 78, 98 62, 124 76 C134 82, 128 106, 138 118 Z" fill="#92C9C2" opacity="0.65" />
              <path d="M0 118 C14 96, 36 88, 56 96 C66 100, 68 110, 74 118 Z" fill="#E7A79B" opacity="0.65" />
            </svg>
          </div>

          <div
            className="hero-mobile-bg-right"
            style={{ opacity: mobileCoderOpacity * 0.45 }}
            aria-hidden="true"
          >
            <div>&lt;App /&gt;</div>
            <div>FastAPI &middot; Python</div>
            <div>React &middot; TS</div>
          </div>

          {/* Synchronized Split Portrait Stage */}
          <div
            className="hero-mobile-portrait-clip is-designer"
            style={{
              clipPath: `inset(0 ${Math.max(0, 100 - mobileSeamPct)}% 0 0)`,
              transform: `translateX(${mobileShiftX}px)`,
              transition: isDraggingMobile
                ? "none"
                : "clip-path 0.36s cubic-bezier(0.22, 1, 0.36, 1), transform 0.36s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            <img
              src={heroDesignerImg}
              width={900}
              height={900}
              loading="eager"
              decoding="async"
              alt="Digvijay Vaghela visual designer portrait half"
              draggable={false}
            />
          </div>

          <div
            className="hero-mobile-portrait-clip is-coder"
            style={{
              clipPath: `inset(0 0 0 ${Math.max(0, mobileSeamPct)}%)`,
              transform: `translateX(${mobileShiftX}px)`,
              transition: isDraggingMobile
                ? "none"
                : "clip-path 0.36s cubic-bezier(0.22, 1, 0.36, 1), transform 0.36s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            <img
              src={heroCoderImg}
              width={900}
              height={900}
              loading="eager"
              decoding="async"
              alt="Digvijay Vaghela full-stack developer portrait half"
              draggable={false}
            />
          </div>

          {/* Dynamic Split Seam Hairline + Subtle Gesture Handle */}
          <div
            className="hero-mobile-seam"
            style={{
              left: `${mobileSeamPct}%`,
              transition: isDraggingMobile
                ? "none"
                : "left 0.36s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
            aria-hidden="true"
          >
            <span className="hero-mobile-handle">
              <ArrowLeftIcon size={11} className="" />
              <ArrowRightIcon size={11} className="" />
            </span>
          </div>

          <div className="hero-mobile-hint" aria-hidden="true">
            {mobileFocus === "balanced"
              ? "Drag or swipe left / right"
              : mobileFocus === "designer"
                ? "Designer active — tap portrait or swipe right"
                : "Developer active — tap portrait or swipe left"}
          </div>
        </div>
      </div>
    </section>
  );
};
