
import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { LockKeyhole, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { apiRequest } from '../services/api';

export default function ResetPassword() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const token = searchParams.get('token');

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!token) {
      setError('This password reset link is invalid or missing its token.');
      return;
    }

    if (password.length < 12 || password.length > 128) {
      setError('Your password must be between 12 and 128 characters.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Your passwords do not match.');
      return;
    }

    setLoading(true);

    try {
      apiRequest('/api/v1/auth/password-reset/complete', {
        method: 'POST',
        body: JSON.stringify({ token, password }),
      });

      setSuccess(true);
    } catch (err) {
      setError(
        err.message || 'Unable to reset your password. Please try again.',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen w-full flex-col justify-between bg-[#F7F8FA] px-6 py-6 sm:px-10 lg:px-16">
      <header className="mx-auto w-full max-w-[1280px]">
        <Link to="/" className="inline-flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#A80D0D]">
            <img
              src="/sage-logo.png"
              alt="SAGE Logo"
              className="h-9 w-9 object-contain"
            />
          </div>
          <div className="leading-tight">
            <p className="text-sm font-extrabold tracking-wide text-[#132247]">
              SAGE
            </p>
            <p className="text-[11px] font-medium text-gray-500">
              School Of Business &amp; Management
            </p>
          </div>
        </Link>
      </header>

      <main className="mx-auto my-10 w-full max-w-[460px]">
        <div className="overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-[0_14px_38px_-16px_rgba(15,23,42,0.1)]">
          <div className="h-1 w-full bg-[#A80D0D]" />

          <div className="px-7 py-9 text-center sm:px-10 sm:py-10">
            {success ? (
              <>
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                  <CheckCircle2 className="h-6 w-6" />
                </div>

                <h1 className="mt-5 text-2xl font-extrabold text-gray-900">
                  Password reset successful
                </h1>

                <p className="mt-3 text-sm leading-relaxed text-gray-500">
                  Your password has been updated. You can now sign in using
                  your new password.
                </p>

                <button
                  type="button"
                  onClick={() => navigate('/login')}
                  className="mt-7 w-full rounded-xl bg-[#A80D0D] py-3 text-sm font-bold text-white transition-colors hover:bg-[#8A0A0A]"
                >
                  Continue to Sign In
                </button>
              </>
            ) : (
              <>
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-[#A80D0D]">
                  <LockKeyhole className="h-5 w-5" />
                </div>

                <h1 className="mt-5 text-2xl font-extrabold text-gray-900">
                  Create a new password
                </h1>

                <p className="mt-2.5 text-sm leading-relaxed text-gray-500">
                  Choose a strong password you haven't used before.
                </p>

                <form onSubmit={handleSubmit} className="mt-7 text-left">
                  <label
                    htmlFor="newPassword"
                    className="block text-xs font-semibold text-gray-800"
                  >
                    New password
                  </label>

                  <input
                    id="newPassword"
                    type="password"
                    required
                    minLength={12}
                    maxLength={128}
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your new password"
                    disabled={loading}
                    className="mt-2 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-[#A80D0D] focus:ring-2 focus:ring-red-100 disabled:opacity-60"
                  />

                  <p className="mt-1.5 text-[11px] text-gray-400">
                    Use between 12 and 128 characters.
                  </p>

                  <label
                    htmlFor="confirmPassword"
                    className="mt-5 block text-xs font-semibold text-gray-800"
                  >
                    Confirm new password
                  </label>

                  <input
                    id="confirmPassword"
                    type="password"
                    required
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Enter your password again"
                    disabled={loading}
                    className="mt-2 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-[#A80D0D] focus:ring-2 focus:ring-red-100 disabled:opacity-60"
                  />

                  {error && (
                    <p className="mt-3 text-xs text-red-600" role="alert">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={loading || !token}
                    className="mt-6 w-full rounded-xl bg-[#A80D0D] py-3 text-sm font-bold text-white transition-colors hover:bg-[#8A0A0A] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {loading ? 'Updating password...' : 'Reset Password'}
                  </button>
                </form>

                <Link
                  to="/login"
                  className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-gray-900"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Back to sign in
                </Link>
              </>
            )}
          </div>
        </div>
      </main>

      <footer className="mx-auto w-full max-w-[1280px] text-center">
        <p className="text-[11px] text-gray-400">
          © 2026 SAGE LMS. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
