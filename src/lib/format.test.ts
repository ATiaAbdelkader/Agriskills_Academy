/**
 * Unit tests for the shared formatting utilities — the small pure functions
 * used across money, dates, and the certificate-validity logic that the
 * certificates pages and employer verification depend on.
 */
import { describe, expect, it } from "vitest";
import {
  CERTIFICATE_VALIDITY_MS,
  certificateExpiry,
  formatMoney,
  fromLocalInputValue,
  toLocalInputValue,
} from "./format";

describe("formatMoney", () => {
  it("formats zero as the literal 'free'", () => {
    expect(formatMoney(0)).toBe("free");
  });

  it("formats cents as USD", () => {
    expect(formatMoney(4900)).toBe("$49.00");
    expect(formatMoney(999)).toBe("$9.99");
    expect(formatMoney(123456)).toBe("$1,234.56");
  });

  it("handles negative values without crashing (defensive)", () => {
    expect(formatMoney(-100)).toBe("-$1.00");
  });
});

describe("certificateExpiry (24-month validity)", () => {
  // Thursday, Jan 15 2026 12:00:00 UTC
  const completedAt = Date.UTC(2026, 0, 15, 12, 0, 0);
  const DAY_MS = 24 * 60 * 60 * 1000;

  it("expires exactly CERTIFICATE_VALIDITY_MS after completion", () => {
    const { expiresAt, expired, daysLeft } = certificateExpiry(completedAt, completedAt);
    expect(expiresAt).toBe(completedAt + CERTIFICATE_VALIDITY_MS);
    expect(expired).toBe(false);
    expect(daysLeft).toBe(Math.ceil(CERTIFICATE_VALIDITY_MS / DAY_MS));
  });

  it("is not expired the day before expiry", () => {
    const dayBefore = completedAt + CERTIFICATE_VALIDITY_MS - DAY_MS;
    const { expired, daysLeft } = certificateExpiry(completedAt, dayBefore);
    expect(expired).toBe(false);
    expect(daysLeft).toBe(1);
  });

  it("is expired at exactly the expiry instant", () => {
    const atExpiry = completedAt + CERTIFICATE_VALIDITY_MS;
    const { expired, daysLeft } = certificateExpiry(completedAt, atExpiry);
    expect(expired).toBe(true);
    expect(daysLeft).toBeLessThanOrEqual(0);
  });

  it("reports negative daysLeft after expiry", () => {
    const longAfter = completedAt + CERTIFICATE_VALIDITY_MS + 10 * DAY_MS;
    const { expired, daysLeft } = certificateExpiry(completedAt, longAfter);
    expect(expired).toBe(true);
    expect(daysLeft).toBeLessThanOrEqual(-10);
  });

  it("defaults 'now' to Date.now() when omitted", () => {
    const result = certificateExpiry(completedAt);
    expect(result.expiresAt).toBe(completedAt + CERTIFICATE_VALIDITY_MS);
  });
});

describe("datetime-local round-trip", () => {
  it("round-trips a whole-minute timestamp losslessly", () => {
    // A local-wall-clock-safe instant: 2026-03-15T10:30 local time.
    const d = new Date(2026, 2, 15, 10, 30, 0, 0);
    const ms = d.getTime();
    expect(fromLocalInputValue(toLocalInputValue(ms))).toBe(ms);
  });

  it("renders zero-padded local fields", () => {
    const d = new Date(2026, 0, 5, 8, 5, 0, 0);
    const value = toLocalInputValue(d.getTime());
    expect(value).toMatch(/2026-01-05T08:05$/);
  });
});
