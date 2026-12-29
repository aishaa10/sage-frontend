import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Filter,
  GraduationCap,
  Heart,
  PlayCircle,
  Search,
  ShoppingCart,
  Star,
  Users,
} from "lucide-react";
import { useCart } from "../../context/use-cart";

const LEVELS = ["Any Level", "Beginner", "Intermediate", "Advanced", "All Levels"];
const PRICES = ["Any Price", "Free", "Paid"];
const SORTS = [
  "Newest",
  "Most Popular",
  "Highest Rated",
  "Price: Low to High",
  "Price: High to Low",
];

function getCourseId(course) {
  return course?.id ?? course?.courseId;
}

function getCourseKeys(course) {
  return [course?.id, course?.courseId, course?.slug].filter(Boolean);
}

function getCoursePrice(course) {
  if (!course || course.isFree) return 0;
  if (typeof course.numericPrice === "number" && !Number.isNaN(course.numericPrice)) {
    return course.numericPrice;
  }
  if (typeof course.price === "number" && !Number.isNaN(course.price)) {
    return course.price;
  }
  if (typeof course.price === "string") {
    const cleaned = Number(course.price.replace(/[^0-9.]/g, ""));
    return Number.isNaN(cleaned) ? 0 : cleaned;
  }
  return Number(course.priceNgn ?? 0) || 0;
}

function isFinancialAnalystCourse(course) {
  return String(course?.title || "")
    .toLowerCase()
    .includes("financial analyst");
}

export function CourseLibraryTab({
  courses = [],
  enrolledCourseIds = [],
  wishlistIds = [],
  onEnrollCourse,
  onToggleWishlist,
  onGoToMyCourses,
  onContinueCourse,
}) {
  const navigate = useNavigate();
  const cart = useCart();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Categories");
  const [level, setLevel] = useState("Any Level");
  const [priceFilter, setPriceFilter] = useState("Any Price");
  const [sortBy, setSortBy] = useState("Newest");
  const [localWishlist, setLocalWishlist] = useState(wishlistIds);
  const [addedCartIds, setAddedCartIds] = useState([]);

  const activeWishlist = onToggleWishlist ? wishlistIds : localWishlist;

  const enrolledSet = useMemo(
    () => new Set(enrolledCourseIds.filter(Boolean)),
    [enrolledCourseIds]
  );

  const wishlistSet = useMemo(
    () => new Set(activeWishlist.filter(Boolean)),
    [activeWishlist]
  );

  const categories = useMemo(() => {
    const set = new Set(courses.map((c) => c.category).filter(Boolean));
    return ["All Categories", ...Array.from(set)];
  }, [courses]);

  const filteredCourses = useMemo(() => {
    const q = search.trim().toLowerCase();

    const list = courses.filter((course) => {
      const matchesSearch =
        !q ||
        String(course.title || "").toLowerCase().includes(q) ||
        String(course.instructorName || course.instructor || "")
          .toLowerCase()
          .includes(q) ||
        String(course.category || "").toLowerCase().includes(q);

      const matchesCategory =
        category === "All Categories" || course.category === category;
      const matchesLevel = level === "Any Level" || course.level === level;

      const price = getCoursePrice(course);
      const isFree = Boolean(course.isFree) || price === 0;
      const matchesPrice =
        priceFilter === "Any Price" ||
        (priceFilter === "Free" && isFree) ||
        (priceFilter === "Paid" && !isFree);

      return matchesSearch && matchesCategory && matchesLevel && matchesPrice;
    });

    return [...list].sort((a, b) => {
      const aIsFinancial = isFinancialAnalystCourse(a);
      const bIsFinancial = isFinancialAnalystCourse(b);

      if (aIsFinancial && !bIsFinancial) return -1;
      if (!aIsFinancial && bIsFinancial) return 1;

      const priceA = getCoursePrice(a);
      const priceB = getCoursePrice(b);
      const ratingA = Number(a.rating || 0);
      const ratingB = Number(b.rating || 0);
      const popA = Number(a.studentsCount || 0);
      const popB = Number(b.studentsCount || 0);

      if (sortBy === "Price: Low to High") return priceA - priceB;
      if (sortBy === "Price: High to Low") return priceB - priceA;
      if (sortBy === "Highest Rated") return ratingB - ratingA;
      if (sortBy === "Most Popular") return popB - popA;
      return 0;
    });
  }, [courses, search, category, level, priceFilter, sortBy]);

  const handleContinueLearning = (course) => {
    const id = getCourseId(course) ?? course?.slug;
    if (typeof onContinueCourse === "function") {
      onContinueCourse(course);
      return;
    }
    if (typeof onGoToMyCourses === "function") {
      onGoToMyCourses(course);
      return;
    }
    navigate("/student-dashboard", {
      state: { activeTab: "my-courses", courseId: id },
    });
  };

  const handleEnroll = (course) => {
    if (typeof onEnrollCourse === "function") {
      onEnrollCourse(course);
      return;
    }

    const target = course?.slug || getCourseId(course);
    if (target) {
      navigate(`/courses/${target}`);
    }
  };

  const handleAddToCart = (course) => {
    const id = getCourseId(course) ?? course?.slug;
    if (!id) return;

    cart?.addToCart?.(course);
    setAddedCartIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    setTimeout(() => {
      setAddedCartIds((prev) => prev.filter((item) => item !== id));
    }, 1800);
  };

  const handleWishlistClick = (course) => {
    const id = getCourseId(course) ?? course?.slug;
    if (typeof onToggleWishlist === "function") {
      onToggleWishlist(course);
      return;
    }
    if (!id) return;

    setLocalWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#15398d]">
          <BookOpen className="h-3.5 w-3.5" />
          <span>Explore Learning</span>
        </span>
        <h2 className="mt-1 text-3xl font-bold text-slate-900">Course Library</h2>
        <p className="mt-1 text-sm text-slate-500">
          Explore our collection of courses and find the right learning path for your goals.
        </p>
      </div>

      {/* Hero Search Card */}
      <div className="rounded-2xl bg-[#15398d] p-7 text-white shadow-sm">
        <h3 className="text-xl font-bold">What do you want to learn?</h3>
        <p className="mt-1 text-sm text-blue-100/90">
          Search through our courses and start learning today.
        </p>
        <div className="relative mt-4 max-w-2xl">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search courses, topics or instructors..."
            className="w-full rounded-xl bg-white py-3 pl-11 pr-4 text-sm text-slate-900 placeholder-slate-400 outline-none"
          />
        </div>
      </div>

      {/* Filter Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600">
          <Filter className="h-4 w-4 text-slate-400" />
          <span>Filter Courses</span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 outline-none focus:border-[#15398d]"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <select
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 outline-none focus:border-[#15398d]"
          >
            {LEVELS.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>

          <select
            value={priceFilter}
            onChange={(e) => setPriceFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 outline-none focus:border-[#15398d]"
          >
            {PRICES.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 outline-none focus:border-[#15398d]"
          >
            {SORTS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-bold text-slate-900">Available Courses</h3>
        <p className="text-xs text-slate-500">
          Showing {filteredCourses.length} courses
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredCourses.map((course, index) => {
          const keys = getCourseKeys(course);
          const id = getCourseId(course) ?? course?.slug ?? `course-${index}`;
          const courseRouteId = course?.slug || getCourseId(course);
          const isEnrolled = keys.some((key) => enrolledSet.has(key));
          const isWishlisted = keys.some((key) => wishlistSet.has(key));
          const isInCart =
            keys.some((key) => cart?.isInCart?.(key)) ||
            addedCartIds.includes(id);
          const price = getCoursePrice(course);
          const isFree = Boolean(course.isFree) || price === 0;
          const lessonsCount =
            course.lessonsCount ??
            (Array.isArray(course.modules)
              ? course.modules.reduce(
                  (sum, m) => sum + (m.lessons?.length || 0),
                  0
                )
              : 1);
          const rating = Number(course.rating || 0);

          return (
            <article
              key={id}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
            >
              <div>
                <div className="relative h-44 w-full overflow-hidden bg-[#0f172a]">
                  {course.image ? (
                    <img
                      src={course.image}
                      alt={course.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-[#15398d] text-white">
                      <BookOpen className="h-9 w-9" />
                    </div>
                  )}

                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

                  {course.category && (
                    <span className="absolute left-3 top-3 rounded-lg bg-white px-2.5 py-1 text-[11px] font-bold text-slate-800 shadow-sm">
                      {course.category}
                    </span>
                  )}

                  {isEnrolled ? (
                    <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-emerald-500 px-3 py-1 text-[11px] font-bold text-white shadow-sm">
                      <CheckCircle2 className="h-3 w-3" />
                      ENROLLED
                    </span>
                  ) : (
                    <span className="absolute right-3 top-3 rounded-lg bg-white px-2.5 py-1 text-[11px] font-bold text-[#c8232c] shadow-sm">
                      {isFree ? "FREE" : `₦${price.toLocaleString()}`}
                    </span>
                  )}

                  <span className="absolute bottom-3 left-3 text-[11px] font-semibold text-white drop-shadow">
                    {course.level || "All Levels"}
                  </span>
                </div>

                <div className="p-5">
                  <button
                    type="button"
                    onClick={() => courseRouteId && navigate(`/courses/${courseRouteId}`)}
                    className="line-clamp-1 cursor-pointer text-left text-base font-bold text-slate-900 transition hover:text-[#15398d]"
                  >
                    {course.title}
                  </button>

                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-500">
                    {course.description ||
                      course.summary ||
                      "Master practical, job-ready skills with guided lessons and real-world projects."}
                  </p>

                  <div className="mt-4 flex items-center gap-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[#15398d]">
                      <GraduationCap className="h-4 w-4" />
                    </span>
                    <div className="leading-tight">
                      <p className="text-[10px] text-slate-400">Instructor</p>
                      <p className="text-xs font-semibold text-slate-800">
                        {course.instructorName || course.instructor || "SAGE Faculty"}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center gap-1 text-xs">
                    {rating > 0 ? (
                      <>
                        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                        <span className="font-bold text-slate-800">
                          {rating.toFixed(1)}
                        </span>
                      </>
                    ) : (
                      <span className="text-[11px] text-slate-400">
                        Not rated yet
                      </span>
                    )}
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-y-2 border-t border-slate-100 pt-3 text-[11px] text-slate-500">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-slate-400" />
                      {course.durationLabel || course.duration || "12 Weeks"}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <BookOpen className="h-3.5 w-3.5 text-slate-400" />
                      {lessonsCount} lessons
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-slate-400" />
                      {course.studentsCount || 0} students
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <PlayCircle className="h-3.5 w-3.5 text-slate-400" />
                      {course.level || "All Levels"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 border-t border-slate-100 p-4 pt-3">
                {isEnrolled ? (
                  <button
                    type="button"
                    onClick={() => handleContinueLearning(course)}
                    className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#15398d] py-2.5 text-xs font-semibold text-white transition hover:bg-[#102c6e]"
                  >
                    <PlayCircle className="h-4 w-4" />
                    <span>Continue Learning</span>
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => courseRouteId && navigate(`/courses/${courseRouteId}`)}
                      className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#c8232c] py-2.5 text-xs font-semibold text-white transition hover:bg-[#b01d25]"
                    >
                      <PlayCircle className="h-4 w-4" />
                      <span>View Course</span>
                    </button>

                    {isFree ? (
                      <button
                        type="button"
                        onClick={() => handleEnroll(course)}
                        className="inline-flex h-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#15398d] bg-white px-3 text-xs font-semibold text-[#15398d] transition hover:bg-blue-50"
                      >
                        Enroll
                      </button>
                    ) : (
                      <button
                        type="button"
                        aria-label={`Add ${course.title} to cart`}
                        onClick={() => handleAddToCart(course)}
                        className={`flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border transition ${
                          isInCart
                            ? "border-emerald-600 bg-emerald-50 text-emerald-700"
                            : "border-red-200 bg-white text-[#c8232c] hover:bg-red-50"
                        }`}
                      >
                        {isInCart ? (
                          <Check className="h-4 w-4" />
                        ) : (
                          <ShoppingCart className="h-4 w-4" />
                        )}
                      </button>
                    )}
                  </>
                )}

                <button
                  type="button"
                  aria-label={`Save ${course.title} to wishlist`}
                  onClick={() => handleWishlistClick(course)}
                  className={`flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border transition ${
                    isWishlisted
                      ? "border-[#c8232c] bg-red-50 text-[#c8232c]"
                      : "border-slate-200 bg-white text-slate-500 hover:bg-slate-50"
                  }`}
                >
                  <Heart
                    className={`h-4 w-4 ${isWishlisted ? "fill-current" : ""}`}
                  />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}