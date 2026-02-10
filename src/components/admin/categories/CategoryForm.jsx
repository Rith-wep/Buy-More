import React, { useState } from "react";
import { Button, TextField } from "@mui/material";

const CategoryForm = ({
  initialData = null, // null = Add, object = Edit
  onSubmit,
  onClose,
}) => {
  const [form, setForm] = useState({
    categoryId: initialData?.id || "",
    categoryName: initialData?.label || "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    if (!form.categoryId || !form.categoryName) return;

    setLoading(true);

    // simulate API
    setTimeout(() => {
      onSubmit({
        id: form.categoryId,
        label: form.categoryName,
      });

      setLoading(false);
      onClose();
    }, 500);
  };

  return (
    <form className="space-y-4">
      {/* Category ID */}
      <TextField
        label="Category ID"
        name="categoryId"
        value={form.categoryId}
        onChange={handleChange}
        fullWidth
        required
        disabled={!!initialData} // 🔒 lock ID on edit
      />

      {/* Category Name */}
      <TextField
        label="Category Name"
        name="categoryName"
        value={form.categoryName}
        onChange={handleChange}
        fullWidth
        required
      />

      {/* Actions */}
      <div className="flex justify-end gap-3 pt-4">
        <Button variant="outlined" onClick={onClose} disabled={loading}>
          Cancel
        </Button>

        <Button variant="contained" onClick={handleSubmit} disabled={loading}>
          {loading
            ? "Saving..."
            : initialData
            ? "Update Category"
            : "Add Category"}
        </Button>
      </div>
    </form>
  );
};

export default CategoryForm;
