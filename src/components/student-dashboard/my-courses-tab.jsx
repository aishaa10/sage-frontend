import { useMemo, useState } from "react";
import { ArrowRight, BookOpen } from "lucide-react";

const FILTERS = ["All", "In Progress", "Completed", "Not Started"];

export function MyCoursesTab({ enrollments, summary, onBrowseCourses, onOpenCourse }) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredCourses = useMemo(() => {
    const q = search.trim().toLowerCase();
    return enrollments.filter((course) => {
      const matchesSearch =
        !q ||
        course.title.toLowerCase().includes(q) ||
        course.instructorName.toLowerCase().includes(q) ||
        course.category.toLowerCase().includes(q);

      const matchesFilter =
        statusFilter === "All" ||
        (statusFilter === "Completed" && course.progressPercent === 100) ||
        (statusFilter === "In Progress" &&
          course.progressPercent > 0 &&
          course.progressPercent < 100) ||
        (statusFilter === "Not Started" && course.progressPercent === 0);

      return matchesSearch && matchesFilter;
    });
  }, [enrollments, search, statusFilter]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-[#15398d]">
            Student Learning
          </p>
          <h2 className="text-2xl font-bold text-slate-900">My Courses</h2>
          <p className="text-sm text-slate-500">
            Track your enrolled courses and continue your learning journey.
          </p>
        </div>
        <span className="rounded-md bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700">
          {summary.totalEnrolled} enrolled courses
        </span>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs font-medium text-slate-500">Total Courses</p>
          <p className="mt-2 text-2xl font-bold">{summary.totalEnrolled}</p>
          <p className="mt-1 text-xs text-slate-400">Enrolled courses</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs font-medium text-slate-500">In Progress</p>
          <p className="mt-2 text-2xl font-bold">{summary.inProgressCourses.length}</p>
          <p className="mt-1 text-xs text-slate-400">Currently learning</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs font-medium text-slate-500">Completed</p>
          <p className="mt-2 text-2xl font-bold">{summary.completedCourses.length}</p>
          <p className="mt-1 text-xs text-slate-400">Courses completed</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs font-medium text-slate-500">Not Started</p>
          <p className="mt-2 text-2xl font-bold">{summary.notStartedCourses.length}</p>
          <p className="mt-1 text-xs text-slate-400">Ready to begin</p>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          disabled={enrollments.length === 0}
          placeholder="Search your courses..."
          className="w-full max-w-sm rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 disabled:cursor-not-allowed disabled:text-slate-400"
        />
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              disabled={enrollments.length === 0}
              onClick={() => setStatusFilter(filter)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                statusFilter === filter
                  ? "bg-[#15398d] text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200 disabled:text-slate-400"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Empty vs Populated Grid */}
      {enrollments.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-12 text-center shadow-sm">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#15398d]/10 text-[#15398d]">
            <BookOpen className="h-6 w-6" />
          </div>
          <h3 className="text-base font-semibold text-slate-900">
            No enrolled courses yet
          </h3>
          <p className="mt-1 max-w-md text-sm text-slate-500">
            You haven&apos;t registered for any courses yet. Browse the course library to enroll.
          </p>
          <button
            type="button"
            onClick={onBrowseCourses}
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#c8232c] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#b01d25]"
          >
            <span>Browse Courses</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      ) : filteredCourses.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center shadow-sm">
          <p className="text-sm font-semibold text-slate-800">
            No enrolled courses match your filter
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredCourses.map((course) => {
            const isCompleted = course.progressPercent === 100;
            return (
              <article
                key={course.enrollmentId}
                className="flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
              >
                <div>
                  <div className="relative flex h-36 flex-col justify-between bg-[#0f172a] p-3 text-white">
                    <span
                      className={`w-fit rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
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
                    <span className="text-xs font-semibold text-amber-300">
                      {course.title}
                    </span>
                  </div>

                  <div className="p-4">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#c8232c]">
                      {course.category}
                    </p>
                    <h3 className="mt-1 text-base font-bold text-slate-900">
                      {course.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      Instructor: {course.instructorName}
                    </p>

                    <div className="mt-4 grid grid-cols-2 gap-1.5 border-t border-slate-100 pt-3 text-xs text-slate-500">
                      <span>
                        {course.completedLessonsCount}/{course.lessonsCount} lessons
                      </span>
                      <span>{course.durationLabel}</span>
                      <span>{course.studentsCount} students</span>
                      <span>{course.enrolledAt}</span>
                    </div>

                    <div className="mt-4">
                      <div className="flex items-center justify-between text-xs font-medium">
                        <span className="text-slate-500">Course Progress</span>
                        <span className="font-bold text-slate-900">
                          {course.progressPercent}%
                        </span>
                      </div>
                      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-[#c8232c]"
                          style={{ width: `${course.progressPercent}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-slate-100 p-4 pt-3">
  <button
    type="button"
    onClick={() => onOpenCourse?.(course)}
    className="w-full rounded-lg border border-slate-200 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
  >
    {isCompleted ? "View Course" : "Continue Learning"}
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