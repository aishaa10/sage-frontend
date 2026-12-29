
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Clock,
  FileText,
  Globe,
  GraduationCap,
  Heart,
  Infinity as InfinityIcon,
  ListChecks,
  MessageSquare,
  PlayCircle,
  ShieldCheck,
  Video,
  X,
} from "lucide-react";
import { apiRequest } from "../services/api";
import { ALL_COURSES } from "../data/courses";

function formatDuration(minutes) {
  if (!minutes) return "Duration not specified";

  if (minutes < 60) return `${minutes} minutes`;

  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  return remainingMinutes
    ? `${hours}h ${remainingMinutes}m`
    : `${hours} hours`;
}

function formatLessonDuration(seconds) {
  if (!seconds) return "Duration not specified";

  return `${Math.ceil(seconds / 60)} min`;
}

function formatLevel(level) {
  if (!level) return "Not specified";

  return level
    .toLowerCase()
    .replace(/_/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function formatPrice(price, currency = "NGN") {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(Number(price || 0));
}

export default function CourseInfoPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [course, setCourse] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  const [isEnrolled, setIsEnrolled] = useState(false);
  const [isCheckingEnrollment, setIsCheckingEnrollment] = useState(false);
  const [isEnrolling, setIsEnrolling] = useState(false);

  const [wishlisted, setWishlisted] = useState(false);
  const [openModules, setOpenModules] = useState({});
  const [previewLesson, setPreviewLesson] = useState(null);
  const [statusMessage, setStatusMessage] = useState("");

  // Fetch the selected course from the backend.
  useEffect(() => {
    let isMounted = true;

    async function loadCourse() {
      try {
        setIsLoading(true);
        setLoadError("");
        setCourse(null);
        setIsEnrolled(false);

        const result = await apiRequest(
          `/api/v1/courses/${encodeURIComponent(id)}`
        );

        if (!isMounted) return;

        if (!result?.course) {
          setLoadError("This course could not be found.");
          return;
        }

        const originalCourse = ALL_COURSES.find(
  (item) => item.id === result.course.slug
);

setCourse({
  ...originalCourse,
  ...result.course,

  // Preserve original SAGE course information.
  image: originalCourse?.image,
  durationLabel:
    originalCourse?.durationLabel || originalCourse?.duration,
  objectives:
    result.course.learningObjectives ||
    originalCourse?.objectives ||
    [],
  prerequisites:
    result.course.requirements ||
    originalCourse?.prerequisites ||
    [],
  instructorDetails: originalCourse?.instructorDetails,
});

        // Check whether the logged-in learner is already enrolled.
        const token = sessionStorage.getItem("sage_access_token");

        if (token) {
          setIsCheckingEnrollment(true);

          try {
            const enrollmentData = await apiRequest(
              "/api/v1/learners/me/courses",
              {
                headers: {
                  Authorization: `Bearer ${token}`,
                },
              }
            );

            if (!isMounted) return;

            const enrolled = (enrollmentData.courses || []).some(
              (item) =>
                item.course?.id === result.course.id ||
                item.courseId === result.course.id
            );

            setIsEnrolled(enrolled);
          } catch (error) {
            console.error("Unable to check course enrolment:", error);
          } finally {
            if (isMounted) {
              setIsCheckingEnrollment(false);
            }
          }
        }
      } catch (error) {
        if (!isMounted) return;

        setLoadError(
          error.status === 404
            ? "This course does not exist or is no longer available."
            : error.message || "Unable to load this course."
        );
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadCourse();

    return () => {
      isMounted = false;
    };
  }, [id]);

  const courseId = course?.id;

  const rawPrice = Number(
    course?.discountPrice ?? course?.price ?? 0
  );

  const isFree = rawPrice === 0;

  const descriptionText =
    course?.description ||
    "No course description has been provided yet.";

  const objectives = Array.isArray(course?.learningObjectives)
    ? course.learningObjectives
    : [];

  const prerequisites = Array.isArray(course?.requirements)
    ? course.requirements
    : [];

  const durationLabel =
  course?.durationLabel || formatDuration(course?.durationMinutes);

  const instructorName =
    course?.instructor?.displayName || "Instructor not specified";

  const instructorRole =
    course?.instructor?.headline || "Instructor";

  const instructorBio =
    course?.instructor?.biography ||
    "No instructor biography has been provided yet.";

  // Convert the backend sections and lessons into the display structure.
  const modules = useMemo(() => {
    return (course?.sections || []).map((section, index) => ({
      id: section.id || `section-${index}`,
      label: `SECTION ${index + 1}`,
      title: section.title,
      description: section.summary || "",
      lessons: (section.lessons || []).map((lesson) => ({
        ...lesson,
        duration: formatLessonDuration(lesson.durationSeconds),
        isFreePreview: Boolean(lesson.isPreview),
      })),
    }));
  }, [course]);

  const totalLessons = modules.reduce(
    (total, module) => total + module.lessons.length,
    0
  );


  const toggleModule = (moduleId) => {
    setOpenModules((previous) => ({
      ...previous,
      [moduleId]: !previous[moduleId],
    }));
  };

  // Open an actual preview lesson when one is available.
  const openCoursePreview = () => {
    const firstPreview = modules
      .flatMap((module) => module.lessons)
      .find((lesson) => lesson.isFreePreview);

    if (!firstPreview) {
      setStatusMessage("A course preview is not available yet.");
      return;
    }

    setPreviewLesson({
      ...firstPreview,
      topics: firstPreview.description || "",
      videoUrl: "",
    });
  };

  // Enrol a learner using the backend.
  const handlePrimaryAction = async () => {
    if (isEnrolled) {
      navigate("/student-dashboard", {
        state: {
          activeTab: "my-courses",
          courseId,
        },
      });
      return;
    }

    if (!isFree) {
      setStatusMessage(
        "Online checkout is not available yet. Please check back later."
      );
      return;
    }

    const token = sessionStorage.getItem("sage_access_token");

    if (!token) {
      navigate("/login", {
        state: {
          from: `/courses/${id}`,
        },
      });
      return;
    }

    try {
      setIsEnrolling(true);
      setStatusMessage("");

      await apiRequest(`/api/v1/courses/${courseId}/enroll`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setIsEnrolled(true);
      setStatusMessage("You have successfully enrolled!");
    } catch (error) {
      if (
        error.code === "ALREADY_ENROLLED" ||
        error.status === 409
      ) {
        setIsEnrolled(true);
        setStatusMessage("You are already enrolled in this course.");
      } else if (error.status === 401) {
        navigate("/login", {
          state: {
            from: `/courses/${id}`,
          },
        });
      } else if (error.status === 403) {
        setStatusMessage(
          "Your account does not have permission to enrol as a learner."
        );
      } else {
        setStatusMessage(
          error.message || "Unable to enrol. Please try again."
        );
      }
    } finally {
      setIsEnrolling(false);
    }
  };

  // Loading state.
  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f5f7fb]">
        <div className="text-center">
          <div className="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-slate-200 border-t-[#b91c1c]" />
          <p className="mt-4 text-sm text-slate-600">
            Loading course details...
          </p>
        </div>
      </div>
    );
  }

  // Error or unavailable course state.
  if (loadError || !course) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f5f7fb] px-4">
        <div className="max-w-md rounded-xl border border-slate-200 bg-white p-7 text-center">
          <BookOpen className="mx-auto h-9 w-9 text-slate-300" />

          <h1 className="mt-4 text-lg font-bold text-slate-900">
            Course unavailable
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            {loadError || "We couldn't find this course."}
          </p>

          <Link
            to="/courses"
            className="mt-5 inline-flex rounded-lg bg-[#b91c1c] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#991b1b]"
          >
            Back to courses
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f7fb] text-slate-900">
      {/* Top Promo Bar */}
      <div className="bg-[#b91c1c] text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-1.5 text-xs sm:px-6">
          <div className="flex-1 text-center font-medium">
            Join others using Sage App
          </div>

          <Link
            to="/courses"
            className="shrink-0 rounded bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#b91c1c] transition hover:bg-red-50"
          >
            Explore
          </Link>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link to="/" className="flex min-w-0 items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded border border-[#b91c1c] bg-[#b91c1c] text-[11px] font-extrabold tracking-tight text-white">
              SAGE
            </span>

            <div className="min-w-0 leading-tight">
              <p className="text-sm font-extrabold tracking-tight text-slate-900">
                SAGE
              </p>
              <p className="truncate text-[10px] text-slate-500">
                School Of Business &amp; Management
              </p>
            </div>
          </Link>

          <nav className="flex shrink-0 items-center gap-6 text-sm font-medium text-slate-700">
            <Link
              to="/"
              className="whitespace-nowrap transition hover:text-[#15398d]"
            >
              Home
            </Link>

            <Link
              to="/courses"
              className="whitespace-nowrap border-b-2 border-[#b91c1c] pb-0.5 font-semibold text-slate-900"
            >
              Courses
            </Link>
          </nav>

          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              onClick={() => setWishlisted((previous) => !previous)}
              aria-label="Toggle wishlist"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-slate-600 transition hover:bg-slate-100"
            >
              <Heart
                className={`h-4 w-4 ${
                  wishlisted
                    ? "fill-[#b91c1c] text-[#b91c1c]"
                    : ""
                }`}
              />
            </button>

            <button
              type="button"
              onClick={() => navigate("/login")}
              aria-label="Sign in"
              className="flex cursor-pointer items-center gap-1 rounded-full bg-[#15398d] px-3 py-1.5 text-xs font-bold text-white transition hover:bg-blue-900"
            >
              Sign in
              <ChevronDown className="h-3.5 w-3.5 opacity-80" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#122663] via-[#173385] to-[#1e40a0] text-white">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-9 sm:px-6 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <button
              type="button"
              onClick={() => navigate("/courses")}
              className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-blue-100/90 transition hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to courses</span>
            </button>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="rounded bg-white/15 px-2.5 py-0.5 text-[11px] font-medium text-white">
                {course.category?.name || "Uncategorised"}
              </span>

              <span className="rounded bg-white/15 px-2.5 py-0.5 text-[11px] font-medium text-white">
                {formatLevel(course.level)}
              </span>

              {isFree && (
                <span className="rounded bg-emerald-500 px-2.5 py-0.5 text-[11px] font-bold uppercase text-white">
                  FREE
                </span>
              )}
            </div>

            <h1 className="mt-3.5 text-3xl font-extrabold tracking-tight sm:text-[38px] sm:leading-tight">
              {course.title}
            </h1>

            <p className="mt-4 max-w-xl text-[13px] leading-relaxed text-blue-100/95 sm:text-sm">
              {descriptionText}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-5 text-xs text-blue-100/90">
              <span className="inline-flex items-center gap-1.5">
                <BookOpen className="h-3.5 w-3.5" />
                <span>{totalLessons} lessons</span>
              </span>

              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" />
                <span>{durationLabel}</span>
              </span>
            </div>
          </div>

          {/* Course Preview / Enrollment Card */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-white/10 bg-white text-slate-900 shadow-2xl">
              <div className="relative h-48 w-full bg-[#0f172a]">
               {course.image ? (
  <img
    src={course.image}
    alt={course.title}
    className="h-full w-full object-cover"
  />
) : (
  <div className="flex h-full items-center justify-center bg-gradient-to-br from-[#15398d] to-[#1e40a0] text-white">
    <BookOpen className="h-12 w-12 opacity-80" />
  </div>
)}

                <button
                  type="button"
                  onClick={() => setWishlisted((previous) => !previous)}
                  aria-label="Save course"
                  className="absolute right-3 top-3 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white text-slate-700 shadow"
                >
                  <Heart
                    className={`h-4 w-4 ${
                      wishlisted
                        ? "fill-[#b91c1c] text-[#b91c1c]"
                        : ""
                    }`}
                  />
                </button>

                <div className="absolute bottom-2.5 left-3 flex items-center gap-2 text-[11px] font-medium text-white">
                  <button
                    type="button"
                    onClick={openCoursePreview}
                    className="inline-flex cursor-pointer items-center gap-1 rounded bg-black/70 px-2 py-0.5 backdrop-blur-sm transition hover:bg-black/90"
                  >
                    <PlayCircle className="h-3.5 w-3.5" />
                    Preview course
                  </button>

                  <span className="inline-flex items-center gap-1 rounded bg-black/70 px-2 py-0.5 backdrop-blur-sm">
                    <Globe className="h-3 w-3" />
                    English
                  </span>
                </div>
              </div>

              <div className="p-4">
                {isEnrolled ? (
                  <>
                    <div className="flex items-center gap-2.5 rounded-lg border border-emerald-200 bg-emerald-50/60 px-3.5 py-2.5">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />

                      <div className="leading-tight">
                        <p className="text-xs font-bold text-slate-900">
                          You're enrolled
                        </p>
                        <p className="text-[11px] text-slate-500">
                          You have access to this course.
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handlePrimaryAction}
                      className="mt-3 flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#b91c1c] py-2.5 text-xs font-bold text-white transition hover:bg-[#991b1b]"
                    >
                      <PlayCircle className="h-4 w-4" />
                      <span>Continue learning</span>
                    </button>
                  </>
                ) : (
                  <>
                    <div className="rounded-lg border border-slate-100 bg-slate-50/70 px-3.5 py-2.5">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        COURSE FEE
                      </p>

                      <p className="mt-0.5 text-xl font-extrabold text-slate-900">
                        {isFree
                          ? "FREE"
                          : formatPrice(
                              course.discountPrice ?? course.price,
                              course.currency
                            )}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={handlePrimaryAction}
                      disabled={isEnrolling || isCheckingEnrollment || !isFree}
                      className="mt-3 flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#b91c1c] py-2.5 text-xs font-bold text-white transition hover:bg-[#991b1b] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {isEnrolling
                        ? "Enrolling..."
                        : isCheckingEnrollment
                          ? "Checking enrolment..."
                          : isFree
                            ? "Enrol for free"
                            : "Checkout unavailable"}
                    </button>
                  </>
                )}

                {statusMessage && (
                  <p className="mt-2 text-center text-[11px] font-medium text-[#15398d]">
                    {statusMessage}
                  </p>
                )}

                <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-slate-100 pt-3 text-[11px] text-slate-500">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-slate-400" />
                    Course access
                  </span>

                  <span className="inline-flex items-center gap-1.5">
                    <Award className="h-3.5 w-3.5 text-slate-400" />
                    {course.certificateAvailable
                      ? "Certificate available"
                      : "No certificate"}
                  </span>

                  <span className="inline-flex items-center gap-1.5">
                    <InfinityIcon className="h-3.5 w-3.5 text-slate-400" />
                    Learn at your pace
                  </span>

                  <span className="inline-flex items-center gap-1.5">
                    <FileText className="h-3.5 w-3.5 text-slate-400" />
                    {totalLessons} lessons
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sidebar */}
      <main className="mx-auto grid max-w-6xl grid-cols-1 gap-7 px-4 py-9 sm:px-6 lg:grid-cols-12">
        <div className="space-y-7 lg:col-span-8">
          {/* Learning Objectives */}
          <section className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                  <GraduationCap className="h-4 w-4" />
                </span>

                <div>
                  <h2 className="text-base font-bold text-slate-900">
                    Learning objectives
                  </h2>
                  <p className="text-xs text-slate-500">
                    The skills and knowledge you can expect to gain from this course.
                  </p>
                </div>
              </div>

              <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                {objectives.length} outcomes
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
              {objectives.length > 0 ? (
                objectives.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-2.5 rounded-lg border border-slate-200/80 bg-white px-3.5 py-3 text-xs leading-relaxed text-slate-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                    <span>{item}</span>
                  </div>
                ))
              ) : (
                <p className="text-xs text-slate-500">
                  Learning objectives have not been added yet.
                </p>
              )}
            </div>
          </section>

          {/* About This Course */}
          <section className="px-1 py-1">
            <h2 className="text-lg font-bold text-slate-900">
              About this course
            </h2>

            <p className="mt-2.5 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
              {descriptionText}
            </p>
          </section>

          {/* Course Curriculum */}
          <section className="px-1 py-1">
            <h2 className="text-lg font-bold text-slate-900">
              Course curriculum
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              {modules.length} sections · {totalLessons} lessons · {durationLabel}
            </p>

            {modules.length > 0 ? (
              <div className="mt-4 space-y-3">
                {modules.map((module, index) => {
                  const moduleId = module.id;
                  const isOpen = Boolean(openModules[moduleId]);

                  return (
                    <div
                      key={moduleId}
                      className="overflow-hidden rounded-xl border border-slate-200 bg-white"
                    >
                      <button
                        type="button"
                        onClick={() => toggleModule(moduleId)}
                        className="flex w-full cursor-pointer items-start justify-between gap-4 p-4 text-left transition hover:bg-slate-50"
                      >
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                            {module.label || `SECTION ${index + 1}`}
                          </p>

                          <p className="mt-0.5 text-sm font-bold text-slate-900">
                            {module.title}
                          </p>

                          {module.description && (
                            <p className="mt-1 text-xs leading-relaxed text-slate-500">
                              {module.description}
                            </p>
                          )}

                          <div className="mt-2.5 flex items-center gap-3 text-[11px] text-slate-400">
                            <span className="inline-flex items-center gap-1">
                              <FileText className="h-3 w-3" />
                              {module.lessons.length} lessons
                            </span>

                            <span className="inline-flex items-center gap-1">
                              <Video className="h-3 w-3" />
                              {module.lessons.filter(
                                (lesson) => lesson.type === "VIDEO"
                              ).length}{" "}
                              videos
                            </span>
                          </div>
                        </div>

                        <ChevronDown
                          className={`mt-1 h-4 w-4 shrink-0 text-slate-400 transition-transform ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <div className="border-t border-slate-100 bg-slate-50/70 px-4 py-3">
                          {module.lessons.length > 0 ? (
                            module.lessons.map((lesson) => (
                              <div
                                key={lesson.id || lesson.title}
                                className="flex items-center justify-between gap-4 py-2"
                              >
                                <div className="flex items-start gap-3">
                                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-red-50 text-[#b91c1c]">
                                    <PlayCircle className="h-4 w-4" />
                                  </span>

                                  <div>
                                    <div className="flex flex-wrap items-center gap-2">
                                      <p className="text-xs font-bold text-slate-900">
                                        {lesson.title}
                                      </p>

                                      {lesson.isFreePreview && (
                                        <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                                          Free preview
                                        </span>
                                      )}
                                    </div>

                                    <p className="mt-0.5 text-[11px] text-slate-500">
                                      {lesson.type || "Lesson"} ·{" "}
                                      {lesson.duration}
                                    </p>

                                    {lesson.description && (
                                      <p className="mt-0.5 text-[11px] text-slate-400">
                                        {lesson.description}
                                      </p>
                                    )}
                                  </div>
                                </div>

                                {lesson.isFreePreview && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setPreviewLesson({
                                        ...lesson,
                                        topics: lesson.description || "",
                                        videoUrl: "",
                                      })
                                    }
                                    title="Play free preview"
                                    aria-label={`Play free preview of ${lesson.title}`}
                                    className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#b91c1c] text-white shadow transition hover:bg-[#991b1b]"
                                  >
                                    <PlayCircle className="h-4 w-4" />
                                  </button>
                                )}
                              </div>
                            ))
                          ) : (
                            <p className="py-3 text-xs text-slate-500">
                              No lessons have been added to this section yet.
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="mt-4 rounded-xl border border-slate-200 bg-white px-5 py-8 text-center">
                <BookOpen className="mx-auto h-8 w-8 text-slate-300" />

                <p className="mt-3 text-sm font-semibold text-slate-700">
                  No curriculum published yet
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  The instructor has not added any lessons to this course yet.
                </p>
              </div>
            )}

            <p className="mt-2.5 text-[11px] text-slate-400">
              {modules.length} sections · {totalLessons} lessons in this course.
            </p>
          </section>

          {/* Prerequisites & Requirements */}
          <section className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-[#15398d]">
                  <ListChecks className="h-4 w-4" />
                </span>

                <div>
                  <h2 className="text-base font-bold text-slate-900">
                    Prerequisites &amp; requirements
                  </h2>

                  <p className="text-xs text-slate-500">
                    What you should have or know before you begin.
                  </p>
                </div>
              </div>

              <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-[#15398d]">
                {prerequisites.length} items
              </span>
            </div>

            <div className="mt-5 space-y-2.5">
              {prerequisites.length > 0 ? (
                prerequisites.map((requirement, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2.5 rounded-lg border border-slate-200/80 bg-white px-4 py-3 text-xs text-slate-700"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#15398d]" />
                    <span>{requirement}</span>
                  </div>
                ))
              ) : (
                <p className="text-xs text-slate-500">
                  No prerequisites or requirements have been provided yet.
                </p>
              )}
            </div>
          </section>

          {/* Student Reviews */}
          <section className="px-1 py-1">
            <h2 className="text-lg font-bold text-slate-900">
              Student reviews
            </h2>

            <div className="mt-4 rounded-xl border border-slate-200 bg-white px-5 py-7 text-center">
              <MessageSquare className="mx-auto h-7 w-7 text-slate-300" />

              <p className="mt-3 text-sm font-semibold text-slate-700">
                Reviews are not available yet
              </p>

              <p className="mt-1 text-xs text-slate-500">
                Student reviews will appear here when the review feature is introduced.
              </p>
            </div>
          </section>
        </div>

        {/* Sticky Sidebar */}
        <aside className="lg:col-span-4">
          <div className="sticky top-24 space-y-4">
            {/* Instructor Information */}
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                YOUR INSTRUCTOR
              </p>

              <div className="mt-3 flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#15398d] text-xs font-bold text-white">
                  {instructorName.slice(0, 2).toUpperCase()}
                </div>

                <div className="min-w-0 leading-tight">
                  <p className="text-sm font-bold text-slate-900">
                    {instructorName}
                  </p>

                  <p className="text-xs text-slate-500">
                    {instructorRole}
                  </p>
                </div>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-slate-500">
                {instructorBio}
              </p>
            </div>

            {/* Course Benefits */}
            <div className="rounded-xl bg-[#15398d] p-5 text-white">
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-blue-200" />

                <div>
                  <h3 className="text-sm font-bold">
                    Learn with confidence
                  </h3>

                  <p className="text-[11px] text-blue-100/85">
                    Designed for practical learning.
                  </p>
                </div>
              </div>

              <ul className="mt-4 space-y-2.5 text-xs text-blue-50">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-blue-200" />
                  <span>Learn at your own pace</span>
                </li>

                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-blue-200" />
                  <span>
                    {course.certificateAvailable
                      ? "Certificate available"
                      : "Course certificate not available"}
                  </span>
                </li>

                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-blue-200" />
                  <span>
                    {isFree
                      ? "No payment required"
                      : "Payment integration coming soon"}
                  </span>
                </li>
              </ul>
            </div>

            <Link
              to="/courses"
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-800 transition hover:bg-slate-50"
            >
              <span>Explore more courses</span>
              <span>→</span>
            </Link>
          </div>
        </aside>
      </main>

      {/* Video Preview Modal */}
      {previewLesson && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setPreviewLesson(null)}
        >
          <div
            className="w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-slate-100 px-6 py-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#b91c1c]">
                  COURSE LESSON
                </p>

                <h3 className="mt-0.5 text-lg font-extrabold text-slate-900">
                  {previewLesson.title}
                </h3>

                <p className="text-xs text-slate-500">
                  Duration: {previewLesson.duration || "Not specified"}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setPreviewLesson(null)}
                aria-label="Close preview"
                className="cursor-pointer rounded-full p-1.5 text-slate-500 transition hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="aspect-video w-full bg-slate-950">
              {previewLesson.videoUrl ? (
                <iframe
                  src={previewLesson.videoUrl}
                  title={previewLesson.title}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <div className="flex h-full items-center justify-center px-5 text-center text-sm text-slate-300">
                  Lesson preview content is not available yet.
                </div>
              )}
            </div>

            {previewLesson.topics && (
              <div className="px-6 py-3 text-xs text-slate-500">
                {previewLesson.topics}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Floating Ask SAGE Button */}
      <button
        type="button"
        onClick={() =>
          setStatusMessage("Ask SAGE assistant is coming soon.")
        }
        className="fixed bottom-5 right-5 z-40 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#b91c1c] px-4 py-2.5 text-xs font-bold text-white shadow-lg transition hover:bg-[#991b1b]"
      >
        <MessageSquare className="h-4 w-4" />
        <span>Ask SAGE</span>
      </button>
    </div>
  );
}
