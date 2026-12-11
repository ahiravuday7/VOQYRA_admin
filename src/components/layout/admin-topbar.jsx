import { ChevronDown, LogOut, UserRound } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

import { AdminBreadcrumbs } from "@/components/layout/admin-breadcrumbs";
import { AdminMobileNavigation } from "@/components/layout/admin-mobile-navigation";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useLogout } from "@/features/auth/hooks/use-logout";
import { useAuthStore } from "@/features/auth/store/auth-store";

function AdminTopbar() {
  const navigate = useNavigate();

  const user = useAuthStore((state) => state.user);

  const logoutMutation = useLogout();

  const fullName = [user?.firstName, user?.lastName].filter(Boolean).join(" ");

  const displayName = fullName || user?.email || "Administrator";

  const initial = (user?.firstName?.[0] ?? user?.email?.[0] ?? "A").toUpperCase();

  const handleLogout = async () => {
    try {
      await logoutMutation.mutateAsync();

      navigate("/login", {
        replace: true,
      });
    } catch (error) {
      toast.error(error?.message ?? "Unable to sign out.");
    }
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-border bg-admin-surface/95 px-4 backdrop-blur sm:px-6 lg:px-8">
      <AdminMobileNavigation />

      <div className="min-w-0 flex-1">
        <AdminBreadcrumbs />
      </div>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            type="button"
            variant="ghost"
            className="h-10 gap-2 px-2"
            aria-label="Admin account"
          >
            <span className="flex size-8 items-center justify-center rounded-full bg-ink text-xs font-semibold text-white">
              {initial}
            </span>

            <span className="hidden max-w-40 truncate text-left sm:block">{displayName}</span>

            <ChevronDown className="size-4 text-muted" aria-hidden="true" />
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuLabel>
            <span className="block truncate text-sm font-semibold text-ink">{displayName}</span>

            {user?.email && (
              <span className="mt-1 block truncate text-xs font-normal text-muted-foreground">
                {user.email}
              </span>
            )}
          </DropdownMenuLabel>

          <DropdownMenuSeparator />

          <DropdownMenuItem disabled>
            <UserRound />
            Account
          </DropdownMenuItem>

          <DropdownMenuSeparator />

          <DropdownMenuItem
            variant="destructive"
            disabled={logoutMutation.isPending}
            onSelect={(event) => {
              event.preventDefault();

              handleLogout();
            }}
          >
            <LogOut />

            {logoutMutation.isPending ? "Signing out..." : "Sign out"}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}

export { AdminTopbar };
