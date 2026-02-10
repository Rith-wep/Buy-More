import React, { useState } from "react";
import { FaBoxOpen } from "react-icons/fa";
import { MdAddShoppingCart } from "react-icons/md";
import ProductTable from "./ProductTable";

// 🔹 rename imported data
import productData from "../../../assets/data/products";

const AdminProduct = () => {
  // 🔹 state uses imported data
  const [products, setProducts] = useState(productData);

  // 🔹 pagination
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(5);

  const emptyProduct = products.length === 0;

  // ===== handlers =====
  const handlePaginationChange = (model) => {
    setPage(model.page);
    setPageSize(model.pageSize);
  };

  const handleEdit = (product) => {
    console.log("Edit product:", product);
  };

  const handleDelete = (product) => {
    console.log("Delete product:", product);
  };

  const handleView = (product) => {
    console.log("View product:", product);
  };

  const handleImage = (product) => {
    console.log("View image:", product.image);
  };

  return (
    <div className="pb-10">
      {/* ===== HEADER ===== */}
      <div className="pt-6 pb-6 flex justify-end">
        <button className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 flex items-center gap-2 rounded-md shadow-md transition">
          <MdAddShoppingCart className="text-xl" />
          Add Product
        </button>
      </div>

      {!emptyProduct && (
        <h1 className="text-slate-800 text-3xl text-center font-bold mb-6">
          All Products
        </h1>
      )}

      {/* ===== CONTENT ===== */}
      {emptyProduct ? (
        <div className="flex flex-col items-center justify-center text-gray-600 py-20">
          <FaBoxOpen size={50} className="mb-3" />
          <h2 className="text-2xl font-semibold">
            No products exist
          </h2>
        </div>
      ) : (
        <ProductTable
          products={products}
          page={page}
          pageSize={pageSize}
          onPaginationChange={handlePaginationChange}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onView={handleView}
          onImage={handleImage}
        />
      )}
    </div>
  );
};

export default AdminProduct;
