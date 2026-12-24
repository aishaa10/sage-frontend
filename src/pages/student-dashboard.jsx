import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Award,
  Bell,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileText,
  GraduationCap,
  LayoutGrid,
  Library,
  LogOut,
  Search,
  Star,
  User,
} from "lucide-react";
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
  { id: "dashboard", label: "Dashboard", icon: LayoutGrid },
  { id: "my-courses", label: "My Courses", icon: BookOpen },
  { id: "assignments", label: "Assignments", icon: FileText },
  { id: "grades", label: "Grades", icon: GraduationCap },
  { id: "certificates", label: "Certificates", icon: Award },
  { id: "course-library", label: "Course Library", icon: Library },
  { id: "my-reviews", label: "My Reviews", icon: Star },
  { id: "profile", label: "Profile", icon: User },
];

export default function StudentDashboard({
  student = {
    fullName: "Student",
    initials: "ST",
    email: "",
    phoneNumber: "",
    location: "",
  },
  catalogCourses = [],
  initialEnrollments = [],
  onSignOut,
}) 
{
const navigate = useNavigate();
  const location = useLocation();
  const routeTab = location.state?.activeTab;
  const [activeTab, setActiveTab] = useState(routeTab || "dashboard");
  const [lastRouteTab, setLastRouteTab] = useState(routeTab);
  const [collapsed, setCollapsed] = useState(false);
  const [enrollments, setEnrollments] = useState(initialEnrollments);
  const [reviews, setReviews] = useState([]);
  const [playerCourseId, setPlayerCourseId] = useState(null);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const notifRef = useRef(null);

  if (routeTab && routeTab !== lastRouteTab) {
    setLastRouteTab(routeTab);
    setActiveTab(routeTab);
  }
  useEffect(() => {
    if (!notificationsOpen) return;
    const onDocClick = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotificationsOpen(false);
      }
    };
    
  const onKeyDown = (e) => {
    if (e.key === "Escape") setNotificationsOpen(false);
  };
  document.addEventListener("mousedown", onDocClick);
  document.addEventListener("keydown", onKeyDown);
  return () => {
    document.removeEventListener("mousedown", onDocClick);
    document.removeEventListener("keydown", onKeyDown);
  };
}, [notificationsOpen]);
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

    const earnedCertificates = enrollments.filter(
      (e) => e.progressPercent === 100 || Boolean(e.certificate)
    );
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
    () => enrollments.find((e) => (e.courseId || e.id) === playerCourseId) || null,
    [enrollments, playerCourseId]
  );

  const handleEnrollCourse = (course) => {
    setEnrollments((prev) => {
      if (prev.some((item) => item.courseId === course.id)) return prev;

      const enrolledAt = new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });

      const enrollmentId =
        typeof crypto !== "undefined" && crypto.randomUUID
          ? `enr-${crypto.randomUUID()}`
          : `enr-${Date.now()}`;

      return [
        ...prev,
        {
          enrollmentId,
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
          enrolledAt,
          image: course.image || "",
          assignments: [],
          grade: null,
          certificate: null,
          modules: course.modules || [],
        },
      ];
    });

    setActiveTab("my-courses");
  };


  const handleOpenCoursePlayer = (course) => {
    setPlayerCourseId(course.courseId || course.id);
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

        return {
          ...course,
          completedLessonsCount: nextCompleted,
          progressPercent: Math.round((nextCompleted / totalLessons) * 100),
          learningTimeMinutes: nextCompleted * 5,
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

  const goToMainCourses = () => navigate("/courses");
  const goToLibrary = () => setActiveTab("course-library");

  const handleSignOut = () => {
    setEnrollments([]);
    setReviews([]);
    setPlayerCourseId(null);
    setNotificationsOpen(false);
    setActiveTab("dashboard");
    onSignOut?.();
  };

  return (
    <div className="flex min-h-screen bg-[#f8fafc] text-slate-900">
      {/* Sidebar */}
      <aside
        className={`relative flex shrink-0 flex-col justify-between bg-[#15398d] text-white transition-all duration-200 ${
          collapsed ? "w-20" : "w-64"
        }`}
      >
        {/* Collapse Toggle Pill */}
        <button
          type="button"
          onClick={() => setCollapsed((prev) => !prev)}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="absolute -right-3.5 top-1/2 z-20 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-sm hover:text-[#15398d]"
        >
          {collapsed ? (
            <ChevronRight className="h-3.5 w-3.5" />
          ) : (
            <ChevronLeft className="h-3.5 w-3.5" />
          )}
        </button>

        <div>
          {/* Brand Header */}
          <div className="flex items-center gap-3 border-b border-white/10 px-5 py-5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#c8232c] text-xs font-extrabold text-white shadow-sm">
              SI
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <p className="text-base font-extrabold leading-tight tracking-tight">
                  SAGE
                </p>
                <p className="truncate text-[10px] leading-tight text-blue-100/80">
                  School Of Business &amp; Management
                </p>
              </div>
            )}
          </div>

          {/* Student Mini Profile Card */}
          <div className="mx-3 mt-4 flex items-center gap-3 rounded-2xl bg-white/10 p-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-xs font-bold text-[#15398d]">
              {student.initials}
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">{student.fullName}</p>
                <p className="text-[11px] text-blue-100/80">Student</p>
              </div>
            )}
          </div>

          {!collapsed && (
            <p className="mt-6 px-5 text-[10px] font-semibold uppercase tracking-widest text-blue-200/70">
              Main Menu
            </p>
          )}

          <nav className="mt-3 space-y-1.5 px-3">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active =
                activeTab === item.id ||
                (activeTab === "course-player" && item.id === "my-courses");
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition ${
                    active
                      ? "bg-white font-semibold text-[#15398d] shadow-sm"
                      : "text-blue-100/90 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {!collapsed && <span>{item.label}</span>}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="border-t border-white/10 p-3">
          <button
            type="button"
            onClick={handleSignOut}
            className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-blue-100/90 hover:bg-white/10 hover:text-white"
          >
            <LogOut className="h-4 w-4 shrink-0" />
            {!collapsed && <span>Sign out</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-white px-7 py-4">
          <div>
            <h1 className="text-xl font-bold text-slate-900">Student Dashboard</h1>
            <p className="text-xs text-slate-500">Continue your learning journey</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#15398d] px-4 py-2 text-xs font-medium text-white shadow-sm">
              <Clock className="h-3.5 w-3.5" />
              <span>Wed, Dec 23, 2026</span>
            </span>

            <div className="relative hidden sm:block">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search..."
                className="w-48 rounded-full border border-slate-200 bg-slate-50 py-1.5 pl-9 pr-4 text-xs text-slate-700 outline-none focus:border-[#15398d]"
              />
            </div>

            <div className="relative" ref={notifRef}>
  <button
    type="button"
    onClick={() => setNotificationsOpen((prev) => !prev)}
    aria-expanded={notificationsOpen}
    aria-label="Notifications"
    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 hover:bg-slate-50"
  >
    <Bell className="h-4 w-4" />
  </button>

  {notificationsOpen && (
    <div className="absolute right-0 z-50 mt-2 w-80 rounded-xl border border-slate-200 bg-white p-4 shadow-xl">
      <div className="border-b border-slate-100 pb-2.5">
        <p className="text-sm font-bold text-slate-900">Notifications</p>
        <p className="text-xs text-slate-400">You&apos;re all caught up</p>
      </div>
      <div className="flex flex-col items-center justify-center px-3 py-8 text-center">
        <Bell className="h-6 w-6 text-slate-300" />
        <p className="mt-2.5 text-xs font-semibold text-slate-700">
          No notifications yet
        </p>
        <p className="mt-1 text-[11px] text-slate-400">
          New activity will appear here automatically.
        </p>
      </div>
    </div>
  )}
</div>

            <div className="flex items-center gap-2.5 pl-1">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#c8232c] text-xs font-bold text-white">
                {student.initials}
              </span>
              <div className="hidden text-left sm:block">
                <p className="text-xs font-semibold text-slate-800">{student.fullName}</p>
                <p className="text-[11px] text-slate-400">Student</p>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-7">
          {activeTab === "dashboard" && (
            <DashboardOverview
              student={student}
              enrollments={enrollments}
              summary={summary}
              onBrowseCourses={goToMainCourses}
              onOpenMyCourses={() => setActiveTab("my-courses")}
              onOpenAssignments={() => setActiveTab("assignments")}
              onOpenCourse={handleOpenCoursePlayer}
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