import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Compass } from "lucide-react";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/destinations", label: "Destinations" },
  { to: "/blog", label: "Blog" },
  { to: "/testimonials", label: "Stories" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  const bgClass = scrolled || !isHome
    ? "bg-navy/95 backdrop-blur-md shadow-lg"
    : "bg-transparent";

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${bgClass}`}
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group" aria-label="VoyageSelect Home">
          <Compass className="w-8 h-8 text-gold transition-transform duration-300 group-hover:rotate-45" />
          <span className="text-2xl font-serif font-bold text-white tracking-tight">
            Voyage<span className="text-gold">Select</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                className={`text-sm font-medium uppercase tracking-widest transition-colors duration-200 ${
                  location.pathname === link.to
                    ? "text-gold"
                    : "text-white/80 hover:text-gold"
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              to="/destinations"
              className="ml-2 px-5 py-2.5 bg-gold text-navy text-sm font-semibold rounded-full hover:bg-gold-light transition-colors duration-200"
            >
              Book Now
            </Link>
          </li>
        </ul>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <div
        className={`md:hidden fixed inset-0 top-0 z-40 transition-transform duration-300 ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div
          className="absolute inset-0 bg-black/40"
          onClick={() => setMobileOpen(false)}
        />
        <div className="absolute right-0 top-0 h-full w-72 bg-navy shadow-2xl flex flex-col p-8 pt-20">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-lg font-medium py-3 border-b border-white/10 transition-colors ${
                location.pathname === link.to
                  ? "text-gold"
                  : "text-white/80 hover:text-gold"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/destinations"
            className="mt-6 px-5 py-3 bg-gold text-navy text-center font-semibold rounded-full hover:bg-gold-light transition-colors"
          >
            Book Now
          </Link>
        </div>
      </div>
    </header>
  );
}
