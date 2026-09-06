import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    include: ["src/**/*.test.{ts,tsx}", "tests/**/*.test.{ts,tsx}"],
    // Convex function modules import "use node" deps (email, AI SDKs) that
    // must never be transformed for the browser — externalize them.
    server: {
      deps: {
        external: [/@convex-dev\/auth/, /@vly-ai\/integrations/, /z-ai-web-dev-sdk/, /nodemailer/, /stripe/],
      },
    },
  },
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
