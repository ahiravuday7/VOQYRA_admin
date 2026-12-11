import { LoaderCircle } from "lucide-react";

import { Button } from "@/components/ui/button";

function AdminFormActions({
  isDirty = false,
  isSubmitting = false,
  saveLabel = "Save changes",
  cancelLabel = "Cancel",
  onCancel,
  formId,
}) {
  return (
    <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-h-5 text-sm">
        {isDirty ? (
          <span className="inline-flex items-center gap-2 font-medium text-warning">
            <span className="size-2 rounded-full bg-warning" />
            Unsaved changes
          </span>
        ) : (
          <span className="text-muted-foreground">No unsaved changes</span>
        )}
      </div>

      <div className="flex items-center justify-end gap-2">
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel} disabled={isSubmitting}>
            {cancelLabel}
          </Button>
        )}

        <Button type="submit" form={formId} disabled={isSubmitting || !isDirty}>
          {isSubmitting && <LoaderCircle className="animate-spin" />}

          {isSubmitting ? "Saving..." : saveLabel}
        </Button>
      </div>
    </div>
  );
}

export { AdminFormActions };
