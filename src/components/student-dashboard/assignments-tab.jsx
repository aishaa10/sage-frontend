import { useMemo, useState } from "react";
import { AlertCircle, CheckCircle2, FileText, Search, Send } from "lucide-react";

const FILTERS = ["All", "Pending", "Submitted", "Graded"];

export function AssignmentsTab({ enrollments = [], summary }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const assignments = useMemo(() => {
    const q = search.trim().toLowerCase();
    return (summary?.allAssignments || []).filter((item) => {
      const matchesSearch =
        !q ||
        String(item.title || "").toLowerCase().includes(q) ||
        String(item.courseTitle || "").toLowerCase().includes(q);
      const status = String(item.status || "PENDING").toUpperCase();
      const matchesFilter =
        filter === "All" ||
        (filter === "Pending" && status === "PENDING") ||
        (filter === "Submitted" && status === "SUBMITTED") ||
        (filter === "Graded" && (status === "GRADED" || item.score != null));
      return matchesSearch && matchesFilter;
    });
  }, [summary?.allAssignments, search, filter]);

  const kpis = [
    {
      label: "Total",
      value: summary?.allAssignments?.length ?? 0,
      sub: "All assignments",
      icon: FileText,
      iconBg: "bg-blue-50 text-[#15398d]",
    },
    {
      label: "Pending",
      value: summary?.pendingAssignments?.length ?? 0,
      sub: "Need your attention",
      icon: AlertCircle,
      iconBg: "bg-red-50 text-[#c8232c]",
    },
    {
      label: "Submitted",
      value: summary?.submittedAssignments?.length ?? 0,
      sub: "Awaiting review",
      icon: Send,
      iconBg: "bg-amber-50 text-amber-600",
    },
    {
      label: "Average Score",
      value: `${summary?.averageAssignmentScore ?? 0}%`,
      sub: `${summary?.gradedAssignments?.length ?? 0} graded assignments`,
      icon: CheckCircle2,
      iconBg: "bg-emerald-50 text-emerald-600",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-[#c8232c]">Academic Work</p>
          <h2 className="mt-0.5 text-3xl font-bold text-slate-900">Assignments</h2>
          <p className="mt-1 text-sm text-slate-500">
            Keep track of your assignments, submissions and grades.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm ring-1 ring-slate-200">
          <FileText className="h-3.5 w-3.5 text-[#15398d]" />
          <span>{summary?.allAssignments?.length ?? 0} total assignments</span>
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

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="relative w-full max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search assignments..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-800 outline-none focus:border-[#15398d]"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`cursor-pointer rounded-xl px-4 py-2 text-xs font-semibold transition ${
                filter === f
                  ? "bg-[#15398d] text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {assignments.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white px-6 py-20 text-center shadow-sm">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
            <FileText className="h-7 w-7" />
          </div>
          <h3 className="text-base font-bold text-slate-900">No assignments found</h3>
          <p className="mt-1 text-sm text-slate-500">
            {enrollments.length === 0
              ? "No assignments have been published for your courses yet."
              : "No assignments match your current search or filter."}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {assignments.map((item) => (
            <div
              key={item.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div>
                <p className="text-[11px] font-bold uppercase text-[#c8232c]">
                  {item.courseTitle}
                </p>
                <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
                <p className="text-xs text-slate-500">Due: {item.dueDate || "TBD"}</p>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                {item.status || "PENDING"}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}