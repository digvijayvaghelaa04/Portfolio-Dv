import { ArrowUp, Github, Instagram, Linkedin } from "lucide-react";
import { portfolioData } from "../../data/portfolioData";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const socialLinks = [
    { icon: Linkedin, href: portfolioData.social.linkedin, label: "LinkedIn" },
    { icon: Github, href: portfolioData.social.github, label: "GitHub" },
    { icon: Instagram, href: portfolioData.social.instagram, label: "Instagram" },
  ];

  return (
    <footer className="relative bg-[#25251F] dark:bg-[#11100D] text-[#F4F0E6] border-t border-[#3D3C33] pb-20 md:pb-0">
      <div className="container-fluid py-10 md:py-12 flex flex-col items-center text-center">
        <h2 className="font-serif font-semibold tracking-[0.16em] sm:tracking-[0.22em] uppercase text-2xl sm:text-4xl md:text-5xl text-[#F4F0E6] select-none">
          DIGVIJAY VAGHELA
        </h2>

        <div
          aria-hidden="true"
          className="w-24 h-px bg-[#A17C52]/75 my-5 md:my-6"
        />

        <div className="flex items-center justify-center gap-3.5 mb-5">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              data-magnetic
              className="w-10 h-10 border border-[#B8AD9B]/35 flex items-center justify-center text-[#E8E0D0] hover:text-[#25251F] hover:bg-[#F4F0E6] hover:border-[#F4F0E6] transition-colors duration-200"
            >
              <social.icon className="w-4 h-4" />
            </a>
          ))}
        </div>

        <p className="font-mono-meta text-xs text-[#B8AD9B] tracking-wider">
          &copy; {new Date().getFullYear()} Digvijay Vaghela
        </p>
      </div>

      <button
        type="button"
        data-magnetic
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className="fixed z-40 right-4 md:right-8 bottom-[calc(82px+env(safe-area-inset-bottom))] md:bottom-[calc(24px+env(safe-area-inset-bottom))] w-11 h-11 bg-[#25251F] dark:bg-[#26231D] border border-[#B8AD9B]/60 text-[#F4F0E6] flex items-center justify-center hover:bg-[#555C43] hover:border-[#555C43] transition-colors shadow-sm"
      >
        <ArrowUp className="w-4 h-4" />
      </button>
    </footer>
  );
}
