import { Routes, Route } from 'react-router-dom';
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

export default function App() {
  return (
    <CartProvider>
      <ScrollToTop />
      <Routes>
        {/* Standalone Auth Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/get-started" element={<Signup />} />
        <Route path="/register" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* Main Site Routes */}
        <Route
          path="/*"
          element={
            <MainLayout>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/courses" element={<Courses />} />
                <Route path="/courses/:id" element={<CourseDetails />} />
                <Route path="/cart" element={<Cart />} />
              </Routes>
            </MainLayout>
          }
        />
      </Routes>
    </CartProvider>
  );
}