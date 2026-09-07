import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    include: ["src/**/*.test.{ts,tsx}", "tests/**/*.test.{ts,tsx}"],
    // The Convex security suite loads 100+ function modules per worker at
    // startup; under full parallel load the default 5s timeout occasionally
    // fires even though the suite finishes in ~2s in isolation. 30s is a
    // ceiling, not a license for slow tests.
    testTimeout: 30_000,
    hookTimeout: 30_000,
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
