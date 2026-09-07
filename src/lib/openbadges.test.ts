/**
 * Contract tests for the Open Badges 3.0 serializer.
 *
 * Pins the JSON-LD shape that wallets, LinkedIn and the public verification
 * ledger depend on: OB 3.0 contexts and types, stable issuer/subject/
 * achievement structure, ISO validity window, and URL encoding of cert codes.
 */
import { describe, expect, it } from "vitest";
import {
  ACADEMY_NAME,
  assertionJsonLd,
  buildIssuerProfile,
  buildOpenBadgeAssertion,
  issuerProfileJsonLd,
  verifyUrlFor,
} from "./openbadges";

const base = {
  certId: "AGS-ABCD-1234",
  studentName: "Amina Diallo",
  courseTitle: "Soil Health & Fertility",
  courseCategory: "Crop Production",
  completedAt: new Date("2026-06-01T10:00:00Z").getTime(),
  expiresAt: new Date("2028-06-01T10:00:00Z").getTime(),
  origin: "https://agriskills.academy",
};

describe("buildOpenBadgeAssertion", () => {
  it("uses the OB 3.0 contexts and credential types", () => {
    const doc = buildOpenBadgeAssertion(base);
    expect(doc["@context"]).toEqual([
      "https://www.w3.org/ns/credentials/v2",
      "https://purl.imsglobal.org/spec/ob/v3p0/context-3.0.3.json",
    ]);
    expect(doc.type).toEqual(["VerifiableCredential", "OpenBadgeCredential"]);
  });

  it("points the assertion id at the public verify record", () => {
    const doc = buildOpenBadgeAssertion(base);
    expect(doc.id).toBe(
      "https://agriskills.academy/verify?code=AGS-ABCD-1234",
    );
  });

  it("encodes the certificate code in the verify URL", () => {
    expect(verifyUrlFor("https://x.test", "AGS-A B-C")).toBe(
      "https://x.test/verify?code=AGS-A%20B-C",
    );
  });

  it("carries issuer, subject, achievement, dates and evidence", () => {
    const doc = buildOpenBadgeAssertion(base) as {
      issuer: { name: string; id: string };
      credentialSubject: { name: string };
      achievement: {
        name: string;
        achievementType: string;
        criteria: { narrative: string };
      };
      validFrom: string;
      validUntil: string;
      evidence: { id: string }[];
      id: string;
    };
    expect(doc.issuer.name).toBe(ACADEMY_NAME);
    expect(doc.issuer.id).toBe("https://agriskills.academy/api/issuer");
    expect(doc.credentialSubject.name).toBe("Amina Diallo");
    expect(doc.achievement.name).toBe("Soil Health & Fertility");
    expect(doc.achievement.achievementType).toBe("Certificate");
    expect(doc.achievement.criteria.narrative).toContain("modules");
    expect(doc.validFrom).toBe("2026-06-01T10:00:00.000Z");
    expect(doc.validUntil).toBe("2028-06-01T10:00:00.000Z");
    expect(doc.evidence).toHaveLength(1);
    expect(doc.evidence[0].id).toBe(doc.id);
  });

  it("uses the course URL as the achievement id when a slug is present", () => {
    const doc = buildOpenBadgeAssertion({
      ...base,
      courseSlug: "soil-health-fertility",
    }) as { achievement: { id: string } };
    expect(doc.achievement.id).toBe(
      "https://agriskills.academy/courses/soil-health-fertility",
    );
  });

  it("round-trips quotes and special characters in names", () => {
    const tricky = {
      ...base,
      studentName: 'O"Brien, "Farmer" & Son',
      courseTitle: 'Intro to "Precision" Ag',
    };
    const json = assertionJsonLd(tricky);
    const parsed = JSON.parse(json) as {
      credentialSubject: { name: string };
      achievement: { name: string };
    };
    expect(parsed.credentialSubject.name).toBe('O"Brien, "Farmer" & Son');
    expect(parsed.achievement.name).toBe('Intro to "Precision" Ag');
  });
});

describe("buildIssuerProfile", () => {
  it("serves a stable profile with the site url", () => {
    const profile = buildIssuerProfile("https://agriskills.academy");
    expect(profile.id).toBe("https://agriskills.academy/api/issuer");
    expect(profile.type).toEqual(["Profile"]);
    expect(profile.url).toBe("https://agriskills.academy");
    expect(profile.name).toBe(ACADEMY_NAME);
    expect(() =>
      JSON.parse(issuerProfileJsonLd("https://agriskills.academy")),
    ).not.toThrow();
  });

  it("matches the issuer embedded in assertions", () => {
    const doc = buildOpenBadgeAssertion(base) as {
      issuer: ReturnType<typeof buildIssuerProfile>;
    };
    expect(doc.issuer).toEqual(buildIssuerProfile(base.origin));
  });
});