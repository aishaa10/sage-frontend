
import { ArrowRight, BookOpen, Calendar, CheckCircle2, FileText } from "lucide-react";

export function DashboardOverview({
  student,
  enrollments = [],
  summary,
  onBrowseCourses,
  onOpenMyCourses,
  onOpenCourse,
}) {
  const firstName = student?.fullName?.split(" ")[0] || "Student";
  const allCaughtUp =
    enrollments.length > 0 && summary.inProgressCourses.length === 0;

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#15398d] p-6 text-white shadow-sm">
        <div>
          <p className="text-xs font-medium text-blue-100">Your learning space</p>
          <h2 className="mt-1 text-2xl font-bold">Welcome back, {firstName}</h2>
          <p className="mt-1 text-sm text-blue-100/90">
            Keep learning, complete your assignments and continue working toward your learning goals.
          </p>
        </div>
        <button
          type="button"
          onClick={onBrowseCourses}
          className="inline-flex items-center gap-2 rounded-lg bg-[#c8232c] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#b01d25]"
        >
          <span>Browse Courses</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Enrolled Courses", value: summary.totalEnrolled, sub: "Currently enrolled" },
          { label: "Completed", value: summary.completedCourses.length, sub: "Courses completed" },
          { label: "Assignments", value: summary.pendingAssignments.length, sub: "Due this week" },
          { label: "Certificates", value: summary.earnedCertificates.length, sub: "Certificates earned" },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
          >
            <p className="text-xs font-medium text-slate-500">{kpi.label}</p>
            <p className="mt-2 text-2xl font-bold text-slate-900">{kpi.value}</p>
            <p className="mt-1 text-xs text-slate-400">{kpi.sub}</p>
          </div>
        ))}
      </div>

      {/* Continue Learning + Learning Goal */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:col-span-2">
          <div className="bg-[#15398d] p-6 text-white">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-200">
              Continue Learning
            </p>
            <h3 className="mt-1 text-xl font-bold">
              {allCaughtUp
                ? "You're all caught up"
                : enrollments.length === 0
                ? "Start your learning journey"
                : "Pick up where you left off"}
            </h3>
            <p className="mt-1 text-xs text-blue-100">
              {allCaughtUp
                ? "You've completed every course you're enrolled in. Find your next one."
                : "Browse the catalog to enroll in a course and track your progress here."}
            </p>
            <button
              type="button"
              onClick={onBrowseCourses}
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#c8232c] px-4 py-2 text-xs font-semibold text-white hover:bg-[#b01d25]"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>Browse Courses</span>
            </button>
          </div>
          <div className="p-4">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Course progress</span>
              <span className="font-semibold text-slate-800">
                {summary.averageCourseProgress}%
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-[#c8232c]"
                style={{ width: `${summary.averageCourseProgress}%` }}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm">
          <p className="text-sm font-bold text-slate-900">Learning Goal</p>
          <p className="text-xs text-slate-400">Monthly progress</p>
          <div className="my-4 flex h-24 w-24 flex-col items-center justify-center rounded-full border-8 border-slate-100">
            <span className="text-lg font-bold text-slate-900">
              {summary.totalEnrolled === 0 ? "0%" : `${Math.min(100, Math.round((summary.totalCompletedLessons / 12) * 100))}%`}
            </span>
            <span className="text-[10px] text-slate-400">completed</span>
          </div>
          <p className="text-xs font-semibold text-slate-700">
            {summary.totalCompletedLessons} of 12 lessons this month
          </p>
          <p className="mt-1 text-[11px] text-slate-400">
            Complete a few more lessons to reach your monthly learning target.
          </p>
        </div>
      </div>

      {/* My Courses Section */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900">My Courses</h3>
            <p className="text-xs text-slate-500">Continue learning from your enrolled courses</p>
          </div>
          <button
            type="button"
            onClick={onOpenMyCourses}
            className="text-xs font-semibold text-[#c8232c] hover:underline"
          >
            View all →
          </button>
        </div>

        {enrollments.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 shadow-sm">
            No enrolled courses yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {enrollments.slice(0, 3).map((course) => (
              <div
                key={course.enrollmentId || course.courseId}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
              >
                <div className="relative flex h-28 items-center justify-center bg-[#15398d] text-white">
                  <span className="absolute left-3 top-3 rounded-full bg-white px-2.5 py-0.5 text-[10px] font-semibold text-[#15398d]">
                    {course.progressPercent === 100 ? "Completed" : "In Progress"}
                  </span>
                  <BookOpen className="h-8 w-8 text-white/90" />
                </div>
                <div className="space-y-3 p-4">
                  <div>
                    <p className="text-[10px] font-bold uppercase text-[#c8232c]">
                      {course.category}
                    </p>
                    <h4 className="text-sm font-bold text-slate-900">{course.title}</h4>
                    <p className="text-xs text-slate-500">Instructor: {course.instructorName}</p>
                  </div>
                  <div>
                    <div className="flex justify-between text-[11px] font-medium">
                      <span className="text-slate-500">Your progress</span>
                      <span>{course.progressPercent}%</span>
                    </div>
                    <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-[#c8232c]"
                        style={{ width: `${course.progressPercent}%` }}
                      />
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenCourse?.(course)}
                    className="w-full rounded-lg bg-[#c8232c] py-2 text-xs font-semibold text-white hover:bg-[#b01d25]"
                  >
                    {course.progressPercent === 100 ? "View course" : "Continue course"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Upcoming Assignments & Next Live Class */}
<div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
  <div className="rounded-xl border border-slate-200 bg-white p-6">
    <div className="flex items-start justify-between">
      <div>
        <h3 className="text-base font-bold text-slate-900">Upcoming Assignments</h3>
        <p className="text-xs text-slate-500">Keep track of your pending work</p>
      </div>
      <FileText className="h-4 w-4 text-slate-400" />
    </div>

    <div className="mt-4 rounded-lg bg-slate-50/80 px-4 py-8 text-center">
      <CheckCircle2 className="mx-auto h-5 w-5 text-emerald-600" />
      <p className="mt-2 text-xs font-semibold text-slate-800">
        You&apos;re all caught up
      </p>
      <p className="mt-0.5 text-[11px] text-slate-400">
        No pending assignments right now.
      </p>
    </div>

    <button
      type="button"
      onClick={() => {
  const assignmentsNav = Array.from(document.querySelectorAll("button, a")).find(
    (el) => el.textContent?.trim() === "Assignments"
  );
  assignmentsNav?.click();
}}
      className="mt-4 flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
    >
      <span>View assignments</span>
      <span aria-hidden="true">→</span>
    </button>
  </div>

  <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
    <div className="flex items-center justify-between">
      <div>
        <h3 className="text-sm font-bold text-slate-900">Next Live Class</h3>
        <p className="text-xs text-slate-400">Nothing scheduled</p>
      </div>
      <Calendar className="h-4 w-4 text-[#15398d]" />
    </div>
    <div className="my-5 flex flex-col items-center justify-center rounded-xl bg-slate-50 py-6 text-center">
      <Calendar className="h-5 w-5 text-slate-300" />
      <p className="mt-2 text-xs font-semibold text-slate-800">
        No live classes scheduled
      </p>
      <p className="text-[11px] text-slate-400">
        Upcoming live classes from your instructors will appear here.
      </p>
    </div>
  </div>
</div>
    </div>
  );
}