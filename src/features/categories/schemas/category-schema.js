import { z } from "zod";

const optionalHttpUrlSchema = z
  .string()
  .trim()
  .refine(
    (value) => {
      if (!value) {
        return true;
      }

      try {
        const url = new URL(value);

        return url.protocol === "http:" || url.protocol === "https:";
      } catch {
        return false;
      }
    },
    {
      message: "Enter a valid HTTP or HTTPS URL.",
    },
  );

const categoryFormSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Category name must contain at least 2 characters.")
      .max(100, "Category name cannot exceed 100 characters."),

    slug: z
      .string()
      .trim()
      .toLowerCase()
      .min(2, "Category slug must contain at least 2 characters.")
      .max(150, "Category slug cannot exceed 150 characters.")
      .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and hyphens only."),

    description: z.string().trim().max(1000, "Description cannot exceed 1000 characters."),

    parent: z.string(),

    status: z.enum(["active", "inactive"]),

    isFeatured: z.boolean(),

    sortOrder: z
      .number()
      .int("Sort order must be a whole number.")
      .min(0, "Sort order cannot be negative."),

    imageUrl: optionalHttpUrlSchema,

    imagePublicId: z.string().trim().max(300),

    imageAltText: z.string().trim().max(150),

    bannerImageUrl: optionalHttpUrlSchema,

    bannerImagePublicId: z.string().trim().max(300),

    bannerImageAltText: z.string().trim().max(150),

    seoTitle: z.string().trim().max(70, "SEO title cannot exceed 70 characters."),

    seoDescription: z.string().trim().max(170, "SEO description cannot exceed 170 characters."),

    seoKeywords: z.string(),
  })
  .superRefine((values, context) => {
    const keywords = values.seoKeywords
      .split(",")
      .map((value) => value.trim())
      .filter(Boolean);

    if (keywords.length > 20) {
      context.addIssue({
        code: "custom",
        path: ["seoKeywords"],
        message: "SEO keywords cannot contain more than 20 values.",
      });
    }

    const invalid = keywords.some((keyword) => keyword.length > 80);

    if (invalid) {
      context.addIssue({
        code: "custom",
        path: ["seoKeywords"],
        message: "Each SEO keyword must be 80 characters or less.",
      });
    }
  });

function getCategoryFormValues(category) {
  return {
    name: category?.name ?? "",
    slug: category?.slug ?? "",
    description: category?.description ?? "",
    parent: category?.parent ?? "root",
    status: category?.status ?? "active",
    isFeatured: Boolean(category?.isFeatured),
    sortOrder: category?.sortOrder ?? 0,

    imageUrl: category?.image?.url ?? "",
    imagePublicId: category?.image?.publicId ?? "",
    imageAltText: category?.image?.altText ?? "",

    bannerImageUrl: category?.bannerImage?.url ?? "",
    bannerImagePublicId: category?.bannerImage?.publicId ?? "",
    bannerImageAltText: category?.bannerImage?.altText ?? "",

    seoTitle: category?.seo?.metaTitle ?? "",
    seoDescription: category?.seo?.metaDescription ?? "",
    seoKeywords: (category?.seo?.keywords ?? []).join(", "),
  };
}

function buildCategoryPayload(values) {
  const keywords = values.seoKeywords
    .split(",")
    .map((value) => value.trim().toLowerCase())
    .filter(Boolean);

  return {
    name: values.name.trim(),

    slug: values.slug.trim().toLowerCase(),

    description: values.description.trim(),

    parent: values.parent === "root" ? null : values.parent,

    status: values.status,

    isFeatured: values.isFeatured,

    sortOrder: values.sortOrder,

    image: {
      url: values.imageUrl.trim(),
      publicId: values.imagePublicId.trim(),
      altText: values.imageAltText.trim(),
    },

    bannerImage: {
      url: values.bannerImageUrl.trim(),
      publicId: values.bannerImagePublicId.trim(),
      altText: values.bannerImageAltText.trim(),
    },

    seo: {
      metaTitle: values.seoTitle.trim(),

      metaDescription: values.seoDescription.trim(),

      keywords,
    },
  };
}

function slugifyCategoryName(value) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export { buildCategoryPayload, categoryFormSchema, getCategoryFormValues, slugifyCategoryName };
