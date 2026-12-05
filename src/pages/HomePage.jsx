import { useNavigate } from "react-router-dom";
import AuctionGrid from "../data/AuctionGrid.jsx";

function HomePage() {
  const navigate = useNavigate();

  function handleViewDetails(auction) {
    navigate(`/auctions/${auction.id}`);
  }

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 px-5 py-20 text-white sm:px-8 sm:py-28 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-indigo-300">
              BidZone Marketplace
            </p>
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-7xl">
              Find your next great deal.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
              Discover unique finds and bid on products you love. BidZone brings
              buyers and sellers together for a better way to shop.
            </p>
            <a
              href="#auctions"
              className="mt-9 inline-flex items-center justify-center rounded-lg bg-indigo-500 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-indigo-950/30 transition hover:bg-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:ring-offset-2 focus:ring-offset-slate-950"
            >
              Browse Auctions
            </a>
          </div>
        </div>
      </section>

      <section id="auctions" className="px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-2xl sm:mb-12">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-indigo-600">
              Handpicked for you
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Explore live auctions
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Browse interesting finds across categories and see what catches
              your eye.
            </p>
          </div>

          <AuctionGrid onViewDetails={handleViewDetails} />
        </div>
      </section>
    </main>
  );
}

export default HomePage;
