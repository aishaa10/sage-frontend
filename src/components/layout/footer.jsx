import { useState } from 'react';
import { Link } from 'react-router-dom';

const certifiedCourses = [
  {
    label: 'Financial Analyst Course 2026',
    to: '/courses/financial-analyst-course-2026',
  },
  {
    label: 'Business Analysis',
    to: '/courses/business-analysis',
  },
  {
    label: 'Cloud Engineering',
    to: '/courses/cloud-engineering',
  },
  {
    label: 'Fullstack Development',
    to: '/courses/fullstack-development',
  },
];

const aboutSage = [
  { label: 'About the Platform', to: '/about' },
  { label: 'Our Instructors', to: '/instructors' },
  { label: 'Careers', to: '/careers' },
  { label: 'Contact Us', to: '/contact' },
];

const discoverMore = [
  { label: 'Browse Courses', to: '/courses' },
  { label: 'Become an Instructor', to: '/teach' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'FAQs', to: '/faqs' },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="w-full bg-[#1E3A8A] text-white">
      <div className="mx-auto max-w-[1440px] px-6 py-14 sm:px-8 lg:px-16 lg:py-16">
        {/* Top 5-Column Grid */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1: Brand Info & Social Icons (Takes 4 of 12 columns on desktop) */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3">
              {/* Crimson Crest Logo Box */}
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#A80D0D] text-xs font-extrabold tracking-tighter text-white shadow-sm">
                SAGE
              </div>
              <div className="leading-tight">
                <span className="block text-sm font-extrabold tracking-wide text-white">
                  SAGE
                </span>
                <span className="block text-[11px] text-blue-200">
                  School Of Business & <br />
                  Management
                </span>
              </div>
            </Link>

            <p className="mt-5 max-w-xs text-xs leading-relaxed text-blue-100/90 sm:text-sm">
              SAGE School of Business & Management helps working professionals
              build real-world business skills through practical, expert-led
              courses.
            </p>

            {/* Social Media Circle Icons */}
            <div className="mt-6 flex items-center gap-3">
              {[
                { name: 'Facebook', label: 'f' },
                { name: 'Twitter', label: '𝕏' },
                { name: 'Instagram', label: '◎' },
                { name: 'LinkedIn', label: 'in' },
              ].map((social) => (
                <a
                  key={social.name}
                  href={`#${social.name.toLowerCase()}`}
                  aria-label={social.name}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-xs font-semibold text-white transition-colors hover:bg-white/20"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Certified Courses */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              CERTIFIED COURSES
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-blue-100/85">
  {certifiedCourses.map((course) => (
    <li key={course.label}>
      <Link
        to={course.to}
        className="transition-colors hover:text-white"
      >
        {course.label}
      </Link>
    </li>
  ))}
</ul>
          </div>

          {/* Column 3: About SAGE */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              ABOUT SAGE
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-blue-100/85">
              {aboutSage.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Discover More */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              DISCOVER MORE
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-blue-100/85">
              {discoverMore.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Stay Updated Newsletter */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              STAY UPDATED
            </h3>
            <p className="mt-4 text-xs leading-relaxed text-blue-100/85">
              Get new course drops and career tips straight to your inbox.
            </p>

            <form onSubmit={handleSubscribe} className="mt-4 space-y-2.5">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="w-full rounded-lg border border-white/15 bg-white/10 px-3.5 py-2.5 text-xs text-white placeholder-blue-200/70 outline-none transition-colors focus:border-white/40 focus:bg-white/15"
              />
              <button
                type="submit"
                className="w-full rounded-lg bg-[#A80D0D] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#8A0A0A]"
              >
                {subscribed ? 'Subscribed!' : 'Subscribe'}
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Copyright & Legal Bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-6 text-[11px] text-blue-200/80 sm:flex-row">
          <p>© 2026 SAGE School Of Business & Management. All rights reserved.</p>

          <div className="flex items-center gap-6">
            <Link to="/privacy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-white">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}