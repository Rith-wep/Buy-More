import React from "react";
import { FaExclamationCircle } from "react-icons/fa";
import ProductCart from "./ProductCart";
import products from "../../assets/data/products";
import Loader from "../layout/Loader";

const Product = ({
  filter = "ALL",
  search = "",
  items = null,
  emptyMessage = "No products found",
}) => {
  const isLoading = false;
  const errorMessage = "";

  const filteredProducts = React.useMemo(() => {
    let result = [...(items ?? products)];

    if (search) {
      result = result.filter((p) =>
        p.productName.toLowerCase().includes(search.toLowerCase())
      );
    }

    switch (filter) {
      case "NEW":
        return result.filter((p) => p.isNew === true);
      case "BEST_SELLER":
        return result.filter((p) => p.sold >= 50);
      case "PROMOTION":
        return result.filter((p) => p.discount > 0);
      default:
        return result;
    }
  }, [filter, items, search]);

  return (
    <div className="px-4 pb-24 sm:px-4 lg:px-14 2xl:mx-auto 2xl:w-[90%]">
      {isLoading ? (
        <p className="py-10 text-center">
          <Loader />
        </p>
      ) : errorMessage ? (
        <div className="flex h-[200px] items-center justify-center">
          <FaExclamationCircle className="mr-2 text-3xl text-slate-800" />
          <span className="font-medium text-slate-800">{errorMessage}</span>
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="flex h-[200px] items-center justify-center text-gray-500">
          {emptyMessage}
        </div>
      ) : (
        <div className="min-h-[700px]">
          <div className="grid grid-cols-2 gap-4 pb-6 sm:grid-cols-3 lg:grid-cols-4">
            {filteredProducts.map((item) => (
              <ProductCart key={item.productId} {...item} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Product;
