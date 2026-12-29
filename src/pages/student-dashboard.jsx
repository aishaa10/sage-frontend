import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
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
import { apiRequest } from "../services/api";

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

const getEnrollmentId = (enrollment) =>
  enrollment?.courseId || enrollment?.id || null;

const matchesCourse = (enrollment, targetId) =>
  getEnrollmentId(enrollment) === targetId;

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
  accessToken,
  onSignOut,
}) {
  const location = useLocation();

  const [activeTab, setActiveTab] = useState(
    location.state?.activeTab || "dashboard"
  );

  const [collapsed, setCollapsed] = useState(false);
  const [enrollments, setEnrollments] = useState(initialEnrollments);
  const [isLoadingEnrollments, setIsLoadingEnrollments] = useState(
    Boolean(accessToken)
  );
  const [dashboardError, setDashboardError] = useState("");
  const [reviews, setReviews] = useState([]);
  const [playerCourseId, setPlayerCourseId] = useState(null);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [isLoadingPlayer, setIsLoadingPlayer] = useState(false);
  const [playerError, setPlayerError] = useState("");

  const notifRef = useRef(null);

  const catalogBySlug = useMemo(() => {
    const map = new Map();
    for (const course of catalogCourses) {
      if (course?.slug) {
        map.set(course.slug, course);
      }
    }
    return map;
  }, [catalogCourses]);

  const formattedDate = useMemo(
    () =>
      new Date().toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
    []
  );

  // Reusable loader for explicit actions (like after enrolling in a course).
  const refreshEnrollments = useCallback(async () => {
    if (!accessToken) {
      setIsLoadingEnrollments(false);
      return;
    }

    setIsLoadingEnrollments(true);

    try {
      const response = await apiRequest("/api/v1/learners/me/courses", {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

      const backendEnrollments = response.courses || [];

      const mappedEnrollments = await Promise.all(
        backendEnrollments.map(async (item) => {
          const backendCourse = item.course;
          const originalCourse = catalogBySlug.get(backendCourse.slug);

          let progress = {
            completionPercent: 0,
            requiredLessons: 0,
            completedRequiredLessons: 0,
            resumeLessonId: null,
          };

          try {
            progress = await apiRequest(
              `/api/v1/courses/${backendCourse.id}/progress`,
              {
                headers: {
                  Authorization: `Bearer ${accessToken}`,
                },
              }
            );
          } catch (error) {
            console.error(
              `Could not load progress for ${backendCourse.title}:`,
              error
            );
          }

          return {
            id: backendCourse.id,
            enrollmentId: item.enrollmentId,
            courseId: backendCourse.id,
            slug: backendCourse.slug,
            title: backendCourse.title,
            category: originalCourse?.category || "Course",
            level: originalCourse?.level || "All Levels",
            instructorName:
              originalCourse?.instructorName ||
              originalCourse?.instructor ||
              "SAGE Faculty",
            durationLabel:
              originalCourse?.durationLabel ||
              originalCourse?.duration ||
              "12 Weeks",
            lessonsCount: progress.requiredLessons || 0,
            completedLessonsCount:
              progress.completedRequiredLessons || 0,
            studentsCount: originalCourse?.studentsCount || 0,
            progressPercent: progress.completionPercent || 0,
            resumeLessonId: progress.resumeLessonId || null,
            enrolledAt: item.enrolledAt
              ? new Date(item.enrolledAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })
              : "",
            image: originalCourse?.image || "",
            assignments: [],
            grade: null,
            certificate: null,
            modules: [],
          };
        })
      );

      setEnrollments(mappedEnrollments);
      setDashboardError("");
    } catch (error) {
      console.error("Could not load enrolled courses:", error);
      setDashboardError(error.message || "Could not load your courses.");
    } finally {
      setIsLoadingEnrollments(false);
    }
  }, [accessToken, catalogBySlug]);

  // Fetch saved progress for a course and update its local dashboard data.
  const loadCourseProgress = useCallback(
    async (courseId) => {
      const response = await apiRequest(
        `/api/v1/courses/${courseId}/progress`,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );

      const progressByLesson = new Map(
        (response.lessons || []).map((lesson) => [lesson.id, lesson])
      );

      setEnrollments((previous) =>
        previous.map((enrollment) => {
          if (!matchesCourse(enrollment, courseId)) {
            return enrollment;
          }

          const modules = (enrollment.modules || []).map((section) => ({
            ...section,
            lessons: (section.lessons || []).map((lesson) => {
              const saved = progressByLesson.get(lesson.id);

              return {
                ...lesson,
                completed: Boolean(saved?.completedAt),
                notes: saved?.note || "",
              };
            }),
          }));

          return {
            ...enrollment,
            modules,
            progressPercent: response.completionPercent || 0,
            completedLessonsCount:
              response.completedRequiredLessons || 0,
            lessonsCount: response.requiredLessons || 0,
            resumeLessonId: response.resumeLessonId || null,
          };
        })
      );

      return response;
    },
    [accessToken]
  );

  // Load enrolments when the learner's session is available.
  useEffect(() => {
    let cancelled = false;

    async function run() {
      if (!accessToken) {
        if (!cancelled) {
          setIsLoadingEnrollments(false);
        }
        return;
      }

      if (!cancelled) {
        setIsLoadingEnrollments(true);
      }

      try {
        const response = await apiRequest("/api/v1/learners/me/courses", {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });

        if (cancelled) return;

        const backendEnrollments = response.courses || [];

        const mappedEnrollments = await Promise.all(
          backendEnrollments.map(async (item) => {
            const backendCourse = item.course;
            const originalCourse = catalogBySlug.get(backendCourse.slug);

            let progress = {
              completionPercent: 0,
              requiredLessons: 0,
              completedRequiredLessons: 0,
              resumeLessonId: null,
            };

            try {
              progress = await apiRequest(
                `/api/v1/courses/${backendCourse.id}/progress`,
                {
                  headers: {
                    Authorization: `Bearer ${accessToken}`,
                  },
                }
              );
            } catch (error) {
              console.error(
                `Could not load progress for ${backendCourse.title}:`,
                error
              );
            }

            return {
              id: backendCourse.id,
              enrollmentId: item.enrollmentId,
              courseId: backendCourse.id,
              slug: backendCourse.slug,
              title: backendCourse.title,
              category: originalCourse?.category || "Course",
              level: originalCourse?.level || "All Levels",
              instructorName:
                originalCourse?.instructorName ||
                originalCourse?.instructor ||
                "SAGE Faculty",
              durationLabel:
                originalCourse?.durationLabel ||
                originalCourse?.duration ||
                "12 Weeks",
              lessonsCount: progress.requiredLessons || 0,
              completedLessonsCount:
                progress.completedRequiredLessons || 0,
              studentsCount: originalCourse?.studentsCount || 0,
              progressPercent: progress.completionPercent || 0,
              resumeLessonId: progress.resumeLessonId || null,
              enrolledAt: item.enrolledAt
                ? new Date(item.enrolledAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })
                : "",
              image: originalCourse?.image || "",
              assignments: [],
              grade: null,
              certificate: null,
              modules: [],
            };
          })
        );

        if (!cancelled) {
          setEnrollments(mappedEnrollments);
          setDashboardError("");
        }
      } catch (error) {
        console.error("Could not load enrolled courses:", error);

        if (!cancelled) {
          setDashboardError(
            error.message || "Could not load your courses."
          );
        }
      } finally {
        if (!cancelled) {
          setIsLoadingEnrollments(false);
        }
      }
    }

    void run();

    return () => {
      cancelled = true;
    };
  }, [accessToken, catalogBySlug]);

  // Close the notifications panel when the user clicks outside it.
  useEffect(() => {
    if (!notificationsOpen) return;

    const onDocClick = (event) => {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setNotificationsOpen(false);
      }
    };

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setNotificationsOpen(false);
      }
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

    const completedCourses = enrollments.filter(
      (enrollment) => enrollment.progressPercent === 100
    );

    const inProgressCourses = enrollments.filter(
      (enrollment) =>
        enrollment.progressPercent > 0 && enrollment.progressPercent < 100
    );

    const notStartedCourses = enrollments.filter(
      (enrollment) => enrollment.progressPercent === 0
    );

    const allAssignments = enrollments.flatMap(
      (enrollment) => enrollment.assignments || []
    );

    const pendingAssignments = allAssignments.filter(
      (assignment) => assignment.status === "PENDING"
    );

    const submittedAssignments = allAssignments.filter(
      (assignment) => assignment.status === "SUBMITTED"
    );

    const gradedAssignments = allAssignments.filter(
      (assignment) => assignment.score != null
    );

    const earnedCertificates = enrollments.filter(
      (enrollment) =>
        enrollment.progressPercent === 100 || Boolean(enrollment.certificate)
    );

    const totalCompletedLessons = enrollments.reduce(
      (sum, enrollment) => sum + (enrollment.completedLessonsCount || 0),
      0
    );

    const totalLearningMinutes = enrollments.reduce(
      (sum, enrollment) => sum + (enrollment.learningTimeMinutes || 0),
      0
    );

    const averageCourseProgress =
      totalEnrolled === 0
        ? 0
        : Math.round(
            enrollments.reduce(
              (sum, enrollment) => sum + (enrollment.progressPercent || 0),
              0
            ) / totalEnrolled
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
      enrollments.find((enrollment) =>
        matchesCourse(enrollment, playerCourseId)
      ) || null,
    [enrollments, playerCourseId]
  );

  const enrolledCourseIds = useMemo(() => {
    const ids = new Set();
    for (const enrollment of enrollments) {
      if (enrollment.courseId) ids.add(enrollment.courseId);
      if (enrollment.id) ids.add(enrollment.id);
      if (enrollment.slug) ids.add(enrollment.slug);
    }
    return Array.from(ids);
  }, [enrollments]);

  // Enrol a learner in a free course.
  const handleEnrollCourse = async (course) => {
    const courseId = course?.courseId || course?.id;
    if (!courseId) {
      setDashboardError("We couldn't identify this course.");
      return;
    }

    try {
      setDashboardError("");

      await apiRequest(`/api/v1/courses/${courseId}/enroll`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

      await refreshEnrollments();
      setActiveTab("my-courses");
    } catch (error) {
      console.error("Course enrolment failed:", error);

      if (error.code === "ALREADY_ENROLLED") {
        await refreshEnrollments();
        setActiveTab("my-courses");
        return;
      }

      setDashboardError(
        error.code === "PAYMENT_REQUIRED"
          ? "This course requires payment before you can enroll."
          : error.message || "We couldn't enroll you in this course."
      );
    }
  };

  // Fetch the real course content and progress before opening the player.
  const handleOpenCoursePlayer = async (course) => {
    const courseId = getEnrollmentId(course);

    if (!courseId) {
      setPlayerError("We couldn't identify this course.");
      return;
    }

    setPlayerError("");
    setIsLoadingPlayer(true);

    try {
      const [detailResponse, progressResponse] = await Promise.all([
        apiRequest(`/api/v1/courses/${courseId}`),
        apiRequest(`/api/v1/courses/${courseId}/progress`, {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }),
      ]);

      const backendCourse = detailResponse.course;

      const progressByLesson = new Map(
        (progressResponse.lessons || []).map((lesson) => [lesson.id, lesson])
      );

      const modules = (backendCourse.sections || []).map((section) => ({
        id: section.id,
        title: section.title,
        summary: section.summary || "",
        lessons: (section.lessons || []).map((lesson) => {
          const saved = progressByLesson.get(lesson.id);

          return {
            id: lesson.id,
            title: lesson.title,
            summary: lesson.description || section.summary || "",
            durationMinutes: lesson.durationSeconds
              ? Math.ceil(lesson.durationSeconds / 60)
              : null,
            completed: Boolean(saved?.completedAt),
            notes: saved?.note || "",
            type: lesson.type,
            isRequired: lesson.isRequired,
            resources: [],
          };
        }),
      }));

      setEnrollments((previous) =>
        previous.map((enrollment) =>
          matchesCourse(enrollment, courseId)
            ? {
                ...enrollment,
                id: enrollment.id || courseId,
                courseId: enrollment.courseId || courseId,
                modules,
                progressPercent: progressResponse.completionPercent || 0,
                completedLessonsCount:
                  progressResponse.completedRequiredLessons || 0,
                lessonsCount: progressResponse.requiredLessons || 0,
                resumeLessonId: progressResponse.resumeLessonId || null,
              }
            : enrollment
        )
      );

      setPlayerCourseId(courseId);
      setActiveTab("course-player");
    } catch (error) {
      console.error("Could not open course:", error);
      setPlayerError(error.message || "Could not load this course.");
    } finally {
      setIsLoadingPlayer(false);
    }
  };

  // Save lesson completion to the backend.
  const handleToggleLessonComplete = async (
    targetCourseId,
    lessonId,
    nextCompleted = true
  ) => {
    try {
      await apiRequest(`/api/v1/lessons/${lessonId}/progress`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({
          completed: nextCompleted,
        }),
      });

      await loadCourseProgress(targetCourseId);
      setPlayerError("");
    } catch (error) {
      console.error("Could not update lesson progress:", error);
      setPlayerError(
        error.message || "Could not update lesson progress."
      );
    }
  };

  // Save lesson notes to the backend.
  const handleSaveLessonNote = async (
    targetCourseId,
    lessonId,
    noteText
  ) => {
    try {
      await apiRequest(`/api/v1/lessons/${lessonId}/progress`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({
          note: noteText,
        }),
      });

      await loadCourseProgress(targetCourseId);
      setPlayerError("");
    } catch (error) {
      console.error("Could not save lesson note:", error);
      setPlayerError(error.message || "Could not save your note.");
      throw error;
    }
  };

  // Save the learner's currently selected lesson.
  const handleSelectLesson = async (targetCourseId, lessonId) => {
    try {
      await apiRequest(`/api/v1/courses/${targetCourseId}/resume`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({ lessonId }),
      });

      setEnrollments((previous) =>
        previous.map((enrollment) =>
          matchesCourse(enrollment, targetCourseId)
            ? { ...enrollment, resumeLessonId: lessonId }
            : enrollment
        )
      );

      setPlayerError("");
    } catch (error) {
      console.error("Could not save the resume lesson:", error);
      setPlayerError(
        error.message || "Could not save your current lesson."
      );
    }
  };

  const handleBack = () => {
    setPlayerError("");
    setActiveTab("my-courses");
  };

  const goToLibrary = () => {
    setActiveTab("course-library");
  };

  const goToMainCourses = () => {
    setActiveTab("course-library");
  };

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
        {/* Collapse Toggle */}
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

          {/* Student Mini Profile */}
          <div className="mx-3 mt-4 flex items-center gap-3 rounded-2xl bg-white/10 p-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-xs font-bold text-[#15398d]">
              {student.initials}
            </div>

            {!collapsed && (
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">
                  {student.fullName}
                </p>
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

        {/* Sign Out */}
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
            <h1 className="text-xl font-bold text-slate-900">
              Student Dashboard
            </h1>
            <p className="text-xs text-slate-500">
              Continue your learning journey
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#15398d] px-4 py-2 text-xs font-medium text-white shadow-sm">
              <Clock className="h-3.5 w-3.5" />
              <span>{formattedDate}</span>
            </span>

            <div className="relative hidden sm:block">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />

              <input
                type="text"
                placeholder="Search..."
                className="w-48 rounded-full border border-slate-200 bg-slate-50 py-1.5 pl-9 pr-4 text-xs text-slate-700 outline-none focus:border-[#15398d]"
              />
            </div>

            {/* Notifications */}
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
                    <p className="text-sm font-bold text-slate-900">
                      Notifications
                    </p>
                    <p className="text-xs text-slate-400">
                      You&apos;re all caught up
                    </p>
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

            {/* Header Profile */}
            <div className="flex items-center gap-2.5 pl-1">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#c8232c] text-xs font-bold text-white">
                {student.initials}
              </span>

              <div className="hidden text-left sm:block">
                <p className="text-xs font-semibold text-slate-800">
                  {student.fullName}
                </p>
                <p className="text-[11px] text-slate-400">Student</p>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-7">
          {/* Dashboard Error */}
          {dashboardError && (
            <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {dashboardError}
            </div>
          )}

          {/* Enrolment Loading */}
          {isLoadingEnrollments && (
            <div className="mb-4 rounded-xl bg-white p-4 text-sm text-slate-500 shadow-sm">
              Loading your enrolled courses...
            </div>
          )}

          {/* Dashboard Overview */}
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

          {/* My Courses */}
          {activeTab === "my-courses" && (
            <MyCoursesTab
              enrollments={enrollments}
              onOpenCourse={handleOpenCoursePlayer}
            />
          )}

          {/* Course Player */}
          {activeTab === "course-player" && (
            <>
              {isLoadingPlayer && (
                <div className="rounded-xl bg-white p-6 text-sm text-slate-500 shadow-sm">
                  Loading course content...
                </div>
              )}

              {playerError && (
                <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {playerError}
                </div>
              )}

              {!isLoadingPlayer && activePlayerCourse && (
                <CoursePlayerTab
                  key={getEnrollmentId(activePlayerCourse)}
                  course={activePlayerCourse}
                  onBack={handleBack}
                  onToggleLessonComplete={handleToggleLessonComplete}
                  onSaveLessonNote={handleSaveLessonNote}
                  onSelectLesson={handleSelectLesson}
                />
              )}

              {!isLoadingPlayer && !activePlayerCourse && !playerError && (
                <div className="rounded-xl bg-white p-6 text-sm text-slate-500 shadow-sm">
                  Select an enrolled course to continue learning.
                  <button
                    type="button"
                    onClick={() => setActiveTab("my-courses")}
                    className="ml-2 font-semibold text-[#15398d] hover:underline"
                  >
                    View my courses
                  </button>
                </div>
              )}
            </>
          )}

          {/* Assignments */}
          {activeTab === "assignments" && (
            <AssignmentsTab
              enrollments={enrollments}
              summary={summary}
              onBrowseCourses={goToLibrary}
            />
          )}

          {/* Grades */}
          {activeTab === "grades" && (
            <GradesTab enrollments={enrollments} onBrowseCourses={goToLibrary} />
          )}

          {/* Certificates */}
          {activeTab === "certificates" && (
            <CertificatesTab
              enrollments={enrollments}
              onBrowseCourses={goToLibrary}
            />
          )}

          {/* Course Library */}
          {activeTab === "course-library" && (
            <CourseLibraryTab
              courses={catalogCourses}
              enrolledCourseIds={enrolledCourseIds}
              onEnrollCourse={handleEnrollCourse}
              onContinueCourse={handleOpenCoursePlayer}
            />
          )}

          {/* My Reviews */}
          {activeTab === "my-reviews" && (
            <MyReviewsTab
              enrollments={enrollments}
              reviews={reviews}
              onSubmitReview={(newReview) =>
                setReviews((prev) => [
                  {
                    id: `rev-${prev.length + 1}`,
                    ...newReview,
                  },
                  ...prev,
                ])
              }
              onBrowseCourses={goToLibrary}
            />
          )}

          {/* Profile */}
          {activeTab === "profile" && (
            <ProfileTab student={student} summary={summary} />
          )}
        </main>
      </div>
    </div>
  );
}