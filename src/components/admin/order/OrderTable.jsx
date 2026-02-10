import React from "react";
import { DataGrid } from "@mui/x-data-grid";
import { FaEdit } from "react-icons/fa";

const OrderTable = ({
  orders,
  page,
  pageSize,
  onPaginationChange,
  onEdit,
}) => {
  const columns = [
    { field: "orderId", headerName: "Order ID", minWidth: 130, flex: 1 },
    { field: "customer", headerName: "Customer", minWidth: 150, flex: 1 },
    {
      field: "status",
      headerName: "Status",
      minWidth: 120,
      flex: 1,
      renderCell: (params) => (
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold
            ${
              params.value === "Delivered"
                ? "bg-green-100 text-green-700"
                : params.value === "Pending"
                ? "bg-yellow-100 text-yellow-700"
                : "bg-red-100 text-red-700"
            }`}
        >
          {params.value}
        </span>
      ),
    },
    { field: "amount", headerName: "Amount", minWidth: 120, flex: 1 },
    {
      field: "date",
      headerName: "Date",
      minWidth: 140,
      flex: 1,
      hide: window.innerWidth < 640,
    },
    {
      field: "action",
      headerName: "Action",
      minWidth: 140,
      headerAlign: "center",
      align: "center",
      sortable: false,
      renderCell: (params) => (
        <div className="w-full h-full flex items-center justify-center">
          <button
            onClick={() => onEdit(params.row)}   // 🔑 emit event only
            className="flex items-center gap-1 bg-blue-500 hover:bg-blue-600 text-white px-3 h-8 rounded-md text-sm"
          >
            <FaEdit />
            Edit
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="mt-6 bg-white rounded-lg shadow overflow-x-auto">
      <div className="min-w-[900px] h-[420px]">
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

export default OrderTable;
