import React, { useState } from "react";
import {
  Button,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";

const ProductForm = ({
  initialData = null, // null = Add, object = Edit
  onSubmit,
  onClose,
}) => {
  const [form, setForm] = useState({
    productName: initialData?.productName || "",
    price: initialData?.price || "",
    specialPrice: initialData?.specialPrice || "",
    quantity: initialData?.quantity || "",
    status: initialData?.status || "Active",
    description: initialData?.description || "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    setLoading(true);

    // simulate API call
    setTimeout(() => {
      onSubmit({
        ...form,
        productId: initialData?.productId, // keep id for update
      });

      setLoading(false);
      onClose();
    }, 800);
  };

  return (
    <form className="space-y-5">
      {/* Product Name */}
      <TextField
        label="Product Name"
        name="productName"
        value={form.productName}
        onChange={handleChange}
        fullWidth
        required
      />

      {/* Price */}
      <TextField
        label="Price"
        name="price"
        type="number"
        value={form.price}
        onChange={handleChange}
        fullWidth
        required
      />

      {/* Special Price */}
      <TextField
        label="Special Price"
        name="specialPrice"
        type="number"
        value={form.specialPrice}
        onChange={handleChange}
        fullWidth
      />

      {/* Quantity */}
      <TextField
        label="Quantity"
        name="quantity"
        type="number"
        value={form.quantity}
        onChange={handleChange}
        fullWidth
        required
      />

      {/* Status */}
      <FormControl fullWidth>
        <InputLabel>Status</InputLabel>
        <Select
          name="status"
          value={form.status}
          label="Status"
          onChange={handleChange}
        >
          <MenuItem value="Active">Active</MenuItem>
          <MenuItem value="Inactive">Inactive</MenuItem>
          <MenuItem value="Out of Stock">Out of Stock</MenuItem>
        </Select>
      </FormControl>

      {/* Description */}
      <TextField
        label="Description"
        name="description"
        value={form.description}
        onChange={handleChange}
        fullWidth
        multiline
        rows={4}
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
            ? "Update Product"
            : "Add Product"}
        </Button>
      </div>
    </form>
  );
};

export default ProductForm;
