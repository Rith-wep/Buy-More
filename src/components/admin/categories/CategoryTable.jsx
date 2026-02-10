import React from "react";
import { DataGrid } from "@mui/x-data-grid";
import { FaEdit, FaTrash } from "react-icons/fa";

const CategoryTable = ({
  categories,
  page,
  pageSize,
  onPaginationChange,
  onEdit,
  onDelete,
}) => {
  const columns = [
    {
      field: "id",
      headerName: "Category ID",
      width: 120,                 // 🔹 reduced
      headerAlign: "center",
      align: "center",
    },
    {
      field: "label",
      headerName: "Category Name",
      flex: 1,
      minWidth: 180,              // 🔹 reduced
      headerAlign: "center",
      align: "center",
      renderCell: (params) => (
        <span className="truncate max-w-[220px] block">
          {params.value}
        </span>
      ),
    },
    {
      field: "action",
      headerName: "Action",
      width: 160,                 // 🔹 reduced
      headerAlign: "center",
      align: "center",
      sortable: false,
      cellClassName: "flex items-center justify-center",
      renderCell: (params) => (
        <div className="flex items-center justify-center gap-1">
          {/* Edit */}
          <button
            onClick={() => onEdit(params.row)}
            className="flex items-center gap-1 bg-blue-600 hover:bg-blue-700 text-white text-xs px-2 py-0.5 rounded"
          >
            <FaEdit className="text-xs" />
            Edit
          </button>

          {/* Delete */}
          <button
            onClick={() => onDelete(params.row)}
            className="flex items-center gap-1 bg-red-600 hover:bg-red-700 text-white text-xs px-2 py-0.5 rounded"
          >
            <FaTrash className="text-xs" />
            Delete
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="mt-6 bg-white rounded-lg shadow max-w-4xl mx-auto">
      <DataGrid
        rows={categories}
        columns={columns}
        getRowId={(row) => row.id}
        pagination
        paginationModel={{ page, pageSize }}
        onPaginationModelChange={onPaginationChange}
        pageSizeOptions={[5, 10]}
        disableRowSelectionOnClick
        autoHeight
        rowHeight={44}
        headerHeight={44}
        sx={{
          "& .MuiDataGrid-columnHeaders": {
            backgroundColor: "#f8fafc",
          },
          "& .MuiDataGrid-columnHeaderTitle": {
            fontWeight: 700,
            fontSize: "14px",
          },
          "& .MuiDataGrid-cell": {
            alignItems: "center",
            fontSize: "14px",
            padding: "8px",
          },
        }}
      />
    </div>

  );
};

export default CategoryTable;