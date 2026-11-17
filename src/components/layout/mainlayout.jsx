//import React from 'react';
import Header from './header';
import Footer from './footer';

export default function MainLayout({ children }) {
  return (
    <div className="min-h-screen w-full flex flex-col bg-white text-gray-900">
      <Header />
      <main className="flex-grow w-full">{children}</main>
      <Footer />
    </div>
  );
}