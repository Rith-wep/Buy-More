import React from "react";
import { DataGrid } from "@mui/x-data-grid";

const OrderTable = () => {
  const columns = [
    {
      field: "orderId",
      headerName: "Order ID",
      minWidth: 150,
      flex: 1,
      headerAlign: "center",
      align: "center",
      headerClassName: "font-semibold text-slate-800",
    },
    {
      field: "customer",
      headerName: "Customer",
      minWidth: 180,
      flex: 1,
      headerClassName: "font-semibold text-slate-800",
    },
    {
      field: "status",
      headerName: "Status",
      minWidth: 130,
      flex: 1,
      headerAlign: "center",
      align: "center",
      renderCell: (params) => (
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold
            ${
              params.value === "Delivered"
                ? "bg-green-100 text-green-700"
                : params.value === "Pending"
                ? "bg-yellow-100 text-yellow-700"
                : "bg-red-100 text-red-700"
            }
          `}
        >
          {params.value}
        </span>
      ),
    },
    {
      field: "amount",
      headerName: "Amount",
      minWidth: 130,
      flex: 1,
      headerAlign: "center",
      align: "center",
      valueFormatter: (params) => `₹ ${params.value}`,
    },
    {
      field: "date",
      headerName: "Date",
      minWidth: 160,
      flex: 1,
    },
  ];

  const rows = [
    {
      id: 1,
      orderId: "ORD-1001",
      customer: "Jon Snow",
      status: "Delivered",
      amount: 2500,
      date: "2024-01-12",
    },
    {
      id: 2,
      orderId: "ORD-1002",
      customer: "Arya Stark",
      status: "Pending",
      amount: 1800,
      date: "2024-01-14",
    },
    {
      id: 3,
      orderId: "ORD-1003",
      customer: "Daenerys",
      status: "Cancelled",
      amount: 3200,
      date: "2024-01-15",
    },
  ];

  return (
    <div className="mt-6">
      <h1 className="mb-4 text-center text-3xl font-semibold text-slate-800">
        All Orders
      </h1>

      <div className="h-[420px] w-full bg-white rounded-lg shadow">
        <DataGrid
          rows={rows}
          columns={columns}
          pageSizeOptions={[5, 10]}
          initialState={{
            pagination: {
              paginationModel: { pageSize: 5, page: 0 },
            },
          }}
          disableRowSelectionOnClick
        />
      </div>
    </div>
  );
};

export default OrderTable;
