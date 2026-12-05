import { Link } from "react-router-dom";
import { useAuth } from "../context/useAuth.js";
import { useAuctions } from "../context/useAuctions.js";

function getAuctionStatus(endTime) {
  return new Date(endTime).getTime() > Date.now() ? "Active" : "Ended";
}

function AuctionRow({ auction }) {
  const status = getAuctionStatus(auction.endTime);

  return (
    <li className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="font-bold text-slate-900">{auction.title}</h3>
          <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700">
            {auction.category}
          </span>
        </div>
        <p className="mt-2 text-sm text-slate-600">
          Current bid: <span className="font-semibold text-slate-900">${Number(auction.currentBid).toLocaleString()}</span>
        </p>
      </div>

      <div className="flex items-center gap-4 sm:text-right">
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            status === "Active"
              ? "bg-emerald-50 text-emerald-700"
              : "bg-slate-100 text-slate-600"
          }`}
        >
          {status}
        </span>
        <Link
          to={`/auctions/${auction.id}`}
          className="text-sm font-semibold text-indigo-700 hover:text-indigo-900"
        >
          View auction
        </Link>
      </div>
    </li>
  );
}

function EmptyState({ children }) {
  return (
    <p className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-6 text-sm text-slate-600">
      {children}
    </p>
  );
}

function Dashboard() {
  const { currentUser } = useAuth();
  const { auctions } = useAuctions();

  // filter() returns a new array containing only auctions that pass each test.
  const myAuctions = auctions.filter(
    (auction) => String(auction.sellerId) === String(currentUser.id),
  );
  const myBids = auctions.filter((auction) =>
    (auction.bids || []).some(
      (bid) => String(bid.bidderId) === String(currentUser.id),
    ),
  );

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto max-w-5xl">
        <header className="flex flex-col gap-5 rounded-2xl bg-slate-900 p-6 text-white shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-9">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-indigo-300">BidZone dashboard</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight">Welcome back, {currentUser.fullName}!</h1>
            <p className="mt-2 text-slate-300">Manage your listings and follow the auctions you have bid on.</p>
          </div>
          <Link
            to="/post-auction"
            className="inline-flex justify-center rounded-lg bg-indigo-500 px-5 py-3 font-semibold text-white transition hover:bg-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:ring-offset-2 focus:ring-offset-slate-900"
          >
            Post a New Auction
          </Link>
        </header>

        <section className="mt-8 rounded-2xl bg-white p-6 shadow-sm sm:p-8">
          <p className="text-sm font-medium text-slate-500">Auctions created</p>
          <p className="mt-1 text-4xl font-bold text-slate-950">{myAuctions.length}</p>
        </section>

        <section className="mt-8">
          <div className="mb-4">
            <h2 className="text-2xl font-bold text-slate-950">My Auctions</h2>
            <p className="mt-1 text-slate-600">Items you have listed for sale.</p>
          </div>
          {myAuctions.length > 0 ? (
            <ul className="space-y-3">{myAuctions.map((auction) => <AuctionRow key={auction.id} auction={auction} />)}</ul>
          ) : (
            <EmptyState>You have not posted any auctions yet. Use "Post a New Auction" to get started.</EmptyState>
          )}
        </section>

        <section className="mt-10 pb-8">
          <div className="mb-4">
            <h2 className="text-2xl font-bold text-slate-950">My Bids</h2>
            <p className="mt-1 text-slate-600">Auctions where you have placed at least one bid.</p>
          </div>
          {myBids.length > 0 ? (
            <ul className="space-y-3">{myBids.map((auction) => <AuctionRow key={auction.id} auction={auction} />)}</ul>
          ) : (
            <EmptyState>You have not placed any bids yet. Explore auctions to start bidding.</EmptyState>
          )}
        </section>
      </div>
    </main>
  );
}

export default Dashboard;
