import { useState } from "react";

import { AdminConfirmDialog } from "@/components/admin-form/admin-confirm-dialog";
import { AdminFormActions } from "@/components/admin-form/admin-form-actions";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useBeforeUnloadWarning } from "@/hooks/use-before-unload-warning";

function AdminFormDialog({
  open,
  onOpenChange,
  formId,
  title,
  description,
  children,
  onSubmit,
  onDiscard,
  isDirty = false,
  isSubmitting = false,
  saveLabel = "Save changes",
}) {
  const [discardConfirmationOpen, setDiscardConfirmationOpen] = useState(false);

  useBeforeUnloadWarning(open && isDirty && !isSubmitting);

  const requestClose = () => {
    if (isDirty && !isSubmitting) {
      setDiscardConfirmationOpen(true);
      return;
    }

    onOpenChange(false);
  };

  const handleOpenChange = (nextOpen) => {
    if (nextOpen) {
      onOpenChange(true);
      return;
    }

    requestClose();
  };

  const handleDiscard = () => {
    setDiscardConfirmationOpen(false);
    onDiscard?.();
    onOpenChange(false);
  };

  return (
    <>
      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent className="gap-0 p-0 sm:max-w-lg" showCloseButton={!isSubmitting}>
          <DialogHeader className="border-b border-border px-6 py-5">
            <DialogTitle className="text-lg">{title}</DialogTitle>

            {description && <DialogDescription>{description}</DialogDescription>}
          </DialogHeader>

          <form id={formId} onSubmit={onSubmit}>
            <div className="space-y-6 px-6 py-6">{children}</div>

            <footer className="border-t border-border bg-admin-soft/50 px-6 py-4">
              <AdminFormActions
                formId={formId}
                isDirty={isDirty}
                isSubmitting={isSubmitting}
                saveLabel={saveLabel}
                onCancel={requestClose}
              />
            </footer>
          </form>
        </DialogContent>
      </Dialog>

      <AdminConfirmDialog
        open={discardConfirmationOpen}
        onOpenChange={setDiscardConfirmationOpen}
        onConfirm={handleDiscard}
      />
    </>
  );
}

export { AdminFormDialog };
