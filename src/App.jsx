import { Routes, Route } from 'react-router-dom';
import MainLayout from './components/layout/mainlayout';
import Home from './pages/home';
import Courses from './pages/courses';
import Cart from './pages/cart';
import Login from './pages/login';

export default function App() {
  return (
    <Routes>
      {/* Standalone Auth Routes (without main header/footer) */}
      <Route path="/login" element={<Login />} />

      {/* Main Site Routes */}
      <Route
        path="/*"
        element={
          <MainLayout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/courses" element={<Courses />} />
              <Route path="/cart" element={<Cart />} />
            </Routes>
          </MainLayout>
        }
      />
    </Routes>
  );
}