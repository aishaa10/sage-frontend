import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronDown, ChevronUp } from "lucide-react";

const faqs = [
  {
    id: "enrol",
    question: "How do I enrol in a course?",
    answer:
      "Open any course, add it to your cart and check out. Once your payment is confirmed, the course appears in your student dashboard and you can start learning straight away.",
  },
  {
    id: "payment-methods",
    question: "Which payment methods can I use?",
    answer:
      "You can pay online at checkout or choose bank transfer. Bank transfers are confirmed by our team before the course is unlocked, so allow a little extra time for those.",
  },
  {
    id: "browse-without-account",
    question: "Do I need an account to browse courses?",
    answer:
      "No. You can browse courses, read what they cover and see the prices without signing in. You'll need a free account to enrol and track your progress.",
  },
  {
    id: "own-pace",
    question: "Can I learn at my own pace?",
    answer:
      "Yes. Lessons are available whenever you're ready, on any device, and your dashboard remembers which lessons you've completed so you can continue where you stopped.",
  },
  {
    id: "certificates",
    question: "How do certificates work?",
    answer:
      "When you complete every lesson in a course, you can download a certificate from your dashboard. Each certificate carries a code that anyone can check on our verification page.",
  },
  {
    id: "verify-certificate",
    question: "How can someone verify my certificate?",
    answer:
      "Share your certificate code with them and ask them to enter it on the Verify page. They'll see whether the certificate is genuine and who it was issued to.",
    link: {
      label: "Go to certificate verification",
      to: "/verify",
    },
  },
  {
    id: "forgot-password",
    question: "I forgot my password. What should I do?",
    answer:
      'Use the "Forgot password" link on the login page and enter your email address. We\'ll send you a link to choose a new password.',
    link: {
      label: "Reset my password",
      to: "/forgot-password",
    },
  },
  {
    id: "teach-on-sage",
    question: "How can I teach on SAGE?",
    answer:
      "Create an account and submit an instructor application. Our team reviews every application, and approved instructors can build and publish their own courses.",
    link: {
      label: "Apply to become an instructor",
      to: "/teach",
    },
  },
];

export default function FaqsPage() {
  const [openId, setOpenId] = useState(faqs[0].id);

  const toggleFaq = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <main className="bg-white text-slate-900">
      {/* Hero */}
      <section className="mx-auto max-w-4xl px-6 pb-14 pt-20 text-center sm:px-8 lg:pt-24">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#A80D0D]">
          FAQS
        </p>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          Frequently asked questions
        </h1>
        <div className="mx-auto mt-6 h-1 w-12 rounded-full bg-[#1E3A8A]" />
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
          Quick answers about enrolling, paying, learning and certificates.
        </p>
      </section>

      {/* Accordion List */}
      <section className="mx-auto max-w-3xl px-6 pb-16 sm:px-8">
        <div className="space-y-3.5">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow hover:shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(faq.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="text-sm font-bold text-slate-900 sm:text-base">
                    {faq.question}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="h-4 w-4 shrink-0 text-[#A80D0D]" />
                  ) : (
                    <ChevronDown className="h-4 w-4 shrink-0 text-slate-400" />
                  )}
                </button>

                {isOpen && (
                  <div className="border-t border-slate-100 px-6 pb-5 pt-4 text-sm leading-relaxed text-slate-600">
                    <p>{faq.answer}</p>
                    {faq.link && (
                      <Link
                        to={faq.link.to}
                        className="mt-3 inline-block text-sm font-semibold text-[#A80D0D] hover:underline"
                      >
                        {faq.link.label}
                      </Link>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="mx-auto max-w-6xl px-6 pb-20 pt-4 sm:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-[#A80D0D] via-[#8F0B0B] to-[#6E0707] px-8 py-14 text-center text-white shadow-lg sm:px-12">
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            Can&apos;t find your answer?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-red-100 sm:text-base">
            Send us a message and we&apos;ll help you out.
          </p>
          <div className="mt-8">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-bold text-[#A80D0D] transition-colors hover:bg-red-50"
            >
              Contact us
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}