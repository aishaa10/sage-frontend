import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Target,
  Users,
} from "lucide-react";

const checklist = [
  "Structured, career-focused courses",
  "Progress tracking from your dashboard",
  "Assignments with instructor feedback",
  "Certificates you can verify online",
];

const values = [
  {
    icon: Target,
    iconBg: "bg-red-50 text-[#A80D0D]",
    title: "Practical first",
    description:
      "Every course is built around skills you can use at work the following week.",
  },
  {
    icon: Users,
    iconBg: "bg-blue-50 text-[#1E3A8A]",
    title: "Taught by practitioners",
    description:
      "Our instructors teach from real business experience, not just theory.",
  },
  {
    icon: Clock,
    iconBg: "bg-amber-50 text-amber-600",
    title: "Built around your schedule",
    description:
      "Learn on any device and pick up exactly where you stopped.",
  },
  {
    icon: Award,
    iconBg: "bg-emerald-50 text-emerald-600",
    title: "Proof of what you learned",
    description:
      "Finish a course and earn a certificate that anyone can verify online.",
  },
];

const steps = [
  {
    number: "1",
    title: "Find your course",
    description:
      "Browse the catalogue by category and level, and read what each course covers before you enrol.",
  },
  {
    number: "2",
    title: "Learn at your own pace",
    description:
      "Work through video lessons, readings and assignments. Your dashboard tracks every lesson you complete.",
  },
  {
    number: "3",
    title: "Earn your certificate",
    description:
      "Complete the course and download a certificate. Employers can check it on our verification page.",
  },
];

export default function AboutPage() {
  return (
    <main className="bg-white text-slate-900">
      {/* Hero */}
      <section className="mx-auto max-w-4xl px-6 pb-20 pt-20 text-center sm:px-8 lg:pt-24">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#A80D0D]">
          About the Platform
        </p>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          Business education that fits around your working life
        </h1>
        <div className="mx-auto mt-6 h-1 w-12 rounded-full bg-[#1E3A8A]" />
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
          SAGE School of Business &amp; Management gives working professionals a
          practical way to build skills, with expert-led courses they can take
          from anywhere.
        </p>
      </section>

      {/* Why we built SAGE */}
      <section className="mx-auto max-w-6xl px-6 py-16 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">
              Why we built SAGE
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-slate-600 sm:text-base">
              Most professionals can&apos;t pause their careers to go back to a
              classroom. They need learning that is relevant, flexible and
              credible, delivered by people who have done the work.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              SAGE brings structured courses, experienced instructors and
              verifiable certificates together in one place, so you can invest
              your limited time in skills that move your career forward.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/courses"
                className="inline-flex items-center gap-2 rounded-lg bg-[#A80D0D] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#8A0A0A]"
              >
                <BookOpen className="h-4 w-4" />
                Browse courses
              </Link>
              <Link
                to="/instructors"
                className="inline-flex items-center rounded-lg border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
              >
                Meet our instructors
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-8">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-5 w-5 text-emerald-600" />
              <h3 className="text-lg font-bold text-slate-900">
                What you get with SAGE
              </h3>
            </div>
            <ul className="mt-6 space-y-4">
              {checklist.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-sm text-slate-600"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* What we stand for */}
      <section className="mx-auto max-w-6xl px-6 py-16 sm:px-8">
        <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">
          What we stand for
        </h2>
        <p className="mt-2 text-sm text-slate-600 sm:text-base">
          The principles behind every course on the platform.
        </p>

        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(({ icon: Icon, iconBg, title, description }) => (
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

      {/* How learning works here */}
      <section className="mx-auto max-w-6xl px-6 py-16 sm:px-8">
        <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">
          How learning works here
        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.number}
              className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#A80D0D] text-xs font-bold text-white">
                {step.number}
              </div>
              <h3 className="mt-5 text-base font-bold text-slate-900">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="mx-auto max-w-6xl px-6 pb-20 pt-8 sm:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-[#A80D0D] via-[#8F0B0B] to-[#6E0707] px-8 py-14 text-center text-white shadow-lg sm:px-12">
          <h2 className="mx-auto max-w-2xl text-2xl font-extrabold tracking-tight sm:text-3xl">
            Start building skills that move your career forward
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-red-100 sm:text-base">
            Create a free account, explore the courses and learn at your own
            pace.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/signup"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-bold text-[#A80D0D] transition-colors hover:bg-red-50"
            >
              Create free account
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/courses"
              className="inline-flex items-center rounded-lg border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20"
            >
              Browse courses
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}