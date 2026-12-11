import { useState } from "react";

import { AdminConfirmDialog } from "@/components/admin-form/admin-confirm-dialog";
import { AdminFormActions } from "@/components/admin-form/admin-form-actions";
import { useUnsavedChanges } from "@/hooks/use-unsaved-changes";

function AdminPageForm({
  formId,
  title,
  description,
  children,
  onSubmit,
  onCancel,
  onDiscard,
  isDirty = false,
  isSubmitting = false,
  saveLabel = "Save changes",
}) {
  const [cancelConfirmationOpen, setCancelConfirmationOpen] = useState(false);

  const navigationGuard = useUnsavedChanges(isDirty && !isSubmitting);

  const handleCancel = () => {
    if (!isDirty) {
      onCancel?.();
      return;
    }

    setCancelConfirmationOpen(true);
  };

  const handleDiscard = () => {
    setCancelConfirmationOpen(false);

    navigationGuard.runWithoutBlocking(() => {
      onDiscard?.();
      onCancel?.();
    });
  };

  return (
    <>
      <form
        id={formId}
        onSubmit={onSubmit}
        className="overflow-hidden rounded-lg border border-border bg-admin-surface shadow-soft"
      >
        <header className="border-b border-border px-5 py-5 sm:px-6">
          <h2 className="text-lg font-semibold">{title}</h2>

          {description && (
            <p className="mt-1 max-w-2xl text-sm leading-6 text-slate">{description}</p>
          )}
        </header>

        <div className="space-y-6 px-5 py-6 sm:px-6">{children}</div>

        <footer className="border-t border-border bg-admin-soft/50 px-5 py-4 sm:px-6">
          <AdminFormActions
            formId={formId}
            isDirty={isDirty}
            isSubmitting={isSubmitting}
            saveLabel={saveLabel}
            onCancel={handleCancel}
          />
        </footer>
      </form>

      <AdminConfirmDialog
        open={cancelConfirmationOpen}
        onOpenChange={setCancelConfirmationOpen}
        onConfirm={handleDiscard}
      />

      <AdminConfirmDialog
        open={navigationGuard.isBlocked}
        onOpenChange={(open) => {
          if (!open) {
            navigationGuard.stay();
          }
        }}
        title="Leave this page?"
        description="You have unsaved changes. Leaving this page will discard them."
        confirmLabel="Leave page"
        onConfirm={navigationGuard.leave}
      />
    </>
  );
}

export { AdminPageForm };
