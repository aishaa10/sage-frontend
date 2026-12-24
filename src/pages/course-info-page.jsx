import { useMemo, useState } from "react";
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
  ShoppingCart,
  Star,
  Users,
  Video,
  X,
} from "lucide-react";
import { ALL_COURSES } from "../data/courses";
import { useCart } from "../context/use-cart";

const FULL_FINANCIAL_DESCRIPTION =
  "The Complete Financial Analyst Course is a practical, career-focused program designed to equip learners with the technical, analytical, and business skills required to analyze financial performance, interpret business data, and support strategic decision-making. Throughout this course, learners will develop hands-on skills in Microsoft Excel, Power BI, Google Sheets, SQL, Python, and Tableau. They will learn how to organize financial data, build financial models, analyze revenue and expenses, prepare budgets, evaluate business performance, forecast future results, and communicate financial insights through professional reports and dashboards.";

const FULL_FINANCIAL_OBJECTIVES = [
  "Explain the fundamental principles of financial analysis and business performance measurement.",
  "Use Excel and Google Sheets to organize, analyze, and summarize financial data.",
  "Analyze income statements, balance sheets, and cash flow statements.",
  "Calculate financial ratios, profitability metrics, and key performance indicators.",
  "Perform budgeting, variance analysis, and financial forecasting.",
  "Build financial models for business planning and decision-making.",
  "Apply valuation fundamentals to assess business and investment opportunities.",
  "Use SQL to retrieve, filter, aggregate, and analyze financial datasets.",
  "Use Python for financial data cleaning, calculations, and analysis.",
  "Develop interactive financial dashboards and reports using Power BI and Tableau.",
];

const FULL_FINANCIAL_PREREQUISITES = [
  "Basic computer literacy and familiarity with Windows or another desktop operating system.",
  "Basic mathematics, including percentages, ratios, averages, and simple calculations.",
  "An interest in finance, accounting, business analytics, or data analysis.",
  "Basic spreadsheet knowledge is helpful but not mandatory.",
  "No prior programming experience is required; SQL and Python will be introduced progressively.",
];

const DEFAULT_CURRICULUM = [
  {
    id: "mod-1",
    label: "MODULE 1",
    title: "Introduction to Financial Analysis",
    description:
      "Understand the role of a financial analyst, the financial analysis process, and how organizations use financial information to make decisions.",
    lessonsCount: 1,
    videosCount: 1,
    lessons: [
      {
        id: "lesson-1",
        title: "Overview of Financial Statements & Analyst Workflow",
        duration: "18 min",
      },
    ],
  },
];

function getCourseId(course) {
  return String(course?.id ?? course?.courseId ?? course?.slug ?? "");
}

function isFinancialAnalyst(course) {
  return String(course?.title || "")
    .toLowerCase()
    .includes("financial analyst");
}

function StarPicker({ value, onChange, label }) {
  const [hovered, setHovered] = useState(0);
  const active = hovered || value;

  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-1" role="group" aria-label={label}>
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onMouseEnter={() => setHovered(star)}
            onMouseLeave={() => setHovered(0)}
            onClick={() => onChange(star)}
            className="cursor-pointer p-0.5 transition hover:scale-105"
            aria-label={`${star} star${star > 1 ? "s" : ""}`}
          >
            <Star
              className={`h-5 w-5 ${
                star <= active
                  ? "fill-amber-400 text-amber-400"
                  : "text-slate-300"
              }`}
            />
          </button>
        ))}
      </div>
      <span className="text-xs text-slate-400">
        {value > 0 ? `${value}.0 selected` : "Select a rating"}
      </span>
    </div>
  );
}

export default function CourseInfoPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const cart = useCart();

  const course = useMemo(() => {
    const list = cart?.courses?.length ? cart.courses : ALL_COURSES;
    return (
      list.find((item) => getCourseId(item) === String(id)) ||
      list.find(isFinancialAnalyst) ||
      list[0]
    );
  }, [cart?.courses, id]);

  const courseId = getCourseId(course);
  const isFreeFinancial = isFinancialAnalyst(course);
  const rawPrice = Number(
    course?.priceNgn ?? course?.numericPrice ?? course?.price ?? 0
  );
  const isFree = isFreeFinancial || Boolean(course?.isFree) || rawPrice === 0;

  const isEnrolled =
    isFreeFinancial ||
    Boolean(cart?.isEnrolled?.(courseId)) ||
    Boolean(cart?.enrolledCourseIds?.includes?.(courseId));

  const cartCount = cart?.cartItems?.length ?? 4;

  const [wishlisted, setWishlisted] = useState(false);
  const [openModules, setOpenModules] = useState({});
  const [previewLesson, setPreviewLesson] = useState(null);
  const [courseRating, setCourseRating] = useState(0);
  const [courseReview, setCourseReview] = useState("");
  const [instructorRating, setInstructorRating] = useState(0);
  const [instructorReview, setInstructorReview] = useState("");
  const [reviews, setReviews] = useState(course?.reviews || []);
  const [statusMessage, setStatusMessage] = useState("");

  const descriptionText = isFreeFinancial
    ? FULL_FINANCIAL_DESCRIPTION
    : course?.description || FULL_FINANCIAL_DESCRIPTION;

  const objectives = isFreeFinancial
    ? FULL_FINANCIAL_OBJECTIVES
    : course?.objectives?.length
    ? course.objectives
    : FULL_FINANCIAL_OBJECTIVES;

  const prerequisites = isFreeFinancial
    ? FULL_FINANCIAL_PREREQUISITES
    : course?.prerequisites?.length
    ? course.prerequisites
    : FULL_FINANCIAL_PREREQUISITES;

  const modules = useMemo(() => {
    if (course?.curriculum?.length) {
      return course.curriculum.map((m, idx) => ({
        id: `mod-${m.moduleNumber ?? idx + 1}`,
        label: `MODULE ${m.moduleNumber ?? idx + 1}`,
        title: m.title,
        description: m.summary,
        lessonsCount: m.lessons ?? 1,
        videosCount: m.videos ?? 1,
        lessons: (m.items || []).map((item, i) =>
          typeof item === "string"
            ? { id: `lesson-${idx}-${i}`, title: item, duration: "15 min" }
            : { id: `lesson-${idx}-${i}`, ...item }
        ),
      }));
    }
    return course?.modules?.length ? course.modules : DEFAULT_CURRICULUM;
  }, [course]);

  const totalLessons = modules.reduce(
    (sum, mod) => sum + (mod.lessonsCount ?? mod.lessons?.length ?? 1),
    0
  );

  const instructorDetails = course?.instructorDetails || {};
  const instructorName =
    instructorDetails.name ||
    course?.instructorName ||
    course?.instructor ||
    "Chimezie";
  const instructorRole =
    instructorDetails.role || course?.instructorRole || "Fullstack Developer";
  const instructorBio =
    instructorDetails.bio || course?.instructorBio || "MERN stack developer";
  const instructorRatingValue =
    instructorDetails.rating || course?.instructorRating || "4.0";
  const instructorReviewCount =
    instructorDetails.reviews ?? course?.instructorReviewCount ?? 1;
  const instructorCoursesCount =
    instructorDetails.coursesCount ?? course?.instructorCoursesCount ?? 2;
  const instructorStudentsCount = isFreeFinancial
    ? 3
    : instructorDetails.studentsCount ?? course?.instructorStudentsCount ?? 3;
  const heroStudentsLabel = isFreeFinancial
    ? "3+ students"
    : String(course?.studentsCount || "3+ students");
  const durationLabel = course?.durationLabel || course?.duration || "12 Weeks";

  const toggleModule = (modId) => {
    setOpenModules((prev) => ({ ...prev, [modId]: !prev[modId] }));
  };

  const openCoursePreview = () => {
    const firstPreview = modules
      .flatMap((m) => m.lessons || [])
      .find((l) => l.isFreePreview);

    setPreviewLesson(
      firstPreview || {
        title: course?.title || "Course Preview",
        duration: "7 min",
        topics: course?.category || "",
        videoUrl: course?.previewVideoUrl || "",
      }
    );
  };

  const handlePrimaryAction = () => {
    if (isEnrolled) {
      navigate("/student-dashboard", {
        state: { activeTab: "my-courses", courseId },
      });
      return;
    }

    if (isFree) {
      cart?.enrollCourse?.(course);
      navigate("/student-dashboard", {
        state: { activeTab: "my-courses", courseId },
      });
      return;
    }

    cart?.addToCart?.(course);
    setStatusMessage("Added to cart.");
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (!courseRating && !instructorRating) {
      setStatusMessage("Please select at least one star rating before submitting.");
      return;
    }

    setReviews((prev) => [
      {
        id: Date.now(),
        author: "Jane Doe",
        initials: "JD",
        date: "Just now",
        rating: courseRating || 5,
        comment: courseReview.trim(),
        instructorRating: instructorRating || 5,
        instructorComment: instructorReview.trim(),
      },
      ...prev,
    ]);
    setCourseRating(0);
    setCourseReview("");
    setInstructorRating(0);
    setInstructorReview("");
    setStatusMessage("Your review has been submitted.");
  };

  return (
    <div className="min-h-screen bg-[#f5f7fb] text-slate-900">
      {/* Top Promo Bar */}
      <div className="bg-[#b91c1c] text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-1.5 text-xs sm:px-6">
          <div className="flex-1 text-center font-medium">
            Join others using Sage App
          </div>
          <Link
            to="/student-dashboard"
            className="shrink-0 rounded bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#b91c1c] transition hover:bg-red-50"
          >
            Get App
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
              to="/student-dashboard"
              state={{ activeTab: "course-library" }}
              className="whitespace-nowrap border-b-2 border-[#b91c1c] pb-0.5 font-semibold text-slate-900"
            >
              Courses
            </Link>
          </nav>

          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              onClick={() => setWishlisted((w) => !w)}
              aria-label="Toggle wishlist"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-slate-600 transition hover:bg-slate-100"
            >
              <Heart
                className={`h-4 w-4 ${
                  wishlisted ? "fill-[#b91c1c] text-[#b91c1c]" : ""
                }`}
              />
            </button>

            <button
              type="button"
              onClick={() => navigate("/student-dashboard")}
              aria-label="Shopping cart"
              className="relative flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-slate-600 transition hover:bg-slate-100"
            >
              <ShoppingCart className="h-4 w-4" />
              {cartCount > 0 && (
                <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#b91c1c] px-1 text-[9px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => navigate("/student-dashboard")}
              className="flex cursor-pointer items-center gap-1 rounded-full bg-[#15398d] px-2.5 py-1.5 text-xs font-bold text-white"
            >
              <span>JD</span>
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
              onClick={() =>
                navigate("/student-dashboard", {
                  state: { activeTab: "course-library" },
                })
              }
              className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-blue-100/90 transition hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to courses</span>
            </button>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="rounded bg-white/15 px-2.5 py-0.5 text-[11px] font-medium text-white">
                {course?.category || "Business"}
              </span>
              <span className="rounded bg-white/15 px-2.5 py-0.5 text-[11px] font-medium text-white">
                {course?.level || "Beginner"}
              </span>
              {isFree && (
                <span className="rounded bg-emerald-500 px-2.5 py-0.5 text-[11px] font-bold uppercase text-white">
                  FREE
                </span>
              )}
            </div>

            <h1 className="mt-3.5 text-3xl font-extrabold tracking-tight sm:text-[38px] sm:leading-tight">
              {course?.title || "Financial Analyst Course 2026"}
            </h1>

            <p className="mt-4 max-w-xl text-[13px] leading-relaxed text-blue-100/95 sm:text-sm">
              {descriptionText}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-5 text-xs text-blue-100/90">
              <span className="inline-flex items-center gap-1.5">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                <span>
                  {reviews.length > 0
                    ? `${course?.rating || "5.0"} (${reviews.length} review${
                        reviews.length > 1 ? "s" : ""
                      })`
                    : "No reviews yet"}
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Users className="h-3.5 w-3.5" />
                <span>{heroStudentsLabel}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" />
                <span>{durationLabel}</span>
              </span>
            </div>
          </div>

          {/* Right Hero Preview / Enrollment Card */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-white/10 bg-white text-slate-900 shadow-2xl">
              <div className="relative h-48 w-full bg-[#0f172a]">
                {course?.image ? (
                  <img
                    src={course.image}
                    alt={course.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center bg-[#15398d] text-white">
                    <BookOpen className="h-10 w-10" />
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setWishlisted((w) => !w)}
                  aria-label="Save course"
                  className="absolute right-3 top-3 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white text-slate-700 shadow"
                >
                  <Heart
                    className={`h-4 w-4 ${
                      wishlisted ? "fill-[#b91c1c] text-[#b91c1c]" : ""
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
                          You&apos;re enrolled
                        </p>
                        <p className="text-[11px] text-slate-500">
                          You have full access to this course.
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
                        {isFree ? "FREE" : `₦${rawPrice.toLocaleString()}`}
                      </p>
                    </div>

                    <div className="mt-3 grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          cart?.addToCart?.(course);
                          setStatusMessage("Added to cart.");
                        }}
                        className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[#b91c1c] bg-white py-2.5 text-xs font-bold text-[#b91c1c] transition hover:bg-red-50"
                      >
                        <ShoppingCart className="h-3.5 w-3.5" />
                        <span>View Cart</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          cart?.addToCart?.(course);
                          navigate("/student-dashboard", {
                            state: {
                              activeTab: "course-library",
                              checkoutCourseId: courseId,
                            },
                          });
                        }}
                        className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#b91c1c] py-2.5 text-xs font-bold text-white transition hover:bg-[#991b1b]"
                      >
                        <span>Buy Now</span>
                        <span>→</span>
                      </button>
                    </div>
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
                    Lifetime access
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Award className="h-3.5 w-3.5 text-slate-400" />
                    Certificate
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <InfinityIcon className="h-3.5 w-3.5 text-slate-400" />
                    {isEnrolled ? "Learn at your pace" : "Secure payment"}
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

      {/* Main Content + Sticky Sidebar */}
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
              {objectives.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2.5 rounded-lg border border-slate-200/80 bg-white px-3.5 py-3 text-xs leading-relaxed text-slate-700"
                >
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </section>

          {/* About This Course */}
          <section className="px-1 py-1">
            <h2 className="text-lg font-bold text-slate-900">About this course</h2>
            <p className="mt-2.5 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
              {descriptionText}
            </p>
          </section>

          {/* Course Curriculum */}
          <section className="px-1 py-1">
            <h2 className="text-lg font-bold text-slate-900">Course curriculum</h2>
            <p className="mt-1 text-xs text-slate-500">
              {modules.length} modules · {totalLessons} lessons · {durationLabel}
            </p>

            <div className="mt-4 space-y-3">
              {modules.map((mod, idx) => {
                const modId = mod.id || `mod-${idx}`;
                const isOpen = Boolean(openModules[modId]);
                return (
                  <div
                    key={modId}
                    className="overflow-hidden rounded-xl border border-slate-200 bg-white"
                  >
                    <button
                      type="button"
                      onClick={() => toggleModule(modId)}
                      className="flex w-full cursor-pointer items-start justify-between gap-4 p-4 text-left transition hover:bg-slate-50"
                    >
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          {mod.label || `MODULE ${idx + 1}`}
                        </p>
                        <p className="mt-0.5 text-sm font-bold text-slate-900">
                          {mod.title}
                        </p>
                        {mod.description && (
                          <p className="mt-1 text-xs leading-relaxed text-slate-500">
                            {mod.description}
                          </p>
                        )}
                        <div className="mt-2.5 flex items-center gap-3 text-[11px] text-slate-400">
                          <span className="inline-flex items-center gap-1">
                            <FileText className="h-3 w-3" />
                            {mod.lessonsCount ?? 1} lesson
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Video className="h-3 w-3" />
                            {mod.videosCount ?? 1} video
                          </span>
                        </div>
                      </div>
                      <ChevronDown
                        className={`mt-1 h-4 w-4 shrink-0 text-slate-400 transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {isOpen && mod.lessons?.length > 0 && (
                      <div className="border-t border-slate-100 bg-slate-50/70 px-4 py-3">
                        {mod.lessons.map((lesson) => (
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
                                  {lesson.type || "Video"} ·{" "}
                                  {lesson.duration || "15 min"}
                                </p>
                                {lesson.topics && (
                                  <p className="mt-0.5 text-[11px] text-slate-400">
                                    Topics: {lesson.topics}
                                  </p>
                                )}
                              </div>
                            </div>

                            {lesson.isFreePreview && (
                              <button
                                type="button"
                                onClick={() => setPreviewLesson(lesson)}
                                title="Play free preview"
                                aria-label={`Play free preview of ${lesson.title}`}
                                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#b91c1c] text-white shadow transition hover:bg-[#991b1b]"
                              >
                                <PlayCircle className="h-4 w-4" />
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <p className="mt-2.5 text-[11px] text-slate-400">
              {modules.length} modules · {totalLessons} lessons in this course.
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
              {prerequisites.map((req, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2.5 rounded-lg border border-slate-200/80 bg-white px-4 py-3 text-xs text-slate-700"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#15398d]" />
                  <span>{req}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Student Reviews */}
          <section className="px-1 py-1">
            <h2 className="text-lg font-bold text-slate-900">Student reviews</h2>

            {isEnrolled ? (
              <form
                onSubmit={handleSubmitReview}
                className="mt-4 space-y-5 rounded-xl border border-slate-200 bg-white p-5"
              >
                <h3 className="text-sm font-bold text-slate-900">
                  Write a review
                </h3>

                <div className="space-y-2">
                  <p className="text-xs font-semibold text-slate-700">
                    Rate this course
                  </p>
                  <StarPicker
                    value={courseRating}
                    onChange={setCourseRating}
                    label="Rate this course"
                  />
                  <textarea
                    rows={3}
                    value={courseReview}
                    onChange={(e) => setCourseReview(e.target.value)}
                    placeholder="What did you think of the content? (optional)"
                    className="w-full rounded-lg border border-slate-200 bg-white p-3 text-xs text-slate-800 placeholder-slate-400 outline-none focus:border-[#15398d]"
                  />
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-semibold text-slate-700">
                    Rate {instructorName}
                  </p>
                  <StarPicker
                    value={instructorRating}
                    onChange={setInstructorRating}
                    label={`Rate ${instructorName}`}
                  />
                  <textarea
                    rows={3}
                    value={instructorReview}
                    onChange={(e) => setInstructorReview(e.target.value)}
                    placeholder="How was the teaching and support? (optional)"
                    className="w-full rounded-lg border border-slate-200 bg-white p-3 text-xs text-slate-800 placeholder-slate-400 outline-none focus:border-[#15398d]"
                  />
                </div>

                <button
                  type="submit"
                  className="cursor-pointer rounded-md bg-[#b91c1c] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#991b1b]"
                >
                  Submit review
                </button>
              </form>
            ) : (
              <div className="mt-4 space-y-3">
                <div className="rounded-xl border border-slate-200/80 bg-white px-4 py-3.5 text-xs text-slate-600">
                  Enrol in this course to leave a review.
                </div>

                {reviews.length > 0 ? (
                  <div className="rounded-xl border border-slate-200/80 bg-white p-5">
                    <div className="flex items-start gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-bold text-[#15398d]">
                        {reviews[0].initials || "BN"}
                      </span>
                      <div>
                        <div className="flex items-center gap-2 text-xs">
                          <span className="font-bold text-slate-900">
                            {reviews[0].author}
                          </span>
                          <span className="text-amber-500">
                            {"★".repeat(reviews[0].rating || 5)}
                          </span>
                          <span className="text-slate-400">
                            {reviews[0].date}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-600">
                          {reviews[0].comment}
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="rounded-xl border border-slate-200/80 bg-white px-4 py-5 text-center text-xs text-slate-500">
                    No reviews yet. Enrolled students can be the first to share
                    their experience.
                  </div>
                )}
              </div>
            )}
          </section>
        </div>

        {/* Sticky Sidebar */}
        <aside className="lg:col-span-4">
          <div className="sticky top-24 space-y-4">
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                YOUR INSTRUCTOR
              </p>

              <div className="mt-3 flex items-center gap-3">
                {course?.instructorAvatar ? (
                  <img
                    src={course.instructorAvatar}
                    alt={instructorName}
                    className="h-11 w-11 rounded-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#15398d] text-xs font-bold text-white">
                    {instructorName.slice(0, 2).toUpperCase()}
                  </div>
                )}
                <div className="leading-tight">
                  <p className="text-sm font-bold text-slate-900">
                    {instructorName}
                  </p>
                  <p className="text-xs text-slate-500">{instructorRole}</p>
                  <p className="mt-0.5 inline-flex items-center gap-1 text-xs font-semibold text-slate-700">
                    {instructorRatingValue ? (
                      <>
                        <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                        {instructorRatingValue}{" "}
                        <span className="font-normal text-slate-400">
                          ({instructorReviewCount})
                        </span>
                      </>
                    ) : (
                      <span className="font-normal text-slate-400">
                        No ratings yet
                      </span>
                    )}
                  </p>
                </div>
              </div>

              <p className="mt-3 text-xs text-slate-500">{instructorBio}</p>

              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <div className="rounded-lg bg-slate-100/80 px-3 py-2.5">
                  <p className="text-[10px] text-slate-500">Courses</p>
                  <p className="mt-0.5 text-sm font-bold text-slate-900">
                    {instructorCoursesCount}
                  </p>
                </div>
                <div className="rounded-lg bg-slate-100/80 px-3 py-2.5">
                  <p className="text-[10px] text-slate-500">Students</p>
                  <p className="mt-0.5 text-sm font-bold text-slate-900">
                    {instructorStudentsCount}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-[#15398d] p-5 text-white">
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-blue-200" />
                <div>
                  <h3 className="text-sm font-bold">Learn with confidence</h3>
                  <p className="text-[11px] text-blue-100/85">
                    Designed for practical learning.
                  </p>
                </div>
              </div>

              <ul className="mt-4 space-y-2.5 text-xs text-blue-50">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-blue-200" />
                  <span>Lifetime course access</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-blue-200" />
                  <span>Certificate after completion</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-blue-200" />
                  <span>
                    {isFree ? "No payment required" : "Secure online payment"}
                  </span>
                </li>
              </ul>
            </div>

            <Link
              to="/student-dashboard"
              state={{ activeTab: "course-library" }}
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
            onClick={(e) => e.stopPropagation()}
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
                  Duration: {previewLesson.duration || "7 min"}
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
                <div className="flex h-full items-center justify-center text-sm text-slate-300">
                  Preview video coming soon.
                </div>
              )}
            </div>

            {previewLesson.topics && (
              <div className="px-6 py-3 text-xs text-slate-500">
                Topics: {previewLesson.topics}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Floating Ask SAGE Button */}
      <button
        type="button"
        onClick={() => setStatusMessage("Ask SAGE assistant is ready.")}
        className="fixed bottom-5 right-5 z-40 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#b91c1c] px-4 py-2.5 text-xs font-bold text-white shadow-lg transition hover:bg-[#991b1b]"
      >
        <MessageSquare className="h-4 w-4" />
        <span>Ask SAGE</span>
      </button>
    </div>
  );
}