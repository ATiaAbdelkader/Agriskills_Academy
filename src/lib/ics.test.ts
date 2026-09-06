/**
 * Unit tests for the zero-dependency .ics generator. Any conforming calendar
 * app (Google/Outlook/Apple) imports these files, so the output must follow
 * RFC 5545: CRLF endings, escaped text, folded long lines, correct DTSTART
 * forms for timed vs all-day events.
 */
import { describe, expect, it } from "vitest";
import { buildIcs, type IcsEvent } from "./ics";

// Fixed instant: 2026-05-01T09:30:00Z
const START = Date.UTC(2026, 4, 1, 9, 30, 0);
const END = Date.UTC(2026, 4, 1, 11, 0, 0);

function baseEvent(overrides: Partial<IcsEvent> = {}): IcsEvent {
  return {
    uid: "evt-1",
    title: "Soil Health Session",
    start: START,
    end: END,
    ...overrides,
  };
}

describe("buildIcs", () => {
  it("wraps output in a VCALENDAR with the required headers", () => {
    const ics = buildIcs([baseEvent()]);
    expect(ics).toContain("BEGIN:VCALENDAR");
    expect(ics).toContain("VERSION:2.0");
    expect(ics).toContain("PRODID:-//AgriSkills Academy//Study Calendar//EN");
    expect(ics).toContain("END:VCALENDAR");
  });

  it("emits a complete VEVENT with UTC datetimes", () => {
    const ics = buildIcs([baseEvent()]);
    expect(ics).toContain("BEGIN:VEVENT");
    expect(ics).toContain("UID:evt-1");
    expect(ics).toContain("DTSTART:20260501T093000Z");
    expect(ics).toContain("DTEND:20260501T110000Z");
    expect(ics).toContain("SUMMARY:Soil Health Session");
    expect(ics).toContain("END:VEVENT");
  });

  it("includes DTSTAMP in UTC format", () => {
    const ics = buildIcs([baseEvent()]);
    expect(ics).toMatch(/DTSTAMP:\d{8}T\d{6}Z/);
  });

  it("escapes commas, semicolons, backslashes, and newlines in text", () => {
    const ics = buildIcs([
      baseEvent({
        title: "Test, with; special\\ chars",
        description: "line one\nline two",
        location: "Barn, Bay 2",
      }),
    ]);
    expect(ics).toContain("SUMMARY:Test\\, with\\; special\\\\ chars");
    expect(ics).toContain("DESCRIPTION:line one\\nline two");
    expect(ics).toContain("LOCATION:Barn\\, Bay 2");
  });

  it("omits optional DESCRIPTION/LOCATION when absent", () => {
    const ics = buildIcs([baseEvent()]);
    expect(ics).not.toContain("DESCRIPTION:");
    expect(ics).not.toContain("LOCATION:");
  });

  it("uses VALUE=DATE for all-day events", () => {
    const ics = buildIcs([baseEvent({ allDay: true })]);
    expect(ics).toContain("DTSTART;VALUE=DATE:20260501");
    expect(ics).toContain("DTEND;VALUE=DATE:20260501");
    expect(ics).not.toContain("DTSTART:2026");
  });

  it("joins lines with CRLF per RFC 5545", () => {
    const ics = buildIcs([baseEvent()]);
    expect(ics).toContain("\r\n");
    expect(ics).not.toContain(";\n");
  });

  it("folds lines longer than 75 octets with a CRLF + space continuation", () => {
    const ics = buildIcs([baseEvent({ title: "X".repeat(200) })]);
    for (const line of ics.split("\r\n")) {
      expect(line.length, "folded lines must stay ≤75 chars").toBeLessThanOrEqual(75);
    }
    // The continuation marker (space at fold points) must exist for long input.
    expect(ics).toContain("\r\n ");
  });

  it("serializes multiple events in order", () => {
    const ics = buildIcs([
      baseEvent({ uid: "evt-a" }),
      baseEvent({ uid: "evt-b" }),
    ]);
    expect(ics.indexOf("UID:evt-a")).toBeLessThan(ics.indexOf("UID:evt-b"));
  });

  it("returns a valid (header-only) calendar for an empty event list", () => {
    const ics = buildIcs([]);
    expect(ics).toContain("BEGIN:VCALENDAR");
    expect(ics).not.toContain("BEGIN:VEVENT");
  });
});
