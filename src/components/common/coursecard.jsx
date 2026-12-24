import { useNavigate } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useCart } from '../../context/use-cart';
import { useWishlist } from '../../context/wishlist-context';

export default function CourseCard({ course, isAuthenticated = true, onRequireAuth }) {
  const navigate = useNavigate();
  const { addToCart, isInCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();

  const inCart = isInCart(course.id);
  const wishlisted = isWishlisted(course.slug || course.id);
  const infoPath = `/courses/${course.slug || course.id}`;

  const formatNaira = (amount) => {
    if (typeof amount === 'number') {
      return `₦${amount.toLocaleString('en-NG')}`;
    }
    return amount;
  };

  const handleOpenInfo = () => {
    navigate(infoPath);
  };

  const handleWishlistClick = (e) => {
    e.stopPropagation();

    if (!isAuthenticated) {
      if (onRequireAuth) {
        onRequireAuth();
      } else {
        navigate('/login');
      }
      return;
    }

    toggleWishlist(course);
  };

  const handleActionClick = (e) => {
    e.stopPropagation();

    if (course.isFree) {
      navigate('/login');
      return;
    }

    if (inCart) {
      navigate('/cart');
      return;
    }

    addToCart(course);
  };

  return (
    <article
      onClick={handleOpenInfo}
      className="group flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xs transition-shadow hover:shadow-md"
    >
      <div>
        <div className="relative h-44 w-full overflow-hidden bg-gray-100">
          <img
            src={course.image}
            alt={course.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
          <button
            type="button"
            onClick={handleWishlistClick}
            aria-pressed={wishlisted}
            aria-label={
              wishlisted
                ? `Remove ${course.title} from wishlist`
                : `Save ${course.title} to wishlist`
            }
            className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-gray-600 shadow-2xs transition-colors hover:text-[#A80D0D]"
          >
            <Heart
              className={`h-4 w-4 ${
                wishlisted ? 'fill-[#A80D0D] text-[#A80D0D]' : ''
              }`}
            />
          </button>
        </div>

        <div className="p-4">
          <h3 className="line-clamp-1 text-base font-extrabold text-gray-900 transition-colors group-hover:text-[#A80D0D]">
            {course.title}
          </h3>
          <p className="mt-1 text-xs text-gray-500">{course.instructor}</p>
          <span className="mt-3 inline-block rounded-md border border-gray-200 bg-gray-50 px-2.5 py-0.5 text-[11px] font-medium text-gray-600">
            {course.category}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-gray-100 px-4 py-3.5">
        <span
          className={`text-sm font-extrabold ${
            course.isFree ? 'text-emerald-600' : 'text-gray-900'
          }`}
        >
          {course.isFree ? 'Free' : formatNaira(course.numericPrice ?? course.price)}
        </span>

        {course.isFree ? (
          <button
            type="button"
            onClick={handleActionClick}
            className="rounded-lg bg-[#A80D0D] px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#8A0A0A]"
          >
            Enroll for free
          </button>
        ) : inCart ? (
          <button
            type="button"
            onClick={handleActionClick}
            className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-xs font-bold text-gray-900 transition-colors hover:bg-gray-50"
          >
            View cart
          </button>
        ) : (
          <button
            type="button"
            onClick={handleActionClick}
            className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-xs font-bold text-gray-900 transition-colors hover:border-[#A80D0D] hover:text-[#A80D0D]"
          >
            Add to cart
          </button>
        )}
      </div>
    </article>
  );
}