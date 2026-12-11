import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { AdminFormDialog } from "@/components/admin-form/admin-form-dialog";
import { AdminFormDrawer } from "@/components/admin-form/admin-form-drawer";
import { AdminFormField } from "@/components/admin-form/admin-form-field";
import { AdminPageForm } from "@/components/admin-form/admin-page-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const previewSchema = z.object({
  name: z.string().trim().min(2, "Name must contain at least 2 characters."),
  slug: z.string().trim().min(2, "Slug is required."),
  description: z.string().trim().max(200, "Keep the description under 200 characters."),
});

const defaultValues = {
  name: "",
  slug: "",
  description: "",
};

function PreviewFields({ form }) {
  const {
    register,
    formState: { errors },
  } = form;

  return (
    <>
      <AdminFormField htmlFor="preview-name" label="Name" required error={errors.name?.message}>
        <Input id="preview-name" aria-invalid={Boolean(errors.name)} {...register("name")} />
      </AdminFormField>

      <AdminFormField
        htmlFor="preview-slug"
        label="Slug"
        description="Used in storefront URLs."
        required
        error={errors.slug?.message}
      >
        <Input id="preview-slug" aria-invalid={Boolean(errors.slug)} {...register("slug")} />
      </AdminFormField>

      <AdminFormField
        htmlFor="preview-description"
        label="Description"
        error={errors.description?.message}
      >
        <Textarea
          id="preview-description"
          aria-invalid={Boolean(errors.description)}
          {...register("description")}
        />
      </AdminFormField>
    </>
  );
}

function AdminFormSystemPreview() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);

  const pageForm = useForm({
    resolver: zodResolver(previewSchema),
    defaultValues,
  });

  const drawerForm = useForm({
    resolver: zodResolver(previewSchema),
    defaultValues,
  });

  const dialogForm = useForm({
    resolver: zodResolver(previewSchema),
    defaultValues,
  });

  const savePage = (values) => {
    pageForm.reset(values);
    toast.success("Page form preview saved.");
  };

  const saveDrawer = (values) => {
    drawerForm.reset(values);
    setDrawerOpen(false);
    toast.success("Drawer form preview saved.");
  };

  const saveDialog = (values) => {
    dialogForm.reset(values);
    setDialogOpen(false);
    toast.success("Dialog form preview saved.");
  };

  return (
    <section className="mt-10">
      <div className="mb-5">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          Foundation
        </p>

        <h2 className="mt-1 text-xl font-semibold">Form system preview</h2>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate">
          Shared page, drawer and dialog form patterns with validation, dirty-state protection and
          confirmation.
        </p>
      </div>

      <AdminPageForm
        formId="admin-page-form-preview"
        title="Page form"
        description="Preview of the reusable full-page admin form pattern."
        onSubmit={pageForm.handleSubmit(savePage)}
        isDirty={pageForm.formState.isDirty}
        isSubmitting={pageForm.formState.isSubmitting}
        onDiscard={() => pageForm.reset()}
        onCancel={() => toast.info("Page changes discarded.")}
      >
        <div className="grid gap-6 md:grid-cols-2">
          <PreviewFields form={pageForm} />
        </div>
      </AdminPageForm>

      <div className="mt-5 flex flex-wrap gap-3">
        <Button type="button" variant="outline" onClick={() => setDrawerOpen(true)}>
          Open drawer form
        </Button>

        <Button type="button" variant="outline" onClick={() => setDialogOpen(true)}>
          Open dialog form
        </Button>
      </div>

      <AdminFormDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        formId="admin-drawer-form-preview"
        title="Drawer form"
        description="Best for quick create and edit workflows."
        onSubmit={drawerForm.handleSubmit(saveDrawer)}
        onDiscard={() => drawerForm.reset()}
        isDirty={drawerForm.formState.isDirty}
        isSubmitting={drawerForm.formState.isSubmitting}
      >
        <PreviewFields form={drawerForm} />
      </AdminFormDrawer>

      <AdminFormDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        formId="admin-dialog-form-preview"
        title="Dialog form"
        description="Best for compact administrative actions."
        onSubmit={dialogForm.handleSubmit(saveDialog)}
        onDiscard={() => dialogForm.reset()}
        isDirty={dialogForm.formState.isDirty}
        isSubmitting={dialogForm.formState.isSubmitting}
      >
        <PreviewFields form={dialogForm} />
      </AdminFormDialog>
    </section>
  );
}

export { AdminFormSystemPreview };
