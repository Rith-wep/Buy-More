import React from "react";
import { ArrowRight, ShoppingCart, Store, Trash2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const MAX_QTY = 10;

const Cart = () => {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.carts.cart);
  const navigate = useNavigate();

  const removeItem = (id) => {
    dispatch({ type: "REMOVE_FROM_CART", payload: id });
  };

  const increaseQty = (item) => {
    if (item.quantity >= MAX_QTY) {
      toast.error("Maximum 10 items allowed");
      return;
    }

    dispatch({ type: "INCREASE_QTY", payload: item.productId });
  };

  const decreaseQty = (id) => {
    dispatch({ type: "DECREASE_QTY", payload: id });
  };

  const totalAmount = cart.reduce((acc, item) => {
    const price =
      item.specialPrice && item.specialPrice < item.price
        ? item.specialPrice
        : item.price;

    return acc + price * item.quantity;
  }, 0);

  return (
    <div className="min-h-screen bg-[var(--color-bg)] pt-4 pb-56">
      {cart.length === 0 ? (
        <div className="relative flex min-h-[60vh] flex-col items-center justify-center overflow-hidden px-6 text-center">
          <div className="absolute left-8 top-20 h-24 w-24 rounded-full bg-slate-200/30 blur-2xl" />
          <div className="absolute bottom-20 right-8 h-28 w-28 rounded-full bg-green-100/40 blur-2xl" />

          <div className="relative mb-6">
            <div className="absolute inset-0 rounded-full bg-green-100/60 blur-2xl" />
            <div className="relative flex h-40 w-40 animate-[float_4s_ease-in-out_infinite] items-center justify-center rounded-full bg-white shadow-xl shadow-green-100/70">
              <div className="absolute -right-2 top-6 h-8 w-8 rounded-full bg-[#2DB14B]/10" />
              <div className="absolute bottom-8 left-3 h-5 w-5 rounded-full bg-slate-100" />
              <div className="flex h-28 w-28 items-center justify-center rounded-[2rem] bg-gradient-to-br from-[#2DB14B] to-[#23903b] shadow-lg shadow-green-200/80">
                <ShoppingCart size={56} className="text-white" strokeWidth={2.2} />
              </div>
            </div>
          </div>

          <h2 className="font-khmer text-xl font-black text-slate-800">
            កន្ត្រកទំនិញរបស់អ្នកនៅទទេ
          </h2>

          <p className="mx-auto mt-3 max-w-[250px] font-khmer text-sm text-gray-400">
            មើលទៅដូចជាអ្នកមិនទាន់បានបន្ថែមទំនិញអ្វីនៅឡើយទេ។
          </p>

          <button
            onClick={() => navigate("/")}
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#2DB14B] px-10 py-4 font-khmer font-bold text-white shadow-xl shadow-green-100 transition-transform active:scale-[0.98]"
          >
            <Store size={18} />
            ទៅកាន់ការទិញទំនិញ
            <ArrowRight size={18} />
          </button>
        </div>
      ) : (
        <>
          <div className="px-4">
            <div className="mb-6 flex items-center gap-2 text-gray-600">
              <ShoppingCart size={24} />
              <h1 className="text-xl font-bold">Your Cart</h1>
            </div>

            <div className="space-y-4">
              {cart.map((item) => {
                const price = item.specialPrice ?? item.price;
                const total = (price * item.quantity).toFixed(2);
                const isMax = item.quantity >= MAX_QTY;

                return (
                  <div
                    key={item.productId}
                    className="flex gap-3 rounded-xl bg-white p-3 shadow-sm"
                  >
                    <div className="flex w-20 flex-col items-center">
                      <img
                        src={item.image}
                        alt={item.productName}
                        className="h-20 w-20 rounded-lg object-cover shadow-sm"
                      />

                      <button
                        onClick={() => removeItem(item.productId)}
                        className="mt-2 flex items-center gap-1 rounded-md border border-red-700 px-2 py-1 text-xs font-bold text-red-500 transition hover:text-red-600"
                      >
                        <Trash2 size={14} />
                        Remove
                      </button>
                    </div>

                    <div className="flex-1">
                      <h3 className="line-clamp-2 text-sm font-semibold text-gray-800">
                        {item.productName}
                      </h3>

                      <p className="mt-1 text-xs text-gray-500">${price} each</p>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center rounded-lg bg-gray-100">
                          <button
                            onClick={() => decreaseQty(item.productId)}
                            disabled={item.quantity <= 1}
                            className="px-3 py-1 text-lg disabled:opacity-40"
                          >
                            -
                          </button>

                          <span className="px-3 text-sm font-semibold">
                            {item.quantity}
                          </span>

                          <button
                            onClick={() => increaseQty(item)}
                            disabled={isMax}
                            className={`px-3 py-1 text-lg ${
                              isMax ? "cursor-not-allowed opacity-40" : ""
                            }`}
                          >
                            +
                          </button>
                        </div>

                        <span className="text-sm font-bold text-gray-600">
                          ${total}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="fixed bottom-[4.75rem] left-3 right-3 z-40 mx-auto max-w-md pb-safe">
            <div className="rounded-2xl bg-white p-4 shadow-xl">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-md font-bold text-gray-600">Total</span>
                <span className="text-lg font-semibold text-gray-600">
                  ${totalAmount.toFixed(2)}
                </span>
              </div>

              <button
                onClick={() => navigate("/payment")}
                className="w-full rounded-2xl bg-[#2DB14B] py-4 font-semibold text-white"
              >
                Checkout
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
