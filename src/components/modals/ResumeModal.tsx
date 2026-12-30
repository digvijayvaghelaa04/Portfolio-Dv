import { X, Download, ExternalLink } from "lucide-react";
import { useEffect } from "react";
import { portfolioData } from "../../data/portfolioData";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Resume preview"
      className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6"
    >
      <div
        className="absolute inset-0 bg-[#25251F]/70 dark:bg-black/80 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="animate-editorial-fade relative w-full max-w-5xl h-[88vh] bg-[#FAF7F0] dark:bg-[#211F1A] border border-[#B8AD9B] dark:border-[#36322A] shadow-2xl overflow-hidden flex flex-col">
        <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-[#B8AD9B]/60 dark:border-[#36322A] bg-[#E8E0D0]/60 dark:bg-[#181714]">
          <div>
            <h3 className="font-serif font-semibold text-xl sm:text-2xl text-[#25251F] dark:text-[#EFEAE0]">
              Curriculum Vitae
            </h3>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={portfolioData.personal.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#B8AD9B] dark:border-[#36322A] bg-[#FAF7F0] dark:bg-[#211F1A] text-[#25251F] dark:text-[#EFEAE0] text-xs font-mono-meta uppercase tracking-wider hover:bg-[#E8E0D0] dark:hover:bg-[#26231D] transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Open PDF</span>
            </a>
            <a
              href={portfolioData.personal.cvUrl}
              download="Digvijay_Vaghela_CV.pdf"
              className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 bg-[#25251F] dark:bg-[#EFEAE0] text-[#F4F0E6] dark:text-[#181714] text-xs font-semibold uppercase tracking-wider hover:bg-[#555C43] dark:hover:bg-[#C49B6C] transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              className="p-2 text-[#5A574E] dark:text-[#ABA292] hover:text-[#25251F] dark:hover:text-[#EFEAE0] transition-colors"
              aria-label="Close resume preview"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="px-4 py-2.5 bg-[#E8E0D0] dark:bg-[#26231D] border-b border-[#B8AD9B]/60 dark:border-[#36322A] flex items-center justify-between text-xs text-[#25251F] dark:text-[#EFEAE0] sm:hidden">
          <span>If inline preview doesn&apos;t load on mobile:</span>
          <a
            href={portfolioData.personal.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold underline"
          >
            Open PDF
          </a>
        </div>

        <div className="flex-1 w-full bg-[#E8E0D0]/50 dark:bg-[#181714] p-2 sm:p-5 overflow-hidden">
          <iframe
            src={`${portfolioData.personal.cvUrl}#view=FitH`}
            className="w-full h-full border border-[#B8AD9B]/60 dark:border-[#36322A] bg-white"
            title="Resume Preview"
          />
        </div>
      </div>
    </div>
  );
}
