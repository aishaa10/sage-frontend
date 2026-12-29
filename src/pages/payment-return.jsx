
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { CheckCircle2, Clock, XCircle } from 'lucide-react';
import { apiRequest } from '../services/api';
import { useAuth } from '../context/use-auth';

export default function PaymentReturn() {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { accessToken, isAuthenticated, isLoading } = useAuth();

  const reference =
    searchParams.get('reference') || searchParams.get('trxref') || '';

  const [pollState, setPollState] = useState({
    status: 'checking',
    message: 'We are checking whether your payment has been confirmed.',
  });

  const timeoutRef = useRef(null);

  useEffect(() => {
    if (isLoading) return;

    if (!isAuthenticated || !accessToken) {
      navigate('/login', {
        replace: true,
        state: { from: `${location.pathname}${location.search}` },
      });
      return;
    }

    if (!reference) return;

    let cancelled = false;
    let attempts = 0;

    const scheduleNext = (fn) => {
      if (cancelled) return;
      timeoutRef.current = window.setTimeout(fn, 2000);
    };

    const checkPayment = async () => {
      try {
        const result = await apiRequest('/api/v1/learners/me/transactions', {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });

        if (cancelled) return;

        const payment = (result.transactions || []).find(
          (transaction) => transaction.reference === reference
        );

        if (payment?.status === 'SUCCEEDED') {
          setPollState({
            status: 'success',
            message:
              'Your payment has been confirmed. Your course enrollment is ready.',
          });
          return;
        }

        if (payment?.status === 'FAILED') {
          setPollState({
            status: 'failed',
            message:
              'This payment was not completed. You can return to your cart and try again.',
          });
          return;
        }

        attempts += 1;

        if (attempts >= 15) {
          setPollState({
            status: 'pending',
            message:
              'Your payment is still being confirmed. Please check your dashboard again shortly.',
          });
          return;
        }

        scheduleNext(checkPayment);
      } catch {
        if (cancelled) return;

        attempts += 1;

        if (attempts >= 15) {
          setPollState({
            status: 'pending',
            message:
              'We could not confirm your payment yet. Please check your dashboard shortly.',
          });
        } else {
          scheduleNext(checkPayment);
        }
      }
    };

    scheduleNext(() => {
      void checkPayment();
    });

    return () => {
      cancelled = true;
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    };
  }, [
    accessToken,
    isAuthenticated,
    isLoading,
    location.pathname,
    location.search,
    navigate,
    reference,
  ]);

  const status = reference ? pollState.status : 'unknown';
  const message = reference
    ? pollState.message
    : 'We could not find a payment reference.';

  const isSuccess = status === 'success';
  const isFailed = status === 'failed';

  const StatusIcon = isSuccess
    ? CheckCircle2
    : isFailed
      ? XCircle
      : Clock;

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F8F9FA] px-5 py-12">
      <div className="w-full max-w-lg rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm">
        <div
          className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full ${
            isSuccess
              ? 'bg-emerald-50 text-emerald-600'
              : isFailed
                ? 'bg-red-50 text-red-600'
                : 'bg-amber-50 text-amber-600'
          }`}
        >
          <StatusIcon className="h-8 w-8" />
        </div>

        <h1 className="mt-5 text-2xl font-extrabold text-gray-900">
          {isSuccess
            ? 'Payment confirmed!'
            : isFailed
              ? 'Payment unsuccessful'
              : status === 'checking'
                ? 'Confirming your payment'
                : 'Payment status pending'}
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-gray-500">
          {message}
        </p>

        {status === 'checking' && (
          <div className="mx-auto mt-5 h-1.5 w-40 overflow-hidden rounded-full bg-gray-100">
            <div className="h-full w-1/2 animate-pulse rounded-full bg-[#A80D0D]" />
          </div>
        )}

        <div className="mt-7 flex flex-col gap-3">
          {isSuccess ? (
            <Link
              to="/dashboard"
              className="rounded-xl bg-[#A80D0D] px-5 py-3 text-sm font-bold text-white hover:bg-[#8A0A0A]"
            >
              Go to my courses
            </Link>
          ) : isFailed ? (
            <Link
              to="/cart"
              className="rounded-xl bg-[#A80D0D] px-5 py-3 text-sm font-bold text-white hover:bg-[#8A0A0A]"
            >
              Return to cart
            </Link>
          ) : (
            <Link
              to="/dashboard"
              className="rounded-xl bg-[#132247] px-5 py-3 text-sm font-bold text-white hover:bg-[#1E3A8A]"
            >
              Check my dashboard
            </Link>
          )}

          <Link
            to="/"
            className="text-sm font-semibold text-gray-500 hover:text-gray-800"
          >
            Return to homepage
          </Link>
        </div>
      </div>
    </main>
  );
}