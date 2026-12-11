import { Link } from "react-router-dom";

import { AdminNavigation } from "@/components/layout/admin-navigation";

function AdminSidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-border bg-admin-surface lg:flex">
      <div className="flex h-16 items-center border-b border-border px-6">
        <Link to="/" className="inline-flex items-center gap-3">
          <span className="flex size-9 items-center justify-center rounded-md bg-ink text-sm font-bold text-white">
            V
          </span>

          <div>
            <p className="font-heading text-xl leading-none">VOQYRA</p>

            <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Admin
            </p>
          </div>
        </Link>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-6">
        <AdminNavigation />
      </div>

      <div className="border-t border-border px-6 py-4">
        <p className="text-xs text-muted-foreground">VOQYRA Commerce</p>

        <p className="mt-1 text-xs text-slate">Operations workspace</p>
      </div>
    </aside>
  );
}

export { AdminSidebar };
