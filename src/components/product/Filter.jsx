import React from "react";
import { FiSearch } from "react-icons/fi";

const Filter = ({ active, onFilterChange, onSearch }) => {
  const filters = [
    { label: "All Products", value: "ALL" },
    { label: "New arrival", value: "NEW" },
    { label: "Best Selling", value: "BEST_SELLER" },
    { label: "Promotion", value: "PROMOTION" },
  ];

  return (
    <div className="w-full px-3 pb-6 space-y-6 pt-12">
      {/* Search Bar */}
      <div className="relative">
        <input
          type="text"
          placeholder="ស្វែងរកទំនិញ…"
          onChange={(e) => onSearch?.(e.target.value)}
          className="
            w-full h-12 pl-11 pr-4 rounded-xl
            bg-white text-[var(--color-text-primary)]
            placeholder-gray-400
            border border-[var(--color-border)]
            focus:outline-none
            focus:border-[var(--color-primary)]
            transition
          "
        />
        <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
      </div>

      {/* Filter Buttons */}
      <div className="flex gap-3 overflow-x-auto hide-scrollbar">
        {filters.map((item) => (
          <button
            key={item.value}
            onClick={() => onFilterChange(item.value)}
            className={`
              px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap
              transition border
              ${
                active === item.value
                  ? "bg-[var(--color-primary)] text-white border-transparent"
                  : "bg-white text-[var(--color-text-primary)] border-[var(--color-border)]"
              }
            `}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Filter;
