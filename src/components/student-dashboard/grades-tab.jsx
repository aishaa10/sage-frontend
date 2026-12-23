import { useMemo, useState } from "react";
import { Award, BarChart3, CheckCircle2, GraduationCap, Search, TrendingUp } from "lucide-react";

export function GradesTab({ enrollments = [] }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Categories");

  const categories = useMemo(() => {
    const set = new Set(enrollments.map((e) => e.category).filter(Boolean));
    return ["All Categories", ...Array.from(set)];
  }, [enrollments]);

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return enrollments.filter((course) => {
      const matchesCat =
        category === "All Categories" || course.category === category;
      const matchesSearch =
        !q ||
        String(course.title || "").toLowerCase().includes(q) ||
        String(course.instructorName || "").toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [enrollments, search, category]);

  const gradedCourses = enrollments.filter((e) => e.grade?.score != null);
  const avgScore =
    gradedCourses.length === 0
      ? 0
      : Math.round(
          gradedCourses.reduce((s, e) => s + Number(e.grade.score || 0), 0) /
            gradedCourses.length
        );
  const highestScore =
    gradedCourses.length === 0
      ? 0
      : Math.max(...gradedCourses.map((e) => Number(e.grade.score || 0)));
  const passedCount = gradedCourses.filter((e) => Number(e.grade.score) >= 60).length;
  const gpa =
    gradedCourses.length === 0 ? "0.00" : ((avgScore / 100) * 4).toFixed(2);

  const kpis = [
    {
      label: "Average Score",
      value: `${avgScore}%`,
      sub: "Across graded courses",
      icon: BarChart3,
      iconBg: "bg-blue-50 text-[#15398d]",
    },
    {
      label: "GPA",
      value: gpa,
      sub: "Current estimated GPA",
      icon: Award,
      iconBg: "bg-red-50 text-[#c8232c]",
    },
    {
      label: "Highest Score",
      value: `${highestScore}%`,
      sub: "Best course performance",
      icon: TrendingUp,
      iconBg: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Courses Passed",
      value: passedCount,
      sub: `Out of ${gradedCourses.length} graded`,
      icon: CheckCircle2,
      iconBg: "bg-purple-50 text-purple-600",
    },
  ];

  const scale = [
    { grade: "A", range: "90 - 100", label: "Excellent" },
    { grade: "B", range: "80 - 89", label: "Very Good" },
    { grade: "C", range: "70 - 79", label: "Good" },
    { grade: "D", range: "60 - 69", label: "Pass" },
    { grade: "F", range: "Below 60", label: "Fail" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-[#c8232c]">Academic Performance</p>
          <h2 className="mt-0.5 text-3xl font-bold text-slate-900">Grades</h2>
          <p className="mt-1 text-sm text-slate-500">
            Review your course grades and track your academic progress.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm ring-1 ring-slate-200">
          <GraduationCap className="h-3.5 w-3.5 text-[#15398d]" />
          <span>{gradedCourses.length} graded courses</span>
        </span>
      </div>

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

      {/* Overall Performance Banner */}
      <div className="flex flex-wrap items-center justify-between gap-6 rounded-2xl bg-[#15398d] p-7 text-white shadow-sm">
        <div>
          <p className="text-xs font-medium text-blue-200">Overall Performance</p>
          <h3 className="mt-1 text-2xl font-bold">
            {gradedCourses.length === 0 ? "No grades yet" : `${avgScore}% Overall`}
          </h3>
          <p className="mt-1 text-sm text-blue-100/90">
            Your grades will appear here once your instructors have graded your assignments.
          </p>
        </div>
        <div className="flex h-24 w-24 flex-col items-center justify-center rounded-full border-4 border-white/25 bg-white/10">
          <span className="text-xl font-bold">{avgScore}%</span>
          <span className="text-[10px] font-semibold uppercase tracking-wider text-blue-100">
            Average
          </span>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="relative w-full max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search courses or instructors..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-800 outline-none focus:border-[#15398d]"
          />
        </div>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 outline-none focus:border-[#15398d]"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* Course Grades Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <div>
            <h3 className="text-base font-bold text-slate-900">Course Grades</h3>
            <p className="text-xs text-slate-500">Your current academic results</p>
          </div>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
            {rows.length} courses
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-100 bg-slate-50/60 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-6 py-3.5">Course</th>
                <th className="px-6 py-3.5">Instructor</th>
                <th className="px-6 py-3.5">Score</th>
                <th className="px-6 py-3.5">Grade</th>
                <th className="px-6 py-3.5">Performance</th>
                <th className="px-6 py-3.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-10 text-center text-slate-400">
                    No enrolled courses to display grades for yet.
                  </td>
                </tr>
              ) : (
                rows.map((course) => (
                  <tr key={course.enrollmentId || course.courseId}>
                    <td className="px-6 py-4">
                      <p className="font-bold text-slate-900">{course.title}</p>
                      <p className="text-[11px] text-slate-400">
                        {course.category} · 0/0 graded
                      </p>
                    </td>
                    <td className="px-6 py-4 text-slate-600">{course.instructorName}</td>
                    <td className="px-6 py-4 text-slate-400">
                      {course.grade?.score != null ? `${course.grade.score}%` : "Not graded"}
                    </td>
                    <td className="px-6 py-4 text-slate-400">
                      {course.grade?.letter || "—"}
                    </td>
                    <td className="px-6 py-4 text-slate-400">
                      {course.grade?.score != null ? "Graded" : "No grades yet"}
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                        {course.progressPercent === 100 ? "Completed" : "Enrolled"}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Grading Scale */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="text-base font-bold text-slate-900">Grading Scale</h3>
        <p className="text-xs text-slate-500">Current grading system</p>
        <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-5">
          {scale.map((item) => (
            <div
              key={item.grade}
              className="rounded-xl border border-slate-100 bg-slate-50/70 p-4 text-center"
            >
              <p className="text-lg font-extrabold text-slate-900">{item.grade}</p>
              <p className="mt-1 text-xs font-semibold text-slate-700">{item.range}</p>
              <p className="text-[11px] text-slate-400">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}