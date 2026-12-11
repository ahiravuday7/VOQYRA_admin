import { z } from "zod";

const optionalLogoUrlSchema = z
  .string()
  .trim()
  .max(2048, "Brand logo URL cannot exceed 2048 characters.")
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

const brandFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Brand name must contain at least 2 characters.")
    .max(100, "Brand name cannot exceed 100 characters."),

  slug: z
    .string()
    .trim()
    .toLowerCase()
    .min(2, "Brand slug must contain at least 2 characters.")
    .max(150, "Brand slug cannot exceed 150 characters.")
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and hyphens only."),

  description: z.string().trim().max(1000, "Brand description cannot exceed 1000 characters."),

  status: z.enum(["active", "inactive"]),

  isFeatured: z.boolean(),

  sortOrder: z
    .number()
    .int("Sort order must be a whole number.")
    .min(0, "Sort order cannot be negative."),

  logoUrl: optionalLogoUrlSchema,

  logoPublicId: z.string().trim().max(300, "Brand logo public ID cannot exceed 300 characters."),

  logoAltText: z.string().trim().max(150, "Brand logo alt text cannot exceed 150 characters."),
});

function getBrandFormValues(brand) {
  return {
    name: brand?.name ?? "",

    slug: brand?.slug ?? "",

    description: brand?.description ?? "",

    status: brand?.status ?? "active",

    isFeatured: Boolean(brand?.isFeatured),

    sortOrder: brand?.sortOrder ?? 0,

    logoUrl: brand?.logo?.url ?? "",

    logoPublicId: brand?.logo?.publicId ?? "",

    logoAltText: brand?.logo?.altText ?? "",
  };
}

function buildBrandPayload(values) {
  return {
    name: values.name.trim(),

    slug: values.slug.trim().toLowerCase(),

    description: values.description.trim(),

    logo: {
      url: values.logoUrl.trim(),

      publicId: values.logoPublicId.trim(),

      altText: values.logoAltText.trim(),
    },

    status: values.status,

    isFeatured: values.isFeatured,

    sortOrder: values.sortOrder,
  };
}

function slugifyBrandName(value) {
  return value
    .trim()
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export { brandFormSchema, buildBrandPayload, getBrandFormValues, slugifyBrandName };
