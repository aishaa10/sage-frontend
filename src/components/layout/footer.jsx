//import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="w-full border-t border-gray-100 bg-gray-50 py-12 px-6 lg:px-12">
      <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
        <p className="text-sm text-gray-500">
          &copy; {new Date().getFullYear()} SAGE Institute of Business &amp; Management. All rights reserved.
        </p>
        <div className="flex gap-6 text-sm font-medium text-gray-600">
          <Link to="/" className="hover:text-[#A80D0D]">Home</Link>
          <Link to="/courses" className="hover:text-[#A80D0D]">Courses</Link>
          <Link to="/about" className="hover:text-[#A80D0D]">About</Link>
          <Link to="/faq" className="hover:text-[#A80D0D]">FAQ</Link>
          <Link to="/contact" className="hover:text-[#A80D0D]">Contact</Link>
        </div>
      </div>
    </footer>
  );
}