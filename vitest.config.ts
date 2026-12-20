import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    include: ["src/**/*.test.{ts,tsx}", "tests/**/*.test.{ts,tsx}"],
    // The Convex security suite loads heavy function modules (courses.ts
    // pulls 90 course content files). Cap parallel workers so 18 files do
    // not compete for CPU and memory and push a slow test past its timeout.
    maxWorkers: 4,
    // 30s is a ceiling, not a license for slow tests.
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
