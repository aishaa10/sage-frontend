//import React from 'react';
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
} from 'lucide-react';
import Button from '../components/common/button';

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

export default function Home() {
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
              <Button variant="primary" icon={ArrowRight} className="px-6 py-3">
                Get Started
              </Button>
              <Button
                variant="outline"
                icon={PlayCircle}
                iconPosition="left"
                className="px-6 py-3"
              >
                Explore Courses
              </Button>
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

          {/* 3-Column Feature Grid */}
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