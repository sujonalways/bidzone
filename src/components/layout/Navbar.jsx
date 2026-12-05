import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/useAuth.js";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  function closeMenu() {
    setIsMenuOpen(false);
  }

  function handleLogout() {
    logout();
    closeMenu();
    navigate("/");
  }

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950 text-white shadow-lg shadow-slate-950/20">
      <nav className="mx-auto flex min-h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <Link to="/" onClick={closeMenu} className="text-xl font-extrabold tracking-tight text-white transition hover:text-indigo-300">
          Bid<span className="text-indigo-400">Zone</span>
        </Link>

        <button
          type="button"
          onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
          className="rounded-lg p-2 text-slate-200 transition hover:bg-slate-800 hover:text-white focus:outline-none focus:ring-2 focus:ring-indigo-400 md:hidden"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
        >
          <span className="sr-only">{isMenuOpen ? "Close navigation menu" : "Open navigation menu"}</span>
          <span aria-hidden="true" className="text-xl">{isMenuOpen ? "\u00d7" : "\u2630"}</span>
        </button>

        <div className="hidden items-center gap-1 md:flex">
          <Link to="/" className="rounded-lg px-3 py-2 text-sm font-medium text-slate-200 transition hover:bg-slate-800 hover:text-white">
            Home
          </Link>
          {currentUser ? (
            <>
              <Link to="/dashboard" className="rounded-lg px-3 py-2 text-sm font-medium text-slate-200 transition hover:bg-slate-800 hover:text-white">
                Dashboard
              </Link>
              <Link to="/post-auction" className="rounded-lg px-3 py-2 text-sm font-medium text-slate-200 transition hover:bg-slate-800 hover:text-white">
                Post Auction
              </Link>
              <span className="ml-2 border-l border-slate-700 pl-4 text-sm text-slate-300">Hi, {currentUser.fullName}</span>
              <button type="button" onClick={handleLogout} className="ml-2 rounded-lg border border-slate-700 px-3 py-2 text-sm font-semibold text-slate-100 transition hover:border-indigo-400 hover:bg-indigo-500 hover:text-white focus:outline-none focus:ring-2 focus:ring-indigo-400">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/signin" className="rounded-lg px-3 py-2 text-sm font-medium text-slate-200 transition hover:bg-slate-800 hover:text-white">
                Sign In
              </Link>
              <Link to="/signup" className="ml-2 rounded-lg bg-indigo-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:ring-offset-2 focus:ring-offset-slate-950">
                Sign Up
              </Link>
            </>
          )}
        </div>
      </nav>

      {isMenuOpen && (
        <div id="mobile-navigation" className="border-t border-slate-800 bg-slate-900 px-4 py-3 md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            <Link to="/" onClick={closeMenu} className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-100 transition hover:bg-slate-800">
              Home
            </Link>
            {currentUser ? (
              <>
                <Link to="/dashboard" onClick={closeMenu} className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-100 transition hover:bg-slate-800">
                  Dashboard
                </Link>
                <Link to="/post-auction" onClick={closeMenu} className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-100 transition hover:bg-slate-800">
                  Post Auction
                </Link>
                <p className="px-3 py-2 text-sm text-slate-400">Signed in as {currentUser.fullName}</p>
                <button type="button" onClick={handleLogout} className="rounded-lg px-3 py-2.5 text-left text-sm font-semibold text-indigo-300 transition hover:bg-slate-800 hover:text-indigo-200">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/signin" onClick={closeMenu} className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-100 transition hover:bg-slate-800">
                  Sign In
                </Link>
                <Link to="/signup" onClick={closeMenu} className="rounded-lg px-3 py-2.5 text-sm font-semibold text-indigo-300 transition hover:bg-slate-800 hover:text-indigo-200">
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
