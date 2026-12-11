import { Outlet } from "react-router-dom";

import { AdminSidebar } from "@/components/layout/admin-sidebar";
import { AdminTopbar } from "@/components/layout/admin-topbar";
import { PageContainer } from "@/components/layout/page-container";

function AdminLayout() {
  return (
    <div className="min-h-screen bg-admin-bg text-ink">
      <AdminSidebar />

      <div className="min-h-screen lg:pl-64">
        <AdminTopbar />

        <main>
          <PageContainer>
            <Outlet />
          </PageContainer>
        </main>
      </div>
    </div>
  );
}

export { AdminLayout };
