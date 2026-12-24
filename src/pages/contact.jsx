import { useState } from "react";
import { Link } from "react-router-dom";

const MAX_MESSAGE_LENGTH = 3000;

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "message" && value.length > MAX_MESSAGE_LENGTH) return;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setSubmitted(true);
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <main className="bg-white text-slate-900">
      {/* Hero */}
      <section className="mx-auto max-w-4xl px-6 pb-16 pt-20 text-center sm:px-8 lg:pt-24">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#A80D0D]">
          Contact Us
        </p>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          We&apos;d love to hear from you
        </h1>
        <div className="mx-auto mt-6 h-1 w-12 rounded-full bg-[#1E3A8A]" />
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
          Questions about a course, your account or working with us? Send a
          message and our team will get back to you.
        </p>
      </section>

      {/* Content */}
      <section className="mx-auto max-w-6xl px-6 pb-24 pt-6 sm:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Left Copy */}
          <div className="lg:col-span-5">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
              Get in touch
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              Use the form and we&apos;ll reply to the email address you
              provide. Check our{" "}
              <Link
                to="/faqs"
                className="font-semibold text-[#1E3A8A] hover:underline"
              >
                FAQs
              </Link>{" "}
              first, since your answer may already be there.
            </p>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-slate-800"
                  >
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-[#1E3A8A]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-slate-800"
                  >
                    Email address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-[#1E3A8A]"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-medium text-slate-800"
                >
                  Subject <span className="font-normal text-slate-400">(optional)</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-[#1E3A8A]"
                />
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-slate-800"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={6}
                  required
                  value={form.message}
                  onChange={handleChange}
                  className="mt-2 w-full resize-y rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-[#1E3A8A]"
                />
                <div className="mt-1.5 text-right text-xs text-slate-400">
                  {form.message.length}/{MAX_MESSAGE_LENGTH}
                </div>
              </div>

              {submitted && (
                <p className="mt-4 rounded-lg bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
                  Message received! Our team will get back to you shortly.
                </p>
              )}

              <div className="mt-6">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-lg bg-[#A80D0D] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#8A0A0A]"
                >
                  Send message
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
