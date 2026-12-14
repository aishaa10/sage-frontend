import { useMemo, useState } from "react";

export function CourseLibraryTab({
  courses = [],
  enrolledCourseIds = [],
  onEnrollCourse,
  onContinueCourse,
  onAddToCart,
  onToggleWishlist,
}) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("ALL");
  const [level, setLevel] = useState("ALL");
  const [priceFilter, setPriceFilter] = useState("ALL");
  const [sortBy, setSortBy] = useState("NEWEST");

  const categories = useMemo(
    () => Array.from(new Set(courses.map((c) => c.category).filter(Boolean))),
    [courses]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = courses.filter((c) => {
      const matchesQ =
        !q ||
        c.title?.toLowerCase().includes(q) ||
        c.instructorName?.toLowerCase().includes(q) ||
        c.category?.toLowerCase().includes(q);
      const matchesCat = category === "ALL" || c.category === category;
      const matchesLevel = level === "ALL" || c.level === level;
      const matchesPrice =
        priceFilter === "ALL" ||
        (priceFilter === "FREE" && Number(c.priceNgn) === 0) ||
        (priceFilter === "PAID" && Number(c.priceNgn) > 0);
      return matchesQ && matchesCat && matchesLevel && matchesPrice;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "PRICE_LOW") return Number(a.priceNgn) - Number(b.priceNgn);
      if (sortBy === "PRICE_HIGH") return Number(b.priceNgn) - Number(a.priceNgn);
      return new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime();
    });
  }, [courses, search, category, level, priceFilter, sortBy]);

  const formatLevel = (lvl) => {
    if (!lvl || lvl === "ALL_LEVELS") return "All Levels";
    return lvl.charAt(0) + lvl.slice(1).toLowerCase();
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-[#15398d]">
          Explore Learning
        </p>
        <h2 className="text-2xl font-bold text-slate-900">Course Library</h2>
        <p className="text-sm text-slate-500">
          Explore our collection of courses and find the right learning path for your goals.
        </p>
      </div>

      <div className="rounded-2xl bg-gradient-to-r from-[#15398d] to-[#1d4ed8] p-6 text-white shadow-sm">
        <h3 className="text-xl font-bold">What do you want to learn?</h3>
        <p className="mt-1 text-sm text-blue-100">
          Search through our courses and start learning today.
        </p>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search courses, topics or instructors..."
          className="mt-4 w-full rounded-xl bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
        <span className="px-2 text-xs font-medium text-slate-600">Filter Courses</span>
        <div className="flex flex-wrap gap-2">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs"
          >
            <option value="ALL">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs"
          >
            <option value="ALL">Any Level</option>
            <option value="BEGINNER">Beginner</option>
            <option value="INTERMEDIATE">Intermediate</option>
            <option value="ADVANCED">Advanced</option>
            <option value="ALL_LEVELS">All Levels</option>
          </select>
          <select
            value={priceFilter}
            onChange={(e) => setPriceFilter(e.target.value)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs"
          >
            <option value="ALL">Any Price</option>
            <option value="FREE">Free</option>
            <option value="PAID">Paid</option>
          </select>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs"
          >
            <option value="NEWEST">Newest</option>
            <option value="PRICE_LOW">Price: Low to High</option>
            <option value="PRICE_HIGH">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div>
        <h3 className="text-base font-bold text-slate-900">Available Courses</h3>
        <p className="mb-4 text-xs text-slate-500">Showing {filtered.length} courses</p>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((course) => {
            const isEnrolled = enrolledCourseIds.includes(course.id);
            const displayStudents = (course.studentsCount || 0) + (isEnrolled ? 1 : 0);

            return (
              <article
                key={course.id}
                className="flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
              >
                <div>
                  <div className="flex h-40 flex-col justify-between bg-[#0f172a] p-3 text-white">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded bg-white/90 px-2 py-0.5 text-[11px] font-semibold text-slate-900">
                        {course.category}
                      </span>
                      {isEnrolled ? (
                        <span className="rounded-full bg-emerald-500 px-2.5 py-0.5 text-[11px] font-bold text-white">
                          ENROLLED
                        </span>
                      ) : (
                        <span className="rounded bg-[#c8232c] px-2 py-0.5 text-[11px] font-bold text-white">
                          {Number(course.priceNgn) === 0
                            ? "Free"
                            : `₦${Number(course.priceNgn).toLocaleString()}`}
                        </span>
                      )}
                    </div>
                    <span className="w-fit rounded bg-slate-900/80 px-2 py-0.5 text-[11px]">
                      {formatLevel(course.level)}
                    </span>
                  </div>

                  <div className="p-4">
                    <h4 className="text-base font-bold text-slate-900">{course.title}</h4>
                    <p className="mt-1.5 line-clamp-2 text-xs text-slate-500">
                      {course.summary}
                    </p>

                    <div className="mt-4">
                      <p className="text-[11px] text-slate-400">Instructor</p>
                      <p className="text-xs font-medium text-slate-700">
                        {course.instructorName}
                      </p>
                    </div>

                    <p className="mt-2 text-xs text-amber-500">
                      {course.rating != null ? (
                        `★ ${Number(course.rating).toFixed(1)}`
                      ) : (
                        <span className="text-slate-400">Not rated yet</span>
                      )}
                    </p>

                    <div className="mt-3 grid grid-cols-2 gap-1.5 border-t border-slate-100 pt-3 text-xs text-slate-500">
                      <span>{course.durationLabel || "12 Weeks"}</span>
                      <span>{course.lessonsCount || 1} lessons</span>
                      <span>{displayStudents} students</span>
                      <span>{formatLevel(course.level)}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 border-t border-slate-100 p-4 pt-3">
                  {isEnrolled ? (
                    <button
                      type="button"
                      onClick={() => onContinueCourse?.(course)}
                      className="flex-1 rounded-lg bg-[#15398d] px-3 py-2 text-xs font-semibold text-white hover:bg-[#102b6b]"
                    >
                      ▶ Continue Learning
                    </button>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => onEnrollCourse?.(course)}
                        className="flex-1 rounded-lg bg-[#c8232c] px-3 py-2 text-xs font-semibold text-white hover:bg-[#b01d25]"
                      >
                        ▶ View Course
                      </button>
                      {onAddToCart && (
                        <button
                          type="button"
                          onClick={() => onAddToCart(course)}
                          aria-label={`Add ${course.title} to cart`}
                          className="rounded-lg border border-slate-200 p-2 text-xs text-slate-600 hover:bg-slate-50"
                        >
                          🛒
                        </button>
                      )}
                    </>
                  )}
                  {onToggleWishlist && (
                    <button
                      type="button"
                      onClick={() => onToggleWishlist(course)}
                      aria-label={`Save ${course.title}`}
                      className="rounded-lg border border-slate-200 p-2 text-xs text-slate-600 hover:bg-slate-50"
                    >
                      ♡
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}