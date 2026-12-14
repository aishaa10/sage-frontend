
import { ArrowRight } from "lucide-react";

export function DashboardOverview({
  student,
  enrollments,
  summary,
  onBrowseCourses,
  onOpenMyCourses,
}) {
  const monthlyTarget = 12;
  const monthlyPercent = Math.min(
    100,
    Math.round((summary.totalCompletedLessons / monthlyTarget) * 100)
  );
  const activeCourse =
    summary.inProgressCourses[0] ||
    summary.notStartedCourses[0] ||
    enrollments[0] ||
    null;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#15398d] p-6 text-white shadow-sm">
        <div>
          <p className="text-xs font-medium text-blue-100">Your learning space</p>
          <h2 className="mt-1 text-2xl font-bold">
            Welcome back, {student.fullName.split(" ")[0]}
          </h2>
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
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs text-slate-500">Enrolled Courses</p>
          <p className="mt-2 text-2xl font-bold">{summary.totalEnrolled}</p>
          <p className="mt-1 text-xs text-slate-400">Currently enrolled</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs text-slate-500">Completed</p>
          <p className="mt-2 text-2xl font-bold">{summary.completedCourses.length}</p>
          <p className="mt-1 text-xs text-slate-400">Courses completed</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs text-slate-500">Assignments</p>
          <p className="mt-2 text-2xl font-bold">{summary.pendingAssignments.length}</p>
          <p className="mt-1 text-xs text-slate-400">Due this week</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs text-slate-500">Certificates</p>
          <p className="mt-2 text-2xl font-bold">{summary.earnedCertificates.length}</p>
          <p className="mt-1 text-xs text-slate-400">Certificates earned</p>
        </div>
      </div>

      {/* Continue Learning + Learning Goal */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="flex flex-col justify-between rounded-2xl bg-[#15398d] p-6 text-white shadow-sm lg:col-span-2">
          {!activeCourse ? (
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-200">
                Continue Learning
              </p>
              <h3 className="mt-2 text-xl font-bold">Start your learning journey</h3>
              <p className="mt-1 text-sm text-blue-100/90">
                Enroll in a course to see your progress here.
              </p>
              <button
                type="button"
                onClick={onBrowseCourses}
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#c8232c] px-4 py-2 text-xs font-semibold text-white hover:bg-[#b01d25]"
              >
                <span>Browse Courses</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-200">
                Continue Learning ({summary.totalEnrolled}{" "}
                {summary.totalEnrolled === 1 ? "course" : "courses"} enrolled)
              </p>
              <h3 className="mt-2 text-xl font-bold">{activeCourse.title}</h3>
              <p className="mt-1 text-sm text-blue-100/90">
                Instructor: {activeCourse.instructorName} · {activeCourse.completedLessonsCount}/
                {activeCourse.lessonsCount} lessons completed
              </p>
              <button
                type="button"
                onClick={onOpenMyCourses}
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#c8232c] px-4 py-2 text-xs font-semibold text-white hover:bg-[#b01d25]"
              >
                <span>Go to My Courses</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}

          <div className="mt-8 border-t border-white/15 pt-4">
            <div className="flex items-center justify-between text-xs text-blue-100">
              <span>Course progress</span>
              <span>{summary.averageCourseProgress}%</span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/20">
              <div
                className="h-full rounded-full bg-white transition-all"
                style={{ width: `${summary.averageCourseProgress}%` }}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm">
          <div className="w-full text-left">
            <h3 className="text-sm font-bold text-slate-900">Learning Goal</h3>
            <p className="text-xs text-slate-400">Monthly progress</p>
          </div>
          <div className="my-5 flex h-28 w-28 flex-col items-center justify-center rounded-full border-8 border-slate-100">
            <span className="text-xl font-bold text-slate-900">{monthlyPercent}%</span>
            <span className="text-[11px] text-slate-400">completed</span>
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-700">
              {summary.totalCompletedLessons} of {monthlyTarget} lessons this month
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Complete a few more lessons to reach your monthly learning target.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}