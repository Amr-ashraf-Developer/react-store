import { useEffect, useState } from "react";
import { useFilter } from "./FilterContext";

interface Product {
  category: string;
}

interface FetchResponse {
  products: Product[];
}

const SideBar = () => {
  const {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    minPrice,
    setMinPrice,
    maxPrice,
    setMaxPrice,
    setKeyword,
  } = useFilter();

  const [categories, setCategories] = useState<string[]>([]);

  const [keyWords] = useState<string[]>([
    "apple",
    "watch",
    "fashion",
    "trend",
    "shoes",
    "shirts",
  ]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch("https://dummyjson.com/products");

        const data: FetchResponse = await response.json();

        const uniqueCategories = Array.from(
          new Set(data.products.map((product) => product.category))
        );

        setCategories(uniqueCategories);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchCategories();
  }, []);

  const handlePriceChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = e.target.value;

    setMinPrice(value ? parseFloat(value) : undefined);
  };

  const handleMaxPriceChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = e.target.value;

    setMaxPrice(value ? parseFloat(value) : undefined);
  };

  const handleRadioChangeCategories = (category: string) => {
    setSelectedCategory(category);
  };

  const handleKeyWordClick = (keyword: string) => {
    setKeyword(keyword);
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("");
    setMinPrice(undefined);
    setMaxPrice(undefined);
    setKeyword("");
  };

  return (
    <div className="w-64 p-5 h-screen">
      <h1 className="text-2xl font-bold mb-10 mt-4">
        React Store
      </h1>

      <section>
        {/* Search */}
        <input
          type="text"
          className="border-2 rounded px-2 py-2 w-full mb-5"
          placeholder="Search Product"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />

        {/* Price */}
        <div className="flex justify-center items-center gap-2">
          <input
            type="number"
            className="border-2 px-3 py-2 mb-3 w-full"
            placeholder="Min"
            value={minPrice ?? ""}
            onChange={handlePriceChange}
          />

          <input
            type="number"
            className="border-2 px-3 py-2 mb-3 w-full"
            placeholder="Max"
            value={maxPrice ?? ""}
            onChange={handleMaxPriceChange}
          />
        </div>

        {/* Categories */}
        <div className="mb-5">
          <h2 className="text-xl font-semibold mb-3">
            Categories
          </h2>

          {categories.map((category) => (
            <label
              key={category}
              className="block mb-2"
            >
              <input
                type="radio"
                name="category"
                value={category}
                onChange={() =>
                  handleRadioChangeCategories(category)
                }
                className="mr-2 w-4 h-4"
                checked={selectedCategory === category}
              />

              {category.toUpperCase()}
            </label>
          ))}
        </div>

        {/* Keywords */}
        <div className="mb-5 mt-4">
          <h2 className="text-xl font-semibold mb-3">
            Keywords
          </h2>

          <div>
            {keyWords.map((keyword) => (
              <button
                key={keyword}
                onClick={() => handleKeyWordClick(keyword)}
                className="block mb-2 px-4 py-2 w-full text-left border rounded hover:bg-gray-200"
              >
                {keyword.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Reset */}
        <button
          onClick={handleResetFilters}
          className="w-full mb-16 py-2 bg-black text-white rounded mt-5"
        >
          Reset Filters
        </button>
      </section>
    </div>
  );
};

export default SideBar;