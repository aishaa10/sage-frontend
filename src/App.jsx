import { Routes, Route, useNavigate } from 'react-router-dom';
import { CartProvider } from './context/cart-context';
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

const normalizedCourses = ALL_COURSES.map((course) => {
  const numericStudents = parseInt(String(course.studentsCount || '0'), 10) || 0;
  const parsedRating = course.rating != null ? Number(course.rating) : null;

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
      const items = mod.items && mod.items.length > 0 ? mod.items : [course.title];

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

function StudentDashboardRoute() {
  const navigate = useNavigate();

  return (
    <StudentDashboard
      catalogCourses={normalizedCourses}
      initialEnrollments={[]}
      onSignOut={() => navigate('/login')}
    />
  );
}

import { WishlistProvider } from './context/wishlist-context';

export default function App() {
  return (
    <WishlistProvider>
      <CartProvider>
        <ScrollToTop />
        <Routes>
          {/* Standalone Auth & Dashboard Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/get-started" element={<Signup />} />
          <Route path="/register" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/dashboard" element={<StudentDashboardRoute />} />
          <Route path="/student-dashboard" element={<StudentDashboardRoute />} />

          {/* Main Site Routes */}
          <Route
            path="/*"
            element={
              <MainLayout>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/courses" element={<Courses />} />
                  <Route path="/courses/:id" element={<CourseInfoPage />} />
                  <Route path="/courses/:id/details" element={<CourseDetails />} />
                  <Route path="/cart" element={<Cart />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/instructors" element={<InstructorsPage />} />
                  <Route path="/careers" element={<CareersPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="/wishlist" element={<WishlistPage />} />
                  <Route path="/teach" element={<BecomeAnInstructorPage />} />
                  <Route path="/pricing" element={<PricingPage />} />
                  <Route path="/faqs" element={<FaqsPage />} />
                </Routes>
              </MainLayout>
            }
          />
        </Routes>
      </CartProvider>
    </WishlistProvider>
  );
}