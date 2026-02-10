import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Product from "../components/product/Product";
import BottomNav from "../components/layout/ButtomNav";
import Header from "../components/layout/Header";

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
    <div className="min-h-screen bg-[var(--color-bg)] pt-6 pb-12">
      <div className="max-w-md mx-auto">

        {/* Category Buttons */}
        <div className="flex gap-3 px-4 pt-4 pb-6 overflow-x-auto hide-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => dispatch(setActiveCategory(cat.value))}
              disabled={isLoading}
              className={`
                px-4 py-2 rounded-full text-sm whitespace-nowrap transition border
                ${
                  activeCategory === cat.value
                    ? "bg-[var(--color-primary)] text-white border-transparent"
                    : "bg-white text-[var(--color-text-primary)] border-[var(--color-border)]"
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

      <BottomNav />
    </div>
  );
};

export default Category;
