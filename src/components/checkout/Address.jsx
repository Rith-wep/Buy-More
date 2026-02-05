import React, { useState } from "react";
import AddressForm from "./AddressForm";
import { FaMapMarkerAlt, FaTrash } from "react-icons/fa";

const Address = ({ onDeliver }) => {
  const [showForm, setShowForm] = useState(false);
  const [addresses, setAddresses] = useState([]);
  const handleDeleteAddress = (id) => {
  setAddresses((prev) => prev.filter((addr) => addr.id !== id));
};

  const handleSaveAddress = (newAddress) => {
    setAddresses((prev) => [...prev, newAddress]);
  };

  return (
    <div className="pt-4 px-4 max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg text-gray-600 font-bold">Delivery Address</h2>

        <button
          onClick={() => setShowForm(true)}
          className="text-sm text-[var(--color-primary)] font-semibold"
        >
          + Add New
        </button>
      </div>

      {addresses.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm p-6 text-center">
          <p className="text-sm text-gray-600 mb-4">
            មិនមានអាសយដ្ឋានទេ សូមបន្ថែមអាសយដ្ឋាន
          </p>

          <button
            onClick={() => setShowForm(true)}
            className="bg-[var(--color-primary)] text-white px-6 py-2 rounded-lg font-semibold"
          >
            Add Address
          </button>
        </div>
      ) : (
        <div className="space-y-4">
            {addresses.map((address) => (
                <div
                key={address.id}
                className="bg-white rounded-xl shadow-sm p-5"
                >
                <div className="flex justify-between items-start">
                    <div>
                    <p className="font-semibold">{address.fullName}</p>
                    <p className="text-sm text-gray-600">
                        {address.location}
                    </p>
                    <p className="text-sm text-gray-600">
                        {address.deliverName}
                    </p>
                    <p className="text-sm text-gray-600">
                        {address.phone}
                    </p>
                    </div>

                    {/* DELETE BUTTON */}
                    <button
                    onClick={() => handleDeleteAddress(address.id)}
                    className="text-red-500 hover:text-red-600 text-sm font-semibold border border-red-500 px-4 py-2 flex items-center justify-center gap-2 rounded-md"
                    >
                    <FaTrash size={16}/>
                    Delete
                    </button>
                </div>

                <button
                    onClick={() => {
                        // save selected address later (redux / backend)
                        onDeliver();
                    }}
                    className="w-full mt-4 bg-[var(--color-primary)] text-white py-2 rounded-lg font-semibold flex justify-center items-center gap-2"
                    >
                      <FaMapMarkerAlt/>
                    Deliver Here
                    </button>
                </div>
            ))}
            </div>

      )}

      {showForm && (
        <AddressForm
          onClose={() => setShowForm(false)}
          onSave={handleSaveAddress}
        />
      )}
    </div>
  );
};

export default Address;
