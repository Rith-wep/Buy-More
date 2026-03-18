import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Product from "../components/product/Product";

import { fetchCategories, setActiveCategory } from "../store/actions/categoryActions";

const Category = () => {
  const dispatch = useDispatch();

  const { activeCategory, categories } = useSelector(
    (state) => state.category
  );

  const { isLoading } = useSelector((state) => state.errors);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-[var(--color-bg)] pt-4">
      <div className="mx-auto max-w-md">

        {/* Category Buttons */}
        <div className="hide-scrollbar flex gap-3 overflow-x-auto px-4 pb-5">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => dispatch(setActiveCategory(cat.value))}
              disabled={isLoading}
              className={`
                whitespace-nowrap rounded-full border px-4 py-2.5 text-sm font-medium transition
                ${
                  activeCategory === cat.value
                    ? "border-transparent bg-[var(--color-primary)] text-white shadow-sm"
                    : "border-[var(--color-border)] bg-white text-[var(--color-text-primary)]"
                }
              `}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Products */}
        <Product category={activeCategory} />
      </div>
    </div>
  );
};

export default Category;
