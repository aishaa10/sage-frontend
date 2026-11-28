import { useState } from 'react';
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
  Star,
  Clock,
  ShieldCheck,
} from 'lucide-react';

const courseCategories = [
  'Business',
  'Cloud Computing',
  'Cybersecurity',
  'Data Analysis & Analytics',
  'Frontend Development',
  'Fullstack Development',
  'UI/UX Design',
];

const allCourses = [
  {
    id: 1,
    title: 'Fullstack Development',
    instructor: 'Chimezie',
    category: 'Fullstack Development',
    level: 'Advanced',
    rating: null,
    reviewCount: 0,
    duration: '12 Weeks',
    price: '₦75,000',
    isFree: false,
    image:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 2,
    title: 'Financial Analyst Course 2026',
    instructor: 'Chimezie',
    category: 'Business',
    level: 'Beginner',
    rating: null,
    reviewCount: 0,
    duration: '12 Weeks',
    price: 'Free',
    isFree: true,
    image:
      'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 3,
    title: 'Business Analysis',
    instructor: 'Pyabia',
    category: 'Business',
    level: 'Beginner',
    rating: null,
    reviewCount: 0,
    duration: '12 Weeks',
    price: '₦85,000',
    isFree: false,
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 4,
    title: 'Cloud Engineering',
    instructor: 'Pyabia',
    category: 'Cloud Computing',
    level: 'All Levels',
    rating: null,
    reviewCount: 0,
    duration: '12 Weeks',
    price: '₦85,000',
    isFree: false,
    image:
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 5,
    title: 'Product Design Fundamentals',
    instructor: 'Pyabia',
    category: 'UI/UX Design',
    level: 'Intermediate',
    rating: '2.0',
    reviewCount: 1,
    duration: '12 Weeks',
    price: '₦75,000',
    isFree: false,
    image:
      'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 6,
    title: 'Cybersecurity Fundamentals',
    instructor: 'Bright',
    category: 'Cybersecurity',
    level: 'Intermediate',
    rating: '5.0',
    reviewCount: 1,
    duration: '12 Weeks',
    price: '₦80,000',
    isFree: false,
    image:
      'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 7,
    title: 'Frontend Web Development',
    instructor: 'Bright',
    category: 'Frontend Development',
    level: 'All Levels',
    rating: null,
    reviewCount: 0,
    duration: '12 Weeks',
    price: '₦75,000',
    isFree: false,
    image:
      'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 8,
    title: 'Data Analysis with Python',
    instructor: 'Bright',
    category: 'Data Analysis & Analytics',
    level: 'Intermediate',
    rating: null,
    reviewCount: 0,
    duration: '12 Weeks',
    price: '₦150,000',
    isFree: false,
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
  },
];

export default function Courses() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [viewMode, setViewMode] = useState('grid');

  const filteredCourses = allCourses.filter((course) => {
    const matchesCategory =
      selectedCategory === 'All' || course.category === selectedCategory;

    const query = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !query ||
      course.title.toLowerCase().includes(query) ||
      course.instructor.toLowerCase().includes(query) ||
      course.category.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  const handleSearch = (e) => {
    e.preventDefault();
    const catalogueEl = document.getElementById('course-catalogue');
    if (catalogueEl) {
      catalogueEl.scrollIntoView({ behavior: 'smooth' });
    }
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
          {/* Left Column */}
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

            {/* Search Input Box */}
            <form
              onSubmit={handleSearch}
              className="mt-7 flex max-w-lg items-center rounded-2xl border border-gray-200 bg-white p-1.5 shadow-sm focus-within:border-[#A80D0D] focus-within:ring-2 focus-within:ring-red-100"
            >
              <Search className="ml-3 h-4 w-4 shrink-0 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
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

            {/* Mini Checkmarks */}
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

          {/* Right Column: Featured Course Card */}
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-lg">
              <div className="relative h-[300px] overflow-hidden rounded-3xl bg-slate-900 shadow-xl sm:h-[330px]">
                <img
                  src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80"
                  alt="Fullstack Development"
                  className="h-full w-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <div className="mb-2.5 flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-white/15 px-2.5 py-1 text-[11px] font-semibold backdrop-blur-sm">
                      Featured course
                    </span>
                    <span className="rounded-md bg-white/15 px-2.5 py-1 text-[11px] text-gray-200 backdrop-blur-sm">
                      Not rated yet
                    </span>
                  </div>
                  <h2 className="text-xl font-extrabold tracking-tight sm:text-2xl">
                    Fullstack Development
                  </h2>
                  <p className="mt-1 text-xs text-gray-300">Chimezie</p>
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
                {allCourses.length}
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
                {courseCategories.length}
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
                {filteredCourses.length}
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
            {courseCategories.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() =>
                    setSelectedCategory(isSelected ? 'All' : category)
                  }
                  className={`flex flex-col items-start rounded-2xl border p-5 text-left transition-all ${
                    isSelected
                      ? 'border-[#A80D0D] bg-red-50/40 shadow-sm'
                      : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-xs'
                  }`}
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-50 text-[#A80D0D]">
                    <BookOpen className="h-4 w-4" />
                  </div>
                  <p className="mt-4 text-sm font-bold leading-snug text-gray-900">
                    {category}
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
                <span>Featured learning opportunity</span>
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
                  onClick={() => {
                    setSelectedCategory('Fullstack Development');
                    const el = document.getElementById('course-catalogue');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#A80D0D] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#8A0A0A] sm:text-sm"
                >
                  <span>View featured course</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('All');
                    setSearchQuery('');
                    const el = document.getElementById('course-catalogue');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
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
                    alt="Fullstack Development"
                    className="h-52 w-full object-cover sm:h-56"
                  />
                </div>

                <div className="mt-3.5 px-1">
                  <p className="text-[11px] font-medium text-blue-200">
                    Fullstack Development
                  </p>
                  <h3 className="mt-0.5 text-sm font-bold text-white sm:text-base">
                    Fullstack Development
                  </h3>
                  <p className="mt-1 text-sm font-extrabold text-white">
                    ₦75,000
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
          {/* Section Heading + Count & View Mode Toggle */}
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
                  {allCourses.length}
                </strong>
              </span>

              <div className="inline-flex items-center rounded-xl border border-gray-200 bg-gray-50 p-1">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  aria-label="Grid view"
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

          {/* Empty State if No Courses Match Filter/Search */}
          {filteredCourses.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-dashed border-gray-300 bg-gray-50/60 px-6 py-14 text-center">
              <p className="text-base font-bold text-gray-800">
                No matching courses found
              </p>
              <p className="mt-1 text-sm text-gray-500">
                Try clearing your search term or selecting another category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="mt-5 rounded-lg bg-[#A80D0D] px-5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#8A0A0A]"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div
              className={
                viewMode === 'grid'
                  ? 'mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4'
                  : 'mt-8 flex flex-col gap-4'
              }
            >
              {filteredCourses.map((course) => (
                <article
                  key={course.id}
                  className={`overflow-hidden rounded-2xl border border-gray-200 bg-white transition-shadow hover:shadow-md ${
                    viewMode === 'list'
                      ? 'flex flex-col sm:flex-row sm:items-center'
                      : 'flex flex-col'
                  }`}
                >
                  {/* Thumbnail */}
                  <div
                    className={`relative shrink-0 overflow-hidden bg-slate-900 ${
                      viewMode === 'list'
                        ? 'h-44 w-full sm:h-36 sm:w-60'
                        : 'h-44 w-full'
                    }`}
                  >
                    <img
                      src={course.image}
                      alt={course.title}
                      className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                    />
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      {/* Category & Difficulty Level */}
                      <div className="flex items-center gap-2 text-xs">
                        <span className="font-semibold text-[#A80D0D]">
                          {course.category}
                        </span>
                        <span className="text-[11px] font-medium text-gray-400">
                          {course.level}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="mt-2 line-clamp-1 text-base font-bold text-gray-900">
                        {course.title}
                      </h3>

                      {/* Instructor */}
                      <p className="mt-1.5 text-xs text-gray-500">
                        By {course.instructor}
                      </p>

                      {/* Rating + Duration */}
                      <div className="mt-2.5 flex items-center gap-3 text-xs text-gray-400">
                        {course.rating ? (
                          <span className="inline-flex items-center gap-1 font-medium text-amber-500">
                            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                            <span>
                              {course.rating} ({course.reviewCount})
                            </span>
                          </span>
                        ) : (
                          <span>Not rated yet</span>
                        )}

                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" />
                          <span>{course.duration}</span>
                        </span>
                      </div>
                    </div>

                    {/* Price & View Course CTA */}
                    <div className="mt-5 flex items-center justify-between pt-1">
                      <span
                        className={`text-sm font-extrabold ${
                          course.isFree ? 'text-emerald-600' : 'text-gray-900'
                        }`}
                      >
                        {course.price}
                      </span>

                      <Link
                        to={`/courses/${course.id}`}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#A80D0D] px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#8A0A0A]"
                      >
                        <span>View course</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 7. Why Learn With SAGE Section */}
      <section className="w-full border-t border-gray-100 bg-white px-6 py-16 sm:px-8 lg:px-16 lg:py-20">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left Column */}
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

          {/* Right Column: 2x2 Feature Cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            <div className="rounded-2xl border border-gray-200 bg-white p-6">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-50 text-[#A80D0D]">
                <BookOpen className="h-4 w-4" />
              </div>
              <h3 className="mt-4 text-sm font-bold text-gray-900">
                Practical Learning
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-gray-500">
                Learn through structured courses designed around useful knowledge
                and real-world application.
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

      {/* 8. Your Learning Journey (3 Steps) */}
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
            {/* Step 01 */}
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

            {/* Step 02 */}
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

            {/* Step 03 */}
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
          {/* Crimson CTA Banner */}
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
                  setSelectedCategory('All');
                  setSearchQuery('');
                  const el = document.getElementById('course-catalogue');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white/20 sm:text-sm"
              >
                <span>Explore courses</span>
                <BookOpen className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Royal Blue Instructor Banner */}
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

      {/* Floating "Ask SAGE" Chat Button */}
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