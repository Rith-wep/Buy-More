import {
  Button,
  FormControl,
  FormHelperText,
  MenuItem,
  Select,
} from "@mui/material";
import React, { useState } from "react";

const ORDER_STATUS = [
  "Pending",
  "Processing",
  "Cancelled",
  "Delivered",
];

const UpdateForm = ({ order, onClose }) => {
  const [orderStatus, setOrderStatus] = useState(order?.status || "");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleUpdate = () => {
    if (!orderStatus) {
      setError("Please select order status");
      return;
    }

    setLoading(true);

    // 🔹 simulate API call
    setTimeout(() => {
      console.log("Updated Order:", {
        id: order.id,
        status: orderStatus,
      });

      setLoading(false);
      onClose(); // close modal
    }, 1000);
  };

  return (
    <form className="space-y-6">
      {/* Status Select */}
      <FormControl fullWidth error={!!error}>
        <Select
          value={orderStatus}
          displayEmpty
          onChange={(e) => {
            setOrderStatus(e.target.value);
            setError("");
          }}
        >
          <MenuItem value="" disabled>
            Select order status
          </MenuItem>

          {ORDER_STATUS.map((status) => (
            <MenuItem key={status} value={status}>
              {status}
            </MenuItem>
          ))}
        </Select>

        {error && <FormHelperText>{error}</FormHelperText>}
      </FormControl>

      {/* Actions */}
      <div className="flex justify-end gap-3">
        <Button
          variant="outlined"
          color="inherit"
          onClick={onClose}
          disabled={loading}
        >
          Cancel
        </Button>

        <Button
          variant="contained"
          onClick={handleUpdate}
          disabled={loading}
        >
          {loading ? "Updating..." : "Update"}
        </Button>
      </div>
    </form>
  );
};

export default UpdateForm;
