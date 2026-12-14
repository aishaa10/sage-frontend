import { useMemo, useState } from "react";
import { LogOut } from "lucide-react";
import { DashboardOverview } from "../components/student-dashboard/dashboard-overview";
import { MyCoursesTab } from "../components/student-dashboard/my-courses-tab";
import { AssignmentsTab } from "../components/student-dashboard/assignments-tab";
import { GradesTab } from "../components/student-dashboard/grades-tab";
import { CertificatesTab } from "../components/student-dashboard/certificates-tab";
import { CourseLibraryTab } from "../components/student-dashboard/course-library-tab";
import { MyReviewsTab } from "../components/student-dashboard/my-reviews-tab";
import { ProfileTab } from "../components/student-dashboard/profile-tab";
import { CoursePlayerTab } from "../components/student-dashboard/course-player-tab";

const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard" },
  { id: "my-courses", label: "My Courses" },
  { id: "assignments", label: "Assignments" },
  { id: "grades", label: "Grades" },
  { id: "certificates", label: "Certificates" },
  { id: "course-library", label: "Course Library" },
  { id: "my-reviews", label: "My Reviews" },
  { id: "profile", label: "Profile" },
];

export default function StudentDashboard({
  student = {
    fullName: "jane doe",
    initials: "JD",
    email: "aishatejay@gmail.com",
    phoneNumber: "",
    location: "",
  },
  catalogCourses = [],
  initialEnrollments = [],
  onSignOut,
}) {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [enrollments, setEnrollments] = useState(initialEnrollments);
  const [reviews, setReviews] = useState([]);
  const [playerCourseId, setPlayerCourseId] = useState(null);

  const summary = useMemo(() => {
    const totalEnrolled = enrollments.length;
    const completedCourses = enrollments.filter((e) => e.progressPercent === 100);
    const inProgressCourses = enrollments.filter(
      (e) => e.progressPercent > 0 && e.progressPercent < 100
    );
    const notStartedCourses = enrollments.filter((e) => e.progressPercent === 0);

    const allAssignments = enrollments.flatMap((e) => e.assignments || []);
    const pendingAssignments = allAssignments.filter((a) => a.status === "PENDING");
    const submittedAssignments = allAssignments.filter((a) => a.status === "SUBMITTED");
    const gradedAssignments = allAssignments.filter((a) => a.score != null);

    const earnedCertificates = enrollments.filter((e) => Boolean(e.certificate));
    const totalCompletedLessons = enrollments.reduce(
      (sum, e) => sum + (e.completedLessonsCount || 0),
      0
    );
    const totalLearningMinutes = enrollments.reduce(
      (sum, e) => sum + (e.learningTimeMinutes || 0),
      0
    );

    const averageCourseProgress =
      totalEnrolled === 0
        ? 0
        : Math.round(
            enrollments.reduce((sum, e) => sum + (e.progressPercent || 0), 0) /
              totalEnrolled
          );

    return {
      totalEnrolled,
      completedCourses,
      inProgressCourses,
      notStartedCourses,
      allAssignments,
      pendingAssignments,
      submittedAssignments,
      gradedAssignments,
      earnedCertificates,
      totalCompletedLessons,
      totalLearningMinutes,
      averageCourseProgress,
    };
  }, [enrollments]);

  const activePlayerCourse = useMemo(
    () =>
      enrollments.find((e) => (e.courseId || e.id) === playerCourseId) || null,
    [enrollments, playerCourseId]
  );

  const handleEnrollCourse = (course) => {
    setEnrollments((prev) => {
      if (prev.some((item) => item.courseId === course.id)) return prev;
      return [
        ...prev,
        {
          enrollmentId: `enr-${prev.length + 1}`,
          courseId: course.id,
          title: course.title,
          category: course.category,
          level: course.level,
          instructorName: course.instructorName,
          durationLabel: course.durationLabel || "12 Weeks",
          lessonsCount: course.lessonsCount || 1,
          completedLessonsCount: 0,
          studentsCount: (course.studentsCount || 0) + 1,
          progressPercent: 0,
          learningTimeMinutes: 0,
          enrolledAt: "Today",
          assignments: [],
          grade: null,
          certificate: null,
          modules: course.modules || [],
        },
      ];
    });
  };

  const handleOpenCoursePlayer = (course) => {
    const targetId = course.courseId || course.id;
    setPlayerCourseId(targetId);
    setActiveTab("course-player");
  };

  const handleToggleLessonComplete = (targetCourseId, lessonId) => {
    setEnrollments((prev) =>
      prev.map((course) => {
        if ((course.courseId || course.id) !== targetCourseId) return course;

        if (Array.isArray(course.modules) && course.modules.length > 0) {
          const updatedModules = course.modules.map((mod) => ({
            ...mod,
            lessons: (mod.lessons || []).map((lesson) =>
              lesson.id === lessonId
                ? { ...lesson, completed: !lesson.completed }
                : lesson
            ),
          }));

          const allLessons = updatedModules.flatMap((m) => m.lessons || []);
          const totalLessons = Math.max(1, allLessons.length);
          const nextCompleted = allLessons.filter((l) => l.completed).length;
          const nextProgress = Math.round((nextCompleted / totalLessons) * 100);
          const nextMinutes = allLessons
            .filter((l) => l.completed)
            .reduce((sum, l) => sum + (Number(l.durationMinutes) || 5), 0);

          return {
            ...course,
            modules: updatedModules,
            lessonsCount: totalLessons,
            completedLessonsCount: nextCompleted,
            progressPercent: nextProgress,
            learningTimeMinutes: nextMinutes,
          };
        }

        const totalLessons = Math.max(1, Number(course.lessonsCount) || 1);
        const currentCompleted = Number(course.completedLessonsCount) || 0;
        const nextCompleted =
          currentCompleted >= totalLessons
            ? Math.max(0, totalLessons - 1)
            : Math.min(totalLessons, currentCompleted + 1);

        const nextProgress = Math.round((nextCompleted / totalLessons) * 100);
        const nextMinutes = nextCompleted * 5;

        return {
          ...course,
          completedLessonsCount: nextCompleted,
          progressPercent: nextProgress,
          learningTimeMinutes: nextMinutes,
        };
      })
    );
  };

  const handleSaveLessonNote = (targetCourseId, lessonId, noteText) => {
    setEnrollments((prev) =>
      prev.map((course) => {
        if ((course.courseId || course.id) !== targetCourseId) return course;
        if (!Array.isArray(course.modules) || course.modules.length === 0) {
          return course;
        }
        return {
          ...course,
          modules: course.modules.map((mod) => ({
            ...mod,
            lessons: (mod.lessons || []).map((lesson) =>
              lesson.id === lessonId ? { ...lesson, notes: noteText } : lesson
            ),
          })),
        };
      })
    );
  };

  const goToLibrary = () => setActiveTab("course-library");

  return (
    <div className="flex min-h-screen bg-slate-100 text-slate-900">
      {/* Sidebar */}
      <aside className="flex w-60 shrink-0 flex-col justify-between bg-[#15398d] text-white">
        <div>
          <div className="border-b border-white/10 p-4">
            <p className="text-lg font-extrabold tracking-tight">SAGE</p>
            <p className="text-[11px] text-blue-100/80">
              School Of Business &amp; Management
            </p>
          </div>

          <div className="mx-3 mt-4 flex items-center gap-3 rounded-xl bg-white/10 p-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#c8232c] text-xs font-bold">
              {student.initials}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{student.fullName}</p>
              <p className="text-[11px] text-blue-100/80">Student</p>
            </div>
          </div>

          <p className="mt-6 px-4 text-[10px] font-semibold uppercase tracking-wider text-blue-200/70">
            Main Menu
          </p>
          <nav className="mt-2 space-y-1 px-2">
            {NAV_ITEMS.map((item) => {
              const active =
                activeTab === item.id ||
                (activeTab === "course-player" && item.id === "my-courses");
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`flex w-full items-center rounded-lg px-3 py-2 text-left text-xs font-medium transition ${
                    active
                      ? "bg-white font-semibold text-[#15398d] shadow-sm"
                      : "text-blue-100 hover:bg-white/10"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="border-t border-white/10 p-3">
          <button
            type="button"
            onClick={onSignOut}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-blue-100 hover:bg-white/10"
          >
            <LogOut className="h-4 w-4" />
            <span>Sign out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-6 py-3">
          <div>
            <h1 className="text-lg font-bold text-slate-900">Student Dashboard</h1>
            <p className="text-xs text-slate-500">Continue your learning journey</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="rounded-lg bg-[#15398d] px-3 py-1.5 text-xs font-medium text-white">
              Mon, Dec 14, 2026
            </span>
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#c8232c] text-xs font-bold text-white">
                {student.initials}
              </span>
              <div className="hidden text-left sm:block">
                <p className="text-xs font-semibold text-slate-800">{student.fullName}</p>
                <p className="text-[11px] text-slate-400">Student</p>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-6">
          {activeTab === "dashboard" && (
            <DashboardOverview
              student={student}
              enrollments={enrollments}
              summary={summary}
              onBrowseCourses={goToLibrary}
              onOpenMyCourses={() => setActiveTab("my-courses")}
            />
          )}

          {activeTab === "my-courses" && (
            <MyCoursesTab
              enrollments={enrollments}
              summary={summary}
              onBrowseCourses={goToLibrary}
              onOpenCourse={handleOpenCoursePlayer}
            />
          )}

          {activeTab === "course-player" && activePlayerCourse && (
            <CoursePlayerTab
              course={activePlayerCourse}
              onBack={() => setActiveTab("my-courses")}
              onToggleLessonComplete={handleToggleLessonComplete}
              onSaveLessonNote={handleSaveLessonNote}
            />
          )}

          {activeTab === "assignments" && (
            <AssignmentsTab
              enrollments={enrollments}
              summary={summary}
              onBrowseCourses={goToLibrary}
            />
          )}

          {activeTab === "grades" && (
            <GradesTab
              enrollments={enrollments}
              onBrowseCourses={goToLibrary}
            />
          )}

          {activeTab === "certificates" && (
            <CertificatesTab
              enrollments={enrollments}
              summary={summary}
              onBrowseCourses={goToLibrary}
            />
          )}

          {activeTab === "course-library" && (
            <CourseLibraryTab
              courses={catalogCourses}
              enrolledCourseIds={enrollments.map((e) => e.courseId)}
              onEnrollCourse={handleEnrollCourse}
              onContinueCourse={handleOpenCoursePlayer}
            />
          )}

          {activeTab === "my-reviews" && (
            <MyReviewsTab
              enrollments={enrollments}
              reviews={reviews}
              onSubmitReview={(newReview) =>
                setReviews((prev) => [
                  { id: `rev-${prev.length + 1}`, ...newReview },
                  ...prev,
                ])
              }
              onBrowseCourses={goToLibrary}
            />
          )}

          {activeTab === "profile" && (
            <ProfileTab student={student} summary={summary} />
          )}
        </main>
      </div>
    </div>
  );
}