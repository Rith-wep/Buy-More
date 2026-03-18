import React, { useState } from "react";
import { Heart, Plus } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import ProductViewModel from "./ProductViewModel";
import TruncateText from "./TruncateText";
import { toggleWishlist } from "../../store/reducers/wishlistSlice";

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
  const [counterPop, setCounterPop] = useState(false);

  const dispatch = useDispatch();
  const cart = useSelector((state) => state.carts.cart);
  const wishlistItems = useSelector((state) => state.wishlist.items);
  const cartItem = cart.find((item) => item.productId === productId);
  const isFavorite = wishlistItems.includes(productId);
  const isAvailable = quantity > 0;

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

    setCounterPop(true);
    setTimeout(() => setCounterPop(false), 100);
  };

  const increaseQty = () => {
    if (!cartItem) return;

    if (cartItem.quantity >= 10) {
      toast.error("You can add a maximum of 10 items.");
      return;
    }

    dispatch({ type: "INCREASE_QTY", payload: productId });
    setCounterPop(true);
    setTimeout(() => setCounterPop(false), 100);
  };

  const decreaseQty = () => {
    dispatch({ type: "DECREASE_QTY", payload: productId });
    setCounterPop(true);
    setTimeout(() => setCounterPop(false), 100);
  };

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

  const handleWishlistToggle = (e) => {
    e.stopPropagation();
    dispatch(toggleWishlist(productId));
  };

  return (
    <div className="overflow-hidden rounded-[24px] border border-gray-100 bg-white shadow-sm transition-all active:scale-[0.98]">
      <div
        onClick={handleOpenProduct}
        className="cursor-pointer p-2"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#F8FBF8]">
          <button
            type="button"
            onClick={handleWishlistToggle}
            className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/70 backdrop-blur"
          >
            <Heart
              size={16}
              className={
                isFavorite
                  ? "fill-red-500 text-red-500"
                  : "text-gray-400"
              }
            />
          </button>

          <img
            src={image}
            alt={productName}
            className={`h-full w-full object-cover transition-transform duration-300 ${
              isAvailable ? "hover:scale-105" : "opacity-60"
            }`}
          />

          {!isAvailable && (
            <span className="absolute left-3 top-3 rounded-full bg-red-500 px-2.5 py-1 text-[11px] font-semibold text-white">
              Out of stock
            </span>
          )}
        </div>
      </div>

      <div className="flex min-h-[100px] flex-col px-3 pb-3 font-khmer">
        <h2
          onClick={handleOpenProduct}
          className="mb-0.5 line-clamp-2 min-h-[2rem] cursor-pointer text-sm font-bold leading-tight tracking-[0.01em] text-[var(--color-text-primary)]"
        >
          {productName}
        </h2>

        <p className="min-h-[1rem] line-clamp-1 text-xs leading-tight text-gray-500">
          {TruncateText(description, 20)}
        </p>

        <div className="mt-auto flex items-end justify-between gap-1 pt-1">
          <div className="flex flex-col gap-0.5">
            {discount ? (
              <>
                <span className="mr-1 text-xs text-gray-400 line-through decoration-gray-300">
                  ${price}
                </span>
                <span className="text-base font-black text-[#2DB14B]">
                  ${specialPrice}
                </span>
              </>
            ) : (
              <span className="text-base font-black text-[#2DB14B]">
                ${price}
              </span>
            )}
          </div>

          {!cartItem || !isAvailable ? (
            <button
              disabled={!isAvailable}
              onClick={addToCartHandler}
              className={`flex h-9 min-w-[94px] items-center justify-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold transition-all ${
                isAvailable
                  ? "bg-[var(--color-primary)] text-white shadow-sm hover:opacity-90"
                  : "cursor-not-allowed bg-gray-300 text-gray-500"
              }`}
            >
              {isAvailable && <Plus size={14} />}
              Add
            </button>
          ) : (
            <div
              className={`flex h-9 min-w-[94px] items-center justify-between rounded-full bg-[#1a6b2d] px-1.5 py-1 text-white shadow-sm transition-all duration-100 ${
                counterPop ? "scale-105" : "scale-100"
              }`}
            >
              <button
                onClick={decreaseQty}
                disabled={cartItem.quantity <= 0}
                className={`flex h-7 w-7 items-center justify-center rounded-full text-lg leading-none ${
                  cartItem.quantity <= 1 ? "opacity-40" : ""
                }`}
              >
                -
              </button>

              <span className="text-xs font-semibold">{cartItem.quantity}</span>

              <button
                onClick={increaseQty}
                className="flex h-7 w-7 items-center justify-center rounded-full text-lg leading-none"
              >
                +
              </button>
            </div>
          )}
        </div>
      </div>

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
