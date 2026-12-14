import { useState } from "react";

export function MyReviewsTab({ enrollments = [], reviews = [], onSubmitReview, onBrowseCourses }) {
  const [activeCourseId, setActiveCourseId] = useState(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const reviewedIds = reviews.map((r) => r.courseId);
  const waitingForReview = enrollments.filter((e) => !reviewedIds.includes(e.courseId));

  const handleSave = (e, course) => {
    e.preventDefault();
    if (!comment.trim()) return;
    onSubmitReview?.({
      courseId: course.courseId,
      courseTitle: course.title,
      instructorName: course.instructorName,
      rating,
      comment: comment.trim(),
    });
    setActiveCourseId(null);
    setComment("");
    setRating(5);
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">My Reviews</h2>
        <p className="text-sm text-slate-500">
          Rate the courses you&apos;re enrolled in and the instructors who teach them.
        </p>
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-bold text-slate-900">
          Waiting for your review ({waitingForReview.length})
        </h3>

        {waitingForReview.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white px-6 py-8 text-center shadow-sm">
            <p className="text-sm font-medium text-slate-700">
              No courses waiting for your review
            </p>
            {enrollments.length === 0 && (
              <button
                type="button"
                onClick={onBrowseCourses}
                className="mt-4 rounded-lg bg-[#c8232c] px-4 py-2 text-xs font-semibold text-white hover:bg-[#b01d25]"
              >
                Browse Courses →
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            {waitingForReview.map((course) => {
              const isWriting = activeCourseId === course.courseId;
              return (
                <div
                  key={course.enrollmentId}
                  className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-16 shrink-0 items-center justify-center rounded-lg bg-[#0f172a] text-[10px] font-bold text-amber-300">
                        COURSE
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-900">{course.title}</p>
                        <p className="text-xs text-slate-500">
                          Instructor: {course.instructorName}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setActiveCourseId(isWriting ? null : course.courseId)
                      }
                      className="rounded-lg bg-[#c8232c] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#b01d25]"
                    >
                      ☆ {isWriting ? "Cancel" : "Write review"}
                    </button>
                  </div>

                  {isWriting && (
                    <form
                      onSubmit={(e) => handleSave(e, course)}
                      className="mt-4 space-y-3 border-t border-slate-100 pt-3"
                    >
                      <div className="flex items-center gap-2 text-xs">
                        <span className="font-medium text-slate-700">Rating:</span>
                        <select
                          value={rating}
                          onChange={(e) => setRating(Number(e.target.value))}
                          className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs"
                        >
                          {[5, 4, 3, 2, 1].map((n) => (
                            <option key={n} value={n}>
                              {n} {n === 1 ? "Star" : "Stars"}
                            </option>
                          ))}
                        </select>
                      </div>
                      <textarea
                        rows={3}
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder="Share what you learned from this course and instructor..."
                        className="w-full rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-xs text-slate-800"
                      />
                      <button
                        type="submit"
                        className="rounded-lg bg-[#15398d] px-4 py-2 text-xs font-semibold text-white hover:bg-[#102b6b]"
                      >
                        Submit Review
                      </button>
                    </form>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-bold text-slate-900">Your reviews</h3>
        {reviews.length === 0 ? (
          <p className="py-8 text-center text-sm text-slate-400">
            Reviews you write will appear here.
          </p>
        ) : (
          reviews.map((rev) => (
            <div
              key={rev.id}
              className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-slate-900">{rev.courseTitle}</p>
                <span className="text-xs font-semibold text-amber-500">
                  {"★".repeat(rev.rating)}
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-600">{rev.comment}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}