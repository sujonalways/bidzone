import { useState } from "react";
import { useAuctions } from "../context/useAuctions.js";
import AuctionCard from "../data/AuctionCard.jsx";

const categories = ["All", "Electronics", "Art", "Fashion", "Sports"];

function AuctionGrid({ onViewDetails }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOption, setSortOption] = useState("default");
  const { auctions, isLoading } = useAuctions();

  if (isLoading) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-slate-50 px-6 py-12 text-center" role="status">
        <p className="text-lg font-bold text-slate-900">Loading auctions...</p>
        <p className="mt-2 text-slate-600">Getting the latest listings ready for you.</p>
      </div>
    );
  }

  if (auctions.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-12 text-center">
        <h3 className="text-lg font-bold text-slate-900">No auctions available yet</h3>
        <p className="mt-2 text-slate-600">Check back soon for new items to bid on.</p>
      </div>
    );
  }

  const categoryFilteredAuctions =
    selectedCategory === "All"
      ? auctions
      : auctions.filter((auction) => auction.category === selectedCategory);
  const searchFilteredAuctions = categoryFilteredAuctions.filter((auction) =>
    auction.title.toLowerCase().includes(searchQuery.trim().toLowerCase()),
  );
  const displayedAuctions = [...searchFilteredAuctions].sort((firstAuction, secondAuction) => {
    if (sortOption === "price-low-high") {
      return Number(firstAuction.currentBid) - Number(secondAuction.currentBid);
    }

    if (sortOption === "price-high-low") {
      return Number(secondAuction.currentBid) - Number(firstAuction.currentBid);
    }

    if (sortOption === "ending-soon") {
      return new Date(firstAuction.endTime).getTime() - new Date(secondAuction.endTime).getTime();
    }

    return 0;
  });

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-3" aria-label="Filter auctions by category">
        {categories.map((category) => {
          const isSelected = selectedCategory === category;

          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              aria-pressed={isSelected}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 ${
                isSelected
                  ? "bg-indigo-600 text-white shadow-sm hover:bg-indigo-700"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="mb-8 grid gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-[1fr_auto] sm:p-5">
        <div>
          <label htmlFor="auction-search" className="mb-2 block text-sm font-semibold text-slate-700">
            Search auctions
          </label>
          <input
            id="auction-search"
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search by product title"
            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
        </div>

        <div>
          <label htmlFor="auction-sort" className="mb-2 block text-sm font-semibold text-slate-700">
            Sort by
          </label>
          <select
            id="auction-sort"
            value={sortOption}
            onChange={(event) => setSortOption(event.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 sm:min-w-52"
          >
            <option value="default">Default</option>
            <option value="price-low-high">Price: Low to High</option>
            <option value="price-high-low">Price: High to Low</option>
            <option value="ending-soon">Ending Soon</option>
          </select>
        </div>
      </div>

      {displayedAuctions.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {displayedAuctions.map((auction) => (
            <AuctionCard
              key={auction.id}
              auction={auction}
              onViewDetails={onViewDetails}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-12 text-center">
          <h3 className="text-lg font-bold text-slate-900">No matching auctions found</h3>
          <p className="mt-2 text-slate-600">
            Try a different product title, category, or filter.
          </p>
        </div>
      )}
    </div>
  );
}

export default AuctionGrid;
