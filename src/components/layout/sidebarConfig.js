import { FaHome, FaBox, FaUsers, FaTags, FaShoppingCart } from "react-icons/fa";

export const adminSidebar = [
  {
    name: "Dashboard",
    path: "/admin",
    icon: FaHome,
  },
  {
    name: "Orders",
    path: "/admin/orders",
    icon: FaShoppingCart
  },
  {
    name: "Products",
    path: "/admin/products",
    icon: FaBox,
  },
  {
    name: "Sellers",
    path: "/admin/sellers",
    icon: FaUsers,
  },
  {
    name: "Categories",
    path: "/admin/categories",
    icon: FaTags,
  },
];

export const sellerSidebar = [
  {
    name: "Dashboard",
    path: "/admin",
    icon: FaHome,
  },
  {
    name: "Products",
    path: "/admin/products",
    icon: FaBox,
  },
  // later:
  // { name: "Orders", path: "/admin/orders", icon: FaShoppingCart },
];
