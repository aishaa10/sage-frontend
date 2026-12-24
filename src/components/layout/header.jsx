import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  ChevronDown,
  ChevronUp,
  Heart,
  LayoutGrid,
  LogOut,
  Menu,
  ShoppingCart,
  X,
} from 'lucide-react';

function getInitials(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'U';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function Navbar({
  user = null, // e.g. { fullName: 'jane doe', email: 'aishatejay@gmail.com' }
  cartCount = 0,
  onLogout,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const navigate = useNavigate();

  const isAuthenticated = Boolean(user);
  const displayName = user?.fullName || user?.name || 'Student';
  const displayEmail = user?.email || '';
  const initials = user?.initials || getInitials(displayName);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setProfileMenuOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setProfileMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleLogoutClick = () => {
    setProfileMenuOpen(false);
    setMobileMenuOpen(false);
    if (onLogout) {
      onLogout();
    } else {
      navigate('/login');
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Header 1: Top Crimson Strip */}
      <div className="w-full bg-[#A80D0D] px-4 py-2 text-white sm:px-8 lg:px-16">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4">
          <p className="text-xs font-medium text-white/95 sm:text-sm">
            Join others using Sage App
          </p>
          <Link
            to="/get-app"
            className="inline-flex shrink-0 items-center justify-center rounded-md bg-white px-3.5 py-1.5 text-xs font-bold text-[#A80D0D] transition-colors hover:bg-red-50"
          >
            Get App
          </Link>
        </div>
      </div>

      {/* Header 2: Main White Navigation Bar */}
      <nav className="w-full border-b border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm sm:px-8 lg:px-16">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between">
          {/* Brand Logo + Text */}
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#A80D0D] ring-1 ring-red-900/10">
              <img
                src="/sage-logo.jpeg"
                alt="SAGE Logo"
                className="h-9 w-9 object-contain"
              />
            </div>

            <div className="leading-tight">
              <p className="text-sm font-extrabold tracking-wide text-slate-900 sm:text-base">
                SAGE
              </p>
              <p className="text-[11px] font-medium text-slate-600 sm:text-xs">
                School Of Business &amp; Management
              </p>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden items-center gap-8 text-sm font-semibold md:flex">
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive
                  ? 'border-b-2 border-[#A80D0D] pb-0.5 text-slate-900'
                  : 'text-slate-700 transition-colors hover:text-[#A80D0D]'
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/courses"
              className={({ isActive }) =>
                isActive
                  ? 'border-b-2 border-[#A80D0D] pb-0.5 text-slate-900'
                  : 'text-slate-700 transition-colors hover:text-[#A80D0D]'
              }
            >
              Courses
            </NavLink>
          </div>

          {/* Desktop Actions + Mobile Hamburger */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Wishlist Heart: only visible after login */}
            {isAuthenticated && (
              <Link
                to="/wishlist"
                aria-label="Wishlist"
                className="hidden rounded-lg p-2 text-slate-700 transition-colors hover:bg-slate-100 hover:text-[#A80D0D] md:inline-flex"
              >
                <Heart className="h-5 w-5" />
              </Link>
            )}

            {/* Shopping Cart with optional count badge */}
            <Link
              to="/cart"
              aria-label="Shopping Cart"
              className="relative hidden rounded-lg p-2 text-slate-700 transition-colors hover:bg-slate-100 hover:text-[#A80D0D] md:inline-flex"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#A80D0D] px-1 text-[10px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </Link>

            {isAuthenticated ? (
              <div ref={menuRef} className="relative hidden md:block">
                <button
                  type="button"
                  onClick={() => setProfileMenuOpen((prev) => !prev)}
                  aria-expanded={profileMenuOpen}
                  aria-haspopup="menu"
                  className="inline-flex items-center gap-1.5 rounded-full py-1 pl-1 pr-2 text-slate-800 transition-colors hover:bg-slate-100"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1E3A8A] text-xs font-bold text-white">
                    {initials}
                  </span>
                  {profileMenuOpen ? (
                    <ChevronUp className="h-4 w-4 text-slate-600" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-slate-600" />
                  )}
                </button>

                {profileMenuOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 mt-2 w-60 rounded-xl border border-slate-200 bg-white py-2 text-left shadow-lg"
                  >
                    <div className="border-b border-slate-100 px-4 py-2.5">
                      <p className="truncate text-sm font-semibold text-slate-900">
                        {displayName}
                      </p>
                      {displayEmail && (
                        <p className="truncate text-xs text-slate-500">
                          {displayEmail}
                        </p>
                      )}
                    </div>

                    <Link
                      to="/student-dashboard"
                      role="menuitem"
                      onClick={() => setProfileMenuOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900"
                    >
                      <LayoutGrid className="h-4 w-4 text-slate-500" />
                      Dashboard
                    </Link>

                    <button
                      type="button"
                      role="menuitem"
                      onClick={handleLogoutClick}
                      className="flex w-full items-center gap-2.5 px-4 py-2.5 text-left text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-[#A80D0D]"
                    >
                      <LogOut className="h-4 w-4 text-slate-500" />
                      Log out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link
                  to="/login"
                  className="hidden rounded-lg border border-slate-300 px-4 py-2 text-xs font-bold text-slate-800 transition-colors hover:border-[#A80D0D] hover:text-[#A80D0D] sm:text-sm md:inline-flex"
                >
                  Log in
                </Link>

                <Link
                  to="/get-started"
                  className="hidden rounded-lg bg-[#A80D0D] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#8A0A0A] sm:text-sm md:inline-flex"
                >
                  Get started
                </Link>
              </>
            )}

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle menu"
              className="inline-flex items-center justify-center rounded-lg p-2 text-slate-800 transition-colors hover:bg-slate-100 md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="mt-3 flex flex-col gap-1.5 border-t border-slate-200 pt-3 text-sm font-semibold text-slate-800 md:hidden">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg px-3 py-2 hover:bg-slate-100"
            >
              Home
            </Link>
            <Link
              to="/courses"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg px-3 py-2 hover:bg-slate-100"
            >
              Courses
            </Link>

            {isAuthenticated && (
              <Link
                to="/wishlist"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-lg px-3 py-2 hover:bg-slate-100"
              >
                <Heart className="h-4 w-4 text-[#A80D0D]" />
                Wishlist
              </Link>
            )}

            <Link
              to="/cart"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between rounded-lg px-3 py-2 hover:bg-slate-100"
            >
              <span>Cart</span>
              {cartCount > 0 && (
                <span className="rounded-full bg-[#A80D0D] px-2 py-0.5 text-xs font-bold text-white">
                  {cartCount}
                </span>
              )}
            </Link>

            {isAuthenticated ? (
              <div className="mt-2 border-t border-slate-200 pt-2">
                <div className="px-3 py-1.5">
                  <p className="text-sm font-semibold text-slate-900">
                    {displayName}
                  </p>
                  {displayEmail && (
                    <p className="text-xs font-normal text-slate-500">
                      {displayEmail}
                    </p>
                  )}
                </div>
                <Link
                  to="/student-dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-1 flex items-center gap-2 rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-100"
                >
                  <LayoutGrid className="h-4 w-4" />
                  Dashboard
                </Link>
                <button
                  type="button"
                  onClick={handleLogoutClick}
                  className="mt-1 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-[#A80D0D] hover:bg-red-50"
                >
                  <LogOut className="h-4 w-4" />
                  Log out
                </button>
              </div>
            ) : (
              <div className="mt-2 flex items-center gap-2 px-3 pb-1">
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex-1 rounded-lg border border-slate-300 py-2 text-center text-xs font-bold text-slate-800"
                >
                  Log in
                </Link>
                <Link
                  to="/get-started"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex-1 rounded-lg bg-[#A80D0D] py-2 text-center text-xs font-bold text-white"
                >
                  Get started
                </Link>
              </div>
            )}
          </div>
        )}
      </nav>
    </header>
  );
}