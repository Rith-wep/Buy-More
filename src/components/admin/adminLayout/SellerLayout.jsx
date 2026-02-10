// src/components/seller/SellerLayout.jsx
import { Outlet } from "react-router-dom";

const SellerLayout = () => {
  return (
    <div className="min-h-screen p-6">
      <h1 className="text-2xl font-bold">Seller Dashboard</h1>
      <Outlet />
    </div>
  );
};

export default SellerLayout;
