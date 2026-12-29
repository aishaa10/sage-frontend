import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, User, Mail, Lock, Eye, EyeOff, Check } from 'lucide-react';
import { useAuth } from '../context/use-auth';

export default function Signup() {
  const { signup, resendVerificationEmail, error } = useAuth();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [registeredEmail, setRegisteredEmail] = useState('');
const [emailSent, setEmailSent] = useState(false);
const [isResending, setIsResending] = useState(false);
const [resendMessage, setResendMessage] = useState('');
const [resendError, setResendError] = useState('');

const handleResendVerification = async () => {
  if (!registeredEmail || isResending) return;

  setIsResending(true);
  setResendMessage('');
  setResendError('');

  try {
    await resendVerificationEmail(registeredEmail);

    setResendMessage(
      'Your request has been received. If your account still needs verification, a new link will be sent. Please check your inbox and spam folder.'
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

  if (!agreed || isSubmitting) return;

  setIsSubmitting(true);

  try {
    const response = await signup(
      fullName.trim(),
      email.trim(),
      password
    );

    setRegisteredEmail(email.trim());
    setEmailSent(response?.emailSent === true);
  } catch (err) {
    console.error('Signup failed:', err);
  } finally {
    setIsSubmitting(false);
  }
};

if (registeredEmail) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#F8F9FB] via-[#F7F8FC] to-[#F1F5FB] px-6 py-10">
      <div className="w-full max-w-md rounded-3xl border border-gray-100 bg-white p-8 text-center shadow-lg sm:p-10">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-50">
          <Mail className="h-7 w-7 text-[#A80D0D]" />
        </div>

        <h1 className="mt-6 text-2xl font-extrabold text-gray-900">
          {emailSent ? 'Check your email' : 'Account created'}
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-gray-500">
          {emailSent
            ? 'We have sent a verification link to:'
            : 'Your account has been created, but we could not send the verification email right now.'}
        </p>

        <p className="mt-3 break-all font-semibold text-[#132247]">
          {registeredEmail}
        </p>

        {emailSent && (
          <p className="mt-4 text-sm leading-relaxed text-gray-500">
            Please open the email and click the verification link to activate
            your account. You will then be able to sign in.
          </p>
        )}

        <button
  type="button"
  onClick={handleResendVerification}
  disabled={isResending}
  className="mt-5 w-full rounded-xl border border-[#A80D0D] py-3 text-sm font-bold text-[#A80D0D] transition-colors hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
>
  {isResending ? 'Sending request...' : 'Resend verification email'}
</button>

{resendMessage && (
  <p
    role="status"
    className="mt-3 rounded-xl bg-green-50 px-4 py-3 text-xs leading-relaxed text-green-700"
  >
    {resendMessage}
  </p>
)}

{resendError && (
  <p
    role="alert"
    className="mt-3 rounded-xl bg-red-50 px-4 py-3 text-xs text-red-700"
  >
    {resendError}
  </p>
)}

        <Link
          to="/login"
          className="mt-7 inline-block w-full rounded-xl bg-[#A80D0D] py-3 text-sm font-bold text-white transition-colors hover:bg-[#8A0A0A]"
        >
          Go to Login
        </Link>
      </div>
    </div>
  );
}
  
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
              <span className="inline-block rounded-md bg-blue-50/80 px-2.5 py-1 text-[11px] font-semibold text-[#132247]">
                Get started
              </span>
            </div>

            {/* Heading & Subtitle */}
            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-gray-900 sm:text-[28px]">
              Create Your Account
            </h1>
            <p className="mt-1.5 text-xs leading-relaxed text-gray-500 sm:text-sm">
              Join SAGE and start building your skills with practical,
              expert-led courses.
            </p>

            {/* Registration Form */}
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {/* Full Name Field */}
              <div>
                <label
                  htmlFor="fullName"
                  className="block text-xs font-semibold text-gray-800"
                >
                  Full name
                </label>
                <div className="relative mt-2">
                  <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <input
                    id="fullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    disabled={isSubmitting}
                    className="w-full rounded-xl border border-gray-200 bg-white py-2.5 pl-10 pr-4 text-sm text-gray-900 placeholder-gray-400 outline-none transition-colors focus:border-[#A80D0D] focus:ring-2 focus:ring-red-100"
                  />
                </div>
              </div>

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
                    className="w-full rounded-xl border border-gray-200 bg-white py-2.5 pl-10 pr-4 text-sm text-gray-900 placeholder-gray-400 outline-none transition-colors focus:border-[#A80D0D] focus:ring-2 focus:ring-red-100"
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
  minLength={12}
  maxLength={128}
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  placeholder="Create a strong password"
  disabled={isSubmitting}
  className="w-full rounded-xl border border-gray-200 bg-white py-2.5 pl-10 pr-10 text-sm text-gray-900 placeholder-gray-400 outline-none transition-colors focus:border-[#A80D0D] focus:ring-2 focus:ring-red-100"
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
              </div>

              {/* Terms & Conditions Box */}
              <div className="rounded-xl border border-gray-100 bg-gray-50/70 p-3.5">
                <label className="flex cursor-pointer items-start gap-3">
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={agreed}
                    onClick={() => setAgreed((prev) => !prev)}
                    className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      agreed
                        ? 'border-[#A80D0D] bg-[#A80D0D] text-white'
                        : 'border-gray-300 bg-white'
                    }`}
                  >
                    {agreed && <Check className="h-2.5 w-2.5 stroke-[3]" />}
                  </button>
                  <span className="text-[11px] leading-relaxed text-gray-500">
                    I agree with{' '}
                    <Link
                      to="/terms"
                      className="font-bold text-[#132247] hover:underline"
                    >
                      Terms &amp; Conditions
                    </Link>{' '}
                    and understand that my account will be subject to the SAGE
                    LMS policies.
                  </span>
                </label>
              </div>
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
  disabled={!agreed || isSubmitting}
  className="mt-2 w-full rounded-xl bg-[#A80D0D] py-3 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#8A0A0A] disabled:cursor-not-allowed disabled:opacity-60 sm:text-sm"
>
  {isSubmitting ? 'Creating account...' : 'Create Account'}
</button>
            </form>

            {/* Footer Link */}
            <p className="mt-7 text-center text-xs text-gray-500">
              Already have an account?{' '}
              <Link
                to="/login"
                className="font-bold text-[#132247] transition-colors hover:text-[#A80D0D]"
              >
                Log in
              </Link>
            </p>
          </div>

          {/* Right Feature Image Column */}
          <div className="relative hidden min-h-[560px] bg-gray-200 md:col-span-6 md:block">
            <img
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=80"
              alt="Student learning on laptop"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-8 left-8 right-8 text-white">
              <h2 className="text-xl font-extrabold tracking-tight">
                Join the community
              </h2>
              <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-gray-200">
                Thousands of learners building their future with SAGE.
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