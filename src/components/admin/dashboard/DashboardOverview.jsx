import React from "react";
import { formatRevenue } from "../../../utils/formatingPrice";

const DashboardOverview = ({
  title,
  amount,
  Icon,
  isRevenue = false,
}) => {
  return (
    <div className="w-full rounded-lg bg-white p-6 shadow-md transition hover:shadow-lg">
      
      <div className="flex items-center gap-3">
        <div className="rounded-full bg-green-100 p-3 text-green-600">
          <Icon className="text-xl" />
        </div>

        <h3 className="text-sm font-semibold uppercase text-slate-600">
          {title}
        </h3>
      </div>

      <div className="mt-4 text-3xl font-bold text-slate-800">
        {isRevenue ? `$ ${formatRevenue(amount)}` : amount}
      </div>
    </div>
  );
};

export default DashboardOverview;
