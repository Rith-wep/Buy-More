import React from "react";
import { useNavigate } from "react-router-dom";
import {
  FaClock,
  FaShoppingBag,
  FaMoneyBillWave,
  FaBoxOpen,
} from "react-icons/fa";

const SellerDashboard = () => {
  const navigate = useNavigate();

  // TEMP demo data (later from backend)
  const stats = {
    pendingPayments: 2,
    totalOrders: 45,
    totalEarnings: 56000,
    totalProducts: 18,
  };

  const pendingOrders = [
    { id: 2, orderId: "ORD-1002", amount: 1800 },
    { id: 4, orderId: "ORD-1004", amount: 2100 },
  ];

  return (
    <div className="space-y-8">
      {/* ===== PAGE TITLE ===== */}
      <h1 className="text-2xl font-semibold text-gray-800">
        Seller Dashboard
      </h1>

      {/* ===== STATS CARDS ===== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {/* Pending Payments */}
        <div
          onClick={() => navigate("/seller/orders")}
          className="cursor-pointer bg-white rounded-lg shadow p-5 hover:shadow-md transition"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">
                Pending Payments
              </p>
              <h2 className="text-3xl font-bold text-yellow-600">
                {stats.pendingPayments}
              </h2>
            </div>
            <FaClock className="text-3xl text-yellow-500" />
          </div>
        </div>

        {/* Total Orders */}
        <div className="bg-white rounded-lg shadow p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">
                Total Orders
              </p>
              <h2 className="text-3xl font-bold text-blue-600">
                {stats.totalOrders}
              </h2>
            </div>
            <FaShoppingBag className="text-3xl text-blue-500" />
          </div>
        </div>

        {/* Total Earnings */}
        <div className="bg-white rounded-lg shadow p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">
                Total Earnings
              </p>
              <h2 className="text-3xl font-bold text-green-600">
                ₹ {stats.totalEarnings}
              </h2>
            </div>
            <FaMoneyBillWave className="text-3xl text-green-500" />
          </div>
        </div>

        {/* Products */}
        <div className="bg-white rounded-lg shadow p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">
                Products
              </p>
              <h2 className="text-3xl font-bold text-purple-600">
                {stats.totalProducts}
              </h2>
            </div>
            <FaBoxOpen className="text-3xl text-purple-500" />
          </div>
        </div>
      </div>

      {/* ===== PENDING PAYMENTS QUICK LIST ===== */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">
            Pending Payments
          </h2>
          <button
            onClick={() => navigate("/seller/orders")}
            className="text-sm text-blue-600 hover:underline"
          >
            View all
          </button>
        </div>

        {pendingOrders.length === 0 ? (
          <p className="text-gray-500">
            No pending payments 🎉
          </p>
        ) : (
          <div className="space-y-3">
            {pendingOrders.map((order) => (
              <div
                key={order.id}
                className="flex items-center justify-between border rounded-md p-3"
              >
                <div>
                  <p className="font-medium">
                    {order.orderId}
                  </p>
                  <p className="text-sm text-gray-500">
                    ₹ {order.amount}
                  </p>
                </div>

                <button
                  onClick={() =>
                    navigate(`/seller/orders/${order.id}`)
                  }
                  className="px-3 py-1 text-sm rounded bg-green-600 text-white hover:bg-green-700"
                >
                  Verify
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SellerDashboard;
