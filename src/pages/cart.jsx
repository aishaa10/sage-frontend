import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ShoppingBag,
  Lock,
  BookOpen,
  ShieldCheck,
  Trash2,
  MessageSquare,
} from 'lucide-react';

export default function Cart() {
  // Replace this initial empty array with your cart context/state when connecting courses
  const [cartItems, setCartItems] = useState([]);

  const handleRemoveItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <main className="relative min-h-[calc(100vh-116px)] w-full bg-[#F8F9FA]">
      {/* Top Tinted Header Band */}
      <section className="w-full border-b border-gray-100 bg-gradient-to-r from-[#FDF6F7] via-[#FBF5F6] to-[#F7F8FC] px-6 py-8 sm:px-8 lg:px-16 lg:py-10">
        <div className="mx-auto max-w-[1440px]">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs text-gray-500"
          >
            <Link
              to="/courses"
              className="transition-colors hover:text-[#A80D0D]"
            >
              Courses
            </Link>
            <span>&gt;</span>
            <span className="font-medium text-gray-700">Shopping Cart</span>
          </nav>

          {/* Badge + Title + Continue Learning CTA */}
          <div className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-red-100 bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#A80D0D] shadow-2xs">
                <ShoppingBag className="h-3 w-3" />
                <span>YOUR LEARNING CART</span>
              </div>

              <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                Review your courses
              </h1>

              <p className="mt-2 max-w-2xl text-sm text-gray-500">
                Your selected courses are saved here. Review your order before
                moving to secure checkout.
              </p>
            </div>

            <Link
              to="/courses"
              className="inline-flex w-fit shrink-0 items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-xs font-semibold text-gray-700 shadow-2xs transition-colors hover:border-gray-300 hover:bg-gray-50"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Continue learning</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Main Cart Content */}
      <section className="w-full px-6 py-8 sm:px-8 lg:px-16 lg:py-10">
        <div className="mx-auto max-w-[1440px]">
          {cartItems.length === 0 ? (
            /* Empty Cart Card */
            <div className="flex min-h-[340px] flex-col items-center justify-center rounded-2xl border border-gray-200/80 bg-white px-6 py-16 text-center shadow-2xs">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-[#A80D0D]">
                <ShoppingBag className="h-5 w-5" />
              </div>

              <h2 className="mt-4 text-lg font-extrabold text-gray-900">
                Your cart is empty
              </h2>

              <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-gray-500 sm:text-sm">
                Discover a course that matches your goals and add it to your
                learning cart.
              </p>

              <Link
                to="/courses"
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#A80D0D] px-5 py-2.5 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#8A0A0A] sm:text-sm"
              >
                <span>Explore courses</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            /* Populated Cart Layout */
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-8">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between gap-4 rounded-2xl border border-gray-200 bg-white p-5 sm:flex-row sm:items-center"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-20 w-28 shrink-0 rounded-xl object-cover"
                      />
                      <div>
                        <span className="text-[11px] font-semibold text-[#A80D0D]">
                          {item.category}
                        </span>
                        <h3 className="text-base font-bold text-gray-900">
                          {item.title}
                        </h3>
                        <p className="text-xs text-gray-500">
                          By {item.instructor}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-4 sm:justify-end">
                      <span className="text-sm font-extrabold text-gray-900">
                        {item.price}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRemoveItem(item.id)}
                        aria-label={`Remove ${item.title}`}
                        className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-red-50 hover:text-[#A80D0D]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <aside className="h-fit rounded-2xl border border-gray-200 bg-white p-6 lg:col-span-4">
                <h2 className="text-base font-extrabold text-gray-900">
                  Order Summary
                </h2>
                <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4 text-sm">
                  <span className="text-gray-500">
                    Courses ({cartItems.length})
                  </span>
                  <span className="font-extrabold text-gray-900">
                    ₦75,000
                  </span>
                </div>
                <button
                  type="button"
                  className="mt-6 w-full rounded-lg bg-[#A80D0D] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#8A0A0A]"
                >
                  Proceed to checkout
                </button>
              </aside>
            </div>
          )}

          {/* 3-Column Trust Strip */}
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="flex items-center gap-3.5 rounded-2xl border border-gray-200/80 bg-white px-5 py-4 shadow-2xs">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-50 text-[#A80D0D]">
                <Lock className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-gray-900 sm:text-sm">
                  Secure checkout
                </h3>
                <p className="text-[11px] text-gray-500">
                  Protected payment experience
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 rounded-2xl border border-gray-200/80 bg-white px-5 py-4 shadow-2xs">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-50 text-[#A80D0D]">
                <BookOpen className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-gray-900 sm:text-sm">
                  Learn at your pace
                </h3>
                <p className="text-[11px] text-gray-500">
                  Access your courses after enrollment
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 rounded-2xl border border-gray-200/80 bg-white px-5 py-4 shadow-2xs">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-50 text-[#A80D0D]">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-gray-900 sm:text-sm">
                  Trusted payments
                </h3>
                <p className="text-[11px] text-gray-500">
                  Powered by secure payment infrastructure
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Floating "Ask SAGE" Chat Button */}
      <button
        type="button"
        className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 rounded-full bg-[#A80D0D] px-5 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-105 hover:bg-[#8A0A0A]"
      >
        <MessageSquare className="h-4 w-4" />
        <span>Ask SAGE</span>
      </button>
    </main>
  );
}