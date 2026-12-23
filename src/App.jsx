import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './Components/Header';
import Footer from './Components/Footer';
import ScrollToTop from './Components/ScrollToTop';
import FloatingActions from './Components/FloatingActions';
import { StudioDataProvider } from './context/StudioDataContext';

import Home from './Pages/Home/Home';
import Trainings from './Pages/Trainings/Trainings';
import TrainingPlans from './Pages/TrainingPlans/TrainingPlans';
import Pricing from './Pages/Pricing/Pricing';
import Transformation from './Pages/Transformation/Transformation';
import Schedule from './Pages/Schedule/Schedule';
import Testimonials from './Pages/Testimonials/Testimonials';
import Trainers from './Pages/Trainers/Trainers';
import About from './Pages/About/About';
import Contact from './Pages/Contact/Contact';
import Donate from './Pages/Donate/Donate';
import Blogs from './Pages/Blogs/Blogs';
import Admin from './Pages/Admin/Admin';
import MemberAuth from './Pages/Member/MemberAuth';
import MemberDashboard from './Pages/Member/MemberDashboard';
import Terms from './Pages/Legal/Terms';
import PrivacyPolicy from './Pages/Legal/PrivacyPolicy';
import CancellationRefunds from './Pages/Legal/CancellationRefunds';
import NotFound from './Pages/NotFound';

function AppLayout() {
  const { pathname } = useLocation();
  const isAdminRoute = pathname === '/admin' || pathname.startsWith('/admin/');

  if (isAdminRoute) {
    return (
      <Routes>
        <Route path="/admin" element={<Admin />} />
        <Route path="/admin/:section" element={<Admin />} />
      </Routes>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#070707] text-white font-sans antialiased selection:bg-[#FF5500] selection:text-white">
      <Header />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/programs" element={<Trainings />} />
          <Route path="/trainings" element={<Trainings />} />
          <Route path="/training-plans" element={<TrainingPlans />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/transformation" element={<Transformation />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route path="/reviews" element={<Testimonials />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/blogs/:slug" element={<Blogs />} />
          <Route path="/trainers" element={<Trainers />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/donate" element={<Donate />} />
          <Route path="/login" element={<MemberAuth initialMode="login" />} />
          <Route path="/register" element={<MemberAuth initialMode="register" />} />
          <Route path="/member" element={<MemberDashboard />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/terms-and-conditions" element={<Terms />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/cancellation-and-refunds" element={<CancellationRefunds />} />
          <Route path="/refund-policy" element={<CancellationRefunds />} />
          <Route path="/cancellation-policy" element={<CancellationRefunds />} />
          <Route path="/refunds" element={<CancellationRefunds />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}

function App() {
  return (
    <StudioDataProvider>
      <Router>
        <ScrollToTop />
        <AppLayout />
      </Router>
    </StudioDataProvider>
  );
}

export default App;
