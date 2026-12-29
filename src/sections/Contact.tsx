import { useState } from "react";
import {
  Mail,
  Phone,
  Send,
  Github,
  Linkedin,
  CheckCircle,
  AlertCircle,
  Instagram,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import { submitContactForm } from "../services/contactService";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    honeypot: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Subject is required";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 15) {
      newErrors.message = "Please provide a bit more detail (min 15 characters)";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitStatus("idle");
    setErrorMessage("");

    try {
      await submitContactForm(formData);
      setSubmitStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "", honeypot: "" });
      window.setTimeout(() => setSubmitStatus("idle"), 6000);
    } catch (error: unknown) {
      console.error("Submission failed:", error);
      setSubmitStatus("error");
      const message =
        error instanceof Error && error.message
          ? error.message
          : "Failed to send message. Please try again later.";
      setErrorMessage(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const contactInfo = [
    {
      label: "Email",
      value: portfolioData.personal.email,
      href: `mailto:${portfolioData.personal.email}`,
    },
    {
      label: "Phone & WhatsApp",
      value: portfolioData.personal.phone,
      href: portfolioData.personal.telHref,
    },
    {
      label: "Location",
      value: portfolioData.personal.location,
      href: portfolioData.personal.mapsUrl,
    },
  ];

  const socialLinks = [
    { icon: Github, href: portfolioData.social.github, label: "GitHub" },
    { icon: Linkedin, href: portfolioData.social.linkedin, label: "LinkedIn" },
    { icon: Instagram, href: portfolioData.social.instagram, label: "Instagram" },
    { icon: MessageCircle, href: portfolioData.personal.whatsapp, label: "WhatsApp" },
    { icon: Mail, href: `mailto:${portfolioData.personal.email}`, label: "Email" },
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-16 md:py-20 bg-[#E8E0D0]/45 dark:bg-[#201E19]/70"
    >
      <div className="container-fluid">
        <div className="mb-10">
          <p className="font-mono-meta text-xs uppercase tracking-[0.22em] text-[#A17C52] dark:text-[#C49B6C] mb-3">
            06 · Correspondence
          </p>
          <h2 id="contact-heading" className="font-serif font-semibold text-[#25251F] dark:text-[#EFEAE0]">
            Let&apos;s Work Together
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Direct Channels */}
          <div className="lg:col-span-5">
            <p className="text-[#5A574E] dark:text-[#ABA292] leading-relaxed mb-8">
              Actively seeking full-time React.js and Frontend Developer roles—also available for
              selective freelance web projects. Hiring managers, recruiters, and founders are
              welcome to write directly or send a message through the form.
            </p>

            <div className="border-t border-[#B8AD9B]/65 dark:border-[#36322A] mb-8">
              {contactInfo.map((info) => (
                <div
                  key={info.label}
                  className="py-4 border-b border-[#B8AD9B]/65 dark:border-[#36322A]"
                >
                  <p className="font-mono-meta text-[11px] uppercase tracking-[0.18em] text-[#5A574E] dark:text-[#ABA292] mb-1">
                    {info.label}
                  </p>
                  <a
                    href={info.href}
                    target={info.href.startsWith("http") ? "_blank" : undefined}
                    rel={info.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="inline-flex items-center gap-1.5 text-base font-medium text-[#25251F] dark:text-[#EFEAE0] hover:text-[#555C43] dark:hover:text-[#C49B6C] break-all transition-colors"
                  >
                    <span>{info.value}</span>
                    {info.href.startsWith("http") && (
                      <ArrowUpRight className="w-4 h-4 shrink-0" />
                    )}
                  </a>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2.5 mb-8">
              <a
                href={`mailto:${portfolioData.personal.email}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#25251F] dark:bg-[#EFEAE0] text-[#F4F0E6] dark:text-[#181714] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#555C43] dark:hover:bg-[#C49B6C] transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Email</span>
              </a>
              <a
                href={portfolioData.personal.telHref}
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#25251F]/35 dark:border-[#EFEAE0]/35 text-[#25251F] dark:text-[#EFEAE0] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#E8E0D0] dark:hover:bg-[#26231D] transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call</span>
              </a>
              <a
                href={portfolioData.personal.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#555C43] text-[#F4F0E6] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#444A35] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>

            <div>
              <p className="font-mono-meta text-[11px] uppercase tracking-[0.18em] text-[#5A574E] dark:text-[#ABA292] mb-3">
                Profiles
              </p>
              <div className="flex flex-wrap gap-2.5">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith("http") ? "_blank" : undefined}
                    rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    aria-label={social.label}
                    className="w-10 h-10 border border-[#B8AD9B]/70 dark:border-[#36322A] bg-[#FAF7F0] dark:bg-[#211F1A] flex items-center justify-center text-[#25251F] dark:text-[#EFEAE0] hover:bg-[#25251F] hover:text-[#F4F0E6] dark:hover:bg-[#EFEAE0] dark:hover:text-[#181714] transition-colors"
                  >
                    <social.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Editorial Form */}
          <div className="lg:col-span-7">
            <div className="editorial-sheet p-6 sm:p-9">
              <form onSubmit={handleSubmit} className="space-y-5 relative" noValidate>
                <input
                  type="text"
                  name="honeypot"
                  value={formData.honeypot}
                  onChange={handleChange}
                  style={{ display: "none" }}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />

                <div>
                  <label
                    htmlFor="name"
                    className="block font-mono-meta text-xs uppercase tracking-[0.14em] text-[#25251F] dark:text-[#EFEAE0] mb-2"
                  >
                    Your Name <span className="text-[#9B2C2C]">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    className={`w-full px-4 py-3 bg-[#F4F0E6]/70 dark:bg-[#181714] border ${
                      errors.name
                        ? "border-[#9B2C2C]"
                        : "border-[#B8AD9B]/70 dark:border-[#36322A]"
                    } text-[#25251F] dark:text-[#EFEAE0] placeholder-[#7B7567] focus:outline-none focus:border-[#555C43] dark:focus:border-[#C49B6C] transition-colors ${
                      isSubmitting ? "opacity-50 cursor-not-allowed" : ""
                    }`}
                    placeholder="Your Name"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-[#9B2C2C] dark:text-[#E57373] text-xs font-medium flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block font-mono-meta text-xs uppercase tracking-[0.14em] text-[#25251F] dark:text-[#EFEAE0] mb-2"
                  >
                    Your Email <span className="text-[#9B2C2C]">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    className={`w-full px-4 py-3 bg-[#F4F0E6]/70 dark:bg-[#181714] border ${
                      errors.email
                        ? "border-[#9B2C2C]"
                        : "border-[#B8AD9B]/70 dark:border-[#36322A]"
                    } text-[#25251F] dark:text-[#EFEAE0] placeholder-[#7B7567] focus:outline-none focus:border-[#555C43] dark:focus:border-[#C49B6C] transition-colors ${
                      isSubmitting ? "opacity-50 cursor-not-allowed" : ""
                    }`}
                    placeholder="you@company.com"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-[#9B2C2C] dark:text-[#E57373] text-xs font-medium flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block font-mono-meta text-xs uppercase tracking-[0.14em] text-[#25251F] dark:text-[#EFEAE0] mb-2"
                  >
                    Subject <span className="text-[#9B2C2C]">*</span>
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    className={`w-full px-4 py-3 bg-[#F4F0E6]/70 dark:bg-[#181714] border ${
                      errors.subject
                        ? "border-[#9B2C2C]"
                        : "border-[#B8AD9B]/70 dark:border-[#36322A]"
                    } text-[#25251F] dark:text-[#EFEAE0] placeholder-[#7B7567] focus:outline-none focus:border-[#555C43] dark:focus:border-[#C49B6C] transition-colors ${
                      isSubmitting ? "opacity-50 cursor-not-allowed" : ""
                    }`}
                    placeholder="Frontend Role / Project Inquiry"
                  />
                  {errors.subject && (
                    <p className="mt-1.5 text-[#9B2C2C] dark:text-[#E57373] text-xs font-medium flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block font-mono-meta text-xs uppercase tracking-[0.14em] text-[#25251F] dark:text-[#EFEAE0] mb-2"
                  >
                    Message <span className="text-[#9B2C2C]">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    rows={5}
                    className={`w-full px-4 py-3 bg-[#F4F0E6]/70 dark:bg-[#181714] border ${
                      errors.message
                        ? "border-[#9B2C2C]"
                        : "border-[#B8AD9B]/70 dark:border-[#36322A]"
                    } text-[#25251F] dark:text-[#EFEAE0] placeholder-[#7B7567] focus:outline-none focus:border-[#555C43] dark:focus:border-[#C49B6C] transition-colors resize-none ${
                      isSubmitting ? "opacity-50 cursor-not-allowed" : ""
                    }`}
                    placeholder="Share details about the opportunity or project..."
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-[#9B2C2C] dark:text-[#E57373] text-xs font-medium flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting || submitStatus === "success"}
                  className="w-full px-8 py-3.5 bg-[#25251F] dark:bg-[#EFEAE0] text-[#F4F0E6] dark:text-[#181714] text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#555C43] dark:hover:bg-[#C49B6C] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2.5"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : submitStatus === "success" ? (
                    <>
                      <CheckCircle className="w-4 h-4" />
                      <span>Sent Successfully</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>

                {submitStatus === "success" && (
                  <div className="p-4 border border-[#555C43] bg-[#555C43]/10 text-[#25251F] dark:text-[#EFEAE0] text-sm font-medium flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-[#555C43] dark:text-[#8B9474] shrink-0" />
                    <p>
                      Thanks for reaching out! I have received your message and will reply shortly.
                    </p>
                  </div>
                )}

                {submitStatus === "error" && (
                  <div className="p-4 border border-[#9B2C2C] bg-[#9B2C2C]/10 text-[#9B2C2C] dark:text-[#E57373] text-sm font-medium flex items-center gap-3">
                    <AlertCircle className="w-5 h-5 shrink-0" />
                    <p>{errorMessage}</p>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
