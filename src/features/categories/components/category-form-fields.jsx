import { Controller } from "react-hook-form";

import { AdminFormField } from "@/components/admin-form/admin-form-field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { flattenCategoryTree } from "@/features/categories/utils/category-tree";
import { slugifyCategoryName } from "@/features/categories/schemas/category-schema";

function CategoryFormFields({ form, parentTree = [], editingCategoryId }) {
  const {
    control,
    getValues,
    register,
    setValue,
    formState: { errors },
  } = form;

  const parentOptions = flattenCategoryTree(parentTree, {
    excludeBranchId: editingCategoryId,
  });

  return (
    <div className="space-y-8">
      <section className="space-y-5">
        <div>
          <h3 className="font-semibold">Basic information</h3>

          <p className="mt-1 text-sm text-slate">Core category details and hierarchy.</p>
        </div>

        <AdminFormField htmlFor="category-name" label="Name" required error={errors.name?.message}>
          <Input id="category-name" {...register("name")} aria-invalid={Boolean(errors.name)} />
        </AdminFormField>

        <AdminFormField
          htmlFor="category-slug"
          label="Slug"
          required
          description="Used in storefront URLs."
          error={errors.slug?.message}
        >
          <div className="flex gap-2">
            <Input id="category-slug" {...register("slug")} aria-invalid={Boolean(errors.slug)} />

            <Button
              type="button"
              variant="outline"
              onClick={() => {
                const slug = slugifyCategoryName(getValues("name"));

                setValue("slug", slug, {
                  shouldDirty: true,
                  shouldValidate: true,
                });
              }}
            >
              Generate
            </Button>
          </div>
        </AdminFormField>

        <AdminFormField
          htmlFor="category-description"
          label="Description"
          error={errors.description?.message}
        >
          <Textarea
            id="category-description"
            rows={5}
            {...register("description")}
            aria-invalid={Boolean(errors.description)}
          />
        </AdminFormField>

        <AdminFormField
          label="Parent category"
          description="Choose Root category for a top-level category."
        >
          <Controller
            name="parent"
            control={control}
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>

                <SelectContent position="popper">
                  <SelectItem value="root">Root category</SelectItem>

                  {parentOptions.map((category) => (
                    <SelectItem key={category.id} value={category.id}>
                      {`${"— ".repeat(category.depth)}${category.name}`}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </AdminFormField>

        <div className="grid gap-5 sm:grid-cols-2">
          <AdminFormField label="Status">
            <Controller
              name="status"
              control={control}
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>

                  <SelectContent>
                    <SelectItem value="active">Active</SelectItem>

                    <SelectItem value="inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
          </AdminFormField>

          <AdminFormField
            htmlFor="category-sort-order"
            label="Sort order"
            error={errors.sortOrder?.message}
          >
            <Input
              id="category-sort-order"
              type="number"
              min="0"
              {...register("sortOrder", {
                valueAsNumber: true,
              })}
              aria-invalid={Boolean(errors.sortOrder)}
            />
          </AdminFormField>
        </div>

        <label className="flex items-start gap-3 rounded-lg border border-border p-4">
          <input type="checkbox" className="mt-0.5 size-4 accent-ink" {...register("isFeatured")} />

          <span>
            <span className="block text-sm font-medium">Featured category</span>

            <span className="mt-1 block text-sm text-slate">
              Allow this category to appear in featured storefront areas.
            </span>
          </span>
        </label>
      </section>

      <section className="space-y-5 border-t border-border pt-7">
        <div>
          <h3 className="font-semibold">Category image</h3>

          <p className="mt-1 text-sm text-slate">Cloudinary or other HTTP/HTTPS image metadata.</p>
        </div>

        <AdminFormField
          htmlFor="category-image-url"
          label="Image URL"
          error={errors.imageUrl?.message}
        >
          <Input id="category-image-url" {...register("imageUrl")} />
        </AdminFormField>

        <div className="grid gap-5 sm:grid-cols-2">
          <AdminFormField htmlFor="category-image-public-id" label="Public ID">
            <Input id="category-image-public-id" {...register("imagePublicId")} />
          </AdminFormField>

          <AdminFormField htmlFor="category-image-alt" label="Alt text">
            <Input id="category-image-alt" {...register("imageAltText")} />
          </AdminFormField>
        </div>
      </section>

      <section className="space-y-5 border-t border-border pt-7">
        <div>
          <h3 className="font-semibold">Banner image</h3>
        </div>

        <AdminFormField
          htmlFor="category-banner-url"
          label="Banner URL"
          error={errors.bannerImageUrl?.message}
        >
          <Input id="category-banner-url" {...register("bannerImageUrl")} />
        </AdminFormField>

        <div className="grid gap-5 sm:grid-cols-2">
          <AdminFormField htmlFor="category-banner-public-id" label="Public ID">
            <Input id="category-banner-public-id" {...register("bannerImagePublicId")} />
          </AdminFormField>

          <AdminFormField htmlFor="category-banner-alt" label="Alt text">
            <Input id="category-banner-alt" {...register("bannerImageAltText")} />
          </AdminFormField>
        </div>
      </section>

      <section className="space-y-5 border-t border-border pt-7">
        <div>
          <h3 className="font-semibold">SEO</h3>

          <p className="mt-1 text-sm text-slate">Search metadata for category landing pages.</p>
        </div>

        <AdminFormField
          htmlFor="category-seo-title"
          label="Meta title"
          error={errors.seoTitle?.message}
        >
          <Input id="category-seo-title" {...register("seoTitle")} />
        </AdminFormField>

        <AdminFormField
          htmlFor="category-seo-description"
          label="Meta description"
          error={errors.seoDescription?.message}
        >
          <Textarea id="category-seo-description" rows={3} {...register("seoDescription")} />
        </AdminFormField>

        <AdminFormField
          htmlFor="category-seo-keywords"
          label="Keywords"
          description="Comma-separated, maximum 20 keywords."
          error={errors.seoKeywords?.message}
        >
          <Input
            id="category-seo-keywords"
            placeholder="men, shirts, cotton"
            {...register("seoKeywords")}
          />
        </AdminFormField>
      </section>
    </div>
  );
}

export { CategoryFormFields };
