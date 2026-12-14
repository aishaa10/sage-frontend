import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Mail,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    // Connect to your password-reset API endpoint here
  };

  const handleTryAnotherEmail = () => {
    setSubmitted(false);
    setEmail('');
  };

  return (
    <div className="flex min-h-screen w-full flex-col justify-between bg-[#F7F8FA] px-6 py-6 sm:px-10 lg:px-16">
      {/* Top Brand Header */}
      <header className="mx-auto w-full max-w-[1280px]">
        <Link to="/" className="inline-flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#A80D0D] text-white shadow-2xs">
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

      {/* Centered Card */}
      <main className="mx-auto my-10 w-full max-w-[460px]">
        <div className="overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-[0_14px_38px_-16px_rgba(15,23,42,0.1)]">
          {/* Top Crimson Accent Line */}
          <div className="h-1 w-full bg-[#A80D0D]" />

          <div className="px-7 py-9 text-center sm:px-10 sm:py-10">
            {submitted ? (
              <>
                {/* Green Checkmark Icon Badge */}
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200/80">
                  <CheckCircle2 className="h-5 w-5" />
                </div>

                <h1 className="mt-5 text-2xl font-extrabold tracking-tight text-gray-900">
                  Check your email
                </h1>

                <p className="mt-2.5 text-xs leading-relaxed text-gray-500 sm:text-sm">
                  If an account exists for{' '}
                  <span className="font-bold text-gray-800">{email}</span>, a
                  password reset link has been sent. Check your inbox and spam
                  folder.
                </p>

                {/* Didn't Receive Email Callout Box */}
                <div className="mt-6 flex items-start gap-3 rounded-xl border border-gray-200/80 bg-[#F8F9FB] px-4 py-3.5 text-left">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#132247]" />
                  <div>
                    <h2 className="text-xs font-bold text-gray-900">
                      Didn&apos;t receive the email?
                    </h2>
                    <p className="mt-1 text-[11px] leading-relaxed text-gray-500">
                      Check your spam or junk folder. The reset link may take a
                      few moments to arrive.
                    </p>
                  </div>
                </div>

                {/* Back to Sign In Button */}
                <Link
                  to="/login"
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white py-3 text-xs font-bold text-gray-800 transition-colors hover:bg-gray-50 sm:text-sm"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Back to Sign In</span>
                </Link>

                {/* Try Another Email Link */}
                <button
                  type="button"
                  onClick={handleTryAnotherEmail}
                  className="mt-4 inline-block text-xs font-semibold text-[#132247] transition-colors hover:text-[#A80D0D]"
                >
                  Try another email address
                </button>
              </>
            ) : (
              <>
                {/* Mail Icon Badge */}
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-[#A80D0D]">
                  <Mail className="h-5 w-5" />
                </div>

                <h1 className="mt-5 text-2xl font-extrabold tracking-tight text-gray-900">
                  Forgot your password?
                </h1>

                <p className="mt-2.5 text-xs leading-relaxed text-gray-500 sm:text-sm">
                  No worries. Enter the email address associated with your SAGE
                  account and we&apos;ll send you a link to reset your password.
                </p>

                <form onSubmit={handleSubmit} className="mt-7 text-left">
                  <label
                    htmlFor="resetEmail"
                    className="block text-xs font-semibold text-gray-800"
                  >
                    Email address
                  </label>

                  <div className="relative mt-2">
                    <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                    <input
                      id="resetEmail"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-gray-200 bg-white py-2.5 pl-10 pr-4 text-sm text-gray-900 placeholder-gray-400 outline-none transition-colors focus:border-[#A80D0D] focus:ring-2 focus:ring-red-100"
                    />
                  </div>

                  <button
                    type="submit"
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#A80D0D] py-3 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#8A0A0A] sm:text-sm"
                  >
                    <span>Send Reset Link</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>

                {/* Security Notice Box */}
                <div className="mt-5 flex items-center gap-2.5 rounded-xl bg-gray-50 px-4 py-3 text-left">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-gray-400" />
                  <p className="text-[11px] leading-snug text-gray-400">
                    For your security, we won&apos;t reveal whether an account
                    exists with the email address you entered.
                  </p>
                </div>

                {/* Back to Sign In */}
                <div className="mt-6">
                  <Link
                    to="/login"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 transition-colors hover:text-gray-900"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>Back to sign in</span>
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      </main>

      {/* Bottom Copyright */}
      <footer className="mx-auto w-full max-w-[1280px] text-center">
        <p className="text-[11px] text-gray-400">
          © 2026 SAGE LMS. All rights reserved.
        </p>
      </footer>
    </div>
  );
}