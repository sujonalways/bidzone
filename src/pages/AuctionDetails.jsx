import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useAuctions } from "../context/useAuctions.js";
import { useAuth } from "../context/useAuth.js";
import { getWinningBid, isAuctionEnded } from "../utils/auctionStatus.js";

function AuctionDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const { auctions, isLoading, placeBid } = useAuctions();
  const [bidAmount, setBidAmount] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [currentTimestamp, setCurrentTimestamp] = useState(() => Date.now());
  const auction = auctions.find((item) => String(item.id) === id);

  useEffect(() => {
    const timerId = window.setInterval(() => {
      setCurrentTimestamp(Date.now());
    }, 1000);

    return () => window.clearInterval(timerId);
  }, []);

  if (isLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 px-5 py-16">
        <div className="rounded-2xl bg-white px-8 py-7 text-center shadow-sm" role="status">
          <p className="text-lg font-bold text-slate-900">Loading auction...</p>
          <p className="mt-2 text-slate-600">Preparing the listing details for you.</p>
        </div>
      </main>
    );
  }

  if (!auction) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 px-5 py-16">
        <div className="w-full max-w-lg rounded-2xl bg-white p-8 text-center shadow-sm sm:p-10">
          <h1 className="text-3xl font-bold text-slate-900">Auction not found</h1>
          <p className="mt-3 text-slate-600">
            We couldn’t find an auction with that ID.
          </p>
          <button
            type="button"
            onClick={() => navigate("/")}
            className="mt-7 rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            Back to Auctions
          </button>
        </div>
      </main>
    );
  }

  const auctionEnded = isAuctionEnded(auction.endTime, currentTimestamp);
  const isSeller = currentUser && String(currentUser.id) === String(auction.sellerId);
  const biddingUnavailable = !currentUser || isSeller || auctionEnded;
  const winningBid = auctionEnded ? getWinningBid(auction.bids || []) : null;
  const bidHistory = [...(auction.bids || [])].sort(
    (firstBid, secondBid) =>
      new Date(secondBid.createdAt).getTime() - new Date(firstBid.createdAt).getTime(),
  );

  function formatBidDate(createdAt) {
    return new Intl.DateTimeFormat(undefined, {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(createdAt));
  }

  function handleBidChange(event) {
    setBidAmount(event.target.value);
    setErrorMessage("");
    setSuccessMessage("");
  }

  function handleBidSubmit(event) {
    event.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    const amount = Number(bidAmount);

    if (!currentUser) {
      setErrorMessage("Please sign in before placing a bid.");
      return;
    }

    if (isSeller) {
      setErrorMessage("You cannot place a bid on an auction you posted.");
      return;
    }

    if (auctionEnded) {
      setErrorMessage("This auction has ended, so it can no longer accept bids.");
      return;
    }

    if (!bidAmount || !Number.isFinite(amount) || amount <= 0) {
      setErrorMessage("Enter a valid bid amount greater than zero.");
      return;
    }

    if (amount <= Number(auction.currentBid)) {
      setErrorMessage(
        `Your bid must be greater than the current bid of $${Number(auction.currentBid).toLocaleString()}.`,
      );
      return;
    }

    const result = placeBid(auction.id, amount, currentUser);

    if (!result?.success) {
      const errorMessages = {
        invalid: "Enter a valid bid amount greater than zero.",
        "not-found": "This auction could not be found.",
        ended: "This auction has ended, so it can no longer accept bids.",
        "too-low": `Your bid must be greater than the current bid of $${Number(auction.currentBid).toLocaleString()}.`,
      };
      setErrorMessage(errorMessages[result?.reason] || "Your bid could not be accepted. Please try again.");
      return;
    }

    setBidAmount("");
    setSuccessMessage(`Your bid of $${amount.toLocaleString()} was placed successfully.`);
  }

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-10 sm:px-8 sm:py-14">
      <div className="mx-auto max-w-6xl">
        <button
          type="button"
          onClick={() => navigate("/")}
          className="mb-7 inline-flex items-center rounded-lg px-3 py-2 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
        >
          ← Back to Auctions
        </button>

        <article className="grid overflow-hidden rounded-2xl bg-white shadow-sm md:grid-cols-2">
          <img
            src={auction.imageUrl}
            alt={auction.title}
            className="h-72 w-full object-cover sm:h-96 md:h-full md:min-h-[32rem]"
          />

          <div className="flex flex-col p-6 sm:p-9 lg:p-12">
            <div className="flex flex-wrap gap-2">
              <span className="w-fit rounded-full bg-indigo-50 px-3 py-1 text-sm font-semibold text-indigo-700">
                {auction.category}
              </span>
              <span className={`w-fit rounded-full px-3 py-1 text-sm font-semibold ${auctionEnded ? "bg-rose-50 text-rose-700" : "bg-emerald-50 text-emerald-700"}`}>
                {auctionEnded ? "Ended" : "Active"}
              </span>
            </div>
            <h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              {auction.title}
            </h1>
            <p className="mt-5 leading-7 text-slate-600">
              {auction.description}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="text-sm text-slate-500">Starting price</p>
                <p className="mt-1 text-xl font-bold text-slate-900">
                  ${auction.startingPrice.toLocaleString()}
                </p>
              </div>
              <div className="rounded-xl bg-indigo-50 p-4">
                <p className="text-sm text-indigo-700">Current bid</p>
                <p className="mt-1 text-xl font-bold text-indigo-900">
                  ${auction.currentBid.toLocaleString()}
                </p>
              </div>
            </div>

            {auctionEnded && (
              <section className="mt-8 rounded-xl border border-indigo-100 bg-indigo-50 p-5 sm:p-6">
                <h2 className="text-lg font-bold text-indigo-950">Auction result</h2>
                {winningBid ? (
                  <div className="mt-3 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-slate-700">
                      Winner: <span className="font-semibold text-slate-950">{winningBid.bidderName}</span>
                    </p>
                    <p className="text-xl font-bold text-indigo-900">
                      Winning bid: ${Number(winningBid.amount).toLocaleString()}
                    </p>
                  </div>
                ) : (
                  <p className="mt-3 text-slate-600">No bids placed</p>
                )}
              </section>
            )}

            <section className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
              <h2 className="text-lg font-bold text-slate-900">Place a bid</h2>
              <p className="mt-1 text-sm text-slate-600">
                Your bid must be higher than ${Number(auction.currentBid).toLocaleString()}.
              </p>

              {!currentUser && (
                <p className="mt-4 rounded-lg bg-amber-50 px-4 py-3 text-sm text-amber-800">
                  Sign in to place a bid on this auction.
                </p>
              )}
              {isSeller && (
                <p className="mt-4 rounded-lg bg-amber-50 px-4 py-3 text-sm text-amber-800">
                  This is your auction, so bidding is unavailable.
                </p>
              )}
              {auctionEnded && (
                <p className="mt-4 rounded-lg bg-rose-50 px-4 py-3 text-sm text-rose-700">
                  This auction has ended.
                </p>
              )}

              <form onSubmit={handleBidSubmit} noValidate className="mt-5 space-y-4">
                <div>
                  <label htmlFor="bidAmount" className="mb-2 block text-sm font-medium text-slate-700">
                    Your bid amount
                  </label>
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <div className="relative flex-1">
                      <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-slate-500">
                        $
                      </span>
                      <input
                        id="bidAmount"
                        type="number"
                        min="0.01"
                        step="0.01"
                        value={bidAmount}
                        onChange={handleBidChange}
                        disabled={biddingUnavailable}
                        aria-describedby="bid-help"
                        className="w-full rounded-lg border border-slate-300 bg-white py-3 pr-4 pl-8 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500"
                        placeholder="Enter an amount"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={biddingUnavailable}
                      className="rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-slate-300"
                    >
                      Place Bid
                    </button>
                  </div>
                  <p id="bid-help" className="mt-2 text-xs text-slate-500">
                    Bids are stored only in this app while it is running.
                  </p>
                </div>

                {errorMessage && (
                  <p role="alert" className="rounded-lg bg-rose-50 px-4 py-3 text-sm text-rose-700">
                    {errorMessage}
                  </p>
                )}
                {successMessage && (
                  <p role="status" className="rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                    {successMessage}
                  </p>
                )}
              </form>
            </section>

            <section className="mt-8">
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-lg font-bold text-slate-900">Bid history</h2>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                  {bidHistory.length} {bidHistory.length === 1 ? "bid" : "bids"}
                </span>
              </div>

              {bidHistory.length > 0 ? (
                <ul className="mt-4 divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white">
                  {bidHistory.map((bid, index) => (
                    <li key={`${bid.bidderId}-${bid.createdAt}-${index}`} className="flex flex-col gap-2 p-4 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="font-semibold text-slate-900">{bid.bidderName}</p>
                        <p className="mt-1 text-sm text-slate-500">{formatBidDate(bid.createdAt)}</p>
                      </div>
                      <p className="text-lg font-bold text-emerald-700">${Number(bid.amount).toLocaleString()}</p>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-6 text-sm text-slate-600">
                  No bids have been placed yet. Be the first to make an offer.
                </p>
              )}
            </section>
          </div>
        </article>
      </div>
    </main>
  );
}

export default AuctionDetails;
