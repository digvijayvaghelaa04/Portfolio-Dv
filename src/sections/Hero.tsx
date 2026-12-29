import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  Download,
  Instagram,
  MessageCircle,
} from "lucide-react";
import { portfolioData } from "../data/portfolioData";

export function Hero() {
  const [currentRole, setCurrentRole] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const roles = portfolioData.personal.roles;

  useEffect(() => {
    if (prefersReducedMotion) return;
    const interval = window.setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 3200);
    return () => window.clearInterval(interval);
  }, [prefersReducedMotion, roles.length]);

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  const socialLinks = [
    { icon: Github, link: portfolioData.social.github, label: "GitHub" },
    { icon: Linkedin, link: portfolioData.social.linkedin, label: "LinkedIn" },
    {
      icon: Instagram,
      link: portfolioData.social.instagram,
      label: "Instagram",
    },
    {
      icon: MessageCircle,
      link: portfolioData.personal.whatsapp,
      label: "WhatsApp",
    },
    {
      icon: Mail,
      link: `mailto:${portfolioData.personal.email}`,
      label: "Email",
    },
  ];

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative pt-6 md:pt-8 pb-14 md:pb-18 border-b border-[#B8AD9B]/55 dark:border-[#36322A]"
    >
      <div className="container-fluid relative z-10">
        {/* Editorial Cover Top Rule */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-7 md:mb-10 border-b border-[#B8AD9B]/60 dark:border-[#36322A]">
          <p className="font-mono-meta text-[11px] uppercase tracking-[0.2em] text-[#5A574E] dark:text-[#ABA292]">
            PERSONAL PORTFOLIO · 2026
          </p>
          <div className="inline-flex items-center gap-2 font-mono-meta text-[11px] uppercase tracking-[0.16em] text-[#555C43] dark:text-[#8B9474]">
            <span className="w-2 h-2 rounded-full bg-[#555C43] dark:bg-[#8B9474]" />
            <span>Seeking Full-Time React &amp; Frontend Roles</span>
          </div>
        </div>

        {/* Asymmetric 12-Column Cover Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            <p className="font-mono-meta text-xs uppercase tracking-[0.22em] text-[#A17C52] dark:text-[#C49B6C] mb-4">
              React.js &amp; Frontend Developer
            </p>

            <h1 id="hero-heading" className="font-serif font-semibold text-[#25251F] dark:text-[#EFEAE0] mb-6">
              Digvijay
              <br />
              <span className="text-[#555C43] dark:text-[#C49B6C]">Vaghela</span>
            </h1>

            <div className="h-[28px] overflow-hidden mb-6 border-l-2 border-[#A17C52] dark:border-[#C49B6C] pl-4 flex items-center">
              <AnimatePresence mode="wait">
                <motion.p
                  key={currentRole}
                  initial={prefersReducedMotion ? false : { y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={prefersReducedMotion ? undefined : { y: -10, opacity: 0 }}
                  transition={{ duration: 0.28 }}
                  className="font-medium text-base md:text-lg text-[#25251F] dark:text-[#EFEAE0]"
                >
                  {roles[currentRole]}
                </motion.p>
              </AnimatePresence>
            </div>

            <p className="text-[#5A574E] dark:text-[#ABA292] max-w-xl text-base md:text-[17px] leading-relaxed mb-7">
              {portfolioData.personal.tagline} {portfolioData.personal.description}
            </p>

            {/* Primary Architectural Actions */}
            <div className="flex flex-wrap items-center gap-3.5 mb-8">
              <button
                type="button"
                data-magnetic
                onClick={() => scrollToSection("projects")}
                className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#25251F] dark:bg-[#EFEAE0] text-[#F4F0E6] dark:text-[#181714] text-sm font-semibold tracking-wide hover:bg-[#555C43] dark:hover:bg-[#C49B6C] transition-colors w-full sm:w-auto"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                type="button"
                data-magnetic
                onClick={() => scrollToSection("contact")}
                className="px-7 py-3.5 border border-[#25251F]/30 dark:border-[#EFEAE0]/30 text-[#25251F] dark:text-[#EFEAE0] text-sm font-semibold tracking-wide hover:bg-[#E8E0D0] dark:hover:bg-[#26231D] transition-colors w-full sm:w-auto"
              >
                Contact Me
              </button>

              <a
                href={portfolioData.personal.cvUrl}
                download="Digvijay_Vaghela_CV.pdf"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-[#5A574E] dark:text-[#ABA292] hover:text-[#25251F] dark:hover:text-[#EFEAE0] underline underline-offset-4 decoration-[#B8AD9B] hover:decoration-[#555C43] transition-colors w-full sm:w-auto"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Social Index Strip */}
            <div className="pt-6 border-t border-[#B8AD9B]/55 dark:border-[#36322A] flex flex-wrap items-center gap-3">
              <span className="font-mono-meta text-[11px] uppercase tracking-[0.18em] text-[#5A574E] dark:text-[#ABA292] mr-2">
                Elsewhere
              </span>
              {socialLinks.map(({ icon: Icon, link, label }) => (
                <a
                  key={label}
                  href={link}
                  target={link.startsWith("http") ? "_blank" : undefined}
                  rel={link.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={label}
                  data-magnetic
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#B8AD9B]/60 dark:border-[#36322A] text-xs font-medium text-[#25251F] dark:text-[#EFEAE0] hover:bg-[#E8E0D0] dark:hover:bg-[#26231D] transition-colors"
                >
                  <Icon className="w-3.5 h-3.5 text-[#555C43] dark:text-[#C49B6C]" />
                  <span>{label}</span>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right Editorial Portrait Plate */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <div className="editorial-sheet p-3 sm:p-4 max-w-sm sm:max-w-md w-full mx-auto lg:ml-auto">
              <div className="aspect-[4/5] w-full overflow-hidden bg-[#E8E0D0] dark:bg-[#26231D] border border-[#B8AD9B]/60 dark:border-[#36322A]">
                <img
                  src={portfolioData.personal.avatar}
                  alt={`${portfolioData.personal.name} — React.js and Frontend Developer portrait`}
                  width={760}
                  height={1013}
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="pt-3.5 pb-1 flex items-center justify-between gap-2 border-t border-[#B8AD9B]/50 dark:border-[#36322A] mt-3.5">
                <span className="font-mono-meta text-[10px] uppercase tracking-[0.18em] text-[#5A574E] dark:text-[#ABA292]">
                  Plate 01 · Digvijay Vaghela
                </span>
                <span className="font-mono-meta text-[10px] uppercase tracking-[0.18em] text-[#A17C52] dark:text-[#C49B6C]">
                  MCA &rsquo;26
                </span>
              </div>
            </div>

            <div className="max-w-sm sm:max-w-md w-full mx-auto lg:ml-auto grid grid-cols-3 border-x border-b border-[#B8AD9B]/60 dark:border-[#36322A] bg-[#E8E0D0]/45 dark:bg-[#211F1A]/70 text-left">
              {[
                { label: "Frontend", value: "React · TS" },
                { label: "Backend", value: "Python · FastAPI" },
                { label: "Work", value: "Freelance Web Developer" },
              ].map((col, idx) => (
                <div
                  key={col.label}
                  className={`p-3 ${
                    idx < 2
                      ? "border-r border-[#B8AD9B]/50 dark:border-[#36322A]"
                      : ""
                  }`}
                >
                  <p className="font-mono-meta text-[10px] uppercase tracking-wider text-[#5A574E] dark:text-[#ABA292]">
                    {col.label}
                  </p>
                  <p className="text-xs font-semibold leading-snug text-[#25251F] dark:text-[#EFEAE0] mt-0.5">
                    {col.value}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
