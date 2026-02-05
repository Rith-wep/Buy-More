import React from "react";
import { FaExclamationCircle } from "react-icons/fa";
import ProductCart from "./ProductCart";
import products from "../../assets/data/products";
import Loader from "../layout/Loader";
import { Flag } from "lucide-react";

const Product = ({ filter = "ALL", search = "" }) => {
  const isLoading = false;
  const errorMessage = "";

  
  const filteredProducts = React.useMemo(() => {
    let result = [...products];

    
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
        return result; // ALL
    }
  }, [filter, search]);

  return (
    <div className="lg:px-14 sm:px-4 px-4 2xl:w-[90%] 2xl:mx-auto pb-16">
      {isLoading ? (
        <p className="text-center py-10"><Loader /></p>
      ) : errorMessage ? (
        <div className="flex justify-center items-center h-[200px]">
          <FaExclamationCircle className="text-3xl text-slate-800 mr-2" />
          <span className="text-slate-800 font-medium">
            {errorMessage}
          </span>
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="flex justify-center items-center h-[200px] text-gray-500">
          No products found
        </div>
      ) : (
        <div className="min-h-[700px]">
          <div className="pb-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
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
