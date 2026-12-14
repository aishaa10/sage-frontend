import { useMemo, useState } from "react";

const GRADING_SCALE = [
  { grade: "A", range: "90 - 100", label: "Excellent" },
  { grade: "B", range: "80 - 89", label: "Very Good" },
  { grade: "C", range: "70 - 79", label: "Good" },
  { grade: "D", range: "60 - 69", label: "Pass" },
  { grade: "F", range: "Below 60", label: "Fail" },
];

export function GradesTab({ enrollments, onBrowseCourses }) {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("ALL");

  const gradedCourses = useMemo(
    () => enrollments.filter((e) => typeof e.grade?.score === "number"),
    [enrollments]
  );

  const metrics = useMemo(() => {
    if (gradedCourses.length === 0) {
      return { average: 0, gpa: "0.00", highest: 0, passed: 0 };
    }
    const scores = gradedCourses.map((c) => c.grade.score);
    const average = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
    const highest = Math.max(...scores);
    const passed = scores.filter((s) => s >= 60).length;
    const gpa = ((average / 100) * 4).toFixed(2);
    return { average, gpa, highest, passed };
  }, [gradedCourses]);

  const categories = useMemo(
    () => Array.from(new Set(enrollments.map((e) => e.category))),
    [enrollments]
  );

  const visibleCourses = useMemo(() => {
    const q = search.trim().toLowerCase();
    return enrollments.filter((course) => {
      const matchesSearch =
        !q ||
        course.title.toLowerCase().includes(q) ||
        course.instructorName.toLowerCase().includes(q);
      const matchesCat =
        categoryFilter === "ALL" || course.category === categoryFilter;
      return matchesSearch && matchesCat;
    });
  }, [enrollments, search, categoryFilter]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-[#15398d]">
            Academic Performance
          </p>
          <h2 className="text-2xl font-bold text-slate-900">Grades</h2>
          <p className="text-sm text-slate-500">
            Review your course grades and track your academic progress.
          </p>
        </div>
        <span className="rounded-md bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700">
          {gradedCourses.length} graded courses
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs text-slate-500">Average Score</p>
          <p className="mt-2 text-2xl font-bold">{metrics.average}%</p>
          <p className="mt-1 text-xs text-slate-400">Across graded courses</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs text-slate-500">GPA</p>
          <p className="mt-2 text-2xl font-bold">{metrics.gpa}</p>
          <p className="mt-1 text-xs text-slate-400">Current estimated GPA</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs text-slate-500">Highest Score</p>
          <p className="mt-2 text-2xl font-bold">{metrics.highest}%</p>
          <p className="mt-1 text-xs text-slate-400">Best course performance</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs text-slate-500">Courses Passed</p>
          <p className="mt-2 text-2xl font-bold">{metrics.passed}</p>
          <p className="mt-1 text-xs text-slate-400">
            Out of {gradedCourses.length} graded
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-gradient-to-r from-[#15398d] to-[#1d4ed8] p-6 text-white shadow-sm">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-blue-100">
            Overall Performance
          </p>
          <h3 className="mt-1 text-xl font-bold">
            {gradedCourses.length === 0 ? "No grades yet" : `${metrics.average}% Overall`}
          </h3>
          <p className="mt-1 text-sm text-blue-100/90">
            Your grades will appear here once your instructors have graded your assignments.
          </p>
        </div>
        <div className="flex h-20 w-20 flex-col items-center justify-center rounded-full border-4 border-white/25 bg-white/10">
          <span className="text-lg font-bold">{metrics.average}%</span>
          <span className="text-[10px] uppercase tracking-wider text-blue-100">
            Average
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          disabled={enrollments.length === 0}
          placeholder="Search courses or instructors..."
          className="w-full max-w-sm rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm disabled:cursor-not-allowed"
        />
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          disabled={enrollments.length === 0}
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700"
        >
          <option value="ALL">All Categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">Course Grades</h3>
            <p className="text-xs text-slate-500">Your current academic results</p>
          </div>
          <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
            {visibleCourses.length} courses
          </span>
        </div>

        {visibleCourses.length === 0 ? (
          <div className="rounded-lg border border-dashed border-slate-200 py-8 text-center">
            <p className="text-sm font-medium text-slate-700">No enrolled courses</p>
            <p className="mt-1 text-xs text-slate-400">
              Enroll in a course to track your grades here.
            </p>
            <button
              type="button"
              onClick={onBrowseCourses}
              className="mt-3 rounded-lg bg-[#c8232c] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#b01d25]"
            >
              Browse Courses
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-100 text-[11px] uppercase text-slate-400">
                  <th className="py-2.5">Course</th>
                  <th className="py-2.5">Instructor</th>
                  <th className="py-2.5">Score</th>
                  <th className="py-2.5">Grade</th>
                  <th className="py-2.5">Performance</th>
                  <th className="py-2.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {visibleCourses.map((course) => (
                  <tr key={course.enrollmentId}>
                    <td className="py-3">
                      <p className="font-semibold text-slate-900">{course.title}</p>
                      <p className="text-[11px] text-slate-400">{course.category}</p>
                    </td>
                    <td className="py-3 text-slate-600">{course.instructorName}</td>
                    <td className="py-3 text-slate-400">
                      {course.grade ? `${course.grade.score}%` : "Not graded"}
                    </td>
                    <td className="py-3 font-semibold text-slate-600">
                      {course.grade ? course.grade.letter : "—"}
                    </td>
                    <td className="py-3 text-slate-400">
                      {course.grade ? course.grade.label : "No grades yet"}
                    </td>
                    <td className="py-3">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                          course.progressPercent === 100
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-blue-50 text-[#15398d]"
                        }`}
                      >
                        {course.progressPercent === 100 ? "Completed" : "In Progress"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="text-sm font-semibold text-slate-900">Grading Scale</h3>
        <p className="text-xs text-slate-500">Current grading system</p>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
          {GRADING_SCALE.map((item) => (
            <div
              key={item.grade}
              className="rounded-lg border border-slate-100 bg-slate-50/70 p-3 text-center"
            >
              <p className="text-sm font-bold text-[#15398d]">{item.grade}</p>
              <p className="mt-0.5 text-xs font-medium text-slate-700">{item.range}</p>
              <p className="mt-0.5 text-[11px] text-slate-400">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}