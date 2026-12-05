import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './Components/Header';
import Footer from './Components/Footer';
import ScrollToTop from './Components/ScrollToTop';
import FloatingActions from './Components/FloatingActions';

import Home from './Pages/Home/Home';
import Trainings from './Pages/Trainings/Trainings';
import Pricing from './Pages/Pricing/Pricing';
import Transformation from './Pages/Transformation/Transformation';
import Schedule from './Pages/Schedule/Schedule';
import Testimonials from './Pages/Testimonials/Testimonials';
import Trainers from './Pages/Trainers/Trainers';
import About from './Pages/About/About';
import Contact from './Pages/Contact/Contact';
import NotFound from './Pages/NotFound';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-[#0A0A0A] text-white font-sans antialiased selection:bg-[#FF5A00] selection:text-white">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/programs" element={<Trainings />} />
            <Route path="/trainings" element={<Trainings />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/transformation" element={<Transformation />} />
            <Route path="/schedule" element={<Schedule />} />
            <Route path="/reviews" element={<Testimonials />} />
            <Route path="/testimonials" element={<Testimonials />} />
            <Route path="/trainers" element={<Trainers />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
        <FloatingActions />
      </div>
    </Router>
  );
}

export default App;
