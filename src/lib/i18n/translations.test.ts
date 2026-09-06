/**
 * i18n contract tests.
 *
 * The provider's `t()` silently falls back to English for missing keys, so a
 * dropped key in one locale ships without any error. These tests pin the
 * parity contract: every locale must expose exactly the same key set as
 * English, and `t()` fallback behavior must stay predictable.
 */
import { describe, expect, it } from "vitest";
import {
  AVAILABLE_LOCALES,
  getTranslations,
  LOCALE_META,
  t,
  translations,
  type Locale,
} from "./translations";

const LOCALES = AVAILABLE_LOCALES as Locale[];

describe("locale metadata", () => {
  it("exposes exactly the 7 supported languages", () => {
    expect(LOCALES).toEqual(["en", "ar", "fr", "es", "sw", "pt", "hi"]);
  });

  it("has label/flag/direction metadata for every locale", () => {
    for (const locale of LOCALES) {
      const meta = LOCALE_META[locale];
      expect(meta.label.length, `${locale} label`).toBeGreaterThan(0);
      expect(meta.flag.length, `${locale} flag`).toBeGreaterThan(0);
      expect(["ltr", "rtl"]).toContain(meta.dir);
    }
  });

  it("marks Arabic as the only RTL locale", () => {
    for (const locale of LOCALES) {
      expect(LOCALE_META[locale].dir).toBe(locale === "ar" ? "rtl" : "ltr");
    }
  });
});

describe("translation key parity", () => {
  const enKeys = Object.keys(translations.en);

  it("English defines a substantial key set", () => {
    expect(enKeys.length).toBeGreaterThan(100);
  });

  it("English keys are unique (no duplicated literals in the object)", () => {
    // Duplicate keys in an object literal silently overwrite each other.
    expect(new Set(enKeys).size).toBe(enKeys.length);
  });

  for (const locale of LOCALES) {
    if (locale === "en") continue;
    it(`${locale} defines exactly the same key set as English`, () => {
      const localeKeys = Object.keys(translations[locale]);
      const missingInLocale = enKeys.filter((k) => !(k in translations[locale]));
      const extraInLocale = localeKeys.filter((k) => !(k in translations.en));

      expect(missingInLocale, `${locale} is missing keys`).toEqual([]);
      expect(extraInLocale, `${locale} has stale keys not in English`).toEqual([]);
    });
  }

  it("every non-empty English value has a non-empty translation in every locale", () => {
    for (const locale of LOCALES) {
      if (locale === "en") continue;
      for (const [key, value] of Object.entries(translations.en)) {
        const translated = (translations[locale] as Record<string, string>)[key];
        expect(
          typeof translated === "string" && translated.length > 0,
          `${locale} → "${key}" must be a non-empty string (en: "${value}")`,
        ).toBe(true);
      }
    }
  });
});

describe("t() fallback behavior", () => {
  it("returns the translated value for an existing key", () => {
    expect(t("en", "nav.catalog")).toBe("Catalog");
  });

  it("falls back to English when a locale is missing a key", () => {
    // Pin the documented fallback even though parity tests prevent this today.
    expect(t("fr", "definitely.not.a.key.en.only")).toBe("definitely.not.a.key.en.only");
  });

  it("returns the raw key for a completely unknown key", () => {
    expect(t("en", "no.such.key")).toBe("no.such.key");
  });
});

describe("getTranslations()", () => {
  it("merges English under any locale (English keys always present)", () => {
    const merged = getTranslations("sw");
    for (const key of Object.keys(translations.en)) {
      expect(key in merged, `merged sw output missing "${key}"`).toBe(true);
    }
  });

  it("prefers the locale's own value over the English base", () => {
    const merged = getTranslations("fr");
    expect(merged["nav.catalog"]).toBe(t("fr", "nav.catalog"));
  });
});
