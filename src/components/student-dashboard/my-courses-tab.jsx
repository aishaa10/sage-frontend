import { useMemo, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  PlayCircle,
  Search,
  Users,
} from "lucide-react";

const FILTERS = ["All", "In Progress", "Completed", "Not Started"];

export function MyCoursesTab({
  enrollments,
  summary,
  onBrowseCourses,
  onOpenCourse,
}) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

 const filteredCourses = useMemo(() => {
  const q = search.trim().toLowerCase();

  return enrollments.filter((course) => {
    const rawProgress = course.progressPercent ?? course.progress ?? 0;
    const progress = Number(rawProgress);
    const safeProgress = Number.isNaN(progress) ? 0 : progress;

    const title = String(course.title || "").toLowerCase();
    const instructor = String(course.instructorName || course.instructor || "").toLowerCase();
    const category = String(course.category || "").toLowerCase();

    const matchesSearch =
      !q ||
      title.includes(q) ||
      instructor.includes(q) ||
      category.includes(q);

    const matchesFilter =
      statusFilter === "All" ||
      (statusFilter === "Completed" && safeProgress >= 100) ||
      (statusFilter === "In Progress" && safeProgress > 0 && safeProgress < 100) ||
      (statusFilter === "Not Started" && safeProgress <= 0);

    return matchesSearch && matchesFilter;
  });
}, [enrollments, search, statusFilter]);

  const clearFilters = () => {
    setSearch("");
    setStatusFilter("All");
  };

  const kpis = [
    {
      label: "Total Courses",
      value: summary.totalEnrolled,
      sub: "Enrolled courses",
      icon: BookOpen,
      iconBg: "bg-blue-50 text-[#15398d]",
    },
    {
      label: "In Progress",
      value: summary.inProgressCourses.length,
      sub: "Currently learning",
      icon: PlayCircle,
      iconBg: "bg-red-50 text-[#c8232c]",
    },
    {
      label: "Completed",
      value: summary.completedCourses.length,
      sub: "Courses completed",
      icon: CheckCircle2,
      iconBg: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Not Started",
      value: summary.notStartedCourses.length,
      sub: "Ready to begin",
      icon: Clock,
      iconBg: "bg-slate-100 text-slate-600",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-[#c8232c]">Student Learning</p>
          <h2 className="mt-0.5 text-3xl font-bold text-slate-900">My Courses</h2>
          <p className="mt-1 text-sm text-slate-500">
            Track your enrolled courses and continue your learning journey.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm ring-1 ring-slate-200">
          <BookOpen className="h-3.5 w-3.5 text-[#15398d]" />
          <span>{summary.totalEnrolled} enrolled courses</span>
        </span>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="flex items-start justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div>
                <p className="text-xs font-medium text-slate-500">{kpi.label}</p>
                <p className="mt-2 text-3xl font-bold text-slate-900">{kpi.value}</p>
                <p className="mt-1 text-xs text-slate-400">{kpi.sub}</p>
              </div>
              <span
                className={`flex h-10 w-10 items-center justify-center rounded-xl ${kpi.iconBg}`}
              >
                <Icon className="h-5 w-5" />
              </span>
            </div>
          );
        })}
      </div>

      {/* Search & Filter */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="relative w-full max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search your courses..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-800 outline-none focus:border-[#15398d] disabled:cursor-not-allowed disabled:text-slate-400"
          />
        </div>
        <div className="flex flex-wrap gap-2">
  {FILTERS.map((filter) => (
    <button
      key={filter}
      type="button"
      onClick={() => setStatusFilter(filter)}
      className={`cursor-pointer rounded-xl px-4 py-2 text-xs font-semibold transition ${
        statusFilter === filter
          ? "bg-[#15398d] text-white"
          : "bg-slate-100 text-slate-600 hover:bg-slate-200"
      }`}
    >
      {filter}
    </button>
  ))}
</div>
      </div>

      {/* Empty vs Filtered Empty vs Populated Grid */}
      {enrollments.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
            <BookOpen className="h-7 w-7" />
          </div>
          <h3 className="text-base font-bold text-slate-900">
            No enrolled courses yet
          </h3>
          <p className="mt-1 max-w-md text-sm text-slate-500">
            You haven&apos;t registered for any courses yet. Browse the course library to enroll.
          </p>
          <button
            type="button"
            onClick={onBrowseCourses}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#c8232c] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#b01d25]"
          >
            <span>Browse Courses</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      ) : filteredCourses.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
            <BookOpen className="h-7 w-7" />
          </div>
          <h3 className="text-base font-bold text-slate-900">No courses found</h3>
          <p className="mt-1 text-sm text-slate-500">
            Try changing your search or selecting a different filter.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-5 rounded-xl bg-[#c8232c] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#b01d25]"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredCourses.map((course) => {
            const isCompleted = course.progressPercent === 100;
            return (
              <article
                key={course.enrollmentId}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
              >
                <div>
                  <div className="relative h-44 bg-[#0f172a]">
                    {course.image ? (
                      <img
                        src={course.image}
                        alt={course.title}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-[#15398d] text-white">
                        <BookOpen className="h-10 w-10" />
                      </div>
                    )}
                    <span
                      className={`absolute left-3 top-3 rounded-full px-3 py-1 text-[11px] font-semibold shadow-sm ${
                        isCompleted
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {isCompleted
                        ? "Completed"
                        : course.progressPercent > 0
                        ? "In Progress"
                        : "Not Started"}
                    </span>
                  </div>

                  <div className="p-5">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#c8232c]">
                      {course.category}
                    </p>
                    <h3 className="mt-1 text-lg font-bold text-slate-900">
                      {course.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      Instructor: {course.instructorName}
                    </p>

                    <div className="mt-4 grid grid-cols-2 gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1.5">
                        <BookOpen className="h-3.5 w-3.5 text-slate-400" />
                        {course.completedLessonsCount}/{course.lessonsCount} lessons
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-slate-400" />
                        {course.durationLabel}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="h-3.5 w-3.5 text-slate-400" />
                        {course.studentsCount} students
                      </span>
                      <span>{course.enrolledAt}</span>
                    </div>

                    <div className="mt-4">
                      <div className="flex items-center justify-between text-xs font-medium">
                        <span className="text-slate-500">Course Progress</span>
                        <span className="font-bold text-slate-900">
                          {course.progressPercent}%
                        </span>
                      </div>
                      <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-[#c8232c]"
                          style={{ width: `${course.progressPercent}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-slate-100 p-5 pt-3">
                  <button
                    type="button"
                    onClick={() => onOpenCourse?.(course)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>{isCompleted ? "View Course" : "Continue Learning"}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}