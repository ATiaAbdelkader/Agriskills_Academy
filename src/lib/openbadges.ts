/**
 * Open Badges 3.0 (1EdTech) serialization for AgriSkills certificates.
 *
 * Every earned certificate is represented as a VerifiableCredential /
 * OpenBadgeCredential JSON-LD assertion. The assertion is self-contained
 * except for the issuer profile, which is served at <origin>/api/issuer.
 *
 * Three canonical URLs are generated from this module:
 *   - <origin>/verify?code=<certId>        the public verification record
 *   - <origin>/api/assertions/<certId>     the fetchable JSON-LD assertion
 *   - <origin>/api/og?code=<certId>        the share image (OG card)
 *
 * The serializer is pure and DOM-free so it is fully unit-testable; the only
 * browser helper (downloadJsonLd) is exported separately.
 */

export const ACADEMY_NAME = "AgriSkills Academy";

/**
 * Issuer identity data (gap #6, code side). Populated from the admin-editable
 * orgProfile table when available; omitted fields fall back to defaults.
 * Accreditation/partnership lines ride along as additional Profile
 * properties so verifiers that ignore unknown terms still work.
 */
export type IssuerProfileData = {
  name: string;
  description: string;
  websiteUrl?: string;
  email?: string;
  phone?: string;
  logoUrl?: string;
  address?: string;
  accreditation?: string;
  partnerships?: string[];
};

export const OB_CONTEXT_V2 = "https://www.w3.org/ns/credentials/v2";
export const OB_CONTEXT_V3 =
  "https://purl.imsglobal.org/spec/ob/v3p0/context-3.0.3.json";

export type OpenBadgeInput = {
  /** Certificate number, e.g. "AGS-ABCD-1234". */
  certId: string;
  studentName: string;
  courseTitle: string;
  courseCategory: string;
  /** Completion timestamp in epoch ms. */
  completedAt: number;
  /** Expiry timestamp in epoch ms (24 months after completion). */
  expiresAt: number;
  /** Site origin with no trailing slash, e.g. "https://agriskills.academy". */
  origin: string;
  /** Optional course slug — used as the achievement id when present. */
  courseSlug?: string;
};

/** The public verification URL for a certificate number. */
export function verifyUrlFor(origin: string, certId: string): string {
  return `${origin}/verify?code=${encodeURIComponent(certId)}`;
}

/** The issuer Profile document, hosted at <origin>/api/issuer. */
export function buildIssuerProfile(origin: string, data?: IssuerProfileData) {
  const profile: IssuerProfileData = data ?? {
    name: ACADEMY_NAME,
    description:
      "Competency-based agriculture training academy issuing verified certificates of completion.",
  };
  return {
    "@context": OB_CONTEXT_V3,
    id: `${origin}/api/issuer`,
    type: ["Profile"],
    name: profile.name,
    url: profile.websiteUrl ?? origin,
    description: profile.description,
    ...(profile.email ? { email: profile.email } : {}),
    ...(profile.phone ? { phone: profile.phone } : {}),
    ...(profile.logoUrl ? { image: profile.logoUrl } : {}),
    ...(profile.address
      ? {
          address: {
            type: ["PostalAddress"],
            streetAddress: profile.address,
          },
        }
      : {}),
    ...(profile.accreditation ? { accreditation: profile.accreditation } : {}),
    ...(profile.partnerships ? { partnerships: profile.partnerships } : {}),
  };
}

/**
 * The Open Badges 3.0 assertion for one certificate. Follows the OB 3.0
 * (1EdTech) JSON-LD shape: a VerifiableCredential carrying an Achievement,
 * an AchievementSubject, issuer, validity window and evidence link.
 */
export function buildOpenBadgeAssertion(
  input: OpenBadgeInput,
  issuerData?: IssuerProfileData,
) {
  const {
    certId,
    studentName,
    courseTitle,
    courseCategory,
    completedAt,
    expiresAt,
    origin,
    courseSlug,
  } = input;
  const issuerName = issuerData?.name ?? ACADEMY_NAME;
  const evidenceUrl = verifyUrlFor(origin, certId);
  const achievementId = courseSlug
    ? `${origin}/courses/${courseSlug}`
    : evidenceUrl;

  return {
    "@context": [OB_CONTEXT_V2, OB_CONTEXT_V3],
    id: evidenceUrl,
    type: ["VerifiableCredential", "OpenBadgeCredential"],
    name: `Certificate of Completion — ${courseTitle}`,
    description: `Successful completion of the ${courseCategory} course "${courseTitle}" at ${issuerName}.`,
    issuer: buildIssuerProfile(origin, issuerData),
    credentialSubject: {
      type: ["AchievementSubject"],
      name: studentName,
    },
    achievement: {
      type: ["Achievement"],
      id: achievementId,
      name: courseTitle,
      description: `${courseCategory} course completed at ${issuerName}.`,
      achievementType: "Certificate",
      criteria: {
        narrative: `Completed all course modules and passed the required assessments at ${issuerName}.`,
      },
    },
    validFrom: new Date(completedAt).toISOString(),
    validUntil: new Date(expiresAt).toISOString(),
    evidence: [
      {
        id: evidenceUrl,
        type: ["Evidence"],
        name: "Public certificate verification record",
      },
    ],
  };
}

/** Pretty-printed JSON-LD for an assertion. */
export function assertionJsonLd(input: OpenBadgeInput): string {
  return JSON.stringify(buildOpenBadgeAssertion(input), null, 2);
}

/** Pretty-printed JSON-LD for the issuer profile. */
export function issuerProfileJsonLd(
  origin: string,
  data?: IssuerProfileData,
): string {
  return JSON.stringify(buildIssuerProfile(origin, data), null, 2);
}

/** Browser-only: trigger a JSON-LD file download. */
export function downloadJsonLd(doc: object, filename: string): void {
  const blob = new Blob([JSON.stringify(doc, null, 2)], {
    type: "application/ld+json",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}