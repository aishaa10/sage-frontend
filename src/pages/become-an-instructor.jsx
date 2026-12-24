import { useState } from "react";
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Shield,
  Sparkles,
  Users,
} from "lucide-react";

const benefits = [
  {
    icon: Users,
    title: "Reach learners",
    description: "Build a learning community",
  },
  {
    icon: BookOpen,
    title: "Create courses",
    description: "Teach what you know",
  },
  {
    icon: Award,
    title: "Build credibility",
    description: "Grow your professional profile",
  },
  {
    icon: Briefcase,
    title: "Teach professionally",
    description: "Manage your own classes",
  },
];

const steps = [
  {
    number: "01",
    title: "Submit your application",
    description: "Tell us about your experience and what you want to teach.",
  },
  {
    number: "02",
    title: "SAGE reviews it",
    description:
      "An admin checks your application and professional background.",
  },
  {
    number: "03",
    title: "Get approved",
    description: "Approved applicants receive instructor access.",
  },
  {
    number: "04",
    title: "Start teaching",
    description:
      "Build courses, manage learners and teach from your dashboard.",
  },
];

const categories = [
  "Finance & Accounting",
  "Business Analysis",
  "Cloud Engineering",
  "Software Development",
  "Product Design",
  "Project Management",
  "Leadership & Strategy",
];

export default function BecomeAnInstructorPage() {
  const [form, setForm] = useState({
    professionalTitle: "",
    areaOfExpertise: "",
    yearsOfExperience: "",
    currentOrganization: "",
    preferredCategory: "",
    teachingExperience: "",
    motivation: "",
    linkedinUrl: "",
    portfolioUrl: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="bg-[#f8fafc] text-slate-900">
      {/* Dark Blue Hero */}
      <section className="bg-[#1E3A8A] text-white">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:py-20">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-blue-100">
            <Sparkles className="h-3.5 w-3.5" />
            Teach with SAGE
          </span>

          <h1 className="mt-5 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">
            Share what you know. Help others grow.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-blue-100/90 sm:text-base">
            Become a SAGE instructor and turn your professional knowledge,
            practical experience and teaching skills into learning experiences
            for motivated students.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-xl border border-white/15 bg-white/10 p-5"
              >
                <Icon className="h-5 w-5 text-blue-100" />
                <h2 className="mt-3 text-sm font-bold text-white">{title}</h2>
                <p className="mt-1 text-xs text-blue-100/80">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="mx-auto max-w-6xl px-6 py-12 sm:px-8 lg:py-16">
        <div className="grid items-start gap-8 lg:grid-cols-12">
          {/* Left Form Card */}
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-8"
          >
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#A80D0D]">
              Instructor Application
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
              Tell us about your expertise
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Provide enough information for the SAGE team to understand your
              professional background and what you would like to teach.
            </p>

            {/* Professional Information */}
            <div className="mt-8 border-t border-slate-100 pt-6">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                Professional Information
              </h3>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Professional title <span className="text-[#A80D0D]">*</span>
                  </label>
                  <input
                    type="text"
                    name="professionalTitle"
                    required
                    value={form.professionalTitle}
                    onChange={handleChange}
                    placeholder="e.g. Senior Software Engineer"
                    className="mt-1.5 w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#1E3A8A]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Area of expertise <span className="text-[#A80D0D]">*</span>
                  </label>
                  <input
                    type="text"
                    name="areaOfExpertise"
                    required
                    value={form.areaOfExpertise}
                    onChange={handleChange}
                    placeholder="e.g. Full-Stack Development"
                    className="mt-1.5 w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#1E3A8A]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Years of experience{" "}
                    <span className="text-[#A80D0D]">*</span>
                  </label>
                  <input
                    type="number"
                    min="0"
                    name="yearsOfExperience"
                    required
                    value={form.yearsOfExperience}
                    onChange={handleChange}
                    placeholder="e.g. 5"
                    className="mt-1.5 w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#1E3A8A]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Current organization
                  </label>
                  <input
                    type="text"
                    name="currentOrganization"
                    value={form.currentOrganization}
                    onChange={handleChange}
                    placeholder="Company / organization"
                    className="mt-1.5 w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#1E3A8A]"
                  />
                </div>
              </div>
            </div>

            {/* Teaching Information */}
            <div className="mt-8 border-t border-slate-100 pt-6">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                Teaching Information
              </h3>

              <div className="mt-5 space-y-5">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Preferred course category{" "}
                    <span className="text-[#A80D0D]">*</span>
                  </label>
                  <select
                    name="preferredCategory"
                    required
                    value={form.preferredCategory}
                    onChange={handleChange}
                    className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#1E3A8A]"
                  >
                    <option value="">Select a category</option>
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Teaching / training experience{" "}
                    <span className="text-[#A80D0D]">*</span>
                  </label>
                  <textarea
                    name="teachingExperience"
                    rows={4}
                    required
                    value={form.teachingExperience}
                    onChange={handleChange}
                    placeholder="Tell us about your previous teaching, mentoring, coaching or training experience."
                    className="mt-1.5 w-full resize-y rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#1E3A8A]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Why do you want to become an instructor?{" "}
                    <span className="text-[#A80D0D]">*</span>
                  </label>
                  <textarea
                    name="motivation"
                    rows={4}
                    required
                    value={form.motivation}
                    onChange={handleChange}
                    placeholder="Tell us what you would like to contribute to the SAGE learning community."
                    className="mt-1.5 w-full resize-y rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#1E3A8A]"
                  />
                </div>
              </div>
            </div>

            {/* Professional Links */}
            <div className="mt-8 border-t border-slate-100 pt-6">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                Professional Links
              </h3>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    LinkedIn profile
                  </label>
                  <input
                    type="url"
                    name="linkedinUrl"
                    value={form.linkedinUrl}
                    onChange={handleChange}
                    placeholder="https://linkedin.com/in/..."
                    className="mt-1.5 w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#1E3A8A]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Website / portfolio
                  </label>
                  <input
                    type="url"
                    name="portfolioUrl"
                    value={form.portfolioUrl}
                    onChange={handleChange}
                    placeholder="https://..."
                    className="mt-1.5 w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#1E3A8A]"
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-start gap-2.5 rounded-xl bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-600">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1E3A8A]" />
              <span>
                By submitting this application, you confirm that the information
                provided is accurate. An admin will review your application
                before instructor access is granted.
              </span>
            </div>

            {submitted && (
              <p className="mt-4 rounded-lg bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
                Application submitted! We&apos;ll review your details and get
                back to you.
              </p>
            )}

            <div className="mt-6">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-[#A80D0D] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#8A0A0A]"
              >
                Submit application
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </form>

          {/* Right Sidebar */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#A80D0D]">
                How it works
              </p>
              <ol className="mt-5 space-y-5">
                {steps.map((step) => (
                  <li key={step.number} className="flex gap-3.5">
                    <span className="text-xs font-bold text-[#A80D0D]">
                      {step.number}
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-2xl bg-[#1E3A8A] p-6 text-white shadow-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
                <Shield className="h-5 w-5 text-white" />
              </div>
              <h3 className="mt-5 text-lg font-bold">
                Quality matters at SAGE
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-blue-100/90 sm:text-sm">
                Instructor access is reviewed so learners can find practical,
                credible and useful learning experiences.
              </p>
              <ul className="mt-5 space-y-2.5 text-xs text-blue-100">
                <li className="flex items-center gap-2">
                  <span>✓</span> Admin-reviewed applications
                </li>
                <li className="flex items-center gap-2">
                  <span>✓</span> Professional teaching workspace
                </li>
                <li className="flex items-center gap-2">
                  <span>✓</span> Course and learner tools
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}



