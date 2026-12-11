import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { AdminFormDrawer } from "@/components/admin-form/admin-form-drawer";
import { Skeleton } from "@/components/ui/skeleton";
import { BrandFormFields } from "@/features/brands/components/brand-form-fields";
import { useBrand, useCreateBrand, useUpdateBrand } from "@/features/brands/hooks/use-brands";
import {
  brandFormSchema,
  buildBrandPayload,
  getBrandFormValues,
} from "@/features/brands/schemas/brand-schema";

function BrandEditor({ mode, brand, onOpenChange }) {
  const createMutation = useCreateBrand();

  const updateMutation = useUpdateBrand();

  const form = useForm({
    resolver: zodResolver(brandFormSchema),
    defaultValues: getBrandFormValues(brand),
  });

  const mutation = mode === "create" ? createMutation : updateMutation;

  const handleSubmit = form.handleSubmit(async (values) => {
    const payload = buildBrandPayload(values);

    try {
      if (mode === "create") {
        await createMutation.mutateAsync(payload);

        toast.success("Brand created successfully.");
      } else {
        await updateMutation.mutateAsync({
          brandId: brand.id,
          payload,
        });

        toast.success("Brand updated successfully.");
      }

      form.reset(values);

      onOpenChange(false);
    } catch (error) {
      toast.error(error?.message ?? "Unable to save brand.");
    }
  });

  return (
    <AdminFormDrawer
      open
      onOpenChange={onOpenChange}
      formId={`brand-${mode}-form`}
      title={mode === "create" ? "Create brand" : `Edit ${brand.name}`}
      description="Manage brand identity, visibility, logo and storefront ordering."
      onSubmit={handleSubmit}
      onDiscard={() => form.reset()}
      isDirty={form.formState.isDirty}
      isSubmitting={mutation.isPending}
      saveLabel={mode === "create" ? "Create brand" : "Save changes"}
    >
      <BrandFormFields form={form} />
    </AdminFormDrawer>
  );
}

function BrandFormDrawer({ open, mode, brandId, onOpenChange }) {
  const brandQuery = useBrand(brandId, {
    enabled: open && mode === "edit" && Boolean(brandId),
  });

  if (!open) {
    return null;
  }

  if (mode === "edit" && brandQuery.isPending) {
    return (
      <AdminFormDrawer
        open
        onOpenChange={onOpenChange}
        formId="brand-loading-form"
        title="Edit brand"
        description="Loading brand details..."
      >
        <div className="space-y-4">
          <Skeleton className="h-9 w-full" />
          <Skeleton className="h-9 w-full" />
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-9 w-full" />
        </div>
      </AdminFormDrawer>
    );
  }

  if (mode === "edit" && brandQuery.isError) {
    return (
      <AdminFormDrawer
        open
        onOpenChange={onOpenChange}
        formId="brand-error-form"
        title="Edit brand"
        description="Unable to load this brand."
      >
        <p className="text-sm text-destructive">
          {brandQuery.error?.message ?? "Unable to load brand."}
        </p>
      </AdminFormDrawer>
    );
  }

  const brand = mode === "edit" ? brandQuery.data : null;

  return (
    <BrandEditor
      key={brand?.id ?? "new-brand"}
      mode={mode}
      brand={brand}
      onOpenChange={onOpenChange}
    />
  );
}

export { BrandFormDrawer };
