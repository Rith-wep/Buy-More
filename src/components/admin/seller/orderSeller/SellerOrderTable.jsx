import React from "react";
import { DataGrid } from "@mui/x-data-grid";
import { FaCheckCircle } from "react-icons/fa";

const SellerOrderTable = ({
  orders,
  page,
  pageSize,
  onPaginationChange,
  onVerify,
}) => {
  const columns = [
    {
      field: "orderId",
      headerName: "Order ID",
      minWidth: 130,
      flex: 1,
    },
    {
      field: "customer",
      headerName: "Customer",
      minWidth: 150,
      flex: 1,
    },
    {
      field: "amount",
      headerName: "Amount",
      minWidth: 120,
      flex: 1,
      renderCell: (params) => (
        <span className="font-medium">₹ {params.value}</span>
      ),
    },
    {
      field: "paymentStatus",
      headerName: "Payment",
      minWidth: 150,
      flex: 1,
      renderCell: (params) => (
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold
            ${
              params.value === "VERIFIED"
                ? "bg-green-100 text-green-700"
                : params.value === "PENDING"
                ? "bg-yellow-100 text-yellow-700"
                : "bg-red-100 text-red-700"
            }`}
        >
          {params.value}
        </span>
      ),
    },
    {
      field: "receipt",
      headerName: "Receipt",
      minWidth: 120,
      flex: 1,
      renderCell: (params) =>
        params.value ? (
          <button
            className="text-blue-600 underline text-sm"
            onClick={() => window.open(params.value, "_blank")}
          >
            View
          </button>
        ) : (
          <span className="text-slate-400">—</span>
        ),
    },
    {
      field: "action",
      headerName: "Action",
      minWidth: 150,
      headerAlign: "center",
      align: "center",
      sortable: false,
      renderCell: (params) => (
        <div className="w-full h-full flex items-center justify-center">
          <button
            onClick={() => onVerify(params.row)}
            className="flex items-center gap-1 bg-green-600 hover:bg-green-700 text-white px-3 h-8 rounded-md text-sm"
          >
            <FaCheckCircle />
            Verify
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="mt-6 bg-white rounded-lg shadow overflow-x-auto">
      <div className="min-w-[950px] h-[420px]">
        <DataGrid
          rows={orders}
          columns={columns}
          getRowId={(row) => row.id}
          pagination
          paginationModel={{ page, pageSize }}
          onPaginationModelChange={onPaginationChange}
          rowHeight={48}
          headerHeight={48}
          disableRowSelectionOnClick
        />
      </div>
    </div>
  );
};

export default SellerOrderTable;
