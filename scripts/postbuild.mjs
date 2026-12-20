// Post-build step for self-hosted (standalone) output.
// Copies static assets into .next/standalone so `start` can serve them.
// Cross-platform replacement for the old POSIX `cp -r` shell chain.
import { cpSync, existsSync } from "node:fs";

if (existsSync(".next/standalone")) {
  cpSync(".next/static", ".next/standalone/.next/static", { recursive: true });
  cpSync("public", ".next/standalone/public", { recursive: true });
  console.log("Copied .next/static and public into .next/standalone");
} else {
  console.log("No .next/standalone output (e.g. Vercel build) — skipping copy");
}
