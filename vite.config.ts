import {
  createServer,
  defineConfig,
  loadEnv,
  type Connect,
  type Plugin,
} from "vite";
import type { IncomingMessage, ServerResponse } from "node:http";
import path from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";

const MAX_BODY_BYTES = 16_384;

function loadServerEnv(mode: string) {
  const loaded = loadEnv(mode, process.cwd(), "");
  if (loaded.RESEND_API_KEY && !process.env.RESEND_API_KEY) {
    process.env.RESEND_API_KEY = loaded.RESEND_API_KEY;
  }
  if (loaded.CONTACT_EMAIL && !process.env.CONTACT_EMAIL) {
    process.env.CONTACT_EMAIL = loaded.CONTACT_EMAIL;
  }
}

function readJsonBody(req: IncomingMessage): Promise<unknown> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let totalBytes = 0;
    let settled = false;

    req.on("data", (chunk: Buffer | string) => {
      if (settled) return;
      const buf = typeof chunk === "string" ? Buffer.from(chunk) : chunk;
      totalBytes += buf.length;
      if (totalBytes > MAX_BODY_BYTES) {
        settled = true;
        req.resume();
        reject(Object.assign(new Error("Request payload is too large"), { statusCode: 413 }));
        return;
      }
      chunks.push(buf);
    });

    req.on("end", () => {
      if (settled) return;
      settled = true;
      const raw = Buffer.concat(chunks).toString("utf8").trim();
      if (!raw) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(Object.assign(new Error("Invalid JSON payload"), { statusCode: 400 }));
      }
    });

    req.on("error", (err) => {
      if (settled) return;
      settled = true;
      reject(Object.assign(err, { statusCode: 400 }));
    });
  });
}

interface ContactRequest extends IncomingMessage {
  body?: unknown;
}

interface ContactResponse {
  status(code: number): ContactResponse;
  json(payload: unknown): ContactResponse;
  setHeader(name: string, value: string | string[]): ContactResponse;
  end(chunk?: string | Buffer): ContactResponse;
}

function createVercelAdapter(req: IncomingMessage, res: ServerResponse, body: unknown) {
  let statusCode = 200;
  const adaptedReq: ContactRequest = Object.assign(req, { body });
  const adaptedRes: ContactResponse = {
    status(code: number) {
      statusCode = code;
      res.statusCode = code;
      return adaptedRes;
    },
    json(payload: unknown) {
      res.statusCode = statusCode;
      if (!res.headersSent) {
        res.setHeader("Content-Type", "application/json; charset=utf-8");
      }
      res.end(JSON.stringify(payload));
      return adaptedRes;
    },
    setHeader(name: string, value: string | string[]) {
      res.setHeader(name, value);
      return adaptedRes;
    },
    end(chunk?: string | Buffer) {
      res.end(chunk);
      return adaptedRes;
    },
  };
  return { adaptedReq, adaptedRes };
}

function attachContactMiddleware(
  middlewares: Connect.Server,
  mode: string,
  loadHandler: () => Promise<(req: ContactRequest, res: ContactResponse) => Promise<unknown>>
) {
  middlewares.use(async (req, res, next) => {
    const pathname = (req.url || "").split("?")[0];
    if (pathname !== "/api/contact") {
      return next();
    }

    loadServerEnv(mode);

    let body: unknown = {};
    if (req.method === "POST") {
      try {
        body = await readJsonBody(req);
      } catch (err: unknown) {
        const maybeStatus = (err as { statusCode?: number; message?: string } | null);
        const status = maybeStatus?.statusCode === 413 ? 413 : 400;
        res.statusCode = status;
        res.setHeader("Content-Type", "application/json; charset=utf-8");
        res.end(JSON.stringify({ message: maybeStatus?.message || "Invalid request body" }));
        return;
      }
    }

    try {
      const handler = await loadHandler();
      const { adaptedReq, adaptedRes } = createVercelAdapter(req, res, body);
      await handler(adaptedReq, adaptedRes);
      if (!res.writableEnded) {
        res.end();
      }
    } catch (error) {
      console.error("Local /api/contact execution error:", error);
      if (!res.headersSent) {
        res.statusCode = 500;
        res.setHeader("Content-Type", "application/json; charset=utf-8");
      }
      if (!res.writableEnded) {
        res.end(JSON.stringify({ message: "Failed to execute local contact API handler." }));
      }
    }
  });
}

function localContactApiPlugin(): Plugin {
  let resolvedMode = "development";
  return {
    name: "local-contact-api",
    configResolved(config) {
      resolvedMode = config.mode;
    },
    configureServer(server) {
      attachContactMiddleware(server.middlewares, resolvedMode, async () => {
        const mod = await server.ssrLoadModule("/api/contact.ts");
        return mod.default as (req: ContactRequest, res: ContactResponse) => Promise<unknown>;
      });
    },
    configurePreviewServer(server) {
      let ssrPromise: ReturnType<typeof createServer> | null = null;
      const getSsr = () => {
        if (!ssrPromise) {
          ssrPromise = createServer({
            configFile: false,
            optimizeDeps: { noDiscovery: true },
            server: { middlewareMode: true },
            appType: "custom",
          });
        }
        return ssrPromise;
      };
      server.httpServer?.once("close", () => {
        if (ssrPromise) {
          ssrPromise.then((s) => s.close()).catch(() => {});
        }
      });
      attachContactMiddleware(server.middlewares, resolvedMode, async () => {
        const ssr = await getSsr();
        const mod = await ssr.ssrLoadModule("/api/contact.ts");
        return mod.default as (req: ContactRequest, res: ContactResponse) => Promise<unknown>;
      });
    },
  };
}

export default defineConfig({
  plugins: [
    // The React and Tailwind plugins are both required for Make, even if
    // Tailwind is not being actively used – do not remove them
    react(),
    tailwindcss(),
    localContactApiPlugin(),
  ],
  resolve: {
    alias: {
      // Alias @ to the src directory
      "@": path.resolve(__dirname, "./src"),
    },
  },

  // File types to support raw imports. Never add .css, .tsx, or .ts files to this.
  assetsInclude: ["**/*.svg", "**/*.csv"],
});
