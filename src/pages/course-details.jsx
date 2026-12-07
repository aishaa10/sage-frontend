import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Star,
  Users,
  Clock,
  Heart,
  PlayCircle,
  ShoppingCart,
  CheckCircle2,
  Award,
  Lock,
  BookOpen,
  GraduationCap,
  ChevronDown,
  ChevronUp,
  ListChecks,
  ShieldCheck,
  MessageSquare,
} from 'lucide-react';
import { ALL_COURSES } from '../data/courses';
import { useCart } from '../context/use-cart';

export default function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, isInCart } = useCart();
  const [openModule, setOpenModule] = useState(0);

  const course =
    ALL_COURSES.find((c) => String(c.id) === String(id)) || ALL_COURSES[0];

  const inCart = isInCart(course.id);
  const formatNaira = (amount) =>
    `₦${(Number(amount) || 0).toLocaleString('en-NG')}`;

  const handleCartButton = () => {
    if (inCart) {
      navigate('/cart');
      return;
    }
    addToCart(course);
  };

  const handleBuyNow = () => {
    if (course.isFree) {
      navigate('/login');
      return;
    }
    if (!inCart) {
      addToCart(course);
    }
    navigate('/cart');
  };

  const instructorInfo = course.instructorDetails || {
    name: course.instructor,
    role: 'Course Instructor',
    rating: '4.0',
    reviews: 1,
    bio: 'Industry practitioner and educator',
    coursesCount: 2,
    studentsCount: 2,
  };

  return (
    <main className="relative min-h-[calc(100vh-116px)] w-full bg-[#F8F9FA]">
      {/* 1. Royal Blue Course Hero Section */}
      <section className="w-full bg-[#1E3A8A] px-6 py-10 text-white sm:px-8 lg:px-16 lg:py-14">
        <div className="mx-auto max-w-[1440px]">
          <Link
            to="/courses"
            className="inline-flex items-center gap-2 text-xs font-medium text-blue-100 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to courses</span>
          </Link>

          <div className="mt-7 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            {/* Left Course Overview */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-md bg-white/15 px-3 py-1 text-xs font-semibold text-white">
                  {course.category}
                </span>
                {course.level && (
                  <span className="rounded-md bg-white/15 px-3 py-1 text-xs font-semibold text-blue-100">
                    {course.level}
                  </span>
                )}
              </div>

              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[44px] lg:leading-[1.12]">
                {course.title}
              </h1>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-blue-100/90 sm:text-base">
                {course.description}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-5 text-xs font-medium text-blue-100">
                <span className="inline-flex items-center gap-1.5">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  <span>
                    {course.rating
                      ? `${course.rating} (${course.reviewCount} reviews)`
                      : 'No reviews yet'}
                  </span>
                </span>

                <span className="inline-flex items-center gap-1.5">
                  <Users className="h-4 w-4 text-blue-200" />
                  <span>{course.studentsCount || '2+ students'}</span>
                </span>

                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-blue-200" />
                  <span>{course.duration || '12 Weeks'}</span>
                </span>
              </div>
            </div>

            {/* Right Floating Course Action Card */}
            <div className="lg:col-span-5">
              <div className="mx-auto max-w-md overflow-hidden rounded-2xl border border-gray-200 bg-white text-gray-900 shadow-2xl">
                <div className="relative h-52 w-full bg-slate-900">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

                  <button
                    type="button"
                    aria-label="Save course"
                    className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-white text-gray-700 shadow-sm transition-colors hover:text-[#A80D0D]"
                  >
                    <Heart className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    className="absolute bottom-3.5 left-4 inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:underline"
                  >
                    <PlayCircle className="h-4 w-4" />
                    <span>Preview course</span>
                  </button>
                </div>

                <div className="p-6">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                    COURSE FEE
                  </p>
                  <p className="mt-1 text-2xl font-extrabold text-gray-900">
                    {course.isFree ? 'Free' : formatNaira(course.price)}
                  </p>

                  {course.isFree ? (
                    <div className="mt-5">
                      <Link
                        to="/login"
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#A80D0D] py-3 text-xs font-bold text-white transition-colors hover:bg-[#8A0A0A] sm:text-sm"
                      >
                        <span>Enroll for free</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  ) : (
                    <div className="mt-5 grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={handleCartButton}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-3 text-xs font-bold text-gray-800 transition-colors hover:bg-gray-50 sm:text-sm"
                      >
                        <ShoppingCart className="h-4 w-4" />
                        <span>{inCart ? 'View Cart' : 'Add to Cart'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleBuyNow}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#A80D0D] px-4 py-3 text-xs font-bold text-white transition-colors hover:bg-[#8A0A0A] sm:text-sm"
                      >
                        <span>Buy Now</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  )}

                  <div className="mt-5 grid grid-cols-2 gap-y-2.5 border-t border-gray-100 pt-4 text-xs text-gray-500">
                    <span className="inline-flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                      Lifetime access
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Award className="h-3.5 w-3.5 text-amber-500" />
                      Certificate
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Lock className="h-3.5 w-3.5 text-gray-400" />
                      Secure payment
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <BookOpen className="h-3.5 w-3.5 text-gray-400" />
                      {course.lessonsCount || 1} lessons
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Main Two-Column Course Body */}
      <section className="mx-auto max-w-[1440px] px-6 py-12 sm:px-8 lg:px-16 lg:py-16">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left Main Content (8 Columns) */}
          <div className="space-y-10 lg:col-span-8">
            {/* Learning Objectives Card */}
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-2xs sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-extrabold text-gray-900 sm:text-xl">
                      Learning objectives
                    </h2>
                    <p className="text-xs text-gray-500">
                      The skills and knowledge you can expect to gain from this
                      course.
                    </p>
                  </div>
                </div>

                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                  {(course.objectives || []).length} outcomes
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {(course.objectives || []).map((objective) => (
                  <div
                    key={objective}
                    className="flex items-start gap-2.5 rounded-xl border border-gray-100 bg-gray-50/60 p-4 text-xs leading-relaxed text-gray-700 sm:text-sm"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    <span>{objective}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* About This Course */}
            <div>
              <h2 className="text-xl font-extrabold text-gray-900 sm:text-2xl">
                About this course
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-gray-600 sm:text-base">
                {course.description}
              </p>
            </div>

            {/* Course Curriculum */}
            <div>
              <h2 className="text-xl font-extrabold text-gray-900 sm:text-2xl">
                Course curriculum
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                {(course.curriculum || []).length} modules ·{' '}
                {course.lessonsCount || 1} lessons ·{' '}
                {course.duration || '12 Weeks'}
              </p>

              <div className="mt-4 space-y-3">
                {(course.curriculum || []).map((mod, idx) => {
                  const isOpen = openModule === idx;
                  return (
                    <div
                      key={mod.title}
                      className="overflow-hidden rounded-2xl border border-gray-200 bg-white"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenModule(isOpen ? -1 : idx)}
                        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                      >
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-widest text-[#A80D0D]">
                            MODULE {mod.moduleNumber}
                          </p>
                          <h3 className="mt-1 text-base font-extrabold text-gray-900">
                            {mod.title}
                          </h3>
                          <p className="mt-1 text-xs text-gray-500">
                            {mod.summary}
                          </p>
                          <p className="mt-2 text-[11px] text-gray-400">
                            {mod.lessons} lesson · {mod.videos} video
                          </p>
                        </div>

                        {isOpen ? (
                          <ChevronUp className="h-4 w-4 shrink-0 text-gray-400" />
                        ) : (
                          <ChevronDown className="h-4 w-4 shrink-0 text-gray-400" />
                        )}
                      </button>

                      {isOpen && mod.items && (
                        <div className="border-t border-gray-100 bg-gray-50/70 px-6 py-3.5">
                          <ul className="space-y-2 text-xs text-gray-600">
                            {mod.items.map((lesson) => (
                              <li
                                key={lesson}
                                className="flex items-center gap-2"
                              >
                                <PlayCircle className="h-3.5 w-3.5 text-[#A80D0D]" />
                                <span>{lesson}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <p className="mt-2.5 text-[11px] text-gray-400">
                {(course.curriculum || []).length} modules ·{' '}
                {course.lessonsCount || 1} lessons in this course.
              </p>
            </div>

            {/* Prerequisites & Requirements Card */}
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-2xs sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#1E3A8A]">
                    <ListChecks className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-extrabold text-gray-900 sm:text-xl">
                      Prerequisites &amp; requirements
                    </h2>
                    <p className="text-xs text-gray-500">
                      What you should have or know before you begin.
                    </p>
                  </div>
                </div>

                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-[#1E3A8A]">
                  {(course.prerequisites || []).length} items
                </span>
              </div>

              <div className="mt-6 space-y-3">
                {(course.prerequisites || []).map((req) => (
                  <div
                    key={req}
                    className="flex items-center gap-3 rounded-xl border border-gray-100 bg-gray-50/60 px-4 py-3.5 text-xs text-gray-700 sm:text-sm"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1E3A8A]" />
                    <span>{req}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Student Reviews */}
            <div>
              <h2 className="text-xl font-extrabold text-gray-900 sm:text-2xl">
                Student reviews
              </h2>
              <div className="mt-4 rounded-2xl border border-gray-200 bg-gray-100/80 px-6 py-6 text-center text-xs text-gray-500 sm:text-sm">
                No reviews yet. Enrolled students can be the first to share
                their experience.
              </div>
            </div>
          </div>

          {/* Right Sticky Sidebar (4 Columns) */}
          <aside className="space-y-5 lg:sticky lg:top-6 lg:col-span-4">
            {/* Your Instructor Card */}
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-2xs">
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                YOUR INSTRUCTOR
              </p>

              <div className="mt-4 flex items-center gap-3.5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#132247] text-sm font-extrabold text-white">
                  {instructorInfo.name.charAt(0)}
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-gray-900">
                    {instructorInfo.name}
                  </h3>
                  <p className="text-xs text-gray-500">{instructorInfo.role}</p>
                  <p className="mt-1 inline-flex items-center gap-1 text-xs font-bold text-gray-800">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    <span>{instructorInfo.rating}</span>
                    <span className="font-normal text-gray-400">
                      ({instructorInfo.reviews})
                    </span>
                  </p>
                </div>
              </div>

              <p className="mt-4 text-xs text-gray-500">{instructorInfo.bio}</p>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-gray-50 p-3">
                  <p className="text-[11px] text-gray-400">Courses</p>
                  <p className="mt-0.5 text-sm font-extrabold text-gray-900">
                    {instructorInfo.coursesCount}
                  </p>
                </div>
                <div className="rounded-xl bg-gray-50 p-3">
                  <p className="text-[11px] text-gray-400">Students</p>
                  <p className="mt-0.5 text-sm font-extrabold text-gray-900">
                    {instructorInfo.studentsCount}
                  </p>
                </div>
              </div>
            </div>

            {/* Navy Learn With Confidence Card */}
            <div className="rounded-2xl bg-[#1E3A8A] p-6 text-white shadow-sm">
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10">
                  <ShieldCheck className="h-4 w-4 text-blue-200" />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold">
                    Learn with confidence
                  </h3>
                  <p className="text-xs text-blue-200">
                    Designed for practical learning.
                  </p>
                </div>
              </div>

              <ul className="mt-5 space-y-2.5 text-xs text-blue-100">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-blue-300" />
                  <span>Lifetime course access</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-blue-300" />
                  <span>Certificate after completion</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-blue-300" />
                  <span>Secure online payment</span>
                </li>
              </ul>
            </div>

            {/* Explore More Courses Button */}
            <Link
              to="/courses"
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white py-3 text-xs font-bold text-gray-800 shadow-2xs transition-colors hover:bg-gray-50 sm:text-sm"
            >
              <span>Explore more courses</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </aside>
        </div>
      </section>

      {/* Floating Ask SAGE Button */}
      <button
        type="button"
        className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 rounded-full bg-[#A80D0D] px-5 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-105 hover:bg-[#8A0A0A]"
      >
        <MessageSquare className="h-4 w-4" />
        <span>Ask SAGE</span>
      </button>
    </main>
  );
}