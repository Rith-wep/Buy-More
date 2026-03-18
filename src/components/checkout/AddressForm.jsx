import React, { useState } from "react";

const inputClassName =
  "w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-slate-700 placeholder:text-gray-300 focus:border-[#2DB14B] focus:outline-none focus:ring-4 focus:ring-green-50";

const labelClassName = "mb-2 block text-sm font-semibold text-slate-700";

const createAddressId = () => {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }

  return `address-${Math.random().toString(36).slice(2, 10)}`;
};

const AddressForm = ({ onClose, onSave }) => {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    deliverName: "",
    location: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setErrors({
      ...errors,
      [e.target.name]: "",
    });
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "សូមបញ្ចូលឈ្មោះពេញ";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "សូមបញ្ចូលលេខទូរស័ព្ទ";
    }

    if (!formData.location.trim()) {
      newErrors.location = "សូមបញ្ចូលអាសយដ្ឋាន";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;

    onSave({
      ...formData,
      id: createAddressId(),
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 font-khmer">
      <div className="m-4 w-full max-w-md rounded-[24px] bg-white p-5 pb-6 text-gray-600 shadow-2xl">
        <h3 className="mb-5 text-center text-lg font-bold text-slate-800">
          Add New Address
        </h3>

        <form className="space-y-4 pb-6">
          <div>
            <label className={labelClassName}>ឈ្មោះពេញ</label>
            <input
              name="fullName"
              placeholder="បញ្ចូលឈ្មោះពេញ"
              onChange={handleChange}
              className={inputClassName}
            />
            {errors.fullName && (
              <p className="mt-1 text-xs text-red-500">{errors.fullName}</p>
            )}
          </div>

          <div>
            <label className={labelClassName}>លេខទូរស័ព្ទ</label>
            <input
              name="phone"
              placeholder="+855 12 345 678"
              onChange={handleChange}
              className={inputClassName}
            />
            {errors.phone && (
              <p className="mt-1 text-xs text-red-500">{errors.phone}</p>
            )}
          </div>

          <div>
            <label className={labelClassName}>ក្រុមហ៊ុនដឹកជញ្ជូន</label>
            <input
              name="deliverName"
              placeholder="J&T, Virak Buntham"
              onChange={handleChange}
              className={inputClassName}
            />
          </div>

          <div>
            <label className={labelClassName}>អាសយដ្ឋាន</label>
            <input
              name="location"
              placeholder="ផ្ទះលេខ, ផ្លូវ, សង្កាត់, ខណ្ឌ, រាជធានី/ខេត្ត"
              onChange={handleChange}
              className={inputClassName}
            />
            {errors.location && (
              <p className="mt-1 text-xs text-red-500">{errors.location}</p>
            )}
          </div>
        </form>

        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 rounded-full bg-gray-50 px-5 py-3 font-semibold text-slate-700"
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            className="flex-1 rounded-full bg-[var(--color-primary)] px-6 py-3 font-bold text-white shadow-md shadow-green-100"
          >
            Save Address
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddressForm;
