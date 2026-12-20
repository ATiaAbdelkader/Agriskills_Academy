// Production start for the standalone server build.
// Cross-platform replacement for `NODE_ENV=production bun .next/standalone/server.js | tee server.log`.
process.env.NODE_ENV = "production";
await import("../.next/standalone/server.js");
