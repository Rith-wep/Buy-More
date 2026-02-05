import React, { useState } from "react";
import { FaShoppingCart } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import ProductViewModel from "./ProductViewModel";
import TruncateText from "./TruncateText";

const ProductCart = ({
  productId,
  productName,
  image,
  description,
  price,
  discount,
  specialPrice,
  quantity,
}) => {
  const [openProductViewModal, setOpenProductViewModal] = useState(false);
  const [selectedViewProduct, setSelectedViewProduct] = useState(null);

  const dispatch = useDispatch();

  const isAvailable = quantity > 0;

  /* ---------------- CART (Redux) ---------------- */
  const cart = useSelector((state) => state.carts.cart);
  const cartItem = cart.find((item) => item.productId === productId);

  const addToCartHandler = () => {
    if (cartItem) {
      if (cartItem.quantity >= 10) {
        toast.error("You can add a maximum of 10 items.", {
          position: "top-center",
        });
        return;
      }
      dispatch({ type: "INCREASE_QTY", payload: productId });
      toast.success("Quantity increased");
    } else {
      dispatch({
        type: "ADD_TO_CART",
        payload: {
          productId,
          productName,
          price,
          specialPrice,
          image,
        },
      });
      toast.success("Added to cart");
    }
  };

  const increaseQty = () => {
    if (!cartItem) return;

    if (cartItem.quantity >= 10) {
      toast.error("You can add a maximum of 10 items.");
      return;
    }

    dispatch({ type: "INCREASE_QTY", payload: productId });
  };

  const decreaseQty = () => {
    dispatch({ type: "DECREASE_QTY", payload: productId });
  };

  /* ---------------- MODAL ---------------- */
  const productData = {
    productId,
    productName,
    image,
    description,
    price,
    discount,
    specialPrice,
    quantity,
  };

  const handleOpenProduct = () => {
    setSelectedViewProduct(productData);
    setOpenProductViewModal(true);
  };

  return (
    <div className="border rounded-xl shadow-sm bg-white overflow-hidden">
      {/* IMAGE */}
      <div
        onClick={handleOpenProduct}
        className="relative w-full aspect-[4/3] overflow-hidden cursor-pointer"
      >
        <img
          src={image}
          alt={productName}
          className={`w-full h-full object-cover transition-transform duration-300 ${
            isAvailable ? "hover:scale-105" : "opacity-60"
          }`}
        />

        {!isAvailable && (
          <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
            Out of stock
          </span>
        )}
      </div>

      {/* CONTENT */}
      <div className="p-3 font-khmer">
        <h2
          onClick={handleOpenProduct}
          className="text-md font-bold text-gray-600 mb-1 cursor-pointer line-clamp-2"
        >
          {productName}
        </h2>

        <p className="text-sm text-gray-600 mb-2">
          {TruncateText(description, 20)}
        </p>

        <div className="flex items-center justify-between gap-2">
          {/* PRICE */}
          <div className="flex flex-col">
            {discount ? (
              <>
                <span className="text-xs text-gray-400 line-through mr-1">
                  ${price}
                </span>
                <span className="text-sm text-green-600 font-semibold">
                  ${specialPrice}
                </span>
              </>
            ) : (
              <span className="text-sm font-semibold">${price}</span>
            )}
          </div>

          {/* CART ACTIONS */}
          {!cartItem || !isAvailable ? (
            <button
              disabled={!isAvailable}
              onClick={addToCartHandler}
              className={`flex items-center justify-center gap-1 h-8 min-w-[90px]
                rounded-md text-xs transition ${
                  isAvailable
                    ? "bg-[var(--color-primary)] text-white hover:opacity-90"
                    : "bg-gray-300 text-gray-500 cursor-not-allowed"
                }`}
            >
              {isAvailable && <FaShoppingCart className="text-xs" />}
              Add
            </button>
          ) : (
            <div className="flex items-center justify-between h-8 min-w-[90px] bg-[var(--color-primary)] text-white rounded-md px-1">
              <button
                onClick={decreaseQty}
                disabled={cartItem.quantity <= 0}
                className={`w-6 text-lg flex items-center justify-center ${
                  cartItem.quantity <= 1 ? "opacity-40" : ""
                }`}
              >
                −
              </button>

              <span className="text-xs font-semibold">
                {cartItem.quantity}
              </span>

              <button
                onClick={increaseQty}
                className="w-6 text-lg flex items-center justify-center"
              >
                +
              </button>
            </div>
          )}
        </div>
      </div>

      {/* MODAL */}
      <ProductViewModel
        open={openProductViewModal}
        setOpen={setOpenProductViewModal}
        product={selectedViewProduct}
        isAvailable={isAvailable}
      />
    </div>
  );
};

export default ProductCart;
