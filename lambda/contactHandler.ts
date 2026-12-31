import {
  handleContactRequest,
  type ApiRequest,
  type ApiResponse,
} from "../api/_lib/controllers/contactController.js";

interface LambdaUrlEvent {
  headers?: Record<string, string | undefined>;
  body?: string | null;
  isBase64Encoded?: boolean;
  requestContext?: {
    http?: {
      method?: string;
      sourceIp?: string;
    };
  };
}

interface LambdaUrlResult {
  statusCode: number;
  headers: Record<string, string>;
  body: string;
}

function normalizeHeaders(
  headers?: Record<string, string | undefined>
): Record<string, string | undefined> {
  const out: Record<string, string | undefined> = {};
  if (!headers) return out;
  for (const [k, v] of Object.entries(headers)) {
    out[k.toLowerCase()] = v;
  }
  return out;
}

function resolveCorsOrigin(requestOrigin?: string): string {
  // Set CORS_ALLOW_ORIGIN in Lambda env vars OR configure Function URL CORS in AWS Console (not both).
  const configured = (process.env.CORS_ALLOW_ORIGIN || "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

  if (configured.length === 0) {
    return "";
  }
  if (configured.includes("*")) {
    return "*";
  }
  if (requestOrigin && configured.includes(requestOrigin)) {
    return requestOrigin;
  }
  return configured[0];
}

/**
 * AWS Lambda Function URL entrypoint (Node.js 22 runtime, handler: index.handler).
 * Uses best-effort per-instance in-memory rate limiting in contactController.ts.
 */
export async function handler(event: LambdaUrlEvent): Promise<LambdaUrlResult> {
  const normalizedHeaders = normalizeHeaders(event?.headers);
  const method = (event?.requestContext?.http?.method || "POST").toUpperCase();
  const allowOrigin = resolveCorsOrigin(normalizedHeaders.origin);

  const corsHeaders: Record<string, string> = {
    "Content-Type": "application/json; charset=utf-8",
    Vary: "Origin",
    ...(allowOrigin
      ? {
          "Access-Control-Allow-Origin": allowOrigin,
          "Access-Control-Allow-Methods": "POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type, Accept",
        }
      : {}),
  };

  if (method === "OPTIONS") {
    return { statusCode: 204, headers: corsHeaders, body: "" };
  }

  const rawBody =
    event?.body && event.isBase64Encoded
      ? Buffer.from(event.body, "base64").toString("utf8")
      : event?.body ?? "";

  let statusCode = 200;
  let responseBody = "";

  const adaptedReq: ApiRequest = {
    method,
    headers: normalizedHeaders,
    socket: { remoteAddress: event?.requestContext?.http?.sourceIp },
    body: rawBody,
  };

  const adaptedRes: ApiResponse = {
    status(code: number) {
      statusCode = code;
      return adaptedRes;
    },
    json(payload: unknown) {
      responseBody = JSON.stringify(payload);
      return adaptedRes;
    },
    setHeader(name: string, value: string | string[]) {
      corsHeaders[name] = Array.isArray(value) ? value.join(", ") : value;
      return adaptedRes;
    },
  };

  try {
    await handleContactRequest(adaptedReq, adaptedRes);
  } catch (error: unknown) {
    const safeMsg = error instanceof Error ? error.message : "Unknown error";
    console.error("Lambda contact handler failure:", safeMsg);
    statusCode = 500;
    responseBody = JSON.stringify({
      message: "Failed to send message. Please try again later.",
    });
  }

  return {
    statusCode,
    headers: corsHeaders,
    body: responseBody,
  };
}
