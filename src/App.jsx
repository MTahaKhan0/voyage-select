import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";
import LeadCaptureModal from "./components/LeadCaptureModal";
import StickyMobileBookBar from "./components/StickyMobileBookBar";
import Home from "./pages/Home";
import Destinations from "./pages/Destinations";
import Blog, { BlogPost } from "./pages/Blog";
import Testimonials from "./pages/Testimonials";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/destinations" element={<Destinations />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:id" element={<BlogPost />} />
        <Route path="/testimonials" element={<Testimonials />} />
      </Routes>
      <Footer />
      <BackToTop />
      <StickyMobileBookBar />
      <LeadCaptureModal />
    </>
  );
}

export default App;
