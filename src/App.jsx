
import {
  Routes,
  Route,
  useNavigate,
  Navigate,
} from 'react-router-dom';
import { useEffect } from 'react';

import { CartProvider } from './context/cart-context';
import { WishlistProvider } from './context/wishlist-context';
import { AuthProvider } from './context/auth-context';
import { useAuth } from './context/use-auth';

import ScrollToTop from './components/common/scroll-to-top';
import MainLayout from './components/layout/mainlayout';

import Home from './pages/home';
import Courses from './pages/courses';
import CourseDetails from './pages/course-details';
import Cart from './pages/cart';
import Login from './pages/login';
import Signup from './pages/signup';
import ForgotPassword from './pages/forgot-password';
import StudentDashboard from './pages/student-dashboard';
import CourseInfoPage from './pages/course-info-page';

import { ALL_COURSES } from './data/courses';

import AboutPage from './pages/about';
import InstructorsPage from './pages/instructors';
import CareersPage from './pages/careers';
import ContactPage from './pages/contact';
import WishlistPage from './pages/wishlist';
import BecomeAnInstructorPage from './pages/become-an-instructor';
import PricingPage from './pages/pricing';
import FaqsPage from './pages/faqs';
import VerifyEmail from './pages/verify-email';
import ResetPassword from './pages/reset-password';
import PaymentReturn from './pages/payment-return';


// Normalize course data for the student dashboard
const normalizedCourses = ALL_COURSES.map((course) => {
  const numericStudents =
    parseInt(String(course.studentsCount || '0'), 10) || 0;

  const parsedRating =
    course.rating != null ? Number(course.rating) : null;

  return {
    ...course,
    instructorName: course.instructor,
    priceNgn: course.price,
    durationLabel: course.duration,
    summary: course.description,
    studentsCount: numericStudents,
    rating: Number.isNaN(parsedRating) ? null : parsedRating,

    modules: (course.curriculum || []).map((mod, mIdx) => {
      const lessonCount = Math.max(
        1,
        Number(mod.lessons) || (mod.items && mod.items.length) || 1
      );

      const items =
        mod.items && mod.items.length > 0
          ? mod.items
          : [course.title];

      return {
        id: `${course.id}-mod-${mod.moduleNumber || mIdx + 1}`,
        title: `Module ${mod.moduleNumber || mIdx + 1}: ${mod.title}`,

        lessons: Array.from({ length: lessonCount }, (_, lIdx) => ({
          id: `${course.id}-mod-${mIdx + 1}-lesson-${lIdx + 1}`,
          title: items[lIdx] || `${mod.title} — Part ${lIdx + 1}`,
          durationMinutes: 5,
          completed: false,
          summary: mod.summary || course.description,
          notes: '',

          resources: [
            {
              id: `res-${course.id}-${mIdx + 1}-${lIdx + 1}`,
              name: `${course.title} — Module ${mod.moduleNumber || mIdx + 1} Notes`,
              type: 'Guide',
            },
          ],
        })),
      };
    }),
  };
});

// Student dashboard route


function StudentDashboardRoute() {
  const navigate = useNavigate();
  const { user, accessToken, isLoading, logout } = useAuth();

  useEffect(() => {
    if (!isLoading && !user) {
      navigate('/login', { replace: true });
    }
  }, [isLoading, user, navigate]);

  if (isLoading || !user) {
    return (
      <div className="p-8 text-center">
        Loading your dashboard...
      </div>
    );
  }

  const fullName =
    user.learnerProfile?.displayName || user.email;

  const student = {
    fullName,
    initials: fullName
      .split(' ')
      .filter(Boolean)
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase(),
    email: user.email,
    phoneNumber: user.phoneNumber || '',
    location: user.learnerProfile?.location || '',
  };

  const handleSignOut = async () => {
    await logout();
    navigate('/login', { replace: true });
  };

  return (
  <StudentDashboard
    student={student}
    catalogCourses={normalizedCourses}
    initialEnrollments={[]}
    accessToken={accessToken}
    onSignOut={handleSignOut}
  />
);
}

// Protect routes based on the user's assigned roles
function RoleGuard({ allowedRoles, children }) {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="p-8 text-center">
        Checking your account...
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const userRoles = Array.isArray(user.roles) ? user.roles : [];

  const hasPermission = allowedRoles.some((role) =>
    userRoles.includes(role)
  );

  if (!hasPermission) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-8 text-center">
        <h1 className="text-2xl font-bold mb-3">
          Access denied
        </h1>

        <p className="mb-5 text-gray-600">
          Your account does not have permission to access this page.
        </p>

        <a
          href="/"
          className="text-blue-600 underline"
        >
          Return to homepage
        </a>
      </div>
    );
  }

  return children;
}

// Temporary dashboard while the full role-specific dashboard is built
function RoleDashboardPlaceholder({ title }) {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleSignOut = async () => {
    await logout();
    navigate('/login', { replace: true });
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8 text-center">
      <h1 className="text-3xl font-bold mb-3">
        {title}
      </h1>

      <p className="text-gray-600 mb-2">
        Welcome, {user.email}
      </p>

      <p className="text-gray-500 mb-6">
        Your account has the correct permissions.
        This dashboard is currently being developed.
      </p>

      <button
        onClick={handleSignOut}
        className="px-6 py-3 rounded-lg bg-black text-white"
      >
        Sign out
      </button>
    </main>
  );
}

// Main App component
export default function App() {
  return (
    <AuthProvider>
      <WishlistProvider>
        <CartProvider>
          <ScrollToTop />

          <Routes>
            {/* Standalone Auth & Dashboard Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/get-started" element={<Signup />} />
            <Route path="/register" element={<Signup />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="/verify-email" element={<VerifyEmail />} />
            <Route path="/payment/return" element={<PaymentReturn />} />
            {/* Learner dashboard */}
<Route
  path="/dashboard"
  element={
    <RoleGuard allowedRoles={['LEARNER']}>
      <StudentDashboardRoute />
    </RoleGuard>
  }
/>

<Route
  path="/student-dashboard"
  element={
    <RoleGuard allowedRoles={['LEARNER']}>
      <StudentDashboardRoute />
    </RoleGuard>
  }
/>

{/* Instructor dashboard */}
<Route
  path="/instructor-dashboard"
  element={
    <RoleGuard allowedRoles={['INSTRUCTOR']}>
      <RoleDashboardPlaceholder title="Instructor Dashboard" />
    </RoleGuard>
  }
/>

{/* Admin dashboard */}
<Route
  path="/admin-dashboard"
  element={
    <RoleGuard allowedRoles={['ADMIN']}>
      <RoleDashboardPlaceholder title="Admin Dashboard" />
    </RoleGuard>
  }
/>

            {/* Main Site Routes */}
            <Route
              path="/*"
              element={
                <MainLayout>
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/courses" element={<Courses />} />
                    <Route
                      path="/courses/:id"
                      element={<CourseInfoPage />}
                    />
                    <Route
                      path="/courses/:id/details"
                      element={<CourseDetails />}
                    />
                    <Route path="/cart" element={<Cart />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route
                      path="/instructors"
                      element={<InstructorsPage />}
                    />
                    <Route path="/careers" element={<CareersPage />} />
                    <Route path="/contact" element={<ContactPage />} />
                    <Route path="/wishlist" element={<WishlistPage />} />
                    <Route
                      path="/teach"
                      element={<BecomeAnInstructorPage />}
                    />
                    <Route path="/pricing" element={<PricingPage />} />
                    <Route path="/faqs" element={<FaqsPage />} />
                  </Routes>
                </MainLayout>
              }
            />
          </Routes>
        </CartProvider>
      </WishlistProvider>
    </AuthProvider>
  );
}
