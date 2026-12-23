import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import { fetchMacbookStock } from "./src/lib/macbooks.mjs";

function macbooksApi(): Plugin {
  const attach = (server: { middlewares: { use: (fn: (req: { url?: string }, res: { statusCode: number; setHeader: (k: string, v: string) => void; end: (body: string) => void }, next: () => void) => void) => void } }) => {
    server.middlewares.use(async (req, res, next) => {
      const path = req.url?.split("?")[0];
      if (path !== "/api/macbooks" && path !== "/api/macbooks/") {
        next();
        return;
      }
      const stock = await fetchMacbookStock();
      const live = stock.source === "shopify" || stock.source === "stale";
      const cache = live
        ? "public, s-maxage=600, stale-while-revalidate=600"
        : "public, s-maxage=60, stale-while-revalidate=300";
      res.statusCode = 200;
      res.setHeader("Content-Type", "application/json; charset=utf-8");
      res.setHeader("Cache-Control", cache);
      res.end(JSON.stringify(stock));
    });
  };

  return {
    name: "macbooks-api",
    configureServer: attach,
    configurePreviewServer: attach,
  };
}

// https://vite.dev/config/
export default defineConfig({
  base: "/",
  plugins: [react(), macbooksApi()],
  server: {
    port: 3000,
  },
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
