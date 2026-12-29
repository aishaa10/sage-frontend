import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/use-auth';

export default function Login() {
  const navigate = useNavigate();
  const { login, resendVerificationEmail, error } = useAuth();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showResendVerification, setShowResendVerification] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [resendMessage, setResendMessage] = useState('');
  const [resendError, setResendError] = useState('');

  const handleResendVerification = async () => {
    if (!email.trim() || isResending) return;

    setIsResending(true);
    setResendMessage('');
    setResendError('');

    try {
      await resendVerificationEmail(email);

      setResendMessage(
        'Your request has been received. If your account needs verification, a new link will be sent.'
      );
    } catch (err) {
      setResendError(
        err.message || 'We could not process your request. Please try again.'
      );
    } finally {
      setIsResending(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);
    setShowResendVerification(false);
    setResendMessage('');
    setResendError('');

    try {
      const loggedInUser = await login(email, password);
      const returnTo = location.state?.from;

      if (returnTo) {
        navigate(returnTo, { replace: true });
      } else {
        const roles = loggedInUser?.roles || [];

        if (roles.includes('LEARNER')) {
          navigate('/dashboard', { replace: true });
        } else if (roles.includes('INSTRUCTOR')) {
          navigate('/instructor-dashboard', { replace: true });
        } else if (roles.includes('ADMIN')) {
          navigate('/admin-dashboard', { replace: true });
        } else {
          navigate('/', { replace: true });
        }
      }
    } catch (err) {
      console.error('Login failed:', err);
      setShowResendVerification(err?.code === 'EMAIL_NOT_VERIFIED');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen w-full flex-col justify-between bg-gradient-to-br from-[#F8F9FB] via-[#F7F8FC] to-[#F1F5FB] px-6 py-6 sm:px-10 lg:px-16">
      {/* Minimal Top Brand Header */}
      <header className="mx-auto w-full max-w-[1280px]">
        <Link
          to="/"
          className="inline-block text-sm font-extrabold tracking-wide text-[#A80D0D]"
        >
          SAGE LMS
        </Link>
      </header>

      {/* Center Split Card */}
      <main className="mx-auto my-8 w-full max-w-[1000px]">
        <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-[0_12px_40px_-15px_rgba(15,23,42,0.08)] md:grid-cols-12">
          {/* Left Form Column */}
          <div className="p-7 sm:p-10 lg:p-12 md:col-span-6">
            {/* Back Arrow */}
            <Link
              to="/"
              aria-label="Back to home"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-800"
            >
              <ArrowLeft className="h-4 w-4" />
            </Link>

            {/* Badge */}
            <div className="mt-5">
              <span className="inline-block rounded-md bg-red-50 px-2.5 py-1 text-[11px] font-semibold text-[#A80D0D]">
                Welcome back
              </span>
            </div>

            {/* Heading & Subtitle */}
            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-gray-900 sm:text-[28px]">
              Welcome Back
            </h1>

            <p className="mt-1.5 text-xs text-gray-500 sm:text-sm">
              Log in to continue your learning journey with SAGE LMS.
            </p>

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              {/* Email Field */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-xs font-semibold text-gray-800"
                >
                  Email address
                </label>

                <div className="relative mt-2">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    disabled={isSubmitting}
                    className="w-full rounded-xl border border-gray-200 bg-white py-2.5 pl-10 pr-4 text-sm text-gray-900 placeholder-gray-400 outline-none transition-colors focus:border-[#A80D0D] focus:ring-2 focus:ring-red-100 disabled:opacity-60"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div>
                <label
                  htmlFor="password"
                  className="block text-xs font-semibold text-gray-800"
                >
                  Password
                </label>

                <div className="relative mt-2">
                  <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    disabled={isSubmitting}
                    className="w-full rounded-xl border border-gray-200 bg-white py-2.5 pl-10 pr-10 text-sm text-gray-900 placeholder-gray-400 outline-none transition-colors focus:border-[#A80D0D] focus:ring-2 focus:ring-red-100 disabled:opacity-60"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 transition-colors hover:text-gray-600"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>

                <div className="mt-2.5 flex justify-end">
                  <Link
                    to="/forgot-password"
                    className="text-xs font-semibold text-[#132247] transition-colors hover:text-[#A80D0D]"
                  >
                    Forgot password?
                  </Link>
                </div>
              </div>

              {/* Email Verification Notice */}
              {showResendVerification && (
                <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
                  <p className="text-sm font-semibold text-amber-900">
                    Verify your email address
                  </p>

                  <p className="mt-1 text-xs leading-relaxed text-amber-800">
                    You need to verify your email before signing in. You can request a new verification link below.
                  </p>

                  <button
                    type="button"
                    onClick={handleResendVerification}
                    disabled={isResending || !email.trim()}
                    className="mt-3 rounded-lg bg-[#A80D0D] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#8A0A0A] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isResending ? 'Sending request...' : 'Resend verification email'}
                  </button>

                  {resendMessage && (
                    <p role="status" className="mt-3 text-xs text-green-700">
                      {resendMessage}
                    </p>
                  )}

                  {resendError && (
                    <p role="alert" className="mt-3 text-xs text-red-700">
                      {resendError}
                    </p>
                  )}
                </div>
              )}

              {/* Login Error */}
              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700"
                >
                  {error}
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-xl bg-[#A80D0D] py-3 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#8A0A0A] disabled:cursor-not-allowed disabled:opacity-60 sm:text-sm"
              >
                {isSubmitting ? 'Logging in...' : 'Log in'}
              </button>
            </form>

            {/* Divider */}
            <div className="relative my-6 flex items-center justify-center">
              <div className="w-full border-t border-gray-100" />

              <span className="whitespace-nowrap bg-white px-3 text-[10px] font-semibold uppercase tracking-wider text-gray-400">
                OR CONTINUE WITH
              </span>

              <div className="w-full border-t border-gray-100" />
            </div>

            {/* Social Login Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-xs font-semibold text-gray-700 transition-colors hover:bg-gray-50"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z" />
                  <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z" />
                  <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z" />
                  <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z" />
                </svg>
                <span>Google</span>
              </button>

              <button
                type="button"
                className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-xs font-semibold text-gray-700 transition-colors hover:bg-gray-50"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="#1877F2" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073Z" />
                </svg>
                <span>Facebook</span>
              </button>
            </div>

            {/* Footer Link */}
            <p className="mt-7 text-center text-xs text-gray-500">
              New to SAGE?{' '}
              <Link
                to="/get-started"
                className="font-bold text-[#132247] transition-colors hover:text-[#A80D0D]"
              >
                Create an account
              </Link>
            </p>
          </div>

          {/* Right Feature Image Column */}
          <div className="relative hidden min-h-[540px] bg-gray-200 md:col-span-6 md:block">
            <img
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=80"
              alt="Student learning on laptop"
              className="h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

            <div className="absolute bottom-8 left-8 right-8 text-white">
              <h2 className="text-xl font-extrabold tracking-tight">
                Learn without limits
              </h2>

              <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-gray-200">
                Courses built by industry experts, at your own pace.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Minimal Bottom Copyright */}
      <footer className="mx-auto w-full max-w-[1280px] text-center">
        <p className="text-[11px] text-gray-400">
          © 2026 SAGE LMS. All rights reserved.
        </p>
      </footer>
    </div>
  );
}