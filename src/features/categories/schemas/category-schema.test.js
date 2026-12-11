import { describe, expect, it } from "vitest";

import {
  buildCategoryPayload,
  categoryFormSchema,
  slugifyCategoryName,
} from "@/features/categories/schemas/category-schema";

describe("categoryFormSchema", () => {
  const validValues = {
    name: "T-Shirts",
    slug: "t-shirts",
    description: "",
    parent: "root",
    status: "active",
    isFeatured: false,
    sortOrder: 0,
    imageUrl: "",
    imagePublicId: "",
    imageAltText: "",
    bannerImageUrl: "",
    bannerImagePublicId: "",
    bannerImageAltText: "",
    seoTitle: "",
    seoDescription: "",
    seoKeywords: "",
  };

  it("accepts a valid category", () => {
    expect(categoryFormSchema.safeParse(validValues).success).toBe(true);
  });

  it("rejects an invalid slug", () => {
    const result = categoryFormSchema.safeParse({
      ...validValues,
      slug: "Invalid Slug",
    });

    expect(result.success).toBe(false);
  });

  it("maps root parent to null", () => {
    const payload = buildCategoryPayload(validValues);

    expect(payload.parent).toBeNull();
  });

  it("creates a category slug", () => {
    expect(slugifyCategoryName("Men's Casual Shirts")).toBe("men-s-casual-shirts");
  });
});
