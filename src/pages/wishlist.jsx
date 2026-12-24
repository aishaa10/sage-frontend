import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Heart } from "lucide-react";

export default function WishlistPage({ wishlistItems = [] }) {
  return (
    <main className="min-h-[70vh] bg-white text-slate-900">
      <div className="mx-auto max-w-6xl px-6 py-12 sm:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs text-slate-500"
        >
          <Link to="/courses" className="hover:text-slate-900">
            Courses
          </Link>
          <span>›</span>
          <span className="font-medium text-slate-700">Wishlist</span>
        </nav>

        {/* Header Row */}
        <div className="mt-5 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#A80D0D]">
              <Heart className="h-3 w-3" />
              Saved for later
            </span>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              My wishlist
            </h1>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Courses you&apos;ve saved are kept here. Move one to your cart
              when you&apos;re ready to enroll.
            </p>
          </div>

          <Link
            to="/courses"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
          >
            <ArrowLeft className="h-4 w-4" />
            Continue browsing
          </Link>
        </div>

        {/* Empty State */}
        {wishlistItems.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-slate-200 bg-white px-6 py-20 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-[#A80D0D]">
              <Heart className="h-5 w-5" />
            </div>
            <h2 className="mt-5 text-lg font-bold text-slate-900">
              Your wishlist is empty
            </h2>
            <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-slate-600">
              Tap the heart on any course to save it here and come back to it
              later.
            </p>
            <div className="mt-8">
              <Link
                to="/courses"
                className="inline-flex items-center gap-2 rounded-lg bg-[#A80D0D] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#8A0A0A]"
              >
                Explore courses
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {/* Render saved wishlist cards here once wired */}
          </div>
        )}
      </div>
    </main>
  );
}
