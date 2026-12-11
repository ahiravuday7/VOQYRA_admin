import { Fragment } from "react";
import { MoreHorizontal } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

function AdminRowActions({ actions = [], ariaLabel = "Open row actions" }) {
  if (actions.length === 0) {
    return null;
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button type="button" variant="ghost" size="icon-sm" aria-label={ariaLabel}>
          <MoreHorizontal />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-44">
        {actions.map((action, index) => {
          const Icon = action.icon;

          return (
            <Fragment key={action.id ?? action.label}>
              {action.separatorBefore && index > 0 && <DropdownMenuSeparator />}

              <DropdownMenuItem
                variant={action.variant === "destructive" ? "destructive" : "default"}
                disabled={action.disabled}
                onSelect={() => action.onSelect?.()}
              >
                {Icon && <Icon />}

                {action.label}
              </DropdownMenuItem>
            </Fragment>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export { AdminRowActions };
