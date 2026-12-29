import { sendContactEmail } from "../services/emailService.js";
import {
  MAX_PAYLOAD_BYTES,
  validateContactPayload,
} from "../validators/contactValidator.js";

function parseRequestBody(rawBody: unknown): unknown {
  if (typeof rawBody === "string") {
    return rawBody.trim() ? JSON.parse(rawBody) : {};
  }
  return rawBody ?? {};
}

export async function handleContactRequest(req: any, res: any) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method Not Allowed" });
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
