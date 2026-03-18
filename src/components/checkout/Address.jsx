import React, { useState } from "react";
import { Check, Home, MapPin, Phone, Trash2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import AddressForm from "./AddressForm";
import {
  addAddress,
  deleteAddress,
  selectAddress,
} from "../../store/reducers/checkoutReducer";

const Address = ({ onDeliver }) => {
  const [showForm, setShowForm] = useState(false);
  const dispatch = useDispatch();
  const { addressBook, selectedAddressId } = useSelector(
    (state) => state.checkout
  );

  const handleDeleteAddress = (id) => {
    dispatch(deleteAddress(id));
  };

  const handleSaveAddress = (newAddress) => {
    dispatch(addAddress(newAddress));
  };

  return (
    <div className="mx-auto max-w-md px-4 pt-4">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-bold text-slate-700">Delivery Address</h2>

        <button
          onClick={() => setShowForm(true)}
          className="rounded-lg bg-green-50 px-3 py-1 text-sm font-bold text-[#2DB14B]"
        >
          + Add New
        </button>
      </div>

      {addressBook.length === 0 ? (
        <div className="rounded-[24px] border-2 border-dashed border-[#D7E5D9] bg-white p-8 text-center shadow-sm">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#F3F7F3]">
            <MapPin size={28} className="text-gray-300" />
          </div>

          <p className="mb-4 text-sm font-bold text-gray-600">
            Add your delivery address to continue checkout
          </p>

          <button
            onClick={() => setShowForm(true)}
            className="rounded-full bg-[var(--color-primary)] px-6 py-2.5 font-bold text-white shadow-md shadow-green-100"
          >
            Add Address
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {addressBook.map((address) => {
            const isSelected = selectedAddressId === address.id;

            return (
              <div
                key={address.id}
                className={`rounded-3xl border bg-white p-5 shadow-sm ${
                  isSelected ? "border-[#2DB14B]/40" : "border-gray-100"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-lg font-bold text-slate-900">
                        {address.fullName}
                      </p>
                      {isSelected && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-2 py-0.5 text-[11px] font-bold text-[#2DB14B]">
                          <Check size={12} />
                          Selected
                        </span>
                      )}
                    </div>

                    <div className="mt-3 space-y-2">
                      <div className="flex items-center gap-2 text-sm text-slate-500">
                        <MapPin size={15} className="shrink-0 text-slate-400" />
                        <span className="line-clamp-2">{address.location}</span>
                      </div>

                      {address.deliverName ? (
                        <div className="flex items-center gap-2 text-sm text-slate-500">
                          <Home size={15} className="shrink-0 text-slate-400" />
                          <span>{address.deliverName}</span>
                        </div>
                      ) : null}

                      <div className="flex items-center gap-2 text-sm text-slate-500">
                        <Phone size={15} className="shrink-0 text-slate-400" />
                        <span>{address.phone}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleDeleteAddress(address.id)}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-50 text-slate-400 transition hover:text-red-500"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>

                <button
                  onClick={() => {
                    dispatch(selectAddress(address.id));
                    onDeliver();
                  }}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#2DB14B] py-3.5 font-bold text-white"
                >
                  <Home size={17} />
                  Deliver Here
                </button>
              </div>
            );
          })}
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
