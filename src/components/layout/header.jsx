import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { ShoppingCart, Menu, X } from 'lucide-react';
import Button from '../common/button';
import sageLogo from '../../assets/sage-logo.jpeg';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinkClass = ({ isActive }) =>
    `relative py-1 text-sm font-medium transition-colors ${
      isActive
        ? 'text-[#A80D0D] after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:bg-[#A80D0D]'
        : 'text-gray-700 hover:text-[#A80D0D]'
    }`;

  return (
    <header className="sticky top-0 z-40 w-full bg-white shadow-sm">
      {/* Top Announcement Bar - Full Width */}
      <div className="w-full bg-[#A80D0D] px-6 py-2 text-white">
        <div className="flex w-full items-center justify-between sm:justify-center sm:gap-6">
          <p className="text-xs font-medium sm:text-sm">
            Join others using Sage App
          </p>
          <Button variant="white" className="!px-3 !py-1 !text-xs font-semibold">
            Get App
          </Button>
        </div>
      </div>

      {/* Main Navigation - Full Width */}
      <div className="flex w-full items-center justify-between px-6 py-4 lg:px-12">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-3">
          <img
            src={sageLogo}
            alt="SAGE Institute of Business & Management"
            className="h-10 w-auto object-contain"
          />
          <div className="leading-tight">
            <span className="block text-base font-extrabold tracking-tight text-gray-900">
              SAGE
            </span>
            <span className="block text-[11px] text-gray-500">
              School Of Business &amp; Management
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden items-center gap-8 md:flex">
          <NavLink to="/" className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/courses" className={navLinkClass}>
            Courses
          </NavLink>
        </nav>

        {/* Desktop Right Actions */}
        <div className="hidden items-center gap-4 md:flex">
          <Link
            to="/cart"
            aria-label="Shopping Cart"
            className="rounded-lg p-2 text-gray-700 hover:bg-gray-100"
          >
            <ShoppingCart className="h-5 w-5" />
          </Link>
          <Button variant="outline">Log in</Button>
          <Button variant="primary">Get started</Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="rounded-lg p-2 text-gray-700 md:hidden"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="border-t border-gray-100 bg-white px-6 py-4 md:hidden">
          <div className="flex flex-col space-y-3">
            <NavLink to="/" className="text-sm font-medium text-gray-800">
              Home
            </NavLink>
            <NavLink to="/courses" className="text-sm font-medium text-gray-800">
              Courses
            </NavLink>
            <div className="flex gap-3 pt-2">
              <Button variant="outline" className="w-full">
                Log in
              </Button>
              <Button variant="primary" className="w-full">
                Get started
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}