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

function createVercelAdapter(req: IncomingMessage, res: ServerResponse, body: unknown) {
  let statusCode = 200;
  const adaptedReq = Object.assign(req, { body });
  const adaptedRes = {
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
  loadHandler: () => Promise<(req: any, res: any) => Promise<unknown>>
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
      } catch (err: any) {
        const status = err?.statusCode === 413 ? 413 : 400;
        res.statusCode = status;
        res.setHeader("Content-Type", "application/json; charset=utf-8");
        res.end(JSON.stringify({ message: err?.message || "Invalid request body" }));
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
        return mod.default;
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
        return mod.default;
      });
    },
  };
}

function preloadLcpAvatarPlugin(): Plugin {
  return {
    name: "preload-lcp-avatar",
    enforce: "post",
    transformIndexHtml: {
      order: "post",
      handler(html, ctx) {
        if (!ctx.bundle) return html;
        let outHtml = html;
        let avatarSm = "";
        let avatarMd = "";
        let avatarLg = "";
        for (const [fileName, chunk] of Object.entries(ctx.bundle)) {
          if (/^assets\/avatar-3d-440-.*\.webp$/.test(fileName)) {
            avatarSm = "/" + fileName;
          } else if (/^assets\/avatar-3d-620-.*\.webp$/.test(fileName)) {
            avatarMd = "/" + fileName;
          } else if (/^assets\/avatar-3d-(?!440|620).*\.webp$/.test(fileName)) {
            avatarLg = "/" + fileName;
          } else if (/^assets\/index-.*\.css$/.test(fileName) && chunk.type === "asset") {
            const cssText = typeof chunk.source === "string" ? chunk.source : chunk.source.toString();
            const linkRe = new RegExp(`<link[^>]+href=["']/${fileName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}["'][^>]*>`);
            if (linkRe.test(outHtml)) {
              outHtml = outHtml.replace(linkRe, `<style>${cssText}</style>`);
            }
          }
        }
        const candidates = [
          avatarSm && `${avatarSm} 440w`,
          avatarMd && `${avatarMd} 620w`,
          avatarLg && `${avatarLg} 760w`,
        ].filter(Boolean);
        if (candidates.length > 0) {
          const href = avatarMd || avatarSm || avatarLg;
          const srcSetAttr =
            candidates.length > 1
              ? `imagesrcset="${candidates.join(", ")}" imagesizes="(max-width: 640px) 352px, 416px"`
              : "";
          const tag = `<link rel="preload" as="image" type="image/webp" href="${href}" ${srcSetAttr} fetchpriority="high" />`;
          outHtml = outHtml.replace("</head>", `    ${tag}\n  </head>`);
        }
        return outHtml;
      },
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
    preloadLcpAvatarPlugin(),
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
