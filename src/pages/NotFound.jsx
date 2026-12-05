import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-slate-50 px-4 py-12 sm:px-6">
      <section className="w-full max-w-lg rounded-2xl bg-white p-6 text-center shadow-sm sm:p-10">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-indigo-600">
          BidZone
        </p>
        <h1 className="mt-4 text-5xl font-extrabold tracking-tight text-slate-950 sm:text-6xl">
          404
        </h1>
        <h2 className="mt-3 text-xl font-bold text-slate-900 sm:text-2xl">
          Page not found
        </h2>
        <p className="mt-3 leading-7 text-slate-600">
          Sorry, we couldn&apos;t find the page you&apos;re looking for. It may have moved or the address may be incorrect.
        </p>
        <Link
          to="/"
          className="mt-7 inline-flex min-h-11 items-center justify-center rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
        >
          Back to Home
        </Link>
      </section>
    </main>
  );
}

export default NotFound;
