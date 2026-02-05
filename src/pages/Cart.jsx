import React from "react";
import { MdShoppingCart } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { FaTrash } from "react-icons/fa";
import toast from "react-hot-toast";
import Header from "../components/layout/Header";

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
        item.specialPrice &&
        item.specialPrice < item.price
          ? item.specialPrice
          : item.price;
    return acc + price * item.quantity;
  }, 0);

  return (
    <div className="min-h-screen bg-[var(--color-bg)] pt-4 pb-48">

      {/* EMPTY CART */}
      {cart.length === 0 ? (
        <div className="h-[70vh] flex flex-col items-center justify-center text-center px-6">
          <MdShoppingCart size={56} className="text-gray-300 mb-4" />
          <h2 className="text-lg font-semibold text-gray-700">
            Your cart is empty
          </h2>
          <p className="text-sm text-gray-500 mt-2">
            Add products to continue shopping
          </p>
        </div>
      ) : (
        <>
          <div className="px-4">
            <div className="flex items-center gap-2 mb-6 text-gray-600 ">
              <MdShoppingCart size={26} />
              <h1 className="text-xl font-bold">Your Cart</h1>
            </div>

            {/* Cart Items */}
            <div className="space-y-4">
              {cart.map((item) => {
                const price = item.specialPrice ?? item.price;
                const total = (price * item.quantity).toFixed(2);
                const isMax = item.quantity >= MAX_QTY;

                return (
                  <div
                    key={item.productId}
                    className="bg-white rounded-xl shadow-sm p-3 flex gap-3"
                  >
                    <div className="flex flex-col items-center w-20">
                      <img
                        src={item.image}
                        alt={item.productName}
                        className="w-20 h-20 rounded-lg object-cover shadow-sm"
                      />

                      <button
                        onClick={() => removeItem(item.productId)}
                        className="mt-2 text-xs text-red-500 hover:text-red-600 transition flex items-center gap-1 border border-red-700 px-2 py-1 rounded-md font-bold"
                      >
                        <FaTrash />
                        Remove
                      </button>
                    </div>

                    <div className="flex-1">
                      <h3 className="text-sm font-semibold text-gray-800 line-clamp-2">
                        {item.productName}
                      </h3>

                      <p className="text-xs text-gray-500 mt-1">
                        ${price} each
                      </p>

                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center bg-gray-100 rounded-lg">
                          <button
                            onClick={() => decreaseQty(item.productId)}
                            disabled={item.quantity <= 1}
                            className="px-3 py-1 text-lg disabled:opacity-40"
                          >
                            −
                          </button>

                          <span className="px-3 text-sm font-semibold">
                            {item.quantity}
                          </span>

                          <button
                            onClick={() => increaseQty(item)}
                            disabled={isMax}
                            className={`px-3 py-1 text-lg ${
                              isMax
                                ? "opacity-40 cursor-not-allowed"
                                : ""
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

          {/* CHECKOUT */}
          <div className="fixed bottom-16 left-3 right-3 z-50">
            <div className="bg-white rounded-2xl shadow-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-md font-bold text-gray-600">Total</span>
                <span className="text-lg font-semibold text-gray-600">
                  ${totalAmount.toFixed(2)}
                </span>
              </div>

              <button
                onClick={() => navigate("/payment")}
                className="w-full bg-[var(--color-primary)] text-white py-3 rounded-xl font-semibold"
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
