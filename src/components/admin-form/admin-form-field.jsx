import { Label } from "@/components/ui/label";

function AdminFormField({ htmlFor, label, description, error, required = false, children }) {
  return (
    <div className="space-y-2">
      <Label htmlFor={htmlFor}>
        {label}

        {required && (
          <span className="text-destructive" aria-hidden="true">
            *
          </span>
        )}
      </Label>

      {description && <p className="text-sm leading-5 text-muted-foreground">{description}</p>}

      {children}

      {error && (
        <p className="text-sm text-destructive" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export { AdminFormField };
