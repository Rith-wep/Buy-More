import React, { useState } from "react";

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

    // clear error when user types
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
      id: Date.now(),
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center font-khmer">
      <div className="bg-white rounded-xl w-full max-w-md p-5 m-4 text-gray-600 pb-6">
        <h3 className="text-lg text-center font-bold mb-4 ">Add New Address</h3>
        <form className="pb-8">
        {/* Full Name */}
        <label className="block text-sm font-medium mb-1">ឈ្មោះពេញ</label>
        <input
          name="fullName"
          placeholder="បញ្ចូលឈ្មោះពេញ"
          onChange={handleChange}
          className="w-full border rounded-lg px-3 py-2"
        />
        {errors.fullName && (
          <p className="text-red-500 text-xs mt-1 mb-2">{errors.fullName}</p>
        )}

        {/* Phone */}
        <label className="block text-sm font-medium mb-1">លេខទូរស័ព្ទ</label>
        <input
          name="phone"
          placeholder="+855 12 345 678"
          onChange={handleChange}
          className="w-full border rounded-lg px-3 py-2"
        />
        {errors.phone && (
          <p className="text-red-500 text-xs mt-1 mb-2">{errors.phone}</p>
        )}

        {/* Delivery Company */}
        <label className="block text-sm font-medium mb-1">
          ក្រុមហ៊ុនដឹកជញ្ជូន
        </label>
        <input
          name="deliverName"
          placeholder="J&T, Virak Buntham"
          onChange={handleChange}
          className="w-full border rounded-lg px-3 py-2 mb-3"
        />

        {/* Address */}
        <label className="block text-sm font-medium mb-1">អាសយដ្ឋាន</label>
        <input
          name="location"
          placeholder="ផ្ទះលេខ, ផ្លូវ, សង្កាត់, ខណ្ឌ, រាជធានី/ខេត្ត"
          onChange={handleChange}
          className="w-full border rounded-lg px-3 py-2"
        />
        {errors.location && (
          <p className="text-red-500 text-xs mt-1 mb-3">{errors.location}</p>
        )}
        </form>

        <div className="flex gap-3 ">
          <button
            onClick={onClose}
            className="flex-1 border py-2 rounded-lg"
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            className="flex-1 bg-[var(--color-primary)] text-white py-2 rounded-lg font-semibold"
          >
            Save Address
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddressForm;
