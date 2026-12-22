import { describe, expect, it } from "vitest";
import ar from "../i18n/locales/ar.json";
import en from "../i18n/locales/en.json";
import ru from "../i18n/locales/ru.json";
import { reformatPhoneForCountry, validatePhoneNumber } from "./phone";

const keysOf = (value, path = "") =>
  value !== null && typeof value === "object"
    ? Object.entries(value).flatMap(([key, child]) => keysOf(child, `${path}.${key}`))
    : [path];

describe("translations", () => {
  it("has every text in English, Russian and Arabic", () => {
    const keys = keysOf(en).sort();
    expect(keysOf(ru).sort()).toEqual(keys);
    expect(keysOf(ar).sort()).toEqual(keys);
  });
});

describe("phone numbers", () => {
  it("accepts a full number from the Emirates", () => {
    expect(validatePhoneNumber("+971 50 123 4567", "AE").status).toBe("ok");
  });

  it("says how many digits are missing", () => {
    const result = validatePhoneNumber("+971 50", "AE");
    expect(result.status).toBe("tooShort");
    expect(result.missing).toBeGreaterThan(0);
    expect(validatePhoneNumber("", "AE").status).toBe("required");
  });

  it("changes the country code and keeps the number", () => {
    expect(reformatPhoneForCountry("", "SE")).toBe("+46 ");
    expect(reformatPhoneForCountry("+971 50 123 4567", "SE").replace(/\s/g, "")).toBe("+46501234567");
  });
});
