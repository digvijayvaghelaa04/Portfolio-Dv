export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  isSpam: boolean;
  error?: string;
  sanitized?: ContactPayload;
}

const EMAIL_REGEX = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;

export const MAX_PAYLOAD_BYTES = 16_384;
export const FIELD_LIMITS = {
  name: 100,
  email: 254,
  subject: 200,
  message: 5000,
} as const;

export function validateContactPayload(body: unknown): ContactValidationResult {
  const raw = (body ?? {}) as Record<string, unknown>;
  const name = typeof raw.name === "string" ? raw.name.trim() : "";
  const email = typeof raw.email === "string" ? raw.email.trim() : "";
  const subject =
    typeof raw.subject === "string"
      ? raw.subject.replace(/[\r\n]+/g, " ").trim()
      : "";
  const message = typeof raw.message === "string" ? raw.message.trim() : "";
  const honeypot = typeof raw.honeypot === "string" ? raw.honeypot.trim() : "";

  if (honeypot) {
    return { valid: true, isSpam: true };
  }

  if (!name || !email || !subject || !message) {
    return { valid: false, isSpam: false, error: "Missing required fields" };
  }

  if (name.length > FIELD_LIMITS.name) {
    return {
      valid: false,
      isSpam: false,
      error: `Name must be ${FIELD_LIMITS.name} characters or fewer`,
    };
  }

  if (email.length > FIELD_LIMITS.email || !EMAIL_REGEX.test(email)) {
    return { valid: false, isSpam: false, error: "Invalid email address" };
  }

  if (subject.length > FIELD_LIMITS.subject) {
    return {
      valid: false,
      isSpam: false,
      error: `Subject must be ${FIELD_LIMITS.subject} characters or fewer`,
    };
  }

  if (message.length > FIELD_LIMITS.message) {
    return {
      valid: false,
      isSpam: false,
      error: `Message must be ${FIELD_LIMITS.message} characters or fewer`,
    };
  }

  return {
    valid: true,
    isSpam: false,
    sanitized: { name, email, subject, message },
  };
}
