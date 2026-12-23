import { useMemo, useState } from "react";
import { Award, Calendar, Clock, Download, Eye, Layers, Share2, X, XCircle } from "lucide-react";

const FILTERS = ["All", "Earned", "In Progress"];

export function CertificatesTab({ enrollments = [], onBrowseCourses }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selectedCert, setSelectedCert] = useState(null);
  const [copiedId, setCopiedId] = useState(null);

  const allCertItems = useMemo(() => {
    return enrollments.map((course, idx) => {
      const isEarned = course.progressPercent === 100 || Boolean(course.certificate);
      const certId = course.certificate?.id || `SAGE-2026-54C65303D${idx + 1}`;
      return {
        ...course,
        isEarned,
        certId,
        issueDate: course.certificate?.issueDate || "December 8, 2026",
      };
    });
  }, [enrollments]);

  const items = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allCertItems.filter((item) => {
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.instructorName.toLowerCase().includes(q) ||
        item.certId.toLowerCase().includes(q);
      const matchesFilter =
        filter === "All" ||
        (filter === "Earned" && item.isEarned) ||
        (filter === "In Progress" && !item.isEarned);
      return matchesSearch && matchesFilter;
    });
  }, [allCertItems, search, filter]);

  const earnedCount = allCertItems.filter((i) => i.isEarned).length;
  const inProgressCount = allCertItems.filter((i) => !i.isEarned).length;
  const latestEarned = allCertItems.find((i) => i.isEarned);

  const handleShare = async (certId) => {
    const verifyUrl = `https://sage-lms-green.vercel.app/verify/${certId}`;
    try {
      await navigator.clipboard.writeText(verifyUrl);
    } catch {
      // Fallback if clipboard permission isn't granted
    }
    setCopiedId(certId);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleDownload = (item) => {
    setSelectedCert(item);
    setTimeout(() => {
      window.print();
    }, 150);
  };

  return (
    <div className="space-y-6">
      <div>
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#c8232c]">
          <Award className="h-3.5 w-3.5" />
          <span>Achievements</span>
        </span>
        <h2 className="mt-1 text-3xl font-bold text-slate-900">My Certificates</h2>
        <p className="mt-1 text-sm text-slate-500">
          View and manage your course completion certificates.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex items-start justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div>
            <p className="text-xs font-medium text-slate-500">Earned Certificates</p>
            <p className="mt-2 text-3xl font-bold text-slate-900">{earnedCount}</p>
            <p className="mt-1 text-xs text-slate-400">Certificates earned</p>
          </div>
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-[#c8232c]">
            <Award className="h-5 w-5" />
          </span>
        </div>

        <div className="flex items-start justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div>
            <p className="text-xs font-medium text-slate-500">In Progress</p>
            <p className="mt-2 text-3xl font-bold text-slate-900">{inProgressCount}</p>
            <p className="mt-1 text-xs text-slate-400">Courses progressing</p>
          </div>
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#15398d]">
            <Clock className="h-5 w-5" />
          </span>
        </div>

        <div className="flex items-start justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div>
            <p className="text-xs font-medium text-slate-500">Total Courses</p>
            <p className="mt-2 text-3xl font-bold text-slate-900">{enrollments.length}</p>
            <p className="mt-1 text-xs text-slate-400">Certificate courses</p>
          </div>
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <Layers className="h-5 w-5" />
          </span>
        </div>

        <div className="flex items-start justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div>
            <p className="text-xs font-medium text-slate-500">Latest Certificate</p>
            <p className="mt-2 text-2xl font-bold text-slate-900">
              {latestEarned ? "December" : "—"}
            </p>
            <p className="mt-1 text-xs text-slate-400">
              {latestEarned?.issueDate || "No certificates yet"}
            </p>
          </div>
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <Award className="h-5 w-5" />
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#15398d] p-6 text-white shadow-sm">
        <div>
          <p className="text-xs font-medium text-blue-200">Your Learning Achievements</p>
          <h3 className="mt-1 text-2xl font-bold">Keep learning, keep achieving.</h3>
          <p className="mt-1 text-sm text-blue-100/90">
            Every completed course brings you one step closer to your next certificate. Continue your learning journey and build a strong portfolio of achievements.
          </p>
        </div>
        <div className="flex items-center gap-3 rounded-2xl bg-white/10 px-5 py-4">
          <Award className="h-7 w-7 text-white" />
          <div>
            <p className="text-2xl font-bold leading-none">{earnedCount}</p>
            <p className="mt-1 text-xs text-blue-100">Certificates earned</p>
          </div>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search certificates..."
          className="w-full max-w-sm rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800"
        />
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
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

      {/* Heading */}
      <div>
        <h2 className="text-lg font-bold text-slate-900">Certificates &amp; Progress</h2>
        <p className="text-xs text-slate-500">
          {items.length} {items.length === 1 ? "course" : "courses"} found
        </p>
      </div>

      {enrollments.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
            <Award className="h-7 w-7" />
          </div>
          <h3 className="text-base font-bold text-slate-900">No certificates yet</h3>
          <p className="mt-1 text-sm text-slate-500">
            Complete an enrolled course to earn your certificate.
          </p>
          <button
            type="button"
            onClick={onBrowseCourses}
            className="mt-5 rounded-xl bg-[#c8232c] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#b01d25]"
          >
            Browse Courses →
          </button>
        </div>
      ) : items.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
            <XCircle className="h-7 w-7" />
          </div>
          <h3 className="text-base font-bold text-slate-900">No certificates found</h3>
          <p className="mt-1 max-w-md text-sm text-slate-500">
            We couldn&apos;t find any certificates matching your current search or filter.
          </p>
          {(search || filter !== "All") && (
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setFilter("All");
              }}
              className="mt-5 rounded-xl bg-[#c8232c] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#b01d25]"
            >
              Clear Filters
            </button>
          )}
        </div>
      ) : (
        
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {items.map((item) => (
            <div
              key={item.enrollmentId || item.courseId}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="bg-[#15398d] p-5 text-white">
                <div className="flex items-start justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
                    <Award className="h-5 w-5" />
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      item.isEarned
                        ? "bg-emerald-500/20 text-emerald-100"
                        : "bg-amber-400/20 text-amber-100"
                    }`}
                  >
                    {item.isEarned ? "Earned" : `${item.progressPercent}% Complete`}
                  </span>
                </div>
                <p className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-blue-200">
                  {item.category}
                </p>
                <h3 className="mt-1 text-lg font-bold">{item.title}</h3>
                <p className="mt-1 text-xs text-blue-100">
                  Instructor: {item.instructorName}
                </p>
              </div>

              <div className="space-y-4 p-5">
                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div className="flex items-start gap-2">
                    <Calendar className="mt-0.5 h-3.5 w-3.5 text-slate-400" />
                    <div>
                      <p className="text-[10px] font-semibold uppercase text-slate-400">
                        Issue Date
                      </p>
                      <p className="font-semibold text-slate-800">{item.issueDate}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Clock className="mt-0.5 h-3.5 w-3.5 text-slate-400" />
                    <div>
                      <p className="text-[10px] font-semibold uppercase text-slate-400">
                        Course Duration
                      </p>
                      <p className="font-semibold text-slate-800">
                        {item.durationLabel || "12 Weeks"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Layers className="mt-0.5 h-3.5 w-3.5 text-slate-400" />
                    <div>
                      <p className="text-[10px] font-semibold uppercase text-slate-400">
                        Lessons Completed
                      </p>
                      <p className="font-semibold text-slate-800">
                        {item.completedLessonsCount}/{item.lessonsCount} lessons
                      </p>
                    </div>
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold uppercase text-slate-400">
                      Certificate ID
                    </p>
                    <p className="font-mono text-[11px] font-semibold text-slate-800">
                      {item.certId}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedCert(item)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#c8232c] px-4 py-2 text-xs font-semibold text-white hover:bg-[#b01d25]"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>View Certificate</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownload(item)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleShare(item.certId)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <Share2 className="h-3.5 w-3.5" />
                    <span>{copiedId === item.certId ? "Copied!" : "Share"}</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Certificate Preview Modal */}
      {selectedCert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="relative w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Certificate of Completion
                </p>
                <p className="text-sm font-bold text-slate-900">{selectedCert.title}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6">
              <div className="border-4 border-[#15398d] p-8 text-center">
                <p className="text-sm font-extrabold tracking-widest text-[#15398d]">
                  SAGE
                </p>
                <p className="text-[10px] text-slate-500">
                  School Of Business &amp; Management
                </p>

                <h3 className="mt-5 font-serif text-2xl font-bold tracking-wide text-[#15398d]">
                  CERTIFICATE OF COMPLETION
                </h3>
                <div className="mx-auto mt-2 h-0.5 w-24 bg-[#c8232c]" />

                <p className="mt-5 text-[10px] uppercase tracking-widest text-slate-500">
                  This certificate is proudly presented to
                </p>
                <p className="mt-2 font-serif text-2xl font-semibold uppercase text-slate-900">
                  {selectedCert.studentName || "JANE DOE"}
                </p>

                <p className="mt-4 text-xs text-slate-500">
                  has successfully completed the course
                </p>
                <p className="mt-1 text-sm font-bold uppercase text-[#c8232c]">
                  {selectedCert.title}
                </p>

                <div className="mt-8 grid grid-cols-3 items-end gap-4 border-t border-slate-200 pt-4 text-xs">
                  <div>
                    <p className="font-semibold text-slate-800">{selectedCert.issueDate}</p>
                    <p className="text-[10px] text-slate-400">Date</p>
                  </div>
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#15398d] text-[10px] font-bold text-white">
                    SAGE
                  </div>
                  <div>
                    <p className="font-semibold text-[#15398d]">
                      {selectedCert.instructorName}
                    </p>
                    <p className="text-[10px] text-slate-400">Instructor</p>
                  </div>
                </div>

                <p className="mt-6 text-[10px] text-slate-400">
                  Certificate ID: {selectedCert.certId} | Verify at sage-lms-green.vercel.app/verify
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}