import React from "react";
import { useSelector } from "react-redux";

const OrderSummary = ({ onNext }) => {
  const cart = useSelector((state) => state.carts.cart);

  const total = cart.reduce(
    (sum, item) =>
      sum + (item.specialPrice ?? item.price) * item.quantity,
    0
  );

  return (
    <div className="px-4 max-w-3xl mx-auto pb-16 text-gray-600">
  <h2 className="text-2xl font-bold mb-4">Order Summery</h2>

  <div className="bg-white rounded-xl shadow-sm p-4">
    {/* HEADER */}
    <div className="grid grid-cols-4 text-sm font-semibold border-b pb-2 mb-3">
      <span>ឈ្មោះទំនិញ</span>
      <span className="text-center">ចំនួន</span>
      <span className="text-center">តម្លៃឯកតា</span>
      <span className="text-right">តម្លៃសរុប</span>
    </div>

    {/* ITEMS */}
    {cart.map((item) => {
      const unitPrice = item.specialPrice ?? item.price;
      const totalPrice = unitPrice * item.quantity;

      return (
        <div
          key={item.productId}
          className="grid grid-cols-4 text-sm py-2 border-b last:border-b-0"
        >
          <span className="truncate">{item.productName}</span>
          <span className="text-center">{item.quantity}</span>
          <span className="text-center">${unitPrice}</span>
          <span className="text-right font-semibold">
            ${totalPrice.toFixed(2)}
          </span>
        </div>
      );
    })}

    {/* TOTAL */}
    <div className="flex justify-center mt-4 font-semibold">
      សរុប&nbsp;${total.toFixed(2)}
    </div>
  </div>

  <button
    onClick={onNext}
    className="w-full mt-5 bg-[var(--color-primary)] text-white py-3 rounded-xl font-semibold"
  >
    

        Proceed to Payment
      </button>
    </div>
  );
};

export default OrderSummary;
