import { useState } from "react";

import { AdminConfirmDialog } from "@/components/admin-form/admin-confirm-dialog";
import { AdminFormActions } from "@/components/admin-form/admin-form-actions";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useBeforeUnloadWarning } from "@/hooks/use-before-unload-warning";

function AdminFormDrawer({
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
      <Sheet open={open} onOpenChange={handleOpenChange}>
        <SheetContent
          side="right"
          className="w-full gap-0 p-0 sm:max-w-xl"
          showCloseButton={!isSubmitting}
        >
          <SheetHeader className="border-b border-border px-6 py-5">
            <SheetTitle className="text-lg">{title}</SheetTitle>

            {description && <SheetDescription>{description}</SheetDescription>}
          </SheetHeader>

          <form id={formId} onSubmit={onSubmit} className="flex min-h-0 flex-1 flex-col">
            <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">{children}</div>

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
        </SheetContent>
      </Sheet>

      <AdminConfirmDialog
        open={discardConfirmationOpen}
        onOpenChange={setDiscardConfirmationOpen}
        onConfirm={handleDiscard}
      />
    </>
  );
}

export { AdminFormDrawer };
