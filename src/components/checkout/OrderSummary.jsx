import React from "react";
import { useSelector } from "react-redux";

const OrderSummary = ({ onNext }) => {
  const cart = useSelector((state) => state.carts.cart);

  const total = cart.reduce(
    (sum, item) => sum + (item.specialPrice ?? item.price) * item.quantity,
    0
  );

  return (
    <div className="mx-auto max-w-md px-4 pb-40 text-gray-600">
      <h2 className="mb-4 text-2xl font-bold text-slate-700">Order Summary</h2>

      <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm">
        <div className="space-y-1">
          {cart.map((item) => {
            const unitPrice = item.specialPrice ?? item.price;
            const totalPrice = unitPrice * item.quantity;

            return (
              <div
                key={item.productId}
                className="flex items-start justify-between gap-3 border-b border-gray-100 py-3 last:border-b-0"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="line-clamp-2 font-medium text-slate-800">
                      {item.productName}
                    </span>
                    <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-400">
                      x{item.quantity}
                    </span>
                  </div>

                  <p className="mt-1 text-sm text-slate-500">
                    ${unitPrice.toFixed(2)} each
                  </p>
                </div>

                <span className="shrink-0 text-sm font-semibold text-slate-800">
                  ${totalPrice.toFixed(2)}
                </span>
              </div>
            );
          })}
        </div>

        <div className="mt-5 rounded-2xl bg-green-50 px-4 py-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-600">សរុប</span>
            <span className="text-lg font-bold text-slate-900">
              ${total.toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      <div className="fixed bottom-[4.75rem] left-3 right-3 z-40 mx-auto max-w-md pb-safe">
        <button
          onClick={onNext}
          className="w-full rounded-full bg-[var(--color-primary)] py-4 font-bold text-white shadow-lg shadow-green-100"
        >
          Proceed to Payment
        </button>
      </div>
    </div>
  );
};

export default OrderSummary;
