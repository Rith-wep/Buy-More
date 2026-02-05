import { Button, Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { FaShoppingCart } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";

function ProductViewModel({ open, setOpen, product, isAvailable }) {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.carts.cart);

  if (!product) return null;

  const {
    productId,
    productName,
    image,
    description,
    price,
    discount,
    specialPrice,
  } = product;

  const cartItem = cart.find(
    (item) => item.productId === productId
  );

  const closeModal = () => setOpen(false);

  const addToCart = () => {
    if (cartItem) {
      if (cartItem.quantity >= 10) {
        toast.error("Maximum 10 items allowed");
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

    closeModal();
  };

  const increaseQty = () => {
    if (cartItem.quantity >= 10) {
      toast.error("Maximum 10 items allowed");
      return;
    }
    dispatch({ type: "INCREASE_QTY", payload: productId });
  };

  const decreaseQty = () => {
    dispatch({ type: "DECREASE_QTY", payload: productId });
  };

  return (
    <Dialog open={open} as="div" className="relative z-50" onClose={closeModal}>
      {/* Overlay */}
      <div className="fixed inset-0 bg-black/40" aria-hidden="true" />

      <div className="fixed inset-0 flex items-center justify-center p-4">
        <DialogPanel className="w-full max-w-md rounded-xl bg-white p-5 shadow-xl">
          
          {/* Image */}
          <img
            src={image}
            alt={productName}
            className="w-full h-56 object-cover rounded-lg bg-gray-100"
          />

          {/* Title */}
          <DialogTitle className="mt-3 text-lg font-semibold text-[var(--color-text-primary)]">
            {productName}
          </DialogTitle>

          {/* Description */}
          <p className="text-sm text-gray-600 mt-1">
            {description}
          </p>

          {/* Price */}
          <div className="mt-3 flex gap-2 items-center">
            {discount ? (
              <>
                <span className="line-through text-gray-400">
                  ${price}
                </span>
                <span className="text-green-600 font-semibold">
                  ${specialPrice}
                </span>
              </>
            ) : (
              <span className="font-semibold text-lg">
                ${price}
              </span>
            )}
          </div>

          {!isAvailable && (
            <p className="text-red-500 text-sm mt-2">
              Out of stock
            </p>
          )}

          {/* Actions */}
          <div className="mt-6 flex justify-between items-center">
            <Button
              onClick={closeModal}
              className="px-4 py-2 rounded-md border border-gray-300 text-sm text-gray-700"
            >
              Close
            </Button>

            {!cartItem ? (
              <Button
                disabled={!isAvailable}
                onClick={addToCart}
                className={`px-4 py-2 rounded-md text-sm flex items-center gap-2
                  ${
                    isAvailable
                      ? "bg-[var(--color-primary)] text-white"
                      : "bg-gray-300 text-gray-500 cursor-not-allowed"
                  }`}
              >
                <FaShoppingCart />
                Add
              </Button>
            ) : (
              <div className="flex items-center gap-3 bg-[var(--color-primary)] text-white rounded-lg px-3 py-1">
                <button onClick={decreaseQty} className="text-lg">−</button>
                <span className="font-semibold">
                  {cartItem.quantity}
                </span>
                <button
                  onClick={increaseQty}
                  disabled={cartItem.quantity >= 10}
                  className={`text-lg ${
                    cartItem.quantity >= 10
                      ? "opacity-40 cursor-not-allowed"
                      : ""
                  }`}
                >
                  +
                </button>
              </div>
            )}
          </div>

        </DialogPanel>
      </div>
    </Dialog>
  );
}

export default ProductViewModel;
