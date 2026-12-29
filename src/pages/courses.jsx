
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  MonitorPlay,
  ArrowRight,
  Sparkles,
  Search,
  CheckCircle2,
  PlayCircle,
  BookOpen,
  GraduationCap,
  Tag,
  MessageSquare,
  LayoutGrid,
  List,
  Clock,
  ShieldCheck,
} from 'lucide-react';

import { apiRequest } from '../services/api';
import { ALL_COURSES } from '../data/courses';

export default function Courses() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [viewMode, setViewMode] = useState('grid');

  const [courses, setCourses] = useState([]);
  const [courseCategories, setCourseCategories] = useState([]);
  const [totalCourses, setTotalCourses] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let isMounted = true;

    async function loadCatalogue() {
      try {
        setIsLoading(true);
        setLoadError('');

        const [courseData, categoryData] = await Promise.all([
          apiRequest('/api/v1/courses?page=1&limit=50'),
          apiRequest('/api/v1/categories'),
        ]);

        if (!isMounted) return;

        const originalCoursesBySlug = new Map(
  ALL_COURSES.map((course) => [course.id, course])
);

setCourses(
  (courseData.courses || []).map((apiCourse) => {
    const originalCourse = originalCoursesBySlug.get(apiCourse.slug);

    return {
      ...originalCourse,
      ...apiCourse,

      // Preserve original SAGE presentation information.
      image: originalCourse?.image,
      durationLabel:
        originalCourse?.durationLabel || originalCourse?.duration,
      objectives:
        apiCourse.learningObjectives || originalCourse?.objectives || [],
      prerequisites:
        apiCourse.requirements || originalCourse?.prerequisites || [],
      instructorDetails: originalCourse?.instructorDetails,
    };
  })
);
        setTotalCourses(courseData.total ?? courseData.courses?.length ?? 0);
        setCourseCategories(categoryData.categories || []);
      } catch (error) {
        if (isMounted) {
          setLoadError(error.message || 'Unable to load courses.');
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadCatalogue();

    return () => {
      isMounted = false;
    };
  }, [retryCount]);

  const formatPrice = (amount, currency = 'NGN') => {
    const numericAmount = Number(amount || 0);

    if (currency === 'NGN') {
      return `₦${numericAmount.toLocaleString('en-NG')}`;
    }

    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
    }).format(numericAmount);
  };

  const formatLevel = (level) => {
    if (!level) return '';

    return level
      .toLowerCase()
      .replaceAll('_', ' ')
      .replace(/\b\w/g, (letter) => letter.toUpperCase());
  };

  const formatDuration = (minutes) => {
    if (!minutes) return 'Duration not specified';

    if (minutes < 60) {
      return `${minutes} minutes`;
    }

    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;

    return remainingMinutes
      ? `${hours}h ${remainingMinutes}m`
      : `${hours} ${hours === 1 ? 'hour' : 'hours'}`;
  };

  const filteredCourses = courses.filter((course) => {
    const matchesCategory =
      selectedCategory === 'All' ||
      course.category?.slug === selectedCategory;

    const query = searchQuery.trim().toLowerCase();

    const matchesSearch =
      !query ||
      course.title?.toLowerCase().includes(query) ||
      course.instructor?.displayName?.toLowerCase().includes(query) ||
      course.category?.name?.toLowerCase().includes(query) ||
      course.description?.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  const handleSearch = (event) => {
    event.preventDefault();

    document
      .getElementById('course-catalogue')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
  };

  const scrollToCatalogue = () => {
    document
      .getElementById('course-catalogue')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="relative min-h-[calc(100vh-116px)] w-full bg-white">
      {/* 1. Top Sub-Header Strip */}
      <div className="w-full border-b border-gray-100 bg-white px-6 py-2.5 sm:px-8 lg:px-16">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2 text-xs text-gray-500">
          <div className="flex items-center gap-2">
            <Award className="h-3.5 w-3.5 text-gray-400" />
            <span>Learn new skills. Build your future.</span>
          </div>

          <Link
            to="/teach"
            className="inline-flex items-center gap-1.5 font-medium text-gray-700 transition-colors hover:text-[#A80D0D]"
          >
            <MonitorPlay className="h-3.5 w-3.5 text-gray-500" />
            <span>Become an Instructor</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* 2. Courses Hero Section */}
      <section className="w-full bg-gradient-to-br from-[#FDF8F8] via-[#FAF7FA] to-[#F3F6FC] px-6 py-12 sm:px-8 lg:px-16 lg:py-16">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-red-100 bg-white px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#A80D0D] shadow-xs">
              <Sparkles className="h-3.5 w-3.5" />
              <span>EXPLORE. LEARN. GROW.</span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl lg:text-[46px] lg:leading-[1.14]">
              Discover courses that help you{' '}
              <span className="text-[#A80D0D]">move forward.</span>
            </h1>

            <p className="mt-4 max-w-lg text-sm leading-relaxed text-gray-600 sm:text-base">
              Explore practical courses designed to help you develop valuable
              knowledge, strengthen your skills, and achieve your learning goals.
            </p>

            <form
              onSubmit={handleSearch}
              className="mt-7 flex max-w-lg items-center rounded-2xl border border-gray-200 bg-white p-1.5 shadow-sm focus-within:border-[#A80D0D] focus-within:ring-2 focus-within:ring-red-100"
            >
              <Search className="ml-3 h-4 w-4 shrink-0 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="What do you want to learn?"
                className="w-full bg-transparent px-3 py-2 text-sm text-gray-800 placeholder-gray-400 outline-none"
              />
              <button
                type="submit"
                className="shrink-0 rounded-xl bg-[#A80D0D] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#8A0A0A] sm:text-sm"
              >
                Search
              </button>
            </form>

            <div className="mt-5 flex flex-wrap items-center gap-5 text-xs font-medium text-gray-500">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-gray-400" />
                <span>Practical learning</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-gray-400" />
                <span>Flexible learning</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-gray-400" />
                <span>Certificates</span>
              </div>
            </div>
          </div>

          {/* Right Column: Learning Image */}
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-lg">
              <div className="relative h-[300px] overflow-hidden rounded-3xl bg-slate-900 shadow-xl sm:h-[330px]">
                <img
                  src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80"
                  alt="A workspace for learning and development"
                  className="h-full w-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <div className="mb-2.5 flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-white/15 px-2.5 py-1 text-[11px] font-semibold backdrop-blur-sm">
                      Your learning journey
                    </span>
                  </div>
                  <h2 className="text-xl font-extrabold tracking-tight sm:text-2xl">
                    Discover something new.
                  </h2>
                  <p className="mt-1 text-xs text-gray-300">
                    Find a course that moves you forward.
                  </p>
                </div>
              </div>

              <div className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-2xl border border-gray-100 bg-white px-4 py-3 shadow-lg sm:-left-6">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-red-50 text-[#A80D0D]">
                  <PlayCircle className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[11px] text-gray-500">Start learning</p>
                  <p className="text-xs font-extrabold text-gray-900 sm:text-sm">
                    At your own pace
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Courses Metrics Strip */}
      <section className="w-full border-y border-gray-100 bg-white">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 divide-y divide-gray-100 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          <div className="flex items-center gap-3.5 px-6 py-6 lg:px-10">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-[#A80D0D]">
              <BookOpen className="h-4 w-4" />
            </div>
            <div>
              <p className="text-base font-extrabold text-gray-900">
                {isLoading ? '—' : totalCourses}
              </p>
              <p className="text-xs text-gray-500">Published courses</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 px-6 py-6 lg:px-10">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700">
              <GraduationCap className="h-4 w-4" />
            </div>
            <div>
              <p className="text-base font-extrabold text-gray-900">
                {isLoading ? '—' : courseCategories.length}
              </p>
              <p className="text-xs text-gray-500">Course categories</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 px-6 py-6 lg:px-10">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
              <Tag className="h-4 w-4" />
            </div>
            <div>
              <p className="text-base font-extrabold text-gray-900">
                {isLoading ? '—' : filteredCourses.length}
              </p>
              <p className="text-xs text-gray-500">Matching courses</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 px-6 py-6 lg:px-10">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
              <Award className="h-4 w-4" />
            </div>
            <div>
              <p className="text-base font-extrabold text-gray-900">Learning</p>
              <p className="text-xs text-gray-500">Earn as you learn</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Explore by Category Section */}
      <section className="w-full bg-white px-6 py-14 sm:px-8 lg:px-16 lg:py-16">
        <div className="mx-auto max-w-[1440px]">
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#A80D0D]">
            EXPLORE BY CATEGORY
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
            Find a subject that fits your goals
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            Choose a category to explore published courses in that subject.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className={`flex flex-col items-start rounded-2xl border p-5 text-left transition-all ${
                selectedCategory === 'All'
                  ? 'border-[#A80D0D] bg-red-50/40 shadow-sm'
                  : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-xs'
              }`}
            >
              <BookOpen className="h-5 w-5 text-[#A80D0D]" />
              <p className="mt-4 text-sm font-bold text-gray-900">All courses</p>
              <span className="mt-1 text-xs text-gray-500">
                Explore everything
              </span>
            </button>

            {courseCategories.map((category) => {
              const isSelected = selectedCategory === category.slug;

              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() =>
                    setSelectedCategory(isSelected ? 'All' : category.slug)
                  }
                  className={`flex flex-col items-start rounded-2xl border p-5 text-left transition-all ${
                    isSelected
                      ? 'border-[#A80D0D] bg-red-50/40 shadow-sm'
                      : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-xs'
                  }`}
                >
                  <BookOpen className="h-5 w-5 text-[#A80D0D]" />

                  <p className="mt-4 text-sm font-bold leading-snug text-gray-900">
                    {category.name}
                  </p>

                  <span className="mt-1 text-xs text-gray-500">
                    {isSelected ? 'Filtered (click to clear)' : 'Explore courses'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Featured Learning Opportunity Banner */}
      <section className="w-full bg-white px-6 pb-14 sm:px-8 lg:px-16 lg:pb-16">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid grid-cols-1 items-center gap-8 rounded-3xl bg-[#1E3A8A] p-7 text-white shadow-xl sm:p-10 lg:grid-cols-12 lg:gap-10 lg:p-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-medium text-blue-100 ring-1 ring-white/15">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Learning opportunities</span>
              </div>

              <h2 className="mt-5 text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-[34px] lg:leading-tight">
                Build knowledge that can make a difference in your career.
              </h2>

              <p className="mt-3.5 max-w-lg text-sm leading-relaxed text-blue-100/90">
                Explore our published courses and find a learning opportunity
                that supports your next step.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={scrollToCatalogue}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#A80D0D] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#8A0A0A] sm:text-sm"
                >
                  <span>Explore courses</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    resetFilters();
                    scrollToCatalogue();
                  }}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white/20 sm:text-sm"
                >
                  <span>Browse all courses</span>
                  <BookOpen className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-xs">
                <div className="overflow-hidden rounded-xl bg-slate-900">
                  <img
                    src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80"
                    alt="Learners developing new skills"
                    className="h-52 w-full object-cover sm:h-56"
                  />
                </div>

                <div className="mt-3.5 px-1">
                  <p className="text-[11px] font-medium text-blue-200">
                    Your next step starts here
                  </p>
                  <h3 className="mt-0.5 text-sm font-bold text-white sm:text-base">
                    Find a course that fits your goals
                  </h3>
                  <p className="mt-1 text-sm text-blue-100">
                    Explore the SAGE course catalogue.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Explore Courses Catalogue Section */}
      <section
        id="course-catalogue"
        className="w-full bg-white px-6 pb-20 pt-2 sm:px-8 lg:px-16 lg:pb-24"
      >
        <div className="mx-auto max-w-[1440px]">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-widest text-[#A80D0D]">
                COURSE CATALOGUE
              </p>
              <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
                Explore Courses
              </h2>
              <p className="mt-1.5 text-sm text-gray-500">
                Choose a course and start your next learning journey.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs font-medium text-gray-500">
                Showing{' '}
                <strong className="font-bold text-gray-800">
                  {filteredCourses.length}
                </strong>{' '}
                of{' '}
                <strong className="font-bold text-gray-800">
                  {courses.length}
                </strong>
              </span>

              <div className="inline-flex items-center rounded-xl border border-gray-200 bg-gray-50 p-1">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  aria-label="Grid view"
                  aria-pressed={viewMode === 'grid'}
                  className={`rounded-lg p-1.5 transition-colors ${
                    viewMode === 'grid'
                      ? 'bg-[#132247] text-white shadow-2xs'
                      : 'text-gray-500 hover:text-gray-800'
                  }`}
                >
                  <LayoutGrid className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  aria-label="List view"
                  aria-pressed={viewMode === 'list'}
                  className={`rounded-lg p-1.5 transition-colors ${
                    viewMode === 'list'
                      ? 'bg-[#132247] text-white shadow-2xs'
                      : 'text-gray-500 hover:text-gray-800'
                  }`}
                >
                  <List className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Loading State */}
          {isLoading && (
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="animate-pulse overflow-hidden rounded-2xl border border-gray-200"
                >
                  <div className="h-44 bg-gray-100" />
                  <div className="space-y-3 p-4">
                    <div className="h-3 w-1/3 rounded bg-gray-100" />
                    <div className="h-5 w-4/5 rounded bg-gray-100" />
                    <div className="h-3 w-1/2 rounded bg-gray-100" />
                    <div className="h-8 rounded bg-gray-100" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* API Error State */}
          {!isLoading && loadError && (
            <div className="mt-10 rounded-2xl border border-red-100 bg-red-50/50 px-6 py-14 text-center">
              <p className="text-base font-bold text-gray-800">
                We couldn't load the courses
              </p>
              <p className="mt-2 text-sm text-gray-600">{loadError}</p>
              <button
                type="button"
                onClick={() => setRetryCount((count) => count + 1)}
                className="mt-5 rounded-lg bg-[#A80D0D] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#8A0A0A]"
              >
                Try again
              </button>
            </div>
          )}

          {/* Empty State */}
          {!isLoading && !loadError && filteredCourses.length === 0 && (
            <div className="mt-10 rounded-2xl border border-dashed border-gray-300 bg-gray-50/60 px-6 py-14 text-center">
              <p className="text-base font-bold text-gray-800">
                {courses.length === 0
                  ? 'No published courses available yet'
                  : 'No matching courses found'}
              </p>
              <p className="mt-1 text-sm text-gray-500">
                {courses.length === 0
                  ? 'Please check back later for new courses.'
                  : 'Try clearing your search term or selecting another category.'}
              </p>

              {courses.length > 0 && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-5 rounded-lg bg-[#A80D0D] px-5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#8A0A0A]"
                >
                  Reset filters
                </button>
              )}
            </div>
          )}

          {/* Course Cards */}
          {!isLoading && !loadError && filteredCourses.length > 0 && (
            <div
              className={
                viewMode === 'grid'
                  ? 'mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4'
                  : 'mt-8 flex flex-col gap-4'
              }
            >
              {filteredCourses.map((course) => {
                const price = Number(course.price || 0);
                const discountPrice =
                  course.discountPrice !== null &&
                  course.discountPrice !== undefined
                    ? Number(course.discountPrice)
                    : null;

                const isFree = price === 0;
                const displayedPrice =
                  discountPrice !== null ? discountPrice : price;

                return (
                  <article
                    key={course.id}
                    className={`overflow-hidden rounded-2xl border border-gray-200 bg-white transition-shadow hover:shadow-md ${
                      viewMode === 'list'
                        ? 'flex flex-col sm:flex-row sm:items-center'
                        : 'flex flex-col'
                    }`}
                  >
                    {/* Thumbnail */}
                    <Link
                      to={`/courses/${course.slug || course.id}`}
                      aria-label={`View ${course.title}`}
                      className={`relative block shrink-0 overflow-hidden bg-gradient-to-br from-[#FDF0F0] to-[#E9EEF9] ${
                        viewMode === 'list'
                          ? 'h-44 w-full sm:h-36 sm:w-60'
                          : 'h-44 w-full'
                      }`}
                    >
                      {course.image ? (
  <img
    src={course.image}
    alt={course.title}
    className="h-full w-full object-cover"
  />
) : (
  <div className="flex h-full w-full items-center justify-center">
    <BookOpen className="h-12 w-12 text-[#A80D0D]/50" />
  </div>
)}

                      <span className="absolute left-3 top-3 rounded-md bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-[#A80D0D]">
                        {isFree ? 'Free course' : 'Paid course'}
                      </span>
                    </Link>

                    {/* Card Body */}
                    <div className="flex flex-1 flex-col justify-between p-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-semibold text-[#A80D0D]">
                            {course.category?.name || 'Uncategorised'}
                          </span>

                          {course.level && (
                            <span className="text-[11px] font-medium text-gray-400">
                              {formatLevel(course.level)}
                            </span>
                          )}
                        </div>

                        <Link
                          to={`/courses/${course.slug || course.id}`}
                          className="mt-2 block text-base font-bold text-gray-900 transition-colors hover:text-[#A80D0D]"
                        >
                          {course.title}
                        </Link>

                        <p className="mt-1.5 text-xs text-gray-500">
                          By {course.instructor?.displayName || 'Instructor'}
                        </p>

                        <div className="mt-2.5 flex flex-wrap items-center gap-3 text-xs text-gray-400">
                          <span>Not rated yet</span>

                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5" />
                            <span>
                              {course.durationLabel || formatDuration(course.durationMinutes)}
                            </span>
                          </span>
                        </div>
                      </div>

                      {/* Price & Course Details CTA */}
                      <div className="mt-5 flex items-center justify-between gap-3 pt-1">
                        <div>
                          {discountPrice !== null && discountPrice < price && (
                            <p className="text-xs text-gray-400 line-through">
                              {formatPrice(price, course.currency)}
                            </p>
                          )}

                          <span
                            className={`text-sm font-extrabold ${
                              isFree ? 'text-emerald-600' : 'text-gray-900'
                            }`}
                          >
                            {isFree
                              ? 'Free'
                              : formatPrice(
                                  displayedPrice,
                                  course.currency
                                )}
                          </span>
                        </div>

                        <Link
                          to={`/courses/${course.slug || course.id}`}
                          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#A80D0D] px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#8A0A0A]"
                        >
                          <span>View course</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 7. Why Learn With SAGE Section */}
      <section className="w-full border-t border-gray-100 bg-white px-6 py-16 sm:px-8 lg:px-16 lg:py-20">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#A80D0D]">
              WHY LEARN WITH SAGE?
            </p>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl lg:leading-[1.15]">
              More than courses.{' '}
              <span className="text-[#A80D0D]">
                A complete learning experience.
              </span>
            </h2>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-gray-500">
              Discover courses, build your knowledge, and work towards your
              learning goals with SAGE.
            </p>

            <Link
              to="/get-started"
              className="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#A80D0D] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#8A0A0A] sm:text-sm"
            >
              <span>Start learning</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            <div className="rounded-2xl border border-gray-200 bg-white p-6">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-50 text-[#A80D0D]">
                <BookOpen className="h-4 w-4" />
              </div>
              <h3 className="mt-4 text-sm font-bold text-gray-900">
                Practical Learning
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-gray-500">
                Learn through structured courses designed around useful
                knowledge and real-world application.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-6">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-50 text-[#A80D0D]">
                <GraduationCap className="h-4 w-4" />
              </div>
              <h3 className="mt-4 text-sm font-bold text-gray-900">
                Expert-Led Courses
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-gray-500">
                Explore courses created by instructors to support your learning
                goals.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-6">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-50 text-[#A80D0D]">
                <Award className="h-4 w-4" />
              </div>
              <h3 className="mt-4 text-sm font-bold text-gray-900">
                Earn Certificates
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-gray-500">
                Complete your learning journey and celebrate your achievements.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-6">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-50 text-[#A80D0D]">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <h3 className="mt-4 text-sm font-bold text-gray-900">
                Learn With Confidence
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-gray-500">
                Follow organized lessons and a clear, learner-focused
                experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Your Learning Journey */}
      <section className="w-full border-t border-gray-100 bg-white px-6 py-16 sm:px-8 lg:px-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] text-center">
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#A80D0D]">
            YOUR LEARNING JOURNEY
          </p>

          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
            Learn at your own pace
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Discover a course, develop your knowledge, and move forward with
            confidence.
          </p>

          <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3">
            <div className="flex flex-col items-center">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-50 text-[#A80D0D]">
                <Search className="h-4 w-4" />
              </div>
              <span className="mt-3 text-[10px] font-bold uppercase tracking-widest text-[#A80D0D]">
                STEP 01
              </span>
              <h3 className="mt-1 text-base font-bold text-gray-900">
                Discover
              </h3>
              <p className="mt-2 max-w-xs text-xs leading-relaxed text-gray-500">
                Explore published courses and find subjects that match your
                goals.
              </p>
            </div>

            <div className="flex flex-col items-center">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-50 text-[#A80D0D]">
                <PlayCircle className="h-4 w-4" />
              </div>
              <span className="mt-3 text-[10px] font-bold uppercase tracking-widest text-[#A80D0D]">
                STEP 02
              </span>
              <h3 className="mt-1 text-base font-bold text-gray-900">Learn</h3>
              <p className="mt-2 max-w-xs text-xs leading-relaxed text-gray-500">
                Work through structured lessons and develop useful knowledge.
              </p>
            </div>

            <div className="flex flex-col items-center">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-50 text-[#A80D0D]">
                <Award className="h-4 w-4" />
              </div>
              <span className="mt-3 text-[10px] font-bold uppercase tracking-widest text-[#A80D0D]">
                STEP 03
              </span>
              <h3 className="mt-1 text-base font-bold text-gray-900">
                Achieve
              </h3>
              <p className="mt-2 max-w-xs text-xs leading-relaxed text-gray-500">
                Complete your course and celebrate your learning achievement.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Bottom CTA & Teach With SAGE Banners */}
      <section className="w-full bg-white px-6 pb-20 pt-2 sm:px-8 lg:px-16 lg:pb-24">
        <div className="mx-auto max-w-[1440px] space-y-6">
          <div className="rounded-3xl bg-[#A80D0D] px-6 py-12 text-center text-white shadow-lg sm:px-10 lg:py-14">
            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-white">
              <GraduationCap className="h-5 w-5" />
            </div>

            <h2 className="mt-4 text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-[34px]">
              Ready to start your next learning journey?
            </h2>

            <p className="mx-auto mt-2.5 max-w-md text-xs leading-relaxed text-red-100 sm:text-sm">
              Explore our published course catalogue and find a learning
              opportunity that fits your goals.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                to="/get-started"
                className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-xs font-bold text-[#A80D0D] transition-colors hover:bg-red-50 sm:text-sm"
              >
                <span>Create your account</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <button
                type="button"
                onClick={() => {
                  resetFilters();
                  scrollToCatalogue();
                }}
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white/20 sm:text-sm"
              >
                <span>Explore courses</span>
                <BookOpen className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6 rounded-3xl bg-[#1E3A8A] px-7 py-9 text-white shadow-lg sm:px-10 lg:flex-row lg:items-center lg:py-11">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-[11px] font-medium text-blue-100 ring-1 ring-white/15">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Teach with SAGE</span>
              </div>

              <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:leading-tight">
                Share your knowledge with the next generation of learners.
              </h2>

              <p className="mt-2.5 text-xs leading-relaxed text-blue-100/90 sm:text-sm">
                If you have professional knowledge or practical experience to
                teach, apply to become a SAGE instructor and build meaningful
                courses.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-5 text-xs text-blue-100/85">
                <span className="inline-flex items-center gap-1.5">
                  <GraduationCap className="h-3.5 w-3.5" />
                  <span>Create courses</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Admin reviewed</span>
                </span>
              </div>
            </div>

            <div className="shrink-0">
              <Link
                to="/teach"
                className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-xs font-bold text-[#1E3A8A] transition-colors hover:bg-blue-50 sm:text-sm"
              >
                <span>Sign in to apply</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Floating Ask SAGE Chat Button */}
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
