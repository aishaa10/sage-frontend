import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ShoppingCart, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="w-full">
      {/* Header 1: Top Strip */}
      <div className="w-full border-b border-red-950/20 bg-[#8A0A0A] px-4 py-2 sm:px-8 lg:px-16">
        <div className="mx-auto flex max-w-[1440px] items-center justify-end">
          <Link
            to="/get-app"
            className="inline-flex items-center justify-center rounded-md bg-[#A80D0D] px-3.5 py-1.5 text-xs font-bold text-white ring-1 ring-white/25 transition-colors hover:bg-[#6F0707]"
          >
            Get App
          </Link>
        </div>
      </div>

      {/* Header 2: Main Red Navigation Bar */}
      <nav className="w-full bg-[#A80D0D] px-4 py-3 text-white shadow-sm sm:px-8 lg:px-16">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between">
          {/* Brand Logo + White Text */}
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#A80D0D] ring-1 ring-white/20">
              <img
                src="/sage-logo.jpeg"
                alt="SAGE Logo"
                className="h-9 w-9 object-contain"
              />
            </div>

            <div className="leading-tight">
              <p className="text-sm font-extrabold tracking-wide text-white sm:text-base">
                SAGE
              </p>
              <p className="text-[11px] font-medium text-white/90 sm:text-xs">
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
                  ? 'border-b-2 border-white pb-0.5 text-white'
                  : 'text-white/85 transition-colors hover:text-white'
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/courses"
              className={({ isActive }) =>
                isActive
                  ? 'border-b-2 border-white pb-0.5 text-white'
                  : 'text-white/85 transition-colors hover:text-white'
              }
            >
              Courses
            </NavLink>
          </div>

          {/* Desktop Actions + Mobile Hamburger */}
          <div className="flex items-center gap-3 sm:gap-4">
            <Link
              to="/cart"
              aria-label="Shopping Cart"
              className="hidden rounded-lg p-2 text-white transition-colors hover:bg-white/10 md:inline-flex"
            >
              <ShoppingCart className="h-5 w-5" />
            </Link>

            <Link
              to="/login"
              className="hidden rounded-lg border border-white/80 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-white hover:text-[#A80D0D] sm:text-sm md:inline-flex"
            >
              Log in
            </Link>

            <Link
              to="/get-started"
              className="hidden rounded-lg bg-white px-4 py-2 text-xs font-bold text-[#A80D0D] transition-colors hover:bg-red-50 sm:text-sm md:inline-flex"
            >
              Get started
            </Link>

            {/* Mobile Hamburger Button (White) */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle menu"
              className="inline-flex items-center justify-center rounded-lg p-2 text-white transition-colors hover:bg-white/10 md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6 text-white" />
              ) : (
                <Menu className="h-6 w-6 text-white" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="mt-3 flex flex-col gap-2 border-t border-white/15 pt-3 text-sm font-semibold text-white md:hidden">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg px-3 py-2 hover:bg-white/10"
            >
              Home
            </Link>
            <Link
              to="/courses"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg px-3 py-2 hover:bg-white/10"
            >
              Courses
            </Link>
            <Link
              to="/cart"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg px-3 py-2 hover:bg-white/10"
            >
              Cart
            </Link>
            <div className="mt-2 flex items-center gap-2 px-3 pb-1">
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 rounded-lg border border-white/80 py-2 text-center text-xs font-bold text-white"
              >
                Log in
              </Link>
              <Link
                to="/get-started"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 rounded-lg bg-white py-2 text-center text-xs font-bold text-[#A80D0D]"
              >
                Get started
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}