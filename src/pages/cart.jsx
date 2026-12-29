import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ShoppingBag,
  Lock,
  BookOpen,
  ShieldCheck,
  Trash2,
  CheckCircle2,
  Clock,
  Infinity as InfinityIcon,
  MessageSquare,
} from 'lucide-react';
import { useCart } from '../context/use-cart';
import { useAuth } from '../context/use-auth';
import { apiRequest } from '../services/api';

export default function Cart() {
  const navigate = useNavigate();
  const { cartItems, removeFromCart, coursePriceTotal } = useCart();
  const [coupon, setCoupon] = useState('');
  const { isAuthenticated, accessToken } = useAuth();

const [checkingOutId, setCheckingOutId] = useState(null);
const [checkoutError, setCheckoutError] = useState('');

  const toNumber = (value) => {
    if (typeof value === 'number') return Number.isNaN(value) ? 0 : value;
    if (typeof value === 'string') {
      const parsed = Number(value.replace(/[^0-9.]/g, ''));
      return Number.isNaN(parsed) ? 0 : parsed;
    }
    return 0;
  };

  const safeSubtotal = toNumber(coursePriceTotal);
  const savings = 0;
  const finalTotal = Math.max(0, safeSubtotal - savings);

  const formatNaira = (amount) => `₦${toNumber(amount).toLocaleString('en-NG')}`;
  const handleCheckout = async (course) => {
  if (!isAuthenticated || !accessToken) {
    navigate('/login', {
      state: { from: '/cart' },
    });
    return;
  }

  try {
    setCheckingOutId(course.id);
    setCheckoutError('');

    const response = await apiRequest(
      `/api/v1/courses/${course.id}/checkout`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'idempotency-key': crypto.randomUUID(),
        },
      }
    );

    const checkoutUrl = response.payment?.checkoutUrl;

    if (!checkoutUrl) {
      throw new Error('The payment provider did not return a checkout link.');
    }

    window.location.assign(checkoutUrl);
  } catch (error) {
    if (error.status === 503 || error.code === 'PAYMENT_UNAVAILABLE') {
      setCheckoutError(
        'Online payments are not configured yet. Please try again later.'
      );
    } else if (error.code === 'ALREADY_ENROLLED') {
      setCheckoutError(
        'You are already enrolled in this course. Check your dashboard.'
      );
    } else if (error.code === 'PAYMENT_EMAIL_INVALID') {
      setCheckoutError(
        'Your account email could not be accepted by the payment provider.'
      );
    } else {
      setCheckoutError(
        error.message || 'Unable to start checkout. Please try again.'
      );
    }

    setCheckingOutId(null);
  }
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
              <div className="lg:col-span-8">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <h2 className="text-base font-extrabold text-gray-900">
                      {cartItems.length}{' '}
                      {cartItems.length === 1 ? 'course' : 'courses'} in your
                      cart
                    </h2>
                    <p className="text-xs text-gray-500">Ready when you are.</p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-600">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    <span>Secure checkout</span>
                  </span>
                </div>

                <div className="space-y-4">
                  {cartItems.map((item) => {
                    const displayPrice =
                      typeof item.price === 'number'
                        ? item.isFree || item.price === 0
                          ? 'Free'
                          : formatNaira(item.price)
                        : item.price || 'Free';

                    return (
                      <div
                        key={item.id}
                        className="flex items-start justify-between gap-4 rounded-2xl border border-gray-200 bg-white p-4 shadow-2xs sm:p-5"
                      >
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="h-24 w-36 shrink-0 rounded-xl object-cover"
                          />

                          <div>
                            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
                              {item.category}
                            </span>
                            <h3 className="mt-0.5 text-base font-extrabold text-gray-900">
                              {item.title}
                            </h3>
                            <p className="text-xs text-gray-500">
                              {item.instructor}
                            </p>

                            <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-gray-500">
                              <span className="inline-flex items-center gap-1">
                                <BookOpen className="h-3.5 w-3.5 text-gray-400" />
                                Structured lessons
                              </span>
                              <span className="inline-flex items-center gap-1">
                                <Clock className="h-3.5 w-3.5 text-gray-400" />
                                {item.duration || '12 Weeks'}
                              </span>
                              <span className="inline-flex items-center gap-1">
                                <InfinityIcon className="h-3.5 w-3.5 text-gray-400" />
                                Lifetime access
                              </span>
                            </div>

                            <p className="mt-2.5 text-sm font-extrabold text-gray-900">
                              {displayPrice}
                            </p>
                            {Number(item.numericPrice ?? item.price) > 0 && (
  <button
    type="button"
    onClick={() => handleCheckout(item)}
    disabled={checkingOutId !== null}
    className="mt-3 inline-flex items-center gap-2 rounded-lg bg-[#A80D0D] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#8A0A0A] disabled:cursor-not-allowed disabled:opacity-60"
  >
    {checkingOutId === item.id ? 'Starting checkout...' : 'Checkout this course'}
    <ArrowRight className="h-3.5 w-3.5" />
  </button>
)}
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          aria-label={`Remove ${item.title}`}
                          className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-red-50 hover:text-[#A80D0D]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              <aside className="h-fit overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xs lg:col-span-4">
                <div className="bg-gradient-to-r from-[#132247] to-[#1E3A8A] px-6 py-5 text-white">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-blue-200">
                    ORDER SUMMARY
                  </p>
                  <h2 className="mt-1 text-xl font-extrabold">
                    Complete your enrollment
                  </h2>
                  <p className="mt-1 text-xs text-blue-100/85">
                    Secure payment. Instant access after confirmation.
                  </p>
                </div>

                <div className="p-6">
                  <div className="space-y-3 text-xs sm:text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-500">Course price</span>
                      <span className="font-bold text-gray-900">
                        {formatNaira(coursePriceTotal)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-gray-500">
                        <span>🏷</span>
                        <span>Course savings</span>
                      </span>
                      <span className="font-bold text-emerald-600">
                        -{formatNaira(savings)}
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 border-t border-gray-100 pt-4">
                    <label
                      htmlFor="couponCode"
                      className="block text-xs font-semibold text-gray-700"
                    >
                      Coupon code
                    </label>
                    <div className="mt-2 flex gap-2">
                      <input
                        id="couponCode"
                        type="text"
                        value={coupon}
                        onChange={(e) => setCoupon(e.target.value)}
                        placeholder="Enter code"
                        className="w-full rounded-lg border border-gray-200 px-3 py-2 text-xs text-gray-900 placeholder-gray-400 outline-none focus:border-[#132247]"
                      />
                      <button
                        type="button"
                        className="rounded-lg border border-gray-200 bg-gray-50 px-4 py-2 text-xs font-semibold text-gray-700 transition-colors hover:bg-gray-100"
                      >
                        Apply
                      </button>
                    </div>
                  </div>

                  <div className="mt-5 flex items-baseline justify-between border-t border-gray-100 pt-4">
                    <span className="text-xs font-medium text-gray-500">
                      Total
                    </span>
                    <span className="text-2xl font-extrabold text-gray-900">
                      {formatNaira(finalTotal)}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => navigate('/login', { state: { from: '/cart' } })}
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#A80D0D] py-3.5 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#8A0A0A] sm:text-sm"
                  >
                    {checkoutError && (
  <div
    role="alert"
    className="mt-4 rounded-xl border border-red-200 bg-red-50 px-3 py-3 text-xs text-red-700"
  >
    {checkoutError}
  </div>
)}
                    <span>Proceed to checkout</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <div className="mt-4 flex items-start gap-2 rounded-xl bg-gray-50 p-3 text-[11px] text-gray-500">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>
                      Your payment is processed securely. We never store your
                      card details on SAGE.
                    </span>
                  </div>
                </div>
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