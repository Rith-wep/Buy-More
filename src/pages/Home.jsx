import React, { useState } from "react";
import Product from "../components/product/Product";
import Filter from "../components/product/Filter";

const Home = () => {
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [searchText, setSearchText] = useState("");

  return (
    <div className="mx-auto max-w-md bg-[var(--color-bg)]">

      {/* Filter + Search */}
      <Filter
        active={activeFilter}
        onFilterChange={setActiveFilter}
        onSearch={setSearchText}
      />

      {/* Products */}
      <Product filter={activeFilter} search={searchText} />
    </div>
  );
};

export default Home;
