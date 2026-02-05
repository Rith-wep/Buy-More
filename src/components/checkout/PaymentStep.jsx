import React, { useState } from "react";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";
import aba from "../../assets/data/aba.jpg";

const PaymentStep = ({ onPaymentSuccess }) => {
  const cart = useSelector((state) => state.carts.cart);
  const [receipt, setReceipt] = useState(null);
  const [fileName, setFileName] = useState("មិនទាន់ជ្រើសរើសឯកសារ");

  const total = cart.reduce(
    (sum, item) =>
      sum + (item.specialPrice ?? item.price) * item.quantity,
    0
  );

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setReceipt(file);
    setFileName(file.name);
    toast.success("បានអាប់ឡូតបង្កាន់ដៃដោយជោគជ័យ");
  };

  const handleSubmitPayment = () => {
    if (!receipt) {
      toast.error("សូមអាប់ឡូតបង្កាន់ដៃនៃការទូទាត់");
      return;
    }

    // ✅ tell parent that payment is done
    onPaymentSuccess();
  };

  return (
    <div className="px-4 max-w-3xl mx-auto pb-12">
      <h2 className="text-xl font-bold mb-4">Payment</h2>

      <div className="bg-white rounded-xl shadow-sm p-4 mb-5">
        <div className="flex justify-between">
          <span className="text-sm text-gray-600">Total Amount</span>
          <span className="text-lg font-bold">${total.toFixed(2)}</span>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-5 text-center mb-5">
        <p className="text-sm font-semibold mb-3">Scan ABA QR to Pay</p>
        <img src={aba} alt="ABA QR" className="w-52 mx-auto" />
        <p className="text-xs text-gray-500 mt-3 font-khmer">
          បន្ទាប់ពីបញ្ចប់ការទូទាត់ សូមអាប់ឡូតបង្កាន់ដៃទូទាត់ខាងក្រោម
        </p>
      </div>

      <a
        href="https://pay.ababank.com/oRF8/opsmn3ht"
        target="_blank"
        rel="noopener noreferrer"
        className="block w-full mb-5 bg-[var(--color-primary)] text-white text-center py-3 rounded-xl font-semibold"
      >
        Pay via ABA App
      </a>

      <div className="bg-white rounded-xl shadow-sm p-5">
        <p className="text-sm font-semibold mb-3">អាប់ឡូតបង្កាន់ដៃទូទាត់</p>

        <div className="flex items-center gap-3">
          <input
            type="file"
            id="receipt"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />

          <label
            htmlFor="receipt"
            className="px-4 py-2 bg-[var(--color-primary)] text-white rounded cursor-pointer text-sm"
          >
            ជ្រើសរើសបង្កាន់ដៃ
          </label>
        </div>

        {receipt && (
          <img
            src={URL.createObjectURL(receipt)}
            alt="Receipt Preview"
            className="mt-4 w-full max-h-64 object-contain rounded-lg border"
          />
        )}

        <button
          onClick={handleSubmitPayment}
          className="w-full mt-5 bg-green-600 text-white py-3 rounded-xl font-semibold"
        >
          Submit Payment
        </button>
      </div>
    </div>
  );
};

export default PaymentStep;
