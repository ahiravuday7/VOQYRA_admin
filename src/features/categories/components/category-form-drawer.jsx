import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { AdminFormDrawer } from "@/components/admin-form/admin-form-drawer";
import { Skeleton } from "@/components/ui/skeleton";
import { CategoryFormFields } from "@/features/categories/components/category-form-fields";
import {
  useCategory,
  useCreateCategory,
  useUpdateCategory,
} from "@/features/categories/hooks/use-categories";
import {
  buildCategoryPayload,
  categoryFormSchema,
  getCategoryFormValues,
} from "@/features/categories/schemas/category-schema";

function CategoryEditor({ mode, category, parentTree, onOpenChange }) {
  const createMutation = useCreateCategory();

  const updateMutation = useUpdateCategory();

  const form = useForm({
    resolver: zodResolver(categoryFormSchema),
    defaultValues: getCategoryFormValues(category),
  });

  const mutation = mode === "create" ? createMutation : updateMutation;

  const handleSubmit = form.handleSubmit(async (values) => {
    const payload = buildCategoryPayload(values);

    try {
      if (mode === "create") {
        await createMutation.mutateAsync(payload);

        toast.success("Category created successfully.");
      } else {
        await updateMutation.mutateAsync({
          categoryId: category.id,
          payload,
        });

        toast.success("Category updated successfully.");
      }

      form.reset(values);

      onOpenChange(false);
    } catch (error) {
      toast.error(error?.message ?? "Unable to save category.");
    }
  });

  return (
    <AdminFormDrawer
      open
      onOpenChange={onOpenChange}
      formId={`category-${mode}-form`}
      title={mode === "create" ? "Create category" : `Edit ${category.name}`}
      description="Manage hierarchy, visibility, media and SEO metadata."
      onSubmit={handleSubmit}
      onDiscard={() => form.reset()}
      isDirty={form.formState.isDirty}
      isSubmitting={mutation.isPending}
      saveLabel={mode === "create" ? "Create category" : "Save changes"}
    >
      <CategoryFormFields form={form} parentTree={parentTree} editingCategoryId={category?.id} />
    </AdminFormDrawer>
  );
}

function CategoryFormDrawer({ open, mode, categoryId, parentTree, onOpenChange }) {
  const categoryQuery = useCategory(categoryId, {
    enabled: open && mode === "edit" && Boolean(categoryId),
  });

  if (!open) {
    return null;
  }

  if (mode === "edit" && categoryQuery.isPending) {
    return (
      <AdminFormDrawer
        open
        onOpenChange={onOpenChange}
        formId="category-loading-form"
        title="Edit category"
        description="Loading category details..."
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

  if (mode === "edit" && categoryQuery.isError) {
    return (
      <AdminFormDrawer
        open
        onOpenChange={onOpenChange}
        formId="category-error-form"
        title="Edit category"
        description="Unable to load this category."
      >
        <p className="text-sm text-destructive">
          {categoryQuery.error?.message ?? "Unable to load category."}
        </p>
      </AdminFormDrawer>
    );
  }

  const category = mode === "edit" ? categoryQuery.data : null;

  return (
    <CategoryEditor
      key={category?.id ?? "new-category"}
      mode={mode}
      category={category}
      parentTree={parentTree}
      onOpenChange={onOpenChange}
    />
  );
}

export { CategoryFormDrawer };
