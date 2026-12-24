import { Link } from "react-router-dom";
import { ArrowRight, Briefcase, Heart, Sprout, Users } from "lucide-react";

const perks = [
  {
    icon: Heart,
    iconBg: "bg-red-50 text-[#A80D0D]",
    title: "Work that matters",
    description:
      "Help working professionals build skills that change their careers.",
  },
  {
    icon: Sprout,
    iconBg: "bg-emerald-50 text-emerald-600",
    title: "Room to grow",
    description:
      "Take ownership early and learn across teaching, product and operations.",
  },
  {
    icon: Users,
    iconBg: "bg-blue-50 text-[#1E3A8A]",
    title: "A supportive team",
    description:
      "Small teams, direct feedback and people who share what they know.",
  },
];

export default function CareersPage() {
  return (
    <main className="bg-white text-slate-900">
      {/* Hero */}
      <section className="mx-auto max-w-4xl px-6 pb-20 pt-20 text-center sm:px-8 lg:pt-24">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#A80D0D]">
          Careers
        </p>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          Help us make practical business education accessible
        </h1>
        <div className="mx-auto mt-6 h-1 w-12 rounded-full bg-[#1E3A8A]" />
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
          We&apos;re building a platform that helps professionals learn faster.
          If that sounds like your kind of work, we&apos;d like to hear from
          you.
        </p>
      </section>

      {/* Why work with SAGE */}
      <section className="mx-auto max-w-6xl px-6 py-12 sm:px-8">
        <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">
          Why work with SAGE
        </h2>

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {perks.map(({ icon: Icon, iconBg, title, description }) => (
            <div key={title} className="flex items-start gap-4">
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${iconBg}`}
              >
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Open positions */}
      <section className="mx-auto max-w-4xl px-6 py-16 sm:px-8">
        <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">
          Open positions
        </h2>

        <div className="mt-8 rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center shadow-sm sm:px-10">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-[#A80D0D]">
            <Briefcase className="h-5 w-5" />
          </div>
          <h3 className="mt-5 text-lg font-bold text-slate-900">
            We don&apos;t have any open roles right now
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">
            New positions are posted here as soon as they open. You can still
            introduce yourself, and we&apos;ll keep your details in mind.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center rounded-lg bg-[#A80D0D] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#8A0A0A]"
            >
              Introduce yourself
            </Link>
            <Link
              to="/teach"
              className="inline-flex items-center rounded-lg border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
            >
              Teach on SAGE
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="mx-auto max-w-6xl px-6 pb-20 pt-6 sm:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-[#A80D0D] via-[#8F0B0B] to-[#6E0707] px-8 py-14 text-center text-white shadow-lg sm:px-12">
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            Not sure where you&apos;d fit?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-red-100 sm:text-base">
            Tell us about your experience and what you&apos;d like to work on.
          </p>
          <div className="mt-8">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-bold text-[#A80D0D] transition-colors hover:bg-red-50"
            >
              Get in touch
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}