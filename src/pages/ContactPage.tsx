import React, { useState } from "react";
import { PERSONAL_PROFILE } from "../data/portfolioContent";
import { SocialIconByName } from "../components/graphics/SocialIcons";
import { submitContactForm } from "../services/contactService";
import { SITE_BASE_URL, useDocumentTitle } from "../hooks/useDocumentTitle";
import contactPortraitImg from "../assets/personal/contact-portrait.webp";

interface FieldErrors {
  name?: boolean;
  email?: boolean;
  message?: boolean;
}

const EMAIL_RE = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;

const CONTACT_CHANNELS = [
  { name: "Instagram", href: PERSONAL_PROFILE.instagram, external: true },
  { name: "WhatsApp", href: PERSONAL_PROFILE.whatsapp, external: true },
  { name: "GitHub", href: PERSONAL_PROFILE.github, external: true },
  { name: "LinkedIn", href: PERSONAL_PROFILE.linkedin, external: true },
  { name: "Email", href: `mailto:${PERSONAL_PROFILE.email}`, external: false },
] as const;

export const ContactPage: React.FC = () => {
  useDocumentTitle(
    `Contact ${PERSONAL_PROFILE.name} — Hire or Collaborate`,
    `Contact ${PERSONAL_PROFILE.name} via email, WhatsApp, GitHub, LinkedIn, or direct message for full-stack development and visual design projects.`,
    {
      canonicalPath: "/contact",
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "ContactPage",
        name: `Contact ${PERSONAL_PROFILE.name}`,
        url: `${SITE_BASE_URL}/contact`,
        mainEntity: {
          "@type": "Person",
          name: PERSONAL_PROFILE.name,
          email: `mailto:${PERSONAL_PROFILE.email}`,
          url: `${SITE_BASE_URL}/`,
          sameAs: [
            PERSONAL_PROFILE.github,
            PERSONAL_PROFILE.linkedin,
            PERSONAL_PROFILE.instagram,
          ],
        },
      },
    }
  );

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<{
    type: "idle" | "submitting" | "success" | "error";
    text?: string;
  }>({ type: "idle" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const nextErrors: FieldErrors = {
      name: !name.trim(),
      email: !email.trim() || !EMAIL_RE.test(email.trim()),
      message: !message.trim(),
    };

    if (nextErrors.name || nextErrors.email || nextErrors.message) {
      setErrors(nextErrors);
      setStatus({
        type: "error",
        text: "Validation errors occurred. Please confirm the fields and submit it again.",
      });
      return;
    }

    setErrors({});
    setStatus({ type: "submitting" });

    try {
      const res = await submitContactForm({
        name: name.trim(),
        email: email.trim(),
        subject: `Portfolio inquiry from ${name.trim()}`,
        message: message.trim(),
        honeypot,
      });
      setStatus({
        type: "success",
        text: res.message || "Thank you for your message. It has been sent.",
      });
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : "Unable to send email right now. Please try again later.";
      setStatus({ type: "error", text: msg });
    }
  };

  return (
    <>
      {/* Hero */}
      <section className="section-main nopad-b">
        <div className="row page-hero-grid align-bottom">
          <div style={{ paddingBottom: "6.4rem" }}>
            <h1>contact.</h1>
            <p className="intro">
              Reach out for Full-Stack Developer opportunities, creative design
              collaborations, or freelance web builds.
            </p>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.8rem",
                marginBottom: "2.4rem",
                fontSize: "1.65rem",
              }}
            >
              <div>
                <strong>Email:</strong>{" "}
                <a href={`mailto:${PERSONAL_PROFILE.email}`}>{PERSONAL_PROFILE.email}</a>
              </div>
              <div>
                <strong>Phone / WhatsApp:</strong>{" "}
                <a href={PERSONAL_PROFILE.telHref}>{PERSONAL_PROFILE.phone}</a>
              </div>
              <div>
                <strong>Location:</strong>{" "}
                <a
                  href={PERSONAL_PROFILE.mapsUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  {PERSONAL_PROFILE.location}
                </a>
              </div>
            </div>

            <div className="social-discs" aria-label="Social and direct contact links">
              {CONTACT_CHANNELS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target={social.external ? "_blank" : undefined}
                  rel={social.external ? "noreferrer noopener" : undefined}
                  aria-label={social.name}
                  title={social.name}
                  data-tooltip={social.name}
                  className="social-icon-btn"
                >
                  <SocialIconByName name={social.name} size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Contact portrait flush on bottom divider */}
          <div style={{ display: "flex", justifyContent: "center", alignSelf: "end" }}>
            <div className="portrait-studio-box">
              <img
                src={contactPortraitImg}
                width={760}
                height={760}
                loading="eager"
                decoding="async"
                alt={`${PERSONAL_PROFILE.name} portrait`}
                style={{
                  width: "100%",
                  maxWidth: "38rem",
                  mixBlendMode: "multiply",
                  filter: "brightness(1.02) contrast(1.03)",
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Email Form (Preserving /api/contact integration & validation) */}
      <section className="section-dark" id="content-detail">
        <div className="row">
          <h2 style={{ marginBottom: "2.8rem" }}>Send me an email</h2>

          <form onSubmit={handleSubmit} noValidate>
            {/* Honeypot */}
            <input
              type="text"
              name="honeypot"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              style={{
                position: "absolute",
                left: "-9999px",
                width: "1px",
                height: "1px",
                opacity: 0,
              }}
            />

            <div className="contact-form-grid">
              <div>
                <div className="form-field">
                  <label htmlFor="contact-name">Name</label>
                  <input
                    id="contact-name"
                    name="your-name"
                    type="text"
                    className={`form-input ${errors.name ? "is-invalid" : ""}`}
                    aria-required="true"
                    aria-invalid={errors.name ? "true" : "false"}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                  />
                </div>

                <div className="form-field" style={{ marginBottom: 0 }}>
                  <label htmlFor="contact-email">Email</label>
                  <input
                    id="contact-email"
                    name="your-email"
                    type="email"
                    className={`form-input ${errors.email ? "is-invalid" : ""}`}
                    aria-required="true"
                    aria-invalid={errors.email ? "true" : "false"}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column" }}>
                <div className="form-field" style={{ flex: 1 }}>
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    name="your-message"
                    className={`form-textarea ${errors.message ? "is-invalid" : ""}`}
                    aria-required="true"
                    aria-invalid={errors.message ? "true" : "false"}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your message here..."
                  />
                </div>

                <div style={{ textAlign: "right" }}>
                  <button
                    type="submit"
                    className="btn"
                    disabled={status.type === "submitting"}
                  >
                    {status.type === "submitting" ? "Sending..." : "Send email"}
                  </button>
                </div>
              </div>
            </div>

            {status.type === "error" && status.text && (
              <div className="form-response is-error" role="alert">
                {status.text}
              </div>
            )}
            {status.type === "success" && status.text && (
              <div className="form-response is-success" role="status">
                {status.text}
              </div>
            )}
          </form>
        </div>
      </section>
    </>
  );
};
