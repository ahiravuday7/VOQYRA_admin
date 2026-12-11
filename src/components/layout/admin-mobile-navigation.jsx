import { Menu } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

import { AdminNavigation } from "@/components/layout/admin-navigation";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

function AdminMobileNavigation() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          type="button"
          variant="outline"
          size="icon"
          className="lg:hidden"
          aria-label="Open navigation"
        >
          <Menu aria-hidden="true" />
        </Button>
      </SheetTrigger>

      <SheetContent side="left" className="w-[290px] p-0 sm:max-w-[290px]">
        <SheetHeader className="border-b border-border px-5 py-4">
          <SheetTitle asChild>
            <Link to="/" onClick={() => setOpen(false)} className="flex items-center gap-3">
              <span className="flex size-9 items-center justify-center rounded-md bg-ink text-sm font-bold text-white">
                V
              </span>

              <div>
                <span className="block font-heading text-xl leading-none">VOQYRA</span>

                <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  Admin
                </span>
              </div>
            </Link>
          </SheetTitle>

          <SheetDescription className="sr-only">VOQYRA admin navigation</SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-4 py-5">
          <AdminNavigation onNavigate={() => setOpen(false)} />
        </div>
      </SheetContent>
    </Sheet>
  );
}

export { AdminMobileNavigation };
