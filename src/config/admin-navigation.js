import {
  Boxes,
  CreditCard,
  FolderTree,
  LayoutDashboard,
  Layers3,
  Package,
  RefreshCcw,
  RotateCcw,
  Ruler,
  ShoppingBag,
  Tags,
} from "lucide-react";

const adminNavigation = [
  {
    label: "Overview",
    items: [
      {
        label: "Dashboard",
        path: "/",
        icon: LayoutDashboard,
        enabled: true,
      },
    ],
  },
  {
    label: "Catalog",
    items: [
      {
        label: "Products",
        path: "/products",
        icon: Package,
        enabled: false,
      },
      {
        label: "Categories",
        path: "/categories",
        icon: FolderTree,
        enabled: false,
      },
      {
        label: "Brands",
        path: "/brands",
        icon: Tags,
        enabled: false,
      },
      {
        label: "Collections",
        path: "/collections",
        icon: Layers3,
        enabled: false,
      },
      {
        label: "Size guides",
        path: "/size-guides",
        icon: Ruler,
        enabled: false,
      },
    ],
  },
  {
    label: "Operations",
    items: [
      {
        label: "Orders",
        path: "/orders",
        icon: ShoppingBag,
        enabled: false,
      },
      {
        label: "Returns",
        path: "/returns",
        icon: RotateCcw,
        enabled: false,
      },
      {
        label: "Replacements",
        path: "/replacements",
        icon: RefreshCcw,
        enabled: false,
      },
      {
        label: "Inventory",
        path: "/inventory",
        icon: Boxes,
        enabled: false,
      },
      {
        label: "Payments",
        path: "/payments",
        icon: CreditCard,
        enabled: false,
      },
    ],
  },
];

export { adminNavigation };
