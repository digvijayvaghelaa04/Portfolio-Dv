import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Bot, X, Send } from "lucide-react";
import {
  generateResponse,
  getGreeting,
  Message,
  ConversationContext,
} from "../../utils/assistantLogic";

export function PortfolioAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      sender: "ai",
      text: getGreeting(),
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [context, setContext] = useState<ConversationContext>({
    lastTopic: null,
  });
  const [isTyping, setIsTyping] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const replyTimeoutRef = useRef<number | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    const handleOpenJarvis = () => setIsOpen(true);
    window.addEventListener("open-jarvis", handleOpenJarvis);
    return () => {
      window.removeEventListener("open-jarvis", handleOpenJarvis);
      if (replyTimeoutRef.current !== null) {
        window.clearTimeout(replyTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    if (window.innerWidth < 768) {
      document.body.style.overflow = "hidden";
    }

    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
      scrollToBottom();
    }, 100);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const handleSend = (textInput?: string) => {
    const text = textInput ?? inputValue;
    if (!text.trim()) return;

    if (text === "Download Resume") {
      setIsOpen(false);
      window.dispatchEvent(new CustomEvent("open-resume"));
      setInputValue("");
      return;
    }

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: "user",
      text: text.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textInput) setInputValue("");
    setIsTyping(true);

    if (replyTimeoutRef.current !== null) {
      window.clearTimeout(replyTimeoutRef.current);
    }

    replyTimeoutRef.current = window.setTimeout(() => {
      const { response, links, newContext } = generateResponse(
        userMsg.text,
        context
      );
      setContext(newContext);

      const finalLinks = response.includes("What would you like to know?")
        ? [
            { label: "View Projects", url: "#projects" },
            { label: "Contact Digvijay", url: "#contact" },
          ]
        : links;

      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: "ai",
        text: response,
        links: finalLinks,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
      replyTimeoutRef.current = null;
    }, 450);
  };

  const suggestedQuestions = [
    "Why should I hire Digvijay?",
    "What projects has he built?",
    "What is his tech stack?",
    "Tell me about HN Techno experience",
    "Download Resume",
    "Contact Digvijay",
  ];

  return (
    <>
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            onClick={() => setIsOpen(true)}
            aria-label="Open Jarvis assistant"
            className="hidden md:flex fixed z-40 left-8 bottom-[calc(24px+env(safe-area-inset-bottom))] bg-[#FAF7F0] dark:bg-[#211F1A] text-[#25251F] dark:text-[#EFEAE0] px-4 py-2.5 border border-[#B8AD9B] dark:border-[#36322A] items-center gap-2.5 hover:border-[#555C43] dark:hover:border-[#C49B6C] hover:bg-[#E8E0D0] dark:hover:bg-[#26231D] transition-colors shadow-sm"
          >
            <Bot className="w-4 h-4 text-[#555C43] dark:text-[#C49B6C]" />
            <span className="font-mono-meta text-xs uppercase tracking-[0.14em] font-medium">
              Jarvis
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Jarvis portfolio assistant"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.2 }}
            className="fixed z-[100] left-3 right-3 md:left-8 md:right-auto bottom-[calc(76px+env(safe-area-inset-bottom))] md:bottom-[calc(24px+env(safe-area-inset-bottom))] md:w-[375px] max-h-[70vh] md:h-[510px] h-[70vh] bg-[#FAF7F0] dark:bg-[#211F1A] border border-[#B8AD9B] dark:border-[#36322A] shadow-xl flex flex-col overflow-hidden"
          >
            <div className="flex items-center justify-between px-4 py-3.5 border-b border-[#B8AD9B]/60 dark:border-[#36322A] bg-[#E8E0D0]/70 dark:bg-[#181714]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 border border-[#B8AD9B] dark:border-[#36322A] flex items-center justify-center bg-[#FAF7F0] dark:bg-[#211F1A]">
                  <Bot className="w-4 h-4 text-[#555C43] dark:text-[#C49B6C]" />
                </div>
                <div>
                  <h3 className="font-serif font-semibold text-[#25251F] dark:text-[#EFEAE0] text-lg leading-none">
                    Jarvis
                  </h3>
                  <p className="font-mono-meta text-[10px] uppercase tracking-[0.14em] text-[#5A574E] dark:text-[#ABA292] mt-1">
                    Portfolio Concierge
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1.5 text-[#5A574E] dark:text-[#ABA292] hover:text-[#25251F] dark:hover:text-[#EFEAE0] transition-colors"
                aria-label="Close Assistant"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-[#FAF7F0] dark:bg-[#211F1A]">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${
                    msg.sender === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[88%] px-3.5 py-2.5 text-sm leading-relaxed border ${
                      msg.sender === "user"
                        ? "bg-[#25251F] dark:bg-[#EFEAE0] text-[#F4F0E6] dark:text-[#181714] border-transparent"
                        : "bg-[#E8E0D0]/60 dark:bg-[#181714] text-[#25251F] dark:text-[#EFEAE0] border-[#B8AD9B]/60 dark:border-[#36322A]"
                    }`}
                  >
                    <p className="whitespace-pre-wrap text-sm">{msg.text}</p>

                    {msg.links && msg.links.length > 0 && (
                      <div className="mt-2.5 flex flex-col gap-1.5">
                        {msg.links.map((link, idx) => (
                          <a
                            key={idx}
                            href={link.url}
                            target={
                              link.url.startsWith("http") ||
                              link.url.endsWith(".pdf")
                                ? "_blank"
                                : undefined
                            }
                            rel={
                              link.url.startsWith("http") ||
                              link.url.endsWith(".pdf")
                                ? "noopener noreferrer"
                                : undefined
                            }
                            className="font-mono-meta text-[11px] uppercase tracking-wider text-[#555C43] dark:text-[#C49B6C] border border-[#B8AD9B] dark:border-[#36322A] hover:bg-[#E8E0D0] dark:hover:bg-[#26231D] transition-colors px-3 py-1.5 text-center"
                          >
                            {link.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="px-3.5 py-2.5 bg-[#E8E0D0]/60 dark:bg-[#181714] border border-[#B8AD9B]/60 dark:border-[#36322A] font-mono-meta text-xs text-[#5A574E] dark:text-[#ABA292]">
                    Typing...
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {messages.length === 1 && (
              <div className="px-4 pb-2.5 pt-2 border-t border-[#B8AD9B]/40 dark:border-[#36322A] bg-[#F4F0E6]/70 dark:bg-[#181714]/60 shrink-0">
                <p className="font-mono-meta text-[10px] uppercase tracking-[0.16em] text-[#5A574E] dark:text-[#ABA292] mb-2">
                  Quick Prompts
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {suggestedQuestions.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => handleSend(q)}
                      className="text-xs text-[#25251F] dark:text-[#EFEAE0] bg-[#FAF7F0] dark:bg-[#26231D] border border-[#B8AD9B]/70 dark:border-[#36322A] px-2.5 py-1 hover:bg-[#E8E0D0] dark:hover:bg-[#302C25] transition-colors text-left"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="p-3 border-t border-[#B8AD9B]/60 dark:border-[#36322A] bg-[#E8E0D0]/50 dark:bg-[#181714]">
              <div className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSend()}
                  placeholder="Ask about projects, stack, experience..."
                  className="flex-1 bg-[#FAF7F0] dark:bg-[#211F1A] text-[#25251F] dark:text-[#EFEAE0] border border-[#B8AD9B]/70 dark:border-[#36322A] px-3.5 py-2 text-sm focus:outline-none focus:border-[#555C43] dark:focus:border-[#C49B6C]"
                  aria-label="Message Jarvis"
                />
                <button
                  type="button"
                  onClick={() => handleSend()}
                  disabled={!inputValue.trim()}
                  className="w-9 h-9 bg-[#25251F] dark:bg-[#EFEAE0] text-[#F4F0E6] dark:text-[#181714] flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#555C43] dark:hover:bg-[#C49B6C] transition-colors shrink-0"
                  aria-label="Send Message"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
