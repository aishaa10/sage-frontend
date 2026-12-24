import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, MapPin, Star, Clock } from "lucide-react";

const instructors = [
  {
    id: "pyabia",
    name: "Pyabia",
    role: "Product Designer",
    specialty: "Product design",
    experience: "3 Years",
    location: "Lagos",
    education: "Bsc Computer Science",
    coursesCount: 3,
    rating: "2.0",
    reviewsCount: 1,
    avatar: "", // replace with real image URL or API field later
    initials: "PY",
  },
  {
    id: "chimezie",
    name: "Chimezie",
    role: "Fullstack Developer",
    specialty: "MERN stack developer",
    experience: "4 Years",
    location: "Portharcourt",
    education: "Bsc Computer Science, Msc Information Technology",
    coursesCount: 2,
    rating: "4.0",
    reviewsCount: 1,
    avatar: "", // replace with real image URL or API field later
    initials: "CH",
  },
];

export default function InstructorsPage() {
  return (
    <main className="bg-white text-slate-900">
      {/* Hero */}
      <section className="mx-auto max-w-4xl px-6 pb-16 pt-20 text-center sm:px-8 lg:pt-24">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#A80D0D]">
          Our Instructors
        </p>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          Learn from people who have done the work
        </h1>
        <div className="mx-auto mt-6 h-1 w-12 rounded-full bg-[#1E3A8A]" />
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
          Every SAGE course is taught by an experienced professional. Meet the
          instructors behind the platform.
        </p>
      </section>

      {/* Instructor Cards */}
      <section className="mx-auto max-w-6xl px-6 py-8 sm:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {instructors.map((instructor) => (
            <article
              key={instructor.id}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="flex items-center gap-4">
                {instructor.avatar ? (
                  <img
                    src={instructor.avatar}
                    alt={instructor.name}
                    className="h-16 w-16 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-slate-100 text-lg font-bold text-[#1E3A8A]">
                    {instructor.initials}
                  </div>
                )}
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    {instructor.name}
                  </h2>
                  <p className="text-sm font-medium text-[#A80D0D]">
                    {instructor.role}
                  </p>
                </div>
              </div>

              <p className="mt-5 text-sm text-slate-700">
                {instructor.specialty}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" />
                  {instructor.experience}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5" />
                  {instructor.location}
                </span>
              </div>

              <p className="mt-3 text-xs text-slate-500">
                {instructor.education}
              </p>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
                <span className="inline-flex items-center gap-1.5 font-medium text-slate-600">
                  <BookOpen className="h-3.5 w-3.5" />
                  {instructor.coursesCount}{" "}
                  {instructor.coursesCount === 1 ? "course" : "courses"}
                </span>
                <span className="inline-flex items-center gap-1 font-bold text-slate-900">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  {instructor.rating}
                  <span className="font-normal text-slate-500">
                    ({instructor.reviewsCount})
                  </span>
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="mx-auto max-w-6xl px-6 pb-20 pt-14 sm:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-[#A80D0D] via-[#8F0B0B] to-[#6E0707] px-8 py-14 text-center text-white shadow-lg sm:px-12">
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            Have expertise to share?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-red-100 sm:text-base">
            Apply to teach on SAGE and reach learners who want practical,
            career-focused skills.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/teach"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-bold text-[#A80D0D] transition-colors hover:bg-red-50"
            >
              Become an instructor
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