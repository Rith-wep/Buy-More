import React, { useEffect, useState } from "react";
import { MdAddShoppingCart } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";

import CategoryTable from "./CategoryTable";
import CategoryForm from "./CategoryForm";
import Model from "../shared/Model";

import { fetchCategories } from "../../../store/actions/categoryActions";

const AdminCategory = () => {
  const dispatch = useDispatch();
  const { categories } = useSelector((state) => state.category);

  // pagination
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(5);

  // modal state
  const [openModal, setOpenModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  // ===== handlers (kept, but safe) =====
  const handlePaginationChange = (model) => {
    setPage(model.page);
    setPageSize(model.pageSize);
  };

  const handleAdd = () => {
    setSelectedCategory(null);
    setOpenModal(true);
  };

  const handleEdit = (category) => {
    setSelectedCategory(category);
    setOpenModal(true);
  };

  const handleSave = (data) => {
    console.log("Save category (later):", data);
    setOpenModal(false);
  };

  const handleDelete = (category) => {
    console.log("Delete category (later):", category);
  };

  const handleView = (category) => {
    console.log("View category:", category);
  };

  return (
    <div className="pb-10">
      {/* ===== HEADER ===== */}
      <div className="pt-6 pb-6 flex justify-end">
        <button
          onClick={handleAdd}
          className="bg-green-600 hover:bg-green-700 rounded-md flex items-center gap-2 text-white px-4 py-2 transition"
        >
          <MdAddShoppingCart className="text-xl" />
          Add Category
        </button>
      </div>

      {/* ===== TABLE ===== */}
      <CategoryTable
        categories={categories.filter((c) => c.value !== "ALL")}
        page={page}
        pageSize={pageSize}
        onPaginationChange={handlePaginationChange}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onView={handleView}
      />

      {/* ===== MODAL ===== */}
      <Model
        open={openModal}
        setOpen={setOpenModal}
        title={selectedCategory ? "Edit Category" : "Add Category"}
      >
        <CategoryForm
          initialData={selectedCategory}
          onSubmit={handleSave}
          onClose={() => setOpenModal(false)}
        />
      </Model>
    </div>
  );
};

export default AdminCategory;
