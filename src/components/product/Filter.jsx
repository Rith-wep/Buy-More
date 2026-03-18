import React from "react";
import { FiSearch } from "react-icons/fi";
import { Heart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

const Filter = ({ active, onFilterChange, onSearch }) => {
  const navigate = useNavigate();
  const wishlistItems = useSelector((state) => state.wishlist.items);

  const filters = [
    { label: "All Products", value: "ALL" },
    { label: "New arrival", value: "NEW" },
    { label: "Best Selling", value: "BEST_SELLER" },
    { label: "Promotion", value: "PROMOTION" },
  ];

  return (
    <div className="w-full space-y-5 px-4 pb-5 pt-5">
      <div className="relative">
        <input
          type="text"
          placeholder="Search products..."
          onChange={(e) => onSearch?.(e.target.value)}
          className="w-full h-14 rounded-2xl border border-[var(--color-border)] bg-white px-5 pl-12 pr-5 text-sm text-[var(--color-text-primary)] placeholder-gray-400 shadow-sm transition focus:border-[var(--color-primary)] focus:outline-none focus:ring-2 focus:ring-[#2DB14B]/10"
        />
        <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
      </div>

      <div className="hide-scrollbar flex gap-3 overflow-x-auto">
        {filters.map((item) => (
          <button
            key={item.value}
            onClick={() => onFilterChange(item.value)}
            className={`whitespace-nowrap rounded-full border px-4 py-2.5 text-sm font-medium transition ${
              active === item.value
                ? "border-transparent bg-[var(--color-primary)] text-white shadow-sm"
                : "border-[var(--color-border)] bg-white text-[var(--color-text-primary)]"
            }`}
          >
            {item.label}
          </button>
        ))}

        <button
          onClick={() => navigate("/favorites")}
          className="relative inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[var(--color-border)] bg-white px-4 py-2.5 text-sm font-medium text-[var(--color-text-primary)] transition"
        >
          <Heart size={16} className="text-[#2DB14B]" />
          Favorites
          {wishlistItems.length > 0 && (
            <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-white" />
          )}
        </button>
      </div>
    </div>
  );
};

export default Filter;
