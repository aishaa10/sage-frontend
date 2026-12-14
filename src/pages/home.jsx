import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  PlayCircle,
  CheckCircle2,
  Star,
  GraduationCap,
  Users,
  MessageSquare,
  BookOpen,
  BadgeCheck,
  Award,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import Button from '../components/common/button';
import CourseCard from '../components/common/coursecard';

const stats = [
  { value: '1K+', label: 'Learners' },
  { value: '100+', label: 'Courses' },
  { value: '20+', label: 'Expert Instructors' },
  { value: '95%', label: 'Learner Satisfaction' },
];

const features = [
  {
    title: 'Quality Courses',
    description:
      'Well-structured courses designed by experienced professionals.',
    icon: BookOpen,
    iconBg: 'bg-red-50',
    iconColor: 'text-[#A80D0D]',
  },
  {
    title: 'Expert Instructors',
    description:
      'Learn from professionals with practical real-world experience.',
    icon: Users,
    iconBg: 'bg-indigo-50',
    iconColor: 'text-indigo-700',
  },
  {
    title: 'Recognized Certificates',
    description:
      'Earn certificates that help validate your knowledge and skills.',
    icon: BadgeCheck,
    iconBg: 'bg-emerald-50',
    iconColor: 'text-emerald-600',
  },
];

const experienceChecklist = [
  'Learn at your own pace',
  'Practical and career-focused content',
  'Expert-led learning experiences',
  'Track your progress from your dashboard',
  'Earn certificates after completing courses',
  'Access your learning from any device',
];

const previewHighlights = [
  {
    text: 'Practical, career-focused learning',
    icon: CheckCircle2,
    color: 'text-emerald-600',
  },
  {
    text: 'Learn at your own pace',
    icon: BookOpen,
    color: 'text-blue-600',
  },
  {
    text: 'Earn certificates as you progress',
    icon: Award,
    color: 'text-amber-600',
  },
];

const popularCourses = [
  {
    id: 1,
    title: 'Financial Analyst Course 2026',
    instructor: 'Chimezie',
    category: 'Business',
    price: 'Free',
    numericPrice: 0,
    isFree: true,
    duration: '12 Weeks',
    image:
      'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 2,
    title: 'Business Analysis',
    instructor: 'Pyabia',
    category: 'Business',
    price: '₦85,000',
    numericPrice: 85000,
    isFree: false,
    duration: '12 Weeks',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 3,
    title: 'Cloud Engineering',
    instructor: 'Pyabia',
    category: 'Cloud Computing',
    price: '₦85,000',
    numericPrice: 85000,
    isFree: false,
    duration: '12 Weeks',
    image:
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 4,
    title: 'Fullstack Development',
    instructor: 'Chimezie',
    category: 'Fullstack Development',
    price: '₦75,000',
    numericPrice: 75000,
    isFree: false,
    duration: '12 Weeks',
    image:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 5,
    title: 'Product Design Fundamentals',
    instructor: 'Pyabia',
    category: 'UI/UX Design',
    rating: '2.0',
    reviews: '1 rating',
    price: '₦75,000',
    numericPrice: 75000,
    isFree: false,
    duration: '10 Weeks',
    image:
      'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 6,
    title: 'Cybersecurity Fundamentals',
    instructor: 'Bright',
    category: 'Cybersecurity',
    rating: '5.0',
    reviews: '1 rating',
    price: '₦80,000',
    numericPrice: 80000,
    isFree: false,
    duration: '12 Weeks',
    image:
      'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 7,
    title: 'Frontend Web Development',
    instructor: 'Bright',
    category: 'Frontend Development',
    price: '₦75,000',
    numericPrice: 75000,
    isFree: false,
    duration: '10 Weeks',
    image:
      'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 8,
    title: 'Data Analysis with Python',
    instructor: 'Bright',
    category: 'Data Analysis & Analytics',
    price: '₦150,000',
    numericPrice: 150000,
    isFree: false,
    duration: '12 Weeks',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
  },
];

export default function Home() {
  const [coursePage, setCoursePage] = useState(0);
  const coursesPerPage = 4;
  const totalPages = Math.ceil(popularCourses.length / coursesPerPage);

  const visibleCourses = popularCourses.slice(
    coursePage * coursesPerPage,
    coursePage * coursesPerPage + coursesPerPage
  );

  return (
    <main className="relative min-h-[calc(100vh-116px)] w-full bg-white">
      {/* 1. Hero Section */}
      <section className="w-full px-6 py-12 sm:px-8 lg:px-16 lg:py-20">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Copy & CTAs */}
          <div className="lg:col-span-6">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-red-100 bg-[#FDF2F2] px-3.5 py-1.5 text-xs font-medium text-[#A80D0D]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Learn. Grow. Lead.</span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl lg:text-[54px] lg:leading-[1.12]">
              Build Skills That <br />
              <span className="text-[#A80D0D]">Move Your Career</span> <br />
              Forward.
            </h1>

            <div className="my-6 h-1 w-12 rounded-full bg-[#132247]" />

            <p className="max-w-lg text-base leading-relaxed text-gray-600">
              Learn practical, career-focused skills from experienced
              professionals. Build your knowledge, advance your career, and
              learn at your own pace with SAGE.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link to="/get-started">
                <Button
                  variant="primary"
                  icon={ArrowRight}
                  className="px-6 py-3"
                >
                  Get Started
                </Button>
              </Link>
              <Link to="/courses">
                <Button
                  variant="outline"
                  icon={PlayCircle}
                  iconPosition="left"
                  className="px-6 py-3"
                >
                  Explore Courses
                </Button>
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6 text-xs font-medium text-gray-500">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-gray-400" />
                <span>Expert-led learning</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-gray-400" />
                <span>Flexible learning</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-gray-400" />
                <span>Career-focused</span>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Image + Floating Cards */}
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-lg">
              <div className="overflow-hidden rounded-3xl bg-gray-100 shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=80"
                  alt="Student learning on laptop"
                  className="h-[420px] w-full object-cover"
                />
              </div>

              <div className="absolute -left-4 top-10 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-lg ring-1 ring-black/5 sm:-left-8">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-50 text-amber-500">
                  <Star className="h-5 w-5 fill-amber-400" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">4.8/5</p>
                  <p className="text-[11px] text-gray-500">Learner rating</p>
                </div>
              </div>

              <div className="absolute bottom-6 left-4 right-12 flex items-center gap-3.5 rounded-2xl bg-white/95 px-5 py-3.5 shadow-lg backdrop-blur-sm ring-1 ring-black/5 sm:right-24">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-[#A80D0D]">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">
                    Learn from anywhere
                  </p>
                  <p className="text-xs text-gray-500">
                    Flexible learning designed around you
                  </p>
                </div>
              </div>

              <div className="absolute -bottom-5 right-0 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-lg ring-1 ring-black/5 sm:-right-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                  <Users className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">100+</p>
                  <p className="text-[11px] text-gray-500">
                    Learning community
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Stats Strip Section */}
      <section className="w-full border-y border-gray-100 bg-white">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 divide-y divide-gray-100 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center justify-center px-6 py-10 text-center"
            >
              <span className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                {stat.value}
              </span>
              <span className="mt-1.5 text-sm font-medium text-gray-500">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Why Choose SAGE Section */}
      <section className="w-full px-6 py-16 sm:px-8 lg:px-16 lg:py-24">
        <div className="mx-auto max-w-[1440px]">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#A80D0D]">
              WHY CHOOSE SAGE
            </p>
            <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-gray-950 sm:text-3xl lg:whitespace-nowrap">
              Learning designed to help you move forward
            </h2>
            <p className="mt-3 text-base leading-relaxed text-gray-500">
              Everything you need to build relevant skills, stay motivated, and
              make meaningful progress.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3 lg:gap-12">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="flex items-start gap-4">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${feature.iconBg} ${feature.iconColor}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-gray-900">
                      {feature.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-gray-500">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. The SAGE Experience Section */}
      <section className="w-full bg-[#070B14] px-6 py-16 text-white sm:px-8 lg:px-16 lg:py-24">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Copy, Compact 2-Col Checklist & CTA */}
          <div className="lg:col-span-6">
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#E11D48]">
              THE SAGE EXPERIENCE
            </p>
            <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Learn skills that make a difference.
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-slate-300">
              SAGE brings structured learning, practical knowledge, and expert
              guidance together in one place — helping you take control of your
              professional development.
            </p>

            {/* Compact 2-Column Checklist */}
            <ul className="mt-5 grid grid-cols-1 gap-x-4 gap-y-2 sm:grid-cols-2">
              {experienceChecklist.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs leading-snug text-slate-200 sm:text-sm"
                >
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6">
              <Link to="/get-started">
                <Button
                  variant="primary"
                  icon={ArrowRight}
                  className="px-5 py-2.5 text-sm"
                >
                  Start Learning
                </Button>
              </Link>
            </div>
          </div>

          {/* Right Column: Solid White Preview Card */}
          <div className="lg:col-span-6">
            <div className="mx-auto max-w-xl rounded-[32px] border-[18px] border-[#070B14] bg-white p-7 text-gray-900 shadow-2xl ring-1 ring-slate-800/80 sm:border-[22px] sm:p-10">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-[#A80D0D]">
                <BookOpen className="h-5 w-5" />
              </div>

              <p className="mt-6 text-[11px] font-bold uppercase tracking-widest text-[#A80D0D]">
                SAGE LEARNING
              </p>
              <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl sm:leading-snug">
                Build skills that move your career forward.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">
                Explore practical courses designed to help you learn valuable
                skills, strengthen your expertise and achieve your professional
                goals.
              </p>

              <div className="mt-6 space-y-3">
                {previewHighlights.map((highlight) => {
                  const Icon = highlight.icon;
                  return (
                    <div
                      key={highlight.text}
                      className="flex items-center gap-3 text-sm font-medium text-gray-700"
                    >
                      <Icon className={`h-4 w-4 shrink-0 ${highlight.color}`} />
                      <span>{highlight.text}</span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8">
                <Link to="/courses">
                  <Button
                    variant="primary"
                    icon={ArrowRight}
                    className="px-5 py-2.5 text-sm"
                  >
                    Explore Courses
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Popular Courses Section */}
      <section className="w-full bg-white px-6 py-16 sm:px-8 lg:px-16 lg:py-20">
        <div className="mx-auto max-w-[1440px]">
          {/* Section Header + Pagination Arrows */}
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-extrabold tracking-tight text-gray-900 sm:text-2xl">
              Popular Courses
            </h2>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setCoursePage((prev) => Math.max(prev - 1, 0))}
                disabled={coursePage === 0}
                aria-label="Previous courses"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 text-gray-600 transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setCoursePage((prev) => Math.min(prev + 1, totalPages - 1))
                }
                disabled={coursePage === totalPages - 1}
                aria-label="Next courses"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 text-gray-600 transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* 4-Column Responsive Course Grid */}
          <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {visibleCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. CTA Banner Section */}
      <section className="w-full bg-white px-6 pb-16 pt-4 sm:px-8 lg:px-16 lg:pb-24">
        <div className="mx-auto max-w-[1440px]">
          <div className="flex flex-col items-center rounded-3xl bg-gradient-to-br from-[#B91C1C] via-[#991B1B] to-[#7F1D1D] px-6 py-14 text-center text-white shadow-xl sm:px-12 sm:py-16">
            {/* Top Graduation Cap Icon Box */}
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-white ring-1 ring-white/20">
              <GraduationCap className="h-5 w-5" />
            </div>

            <h2 className="mt-5 max-w-xl text-2xl font-extrabold tracking-tight text-white sm:text-4xl sm:leading-tight">
              Ready to start your next learning journey?
            </h2>

            <p className="mt-3.5 max-w-lg text-sm leading-relaxed text-red-100 sm:text-base">
              Create your free account, explore our courses, and start building
              skills that can take your career further.
            </p>

            {/* CTA Buttons */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                to="/get-started"
                className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-bold text-[#991B1B] shadow-sm transition-colors hover:bg-red-50"
              >
                <span>Create Free Account</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                to="/courses"
                className="inline-flex items-center justify-center rounded-lg border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
              >
                Browse Courses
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