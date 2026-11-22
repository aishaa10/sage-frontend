import { useState } from 'react';
import { Heart, Star } from 'lucide-react';

export default function CourseCard({ course }) {
  const [liked, setLiked] = useState(false);

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white transition-shadow hover:shadow-md">
      {/* Course Thumbnail + Wishlist Heart */}
      <div className="relative h-44 w-full overflow-hidden bg-slate-900">
        <img
          src={course.image}
          alt={course.title}
          className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
        />
        <button
          type="button"
          onClick={() => setLiked(!liked)}
          aria-label="Save course"
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-700 shadow-sm transition-transform hover:scale-105"
        >
          <Heart
            className={`h-4 w-4 ${
              liked ? 'fill-[#A80D0D] text-[#A80D0D]' : 'text-gray-600'
            }`}
          />
        </button>
      </div>

      {/* Course Details */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <h3 className="line-clamp-1 text-base font-bold text-gray-900">
            {course.title}
          </h3>
          <p className="mt-2 text-xs font-medium text-gray-500">
            {course.instructor}
          </p>

          {/* Category, Rating & Review Count Badges */}
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
            <span className="rounded border border-gray-200 bg-gray-50 px-2 py-0.5 text-[11px] font-medium text-gray-600">
              {course.category}
            </span>

            {course.rating && (
              <>
                <span className="inline-flex items-center gap-1 rounded border border-gray-200 bg-gray-50 px-2 py-0.5 text-[11px] font-semibold text-gray-700">
                  <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                  {course.rating}
                </span>
                <span className="rounded border border-gray-200 bg-gray-50 px-2 py-0.5 text-[11px] text-gray-500">
                  {course.reviews}
                </span>
              </>
            )}
          </div>
        </div>

        {/* Bottom Price + Action Button */}
        <div className="mt-5 flex items-center justify-between pt-2">
          {course.isFree ? (
            <>
              <span className="text-sm font-bold text-emerald-600">Free</span>
              <button
                type="button"
                className="rounded-full bg-[#A80D0D] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#8A0A0A]"
              >
                Enroll for free
              </button>
            </>
          ) : (
            <>
              <span className="text-sm font-extrabold text-gray-900">
                {course.price}
              </span>
              <button
                type="button"
                className="rounded-full border border-[#A80D0D] px-4 py-1.5 text-xs font-semibold text-[#A80D0D] transition-colors hover:bg-red-50"
              >
                Add to cart
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}