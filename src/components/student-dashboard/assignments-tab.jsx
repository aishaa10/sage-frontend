import { useMemo, useState } from "react";
import { FileText } from "lucide-react";

const FILTERS = ["All", "Pending", "Submitted", "Graded"];

export function AssignmentsTab({ enrollments, summary, onBrowseCourses }) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const avgScore = useMemo(() => {
    if (summary.gradedAssignments.length === 0) return 0;
    const total = summary.gradedAssignments.reduce((acc, a) => acc + a.score, 0);
    return Math.round(total / summary.gradedAssignments.length);
  }, [summary.gradedAssignments]);

  const filteredAssignments = useMemo(() => {
    const q = search.trim().toLowerCase();
    return summary.allAssignments.filter((item) => {
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.courseTitle?.toLowerCase().includes(q);
      const matchesStatus =
        statusFilter === "All" ||
        item.status === statusFilter.toUpperCase();
      return matchesQuery && matchesStatus;
    });
  }, [summary.allAssignments, search, statusFilter]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-[#15398d]">
            Academic Work
          </p>
          <h2 className="text-2xl font-bold text-slate-900">Assignments</h2>
          <p className="text-sm text-slate-500">
            Keep track of your assignments, submissions and grades.
          </p>
        </div>
        <span className="rounded-md bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700">
          {summary.allAssignments.length} total assignments
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs text-slate-500">Total</p>
          <p className="mt-2 text-2xl font-bold">{summary.allAssignments.length}</p>
          <p className="mt-1 text-xs text-slate-400">All assignments</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs text-slate-500">Pending</p>
          <p className="mt-2 text-2xl font-bold">{summary.pendingAssignments.length}</p>
          <p className="mt-1 text-xs text-slate-400">Need your attention</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs text-slate-500">Submitted</p>
          <p className="mt-2 text-2xl font-bold">{summary.submittedAssignments.length}</p>
          <p className="mt-1 text-xs text-slate-400">Awaiting review</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs text-slate-500">Average Score</p>
          <p className="mt-2 text-2xl font-bold">{avgScore}%</p>
          <p className="mt-1 text-xs text-slate-400">
            {summary.gradedAssignments.length} graded assignments
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          disabled={summary.allAssignments.length === 0}
          placeholder="Search assignments..."
          className="w-full max-w-sm rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 disabled:cursor-not-allowed disabled:text-slate-400"
        />
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              disabled={summary.allAssignments.length === 0}
              onClick={() => setStatusFilter(filter)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
                statusFilter === filter
                  ? "bg-[#15398d] text-white"
                  : "bg-slate-100 text-slate-600 disabled:text-slate-400"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {filteredAssignments.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-12 text-center shadow-sm">
          <FileText className="mb-3 h-7 w-7 text-slate-400" />
          <h3 className="text-base font-semibold text-slate-900">No assignments found</h3>
          <p className="mt-1 text-sm text-slate-500">
            {enrollments.length === 0
              ? "Enroll in a course to see published assignments."
              : "No assignments have been published for your courses yet."}
          </p>
          {enrollments.length === 0 && (
            <button
              type="button"
              onClick={onBrowseCourses}
              className="mt-4 rounded-lg bg-[#c8232c] px-4 py-2 text-xs font-semibold text-white hover:bg-[#b01d25]"
            >
              Browse Courses →
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          {filteredAssignments.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <div>
                <p className="text-sm font-semibold text-slate-900">{item.title}</p>
                <p className="text-xs text-slate-500">{item.courseTitle}</p>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                {item.status}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}