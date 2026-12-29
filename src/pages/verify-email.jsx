
import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Mail, CheckCircle, AlertCircle } from 'lucide-react';
import { apiRequest } from '../services/api';

export default function VerifyEmail() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');

  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('');
  const [email, setEmail] = useState('');
  const [resendStatus, setResendStatus] = useState('idle');
  const [resendMessage, setResendMessage] = useState('');
  const [resendToken, setResendToken] = useState('');

  const handleVerification = async () => {
    if (!token || status === 'loading') return;

    setStatus('loading');
    setMessage('');

    try {
      const response = await apiRequest('/api/v1/auth/verify-email', {
        method: 'POST',
        body: JSON.stringify({ token }),
      });

      setStatus('success');
      setMessage(
        response?.message || 'Your email has been verified successfully.'
      );
    } catch (err) {
      setStatus('error');
      setMessage(err.message || 'Verification failed. Please try again.');
    }
  };

  const handleResend = async (event) => {
    event.preventDefault();

    if (!email.trim() || resendStatus === 'loading') return;

    setResendStatus('loading');
    setResendMessage('');
    setResendToken('');

    try {
      const response = await apiRequest(
        '/api/v1/auth/verification/resend',
        {
          method: 'POST',
          body: JSON.stringify({ email }),
        }
      );

      setResendStatus('success');
      setResendMessage(
        response?.message || 'If an unverified account exists, a verification link will be sent.'
      );

      if (import.meta.env.DEV && response?.verificationToken) {
        setResendToken(response.verificationToken);
      }
    } catch (err) {
      setResendStatus('error');
      setResendMessage(
        err.message || 'Unable to resend the verification email. Please try again.'
      );
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#F8F9FB] via-[#F7F8FC] to-[#F1F5FB] px-6 py-10">
      <div className="w-full max-w-md rounded-3xl border border-gray-100 bg-white p-8 text-center shadow-lg sm:p-10">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-50">
          {status === 'success' ? (
            <CheckCircle className="h-7 w-7 text-green-600" />
          ) : status === 'error' || !token ? (
            <AlertCircle className="h-7 w-7 text-red-600" />
          ) : (
            <Mail className="h-7 w-7 text-[#A80D0D]" />
          )}
        </div>

        <h1 className="mt-6 text-2xl font-extrabold text-gray-900">
          {status === 'success'
            ? 'Email verified!'
            : status === 'error' || !token
              ? 'Verification unsuccessful'
              : 'Verify your email'}
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-gray-500">
          {!token
            ? 'No verification token was found. Please use the link sent to your email.'
            : message ||
              'Click the button below to verify your email address and activate your SAGE account.'}
        </p>

        {status === 'idle' && token && (
          <button
            type="button"
            onClick={handleVerification}
            className="mt-7 w-full rounded-xl bg-[#A80D0D] py-3 text-sm font-bold text-white transition-colors hover:bg-[#8A0A0A]"
          >
            Verify Email
          </button>
        )}

        {status === 'loading' && (
          <p className="mt-7 text-sm font-semibold text-[#132247]">
            Verifying your email...
          </p>
        )}

        {status === 'success' && (
          <Link
            to="/login"
            className="mt-7 inline-block w-full rounded-xl bg-[#A80D0D] py-3 text-sm font-bold text-white transition-colors hover:bg-[#8A0A0A]"
          >
            Continue to Login
          </Link>
        )}

        {status !== 'success' && (
          <div className="mt-8 border-t border-gray-100 pt-6 text-left">
            <h2 className="text-base font-bold text-gray-900">
              Didn't receive a verification email?
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Enter your account email address and we'll try sending another link.
            </p>

            <form onSubmit={handleResend} className="mt-4">
              <label
                htmlFor="verification-email"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Email address
              </label>

              <input
                id="verification-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                required
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#A80D0D]"
              />

              <button
                type="submit"
                disabled={resendStatus === 'loading'}
                className="mt-3 w-full rounded-xl border border-[#A80D0D] py-3 text-sm font-bold text-[#A80D0D] transition-colors hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {resendStatus === 'loading'
                  ? 'Sending...'
                  : 'Resend Verification Email'}
              </button>
            </form>

            {resendMessage && (
              <p
                className={`mt-3 text-sm ${
                  resendStatus === 'error' ? 'text-red-600' : 'text-green-700'
                }`}
              >
                {resendMessage}
              </p>
            )}

            {resendToken && (
              <Link
                to={`/verify-email?token=${encodeURIComponent(resendToken)}`}
                className="mt-3 inline-block text-sm font-bold text-[#A80D0D] underline"
              >
                Open development verification link
              </Link>
            )}
          </div>
        )}

        <Link
          to="/login"
          className="mt-6 inline-block text-sm font-bold text-[#132247] hover:text-[#A80D0D]"
        >
          Back to Login
        </Link>
      </div>
    </div>
  );
}
