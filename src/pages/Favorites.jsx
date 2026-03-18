import React from "react";
import { Heart } from "lucide-react";
import { useSelector } from "react-redux";
import products from "../assets/data/products";
import Product from "../components/product/Product";

const Favorites = () => {
  const wishlistItems = useSelector((state) => state.wishlist.items);

  const favoriteProducts = React.useMemo(
    () => products.filter((item) => wishlistItems.includes(item.productId)),
    [wishlistItems]
  );

  return (
    <div className="mx-auto min-h-screen max-w-md bg-[var(--color-bg)] pt-4">
      <div className="mb-4 flex items-center gap-2 px-4 text-[var(--color-text-primary)]">
        <Heart size={20} className="fill-red-500 text-red-500" />
        <h1 className="text-lg font-bold">Favorites</h1>
      </div>

      <Product
        items={favoriteProducts}
        emptyMessage="No favorite products yet"
      />
    </div>
  );
};

export default Favorites;
