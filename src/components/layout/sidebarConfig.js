import {
  FaHome,
  FaBox,
  FaUsers,
  FaTags,
  FaShoppingCart,
  FaWallet,
  FaUser
} from "react-icons/fa";

export const adminSidebar = [
  {
    name: "Dashboard",
    path: "/admin",
    icon: FaHome,
  },
  {
    name: "Orders",
    path: "/admin/orders",
    icon: FaShoppingCart,
  },
  {
    name: "Products",
    path: "/admin/products",
    icon: FaBox,
  },
  {
    name: "Sellers",
    path: "/admin/sellers",
    icon: FaUsers, // ✅ now defined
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
    path: "/seller",
    icon: FaHome,
  },
  {
    name: "Orders",
    path: "/seller/orders",
    icon: FaShoppingCart,
  },
  {
    name: "Products",
    path: "/seller/products",
    icon: FaBox,
  },
  {
    name: "Earnings",
    path: "/seller/earnings",
    icon: FaWallet,
  },
  {
    name: "Profile",
    path: "/seller/profile",
    icon: FaUser,
  },
];
