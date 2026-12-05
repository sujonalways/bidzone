import { useEffect, useState } from "react";
import AuctionTimer from "../components/auction/AuctionTimer.jsx";
import { isAuctionEnded } from "../utils/auctionStatus.js";

function AuctionCard({ auction, onViewDetails }) {
  const { title, category, imageUrl, startingPrice, currentBid } = auction;
  const [currentTimestamp, setCurrentTimestamp] = useState(() => Date.now());
  const auctionEnded = isAuctionEnded(auction.endTime, currentTimestamp);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setCurrentTimestamp(Date.now());
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <img
        src={imageUrl}
        alt={title}
        className="h-52 w-full object-cover"
        loading="lazy"
      />

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex flex-wrap gap-2">
          <span className="w-fit rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
            {category}
          </span>
          <span className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${auctionEnded ? "bg-rose-50 text-rose-700" : "bg-emerald-50 text-emerald-700"}`}>
            {auctionEnded ? "Ended" : "Active"}
          </span>
        </div>

        <h2 className="mb-4 text-lg font-bold text-slate-900">{title}</h2>

        <div className="mb-5 grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-lg bg-slate-50 p-3">
            <p className="text-slate-500">Starting price</p>
            <p className="mt-1 font-semibold text-slate-900">${startingPrice.toLocaleString()}</p>
          </div>
          <div className="rounded-lg bg-slate-50 p-3">
            <p className="text-slate-500">Current bid</p>
            <p className="mt-1 font-semibold text-emerald-700">${currentBid.toLocaleString()}</p>
          </div>
        </div>

        <div className="mb-5">
          <AuctionTimer endTime={auction.endTime} />
        </div>

        <button
          type="button"
          onClick={() => onViewDetails?.(auction)}
          className="mt-auto w-full rounded-lg bg-indigo-600 px-4 py-3 font-semibold text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
        >
          View Details
        </button>
      </div>
    </article>
  );
}

export default AuctionCard;
