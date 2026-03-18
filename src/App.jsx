import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  Navigate,
} from "react-router-dom";

import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Category from "./pages/Category";
import Favorites from "./pages/Favorites";
import Payment from "./components/checkout/Payment";

import Header from "./components/layout/Header";
import BottomNav from "./components/layout/ButtomNav";
import { Toaster } from "react-hot-toast";

import Login from "./components/auth/Login";
import AdminLayout from "./components/admin/adminLayout/AdminLayout";
import ProtectedRoute from "./routes/ProtectedRoute";

import Dashboard from "./components/admin/dashboard/Dashboard";
import AdminProduct from "./components/admin/products/AdminProduct";
import Seller from "./components/admin/seller/Seller";
import AdminCategory from "./components/admin/categories/AdminCategory";
import Orders from "./components/admin/order/Orders";
import ScrollToTop from "./components/layout/ScrollToTop";
import SellerLayout from "./components/admin/adminLayout/SellerLayout";
import SellerOrder from "./components/admin/seller/orderSeller/SellerOrder";
import SellerOrderDetails from "./components/admin/seller/orderSeller/SellerOrderDetails";
import SellerDashboard from "./components/admin/seller/dashboard/SellerDashboard";

// ✅ SAFE APP TYPE (DEFAULT = telegram)
const APP_TYPE = import.meta.env.VITE_APP_TYPE || "telegram";

const AppContent = () => {
  const location = useLocation();

  const isAdminApp = APP_TYPE === "admin";
  const isAuthRoute = location.pathname === "/login";

  return (
    <div className="min-h-screen bg-[var(--color-bg)]">
      {!isAdminApp && !isAuthRoute && <Header />}

      <Routes>
        {/* ===== TELEGRAM APP ===== */}
        {APP_TYPE === "telegram" && (
          <>
            <Route path="/" element={<Home />} />
            <Route path="/category" element={<Category />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/payment" element={<Payment />} />
            <Route path="/login" element={<Login />} />

            {/* Block admin paths */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </>
        )}

        {/* ===== ADMIN APP ===== */}
        {APP_TYPE === "admin" && (
          <>
            <Route path="/login" element={<Login />} />

            <Route
              path="/admin"
              element={
                <ProtectedRoute role="ADMIN">
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Dashboard />} />
              <Route path="orders" element={<Orders />} />
              <Route path="products" element={<AdminProduct />} />
              <Route path="sellers" element={<Seller />} />
              <Route path="categories" element={<AdminCategory />} />
            </Route>

            {/* ===== SELLER APP ===== */}
            <Route
              path="/seller"
              element={
                <ProtectedRoute role="SELLER">
                  <SellerLayout />
                </ProtectedRoute>
              }
            >
              {/* <Route index element={<SellerDashboard />} /> */}
              <Route index element={<SellerDashboard />} />
              <Route path="orders" element={<SellerOrder/>}/>
              <Route
                  path="/seller/orders/:id"
                  element={<SellerOrderDetails />}
                />
            </Route>

            {/* Redirect unknown admin routes */}
            <Route path="*" element={<Navigate to="/admin" replace />} />
          </>
        )}
      </Routes>

      {!isAdminApp && !isAuthRoute && <BottomNav />}
    </div>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AppContent />
      <Toaster position="top-center" />
    </BrowserRouter>
  );
};

export default App;
