import React from "react";
import { FaBoxOpen, FaShoppingCart, FaDollarSign } from "react-icons/fa";
import DashboardOverview from "./DashboardOverview";

const Dashboard = () => {
  const stats = {
    productCount: 13,
    totalOrders: 11,
    totalRevenue: 8680,
  };

  return (
    <div className="mt-8">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        
        <DashboardOverview
          title="Total Products"
          amount={stats.productCount}
          Icon={FaBoxOpen}
        />

        <DashboardOverview
          title="Total Orders"
          amount={stats.totalOrders}
          Icon={FaShoppingCart}
        />

        <DashboardOverview
          title="Total Revenue"
          amount={stats.totalRevenue}
          Icon={FaDollarSign}
          isRevenue
        />

      </div>
    </div>
  );
};

export default Dashboard;
