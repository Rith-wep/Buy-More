import { MdShoppingCart } from "react-icons/md";
import { useSelector } from "react-redux";

const CartIcon = () => {
  const cart = useSelector((state) => state.carts.cart);

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <div className="relative">
      <MdShoppingCart size={26} />

      {cartCount > 0 && (
        <span
          className="
            absolute
            -top-2
            -right-2
            bg-red-500
            text-white
            text-xs
            font-bold
            w-5
            h-5
            flex
            items-center
            justify-center
            rounded-full
          "
        >
          {cartCount}
        </span>
      )}
    </div>
  );
};

export default CartIcon;
