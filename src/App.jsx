import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom";

import { AdminRoute } from "@/app/router/admin-route";
import { AdminLayout } from "@/components/layout/admin-layout";
import { LoginPage } from "@/features/auth/pages/login-page";
import { DashboardPage } from "@/features/dashboard/pages/dashboard-page";
import { CategoriesPage } from "@/features/categories/pages/categories-page";
import { BrandsPage } from "@/features/brands/pages/brands-page";

const router = createBrowserRouter([
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    element: <AdminRoute />,
    children: [
      {
        element: <AdminLayout />,
        children: [
          {
            index: true,
            element: <DashboardPage />,
          },
          {
            path: "categories",
            element: <CategoriesPage />,
          },
          {
            path: "brands",
            element: <BrandsPage />,
          },
        ],
      },
    ],
  },
  {
    path: "*",
    element: <Navigate to="/" replace />,
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
