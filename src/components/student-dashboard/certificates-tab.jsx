import { useMemo, useState } from "react";
import { Award } from "lucide-react";

export function CertificatesTab({ enrollments, summary, onBrowseCourses }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const latestCert = summary.earnedCertificates[0]?.certificate || null;

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return enrollments.filter((course) => {
      const matchesSearch =
        !q ||
        course.title.toLowerCase().includes(q) ||
        course.instructorName.toLowerCase().includes(q);
      const matchesFilter =
        filter === "All" ||
        (filter === "Earned" && Boolean(course.certificate)) ||
        (filter === "In Progress" && !course.certificate);
      return matchesSearch && matchesFilter;
    });
  }, [enrollments, search, filter]);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-[#15398d]">
          Achievements
        </p>
        <h2 className="text-2xl font-bold text-slate-900">My Certificates</h2>
        <p className="text-sm text-slate-500">
          View and manage your course completion certificates.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs text-slate-500">Earned Certificates</p>
          <p className="mt-2 text-2xl font-bold">{summary.earnedCertificates.length}</p>
          <p className="mt-1 text-xs text-slate-400">Certificates earned</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs text-slate-500">In Progress</p>
          <p className="mt-2 text-2xl font-bold">
            {summary.totalEnrolled - summary.earnedCertificates.length}
          </p>
          <p className="mt-1 text-xs text-slate-400">Courses progressing</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs text-slate-500">Total Courses</p>
          <p className="mt-2 text-2xl font-bold">{summary.totalEnrolled}</p>
          <p className="mt-1 text-xs text-slate-400">Certificate courses</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs text-slate-500">Latest Certificate</p>
          <p className="mt-2 text-2xl font-bold">
            {latestCert ? latestCert.monthLabel : "—"}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {latestCert ? latestCert.issuedDate : "No certificates issued yet"}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-gradient-to-r from-[#15398d] to-[#1d4ed8] p-6 text-white shadow-sm">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-blue-100">
            Your Learning Achievements
          </p>
          <h3 className="mt-1 text-xl font-bold">Keep learning, keep achieving.</h3>
          <p className="mt-1 text-sm text-blue-100/90">
            Every completed course brings you one step closer to your next certificate.
          </p>
        </div>
        <div className="rounded-xl bg-white/10 px-4 py-3 text-right">
          <p className="text-2xl font-bold">{summary.earnedCertificates.length}</p>
          <p className="text-xs text-blue-100">Certificates earned</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          disabled={enrollments.length === 0}
          placeholder="Search certificates..."
          className="w-full max-w-sm rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm disabled:cursor-not-allowed"
        />
        <div className="flex gap-2">
          {["All", "Earned", "In Progress"].map((tab) => (
            <button
              key={tab}
              type="button"
              disabled={enrollments.length === 0}
              onClick={() => setFilter(tab)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
                filter === tab
                  ? "bg-[#15398d] text-white"
                  : "bg-slate-100 text-slate-600 disabled:text-slate-400"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-slate-900">Certificates &amp; Progress</h3>
        <p className="mb-3 text-xs text-slate-500">
          {filteredItems.length} {filteredItems.length === 1 ? "course" : "courses"} found
        </p>

        {filteredItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-12 text-center shadow-sm">
            <Award className="mb-3 h-7 w-7 text-[#15398d]" />
            <h4 className="text-base font-semibold text-slate-900">No certificates yet</h4>
            <p className="mt-1 text-sm text-slate-500">
              Enroll in a course and complete all lessons to earn your certificate.
            </p>
            <button
              type="button"
              onClick={onBrowseCourses}
              className="mt-4 rounded-lg bg-[#c8232c] px-4 py-2 text-xs font-semibold text-white hover:bg-[#b01d25]"
            >
              Browse Courses →
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {filteredItems.map((course) => (
              <div
                key={course.enrollmentId}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
              >
                <div className="bg-[#15398d] p-5 text-white">
                  <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-medium">
                    {course.certificate ? "Earned" : `${course.progressPercent}% Complete`}
                  </span>
                  <p className="mt-3 text-[11px] uppercase tracking-wider text-blue-200">
                    {course.category}
                  </p>
                  <h4 className="mt-0.5 text-lg font-bold">{course.title}</h4>
                  <p className="mt-1 text-xs text-blue-100">
                    Instructor: {course.instructorName}
                  </p>
                </div>

                <div className="p-5">
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <p className="text-[11px] uppercase text-slate-400">Issue Date</p>
                      <p className="font-semibold text-slate-800">
                        {course.certificate?.issuedDate || "Pending completion"}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] uppercase text-slate-400">Course Duration</p>
                      <p className="font-semibold text-slate-800">{course.durationLabel}</p>
                    </div>
                    <div>
                      <p className="text-[11px] uppercase text-slate-400">Lessons Completed</p>
                      <p className="font-semibold text-slate-800">
                        {course.completedLessonsCount} lessons
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] uppercase text-slate-400">Certificate ID</p>
                      <p className="font-semibold text-slate-800">
                        {course.certificate?.code || "—"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}