import { useState } from "react";
import { Star } from "lucide-react";

function StarPicker({ value, onChange }) {
  return (
    <div className="flex items-center gap-1.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          onClick={() => onChange(n)}
          className="p-0.5 transition hover:scale-110"
          aria-label={`Rate ${n} stars`}
        >
          <Star
            className={`h-5 w-5 ${
              n <= value
                ? "fill-amber-400 text-amber-400"
                : "text-slate-300"
            }`}
          />
        </button>
      ))}
    </div>
  );
}

export function MyReviewsTab({
  enrollments = [],
  reviews = [],
  onSubmitReview,
  onBrowseCourses,
}) {
  const [activeCourseId, setActiveCourseId] = useState(null);
  const [courseRating, setCourseRating] = useState(0);
  const [courseComment, setCourseComment] = useState("");
  const [instructorRating, setInstructorRating] = useState(0);
  const [instructorComment, setInstructorComment] = useState("");

  const reviewedCourseIds = new Set(reviews.map((r) => r.courseId));
  const pendingCourses = enrollments.filter(
    (e) => !reviewedCourseIds.has(e.courseId || e.id)
  );

  const openForm = (courseId) => {
    setActiveCourseId(courseId);
    setCourseRating(0);
    setCourseComment("");
    setInstructorRating(0);
    setInstructorComment("");
  };

  const handleSubmit = (e, course) => {
    e.preventDefault();
    if (!courseRating && !instructorRating) return;
    onSubmitReview?.({
      courseId: course.courseId || course.id,
      courseTitle: course.title,
      instructorName: course.instructorName,
      image: course.image,
      courseRating,
      courseComment: courseComment.trim(),
      instructorRating,
      instructorComment: instructorComment.trim(),
      createdAt: "Just now",
    });
    setActiveCourseId(null);
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-slate-900">My Reviews</h2>
        <p className="mt-1 text-sm text-slate-500">
          Rate the courses you&apos;re enrolled in and the instructors who teach them.
        </p>
      </div>

      {/* Waiting for your review */}
      <div className="space-y-4">
        <h3 className="text-base font-bold text-slate-900">
          Waiting for your review ({pendingCourses.length})
        </h3>

        {pendingCourses.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
            <p className="text-sm text-slate-500">
              {enrollments.length === 0
                ? "Enroll in a course to leave a review."
                : "You have reviewed all of your enrolled courses."}
            </p>
            {enrollments.length === 0 && (
              <button
                type="button"
                onClick={onBrowseCourses}
                className="mt-4 rounded-xl bg-[#c8232c] px-4 py-2 text-xs font-semibold text-white hover:bg-[#b01d25]"
              >
                Browse Courses
              </button>
            )}
          </div>
        ) : (
          pendingCourses.map((course) => {
            const id = course.courseId || course.id;
            const isOpen = activeCourseId === id;

            return (
              <div
                key={id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-20 overflow-hidden rounded-lg bg-[#0f172a]">
                      {course.image && (
                        <img
                          src={course.image}
                          alt={course.title}
                          className="h-full w-full object-cover"
                        />
                      )}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">
                        {course.title}
                      </h4>
                      <p className="text-xs text-slate-500">
                        Instructor: {course.instructorName}
                      </p>
                    </div>
                  </div>

                  {!isOpen && (
                    <button
                      type="button"
                      onClick={() => openForm(id)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#c8232c] px-4 py-2 text-xs font-semibold text-white hover:bg-[#b01d25]"
                    >
                      <Star className="h-3.5 w-3.5" />
                      <span>Write review</span>
                    </button>
                  )}
                </div>

                {isOpen && (
                  <form
                    onSubmit={(e) => handleSubmit(e, course)}
                    className="mt-6 space-y-5 border-t border-slate-100 pt-5"
                  >
                    <div className="space-y-2">
                      <p className="text-xs font-bold text-slate-800">
                        Rate this course
                      </p>
                      <div className="flex items-center gap-3">
                        <StarPicker value={courseRating} onChange={setCourseRating} />
                        <span className="text-xs text-slate-400">Select a rating</span>
                      </div>
                      <textarea
                        rows={3}
                        value={courseComment}
                        onChange={(e) => setCourseComment(e.target.value)}
                        placeholder="What did you think of the content? (optional)"
                        className="w-full rounded-xl border border-slate-200 p-3 text-sm text-slate-800 outline-none focus:border-[#15398d]"
                      />
                    </div>

                    <div className="space-y-2">
                      <p className="text-xs font-bold text-slate-800">
                        Rate {course.instructorName}
                      </p>
                      <div className="flex items-center gap-3">
                        <StarPicker
                          value={instructorRating}
                          onChange={setInstructorRating}
                        />
                        <span className="text-xs text-slate-400">Select a rating</span>
                      </div>
                      <textarea
                        rows={3}
                        value={instructorComment}
                        onChange={(e) => setInstructorComment(e.target.value)}
                        placeholder="How was the teaching and support? (optional)"
                        className="w-full rounded-xl border border-slate-200 p-3 text-sm text-slate-800 outline-none focus:border-[#15398d]"
                      />
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        type="submit"
                        className="rounded-xl bg-[#c8232c] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#b01d25]"
                      >
                        Submit review
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveCourseId(null)}
                        className="rounded-xl border border-slate-200 px-5 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Your reviews */}
      <div className="space-y-4">
        <h3 className="text-base font-bold text-slate-900">Your reviews</h3>
        {reviews.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-200 bg-white py-12 text-center text-sm text-slate-400">
            Reviews you write will appear here.
          </div>
        ) : (
          <div className="space-y-3">
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">
                      {rev.courseTitle}
                    </h4>
                    <p className="text-xs text-slate-500">
                      Instructor: {rev.instructorName} · {rev.createdAt}
                    </p>
                  </div>
                  <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700">
                    ★ {rev.courseRating}/5
                  </span>
                </div>
                {rev.courseComment && (
                  <p className="mt-3 text-sm text-slate-700">{rev.courseComment}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}