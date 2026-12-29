
import { useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  FileText,
  FolderOpen,
  PlayCircle,
} from "lucide-react";

export function CoursePlayerTab({
  course,
  onBack,
  onToggleLessonComplete,
  onSaveLessonNote,
  onSelectLesson,
}) {
  // Use only the real modules and lessons returned by the backend.
  const modules = course.modules || [];

  const flatLessons = modules.flatMap(
    (module) => module.lessons || []
  );

  // Restore the last saved lesson when available.
  const initialLessonId =
    course.resumeLessonId || flatLessons[0]?.id || "";

  const initialLesson = flatLessons.find(
    (lesson) => lesson.id === initialLessonId
  );

  const [activeLessonId, setActiveLessonId] = useState(
    initialLessonId
  );

  const [subTab, setSubTab] = useState("lesson");

  const [openModuleIds, setOpenModuleIds] = useState(() =>
    modules.map((module) => module.id)
  );

  const [noteDraft, setNoteDraft] = useState(
    initialLesson?.notes || ""
  );

  const [savedNotice, setSavedNotice] = useState(false);

  // Find the selected lesson.
  const activeIndex = Math.max(
    0,
    flatLessons.findIndex(
      (lesson) => lesson.id === activeLessonId
    )
  );

  const activeLesson =
    flatLessons[activeIndex] || flatLessons[0];

  // These values come from the backend's course progress endpoint.
  const completedLessonsCount =
    Number(course.completedLessonsCount) || 0;

  const progressPercent =
    Number(course.progressPercent) || 0;

  const totalRequiredLessons =
    Number(course.lessonsCount) || flatLessons.length;

  const toggleModule = (moduleId) => {
    setOpenModuleIds((previous) =>
      previous.includes(moduleId)
        ? previous.filter((id) => id !== moduleId)
        : [...previous, moduleId]
    );
  };

  
  const selectLesson = (lesson) => {
  setActiveLessonId(lesson.id);
  setNoteDraft(lesson.notes || "");
  setSavedNotice(false);

  onSelectLesson?.(
    course.courseId || course.id,
    lesson.id
  );
};
  const handlePrev = () => {
    if (activeIndex > 0) {
      selectLesson(flatLessons[activeIndex - 1]);
    }
  };

  const handleNext = () => {
    if (activeIndex < flatLessons.length - 1) {
      selectLesson(flatLessons[activeIndex + 1]);
    }
  };

  const handleMarkCompleted = () => {
    if (!activeLesson || activeLesson.completed) return;

    onToggleLessonComplete?.(
      course.courseId || course.id,
      activeLesson.id
    );
  };

  const handleNoteSave = async (event) => {
    event.preventDefault();

    if (!activeLesson) return;

    try {
      await onSaveLessonNote?.(
        course.courseId || course.id,
        activeLesson.id,
        noteDraft
      );

      setSavedNotice(true);
    } catch {
      setSavedNotice(false);
    }
  };

  const formatLevel = (level) => {
    if (!level || level === "ALL_LEVELS") {
      return "All Levels";
    }

    return level.charAt(0) + level.slice(1).toLowerCase();
  };

  if (!activeLesson) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <p className="text-sm font-semibold text-slate-800">
          No lessons available for this course yet.
        </p>

        <button
          type="button"
          onClick={onBack}
          className="mt-4 rounded-lg bg-[#15398d] px-4 py-2 text-xs font-semibold text-white"
        >
          ← Back to My Courses
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Top Course Header Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back</span>
            </button>

            <div className="flex h-14 w-24 shrink-0 items-center justify-center rounded-xl bg-[#0f172a] px-2 text-center text-[10px] font-bold text-amber-300">
              {course.title}
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-[#15398d]">
                  {course.category || "Course"}
                </span>

                <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                  {formatLevel(course.level)}
                </span>
              </div>

              <h2 className="mt-1 text-lg font-bold text-slate-900">
                {course.title}
              </h2>

              <p className="text-xs text-slate-500">
                By {course.instructorName || "Instructor"}
              </p>
            </div>
          </div>

          <div className="min-w-[180px] text-right">
            <p className="text-xs font-semibold text-slate-700">
              {progressPercent}% completed
            </p>

            <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-[#c8232c] transition-all"
                style={{
                  width: `${progressPercent}%`,
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main Stage + Curriculum Sidebar */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          {/* Sub-navigation Tabs */}
          <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
            {[
              {
                id: "lesson",
                label: "Lesson",
                icon: PlayCircle,
              },
              {
                id: "notes",
                label: "Notes",
                icon: FileText,
              },
              {
                id: "resources",
                label: "Resources",
                icon: FolderOpen,
              },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = subTab === tab.id;

              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSubTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                    isActive
                      ? "bg-[#15398d] text-white"
                      : "bg-white text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Lesson Tab */}
          {subTab === "lesson" && (
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              {/* Video / Media Stage */}
              <div className="flex aspect-video w-full flex-col items-center justify-center bg-[#070B14] px-6 text-center text-white">
                <PlayCircle className="mb-3 h-12 w-12 text-white/60" />

                <p className="text-sm font-semibold">
                  Lesson media is not available yet
                </p>

                <p className="mt-2 max-w-sm text-xs leading-relaxed text-white/60">
                  The lesson content is available below. Video or audio
                  material will appear here when it has been uploaded.
                </p>
              </div>

              {/* Lesson Controls & Details */}
              <div className="space-y-4 p-5">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                  <div className="text-xs text-slate-500">
                    Lesson {activeIndex + 1} of {flatLessons.length} ·{" "}
                    {activeLesson.durationMinutes
                      ? `${activeLesson.durationMinutes} min`
                      : "Duration unavailable"}
                  </div>

                  <button
                    type="button"
                    onClick={handleMarkCompleted}
                    disabled={activeLesson.completed}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                      activeLesson.completed
                        ? "cursor-not-allowed bg-emerald-600 text-white"
                        : "bg-[#c8232c] text-white hover:bg-[#b01d25]"
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />

                    <span>
                      {activeLesson.completed
                        ? "Completed"
                        : "Mark as Completed"}
                    </span>
                  </button>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    {activeLesson.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {activeLesson.summary ||
                      "No additional lesson description is available yet."}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    disabled={activeIndex === 0}
                    onClick={handlePrev}
                    className="rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    ← Previous Lesson
                  </button>

                  <button
                    type="button"
                    disabled={activeIndex === flatLessons.length - 1}
                    onClick={handleNext}
                    className="rounded-lg bg-[#15398d] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#102b6b] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Next Lesson →
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Notes Tab */}
          {subTab === "notes" && (
            <form
              onSubmit={handleNoteSave}
              className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Lesson Notes
                </h3>

                <p className="text-xs text-slate-500">
                  Jot down key takeaways for {activeLesson.title}.
                </p>
              </div>

              <textarea
                rows={7}
                value={noteDraft}
                onChange={(event) => {
                  setNoteDraft(event.target.value);
                  setSavedNotice(false);
                }}
                placeholder="Write your notes here..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm text-slate-800"
              />

              <div className="flex items-center justify-between">
                <span className="text-xs text-emerald-600">
                  {savedNotice
                    ? "Note saved for this lesson."
                    : ""}
                </span>

                <button
                  type="submit"
                  className="rounded-lg bg-[#15398d] px-4 py-2 text-xs font-semibold text-white hover:bg-[#102b6b]"
                >
                  Save Note
                </button>
              </div>
            </form>
          )}

          {/* Resources Tab */}
          {subTab === "resources" && (
            <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="text-base font-bold text-slate-900">
                Lesson Resources
              </h3>

              <p className="text-xs text-slate-500">
                Supplementary files and reference material for this lesson.
              </p>

              {(activeLesson.resources || []).length > 0 ? (
                <div className="divide-y divide-slate-100 pt-2">
                  {activeLesson.resources.map((resource) => (
                    <div
                      key={resource.id}
                      className="flex items-center justify-between py-3 text-xs"
                    >
                      <div>
                        <p className="font-semibold text-slate-800">
                          {resource.name}
                        </p>

                        <p className="text-[11px] text-slate-400">
                          {resource.type}
                        </p>
                      </div>

                      <span className="rounded-md bg-slate-100 px-2.5 py-1 font-medium text-slate-600">
                        Available
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="rounded-lg bg-slate-50 p-4 text-xs text-slate-500">
                  No resources have been uploaded for this lesson yet.
                </p>
              )}
            </div>
          )}
        </div>

        {/* Right Curriculum Sidebar */}
        <aside className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="border-b border-slate-100 pb-3">
            <h3 className="text-sm font-bold text-slate-900">
              Course Content
            </h3>

            <p className="mt-1 text-xs text-slate-500">
              {progressPercent}% complete · {completedLessonsCount} of{" "}
              {totalRequiredLessons} required lessons
            </p>
          </div>

          <div className="mt-3 space-y-3">
            {modules.map((module) => {
              const isOpen = openModuleIds.includes(module.id);

              return (
                <div
                  key={module.id}
                  className="overflow-hidden rounded-xl border border-slate-200"
                >
                  <button
                    type="button"
                    onClick={() => toggleModule(module.id)}
                    className="flex w-full items-center justify-between bg-slate-50 px-3 py-2.5 text-left text-xs font-bold text-slate-800"
                  >
                    <span>{module.title}</span>

                    {isOpen ? (
                      <ChevronUp className="h-4 w-4 text-slate-500" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-slate-500" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="divide-y divide-slate-100">
                      {(module.lessons || []).map((lesson, index) => {
                        const selected =
                          lesson.id === activeLesson.id;

                        return (
                          <button
                            key={lesson.id}
                            type="button"
                            onClick={() => selectLesson(lesson)}
                            className={`flex w-full items-center justify-between gap-2 px-3 py-2.5 text-left text-xs transition ${
                              selected
                                ? "bg-[#15398d]/10 font-semibold text-[#15398d]"
                                : "text-slate-700 hover:bg-slate-50"
                            }`}
                          >
                            <span className="truncate">
                              {index + 1}. {lesson.title}
                            </span>

                            <span
                              className={`shrink-0 text-[11px] ${
                                lesson.completed
                                  ? "font-semibold text-emerald-600"
                                  : "text-slate-400"
                              }`}
                            >
                              {lesson.completed
                                ? "✓"
                                : lesson.durationMinutes
                                  ? `${lesson.durationMinutes}m`
                                  : "—"}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </aside>
      </div>
    </div>
  );
}
