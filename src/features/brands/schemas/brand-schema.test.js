import { describe, expect, it } from "vitest";

import {
  brandFormSchema,
  buildBrandPayload,
  slugifyBrandName,
} from "@/features/brands/schemas/brand-schema";

const validValues = {
  name: "Levi's",
  slug: "levis",
  description: "Denim and apparel.",
  status: "active",
  isFeatured: true,
  sortOrder: 1,
  logoUrl: "https://example.com/levis.png",
  logoPublicId: "brands/levis",
  logoAltText: "Levi's logo",
};

describe("brandFormSchema", () => {
  it("accepts a valid brand", () => {
    expect(brandFormSchema.safeParse(validValues).success).toBe(true);
  });

  it("rejects an invalid slug", () => {
    const result = brandFormSchema.safeParse({
      ...validValues,
      slug: "Invalid Brand",
    });

    expect(result.success).toBe(false);
  });

  it("rejects an unsafe logo URL", () => {
    const result = brandFormSchema.safeParse({
      ...validValues,
      logoUrl: "javascript:alert(1)",
    });

    expect(result.success).toBe(false);
  });

  it("builds the backend payload", () => {
    const payload = buildBrandPayload(validValues);

    expect(payload.logo).toEqual({
      url: "https://example.com/levis.png",
      publicId: "brands/levis",
      altText: "Levi's logo",
    });

    expect(payload.isFeatured).toBe(true);
  });

  it("generates a clean brand slug", () => {
    expect(slugifyBrandName("Levi's & Co.")).toBe("levis-co");
  });
});
