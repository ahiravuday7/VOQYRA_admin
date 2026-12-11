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
import { slugifyBrandName } from "@/features/brands/schemas/brand-schema";

function BrandFormFields({ form }) {
  const {
    control,
    getValues,
    register,
    setValue,
    formState: { errors },
  } = form;

  return (
    <div className="space-y-8">
      <section className="space-y-5">
        <div>
          <h3 className="font-semibold">Basic information</h3>

          <p className="mt-1 text-sm text-slate">
            Brand identity, storefront visibility and ordering.
          </p>
        </div>

        <AdminFormField htmlFor="brand-name" label="Name" required error={errors.name?.message}>
          <Input id="brand-name" {...register("name")} aria-invalid={Boolean(errors.name)} />
        </AdminFormField>

        <AdminFormField
          htmlFor="brand-slug"
          label="Slug"
          required
          description="Used in storefront brand URLs."
          error={errors.slug?.message}
        >
          <div className="flex gap-2">
            <Input id="brand-slug" {...register("slug")} aria-invalid={Boolean(errors.slug)} />

            <Button
              type="button"
              variant="outline"
              onClick={() => {
                const slug = slugifyBrandName(getValues("name"));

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
          htmlFor="brand-description"
          label="Description"
          error={errors.description?.message}
        >
          <Textarea
            id="brand-description"
            rows={5}
            {...register("description")}
            aria-invalid={Boolean(errors.description)}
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
            htmlFor="brand-sort-order"
            label="Sort order"
            error={errors.sortOrder?.message}
          >
            <Input
              id="brand-sort-order"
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
            <span className="block text-sm font-medium">Featured brand</span>

            <span className="mt-1 block text-sm leading-5 text-slate">
              Allow this brand to appear in featured storefront sections.
            </span>
          </span>
        </label>
      </section>

      <section className="space-y-5 border-t border-border pt-7">
        <div>
          <h3 className="font-semibold">Brand logo</h3>

          <p className="mt-1 text-sm text-slate">
            Store the logo URL and Cloudinary metadata used by the storefront.
          </p>
        </div>

        <AdminFormField htmlFor="brand-logo-url" label="Logo URL" error={errors.logoUrl?.message}>
          <Input
            id="brand-logo-url"
            {...register("logoUrl")}
            aria-invalid={Boolean(errors.logoUrl)}
          />
        </AdminFormField>

        <div className="grid gap-5 sm:grid-cols-2">
          <AdminFormField
            htmlFor="brand-logo-public-id"
            label="Public ID"
            error={errors.logoPublicId?.message}
          >
            <Input id="brand-logo-public-id" {...register("logoPublicId")} />
          </AdminFormField>

          <AdminFormField
            htmlFor="brand-logo-alt-text"
            label="Alt text"
            error={errors.logoAltText?.message}
          >
            <Input id="brand-logo-alt-text" {...register("logoAltText")} />
          </AdminFormField>
        </div>
      </section>
    </div>
  );
}

export { BrandFormFields };
