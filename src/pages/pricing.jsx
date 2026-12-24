import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  Clock,
  ShieldCheck,
  Wallet,
} from "lucide-react";

const highlights = [
  {
    icon: Wallet,
    iconBg: "bg-red-50 text-[#A80D0D]",
    title: "Pay per course",
    description:
      "Each course has its own price. Pay only for what you want to learn.",
  },
  {
    icon: ShieldCheck,
    iconBg: "bg-blue-50 text-[#1E3A8A]",
    title: "Secure checkout",
    description:
      "Pay online at checkout, or choose bank transfer if you prefer.",
  },
  {
    icon: Award,
    iconBg: "bg-emerald-50 text-emerald-600",
    title: "Certificate on completion",
    description:
      "Finish the course and earn a certificate you can share and verify.",
  },
];

const pricingCourses = [
  {
    id: "financial-analyst-course-2026",
    title: "Financial Analyst Course 2026",
    instructor: "Chimezie",
    category: "Business",
    level: "Beginner",
    duration: "12 Weeks",
    price: 0,
    order: 1,
    image: "",
  },
  {
    id: "business-analysis",
    title: "Business Analysis",
    instructor: "Pyabia",
    category: "Business",
    level: "Beginner",
    duration: "12 Weeks",
    price: 85000,
    order: 2,
    image: "",
  },
  {
    id: "cloud-engineering",
    title: "Cloud Engineering",
    instructor: "Pyabia",
    category: "Cloud Computing",
    level: "All Levels",
    duration: "12 Weeks",
    price: 85000,
    order: 3,
    image: "",
  },
  {
    id: "fullstack-development",
    title: "Fullstack Development",
    instructor: "Chimezie",
    category: "Fullstack Development",
    level: "Advanced",
    duration: "12 Weeks",
    price: 75000,
    order: 4,
    image: "",
  },
  {
    id: "product-design-fundamentals",
    title: "Product Design Fundamentals",
    instructor: "Pyabia",
    category: "UI/UX Design",
    level: "Intermediate",
    duration: "12 Weeks",
    price: 75000,
    order: 5,
    image: "",
  },
  {
    id: "cybersecurity-fundamentals",
    title: "Cybersecurity Fundamentals",
    instructor: "Bright",
    category: "Cybersecurity",
    level: "Intermediate",
    duration: "12 Weeks",
    price: 80000,
    order: 6,
    image: "",
  },
  {
    id: "frontend-web-development",
    title: "Frontend Web Development",
    instructor: "Bright",
    category: "Frontend Development",
    level: "All Levels",
    duration: "12 Weeks",
    price: 75000,
    order: 7,
    image: "",
  },
  {
    id: "data-analysis-with-python",
    title: "Data Analysis with Python",
    instructor: "Bright",
    category: "Data Analysis & Analytics",
    level: "Intermediate",
    duration: "12 Weeks",
    price: 150000,
    order: 8,
    image: "",
  },
];

function formatPrice(amount) {
  if (!amount || amount <= 0) return "Free";
  return `₦${Number(amount).toLocaleString("en-NG")}`;
}

export default function PricingPage({ courses = pricingCourses }) {
  const [sortBy, setSortBy] = useState("newest");

  const sortedCourses = useMemo(() => {
    const list = [...courses];
    if (sortBy === "price-low") {
      return list.sort((a, b) => (a.price || 0) - (b.price || 0));
    }
    if (sortBy === "price-high") {
      return list.sort((a, b) => (b.price || 0) - (a.price || 0));
    }
    if (sortBy === "title") {
      return list.sort((a, b) => a.title.localeCompare(b.title));
    }
    return list.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  }, [courses, sortBy]);

  return (
    <main className="bg-white text-slate-900">
      {/* Hero */}
      <section className="mx-auto max-w-4xl px-6 pb-16 pt-20 text-center sm:px-8 lg:pt-24">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#A80D0D]">
          Pricing
        </p>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          Simple pricing, one course at a time
        </h1>
        <div className="mx-auto mt-6 h-1 w-12 rounded-full bg-[#1E3A8A]" />
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
          No subscriptions to manage. Choose a course, see the price up front,
          and start learning.
        </p>
      </section>

      {/* Value Highlights Strip */}
      <section className="mx-auto max-w-6xl px-6 py-8 sm:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          {highlights.map(({ icon: Icon, iconBg, title, description }) => (
            <div key={title} className="flex items-start gap-4">
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${iconBg}`}
              >
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-slate-900">{title}</h2>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Course Prices Grid */}
      <section className="mx-auto max-w-6xl px-6 py-14 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">
              Course prices
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Every price shown is the full cost of the course.
            </p>
          </div>

          <label className="flex items-center gap-2.5 text-xs font-medium text-slate-500">
            <span>Sort by</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-800 outline-none focus:border-[#1E3A8A]"
            >
              <option value="newest">Newest</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="title">Title: A–Z</option>
            </select>
          </label>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {sortedCourses.map((course) => (
            <article
              key={course.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-slate-900">
                {course.image ? (
                  <img
                    src={course.image}
                    alt={course.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-end bg-gradient-to-br from-[#1E3A8A] via-[#0f172a] to-[#A80D0D] p-5 text-white">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-200">
                        {course.instructor}
                      </p>
                      <p className="mt-1 text-base font-bold leading-snug">
                        {course.title}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col p-5">
                <span className="w-fit rounded-md bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-[#1E3A8A]">
                  {course.category}
                </span>

                <h3 className="mt-3 text-base font-bold text-slate-900">
                  {course.title}
                </h3>
                <p className="mt-1 text-xs text-slate-500">{course.instructor}</p>

                <div className="mt-3 flex items-center gap-3 text-xs text-slate-500">
                  <span>{course.level}</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {course.duration}
                  </span>
                </div>

                <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="text-base font-extrabold text-slate-900">
                    {formatPrice(course.price)}
                  </span>

                  <Link
                    to={`/courses/${course.id}`}
                    className="inline-flex items-center justify-center rounded-lg bg-[#A80D0D] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#8A0A0A]"
                  >
                    View course
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="mx-auto max-w-6xl px-6 pb-20 pt-6 sm:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-[#A80D0D] via-[#8F0B0B] to-[#6E0707] px-8 py-14 text-center text-white shadow-lg sm:px-12">
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            Questions about paying or enrolling?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-red-100 sm:text-base">
            Our FAQs cover payments, certificates and accessing your courses.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/faqs"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-bold text-[#A80D0D] transition-colors hover:bg-red-50"
            >
              Read the FAQs
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center rounded-lg border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20"
            >
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}