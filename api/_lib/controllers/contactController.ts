import { sendContactEmail } from "../services/emailService.js";
import {
  MAX_PAYLOAD_BYTES,
  validateContactPayload,
} from "../validators/contactValidator.js";

export interface ApiRequest {
  method?: string;
  headers?: Record<string, string | string[] | undefined>;
  socket?: { remoteAddress?: string };
  body?: unknown;
}

export interface ApiResponse {
  status(code: number): ApiResponse;
  json(payload: unknown): ApiResponse;
  setHeader?(name: string, value: string | string[]): unknown;
}

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const rateLimitStore = new Map<string, number[]>();

function getClientIp(req: ApiRequest): string {
  const forwarded = req.headers?.["x-forwarded-for"];
  const firstForwarded = Array.isArray(forwarded) ? forwarded[0] : forwarded;
  if (typeof firstForwarded === "string" && firstForwarded.trim()) {
    return firstForwarded.split(",")[0].trim();
  }
  return req.socket?.remoteAddress || "unknown";
}

function isRateLimited(ip: string, now = Date.now()): boolean {
  for (const [key, timestamps] of rateLimitStore.entries()) {
    const active = timestamps.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
    if (active.length === 0) {
      rateLimitStore.delete(key);
    } else {
      rateLimitStore.set(key, active);
    }
  }

  const recent = rateLimitStore.get(ip) || [];
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }
  recent.push(now);
  rateLimitStore.set(ip, recent);
  return false;
}

function parseRequestBody(rawBody: unknown): unknown {
  if (typeof rawBody === "string") {
    return rawBody.trim() ? JSON.parse(rawBody) : {};
  }
  return rawBody ?? {};
}

export async function handleContactRequest(req: ApiRequest, res: ApiResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method Not Allowed" });
  }

  if (isRateLimited(getClientIp(req))) {
    return res.status(429).json({
      message: "Too many messages sent. Please wait a minute and try again.",
    });
  }

  const contentLength = Number(req.headers?.["content-length"] ?? 0);
  if (Number.isFinite(contentLength) && contentLength > MAX_PAYLOAD_BYTES) {
    return res.status(413).json({ message: "Request payload is too large" });
  }

  let parsedBody: unknown;
  try {
    parsedBody = parseRequestBody(req.body);
  } catch {
    return res.status(400).json({ message: "Invalid JSON payload" });
  }

  try {
    const serializedSize = Buffer.byteLength(JSON.stringify(parsedBody), "utf8");
    if (serializedSize > MAX_PAYLOAD_BYTES) {
      return res.status(413).json({ message: "Request payload is too large" });
    }

    const validation = validateContactPayload(parsedBody);

    if (validation.isSpam) {
      return res.status(200).json({ message: "Success" });
    }

    if (!validation.valid || !validation.sanitized) {
      return res
        .status(400)
        .json({ message: validation.error || "Missing required fields" });
    }

    await sendContactEmail(validation.sanitized);

    return res.status(200).json({ message: "Email sent successfully!" });
  } catch (error: unknown) {
    const logMessage = error instanceof Error ? error.message : "Unknown error";
    console.error("Contact Form Error:", logMessage);
    return res
      .status(500)
      .json({ message: "Failed to send message. Please try again later." });
  }
}
