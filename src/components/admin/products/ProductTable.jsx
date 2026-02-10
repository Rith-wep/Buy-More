import React from "react";
import { DataGrid } from "@mui/x-data-grid";
import { FaEdit, FaTrash, FaEye, FaImage } from "react-icons/fa";

const ProductTable = ({
  products,
  page,
  pageSize,
  onPaginationChange,
  onEdit,
  onDelete,
  onView,
  onImage,
}) => {
  const columns = [
    {
      field: "productName",
      headerName: "Product Name",
      minWidth: 140,
    },
    {
      field: "price",
      headerName: "Price",
      minWidth: 100,
      headerAlign: "center",
      align: "center",
      renderCell: (params) => `$ ${params.value}`,
    },
    {
      field: "specialPrice",
      headerName: "Special Price",
      minWidth: 110,
      headerAlig: "center",
      align: "center",
      renderCell: (params) =>
        params.value ? `₹ ${params.value}` : "-",
    },
    {
      field: "quantity",
      headerName: "Quantity",
      minWidth: 100,
      headerAlign: "center",
      align: "center",
    },
    {
      field: "description",
      headerName: "Description",
      minWidth: 180,
      renderCell: (params) => (
        <span className="truncate max-w-[220px] block">
          {params.value}
        </span>
      ),
    },
    {
        field: "image",
        headerName: "Image URL",
        headerAlign: "center",
        minWidth: 220,
        flex: 1,
        renderCell: (params) => (
            <span
            title={params.value}
            className="truncate max-w-[200px] block text-blue-600 underline cursor-pointer"
            >
            {params.value}
            </span>
        ),
        },

    {
        field: "action",
        headerName: "Action",
        width: 280,
        headerAlign: "center",
        align: "center",
        sortable: false,
        cellClassName: "flex items-center justify-center",

        renderCell: (params) => (
            <div className="flex items-center justify-center gap-2">
            
            {/* Image */}
            <button
                onClick={() => onImage(params.row)}
                className="
                flex items-center gap-1
                bg-purple-600 hover:bg-purple-700
                text-white text-xs
                px-2 py-1 rounded
                "
            >
                <FaImage className="text-xs" />
                <span>Image</span>
            </button>

            {/* View */}
            <button
                onClick={() => onView(params.row)}
                className="
                flex items-center gap-1
                bg-gray-700 hover:bg-gray-800
                text-white text-xs
                px-2 py-1 rounded
                "
            >
                <FaEye className="text-xs" />
                <span>View</span>
            </button>

            {/* Edit */}
            <button
                onClick={() => onEdit(params.row)}
                className="
                flex items-center gap-1
                bg-blue-600 hover:bg-blue-700
                text-white text-xs
                px-2 py-1 rounded
                "
            >
                <FaEdit className="text-xs" />
                <span>Edit</span>
            </button>

            {/* Delete */}
            <button
                onClick={() => onDelete(params.row)}
                className="
                flex items-center gap-1
                bg-red-600 hover:bg-red-700
                text-white text-xs
                px-2 py-1 rounded
                "
            >
                <FaTrash className="text-xs" />
                <span>Delete</span>
            </button>
            </div>
        ),
        }



  ];

  return (
    <div className="mt-6 bg-white rounded-lg shadow overflow-x-auto">
      <div className="w-full">
        <DataGrid
            rows={products}
            columns={columns}
            getRowId={(row) => row.productId}
            pagination
            paginationModel={{ page, pageSize }}
            onPaginationModelChange={onPaginationChange}
            pageSizeOptions={[5, 10, 20]}
            disableRowSelectionOnClick
            autoHeight                         
            rowHeight={48}
            headerHeight={48}
            sx={{
                    "& .MuiDataGrid-columnHeaders": {
                    backgroundColor: "#f8fafc",
                    fontWeight: 600,
                    },
                    "& .MuiDataGrid-cell": {
                    alignItems: "center",
                    },
                    "& .MuiDataGrid-columnHeaderTitle": {
                    fontWeight: "700",  
                    },
                    "& .MuiDataGrid-columnHeaders": {
                    backgroundColor: "#f8fafc",
                    },
                    "& .MuiDataGrid-cell": {
                    alignItems: "center",
                    },
            }}
            />


      </div>
    </div>
  );
};

export default ProductTable;
